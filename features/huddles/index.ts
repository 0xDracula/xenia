import type { App } from '@slack/bolt';
import startListener from './startListener.js';
import sessionListener from './sessionListener.js';

function register(app: App) {
    app.event('user_huddle_changed', sessionListener);
}

export { register, startListener as messageListener };
