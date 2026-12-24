# Design guide

The cyberpunk look is a layer on top of PaperMod. Nothing inside `themes/` is edited, so the theme can still be updated, and posts stay plain markdown.

## Where things are

| What | File |
| --- | --- |
| Colours and fonts | `assets/css/extended/10-tokens.css` |
| Layout, cards, posts | `assets/css/extended/20-site.css` |
| Effects | `assets/css/extended/30-effects.css` |
| Command palette styles | `assets/css/extended/40-palette.css` |
| Effect scripts, one per file | `assets/js/fx/` (joined together by `assets/js/main.js`) |
| Boot screen, palette and status bar HTML | `layouts/_partials/fx/` |
| Switches and text | `hugo.yaml` |
| Palette commands | `data/commands.yaml` |

## Colours

Change these in `10-tokens.css`. The light values are darker versions, so text stays readable.

| Token | Use | Dark | Light |
| --- | --- | --- | --- |
| `--theme` | Page background | `#0a0a0f` | `#eef2f1` |
| `--entry` | Card background | `#11131a` | `#fafcfb` |
| `--content` | Body text | `#e6e6e6` | `#1c272b` |
| `--primary` | Headings | `#f4f6f8` | `#10181b` |
| `--secondary` | Dates and small text | `#9ca8b6` | `#46555b` |
| `--neon` | Links and buttons | `#00f0ff` | `#00626f` |
| `--neon-2` | Section marks and prompts | `#ff2a6d` | `#b00b45` |
| `--spark` | Tags and small highlights only | `#f5f500` | `#5c5200` |

Keep neon off long text. If you change a colour, check that text has a contrast of at least 4.5:1.

## Fonts

Both are self-hosted in `static/fonts/` under the SIL Open Font License.

- **JetBrains Mono:** headings, labels, menu and code
- **Inter:** body text

To swap one, add the new `.woff2` file under a new name, then change the `@font-face` block and `--mono` or `--sans` in `10-tokens.css`, and the preload line in `layouts/_partials/head.html`.

## Turn effects on or off

In `hugo.yaml`, under `params.effects`, set any of these to `true` or `false`:

| Name | Effect |
| --- | --- |
| `boot` | Terminal start-up on a visitor's first visit to the home page. A key, click or tap skips it |
| `typing` | Tagline types itself |
| `glitch` | Colour split on your name, on load and on hover |
| `palette` | Command palette: `/`, Ctrl+K or the terminal icon |
| `background` | Grid and scanlines |
| `cursor` | Grid lights up near the mouse. Needs `background`. Never runs on touch screens |
| `pointer` | Sci-fi mouse pointer that turns into a target over links. Pictures are in `static/cursors/` |
| `hover` | Glow and quick text scramble on links |
| `reveal` | Sections appear while scrolling. Post text is never hidden |
| `easteregg` | Konami code, or `sudo hire bright` in the palette |
| `statusbar` | Line above the footer |

Visitors can also stop all movement with the **motion** button in the status bar or the `motion` command. Anyone whose device asks for reduced motion gets no boot screen, typing, glitch, reveals or moving background.

To see the boot screen again, open the site in a private window.

## Add a command to the palette

Add a line to `data/commands.yaml`. It appears in `help` and Tab completion by itself.

```yaml
- { name: cv, help: Download my CV, url: /files/cv.pdf }
- { name: motto, help: What I believe, text: "Security is built, not bought." }
```

- `url` opens a page or address.
- `text` prints a reply.
- `link` uses an address from `params.links` in `hugo.yaml`. The command stays hidden while that link is empty, which is why `linkedin` does not show yet.

Built in already: `help`, `contact`, `search`, `theme`, `motion`, `clear` and `exit`. A command that needs its own code goes in the `builtIn` list in `assets/js/fx/palette.js`.

## Change the hero picture

1. Put the file in `static/images/`. It can be `.webm`, `.mp4`, `.gif`, `.webp`, `.jpg` or `.png`.
2. For the home page, fill in `params.hero` in `hugo.yaml`. For the About page, add the same block at the top of `content/about.md`:

   ```yaml
   hero:
     src: /images/hero.webm
     still: /images/hero.jpg
     alt: What the picture shows
     width: 1200
     height: 500
   ```

`width` and `height` are the real size of the file, so the page does not jump while it loads. `still` is what people see when motion is off. Always set it for a GIF, or visitors cannot pause it. Keep the file under about 2 MB, because many readers are on mobile data.

Leave `src` empty to show no picture. Use only pictures you made or have permission to publish.

## Status bar

Set `location` and `activeSince` under `params.status` in `hugo.yaml`. Uptime is this year minus `activeSince`. "Last post" is worked out each time the site is published.

## Limits to keep

- **JavaScript:** under 50 KB gzipped. It is about 7 KB now.
- **No outside files.** The security policy blocks scripts, fonts and images from other sites.
- **No inline styles or scripts in templates.** The same policy blocks them.
- **Lighthouse mobile:** 90 or more in every category. The last report is in `docs/`.

Screenshots of both colour modes are in `docs/screenshots/`.
