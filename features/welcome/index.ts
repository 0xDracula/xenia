import type { SlackEventMiddlewareArgs, AllMiddlewareArgs } from '@slack/bolt';
import introListener from './introListener.js';
import replyListener from './replyListener.js';

async function messageListener(args: SlackEventMiddlewareArgs<'message'> & AllMiddlewareArgs) {
    await introListener(args);
    await replyListener(args);
}

export { messageListener };
