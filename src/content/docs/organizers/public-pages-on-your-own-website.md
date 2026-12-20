---
title: "Your public pages on your own website"
description: "Configure your club's Public Home to keep pages on Brevly, follow your region's website, or redirect club and event pages to your own domain."
sidebar:
  order: 10
---

If your club (or your region) already runs its own public website, Brevly can hand over every public link, search engine canonical tag, and generated redirect there so each club and event has **one canonical public URL**.

Open your **Club Workspace → Settings → Public Home**.

## Choose one of three modes

1. **Follow the region** — inherits your region's Public Home configuration (showing the resolved preview URLs right in the screen).
2. **Stay on Brevly** — keeps your club's public pages on `brevly.app` even if your region uses an external website.
3. **Use our own site** — enter custom HTTPS URL templates pointing to your club's domain.

## URL templates and placeholders

When using your own site, configure templates for your club page, event page, event results page, and individual ride result page using these placeholders:

| Placeholder | Replaced with |
| --- | --- |
| `{club_id}` | The club's 13-digit public ID. |
| `{event_id}` | The event's 13-digit public ID. |
| `{result_id}` | The ride result's 13-digit public ID. |
| `{locale}` | Language code (for example `en`, `ru`, `be`). |
| `{locale_prefix}` | Empty for the default language, or `/<code>` for secondary languages (for example `/be`). |

### Validation rules

Every template must:

- Use `https://` and be an absolute URL.
- Not point back to a Brevly domain or private/local address.
- Include the ID placeholder required for that page type (for example `{event_id}` on the event template).

### Single-page overrides

Need a custom one-off page for a single event or your club? Set the optional **Public page URL** field on the club's **General** tab or on the individual event's **Details** tab — it overrides the template for that one page.

## Canonical first, then Redirect (301)

Choose how Brevly hands visitors and search engines over to your site:

1. **Canonical only (recommended first step):** Brevly pages keep answering normally while adding a `<link rel="canonical">` pointing to your site. Use this to test your sample URLs and verify every page returns `200 OK`.
2. **Redirect (301):** once every destination page is live and verified, switch to **Redirect** so visitors and search engines move straight to your domain.

> **[Screenshot · `organizer-public-home-settings` · `desktop-16x9`]**
> Desktop viewport showing Club Workspace → Settings → Public Home with the three mode options, URL template inputs, resolved test URL preview links, and Canonical vs Redirect selector.

## What always stays on Brevly

Even when your public pages live on your own domain, these flows always run securely on Brevly:

- **Event registration** (`https://brevly.app/register/...`).
- **Sign-in and account linking**.
- **Rider Desk** and **Club Workspace**.

After a rider finishes registering, the **Back to event** button automatically takes them back to your external event page.

## Refresh your regional portal (Portal Sync)

If your region runs an external static portal connected to Brevly, saving event or club edits automatically schedules a **debounced portal sync** so rapid edits batch cleanly into one rebuild.

You can also see live sync status (`Ready`, `Scheduled`, `Syncing`, `Synced`, or `Error`) and click **Refresh** directly in your event/club workspace whenever you need an immediate rebuild.

> **[Screenshot · `organizer-portal-sync-control` · `desktop-16x9`]**
> Desktop viewport showing the Regional Portal Sync status control with a live status badge, timestamp, and manual Refresh button.

## Related

- [Regional Public Home and Portal Sync](/regions/public-home-and-portal-sync/) — how regional domains like `rbel.by` are configured.
- [API reference](/api/) — read-only public API endpoints powering external websites.
- [Rider FAQ](/faq/rider-questions/) — why a Brevly link may open a club's website.
