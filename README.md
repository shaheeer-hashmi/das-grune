# Das Grune Clone

A simple clone of the Das Grune landing page made with only **HTML and CSS** (no JavaScript).

## What's inside

- Navbar with hover effect
- Hero section with big heading
- Spinning circle (CSS animation)
- Moving text strip at the bottom (CSS animation)
- Works on desktop, tablet and phone

## Files

```
index.html   - the page
style.css    - all the styling and animations
README.md    - this file
```

## How to run

1. Download or clone this repo
2. Open `index.html` in your browser

## How the animations work

- **Spinning circle:** `@keyframes spin` rotates the circle 0 to 360 degrees forever
- **Moving text:** `@keyframes move` slides the text to the left by 50%. The text set is written twice, so the loop looks endless
- **Nav hover:** a normal `:hover` with `transition`

## Responsive

Uses `@media` queries at 900px (tablet) and 600px (phone).

## Note

This is a practice project. Images belong to the original Das Grune website.