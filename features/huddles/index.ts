import type { App } from "@slack/bolt";
import startListener from "./startListener.js";
import sessionListener from "./sessionListener.js";
import leaderboardCommand from "./leaderboardCommand.js";

function register(app: App) {
  app.event("user_huddle_changed", sessionListener);
  app.command("/xenia-huddle", leaderboardCommand);
}

export { register, startListener as messageListener };
