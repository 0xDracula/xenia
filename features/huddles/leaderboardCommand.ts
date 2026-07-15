import type {
  SlackCommandMiddlewareArgs,
  AllMiddlewareArgs,
} from "@slack/bolt";
import { getPrisma } from "../../utils/index.js";
import { buildLeaderboardView } from "./leaderboardModal.js";

async function leaderboardCommand({
  ack,
  body,
  client,
}: SlackCommandMiddlewareArgs & AllMiddlewareArgs) {
  await ack();

  const prisma = getPrisma();

  const sessions = await prisma.huddleParticipant.findMany({
    select: { userId: true, joinedAt: true, leftAt: true },
  });

  const totalSecondsByUser = new Map<string, number>();
  for (const s of sessions) {
    const leftAt = s.leftAt ?? new Date();
    const seconds = Math.max(
      0,
      (leftAt.getTime() - s.joinedAt.getTime()) / 1000,
    );
    totalSecondsByUser.set(
      s.userId,
      (totalSecondsByUser.get(s.userId) ?? 0) + seconds,
    );
  }

  const ranked = [...totalSecondsByUser.entries()]
    .map(([userId, totalSeconds]) => ({ userId, totalSeconds }))
    .sort((a, b) => b.totalSeconds - a.totalSeconds)
    .slice(0, 10);

  await client.views.open({
    trigger_id: body.trigger_id,
    view: buildLeaderboardView(ranked),
  });
}

export default leaderboardCommand;
