---
title: "Ride day and check-ins"
description: "Start your ride, check in at controls via the Telegram bot or a paired Amazfit/Garmin device, follow live progress, and finish cleanly."
sidebar:
  order: 5
---

Once your registration is approved and the ride window opens, record your progress from the road using the **Brevly Telegram bot** or a **paired watch/bike computer**.

## Ride day with the Telegram bot

Open your private chat with the Brevly bot on ride day. The key commands are:

| Command | What it does |
| --- | --- |
| `/startride` | Marks your approved ride as started when you are inside the event's configured start window. |
| `/checkin [label] [note]` | Records passing a control (with an optional checkpoint label and note). |
| `/finish [strava-url]` | Logs your finish and optionally attaches a Strava activity link for the organizer's review. |
| `/board` | Shows live progress on your current event. |
| `/settings` | Shows your notification settings summary and links to Rider Desk preferences. |
| `/help` | Lists every available bot command. |

When you check in at a control, the bot records your timestamp immediately so the club Marshal can follow progress on the live board.

> **[Screenshot · `rider-bot-checkin` · `mobile-16x9`]**
> Telegram chat on a mobile screen showing a rider sending `/startride`, `/checkin`, and `/finish` with the bot's confirmation timestamps.

## Live progress and public tracking

While an event is running, riders, friends, and volunteers can open the event's public **Live & Results** page directly from the event detail page. It shows everyone who has started, their latest recorded control, elapsed times, and finishes as they come in — no account required for spectators.

> **[Screenshot · `rider-live-tracking-page` · `mobile-16x9`]**
> Mobile viewport showing the public live tracking and results page of an active event with rider rows, control split timestamps, and status badges.

## Pair a watch or bike computer

If you prefer checking in from your wrist or handlebar instead of pulling out your phone, pair a compatible **Amazfit (Zepp OS)** watch or **Garmin (Connect IQ)** device:

1. Open the Brevly companion app on your watch or bike computer to display its **6-digit pairing code**.
2. On your phone or computer, open **Rider Desk → Settings → Devices**.
3. Enter the 6-digit code and confirm to pair the device with your account.
4. Once paired, your device syncs active approved rides automatically and lets you record control check-ins or mark a self-DNF directly from the road.
5. Lost or sold a device? Open **Settings → Devices** and tap **Revoke** next to it to immediately invalidate access.

> **[Screenshot · `rider-device-pairing` · `mobile-16x9`]**
> Mobile viewport showing Rider Desk → Settings → Devices with the 6-digit pairing code entry form and a list of paired Amazfit/Garmin devices with Revoke buttons.

## No signal or phone trouble?

Offline check-in queuing in the mobile web app is **not available yet**. If you pass a control with weak or no signal:

- Wait until you regain signal and submit `/checkin <label>` with a short note stating your actual arrival time, or
- Message your club Marshal so they can record a **manual check-in** for you (with an audit trail) on the event's live board.

If you need to stop early, let the Marshal know — or record a self-DNF from your paired device — so organizers know you are safe and off course.

> **[Screencast · `rider-ride-day-walkthrough` · `mobile-16x9` · `~90s`]**
> Follow a rider on ride day: run `/startride` in Telegram inside the start window, submit two `/checkin` messages, glance at the public live tracking page, and finish with `/finish`.

## Related

- [Check-ins](/concepts/check-ins/) — how control proofs work.
- [The Bot](/concepts/the-bot/) — overview of Brevly's Telegram interface.
- [Results and ride history](/riders/results-and-ride-history/) — what happens after you finish.
