# brianandbob.com

The website of Brian and Bob Ltd and its game, Ultimate Sunday League Manager (USLM).

Plain static HTML and one CSS file: no framework, no build step, no cookies, no trackers. One small script of our own, `assets/js/shots.js`, opens the game screens large on `/uslm/` (without it, each picture is a plain link to its big version); the Content-Security-Policy allows scripts from the site itself only.

## Pages

| Path | File | What |
|---|---|---|
| `/` | `index.html` | The studio |
| `/uslm/` | `uslm/index.html` | The game |
| `/uslm/privacy/` | `uslm/privacy/index.html` | The game's privacy policy (the Play Console link) |
| `/privacy/` | `privacy/index.html` | The website's privacy note |
| `/news/` | `news/index.html` | News list |
| `/news/YYYY-MM-DD-slug/` | `news/<folder>/index.html` | One post per folder |
| any wrong path | `404.html` | Not found |

Styles: `assets/css/site.css`. Pictures: `assets/img/`: Jon's logo as web-sized 2x copies (`brianandbob_head_light.webp` and `brianandbob_head_dark.webp` for the header, `brianandbob_logo.webp` for the studio home) and the tab and phone icons, all from `C:/Dev/uslm-art/branding/website/` (never redrawn); the game screens in `assets/img/uslm/` (450 x 1000) with their large versions in `assets/img/uslm/large/` (720 x 1600, the original captures, loaded only when opened). Fonts: `assets/fonts/` (Barlow and Oswald, SIL Open Font License, licence files beside them).

## Adding a news post

1. Copy `news/_template/` to `news/YYYY-MM-DD-short-name/`.
2. Replace every CAPITALS bit in its `index.html`.
3. Add the post at the top of the list in `news/index.html`, and a line in `sitemap.xml`.

## Swapping in the Google Play link

In `uslm/index.html`, replace the "Google Play: coming soon" span with the link (the comment above it shows how).

## Hosting

Cloudflare Workers with static assets (`wrangler.jsonc`), deployed by Cloudflare's GitHub integration on every push. `main` is the live site; other branches get preview builds. `.assetsignore` keeps repo-only files (this README, the config, the post template) off the site. `_headers` sets security headers.

## Safe to be public

This repo is public. Never commit secrets, keys, keystores or `.env` files (see `.gitignore`), or third-party pictures, sounds or fonts without their licence file. Everything here is owned by Brian and Bob Ltd, apart from the fonts (OFL, licences included).
