# AEROX CORSE

A concept project by [Om Kasar](https://omkasar-portfolio.vercel.app): a scroll-driven product site for a fictional carbon-fibre motorcycle helmet brand. Nothing is for sale. Scrolling rotates the helmet through 360°, then takes it apart and puts it back together.

| 360° exterior | Exploded view |
| --- | --- |
| ![Helmet exterior](public/helmet_images_webp/frame_0001.webp) | ![Helmet exploded into its internal layers](public/helmet_explosion_webp/frame_0096.webp) |

## Features

- **360° rotation:** 179 frames drawn to a canvas and scrubbed by scroll position
- **Exploded view:** 192 frames showing the helmet's layers separating and reassembling
- **Scroll-reactive effects:** wind-tunnel streaks, a speed readout and a sound waveform that respond to scroll velocity
- **Horizontal spec showcase:** a pinned section that turns vertical scrolling into sideways movement
- **Smooth scrolling:** Lenis kept in sync with GSAP ScrollTrigger
- **Finishing touches:** intro fade, custom cursor, company timeline cards and scroll-lit text

## Tech stack

- [React 19](https://react.dev) and [Vite 6](https://vite.dev)
- [Tailwind CSS 3](https://v3.tailwindcss.com)
- [GSAP](https://gsap.com) with ScrollTrigger
- [Lenis](https://github.com/darkroomengineering/lenis) for smooth scrolling
- [Lucide](https://lucide.dev) icons

## Getting started

You need Node.js 18, 20, or 22 and later.

```bash
git clone https://github.com/Om1346/AEROX.git
cd AEROX
npm install
npm run dev
```

Then open http://localhost:3000. The dev server also listens on your local network, so you can test on a phone.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Serve the production build locally |

## Project structure

```text
public/
  helmet_images_webp/      360° rotation frames (179)
  helmet_explosion_webp/   Exploded-view frames (192)
src/
  App.jsx                  Page layout and section order
  context/ScrollContext.jsx  Lenis setup, scroll velocity and scroll lock
  components/              Page sections and effects
  index.css                Global styles
tailwind.config.js         Colours, fonts and animations
```

## Notes

- **Changing the frames:** name them `frame_0001.webp`, `frame_0002.webp` and so on, then update `TOTAL_FRAMES` in `HelmetScrollSequence.jsx` or `HelmetExplosionSequence.jsx`.
- **PNG fallback:** the code falls back to PNG frames if the WebP ones fail to load. The PNGs are not in this repository because of their size.
- **Fictional brand:** AEROX CORSE, its people, figures and history are invented for this concept.
