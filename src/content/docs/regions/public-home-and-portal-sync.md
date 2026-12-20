---
title: "Regional Public Home and Portal Sync"
description: "Host your region's public calendar, event, club, and result pages on an external website while keeping registration, sign-in, and workspaces on Brevly."
sidebar:
  order: 3
---

If your region already operates a community website (for example `rbel.by` for Belarus), Brevly lets you keep **one public home** for every regional calendar, club, and event page while Brevly handles registrations, ride-day check-ins, results verification, and API delivery behind the scenes.

## Configure the region's Public Home

Open **Public Homes** inside workspace **Settings** (or use the CLI `brevly public-home set --region <code>`):

- **Target:** choose **Brevly** or **External site**.
- **Behavior:** **Canonical only** or **Redirect (301)**.
- **Languages:** pick the region's **default language** and list of **supported languages**.
- **URL templates:** configure templates for:
  - Region home
  - Events calendar
  - Event detail page
  - Event results page
  - Single ride result page
  - Clubs directory
  - Club detail page
  - Rider profile page (optional; leave blank to keep rider profiles on Brevly)

### Placeholders and `{locale_prefix}`

Use `{locale_prefix}` to match multi-language routes cleanly: it expands to **empty** for the default language and `/<code>` for secondary languages.

For example, with default language `ru` and supported languages `ru`, `be`, `en`:

```text
Event page template:   https://rbel.by{locale_prefix}/events/{event_id}
  ru (default)      →  https://rbel.by/events/4829173650129
  be                →  https://rbel.by/be/events/4829173650129
  en                →  https://rbel.by/en/events/4829173650129
```

> **[Screenshot · `region-public-home-config` · `desktop-16x9`]**
> Desktop viewport showing the Region Public Homes configuration panel with Target, Canonical/Redirect selector, default and supported languages, URL templates with `{locale_prefix}`, and sample resolved URL previews.

## Safe rollout: Canonical first, then Redirect

1. Save the external site in **Canonical only** mode first. Brevly pages stay reachable while adding `<link rel="canonical">` tags pointing to your site.
2. Probe every sample URL type (home, calendar, event, results, clubs, club) and verify your external site answers `200 OK`.
3. Flip to **Redirect (301)** only after all destination pages are confirmed live.

## Club opt-outs and overrides

Individual clubs inside your region are never locked in against their will:

- By default, clubs **follow the region**.
- Any club can choose **Stay on Brevly** or **Use our own site** from its own **Settings → Public Home** tab.

## Syncing your external website

External static sites stay fresh by combining two features:

- **Public read API & incremental change feed:** consume events, clubs, start lists, results, and incremental region deltas via the read-only endpoints in the [API reference](/api/).
- **Portal Sync notifications:** when Marshals edit events or clubs, Brevly schedules a debounced sync rebuild automatically (and exposes a manual **Refresh** button inside the club/event workspace).

## Related

- [Your public pages on your own website](/organizers/public-pages-on-your-own-website/) — club-level modes, validation rules, and Portal Sync.
- [API reference](/api/) — public HTTP and OpenAPI specification.
