---
layout: documentation
lang: en
hide_hero: true
image: coupe-profile-ecrou-marteau.svg
component_toc: true
doc_header: true
type: how-to

title: Mounting a part on a 20-20 aluminium extrusion
subtitle: M5 screws and hammer nuts, without taking the machine apart
description: Design the holes of a 3D-printed or laser-cut part, choose the screw and fit hammer nuts to mount it on a 20-20 or 20-40 extrusion.
author: Adrien Bracq

time: 1
difficulty: 2
todo: 80

prerequisites:
  - label: A caliper, and knowing how to read it
    link: /ressources/tools/general/simulateur-vernier/
softwares:
  - label: The CAD or 2D drawing software used for the part
    link: ""
hardwares:
  - label: M5 screws, washers and M5 hammer nuts for a 6 mm slot
    link: /docs/how-to-guides/fasteners-guide/
  - label: An Allen key that fits the screw head
    link: ""
---

## Context

Many MakerSpace machines, including the [VEVOR 3018](/docs/references/machines/vevor-3018/) milling machine, have a frame made of 20 × 20 mm or 20 × 40 mm **aluminium extrusions**. Their slots let you mount a part (bracket, cable guide, tool) without drilling or taking anything apart: a screw goes through the part into a nut inserted in the slot.

This guide gives the rules for designing a part that fits the first time.

![Cross-section of a 20-20 extrusion: laser-cut part, M5 screw and washer, hammer nut pressed against the slot lips](coupe-profile-ecrou-marteau.svg)

## Prerequisites

- The extrusion the part will be mounted on, within reach.
- M5 screws of several lengths, washers and M5 hammer nuts.
- The part's design file, still editable.

## Procedure

### 1. Identify the extrusion

Measure the extrusion's cross-section and the width of the slot opening with a caliper.

- A **20-20** has one centred slot per face, so **10 mm** from the edge.
- A **20-40** has two slots on its wide faces, **20 mm** apart, and a single one on its narrow faces.
- This guide applies to a **6 mm** slot opening, the most common on 20-20 extrusions, which takes M5 hardware. A 5 mm opening needs M4 hardware and matching nuts.

### 2. Design the holes

- Make **Ø 5.5 mm** holes, the normal clearance diameter for an M5 screw: the screw goes through freely, with enough play to align the part.
- Place the holes **on the slot axis**: 10 mm from the edge of the part if that edge is lined up with the extrusion's edge.
- Use at least **two screws**. With a single screw, the part pivots around it as soon as a force is applied.
- The nut slides in the slot, so the part's position **along** the extrusion is set during assembly. Slotted holes are only useful if the part must also be adjusted in another direction.
- Leave room around each hole for the screw head and the key: an M5 socket head is 8.5 mm in diameter, a washer about 10 mm.

### 3. Choose the screw

The screw must go through the part and engage the whole nut, but **never touch the bottom of the slot**: if it bottoms out, it stops before clamping and the part stays loose.

- Starting length: part thickness + 5 mm, rounded down to the nearest standard length (for example M5 × 8 for a 3 mm part).
- Check on the actual extrusion: once tightened, the screw tip should not protrude more than a millimetre or two below the nut.
- On laser-cut wood, MDF or acrylic, put a **washer** under the head: it spreads the load and keeps the head from sinking in or the acrylic from cracking.

### 4. Fit the hammer nuts

A hammer nut goes in **through the face** of the extrusion, without sliding it in from one end: this is what makes it possible to mount a part on a machine that is already assembled.

1. Thread each screw two or three turns into its nut, through the part.
2. Offer up the part with the nuts lined up with the slot, and push them into the opening.
3. Tighten: the nut turns a quarter turn and presses against the underside of the slot lips.
4. Before final tightening, adjust the part's position along the extrusion.
5. Tighten moderately, by hand: an Allen key held by its short arm is enough.

### 5. Check

- The part does not slide or pivot when pushed by hand.
- On a machine, jog each axis slowly over its full travel: nothing should hit the part or the screw heads.

## Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| The screw turns without tightening | The nut has not rotated and turns with the screw | Loosen, pull the part towards you to press the nut against the lips, tighten again |
| The screw stops before clamping | Screw too long, bottoming out in the slot | Use a screw 2 mm shorter |
| The nut does not fit in the slot | Nut made for another slot size, or wrongly oriented | Check the slot width; insert the nut lined up with the slot |
| The screws do not line up with the slot | Holes badly placed relative to the edge | Fix the drawing: hole axis 10 mm from the extrusion's edge |
| The screw head sinks into the part | No washer, or overtightened | Add a washer, tighten less |
| The part pivots even when tight | Only one screw | Add a second screw on the same axis |
