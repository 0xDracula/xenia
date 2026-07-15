import { App } from "@slack/bolt";
import { receiver, startExpressServer } from "./endpoints/index.js";
import { features } from "./features/index.js";
import { env } from "./utils/index.js";

const isDevMode = env.NODE_ENV === "development";

const app = new App({
  token: env.SLACK_BOT_TOKEN,
  signingSecret: env.SLACK_SIGNING_SECRET,
  receiver: isDevMode ? undefined : receiver,
  socketMode: isDevMode,
  appToken: env.SLACK_APP_TOKEN,
  port: Number(env.PORT) || 3000,
});

for (const feature of features) {
  if (feature.register) {
    feature.register(app);
  }
}

const port = env.PORT || 3000;

if (isDevMode) {
  startExpressServer();
}

app.start(port).then(() => {
  app.logger.info(`Bolt is running on port ${port}`);
});
