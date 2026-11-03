---
title: "Defining and Configuring Checkpoints (Controls)"
description: "This guide helps event organizers understand how to define, configure, and manage control checkpoints for their brevets and rides using the Brevly Club Workspace."
---

This guide helps event organizers understand how to define, configure, and manage control checkpoints for their brevets and rides using the Brevly Club Workspace.

---

## 1. What is a Control Checkpoint?

Under Audax Club Parisien (ACP) rules, **Controls** (also known as Checkpoints or CPs) are specific locations along a brevet track that riders must pass through during designated time windows to verify that they completed the full official route without shortcutting.

In Brevly, every track must have:
1. **One Start Control** (km 0)
2. **One or more Intermediate Controls** (e.g., at km 60, km 120, etc.)
3. **One Finish Control** (at the total nominal distance of the track)

---

## 2. How are the Opening and Closing Time Windows Calculated?

Time windows are automatically computed using official **ACP Brevet de Randonneurs Mondiaux (BRM) Speed Bands**. These bands define the maximum speed (for the opening time) and minimum speed (for the closing time) permitted for each segment of the ride.

### Opening Times (Max Speed)
Opening times are cumulative and calculated as:
* **0 to 200 km**: 34 km/h
* **200 to 400 km**: 32 km/h
* **400 to 600 km**: 30 km/h
* **600 to 1000 km**: 28 km/h

*Example*: If a checkpoint is at **300 km**:
* First 200 km takes `200 / 34 = 5.882` hours.
* Next 100 km takes `100 / 32 = 3.125` hours.
* Total opening offset = `5.882 + 3.125 = 9.007` hours (approximately **09:00** from start).

### Closing Times (Min Speed)
Closing times are calculated as:
* **0 to 600 km**: 15 km/h
* **600 to 1000 km**: 11.42857 km/h ($80/7$ km/h)

### Special Exceptions:
1. **Start Control**: Always closes exactly **60 minutes** (1 hour) after the official start time.
2. **Under 60 km relaxation**: For any intermediate control under or equal to 60 km, the closing time is relaxed to `(Distance / 15) + 1` hour to allow riders a starting buffer.
3. **Official Finish Limits**: The closing time of the final control is strictly capped based on the nominal brevet distance:
   * **200 km**: 13 hours 30 minutes (**13:30**)
   * **300 km**: 20 hours (**20:00**)
   * **400 km**: 27 hours (**27:00**)
   * **600 km**: 40 hours (**40:00**)
   * **1000 km**: 75 hours (**75:00**)

---

## 3. How do I use the Propose Draft Button?

When editing checkpoints for a track, you can click **Propose Draft** to have Brevly automatically suggest a set of controls.
* **With GPX Route**: If your track has a valid GPX tour configured (e.g. from Komoot, Strava, or RideWithGPS), Brevly parses the coordinates along the track, measures the cumulative distances, and automatically identifies the best trackpoints closest to ideal round km marks. It also references a database of Belarus settlements (like Molodechno, Volozhin, Stolbtsy, Novogrudok) and names the checkpoints after the nearest town if they pass close to one!
* **Without GPX Route**: If no GPX is available, Brevly generates a loop-fallback proposal with Start (in Minsk), evenly spaced intermediate checkpoints, and a Finish back at the start point.

---

## 4. Can I manually override the values?

**Yes!**
* **Draggable Pins**: You can drag checkpoint markers on the interactive MapLibre GL map directly in your workspace. Their latitude and longitude will synchronize instantly with the synced table.
* **Manual Edits**: You can edit the checkpoint names, custom km marks, type, or coordinate inputs.
* **Editing Lock**: To protect ride integrity, editing is **locked** once the overall event dates window has officially started. All subsequent changes must go through the homologation/review trail.
