---
title: "Define and configure controls"
description: "Configure start, intermediate, and finish checkpoints using ACP BRM speed bands, Propose Draft generation, draggable map pins, and editing locks."
sidebar:
  order: 5
---

Under Audax Club Parisien (ACP) rules, **Controls** (also called checkpoints or CPs) are specific locations along a brevet track that riders must pass through during designated time windows to verify they completed the full official route.

In Brevly, every track requires:

1. **One Start control** (km 0)
2. **One or more Intermediate controls** (for example km 60, km 120)
3. **One Finish control** (at the track's nominal distance)

## How opening and closing time windows are calculated

Time windows are automatically computed using official **ACP Brevet de Randonneurs Mondiaux (BRM) speed bands**:

### Opening times (maximum speed)

Opening times are cumulative:

- **0 to 200 km:** 34 km/h
- **200 to 400 km:** 32 km/h
- **400 to 600 km:** 30 km/h
- **600 to 1000 km:** 28 km/h

*Example:* For a checkpoint at **300 km**:
- First 200 km: `200 / 34 = 5.882` hours
- Next 100 km: `100 / 32 = 3.125` hours
- Total opening offset: `9.007` hours (approximately **09:00** from start)

### Closing times (minimum speed)

- **0 to 600 km:** 15 km/h
- **600 to 1000 km:** 11.42857 km/h (`80/7` km/h)

### Special exceptions

1. **Start control:** always closes **60 minutes** (1 hour) after the official start time.
2. **Under 60 km relaxation:** for intermediate controls at or under 60 km, closing time is relaxed to `(distance / 15) + 1` hour to give riders a starting buffer.
3. **Official finish limits:** final control closing times are strictly capped by nominal distance:
   - **200 km:** `13:30`
   - **300 km:** `20:00`
   - **400 km:** `27:00`
   - **600 km:** `40:00`
   - **1000 km:** `75:00`

## Use the Propose Draft button

When editing controls for a track, click **Propose Draft** to generate a starting set automatically:

- **With a GPX route:** Brevly parses coordinates along your track, measures cumulative distances, selects trackpoints closest to ideal round kilometre marks, and suggests checkpoint names from nearby settlements where available.
- **Without a GPX route:** Brevly generates an evenly spaced loop-fallback proposal with Start, intermediate checkpoints, and Finish back at the start point.

> **[Screenshot · `organizer-controls-map` · `desktop-16x9`]**
> Desktop viewport showing the Controls Editor split view with draggable checkpoint markers on the interactive route map alongside the synced control table (km, name, opening/closing offsets).

## Manually adjust controls and editing lock

- **Draggable pins:** drag checkpoint markers directly on the interactive map; latitude and longitude stay synchronized with the table immediately.
- **Table edits:** fine-tune checkpoint names, custom km marks, types, or exact coordinates.
- **Editing lock:** to protect ride integrity, control editing **locks** once the event's ride window officially begins. Any later adjustments go through the results verification workflow.

> **[Screencast · `organizer-propose-controls-flow` · `desktop-16x9` · `~75s`]**
> Open a track in the Event Workspace, click Propose Draft on a track with a GPX route, drag one intermediate pin to a better café stop, rename it, and save the control set.

## Related

- [Create and publish events](/organizers/create-and-publish-events/) — create tracks and publish once controls are saved.
- [Controls](/concepts/controls/) — plain-language explanation for riders.
- [Run ride day and the live board](/organizers/run-ride-day-and-live-board/) — monitor riders passing these controls.
