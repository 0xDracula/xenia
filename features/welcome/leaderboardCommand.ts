import type { SlackCommandMiddlewareArgs, AllMiddlewareArgs } from '@slack/bolt';
import { getPrisma } from '../../utils/index.js';
import { buildLeaderboardView } from './leaderboardModal.js';

async function leaderboardCommand({
    ack,
    body,
    client,
}: SlackCommandMiddlewareArgs & AllMiddlewareArgs) {
    await ack();

    const prisma = getPrisma();

    const rows = await prisma.welcomeInteraction.groupBy({
        by: ['helperId'],
        _count: { threadTs: true },
        orderBy: { _count: { threadTs: 'desc' } },
        take: 10,
    });

    const ranked = rows.map((r) => ({ helperId: r.helperId, count: r._count.threadTs }));

    await client.views.open({
        trigger_id: body.trigger_id,
        view: buildLeaderboardView(ranked),
    });
}

export default leaderboardCommand;
