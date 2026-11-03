---
title: "Organizer commands: reviewing and approving registrations from Telegram"
description: "Open a private chat with the bot and send /pending. The bot lists every registration for your active event that is still awaiting a decision — one message per rider, showing their name, chosen track, and planned ride date, with Approve and Reject buttons underneath."
---

## How do I review who has signed up?

Open a private chat with the bot and send **`/pending`**. The bot lists every
registration for your active event that is still awaiting a decision — one message per
rider, showing their name, chosen track, and planned ride date, with **✅ Approve** and
**❌ Reject** buttons underneath.

To review a different event, send `/pending <event-id>` with the 13-digit number from the
event's link (for example `/pending 4829173650129` for `brevly.app/by/events/4829173650129`).

## How do I approve someone?

Tap **✅ Approve** under their registration. The bot confirms, strikes the buttons off
that message, and immediately DMs the rider that they're in. No payment step is required
for a fest — approving a pending registration is a single tap.

## How do I reject someone, and can I say why?

Tap **❌ Reject**. The bot asks you to reply with a one-line reason. Send it as your next
message, and the bot records the rejection and forwards your reason to the rider
("❌ Your registration was not approved. Reason: …"). You have 5 minutes to send the
reason before the prompt expires; just tap Reject again if it does.

## Who is allowed to run these commands?

Only Telegram accounts listed in the bot's organizer allow-list (`ORG_TELEGRAM_IDS` in `src/bot/index.ts`; club **Marshal** and **Director** role-based bot authorization arrives when the bot resolves user memberships per event). Everyone else gets a polite "organizers only" reply and nothing happens.

## Does the rider get notified automatically?

Yes — approval and rejection DMs are sent the moment you decide. The bot never messages
riders unprompted otherwise; reminders and announcements are a separate, later feature.
