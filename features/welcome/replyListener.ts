import type { SlackEventMiddlewareArgs, AllMiddlewareArgs } from '@slack/bolt';
import { env, getPrisma, upsertUser } from '../../utils/index.js';

async function replyListener({
    payload,
    client,
}: SlackEventMiddlewareArgs<'message'> & AllMiddlewareArgs) {
    if (!payload || payload.type !== 'message' || !('user' in payload)) return;
    if (payload.channel !== env.WELCOME_CHANNEL) return;
    if (payload.subtype) return;
    if (!payload.thread_ts || payload.thread_ts === payload.ts) return;

    const { user, ts, thread_ts } = payload;
    if (!user) return;

    const prisma = getPrisma();

    const thread = await prisma.welcomeThread.findUnique({ where: { threadTs: thread_ts } });
    if (!thread) return;
    if (thread.newcomerId === user) return;

    await upsertUser(client, prisma, user);

    const existing = await prisma.welcomeInteraction.findUnique({
        where: { threadTs_helperId: { threadTs: thread_ts, helperId: user } },
    });

    if (existing) {
        await prisma.welcomeInteraction.update({
            where: { threadTs_helperId: { threadTs: thread_ts, helperId: user } },
            data: { replyCount: { increment: 1 } },
        });
        return;
    }

    const isFirstReply =
        (await prisma.welcomeInteraction.count({ where: { threadTs: thread_ts } })) === 0;

    await prisma.welcomeInteraction.create({
        data: {
            threadTs: thread_ts,
            helperId: user,
            firstReplyAt: new Date(Number(ts) * 1000),
            replyCount: 1,
            isFirstReply,
        },
    });
}

export default replyListener;
