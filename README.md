# Xenia

Xentia is an ancient Greek concept of hospitality and guest-friendship.
Xenis is used to track Hack Club's `#welcome-to-the-club` channel: who's helping newcomers? and who's showing up to huddles?

## What it does?

**Weclome tracking**: when someone posts an intro to the weclome channel, Xenia records it, and replies to that threads count as help interaction. It also tracks whether it's the first reply or not.

**Huddle tracking**: When a huddle start, Xenia basically records it :D

## Commands

- `/xenia-welcome`: opens a modal ranking the most active helpers

![welcome](<https://cdn.hackclub.com/019f65e1-03e2-7f54-8fbe-c2685be43ef2/image%20(12).png>)

- `/xenia-huddle`: opens a modal ranking members by time spent in huddles

![huddle](<https://cdn.hackclub.com/019f65e3-4bf0-7560-95e1-931f74d1584b/image%20(13).png>)

## Setup

I don't think that's worth documenting, but basically copy the `.env.example` and fill in your values, then docker compose :P

## Data model

- **User**: id, display name, bot flag
- **WelcomeThread**: one row per thread in the weclome channel
- **WeclomeInteraction**: one row per (thread, helper) pair, with reply count and first-reply flag
- **Huddle**: one row per huddle with creator and start/end time
- **HuddleParticipant**: one row per join/leave

Xentia detects huddles mainly in 2 ways:

- message event with `subtype: huddle_thread` for starting huddles
- `user_huddle_changed` event for join/leave
