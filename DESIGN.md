---
version: alpha
name: YSIDRA website
description: Persuade-mode site for YSIDRA, Lagos makers of premium notebooks, diaries and gifts. World - the bindery.
colors:
  navy: "#2F3080"
  navy-deep: "#1B1C4D"
  night: "#121335"
  orange: "#EB7C05"
  orange-deep: "#C96603"
  cream: "#FAF6EE"
  paper: "#FFFFFF"
  ink: "#1C2240"
  soft: "#545A78"
  line: "#E7E0D1"
typography:
  display:
    fontFamily: Montserrat
    fontWeight: 800
    letterSpacing: -0.015em
  hero:
    fontFamily: Montserrat
    fontSize: clamp(52px, 10.5vw, 152px)
    lineHeight: 0.9
    fontWeight: 900
  body:
    fontFamily: Open Sans
    fontSize: 17px
    lineHeight: 1.65
rounded:
  base: 6px
  card: 8px
  button: 999px
---

## Overview
The site behaves like a hardcover book: navy case bands, cream pages, and an orange ribbon bookmark that runs down the right edge and grows as you scroll. Real product photography leads every section. The structure follows notedinstyle.co.uk: quick rail, use-case cards, client strip, "Exceptional as standard", customisation, gallery, case studies, quote.

## Colors
Navy is the dominant brand field; orange is the accent for the ribbon, primary buttons and small markers only. Cream is the page ground; white for cards and alternating bands. Night is for the top bar and footer.

## Typography
Montserrat for headings, buttons and labels, Open Sans for reading text. Uppercase only in the hero headline, hero sub-line and footer sign-off. Body never below 13px.

## Layout
Content max 1240px, bands full width. Sticky stacked use-case cards on desktop, plain stack on phones. Mosaic gallery pattern: normal, normal, tall, wide, normal, big, normal, wide, normal.

## Do's and Don'ts
- Do use real YSIDRA photos and the real logo files in public/img.
- Do keep prices off the site; every product routes to a quote or WhatsApp.
- Don't add emojis, arrow glyphs, eyebrow labels or invented testimonials.
- Don't use Twitter/X; Instagram and LinkedIn only.

## Home page (2026 redesign)
The home page is a scroll story on a night ground with cream interludes. One signature move: the cover opens (a real product photo grows from an object to full screen while the headline parts). Then a manifesto whose words light as you read, Strategy/Design/Books as giant rows with a cursor-follow photo, a pinned horizontal reel of named client work, one counted number (2,000,000+), studio clocks (Lagos, London, Dubai, New York), the Notebook Studio, founder note and impact. All motion is driven by one --p variable per section and switches off under prefers-reduced-motion.
