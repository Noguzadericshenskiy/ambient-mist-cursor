# Ambient Mist Cursor

A lightweight, dependency-free canvas effect that creates a soft glowing mist behind the pointer.

Created in 2026 by **Noguzadericshenskiy** with AI-assisted development tooling.

## Demo

Open `index.html` in a modern desktop browser and move the pointer across the page.

## Installation

Copy `ambient-mist.css` and `ambient-mist.js` into your project, then add:

```html
<link rel="stylesheet" href="ambient-mist.css">
<canvas id="ambient-mist" aria-hidden="true"></canvas>
<script src="ambient-mist.js"></script>
```

The canvas does not capture pointer events. The effect automatically disables itself for coarse pointers and when the user requests reduced motion.

## Configuration

Edit the `settings` object near the top of `ambient-mist.js`:

- `maxParticles` controls the performance limit;
- `brightness` controls glow intensity;
- `sizeScale` controls initial cloud size;
- `spreadScale` controls movement and expansion;
- `colors` contains the RGB palette.

## Browser support

The effect uses the Canvas 2D API and works in current desktop browsers. No external dependencies or build step are required.

## License

Released under the [MIT License](LICENSE).
