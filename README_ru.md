# NetFrame (`luci-theme-netframe`)

[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](LICENSE)
[![OpenWrt](https://img.shields.io/badge/OpenWrt-24.10%20%7C%2025.12-00b5e2.svg)](https://openwrt.org/)

[English version](README.md)

**NetFrame** — самостоятельная тёмная тема для OpenWrt LuCI в эстетике бортового терминала и неонового «стекла»: динамические палитры, офлайн-шрифты, живой canvas-фон, нативный полупрозрачный `xterm.js`-терминал и сохранение настроек в UCI на роутере.

## Скриншоты

### Настройки темы и палитры
![Настройки NetFrame](screenshots/settings-palettes.png)

### Живой 2D-пикер цвета (`Custom`)
![2D-пикер цвета](screenshots/color-picker.png)

### Тонкая настройка «стекла», эффектов и терминала
![Ползунки стекла и эффектов](screenshots/glass-effects.png)

### Выдвижной мини-терминал (`xterm.js`)
![Выдвижной мини-терминал](screenshots/mini-terminal.png)

### Неоновый hover, офлайн-шрифты и живые фоны
| Неоновая подсветка меню | Офлайн-шрифты | Живые фоны |
| :---: | :---: | :---: |
| ![Неоновый hover](screenshots/neon-hover.png) | ![Выбор шрифта](screenshots/font-selector.png) | ![Фоновые анимации](screenshots/bg-animations.png) |

## Возможности

- **Палитры и 2D-пикер цвета** — 4 пресета (`Blue`, `Cyan`, `Emerald`, `Amber`) и режим `Custom` с 2D-выбором оттенка, копированием HEX и автоматической инверсией контраста (WCAG).
- **Офлайн-шрифты** — встроенные `Inter`, `JetBrains Mono`, `Exo 2` (кириллица + латиница), `System UI` и поддержка своего шрифта (локального или с Google Fonts).
- **4 режима живого фона** — `Матрица (0/1)`, `Сетевой граф`, `Гексагональная сетка` или `Выкл` (автопауза на скрытой вкладке и поддержка `prefers-reduced-motion`).
- **Тонкая настройка «стекла» и эффектов** — ползунки прозрачности карточек, яркости фона, силы неонового свечения и переключатель CRT-сканлайнов.
- **Нативный полупрозрачный `xterm.js` и выдвижной мини-терминал** — заменяет iframe `ttyd` на стеклянное окно `xterm.js` и добавляет консоль поверх любой страницы LuCI (`Ctrl+` `` ` `` / `Alt+T` / кнопка `>_` в шапке) с синхронизацией палитры.
- **Экран входа в стиле терминала** — стеклянное окно `root@<hostname>:~#` в цветах выбранной темы.
- **Сохранение в UCI (`/etc/config/netframe`)** — кнопка «Сохранить на роутер (все устройства)» применяет профиль на всех устройствах, в режиме инкогнито и на экране входа без мигания.
- **Автоопределение языка (RU / EN)** — автоматически подстраивается под выбранный язык LuCI.
- **100% автономность** — не зависит от других установленных тем.

## Быстрая установка (OpenWrt 24.10 / 25.12)

Выполните на роутере по SSH:

```sh
wget -qO- https://raw.githubusercontent.com/U9iN/luci-theme-netframe/main/install.sh | sh
```

Или через `curl`:

```sh
curl -fsSL https://raw.githubusercontent.com/U9iN/luci-theme-netframe/main/install.sh | sh
```

После установки обновите страницу LuCI с очисткой кэша (`Ctrl+Shift+R`). Настройки темы доступны в **Система → Система → Язык и тема** и в **Система → NetFrame Theme**.

## Удаление

```sh
wget -qO- https://raw.githubusercontent.com/U9iN/luci-theme-netframe/main/uninstall.sh | sh
```

## Горячие клавиши

| Сочетание | Действие |
| :--- | :--- |
| `Ctrl+` `` ` `` или `Alt+T` | Открыть / скрыть выдвижной мини-терминал (требуется `luci-app-ttyd`) |

## Лицензия и благодарности

Распространяется под лицензией [Apache License 2.0](LICENSE).
Основана на [luci-theme-proton2025](https://github.com/ChesterGoodiny/luci-theme-proton2025) от ChesterGoodiny. Полный список сторонних компонентов см. в [NOTICE](NOTICE).
