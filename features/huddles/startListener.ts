import type { SlackEventMiddlewareArgs, AllMiddlewareArgs } from '@slack/bolt';
import { env, getPrisma } from '../../utils/index.js';

async function startListener({
    payload,
}: SlackEventMiddlewareArgs<'message'> & AllMiddlewareArgs) {
    if (!payload || payload.type !== 'message') return;
    if ((payload as any).subtype !== 'huddle_thread') return;
    if (payload.channel !== env.WELCOME_CHANNEL) return;

    const room = (payload as any).room;
    if (!room?.id) return;
    if (!room.channels?.includes(env.WELCOME_CHANNEL)) return;

    const prisma = getPrisma();

    await prisma.huddle.upsert({
        where: { id: room.id },
        update: {},
        create: {
            id: room.id,
            channelId: env.WELCOME_CHANNEL,
            threadTs: payload.ts,
            starterId: room.created_by ?? null,
            startedAt: new Date(Number(payload.ts) * 1000),
        },
    });
}

export default startListener;
