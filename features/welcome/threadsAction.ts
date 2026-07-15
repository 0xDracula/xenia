import type { AllMiddlewareArgs, BlockAction, SlackActionMiddlewareArgs } from '@slack/bolt';
import { env, getPrisma } from '../../utils/index.js';
import { buildThreadsView } from './threadsModal.js';

async function viewHelperThreads({
    ack,
    body,
    client,
}: SlackActionMiddlewareArgs<BlockAction> & AllMiddlewareArgs) {
    await ack();

    const action = body.actions[0] as { value?: string };
    const helperId = action.value;
    if (!helperId) return;

    const prisma = getPrisma();

    const [helper, interactions] = await Promise.all([
        prisma.user.findUnique({ where: { id: helperId } }),
        prisma.welcomeInteraction.findMany({
            where: { helperId },
            orderBy: { firstReplyAt: 'desc' },
        }),
    ]);

    const threadRows = await prisma.welcomeThread.findMany({
        where: { threadTs: { in: interactions.map((i) => i.threadTs) } },
    });
    const threadByTs = new Map(threadRows.map((t) => [t.threadTs, t]));

    const threads = await Promise.all(
        interactions.map(async (interaction) => {
            const thread = threadByTs.get(interaction.threadTs);
            const permalinkResult = await client.chat.getPermalink({
                channel: env.WELCOME_CHANNEL,
                message_ts: interaction.threadTs,
            });

            return {
                threadTs: interaction.threadTs,
                newcomerId: thread?.newcomerId ?? 'unknown',
                replyCount: interaction.replyCount,
                isFirstReply: interaction.isFirstReply,
                permalink: permalinkResult.permalink ?? '',
            };
        })
    );

    await client.views.push({
        trigger_id: body.trigger_id,
        view: buildThreadsView(helper?.displayName ?? helperId, threads),
    });
}

export default viewHelperThreads;
