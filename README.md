# NetFrame (`luci-theme-netframe`)

[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](LICENSE)
[![OpenWrt](https://img.shields.io/badge/OpenWrt-24.10%20%7C%2025.12-00b5e2.svg)](https://openwrt.org/)

[Русская версия](README_ru.md)

**NetFrame** is a standalone retro-futuristic / mainframe-inspired dark glass theme for OpenWrt LuCI, featuring dynamic color palettes, offline typography, live canvas backgrounds, a native translucent `xterm.js` terminal, and router-side UCI persistence.

## Screenshots

### Theme Settings & Palettes
![NetFrame Theme Settings](screenshots/settings-palettes.png)

### Live 2D Color Picker (`Custom` Palette)
![Live 2D Color Picker](screenshots/color-picker.png)

### Fine-Grained Glass, Effects & Terminal Controls
![Glass and Effects Sliders](screenshots/glass-effects.png)

### Slide-Up Quake Mini-Terminal (`xterm.js`)
![Slide-Up Mini Terminal](screenshots/mini-terminal.png)

### Neon Hover, Offline Fonts & Live Backgrounds
| Neon Flyout Hover | Offline Fonts | Live Canvas Backgrounds |
| :---: | :---: | :---: |
| ![Neon Hover](screenshots/neon-hover.png) | ![Font Selector](screenshots/font-selector.png) | ![Background Animations](screenshots/bg-animations.png) |

## Features

- **Dynamic Palettes & Live 2D Color Picker** — 4 built-in presets (`Blue`, `Cyan`, `Emerald`, `Amber`) plus a `Custom` mode with a 2D SV/Hue picker, HEX copy, and automatic WCAG contrast inversion.
- **Offline Typography** — bundled local `Inter`, `JetBrains Mono`, `Exo 2` (Cyrillic + Latin), `System UI`, plus custom local/Google font support.
- **4 Live Canvas Backgrounds** — `Matrix (0/1)`, `Network Graph`, `Hexagonal Grid`, or `Off` (auto-pauses on hidden tabs and respects `prefers-reduced-motion`).
- **Fine-Grained Glass & Effects** — live sliders for card opacity / blur, background brightness, neon glow intensity, and optional CRT scanlines.
- **Native Translucent `xterm.js` + Quake Mini-Terminal** — replaces the `ttyd` iframe with a glass `xterm.js` window and adds a slide-up console drawer (`Ctrl+` `` ` `` / `Alt+T` / `>_` button in the header) synced to your active palette.
- **Terminal-Style Login Screen** — glass `root@<hostname>:~#` prompt matching the active palette and font.
- **Router-Side UCI Sync (`/etc/config/netframe`)** — save your theme profile to the router so every browser, mobile device, incognito window, and the login screen load your exact look with zero FOUC.
- **Auto EN / RU Localization** — follows LuCI's active language automatically.
- **100% Standalone** — zero runtime dependency on other themes.

## Quick Install (OpenWrt 24.10 / 25.12)

Run on your router via SSH:

```sh
wget -qO- https://raw.githubusercontent.com/U9iN/luci-theme-netframe/main/install.sh | sh
```

Or if you only have `curl`:

```sh
curl -fsSL https://raw.githubusercontent.com/U9iN/luci-theme-netframe/main/install.sh | sh
```

Then hard-refresh LuCI (`Ctrl+Shift+R`). Configure the theme in **System → System → Language and Style** or **System → NetFrame Theme**.

## Uninstall

```sh
wget -qO- https://raw.githubusercontent.com/U9iN/luci-theme-netframe/main/uninstall.sh | sh
```

## Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `Ctrl+` `` ` `` or `Alt+T` | Toggle slide-up mini-terminal drawer (requires `luci-app-ttyd`) |

## License & Attribution

Licensed under the [Apache License 2.0](LICENSE).
Based on [luci-theme-proton2025](https://github.com/ChesterGoodiny/luci-theme-proton2025) by ChesterGoodiny. See [NOTICE](NOTICE) for full third-party attributions.
