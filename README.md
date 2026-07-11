# Ghost Themes

Ten small, opinionated themes for [Ghost](https://ghost.org/) 5.x — from quiet editorial layouts to deliberately loud brutalism.

Each theme lives in its own folder and can be installed independently. The screenshots use the same neutral sample content so the visual differences are easy to compare.

## Themes

### Crazy Theme

Experimental terminal chaos, warning tape, sharp grids, and animated system energy.

![Crazy Theme preview](previews/crazy-theme.png)

### Dusk Serif

A warm editorial layout with bookish typography, restrained motion, and generous reading space.

![Dusk Serif preview](previews/dusk-serif.png)

### HTML Retro

Old-web structure interpreted as a clean brutalist blog with tables, rules, and monospace details.

![HTML Retro preview](previews/html-retro.png)

### Night Lantern

A dark atmospheric theme with a star field, luminous pointer effect, and elegant serif headlines.

![Night Lantern preview](previews/night-lantern.png)

### Orbit

A dense, refined feed inspired by social timelines, with dates, cards, author pages, and responsive navigation.

![Orbit preview](previews/orbit.png)

### Playful Rough

Tactile paper-like surfaces, strong contours, cheerful color, and an intentionally handmade feel.

![Playful Rough preview](previews/playful-rough.png)

### Raw Zine

High-contrast editorial brutalism: oversized type, marquee movement, hard borders, and no-commercial-zone energy.

![Raw Zine preview](previews/raw-zine.png)

### Slow and Calm

A quiet IndieWeb-inspired sidebar layout built for notes, essays, and unhurried reading.

![Slow and Calm preview](previews/slowandcalm.png)

### Subtle Typography

A minimal, text-first theme with a restrained type scale and low-key editorial details.

![Subtle Typography preview](previews/subtle-typography.png)

### Webretro

A compact personal-site aesthetic with classic serif text, custom cursors, and a gently animated background. Includes a `custom-bookmarks.hbs` template.

![Webretro preview](previews/webretro.png)

## Installation

The easiest option is to download a ready-to-upload theme ZIP from the [latest release](https://github.com/TheVerwalter/ghost-themes/releases/latest).

To package a theme from the source repository yourself:

1. Download or clone this repository.
2. Create an installable ZIP for the theme you want, with `package.json` at the ZIP root:

   ```bash
   cd dusk-serif
   zip -r ../dusk-serif.zip . -x '*.DS_Store'
   ```

3. In Ghost Admin, open **Settings → Design → Change theme → Upload theme** and select the ZIP.

Alternatively, copy a theme folder directly into `content/themes/` in a self-hosted Ghost installation and restart Ghost.

## Development

The themes use plain Handlebars, CSS, and small amounts of vanilla JavaScript. There is no build step.

Representative static preview pages can be regenerated without third-party Python dependencies:

```bash
python3 scripts/render-previews.py
```

This writes local preview HTML to `.preview/`. It is a lightweight documentation helper, not a substitute for testing inside Ghost. Before deploying modifications, validate the selected folder with Ghost's official [GScan](https://docs.ghost.org/themes/gscan) tool.

## Compatibility

All themes declare support for Ghost 5.x or newer and have been validated against Ghost 6.x with GScan. Browser effects are progressively enhanced; the underlying content remains readable without JavaScript.

## License

Theme code is MIT licensed — see [LICENSE](LICENSE). The three cursor files used by Webretro are Creative Commons Attribution assets by Vlasta; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
