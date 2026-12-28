---
name: Vibe Rescue
description: An independent engineer's site. Light, exact, and personal, with one yellow accent.
colors:
  paper: "#fafaf8"
  surface: "#ffffff"
  line: "#e5e7e4"
  control: "#7c8a8d"
  ink: "#142e32"
  ink-soft: "#28474c"
  muted: "#536367"
  deep: "#103238"
  foam: "#b7c9cb"
  butter: "#f5cf65"
  butter-light: "#fae2a0"
  problem: "#bf3219"
  fixed: "#126b4b"
  fixed-tint: "#e0f3ea"
  tide: "#1c66a8"
  tide-tint: "#e9f3fb"
typography:
  display:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 5.3vw, 4.75rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.045em"
  heading:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 2.4vw + 1.2rem, 3.125rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.035em"
  guide-heading:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.035em"
  subheading:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 1.6vw + 1.1rem, 2.25rem)"
    fontWeight: 600
    lineHeight: 1.18
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 0.5vw + 1.1rem, 1.5rem)"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 0.4vw + 1.02rem, 1.3125rem)"
    lineHeight: 1.5
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "0.9375rem"
    lineHeight: 1.5
  price:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
rounded:
  control: "8px"
  panel: "12px"
components:
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
    rounded: "{rounded.control}"
    height: "52px"
  button-butter:
    backgroundColor: "{colors.butter}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "52px"
---

# Design System: Vibe Rescue

## Overview

**Creative North Star: "The Reviewed App"**

The site reads like the work of a careful engineer: quiet surfaces, exact type, and notes in the right places. Personality comes from Pavel's photograph, the first-person copy, and the review marker, not from decoration.

## Colors

Warm paper and deep teal carry the page. Butter is the brand accent.

- **Paper and surface:** page background, and white for the example app, the form, and the panels.
- **Deep:** two full-width sections (Track record, Contact with the footer) and the frame around the example app.
- **Ink and muted:** primary and secondary text on light. **Foam** is secondary text on deep.
- **Line and control:** hairline dividers, and the darker border that form controls and outlined buttons need.
- **Tide:** belongs to Tidepool, the example app. Never use it for Vibe Rescue itself.

**The Yellow Is Small Rule.** Butter marks the logo, the words "ship it", link underlines, selected and hovered controls, and the main button on deep surfaces. It never fills a section or a panel.

**The Red Means Broken Rule.** Red (`problem`) only marks a problem or a form error, and green (`fixed`) only marks something resolved. Neither is decoration, and neither is a button color.

## Typography

One family, **Geist**, in two weights for headings and emphasis (600, 500) and one for reading (400). Hierarchy comes from size, tracking, and the step from ink to muted. Larger text gets tighter tracking.

The tagline always sets as two lines. Body lines stay near 50 `ch`, which is about 70 characters in Geist. Use the `heading`, `subheading` and `title` utilities, `text-lead`, and `text-small` rather than one-off sizes.

## Layout

One container, up to 80rem wide. Sections share the `section-space` utility, 4.5 to 8rem of vertical padding. Neighboring sections should not share a layout. Panels are reserved for things that are objects: the rejection records, the services comparison, the example app, the form. Ruled rows are for the FAQ only.

## Elevation & Depth

Flat. Only physical or floating things cast a shadow: the iPhones, the markers, the open mobile menu, and the notes panel where it floats over the app on small screens.

## Shapes

Controls have 8px corners and panels 12px. The brand shape is a review marker, a circle with one tighter corner. It is the logo, the favicon, the pins in the example app, and the red bullet beside each common problem.

## Components

- **Buttons:** solid ink on light, solid butter on deep, outlined for secondary actions. At least 44px tall. Buttons leading to the form use `site.callToAction`, shortened to "Get help" in the header below 64rem. The buttons in the services list also select that service.
- **Links:** butter underline that takes the text color on hover.
- **Rejection record:** a white panel on deep. A red marker opens it, a green check closes it, the store's policy name is small print, and both records share their rows so the same line sits side by side.
- **Services comparison:** four columns that share their rows from 64rem, two by two from 48rem, stacked below that.
- **Example app:** supporting material, so it uses a `subheading` and stays narrower than the page. On large screens, notes list beside the app in one deep frame, with the open note expanded. Below 64rem only the open note shows, stuck to the bottom of the screen while the app scrolls behind it. Once a problem is fixed, moving on is the solid button and undoing is the quiet one.
- **iPhone:** product screenshots sit in the `IPhone` component, which draws the body in CSS around the real screen.
- **Form fields:** 1px control border, red border and a message with a way to recover on error. The message comes before the optional service choice.
- **Form results:** a sent message replaces the form with a green check, the reply address, and the message itself. A failed one keeps the form and adds a red-bordered notice with other ways to send it.
- **Menu:** from 48rem, a butter underline marks the section being read.
- **Focus:** a 2px ring, ink on light surfaces and butter on deep ones.
- **Motion:** only in response to the visitor: a marker resolves, a note opens, an arrow nudges. Reduced motion removes it.

## Do's and Don'ts

### Do:

- **Do** lead with real work. Show real screens and photographs, and keep anything made up below them and labeled.
- **Do** write headings a founder would say out loud.
- **Do** say whether a price is fixed or a starting point next to the price itself.

### Don't:

- **Don't** add small labels above headings, numbered step badges, pill buttons, or icon card grids.
- **Don't** claim terms, results, or customers that PRODUCT.md does not confirm.
- **Don't** alter the portrait or product screenshots beyond cropping.
- **Don't** use a serif, a second accent color, or a yellow background.
