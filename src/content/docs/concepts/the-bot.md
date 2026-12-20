---
title: "The Bot"
description: "The Brevly Telegram bot is your mobile front door for registering, checking in on ride day, checking live progress, managing notifications, and approving entries."
---

Brevly runs inside Telegram as much as on the web. **The bot** is your second front door — built for fast start-line and road actions without hunting through browser tabs.

## Commands at a glance

| Command | Role | What it does |
| --- | --- | --- |
| `/start [event-id]` | Everyone | Opens Brevly (or jumps straight to an event registration link) and re-enables Telegram notifications if previously paused. |
| `/startride` | Rider | Starts your approved ride inside the configured start window. |
| `/checkin [label] [note]` | Rider | Logs passing a control along your route. |
| `/finish [strava-url]` | Rider | Records your finish and optionally attaches a Strava activity link. |
| `/board [event-id]` | Everyone | Shows live progress on an event. |
| `/pending [event-id]` | Marshal | Lists pending registrations for your club's event with inline **Approve** and **Reject** buttons. |
| `/settings` | Everyone | Displays your notification channel summary and links to **Rider Desk → Settings → Notifications**. |
| `/help` | Everyone | Lists available commands. |

## Related

- [Ride day and check-ins](/riders/ride-day-and-check-ins/) — rider ride-day walkthrough.
- [Review registrations in Telegram](/organizers/review-registrations-in-telegram/) — Marshal workflow with `/pending`.
- [Announcements](/concepts/announcements/) — notifications and updates delivered by the bot.
