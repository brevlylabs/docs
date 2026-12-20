---
title: "Create and publish events"
description: "Create a single-distance brevet or multi-distance event, configure registration cutoffs and optional entry fees, add tracks and GPX routes, write Markdown descriptions, and publish."
sidebar:
  order: 4
---

Open your **Club Workspace → Events → New Event** to draft an event. Events stay private as drafts until you add tracks, configure controls, and click **Publish**.

## 1. Choose event details and dates

Fill out the core form on the **Details** tab:

- **Event type:** choose a **single-distance brevet** (distance stays editable as you configure it) or a **multi-distance event** with several tracks.
- **Event window:** set a single start date or a flexible multi-day window letting riders pick their own planned start date.
- **Registration cutoff:** defaults to **local midnight** so riders know clearly when registration closes. Adjust if you need an earlier deadline for logistics or insurance.
- **ACP sanctioning:** enable if the event is an official ACP-sanctioned brevet so finalized results feed into the homologation protocol workflow.
- **Optional external Public page URL:** if this one event lives on a custom webpage outside Brevly, paste its URL here to override your club or region template.

> **[Screenshot · `organizer-event-create-form` · `desktop-16x9`]**
> Desktop viewport showing the New Event / Event Details form with event type selector, flexible date window, registration cutoff defaulting to local midnight, fee fields, and ACP sanctioning toggle.

## 2. Optional paid entry fee & receipt requirement

If your event charges an entry fee (and paid registration is enabled for your region):

- Enter the **fee amount and currency**.
- Toggle **require payment receipt** if riders should upload proof of payment (`JPG`, `PNG`, `WebP`, or `PDF`) during registration.
- Ensure your club's payment instructions are filled in under **Settings → General**.

## 3. Write rich event notes (Content tab)

Open the event's **Content** tab to write formatted information displayed directly on the public event page — parking notes, start briefing times, bag drop details, water stops, local rules, or links to external maps. The Markdown editor supports headings, lists, links, bold/italic text, and tables.

> **[Screenshot · `organizer-event-content-editor` · `desktop-16x9`]**
> Desktop viewport showing the Event Workspace → Content tab with formatted Markdown organizer notes and the Save button.

## 4. Add tracks and routes (Tracks tab)

Open the **Tracks** tab to add one or more distance options:

1. Enter the track name, nominal distance (km), and optional elevation gain.
2. Upload or attach a **GPX route** so riders can download it and Brevly can propose checkpoint locations automatically.
3. Configure the track's checkpoints using **[Define and configure controls](/organizers/define-controls/)**.

## 5. Publish and preview

Once every track has its start, intermediate, and finish controls saved:

1. Review the summary metrics and preview how the event looks on its public page.
2. Switch status from **Draft** to **Published**.
3. The event appears immediately in your regional calendar and becomes available for rider registration (and included in your region's `.ics` feed and public API).

> **[Screencast · `organizer-create-publish-walkthrough` · `desktop-16x9` · `~105s`]**
> Create a draft 200 km event, set the date window and cutoff, add formatted Markdown content, add a track with a GPX route, propose and save controls, switch status to Published, and open the live public event page.

## Related

- [Define and configure controls](/organizers/define-controls/) — set up ACP opening and closing windows.
- [Manage registrations and payments](/organizers/manage-registrations-and-payments/) — review riders as they sign up.
- [Events & Tracks](/concepts/events-and-tracks/) — core concepts overview.
