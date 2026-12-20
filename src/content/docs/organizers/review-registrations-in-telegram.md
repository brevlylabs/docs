---
title: "Review registrations in Telegram"
description: "Use /pending in a private Telegram chat with the Brevly bot to approve or reject event registrations on the go."
sidebar:
  order: 7
---

You do not need a laptop to keep up with incoming sign-ups. Any active **Marshal** of a club can review, approve, or reject pending registrations directly inside Telegram.

## Review who has signed up

Open a private chat with the Brevly bot and send **`/pending`**:

- The bot lists every pending registration for your active event — one message per rider showing their name, chosen track, and planned start date, with **Approve** and **Reject** buttons underneath.
- To review a specific event, pass its 13-digit public ID from the event link: for example `/pending 4829173650129` for `https://brevly.app/discover/by/events/4829173650129`.

> **[Screenshot · `organizer-bot-pending` · `mobile-16x9`]**
> Mobile Telegram chat showing `/pending` listing a rider's name, track distance, planned start date, and Approve/Reject inline buttons.

## Approve a rider

Tap **Approve** under the rider's card. The bot confirms the change, removes the buttons from that message, and notifies the rider right away through their enabled notification channels.

For paid events where you need to inspect a receipt or record an explicit unpaid approval, use the **Registrations** tab in your desktop Club Workspace or the mobile **Ride-Day Ops** view.

## Reject with a reason

Tap **Reject**. The bot asks you to reply with a one-line reason. Send it as your next message and the bot records the rejection and forwards your message to the rider.

You have **5 minutes** to send the reason before the prompt expires; simply tap **Reject** again if it times out.

> **[Screencast · `organizer-bot-approve-flow` · `mobile-16x9` · `~45s`]**
> Send `/pending` in Telegram, tap Approve on one rider card, tap Reject on another and reply with a short reason, showing the confirmation messages.

## Who can run organizer bot commands?

Any active **Marshal** assigned to the event's club (signed in with their linked Telegram account) can run `/pending` and review that club's entries. Anyone else receives a polite *organizers only* reply and no data is exposed.

## Related

- [Manage registrations and payments](/organizers/manage-registrations-and-payments/) — full desktop table, receipts, and Safety Sheet.
- [Run ride day and the live board](/organizers/run-ride-day-and-live-board/) — mobile Ride-Day Ops and `/board`.
- [The Bot](/concepts/the-bot/) — complete list of rider and organizer commands.
