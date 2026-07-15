function buildLeaderboardView(rows: { helperId: string; count: number }[]) {
  return {
    type: "modal" as const,
    callback_id: "welcome_leaderboard",
    title: { type: "plain_text" as const, text: "Welcome Leaderboard" },
    close: { type: "plain_text" as const, text: "Close" },
    blocks:
      rows.length === 0
        ? [
            {
              type: "section" as const,
              text: {
                type: "mrkdwn" as const,
                text: "No welcome helpers tracked yet.",
              },
            },
          ]
        : rows.flatMap((r, i) => {
            const section = {
              type: "section" as const,
              text: {
                type: "mrkdwn" as const,
                text: `*${i + 1}.* <@${r.helperId}> - ${r.count} newcomer${r.count === 1 ? "" : "s"} helped`,
              },
              accessory: {
                type: "button" as const,
                text: { type: "plain_text" as const, text: "View threads" },
                action_id: "view_helper_threads",
                value: r.helperId,
              },
            };
            return i === rows.length - 1
              ? [section]
              : [section, { type: "divider" as const }];
          }),
  };
}

export { buildLeaderboardView };
