---
name: Vibe Rescue
description: An experienced engineer looks behind the screen and explains what he sees.
colors:
  butter: "#f5cf66"
  butter-light: "#fbe3a1"
  ink: "#0f303a"
  ink-soft: "#1d4753"
  sea: "#0d3440"
  sky: "#dfecf2"
  muted: "#47616a"
  foam: "#b9d0d8"
  problem: "#bf3219"
  fixed: "#126b4b"
  fixed-tint: "#e0f3ea"
  tide: "#1c66a8"
  tide-tint: "#e9f3fb"
typography:
  display:
    fontFamily: "Besley, Georgia, serif"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.022em"
  body:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.625
  intro:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "1.375rem"
  small:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "0.9375rem"
  price:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 600
  note-title:
    fontFamily: "Besley, Georgia, serif"
    fontSize: "1.625rem"
    fontWeight: 600
rounded:
  control: "8px"
  panel: "12px"
components:
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
    rounded: "{rounded.control}"
    height: "48px"
  button-butter:
    backgroundColor: "{colors.butter}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "48px"
---

# Design System: Vibe Rescue

## Overview

**Creative North Star: "The Inspection"**

The page works the way the service does. A visitor opens a finding in a believable app, reads it in plain English, and sees it fixed. Pavel is present throughout, by name, in the first person, and in a real photograph.

The mood is sunny and exact: relief, not emergency. Large flat fields of color, sturdy type, real screens, little decoration.

## Colors

The palette comes from Pavel's portrait: a butter sweater, deep water, pale sky, a red bridge.

- **Butter:** the brand field. Opens and closes the page, and marks the access advice.
- **Ink and sea:** text, primary buttons, and dark fields.
- **Sky:** the quiet field behind the services.
- **Foam and muted:** secondary text on dark and on light surfaces.
- **Tide:** belongs to Tidepool, the example app. Never use it for Vibe Rescue itself.

**The Red Means Broken Rule.** Red (`problem`) only marks a problem, and green (`fixed`) only marks something resolved. Neither is decoration, and neither is a button color.

## Typography

**Besley**, a warm Clarendon, is Pavel's voice: headings, service names, and the title of each finding. **Onest** does everything that is read or operated: body text, labels, prices, buttons.

Heading size follows importance rather than repeating. The tagline and contact heading go up to 5rem, services up to 4rem, and supporting sections up to 2.75rem. Body lines stay near 52 to 60 `ch`.

## Layout

One container, up to 82rem wide. Sections use 5rem of vertical padding on small screens and 7 to 8rem from 64rem up. Fields of color run edge to edge. The example app crosses from butter into white, so the first section leads into the page.

## Elevation & Depth

Flat, with one exception: the example app and its markers cast a soft shadow, because they are objects being inspected. On small screens the note panel floats over the app, so it casts one too. The front Council screen casts one to separate it from those behind.

## Shapes

Controls have 8px corners and panels 12px. The brand shape is a review marker, a circle with one tighter corner. It is the logo, the favicon, and the pins in the example app.

## Components

- **Buttons:** solid ink on light and butter fields, solid butter on dark, outlined for secondary actions. At least 44px tall. Every button leading to the form uses `site.callToAction`, except "Ask about this", which also selects a service.
- **Markers:** red with a number while open, green with a check when fixed. The selected marker outlines the part of the app it concerns.
- **Notes:** impact first, then cause. The fixed version says what changed. Below 64rem the note sticks to the bottom of the screen while the app scrolls behind it. Once a problem is fixed, moving on is the solid button and undoing is the quiet one.
- **Form fields:** 2px border, red border and a message with a way to recover on error.
- **Focus:** a 3px ring, ink on light surfaces and butter on dark ones.
- **Motion:** markers land once on load, and the app changes when a problem is fixed. Nothing moves on its own after that. Reduced motion removes both.

## Do's and Don'ts

### Do:

- **Do** show real screens and photographs, and label anything made up.
- **Do** write headings a founder would say out loud.

### Don't:

- **Don't** add small labels above headings, numbered step badges, pill buttons, or icon card grids.
- **Don't** claim terms, results, or customers that PRODUCT.md does not confirm.
- **Don't** alter the portrait or product screenshots beyond cropping.
