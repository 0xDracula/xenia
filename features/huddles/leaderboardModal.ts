function formatDuration(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.round((totalSeconds % 3600) / 60);
  if (hours === 0) return `${minutes} min${minutes === 1 ? "" : "s"}`;
  return `${hours}h ${minutes}m`;
}

function buildLeaderboardView(
  rows: { userId: string; totalSeconds: number }[],
) {
  return {
    type: "modal" as const,
    callback_id: "huddle_leaderboard",
    title: { type: "plain_text" as const, text: "Huddle Leaderboard" },
    close: { type: "plain_text" as const, text: "Close" },
    blocks:
      rows.length === 0
        ? [
            {
              type: "section" as const,
              text: {
                type: "mrkdwn" as const,
                text: "No huddles tracked yet.",
              },
            },
          ]
        : rows.map((r, i) => ({
            type: "section" as const,
            text: {
              type: "mrkdwn" as const,
              text: `*${i + 1}.* <@${r.userId}> - ${formatDuration(r.totalSeconds)} in huddles`,
            },
          })),
  };
}

export { buildLeaderboardView };
