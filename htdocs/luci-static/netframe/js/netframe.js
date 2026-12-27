(function () {
  'use strict';

  var THEMES = {
    blue:    { hex: '#58a6ff', hover: '#79c0ff', dark: '#1f6feb', rgb: '88, 166, 255', cardRgb: '22, 27, 34', bg: '#0d1117', bg2: '#161b22', bg3: '#21262d', text: '#e6edf3', label: 'Blue' },
    cyan:    { hex: '#2de2e6', hover: '#6ff2f5', dark: '#0e9aa7', rgb: '45, 226, 230', cardRgb: '20, 25, 35', bg: '#0a0c10', bg2: '#141923', bg3: '#1e2532', text: '#d8e2ec', label: 'Cyan' },
    emerald: { hex: '#3fb950', hover: '#56d364', dark: '#238636', rgb: '63, 185, 80',  cardRgb: '19, 29, 25', bg: '#0b110f', bg2: '#131d19', bg3: '#1c2a24', text: '#e3efe8', label: 'Emerald' },
    amber:   { hex: '#e3b341', hover: '#f2cc60', dark: '#9e6a03', rgb: '227, 179, 65', cardRgb: '27, 24, 19', bg: '#110f0c', bg2: '#1b1813', bg3: '#27221b', text: '#f0eae0', label: 'Amber' }
  };

  var THEME_SLUG = 'netframe';
  var XTERM_BASE = '/luci-static/netframe/xterm';
  var I18N = {
    en: {
      settingsTitle: 'NetFrame Theme Settings',
      settingsDescr: 'Presets, live 2D color picker, background effects, and native xterm.js terminal (applied instantly).',
      paletteTitle: 'Color Palette',
      customColorDesc: 'Custom color',
      fontTitle: 'Interface Font',
      fontDescr: 'Local presets work offline; Custom Font loads from your device or optionally from Google Fonts.',
      fontInter: 'Inter (local)',
      fontSystem: 'System UI',
      fontJetbrains: 'JetBrains Mono (local)',
      fontExo2: 'Exo 2 (local)',
      fontCustom: 'Custom font...',
      fontPlaceholder: 'e.g. Times New Roman, Fira Code, Montserrat',
      applyBtn: 'Apply',
      gfontCheck: 'Load from Google Fonts (if not installed locally)',
      bgAnimTitle: 'Background Animation',
      bgAnimDescr: 'Live accent-colored canvas background (auto-pauses on hidden tabs).',
      bgMatrix: 'Matrix (0/1)',
      bgNetwork: 'Network Graph',
      bgHexgrid: 'Hexagonal Grid',
      bgOff: 'Off',
      glassTitle: 'Card Opacity (Glass)',
      glassDescr: 'Panel translucency: from deep glassmorphism (45%) to nearly solid (98%).',
      bgOpTitle: 'Background Brightness',
      bgOpDescr: 'Opacity of Matrix, Network Graph, or Hex Grid animation.',
      glowTitle: 'Neon Glow Intensity',
      glowDescr: 'Strength of hover and accent glow (0% for crisp flat mode).',
      crtTitle: 'CRT Scanlines',
      crtDescr: 'Subtle retro scanline overlay across the interface.',
      nativeTermTitle: 'Native Translucent xterm.js',
      nativeTermDescr: 'Glassmorphic ttyd terminal with live palette sync and HTTP clipboard copy.',
      drawerTitle: 'Slide-Up Mini Terminal (Ctrl+`)',
      drawerDescr: 'Floating xterm.js console over any LuCI page via Ctrl+` / Alt+T or >_ in header (requires ttyd).',
      termFontTitle: 'Terminal Font Size',
      termFontDescr: 'Can also be adjusted with A- / A+ buttons in the terminal header.',
      termKeysTitle: 'Quick Keys Bar',
      termKeysDescr: 'Bottom bar with Esc, Tab, Ctrl+C/D/L/R, and arrow keys.',
      keysAlways: 'Always',
      keysMobile: 'Mobile only',
      keysOff: 'Hidden',
      noteStandalone: 'Settings apply instantly and are stored in browser localStorage.',
      noteInline: 'Stored in browser localStorage. Also available in System -> NetFrame Theme.',
      saveRouterBtn: 'Save to Router (All Devices)',
      savingRouter: 'Saving...',
      savedRouterOk: 'Saved to router ✓',
      savedRouterErr: 'Save failed (check login)',
      resetBtn: 'Reset to Defaults',
      pastePrompt: 'Paste text to send to terminal:',
      drawerBtnTitle: 'Mini Terminal (Ctrl+` or Alt+T)',
      drawerResizeTitle: 'Drag to resize height',
      drawerFullTitle: 'Open full-screen terminal',
      drawerCloseTitle: 'Minimize (Ctrl+`)'
    },
    ru: {
      settingsTitle: 'NetFrame Theme Settings',
      settingsDescr: 'Пресеты, динамическая палитра, фоновые эффекты и нативный xterm.js-терминал (применяются мгновенно).',
      paletteTitle: 'Цветовая палитра',
      customColorDesc: 'Свой цвет',
      fontTitle: 'Шрифт интерфейса',
      fontDescr: 'Локальные пресеты работают офлайн; «Свой шрифт» берётся с устройства или с Google Fonts.',
      fontInter: 'Inter (локальный)',
      fontSystem: 'System UI (системный)',
      fontJetbrains: 'JetBrains Mono (локальный)',
      fontExo2: 'Exo 2 (локальный)',
      fontCustom: 'Свой шрифт...',
      fontPlaceholder: 'Например: Times New Roman, Fira Code, Montserrat',
      applyBtn: 'Применить',
      gfontCheck: 'Подгружать с Google Fonts (если шрифта нет на устройстве)',
      bgAnimTitle: 'Фоновая анимация',
      bgAnimDescr: 'Стиль живого canvas-фона в цвете акцента (автопауза на скрытой вкладке).',
      bgMatrix: 'Матрица (0/1)',
      bgNetwork: 'Сетевой граф',
      bgHexgrid: 'Гексагональная сетка',
      bgOff: 'Выкл',
      glassTitle: 'Прозрачность карточек (стекло)',
      glassDescr: 'Плотность панелей: от сильного стекла (45%) до почти непрозрачных (98%).',
      bgOpTitle: 'Яркость фоновой анимации',
      bgOpDescr: 'Насыщенность Матрицы, Сетевого графа или Гексагональной сетки.',
      glowTitle: 'Интенсивность неонового свечения',
      glowDescr: 'Сила свечения кнопок и меню при наведении (0% — строгий плоский режим).',
      crtTitle: 'CRT-сканлайны',
      crtDescr: 'Тонкая текстура ЭЛТ-экрана поверх интерфейса.',
      nativeTermTitle: 'Нативный полупрозрачный xterm.js',
      nativeTermDescr: 'Стеклянное окно терминала ttyd с синхронизацией палитры и копированием по HTTP.',
      drawerTitle: 'Выдвижной мини-терминал (Ctrl+`)',
      drawerDescr: 'Плавающая консоль xterm.js поверх любой страницы LuCI по Ctrl+` / Alt+T или кнопке >_ в шапке (требует ttyd).',
      termFontTitle: 'Размер шрифта терминала',
      termFontDescr: 'Также можно менять кнопками A- / A+ в шапке терминала.',
      termKeysTitle: 'Панель быстрых клавиш',
      termKeysDescr: 'Нижняя строка с Esc, Tab, Ctrl+C/D/L/R и стрелками.',
      keysAlways: 'Всегда',
      keysMobile: 'Только на мобильном',
      keysOff: 'Скрыть',
      noteStandalone: 'Настройки применяются мгновенно и сохраняются в браузере (localStorage).',
      noteInline: 'Сохраняется в браузере (localStorage). Также доступно в System -> NetFrame Theme.',
      saveRouterBtn: 'Сохранить на роутер (все устройства)',
      savingRouter: 'Сохранение...',
      savedRouterOk: 'Сохранено на роутер ✓',
      savedRouterErr: 'Ошибка сохранения',
      resetBtn: 'Сбросить по умолчанию',
      pastePrompt: 'Вставьте текст для отправки в терминал:',
      drawerBtnTitle: 'Мини-терминал (Ctrl+` или Alt+T)',
      drawerResizeTitle: 'Потяните, чтобы изменить высоту',
      drawerFullTitle: 'Открыть полный экран терминала',
      drawerCloseTitle: 'Свернуть (Ctrl+`)'
    }
  };

  function getUiLang() {
    var htmlLang = (document.documentElement && document.documentElement.getAttribute('lang')) || '';
    var bodyCls = (document.body && document.body.className) || '';
    if (/^ru/i.test(htmlLang.trim()) || /\blang_ru\b/i.test(bodyCls)) return 'ru';
    return 'en';
  }

  function tr(key) {
    var dict = I18N[getUiLang()] || I18N.en;
    return dict[key] || I18N.en[key] || key;
  }

  var FONTS = {
    inter:     "'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
    system:    "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    jetbrains: "'JetBrains Mono', 'Cascadia Code', 'Consolas', monospace",
    exo2:      "'Exo 2', 'Inter', system-ui, sans-serif"
  };

  var state = {
    theme: 'blue',
    customHex: '#42b0f5',
    font: 'inter',
    customFont: '',
    customGfont: false,
    bgAnim: 'matrix',
    matrix: true,
    glassOpacity: 76,
    bgOpacity: 16,
    glowLevel: 100,
    scanlines: true,
    nativeTerm: true,
    termDrawer: true,
    termDrawerHeight: 340,
    ttydWsUrl: '',
    termFont: 13,
    termKeys: 'always'
  };

  function normalizeHex(str) {
    if (!str) return null;
    var s = String(str).trim().replace(/^#/, '');
    if (/^[0-9a-fA-F]{3}$/.test(s)) {
      s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2];
    }
    if (!/^[0-9a-fA-F]{6}$/.test(s)) return null;
    return '#' + s.toLowerCase();
  }

  function hexToRgb(hex) {
    var h = normalizeHex(hex) || '#42b0f5';
    return {
      r: parseInt(h.slice(1, 3), 16),
      g: parseInt(h.slice(3, 5), 16),
      b: parseInt(h.slice(5, 7), 16)
    };
  }

  function rgbToHex(r, g, b) {
    function c(v) {
      var n = Math.max(0, Math.min(255, Math.round(v)));
      return (n < 16 ? '0' : '') + n.toString(16);
    }
    return '#' + c(r) + c(g) + c(b);
  }

  function rgbToHsv(r, g, b) {
    var rn = r / 255, gn = g / 255, bn = b / 255;
    var max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn);
    var d = max - min;
    var h = 0;
    if (d !== 0) {
      if (max === rn) h = ((gn - bn) / d) % 6;
      else if (max === gn) h = (bn - rn) / d + 2;
      else h = (rn - gn) / d + 4;
      h = Math.round(h * 60);
      if (h < 0) h += 360;
    }
    var s = max === 0 ? 0 : (d / max) * 100;
    var v = max * 100;
    return { h: h, s: s, v: v };
  }

  function hsvToRgb(h, s, v) {
    var hh = ((h % 360) + 360) % 360;
    var ss = Math.max(0, Math.min(100, s)) / 100;
    var vv = Math.max(0, Math.min(100, v)) / 100;
    var c = vv * ss;
    var x = c * (1 - Math.abs(((hh / 60) % 2) - 1));
    var m = vv - c;
    var r = 0, g = 0, b = 0;
    if (hh < 60) { r = c; g = x; }
    else if (hh < 120) { r = x; g = c; }
    else if (hh < 180) { g = c; b = x; }
    else if (hh < 240) { g = x; b = c; }
    else if (hh < 300) { r = x; b = c; }
    else { r = c; b = x; }
    return {
      r: Math.round((r + m) * 255),
      g: Math.round((g + m) * 255),
      b: Math.round((b + m) * 255)
    };
  }

  function rgbToHsl(r, g, b) {
    var rn = r / 255, gn = g / 255, bn = b / 255;
    var max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn);
    var l = (max + min) / 2;
    var h = 0, s = 0;
    if (max !== min) {
      var d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
      else if (max === gn) h = (bn - rn) / d + 2;
      else h = (rn - gn) / d + 4;
      h *= 60;
    }
    return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
  }

  function hslToRgb(h, s, l) {
    var hh = ((h % 360) + 360) % 360 / 360;
    var ss = Math.max(0, Math.min(100, s)) / 100;
    var ll = Math.max(0, Math.min(100, l)) / 100;
    if (ss === 0) {
      var v = Math.round(ll * 255);
      return { r: v, g: v, b: v };
    }
    function hue2rgb(p, q, t) {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    }
    var q = ll < 0.5 ? ll * (1 + ss) : ll + ss - ll * ss;
    var p = 2 * ll - q;
    return {
      r: Math.round(hue2rgb(p, q, hh + 1 / 3) * 255),
      g: Math.round(hue2rgb(p, q, hh) * 255),
      b: Math.round(hue2rgb(p, q, hh - 1 / 3) * 255)
    };
  }

  function relLuminance(r, g, b) {
    function lin(v) {
      var n = v / 255;
      return n <= 0.03928 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4);
    }
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  }

  function contrastInk(hex) {
    var rgb = hexToRgb(hex);
    var lum = relLuminance(rgb.r, rgb.g, rgb.b);
    return lum > 0.30 ? '#0b0f14' : '#f8fafc';
  }

  function readableAccentText(hex) {
    var rgb = hexToRgb(hex);
    var hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    if (hsl.l >= 52) return hex;
    var lifted = hslToRgb(hsl.h, Math.min(100, hsl.s), 60);
    return rgbToHex(lifted.r, lifted.g, lifted.b);
  }

  function buildCustomTheme(hex) {
    var clean = normalizeHex(hex) || '#42b0f5';
    var rgb = hexToRgb(clean);
    var hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    var hoverL = hsl.l > 82 ? Math.max(70, hsl.l - 10) : Math.min(92, hsl.l + 10);
    var hoverRgb = hslToRgb(hsl.h, Math.min(100, hsl.s + 4), hoverL);
    var darkRgb = hslToRgb(hsl.h, Math.min(100, hsl.s + 5), Math.max(18, hsl.l - 22));
    var bgSat = Math.min(22, Math.round(hsl.s * 0.34));
    var bgRgb = hslToRgb(hsl.h, bgSat, 5.5);
    var bg2Rgb = hslToRgb(hsl.h, bgSat, 10);
    var bg3Rgb = hslToRgb(hsl.h, Math.max(8, bgSat - 2), 14.5);
    var borderRgb = hslToRgb(hsl.h, Math.max(8, bgSat - 4), 21);
    var hoverHex = rgbToHex(hoverRgb.r, hoverRgb.g, hoverRgb.b);
    var onPrimary = contrastInk(clean);
    var onHover = contrastInk(hoverHex);
    return {
      hex: clean,
      hover: hoverHex,
      dark: rgbToHex(darkRgb.r, darkRgb.g, darkRgb.b),
      rgb: rgb.r + ', ' + rgb.g + ', ' + rgb.b,
      cardRgb: bg2Rgb.r + ', ' + bg2Rgb.g + ', ' + bg2Rgb.b,
      bg: rgbToHex(bgRgb.r, bgRgb.g, bgRgb.b),
      bg2: rgbToHex(bg2Rgb.r, bg2Rgb.g, bg2Rgb.b),
      bg3: rgbToHex(bg3Rgb.r, bg3Rgb.g, bg3Rgb.b),
      border: rgbToHex(borderRgb.r, borderRgb.g, borderRgb.b),
      panelBg: 'rgba(' + bg2Rgb.r + ', ' + bg2Rgb.g + ', ' + bg2Rgb.b + ', 0.76)',
      termBg: 'rgba(' + bgRgb.r + ', ' + bgRgb.g + ', ' + bgRgb.b + ', 0.80)',
      sidebarBg: 'rgba(' + bgRgb.r + ', ' + bgRgb.g + ', ' + bgRgb.b + ', 0.88)',
      headerBg: 'rgba(' + bg2Rgb.r + ', ' + bg2Rgb.g + ', ' + bg2Rgb.b + ', 0.92)',
      onPrimary: onPrimary,
      onHover: onHover,
      accentText: readableAccentText(clean),
      text: '#e6edf3',
      label: 'Custom'
    };
  }

  function getActiveThemeObj(name) {
    if (name === 'custom') return buildCustomTheme(state.customHex);
    return THEMES[name] || THEMES.blue;
  }

  var currentAccentHex = THEMES.blue.hex;
  var currentAccentRgb = THEMES.blue.rgb;
  var activeTermInstances = [];
  var xtermLoadPromise = null;

  function storageGet(k, defVal) {
    try {
      var v = localStorage.getItem(k);
      return v === null ? defVal : v;
    } catch (e) {
      return defVal;
    }
  }

  function storageSet(k, v) {
    try { localStorage.setItem(k, String(v)); } catch (e) {}
  }

  function getUciDefaults() {
    var u = window.__CYBER_UCI_DEFAULTS__;
    return (u && typeof u === 'object') ? u : {};
  }

  function pickSetting(lsKey, uciKey, fallback) {
    var ls = storageGet(lsKey, null);
    if (ls !== null) return ls;
    var u = getUciDefaults();
    if (Object.prototype.hasOwnProperty.call(u, uciKey) && u[uciKey] !== null && u[uciKey] !== undefined) {
      return String(u[uciKey]);
    }
    return fallback;
  }

  function loadState() {
    var legacyAnim = storageGet('luci_netframe_anim', null);
    state.customHex = normalizeHex(pickSetting('luci_netframe_custom_hex', 'custom_hex', '#42b0f5')) || '#42b0f5';
    state.theme = pickSetting('luci_netframe_theme', 'theme', 'blue');
    if (state.theme !== 'custom' && !THEMES[state.theme]) state.theme = 'blue';
    state.font = pickSetting('luci_netframe_font', 'font', 'inter');
    if (state.font !== 'custom' && !FONTS[state.font]) state.font = 'inter';
    state.customFont = pickSetting('luci_netframe_custom_font', 'custom_font', '');
    state.customGfont = pickSetting('luci_netframe_custom_gfont', 'custom_gfont', '0') === '1';
    var savedBg = pickSetting('luci_netframe_bg_anim', 'bg_anim', '');
    if (savedBg === 'matrix' || savedBg === 'network' || savedBg === 'hexgrid' || savedBg === 'off') {
      state.bgAnim = savedBg;
    } else {
      var oldMat = storageGet('luci_netframe_matrix', legacyAnim !== null ? legacyAnim : '1') === '1';
      state.bgAnim = oldMat ? 'matrix' : 'off';
    }
    state.matrix = state.bgAnim !== 'off';
    var go = parseInt(pickSetting('luci_netframe_glass_opacity', 'glass_opacity', '76'), 10);
    state.glassOpacity = (go >= 45 && go <= 98) ? go : 76;
    var bo = parseInt(pickSetting('luci_netframe_bg_opacity', 'bg_opacity', '16'), 10);
    state.bgOpacity = (bo >= 5 && bo <= 50) ? bo : 16;
    var gl = parseInt(pickSetting('luci_netframe_glow_level', 'glow_level', '100'), 10);
    state.glowLevel = (gl >= 0 && gl <= 150) ? gl : 100;
    state.scanlines = pickSetting('luci_netframe_scanlines', 'scanlines', legacyAnim !== null ? legacyAnim : '1') === '1';
    state.nativeTerm = pickSetting('luci_netframe_native_term', 'native_term', '1') === '1';
    state.termDrawer = pickSetting('luci_netframe_term_drawer', 'term_drawer', '1') === '1';
    var dh = parseInt(storageGet('luci_netframe_term_drawer_h', '340'), 10);
    state.termDrawerHeight = (dh >= 180 && dh <= 900) ? dh : 340;
    state.ttydWsUrl = storageGet('luci_netframe_ttyd_ws', '');
    var f = parseInt(pickSetting('luci_netframe_term_font', 'term_font', '13'), 10);
    state.termFont = (f >= 10 && f <= 22) ? f : 13;
    var tk = pickSetting('luci_netframe_term_keys', 'term_keys', 'always');
    state.termKeys = (tk === 'always' || tk === 'mobile' || tk === 'off') ? tk : 'always';
  }

  function saveStateToRouter() {
    var sid = (window.L && window.L.env && window.L.env.sessionid) || '';
    var ubusUrl = (window.L && window.L.env && window.L.env.ubuspath) || '/ubus/';
    if (!sid || typeof window.fetch !== 'function') {
      return Promise.reject(new Error('No active LuCI session'));
    }
    var vals = {
      theme: state.theme,
      custom_hex: state.customHex,
      font: state.font,
      custom_font: state.customFont || '',
      custom_gfont: state.customGfont ? '1' : '0',
      bg_anim: state.bgAnim,
      glass_opacity: String(state.glassOpacity),
      bg_opacity: String(state.bgOpacity),
      glow_level: String(state.glowLevel),
      scanlines: state.scanlines ? '1' : '0',
      native_term: state.nativeTerm ? '1' : '0',
      term_drawer: state.termDrawer ? '1' : '0',
      term_font: String(state.termFont),
      term_keys: state.termKeys
    };
    var body = [
      { jsonrpc: '2.0', id: 1, method: 'call', params: [sid, 'uci', 'set', { config: THEME_SLUG, section: 'settings', values: vals }] },
      { jsonrpc: '2.0', id: 2, method: 'call', params: [sid, 'uci', 'commit', { config: THEME_SLUG }] }
    ];
    return window.fetch(ubusUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      credentials: 'same-origin'
    }).then(function (resp) {
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      return resp.json();
    }).then(function (res) {
      if (!Array.isArray(res) || res.length < 2) throw new Error('Invalid ubus response');
      for (var i = 0; i < res.length; i++) {
        if (!res[i] || !Array.isArray(res[i].result) || res[i].result[0] !== 0) {
          throw new Error('ubus error ' + (res[i] && res[i].result ? res[i].result[0] : 'unknown'));
        }
      }
      window.__CYBER_UCI_DEFAULTS__ = vals;
      return true;
    });
  }

  function fallbackCopy(text, onDone) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    } catch (e) {}
    if (onDone) onDone();
  }

  function copyTextCompat(text, onDone) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        if (onDone) onDone();
      }).catch(function () {
        fallbackCopy(text, onDone);
      });
      return;
    }
    fallbackCopy(text, onDone);
  }

  function buildXtermTheme(name) {
    var t = getActiveThemeObj(name);
    return {
      background: 'rgba(0, 0, 0, 0)',
      foreground: t.text,
      cursor: t.hex,
      cursorAccent: t.bg,
      selectionBackground: 'rgba(' + t.rgb + ', 0.28)',
      black: '#484f58',
      red: '#ff7b72',
      green: '#3fb950',
      yellow: '#d29922',
      blue: '#58a6ff',
      magenta: '#bc8cff',
      cyan: '#39c5cf',
      white: '#b1bac4',
      brightBlack: '#6e7681',
      brightRed: '#ffa198',
      brightGreen: '#56d364',
      brightYellow: '#e3b341',
      brightBlue: '#79c0ff',
      brightMagenta: '#d2a8ff',
      brightCyan: '#56d4dd',
      brightWhite: '#f0f6fc'
    };
  }

  var syncMatrixLoop = function () {};
  var syncDrawerVisibility = function () {};
  var toggleDrawer = function () {};

  function applyTheme(name, persist) {
    if (name !== 'custom' && !THEMES[name]) name = 'blue';
    state.theme = name;
    var t = getActiveThemeObj(name);
    var root = document.documentElement;
    currentAccentHex = t.hex;
    currentAccentRgb = t.rgb;
    root.setAttribute('data-cyber-theme', name);

    var customCoVars = [
      '--co-bg', '--co-bg2', '--co-bg3', '--co-card-rgb', '--co-panel-bg',
      '--co-term-bg', '--co-sidebar-bg', '--co-header-bg', '--co-border',
      '--co-border-a', '--co-text', '--co-accent', '--co-accent-hover',
      '--co-accent-dark', '--co-accent-rgb'
    ];
    if (name === 'custom') {
      var coMap = {
        '--co-bg':           t.bg,
        '--co-bg2':          t.bg2,
        '--co-bg3':          t.bg3,
        '--co-card-rgb':     t.cardRgb,
        '--co-panel-bg':     t.panelBg,
        '--co-term-bg':      t.termBg,
        '--co-sidebar-bg':   t.sidebarBg,
        '--co-header-bg':    t.headerBg,
        '--co-border':       t.border,
        '--co-border-a':     'rgba(' + t.rgb + ', 0.34)',
        '--co-text':         t.text,
        '--co-accent':       t.hex,
        '--co-accent-hover': t.hover,
        '--co-accent-dark':  t.dark,
        '--co-accent-rgb':   t.rgb
      };
      Object.keys(coMap).forEach(function (k) {
        root.style.setProperty(k, coMap[k], 'important');
      });
    } else {
      customCoVars.forEach(function (k) {
        root.style.removeProperty(k);
      });
    }

    var onAccent = t.onPrimary || contrastInk(t.hex);
    var onAccentHover = t.onHover || contrastInk(t.hover);
    var accentText = t.accentText || readableAccentText(t.hex);
    var onDivider = onAccent === '#0b0f14' ? 'rgba(11, 15, 20, 0.25)' : 'rgba(248, 250, 252, 0.28)';

    var vars = {
      '--co-on-accent':         onAccent,
      '--co-on-accent-hover':   onAccentHover,
      '--co-on-accent-divider': onDivider,
      '--co-accent-text':       accentText,
      '--proton-accent':        t.hex,
      '--proton-accent-hover':  t.hover,
      '--proton-accent-glow':   'rgba(' + t.rgb + ', 0.32)',
      '--proton-accent-rgb':    t.rgb,
      '--primary-color-high':   t.hex,
      '--primary-color-medium': t.hover,
      '--primary-color-low':    t.dark,
      '--on-primary-color':     onAccent,
      '--proton-bg':            t.bg,
      '--proton-bg-primary':    t.bg,
      '--proton-bg-secondary':  t.bg2,
      '--proton-bg-tertiary':   t.bg3,
      '--proton-bg-solid':      t.bg,
      '--proton-card-rgb':      t.cardRgb,
      '--proton-card-solid':    t.bg2
    };
    Object.keys(vars).forEach(function (k) {
      root.style.setProperty(k, vars[k], 'important');
    });

    var xtTheme = buildXtermTheme(name);
    activeTermInstances = activeTermInstances.filter(function (inst) {
      if (!inst.shell || !document.body.contains(inst.shell)) {
        inst.dispose();
        return false;
      }
      try { inst.term.options.theme = xtTheme; } catch (e) {}
      return true;
    });

    applyVisualSliders();
    if (persist !== false) storageSet('luci_netframe_theme', name);
  }

  function applyFont() {
    var root = document.documentElement;
    var existingGf = document.getElementById('cyberCustomGfont');
    var family = FONTS.inter;

    if (state.font === 'custom') {
      var cleanName = String(state.customFont || '').trim().replace(/['";<>]/g, '');
      if (cleanName) {
        family = "'" + cleanName + "', 'Inter', system-ui, sans-serif";
        if (state.customGfont) {
          var href = 'https://fonts.googleapis.com/css2?family=' + encodeURIComponent(cleanName).replace(/%20/g, '+') + ':wght@400;600;700&display=swap';
          if (!existingGf) {
            existingGf = document.createElement('link');
            existingGf.id = 'cyberCustomGfont';
            existingGf.rel = 'stylesheet';
            document.head.appendChild(existingGf);
          }
          if (existingGf.getAttribute('href') !== href) {
            existingGf.setAttribute('href', href);
          }
        } else if (existingGf && existingGf.parentNode) {
          existingGf.parentNode.removeChild(existingGf);
        }
      } else if (existingGf && existingGf.parentNode) {
        existingGf.parentNode.removeChild(existingGf);
      }
    } else {
      family = FONTS[state.font] || FONTS.inter;
      if (existingGf && existingGf.parentNode) {
        existingGf.parentNode.removeChild(existingGf);
      }
    }

    root.style.setProperty('--co-font-ui', family, 'important');
    root.style.setProperty('--proton-font-family', family, 'important');
  }

  var resetBgScene = function () {};

  function applyVisualSliders() {
    var root = document.documentElement;
    var t = getActiveThemeObj(state.theme);
    var alpha = Math.max(0.45, Math.min(0.98, state.glassOpacity / 100));
    var termAlpha = Math.min(0.96, alpha + 0.04);
    var blurPx = alpha >= 0.95 ? 0 : Math.round((1 - alpha) * 18);
    var bgRgb = hexToRgb(t.bg);

    root.style.setProperty('--co-panel-bg', 'rgba(' + t.cardRgb + ', ' + alpha.toFixed(2) + ')', 'important');
    root.style.setProperty('--co-term-bg', 'rgba(' + bgRgb.r + ', ' + bgRgb.g + ', ' + bgRgb.b + ', ' + termAlpha.toFixed(2) + ')', 'important');
    root.style.setProperty('--co-glass-blur', blurPx + 'px', 'important');

    var bgOp = Math.max(0.05, Math.min(0.50, state.bgOpacity / 100));
    root.style.setProperty('--co-bg-anim-opacity', bgOp.toFixed(2), 'important');

    var gScale = Math.max(0, Math.min(1.5, state.glowLevel / 100));
    root.style.setProperty('--co-glow-alpha', (0.42 * gScale).toFixed(3), 'important');
    root.style.setProperty('--co-glow-strong', (0.50 * gScale).toFixed(3), 'important');
    root.style.setProperty('--co-glow-radius', Math.round(16 * gScale) + 'px', 'important');
    root.style.setProperty('--co-glow-radius-strong', Math.round(20 * gScale) + 'px', 'important');
  }

  function applyEffects() {
    if (!document.body) return;
    state.matrix = state.bgAnim !== 'off';
    document.documentElement.setAttribute('data-cyber-bg-anim', state.bgAnim);
    document.body.classList.toggle('cyber-no-matrix', !state.matrix);
    document.body.classList.toggle('cyber-no-scanlines', !state.scanlines);
    applyVisualSliders();
    syncMatrixLoop();
  }

  function applyTermKeysMode() {
    var bars = document.querySelectorAll('.cyber-term-keys');
    for (var i = 0; i < bars.length; i++) {
      bars[i].classList.remove('keys-mobile', 'keys-off');
      if (state.termKeys === 'mobile') bars[i].classList.add('keys-mobile');
      else if (state.termKeys === 'off') bars[i].classList.add('keys-off');
    }
  }

  window.CyberOverlay = {
    getState: function () {
      return {
        theme: state.theme,
        customHex: state.customHex,
        font: state.font,
        customFont: state.customFont,
        customGfont: state.customGfont,
        bgAnim: state.bgAnim,
        glassOpacity: state.glassOpacity,
        bgOpacity: state.bgOpacity,
        glowLevel: state.glowLevel,
        matrix: state.matrix,
        scanlines: state.scanlines,
        nativeTerm: state.nativeTerm,
        termDrawer: state.termDrawer,
        termFont: state.termFont,
        termKeys: state.termKeys
      };
    },
    setTheme: function (name) { applyTheme(name, true); },
    setCustomHex: function (hex, persist) {
      var clean = normalizeHex(hex);
      if (!clean) return;
      state.customHex = clean;
      if (persist !== false) storageSet('luci_netframe_custom_hex', clean);
      applyTheme('custom', persist);
    },
    setFont: function (id) {
      state.font = (id === 'custom' || FONTS[id]) ? id : 'inter';
      storageSet('luci_netframe_font', state.font);
      applyFont();
    },
    setCustomFont: function (name, useGfont) {
      state.customFont = String(name || '').trim();
      state.customGfont = !!useGfont;
      storageSet('luci_netframe_custom_font', state.customFont);
      storageSet('luci_netframe_custom_gfont', state.customGfont ? '1' : '0');
      if (state.font !== 'custom') {
        state.font = 'custom';
        storageSet('luci_netframe_font', 'custom');
      }
      applyFont();
    },
    setBgAnim: function (mode) {
      if (mode !== 'matrix' && mode !== 'network' && mode !== 'hexgrid' && mode !== 'off') mode = 'matrix';
      state.bgAnim = mode;
      state.matrix = mode !== 'off';
      storageSet('luci_netframe_bg_anim', mode);
      storageSet('luci_netframe_matrix', state.matrix ? '1' : '0');
      resetBgScene();
      applyEffects();
    },
    setMatrix: function (on) {
      window.CyberOverlay.setBgAnim(on ? 'matrix' : 'off');
    },
    setGlassOpacity: function (pct, persist) {
      var v = Math.max(45, Math.min(98, parseInt(pct, 10) || 76));
      state.glassOpacity = v;
      if (persist !== false) storageSet('luci_netframe_glass_opacity', v);
      applyVisualSliders();
    },
    setBgOpacity: function (pct, persist) {
      var v = Math.max(5, Math.min(50, parseInt(pct, 10) || 16));
      state.bgOpacity = v;
      if (persist !== false) storageSet('luci_netframe_bg_opacity', v);
      applyVisualSliders();
    },
    setGlowLevel: function (pct, persist) {
      var v = Math.max(0, Math.min(150, parseInt(pct, 10)));
      if (isNaN(v)) v = 100;
      state.glowLevel = v;
      if (persist !== false) storageSet('luci_netframe_glow_level', v);
      applyVisualSliders();
    },
    setScanlines: function (on) {
      state.scanlines = !!on;
      storageSet('luci_netframe_scanlines', state.scanlines ? '1' : '0');
      applyEffects();
    },
    setNativeTerm: function (on) {
      state.nativeTerm = !!on;
      storageSet('luci_netframe_native_term', state.nativeTerm ? '1' : '0');
    },
    setTermDrawer: function (on) {
      state.termDrawer = !!on;
      storageSet('luci_netframe_term_drawer', state.termDrawer ? '1' : '0');
      syncDrawerVisibility();
    },
    toggleTermDrawer: function () {
      toggleDrawer();
    },
    setTermFont: function (px) {
      var v = Math.max(10, Math.min(22, parseInt(px, 10) || 13));
      state.termFont = v;
      storageSet('luci_netframe_term_font', v);
    },
    setTermKeys: function (mode) {
      state.termKeys = (mode === 'mobile' || mode === 'off') ? mode : 'always';
      storageSet('luci_netframe_term_keys', state.termKeys);
      applyTermKeysMode();
      syncDrawerVisibility();
    },
    saveToRouter: function () { return saveStateToRouter(); },
    resetDefaults: function () {
      ['luci_netframe_theme', 'luci_netframe_custom_hex', 'luci_netframe_font', 'luci_netframe_custom_font', 'luci_netframe_custom_gfont', 'luci_netframe_anim', 'luci_netframe_bg_anim', 'luci_netframe_matrix', 'luci_netframe_glass_opacity', 'luci_netframe_bg_opacity', 'luci_netframe_glow_level', 'luci_netframe_scanlines',
       'luci_netframe_native_term', 'luci_netframe_term_drawer', 'luci_netframe_term_drawer_h', 'luci_netframe_term_font', 'luci_netframe_term_keys'].forEach(function (k) {
        try { localStorage.removeItem(k); } catch (e) {}
      });
      loadState();
      applyTheme(state.theme);
      applyFont();
      applyEffects();
    }
  };

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function ensureXtermLoaded() {
    if (xtermLoadPromise) return xtermLoadPromise;
    xtermLoadPromise = new Promise(function (resolve, reject) {
      if (!document.getElementById('cyberXtermCss')) {
        var link = document.createElement('link');
        link.id = 'cyberXtermCss';
        link.rel = 'stylesheet';
        link.href = XTERM_BASE + '/xterm.css';
        document.head.appendChild(link);
      }
      loadScript(XTERM_BASE + '/xterm.js')
        .then(function () { return loadScript(XTERM_BASE + '/addon-fit.js'); })
        .then(function () {
          var TermCtor = typeof window.Terminal === 'function'
            ? window.Terminal
            : (window.Terminal && window.Terminal.Terminal);
          var FitCtor = window.FitAddon && (window.FitAddon.FitAddon || window.FitAddon);
          if (!TermCtor || !FitCtor) {
            reject(new Error('xterm constructors missing'));
            return;
          }
          resolve({ Terminal: TermCtor, FitAddon: FitCtor });
        })
        .catch(reject);
    });
    return xtermLoadPromise;
  }

  function upgradeTtydIframe(iframe) {
    if (!state.nativeTerm) return;
    if (!iframe || iframe.dataset.cyberUpgraded || iframe.dataset.cyberClassic) return;
    var rawSrc = iframe.getAttribute('src') || '';
    if (!rawSrc || rawSrc === 'about:blank' || (rawSrc.indexOf('7681') === -1 && rawSrc.indexOf('ttyd') === -1)) return;
    iframe.dataset.cyberUpgraded = '1';
    iframe.dataset.cyberOrigSrc = rawSrc;

    var parsed;
    try {
      parsed = new URL(rawSrc, window.location.href);
    } catch (e) {
      return;
    }
    var wsProto = parsed.protocol === 'https:' ? 'wss:' : 'ws:';
    var basePath = parsed.pathname.replace(/\/+$/, '');
    var wsUrl = wsProto + '//' + parsed.host + basePath + '/ws';
    state.ttydWsUrl = wsUrl;
    storageSet('luci_netframe_ttyd_ws', wsUrl);

    iframe.classList.add('cyber-ttyd-hidden');
    iframe.setAttribute('src', 'about:blank');

    ensureXtermLoaded().then(function (lib) {
      if (!iframe.parentNode) return;

      var shell = document.createElement('div');
      shell.className = 'cyber-term-shell';

      var bar = document.createElement('div');
      bar.className = 'cyber-term-bar';

      var titleWrap = document.createElement('div');
      titleWrap.className = 'cyber-term-title-wrap';
      var dot = document.createElement('span');
      dot.className = 'cyber-term-dot';
      var titleEl = document.createElement('span');
      titleEl.className = 'cyber-term-title';
      titleEl.textContent = 'Terminal — connecting...';
      titleWrap.appendChild(dot);
      titleWrap.appendChild(titleEl);

      var actions = document.createElement('div');
      actions.className = 'cyber-term-actions';
      var btnPaste = document.createElement('button');
      btnPaste.type = 'button';
      btnPaste.className = 'cyber-term-btn';
      btnPaste.title = 'Paste into terminal (Ctrl+V / Ctrl+Shift+V)';
      btnPaste.textContent = 'Paste';
      var btnDec = document.createElement('button');
      btnDec.type = 'button';
      btnDec.className = 'cyber-term-btn';
      btnDec.textContent = 'A-';
      var btnInc = document.createElement('button');
      btnInc.type = 'button';
      btnInc.className = 'cyber-term-btn';
      btnInc.textContent = 'A+';
      var btnReconn = document.createElement('button');
      btnReconn.type = 'button';
      btnReconn.className = 'cyber-term-btn';
      btnReconn.textContent = 'Reconnect';
      var btnClassic = document.createElement('button');
      btnClassic.type = 'button';
      btnClassic.className = 'cyber-term-btn';
      btnClassic.title = 'Switch back to default ttyd iframe';
      btnClassic.textContent = 'Classic';

      actions.appendChild(btnPaste);
      actions.appendChild(btnDec);
      actions.appendChild(btnInc);
      actions.appendChild(btnReconn);
      actions.appendChild(btnClassic);

      bar.appendChild(titleWrap);
      bar.appendChild(actions);

      var body = document.createElement('div');
      body.className = 'cyber-term-body';

      var keysBar = document.createElement('div');
      keysBar.className = 'cyber-term-keys';
      if (state.termKeys === 'mobile') keysBar.classList.add('keys-mobile');
      else if (state.termKeys === 'off') keysBar.classList.add('keys-off');

      var ctrlArmed = false;
      var ctrlBtn = null;

      var quickKeys = [
        { label: 'Esc',    seq: '\x1b',   title: 'Escape' },
        { label: 'Tab',    seq: '\t',     title: 'Autocomplete' },
        { label: 'Ctrl',   mod: 'ctrl',   title: 'Sticky Ctrl modifier' },
        { label: 'Ctrl+C', seq: '\x03',   title: 'Interrupt (SIGINT)' },
        { label: 'Ctrl+D', seq: '\x04',   title: 'EOF / Logout' },
        { label: 'Ctrl+Z', seq: '\x1a',   title: 'Suspend process' },
        { label: 'Ctrl+L', seq: '\x0c',   title: 'Clear screen' },
        { label: 'Ctrl+R', seq: '\x12',   title: 'Search history' },
        { label: 'Ctrl+U', seq: '\x15',   title: 'Clear line' },
        { label: 'Home',   seq: '\x01',   title: 'Start of line (Ctrl+A)' },
        { label: 'End',    seq: '\x05',   title: 'End of line (Ctrl+E)' },
        { label: '↑',      seq: '\x1b[A', title: 'Previous command' },
        { label: '↓',      seq: '\x1b[B', title: 'Next command' },
        { label: '←',      seq: '\x1b[D', title: 'Cursor left' },
        { label: '→',      seq: '\x1b[C', title: 'Cursor right' },
        { label: '/',      seq: '/',      title: 'Slash' },
        { label: '|',      seq: '|',      title: 'Pipe' },
        { label: '~',      seq: '~',      title: 'Home dir' },
        { label: '-',      seq: '-',      title: 'Dash' }
      ];

      shell.appendChild(bar);
      shell.appendChild(body);
      shell.appendChild(keysBar);

      iframe.parentNode.insertBefore(shell, iframe);

      var term = new lib.Terminal({
        allowTransparency: true,
        cursorBlink: true,
        fontFamily: "'JetBrains Mono', 'Cascadia Code', 'Consolas', monospace",
        fontSize: state.termFont,
        lineHeight: 1.25,
        scrollback: 3000,
        theme: buildXtermTheme(state.theme)
      });
      var fitAddon = new lib.FitAddon();
      term.loadAddon(fitAddon);
      term.open(body);

      var shellCtrlCodes = {
        KeyD: 1, KeyL: 1, KeyR: 1, KeyS: 1, KeyU: 1,
        KeyK: 1, KeyP: 1, KeyA: 1, KeyE: 1, KeyZ: 1
      };
      term.attachCustomKeyEventHandler(function (ev) {
        if (ev.type !== 'keydown') return true;
        var code = ev.code || '';
        var mod = ev.ctrlKey || ev.metaKey;

        if (mod && ((code === 'KeyC' && term.hasSelection()) || (code === 'Insert' && term.hasSelection()))) {
          var sel = term.getSelection();
          term.clearSelection();
          ev.preventDefault();
          copyTextCompat(sel, function () { term.focus(); });
          return false;
        }
        if ((mod && code === 'KeyV') || (ev.shiftKey && code === 'Insert')) {
          return false;
        }
        if (ev.ctrlKey && !ev.shiftKey && !ev.altKey && !ev.metaKey && shellCtrlCodes[code]) {
          ev.preventDefault();
          return true;
        }
        return true;
      });

      var encoder = new TextEncoder();
      var decoder = new TextDecoder('utf-8');
      var ws = null;
      var disposed = false;

      function sendBytes(cmdChar, str) {
        if (!ws || ws.readyState !== WebSocket.OPEN) return;
        if (!str || !str.length) return;
        var payload = encoder.encode(str);
        var buf = new Uint8Array(payload.length + 1);
        buf[0] = cmdChar.charCodeAt(0);
        buf.set(payload, 1);
        ws.send(buf);
      }

      function sendResize() {
        try { fitAddon.fit(); } catch (e) {}
        if (!ws || ws.readyState !== WebSocket.OPEN) return;
        sendBytes('1', JSON.stringify({ columns: term.cols, rows: term.rows }));
      }

      function connect() {
        if (disposed) return;
        if (ws) {
          try { ws.close(); } catch (e) {}
        }
        dot.className = 'cyber-term-dot';
        titleEl.textContent = 'Terminal — connecting...';

        ws = new WebSocket(wsUrl, ['tty']);
        ws.binaryType = 'arraybuffer';

        ws.onopen = function () {
          dot.className = 'cyber-term-dot ok';
          titleEl.textContent = 'Terminal — ' + parsed.host;
          try { fitAddon.fit(); } catch (e) {}
          var initMsg = JSON.stringify({
            AuthToken: '',
            columns: term.cols || 80,
            rows: term.rows || 24
          });
          ws.send(encoder.encode(initMsg));
          term.focus();
        };

        ws.onmessage = function (ev) {
          if (!(ev.data instanceof ArrayBuffer)) return;
          var view = new Uint8Array(ev.data);
          if (view.length === 0) return;
          var cmd = String.fromCharCode(view[0]);
          var data = view.subarray(1);
          if (cmd === '0') {
            term.write(data);
          } else if (cmd === '1') {
            titleEl.textContent = decoder.decode(data) || ('Terminal — ' + parsed.host);
          }
        };

        ws.onclose = function () {
          if (disposed) return;
          dot.className = 'cyber-term-dot err';
          titleEl.textContent = 'Terminal — disconnected';
        };

        ws.onerror = function () {
          if (disposed) return;
          dot.className = 'cyber-term-dot err';
        };
      }

      term.onData(function (data) {
        if (ctrlArmed && data.length === 1) {
          var chCode = data.toUpperCase().charCodeAt(0);
          if (chCode >= 64 && chCode <= 95) {
            data = String.fromCharCode(chCode - 64);
          }
          ctrlArmed = false;
          if (ctrlBtn) ctrlBtn.classList.remove('active');
        }
        sendBytes('0', data);
      });

      quickKeys.forEach(function (item) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'cyber-term-btn';
        b.textContent = item.label;
        if (item.title) b.title = item.title;
        if (item.mod === 'ctrl') {
          ctrlBtn = b;
          b.addEventListener('click', function () {
            ctrlArmed = !ctrlArmed;
            b.classList.toggle('active', ctrlArmed);
            term.focus();
          });
        } else {
          b.addEventListener('click', function () {
            sendBytes('0', item.seq);
            term.focus();
          });
        }
        keysBar.appendChild(b);
      });

      btnPaste.addEventListener('click', function () {
        if (navigator.clipboard && navigator.clipboard.readText) {
          navigator.clipboard.readText().then(function (txt) {
            if (txt) term.paste(txt);
            term.focus();
          }).catch(function () {
            var manual = window.prompt(tr('pastePrompt'));
            if (manual) term.paste(manual);
            term.focus();
          });
        } else {
          var manual = window.prompt(tr('pastePrompt'));
          if (manual) term.paste(manual);
          term.focus();
        }
      });

      function setFont(delta) {
        var next = Math.max(10, Math.min(22, (term.options.fontSize || 13) + delta));
        term.options.fontSize = next;
        state.termFont = next;
        storageSet('luci_netframe_term_font', next);
        sendResize();
        term.focus();
      }

      btnDec.addEventListener('click', function () { setFont(-1); });
      btnInc.addEventListener('click', function () { setFont(1); });
      btnReconn.addEventListener('click', function () {
        term.reset();
        connect();
      });

      var resizeTimer = null;
      function scheduleResize() {
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(sendResize, 60);
      }

      var ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleResize) : null;
      if (ro) ro.observe(body);
      window.addEventListener('resize', scheduleResize);

      function dispose() {
        if (disposed) return;
        disposed = true;
        window.removeEventListener('resize', scheduleResize);
        if (ro) { try { ro.disconnect(); } catch (e) {} }
        if (ws) { try { ws.close(); } catch (e) {} }
        try { term.dispose(); } catch (e) {}
      }

      btnClassic.addEventListener('click', function () {
        dispose();
        if (shell.parentNode) shell.parentNode.removeChild(shell);
        iframe.dataset.cyberClassic = '1';
        iframe.classList.remove('cyber-ttyd-hidden');
        iframe.setAttribute('src', iframe.dataset.cyberOrigSrc || rawSrc);
      });

      activeTermInstances.push({ shell: shell, term: term, dispose: dispose });

      setTimeout(function () {
        sendResize();
        connect();
      }, 60);
    }).catch(function () {
      iframe.classList.remove('cyber-ttyd-hidden');
      iframe.setAttribute('src', iframe.dataset.cyberOrigSrc || rawSrc);
    });
  }

  function scanForTerminals() {
    var frames = document.querySelectorAll('iframe[src*="7681"], iframe[src*="ttyd"]');
    for (var i = 0; i < frames.length; i++) {
      upgradeTtydIframe(frames[i]);
    }
  }

  function build2DColorPicker(onColorUpdate) {
    var rgb = hexToRgb(state.customHex);
    var hsv = rgbToHsv(rgb.r, rgb.g, rgb.b);
    var curH = hsv.h;
    var curS = hsv.s;
    var curV = hsv.v;

    var panel = document.createElement('div');
    panel.className = 'cyber-picker-panel' + (state.theme === 'custom' ? '' : ' hidden');

    var top = document.createElement('div');
    top.className = 'cyber-picker-top';

    var preview = document.createElement('div');
    preview.className = 'cyber-picker-preview';

    var svBox = document.createElement('div');
    svBox.className = 'cyber-picker-sv';
    var svCursor = document.createElement('div');
    svCursor.className = 'cyber-picker-cursor';
    svBox.appendChild(svCursor);

    top.appendChild(preview);
    top.appendChild(svBox);
    panel.appendChild(top);

    var hueWrap = document.createElement('div');
    hueWrap.className = 'cyber-picker-hue-wrap';
    var hueTrack = document.createElement('div');
    hueTrack.className = 'cyber-picker-hue-track';
    var hueThumb = document.createElement('div');
    hueThumb.className = 'cyber-picker-hue-thumb';
    hueWrap.appendChild(hueTrack);
    hueWrap.appendChild(hueThumb);
    panel.appendChild(hueWrap);

    var meta = document.createElement('div');
    meta.className = 'cyber-picker-meta';

    var hexBox = document.createElement('label');
    hexBox.className = 'cyber-picker-hex-box';
    var hexLbl = document.createElement('span');
    hexLbl.textContent = 'HEX';
    var hexInput = document.createElement('input');
    hexInput.type = 'text';
    hexInput.className = 'cyber-picker-hex-input';
    hexInput.maxLength = 7;
    hexInput.spellcheck = false;
    hexBox.appendChild(hexLbl);
    hexBox.appendChild(hexInput);

    var copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'cyber-picker-copy-btn';
    copyBtn.textContent = 'Copy';

    var rgbReadout = document.createElement('span');
    rgbReadout.className = 'cyber-picker-readout';
    var hslReadout = document.createElement('span');
    hslReadout.className = 'cyber-picker-readout';

    meta.appendChild(hexBox);
    meta.appendChild(copyBtn);
    meta.appendChild(rgbReadout);
    meta.appendChild(hslReadout);
    panel.appendChild(meta);

    function syncVisuals(fromHexInput) {
      var cRgb = hsvToRgb(curH, curS, curV);
      var cHex = rgbToHex(cRgb.r, cRgb.g, cRgb.b);
      var cHsl = rgbToHsl(cRgb.r, cRgb.g, cRgb.b);
      var hueRgb = hsvToRgb(curH, 100, 100);
      var hueHex = rgbToHex(hueRgb.r, hueRgb.g, hueRgb.b);

      svBox.style.backgroundColor = hueHex;
      svCursor.style.left = curS + '%';
      svCursor.style.top = (100 - curV) + '%';
      svCursor.style.backgroundColor = cHex;

      hueThumb.style.left = (curH / 360 * 100) + '%';
      hueThumb.style.backgroundColor = hueHex;
      preview.style.backgroundColor = cHex;

      if (!fromHexInput) hexInput.value = cHex;
      rgbReadout.textContent = 'RGB ' + cRgb.r + ', ' + cRgb.g + ', ' + cRgb.b;
      hslReadout.textContent = 'HSL ' + cHsl.h + '°, ' + cHsl.s + '%, ' + cHsl.l + '%';

      return cHex;
    }

    var dragRaf = 0;
    function commitFromHsv(persist) {
      if (persist) {
        if (dragRaf) { cancelAnimationFrame(dragRaf); dragRaf = 0; }
        var hexNow = syncVisuals(false);
        window.CyberOverlay.setCustomHex(hexNow, true);
        if (onColorUpdate) onColorUpdate(hexNow);
        return;
      }
      if (dragRaf) return;
      dragRaf = window.requestAnimationFrame(function () {
        dragRaf = 0;
        var hex = syncVisuals(false);
        window.CyberOverlay.setCustomHex(hex, false);
        if (onColorUpdate) onColorUpdate(hex);
      });
    }

    function bindDrag(el, onMove) {
      var dragging = false;
      function handle(ev) {
        var rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var x = Math.max(0, Math.min(1, (ev.clientX - rect.left) / rect.width));
        var y = Math.max(0, Math.min(1, (ev.clientY - rect.top) / rect.height));
        onMove(x, y);
      }
      el.addEventListener('pointerdown', function (ev) {
        ev.preventDefault();
        dragging = true;
        try { el.setPointerCapture(ev.pointerId); } catch (e) {}
        handle(ev);
      });
      el.addEventListener('pointermove', function (ev) {
        if (!dragging || (ev.buttons === 0 && ev.pressure === 0)) return;
        handle(ev);
      });
      function endDrag() {
        if (!dragging) return;
        dragging = false;
        commitFromHsv(true);
      }
      el.addEventListener('pointerup', endDrag);
      el.addEventListener('pointercancel', endDrag);
    }

    bindDrag(svBox, function (x, y) {
      curS = Math.round(x * 1000) / 10;
      curV = Math.round((1 - y) * 1000) / 10;
      commitFromHsv(false);
    });

    bindDrag(hueWrap, function (x) {
      curH = Math.round(x * 360);
      if (curH >= 360) curH = 359;
      commitFromHsv(false);
    });

    hexInput.addEventListener('input', function () {
      var clean = normalizeHex(hexInput.value);
      if (!clean) return;
      var parsed = hexToRgb(clean);
      var pHsv = rgbToHsv(parsed.r, parsed.g, parsed.b);
      curH = pHsv.h;
      curS = pHsv.s;
      curV = pHsv.v;
      syncVisuals(true);
      window.CyberOverlay.setCustomHex(clean);
      if (onColorUpdate) onColorUpdate(clean);
    });

    copyBtn.addEventListener('click', function () {
      var val = normalizeHex(hexInput.value) || state.customHex;
      copyTextCompat(val, function () {
        copyBtn.textContent = 'Copied!';
        setTimeout(function () { copyBtn.textContent = 'Copy'; }, 900);
      });
    });

    syncVisuals(false);
    return panel;
  }

  function buildSettingsDOM(opts) {
    var standalone = opts && opts.standalone;
    var wrap = document.createElement('div');
    if (!standalone) {
      wrap.id = 'cyberInlineSettings';
      wrap.className = 'cbi-section cyber-inline-settings';
      var h3 = document.createElement('h3');
      h3.textContent = tr('settingsTitle');
      wrap.appendChild(h3);
      var descr = document.createElement('div');
      descr.className = 'cbi-section-descr';
      descr.textContent = tr('settingsDescr');
      wrap.appendChild(descr);
    } else {
      wrap.className = 'cbi-section';
      var sh3 = document.createElement('h3');
      sh3.textContent = tr('paletteTitle');
      wrap.appendChild(sh3);
    }

    var paletteList = [
      { id: 'blue',    name: 'Blue',    desc: 'GitHub Dark',   hex: '#58a6ff' },
      { id: 'cyan',    name: 'Cyan',    desc: 'Cyberpunk',     hex: '#2de2e6' },
      { id: 'emerald', name: 'Emerald', desc: 'Matrix Green',  hex: '#3fb950' },
      { id: 'amber',   name: 'Amber',   desc: 'Warm Terminal', hex: '#e3b341' },
      { id: 'custom',  name: 'Custom',  desc: tr('customColorDesc'),     hex: state.customHex }
    ];

    var grid = document.createElement('div');
    grid.className = 'cyber-settings-grid';
    var cardRefs = [];
    var customSwatchEl = null;
    var customDescEl = null;
    var pickerPanel = null;

    function refreshCards(activeId) {
      cardRefs.forEach(function (item) {
        item.el.classList.toggle('active', item.id === activeId);
      });
      if (pickerPanel) {
        pickerPanel.classList.toggle('hidden', activeId !== 'custom');
      }
    }

    paletteList.forEach(function (t) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cyber-palette-card' + (state.theme === t.id ? ' active' : '');
      var sw = document.createElement('span');
      sw.className = 'cyber-palette-swatch';
      sw.style.background = t.hex;
      sw.style.boxShadow = '0 0 12px ' + t.hex;
      var meta = document.createElement('span');
      meta.className = 'cyber-palette-meta';
      var st = document.createElement('strong');
      st.textContent = t.name;
      var sm = document.createElement('small');
      sm.textContent = t.id === 'custom' ? state.customHex : t.desc;
      if (t.id === 'custom') {
        customSwatchEl = sw;
        customDescEl = sm;
      }
      meta.appendChild(st);
      meta.appendChild(sm);
      btn.appendChild(sw);
      btn.appendChild(meta);
      btn.addEventListener('click', function () {
        if (t.id === 'custom') {
          window.CyberOverlay.setCustomHex(state.customHex);
        } else {
          window.CyberOverlay.setTheme(t.id);
        }
        refreshCards(t.id);
      });
      cardRefs.push({ id: t.id, el: btn });
      grid.appendChild(btn);
    });
    wrap.appendChild(grid);

    pickerPanel = build2DColorPicker(function (newHex) {
      if (customSwatchEl) {
        customSwatchEl.style.background = newHex;
        customSwatchEl.style.boxShadow = '0 0 12px ' + newHex;
      }
      if (customDescEl) {
        customDescEl.textContent = newHex;
      }
      refreshCards('custom');
    });
    wrap.appendChild(pickerPanel);

    // UI Font Selector
    var uiFontRow = document.createElement('div');
    uiFontRow.className = 'cyber-setting-row';
    var uiFontInfo = document.createElement('div');
    uiFontInfo.className = 'cyber-setting-info';
    var uft = document.createElement('div');
    uft.className = 'cyber-setting-title';
    uft.textContent = tr('fontTitle');
    var ufd = document.createElement('div');
    ufd.className = 'cyber-setting-desc';
    ufd.textContent = tr('fontDescr');
    uiFontInfo.appendChild(uft);
    uiFontInfo.appendChild(ufd);

    var uiFontSel = document.createElement('select');
    uiFontSel.className = 'cbi-input-select';
    [
      { v: 'inter',     l: tr('fontInter') },
      { v: 'system',    l: tr('fontSystem') },
      { v: 'jetbrains', l: tr('fontJetbrains') },
      { v: 'exo2',      l: tr('fontExo2') },
      { v: 'custom',    l: tr('fontCustom') }
    ].forEach(function (opt) {
      var o = document.createElement('option');
      o.value = opt.v;
      o.textContent = opt.l;
      if (state.font === opt.v) o.selected = true;
      uiFontSel.appendChild(o);
    });
    uiFontRow.appendChild(uiFontInfo);
    uiFontRow.appendChild(uiFontSel);
    wrap.appendChild(uiFontRow);

    var customFontBox = document.createElement('div');
    customFontBox.className = 'cyber-custom-font-box' + (state.font === 'custom' ? '' : ' hidden');
    var cfRow = document.createElement('div');
    cfRow.className = 'cyber-custom-font-row';
    var cfInput = document.createElement('input');
    cfInput.type = 'text';
    cfInput.className = 'cyber-custom-font-input';
    cfInput.placeholder = tr('fontPlaceholder');
    cfInput.value = state.customFont || '';
    var cfApply = document.createElement('button');
    cfApply.type = 'button';
    cfApply.className = 'cbi-button cbi-button-save';
    cfApply.textContent = tr('applyBtn');
    cfRow.appendChild(cfInput);
    cfRow.appendChild(cfApply);

    var gfLabel = document.createElement('label');
    gfLabel.className = 'cyber-custom-font-check';
    var gfCheck = document.createElement('input');
    gfCheck.type = 'checkbox';
    gfCheck.checked = !!state.customGfont;
    var gfSpan = document.createElement('span');
    gfSpan.textContent = tr('gfontCheck');
    gfLabel.appendChild(gfCheck);
    gfLabel.appendChild(gfSpan);

    customFontBox.appendChild(cfRow);
    customFontBox.appendChild(gfLabel);
    wrap.appendChild(customFontBox);

    function commitCustomFont() {
      window.CyberOverlay.setCustomFont(cfInput.value, gfCheck.checked);
    }

    uiFontSel.addEventListener('change', function () {
      var v = uiFontSel.value;
      customFontBox.classList.toggle('hidden', v !== 'custom');
      if (v === 'custom') {
        commitCustomFont();
      } else {
        window.CyberOverlay.setFont(v);
      }
    });
    cfApply.addEventListener('click', commitCustomFont);
    cfInput.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') {
        ev.preventDefault();
        commitCustomFont();
      }
    });
    gfCheck.addEventListener('change', commitCustomFont);

    function addToggle(title, desc, checked, onChange) {
      var row = document.createElement('label');
      row.className = 'cyber-setting-row';
      var info = document.createElement('div');
      info.className = 'cyber-setting-info';
      var tEl = document.createElement('div');
      tEl.className = 'cyber-setting-title';
      tEl.textContent = title;
      var dEl = document.createElement('div');
      dEl.className = 'cyber-setting-desc';
      dEl.textContent = desc;
      info.appendChild(tEl);
      info.appendChild(dEl);

      var sw = document.createElement('span');
      sw.className = 'cyber-switch';
      var inp = document.createElement('input');
      inp.type = 'checkbox';
      inp.checked = !!checked;
      inp.addEventListener('change', function () { onChange(!!inp.checked); });
      var sl = document.createElement('span');
      sl.className = 'cyber-switch-slider';
      sw.appendChild(inp);
      sw.appendChild(sl);

      row.appendChild(info);
      row.appendChild(sw);
      wrap.appendChild(row);
    }

    var bgRow = document.createElement('div');
    bgRow.className = 'cyber-setting-row';
    var bgInfo = document.createElement('div');
    bgInfo.className = 'cyber-setting-info';
    var bgt = document.createElement('div');
    bgt.className = 'cyber-setting-title';
    bgt.textContent = tr('bgAnimTitle');
    var bgd = document.createElement('div');
    bgd.className = 'cyber-setting-desc';
    bgd.textContent = tr('bgAnimDescr');
    bgInfo.appendChild(bgt);
    bgInfo.appendChild(bgd);

    var bgSel = document.createElement('select');
    bgSel.className = 'cbi-input-select';
    [
      { v: 'matrix',  l: tr('bgMatrix') },
      { v: 'network', l: tr('bgNetwork') },
      { v: 'hexgrid', l: tr('bgHexgrid') },
      { v: 'off',     l: tr('bgOff') }
    ].forEach(function (opt) {
      var o = document.createElement('option');
      o.value = opt.v;
      o.textContent = opt.l;
      if (state.bgAnim === opt.v) o.selected = true;
      bgSel.appendChild(o);
    });
    bgSel.addEventListener('change', function () {
      window.CyberOverlay.setBgAnim(bgSel.value);
    });
    bgRow.appendChild(bgInfo);
    bgRow.appendChild(bgSel);
    wrap.appendChild(bgRow);
    function addSlider(title, desc, min, max, step, val, suffix, onInput, onCommit) {
      var row = document.createElement('div');
      row.className = 'cyber-setting-row';
      var info = document.createElement('div');
      info.className = 'cyber-setting-info';
      var tEl = document.createElement('div');
      tEl.className = 'cyber-setting-title';
      tEl.textContent = title;
      var dEl = document.createElement('div');
      dEl.className = 'cyber-setting-desc';
      dEl.textContent = desc;
      info.appendChild(tEl);
      info.appendChild(dEl);

      var rWrap = document.createElement('div');
      rWrap.className = 'cyber-range-wrap';
      var rng = document.createElement('input');
      rng.type = 'range';
      rng.min = String(min);
      rng.max = String(max);
      rng.step = String(step);
      rng.value = String(val);
      var lbl = document.createElement('span');
      lbl.className = 'cyber-font-val';
      lbl.textContent = val + suffix;
      rng.addEventListener('input', function () {
        var v = parseInt(rng.value, 10);
        lbl.textContent = v + suffix;
        onInput(v);
      });
      rng.addEventListener('change', function () {
        var v = parseInt(rng.value, 10);
        if (onCommit) onCommit(v);
      });
      rWrap.appendChild(rng);
      rWrap.appendChild(lbl);
      row.appendChild(info);
      row.appendChild(rWrap);
      wrap.appendChild(row);
    }

    addSlider(tr('glassTitle'), tr('glassDescr'), 45, 98, 1, state.glassOpacity, '%',
      function (v) { window.CyberOverlay.setGlassOpacity(v, false); },
      function (v) { window.CyberOverlay.setGlassOpacity(v, true); }
    );
    addSlider(tr('bgOpTitle'), tr('bgOpDescr'), 5, 50, 1, state.bgOpacity, '%',
      function (v) { window.CyberOverlay.setBgOpacity(v, false); },
      function (v) { window.CyberOverlay.setBgOpacity(v, true); }
    );
    addSlider(tr('glowTitle'), tr('glowDescr'), 0, 150, 5, state.glowLevel, '%',
      function (v) { window.CyberOverlay.setGlowLevel(v, false); },
      function (v) { window.CyberOverlay.setGlowLevel(v, true); }
    );

    addToggle(tr('crtTitle'), tr('crtDescr'), state.scanlines, function (v) {
      window.CyberOverlay.setScanlines(v);
    });
    addToggle(tr('nativeTermTitle'), tr('nativeTermDescr'), state.nativeTerm, function (v) {
      window.CyberOverlay.setNativeTerm(v);
    });
    addToggle(tr('drawerTitle'), tr('drawerDescr'), state.termDrawer, function (v) {
      window.CyberOverlay.setTermDrawer(v);
    });

    var fontRow = document.createElement('div');
    fontRow.className = 'cyber-setting-row';
    var fontInfo = document.createElement('div');
    fontInfo.className = 'cyber-setting-info';
    var ft = document.createElement('div');
    ft.className = 'cyber-setting-title';
    ft.textContent = tr('termFontTitle');
    var fd = document.createElement('div');
    fd.className = 'cyber-setting-desc';
    fd.textContent = tr('termFontDescr');
    fontInfo.appendChild(ft);
    fontInfo.appendChild(fd);

    var rangeWrap = document.createElement('div');
    rangeWrap.className = 'cyber-range-wrap';
    var slider = document.createElement('input');
    slider.type = 'range';
    slider.min = '10';
    slider.max = '22';
    slider.step = '1';
    slider.value = String(state.termFont);
    var fVal = document.createElement('span');
    fVal.className = 'cyber-font-val';
    fVal.textContent = state.termFont + ' px';
    slider.addEventListener('input', function () {
      var v = parseInt(slider.value, 10) || 13;
      fVal.textContent = v + ' px';
      window.CyberOverlay.setTermFont(v);
    });
    rangeWrap.appendChild(slider);
    rangeWrap.appendChild(fVal);
    fontRow.appendChild(fontInfo);
    fontRow.appendChild(rangeWrap);
    wrap.appendChild(fontRow);

    var keysRow = document.createElement('div');
    keysRow.className = 'cyber-setting-row';
    var keysInfo = document.createElement('div');
    keysInfo.className = 'cyber-setting-info';
    var kt = document.createElement('div');
    kt.className = 'cyber-setting-title';
    kt.textContent = tr('termKeysTitle');
    var kd = document.createElement('div');
    kd.className = 'cyber-setting-desc';
    kd.textContent = tr('termKeysDescr');
    keysInfo.appendChild(kt);
    keysInfo.appendChild(kd);

    var sel = document.createElement('select');
    sel.className = 'cbi-input-select';
    [
      { v: 'always', l: tr('keysAlways') },
      { v: 'mobile', l: tr('keysMobile') },
      { v: 'off',    l: tr('keysOff') }
    ].forEach(function (opt) {
      var o = document.createElement('option');
      o.value = opt.v;
      o.textContent = opt.l;
      if (state.termKeys === opt.v) o.selected = true;
      sel.appendChild(o);
    });
    sel.addEventListener('change', function () {
      window.CyberOverlay.setTermKeys(sel.value);
    });
    keysRow.appendChild(keysInfo);
    keysRow.appendChild(sel);
    wrap.appendChild(keysRow);

    var footer = document.createElement('div');
    footer.className = 'cyber-settings-footer';
    var note = document.createElement('div');
    note.className = 'cyber-settings-note';
    note.textContent = standalone
      ? tr('noteStandalone')
      : tr('noteInline');
    var actionsWrap = document.createElement('div');
    actionsWrap.className = 'cyber-settings-actions';

    var saveRouterBtn = document.createElement('button');
    saveRouterBtn.type = 'button';
    saveRouterBtn.className = 'cbi-button cbi-button-save';
    saveRouterBtn.textContent = tr('saveRouterBtn');
    saveRouterBtn.addEventListener('click', function () {
      saveRouterBtn.disabled = true;
      saveRouterBtn.textContent = tr('savingRouter');
      window.CyberOverlay.saveToRouter().then(function () {
        saveRouterBtn.textContent = tr('savedRouterOk');
        setTimeout(function () {
          saveRouterBtn.disabled = false;
          saveRouterBtn.textContent = tr('saveRouterBtn');
        }, 2000);
      }).catch(function () {
        saveRouterBtn.textContent = tr('savedRouterErr');
        setTimeout(function () {
          saveRouterBtn.disabled = false;
          saveRouterBtn.textContent = tr('saveRouterBtn');
        }, 2400);
      });
    });

    var resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'cbi-button cbi-button-reset';
    resetBtn.textContent = tr('resetBtn');
    resetBtn.addEventListener('click', function () {
      window.CyberOverlay.resetDefaults();
      window.location.reload();
    });
    actionsWrap.appendChild(saveRouterBtn);
    actionsWrap.appendChild(resetBtn);
    footer.appendChild(note);
    footer.appendChild(actionsWrap);
    wrap.appendChild(footer);

    return wrap;
  }

  window.CyberOverlay.buildSettingsDOM = buildSettingsDOM;

  function syncLanguageAndStyleSettings() {
    // 1. Hide any inherited Proton2025 settings section injected by shared resources
    var protonNodes = document.querySelectorAll(
      '.proton-settings-section, .proton-theme-settings, #proton-settings, #proton2025-settings, [id*="proton-settings"], [class*="proton-settings"]'
    );
    for (var i = 0; i < protonNodes.length; i++) {
      protonNodes[i].classList.add('cyber-proton-hidden');
    }

    var sections = document.querySelectorAll('.cbi-section, fieldset, div[data-proton-settings]');
    for (var j = 0; j < sections.length; j++) {
      var sec = sections[j];
      if (sec.classList.contains('cyber-inline-settings') || sec.closest('.cyber-settings-page')) continue;
      if (sec.classList.contains('cyber-proton-hidden')) continue;
      var heading = sec.querySelector('h2, h3, h4, legend');
      if (heading && /proton\s*2025/i.test(heading.textContent || '')) {
        sec.classList.add('cyber-proton-hidden');
      }
    }

    // 2. Mount clean Cyber Theme Settings inside System -> System -> Language and Style
    if (document.getElementById('cyberInlineSettings')) return;
    var langTab = document.querySelector('.cbi-tabcontainer[data-tab="language"], div[data-tab="language"]');
    if (langTab && !langTab.closest('.cbi-tabmenu')) {
      langTab.appendChild(buildSettingsDOM({ standalone: false }));
      return;
    }
    var mediaSelect = document.querySelector('select[name$=".mediaurlbase"], [data-widget-id*="mediaurlbase"]');
    if (mediaSelect) {
      var hostSection = mediaSelect.closest('.cbi-tabcontainer') || mediaSelect.closest('.cbi-section');
      if (hostSection && hostSection.parentNode) {
        hostSection.parentNode.insertBefore(buildSettingsDOM({ standalone: false }), hostSection.nextSibling);
      }
    }
  }

  function enhanceLoginPage() {
    var userInp = document.querySelector('input[name="luci_username"]');
    var passInp = document.querySelector('input[name="luci_password"]');
    if (!userInp || !passInp) return;

    document.body.classList.add('cyber-login-page');

    if (document.querySelector('.cyber-login-bar')) return;

    var form = userInp.closest('form');
    if (!form) return;

    var card = form.closest('.login-card, .proton-login-card, .auth-card, .login-box, .login-container > div');
    if (!card || card === document.body || card === document.documentElement) {
      var p = form.parentElement;
      if (p && p !== document.body && p !== document.documentElement && p.getBoundingClientRect().width < window.innerWidth * 0.85) {
        card = p;
      } else {
        card = form;
      }
    }

    // Hide all duplicate Proton2025 login background animation layers (canvas, svg, div particles)
    function hideForeignSiblings(container, keepNode) {
      if (!container) return;
      var kids = Array.prototype.slice.call(container.children);
      for (var k = 0; k < kids.length; k++) {
        var el = kids[k];
        var tag = el.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'LINK') continue;
        if (el.id === 'cyberBgCanvas' || el.id === 'cyberScanlines') continue;
        if (el === keepNode || el.contains(keepNode)) continue;
        if (el.classList && (el.classList.contains('alert-message') || el.classList.contains('errorbox'))) continue;
        el.classList.add('cyber-login-bg-hidden');
      }
    }
    hideForeignSiblings(document.body, card);
    if (card.parentElement && card.parentElement !== document.body) {
      hideForeignSiblings(card.parentElement, card);
    }

    // Extract clean router hostname from Proton's login header before hiding it
    var detectedHost = (window.protonHostname && String(window.protonHostname).trim()) || '';
    if (!detectedHost) {
      var titleEl = card.querySelector('.login-brand-name, h1, h2, .login-title, .brand-name, .hostname, .login-header span, .login-brand span');
      if (titleEl && titleEl.textContent) {
        var rawH = titleEl.textContent.trim();
        if (rawH && rawH.length <= 40) detectedHost = rawH;
      }
    }
    if (!detectedHost && document.title) {
      var parts = document.title.split(/[|•·—–-]/).map(function (x) { return x.trim(); }).filter(Boolean);
      for (var pi = 0; pi < parts.length; pi++) {
        if (!/^(luci|openwrt|веб-интерфейс|web interface|login|авторизация)$/i.test(parts[pi])) {
          detectedHost = parts[pi];
          break;
        }
      }
    }
    var host = detectedHost || 'OpenWrt';

    // Hide inherited Proton2025 logo/header block above the form (keep alerts intact)
    var children = Array.prototype.slice.call(card.children);
    for (var i = 0; i < children.length; i++) {
      var ch = children[i];
      if (ch === form || ch.contains(form)) break;
      if (ch.classList.contains('alert-message') || ch.classList.contains('errorbox')) continue;
      ch.classList.add('cyber-login-legacy-hidden');
    }

    // Also hide any proton atom logo inside the form header if present
    var innerLogos = card.querySelectorAll('.login-logo, .proton-logo, .brand-logo, .login-header, .login-brand');
    for (var j = 0; j < innerLogos.length; j++) {
      innerLogos[j].classList.add('cyber-login-legacy-hidden');
    }

    var bar = document.createElement('div');
    bar.className = 'cyber-login-bar';

    var prompt = document.createElement('div');
    prompt.className = 'cyber-login-prompt';
    var dot = document.createElement('span');
    dot.className = 'cyber-term-dot ok';
    var pText = document.createElement('span');
    pText.className = 'cyber-login-prompt-text';
    pText.textContent = 'root@' + host + ':~#';
    var cursor = document.createElement('span');
    cursor.className = 'cyber-login-cursor';
    prompt.appendChild(dot);
    prompt.appendChild(pText);
    prompt.appendChild(cursor);

    var badge = document.createElement('span');
    badge.className = 'cyber-login-badge';
    badge.textContent = 'LUCI // AUTH';

    bar.appendChild(prompt);
    bar.appendChild(badge);

    var bodyWrap = document.createElement('div');
    bodyWrap.className = 'cyber-login-body';
    while (card.firstChild) {
      bodyWrap.appendChild(card.firstChild);
    }

    card.classList.add('cyber-login-card');
    card.appendChild(bar);
    card.appendChild(bodyWrap);
  }

  function initMiniTerminalDrawer() {
    if (document.body.classList.contains('cyber-login-page')) return;
    var dp = (document.body.getAttribute('data-page') || '').toLowerCase();
    var isTtydPage = dp.indexOf('ttyd') !== -1 || window.location.pathname.indexOf('/services/ttyd') !== -1;

    var triggerBtn = null;
    var drawerEl = null;
    var drawerOpen = false;
    var drawerMounted = false;
    var drawerTerm = null;
    var drawerFit = null;
    var drawerWs = null;
    var drawerSendResize = null;
    var drawerConnect = null;

    function resolveDrawerWsUrl() {
      if (state.ttydWsUrl && /^wss?:\/\//i.test(state.ttydWsUrl)) return state.ttydWsUrl;
      var proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      return proto + '//' + window.location.hostname + ':7681/ws';
    }

    function mountTriggerButton() {
      if (isTtydPage || document.getElementById('cyberDrawerTrigger')) return;
      var hostBar = document.getElementById('menubar-inner') || document.getElementById('menubar');
      if (!hostBar) return;

      triggerBtn = document.createElement('button');
      triggerBtn.id = 'cyberDrawerTrigger';
      triggerBtn.type = 'button';
      triggerBtn.className = 'cyber-drawer-trigger' + (state.termDrawer ? '' : ' hidden');
      triggerBtn.title = tr('drawerBtnTitle');
      triggerBtn.textContent = '>_';
      triggerBtn.addEventListener('click', function () {
        toggleDrawer();
      });

      var indicators = document.getElementById('indicators');
      if (indicators && indicators.parentNode === hostBar) {
        hostBar.insertBefore(triggerBtn, indicators);
      } else {
        hostBar.appendChild(triggerBtn);
      }
    }

    function ensureDrawerDOM() {
      if (drawerEl) return;
      drawerEl = document.createElement('div');
      drawerEl.id = 'cyberMiniDrawer';
      drawerEl.className = 'cyber-drawer';
      drawerEl.style.height = state.termDrawerHeight + 'px';

      var resizer = document.createElement('div');
      resizer.className = 'cyber-drawer-resizer';
      resizer.title = tr('drawerResizeTitle');

      var bar = document.createElement('div');
      bar.className = 'cyber-term-bar';

      var titleWrap = document.createElement('div');
      titleWrap.className = 'cyber-term-title-wrap';
      var dot = document.createElement('span');
      dot.className = 'cyber-term-dot';
      var titleEl = document.createElement('span');
      titleEl.className = 'cyber-term-title';
      titleEl.textContent = 'Mini Terminal — connecting...';
      titleWrap.appendChild(dot);
      titleWrap.appendChild(titleEl);

      var actions = document.createElement('div');
      actions.className = 'cyber-term-actions';
      var btnPaste = document.createElement('button');
      btnPaste.type = 'button';
      btnPaste.className = 'cyber-term-btn';
      btnPaste.textContent = 'Paste';
      var btnDec = document.createElement('button');
      btnDec.type = 'button';
      btnDec.className = 'cyber-term-btn';
      btnDec.textContent = 'A-';
      var btnInc = document.createElement('button');
      btnInc.type = 'button';
      btnInc.className = 'cyber-term-btn';
      btnInc.textContent = 'A+';
      var btnReconn = document.createElement('button');
      btnReconn.type = 'button';
      btnReconn.className = 'cyber-term-btn';
      btnReconn.textContent = 'Reconnect';
      var btnFull = document.createElement('button');
      btnFull.type = 'button';
      btnFull.className = 'cyber-term-btn';
      btnFull.title = tr('drawerFullTitle');
      btnFull.textContent = 'Full';
      var btnClose = document.createElement('button');
      btnClose.type = 'button';
      btnClose.className = 'cyber-term-btn';
      btnClose.title = tr('drawerCloseTitle');
      btnClose.textContent = '×';

      actions.appendChild(btnPaste);
      actions.appendChild(btnDec);
      actions.appendChild(btnInc);
      actions.appendChild(btnReconn);
      actions.appendChild(btnFull);
      actions.appendChild(btnClose);
      bar.appendChild(titleWrap);
      bar.appendChild(actions);

      var body = document.createElement('div');
      body.className = 'cyber-term-body';

      var keysBar = document.createElement('div');
      keysBar.className = 'cyber-term-keys';
      if (state.termKeys === 'mobile') keysBar.classList.add('keys-mobile');
      else if (state.termKeys === 'off') keysBar.classList.add('keys-off');

      drawerEl.appendChild(resizer);
      drawerEl.appendChild(bar);
      drawerEl.appendChild(body);
      drawerEl.appendChild(keysBar);
      document.body.appendChild(drawerEl);

      // Drag-to-resize top handle
      var draggingH = false;
      var startY = 0;
      var startH = state.termDrawerHeight;
      resizer.addEventListener('pointerdown', function (ev) {
        ev.preventDefault();
        draggingH = true;
        startY = ev.clientY;
        startH = drawerEl.getBoundingClientRect().height;
        drawerEl.classList.add('resizing');
        try { resizer.setPointerCapture(ev.pointerId); } catch (e) {}
      });
      resizer.addEventListener('pointermove', function (ev) {
        if (!draggingH) return;
        var maxH = Math.round(window.innerHeight * 0.82);
        var nextH = Math.max(180, Math.min(maxH, Math.round(startH + (startY - ev.clientY))));
        drawerEl.style.height = nextH + 'px';
        state.termDrawerHeight = nextH;
      });
      function stopResize() {
        if (!draggingH) return;
        draggingH = false;
        drawerEl.classList.remove('resizing');
        storageSet('luci_netframe_term_drawer_h', state.termDrawerHeight);
        if (drawerSendResize) drawerSendResize();
      }
      resizer.addEventListener('pointerup', stopResize);
      resizer.addEventListener('pointercancel', stopResize);

      btnClose.addEventListener('click', function () {
        setDrawerOpen(false);
      });
      btnFull.addEventListener('click', function () {
        window.location.href = '/cgi-bin/luci/admin/services/ttyd';
      });

      // Lazy-load xterm.js on first open
      ensureXtermLoaded().then(function (lib) {
        if (drawerMounted) return;
        drawerMounted = true;

        var term = new lib.Terminal({
          allowTransparency: true,
          cursorBlink: true,
          fontFamily: "'JetBrains Mono', 'Cascadia Code', 'Consolas', monospace",
          fontSize: state.termFont,
          lineHeight: 1.25,
          scrollback: 2000,
          theme: buildXtermTheme(state.theme)
        });
        var fitAddon = new lib.FitAddon();
        term.loadAddon(fitAddon);
        term.open(body);
        drawerTerm = term;
        drawerFit = fitAddon;

        var shellCtrlCodes = {
          KeyD: 1, KeyL: 1, KeyR: 1, KeyS: 1, KeyU: 1,
          KeyK: 1, KeyP: 1, KeyA: 1, KeyE: 1, KeyZ: 1
        };
        term.attachCustomKeyEventHandler(function (ev) {
          if (ev.type !== 'keydown') return true;
          var code = ev.code || '';
          var mod = ev.ctrlKey || ev.metaKey;
          if ((ev.ctrlKey && !ev.altKey && !ev.metaKey && code === 'Backquote') ||
              (ev.altKey && !ev.ctrlKey && !ev.metaKey && code === 'KeyT')) {
            ev.preventDefault();
            toggleDrawer();
            return false;
          }
          if (mod && ((code === 'KeyC' && term.hasSelection()) || (code === 'Insert' && term.hasSelection()))) {
            var sel = term.getSelection();
            term.clearSelection();
            ev.preventDefault();
            copyTextCompat(sel, function () { term.focus(); });
            return false;
          }
          if ((mod && code === 'KeyV') || (ev.shiftKey && code === 'Insert')) {
            return false;
          }
          if (ev.ctrlKey && !ev.shiftKey && !ev.altKey && !ev.metaKey && shellCtrlCodes[code]) {
            ev.preventDefault();
            return true;
          }
          return true;
        });

        var encoder = new TextEncoder();
        var decoder = new TextDecoder('utf-8');
        var ctrlArmed = false;
        var ctrlBtn = null;

        function sendBytes(cmdChar, str) {
          if (!drawerWs || drawerWs.readyState !== WebSocket.OPEN) return;
          if (!str || !str.length) return;
          var payload = encoder.encode(str);
          var buf = new Uint8Array(payload.length + 1);
          buf[0] = cmdChar.charCodeAt(0);
          buf.set(payload, 1);
          drawerWs.send(buf);
        }

        drawerSendResize = function () {
          if (!drawerOpen) return;
          try { fitAddon.fit(); } catch (e) {}
          if (!drawerWs || drawerWs.readyState !== WebSocket.OPEN) return;
          sendBytes('1', JSON.stringify({ columns: term.cols, rows: term.rows }));
        };

        drawerConnect = function () {
          if (drawerWs) { try { drawerWs.close(); } catch (e) {} }
          var wsUrl = resolveDrawerWsUrl();
          dot.className = 'cyber-term-dot';
          titleEl.textContent = 'Mini Terminal — connecting...';

          drawerWs = new WebSocket(wsUrl, ['tty']);
          drawerWs.binaryType = 'arraybuffer';

          drawerWs.onopen = function () {
            dot.className = 'cyber-term-dot ok';
            titleEl.textContent = 'Mini Terminal — ' + window.location.hostname;
            try { fitAddon.fit(); } catch (e) {}
            drawerWs.send(encoder.encode(JSON.stringify({
              AuthToken: '',
              columns: term.cols || 80,
              rows: term.rows || 18
            })));
            term.focus();
          };

          drawerWs.onmessage = function (ev) {
            if (!(ev.data instanceof ArrayBuffer)) return;
            var view = new Uint8Array(ev.data);
            if (!view.length) return;
            var cmd = String.fromCharCode(view[0]);
            var data = view.subarray(1);
            if (cmd === '0') term.write(data);
            else if (cmd === '1') titleEl.textContent = decoder.decode(data) || ('Mini Terminal — ' + window.location.hostname);
          };

          drawerWs.onclose = function () {
            dot.className = 'cyber-term-dot err';
            titleEl.textContent = 'Mini Terminal — disconnected (ttyd :7681)';
          };

          drawerWs.onerror = function () {
            dot.className = 'cyber-term-dot err';
          };
        };

        term.onData(function (data) {
          if (ctrlArmed && data.length === 1) {
            var chCode = data.toUpperCase().charCodeAt(0);
            if (chCode >= 64 && chCode <= 95) data = String.fromCharCode(chCode - 64);
            ctrlArmed = false;
            if (ctrlBtn) ctrlBtn.classList.remove('active');
          }
          sendBytes('0', data);
        });

        [
          { label: 'Esc',    seq: '\x1b' },
          { label: 'Tab',    seq: '\t' },
          { label: 'Ctrl',   mod: 'ctrl' },
          { label: 'Ctrl+C', seq: '\x03' },
          { label: 'Ctrl+D', seq: '\x04' },
          { label: 'Ctrl+L', seq: '\x0c' },
          { label: 'Ctrl+R', seq: '\x12' },
          { label: '↑',      seq: '\x1b[A' },
          { label: '↓',      seq: '\x1b[B' },
          { label: '←',      seq: '\x1b[D' },
          { label: '→',      seq: '\x1b[C' },
          { label: '/',      seq: '/' },
          { label: '|',      seq: '|' }
        ].forEach(function (item) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'cyber-term-btn';
          b.textContent = item.label;
          if (item.mod === 'ctrl') {
            ctrlBtn = b;
            b.addEventListener('click', function () {
              ctrlArmed = !ctrlArmed;
              b.classList.toggle('active', ctrlArmed);
              term.focus();
            });
          } else {
            b.addEventListener('click', function () {
              sendBytes('0', item.seq);
              term.focus();
            });
          }
          keysBar.appendChild(b);
        });

        btnPaste.addEventListener('click', function () {
          if (navigator.clipboard && navigator.clipboard.readText) {
            navigator.clipboard.readText().then(function (txt) {
              if (txt) term.paste(txt);
              term.focus();
            }).catch(function () {
              var manual = window.prompt(tr('pastePrompt'));
              if (manual) term.paste(manual);
              term.focus();
            });
          } else {
            var manual = window.prompt(tr('pastePrompt'));
            if (manual) term.paste(manual);
            term.focus();
          }
        });

        function adjustFont(delta) {
          var next = Math.max(10, Math.min(22, (term.options.fontSize || 13) + delta));
          term.options.fontSize = next;
          state.termFont = next;
          storageSet('luci_netframe_term_font', next);
          drawerSendResize();
          term.focus();
        }
        btnDec.addEventListener('click', function () { adjustFont(-1); });
        btnInc.addEventListener('click', function () { adjustFont(1); });
        btnReconn.addEventListener('click', function () {
          term.reset();
          drawerConnect();
        });

        window.addEventListener('resize', function () {
          if (drawerOpen && drawerSendResize) drawerSendResize();
        });

        activeTermInstances.push({
          shell: drawerEl,
          term: term,
          dispose: function () {
            if (drawerWs) { try { drawerWs.close(); } catch (e) {} }
            try { term.dispose(); } catch (e) {}
          }
        });

        setTimeout(function () {
          drawerSendResize();
          drawerConnect();
        }, 80);
      }).catch(function () {
        dot.className = 'cyber-term-dot err';
        titleEl.textContent = 'Mini Terminal — xterm.js unavailable';
      });
    }

    function setDrawerOpen(open) {
      if (isTtydPage) return;
      drawerOpen = !!open;
      if (drawerOpen) {
        ensureDrawerDOM();
        drawerEl.classList.add('open');
        if (triggerBtn) triggerBtn.classList.add('active');
        setTimeout(function () {
          if (drawerSendResize) drawerSendResize();
          if (drawerTerm) drawerTerm.focus();
        }, 120);
      } else {
        if (drawerEl) drawerEl.classList.remove('open');
        if (triggerBtn) triggerBtn.classList.remove('active');
      }
    }

    toggleDrawer = function () {
      if (isTtydPage || !state.termDrawer) return;
      setDrawerOpen(!drawerOpen);
    };

    syncDrawerVisibility = function () {
      if (triggerBtn) triggerBtn.classList.toggle('hidden', !state.termDrawer);
      if (!state.termDrawer && drawerOpen) setDrawerOpen(false);
    };

    mountTriggerButton();
    document.addEventListener('keydown', function (ev) {
      if (isTtydPage || !state.termDrawer) return;
      if ((ev.ctrlKey && !ev.altKey && !ev.metaKey && ev.code === 'Backquote') ||
          (ev.altKey && !ev.ctrlKey && !ev.metaKey && ev.code === 'KeyT')) {
        ev.preventDefault();
        toggleDrawer();
      }
    });
  }

  function init() {
    if (document.getElementById('cyberBgCanvas')) return;
    loadState();

    var canvas = document.createElement('canvas');
    canvas.id = 'cyberBgCanvas';
    var scan = document.createElement('div');
    scan.id = 'cyberScanlines';
    document.body.insertBefore(scan, document.body.firstChild);
    document.body.insertBefore(canvas, document.body.firstChild);

    applyTheme(state.theme);
    applyFont();
    applyEffects();
    enhanceLoginPage();
    initMiniTerminalDrawer();

    function isSystemSettingsPage() {
      var dp = (document.body && document.body.getAttribute('data-page')) || '';
      return dp === 'admin-system-system' || window.location.pathname.indexOf('/system/system') !== -1;
    }

    scanForTerminals();
    if (isSystemSettingsPage()) syncLanguageAndStyleSettings();

    if (typeof MutationObserver !== 'undefined') {
      var moTimer = null;
      var mo = new MutationObserver(function () {
        if (moTimer) return;
        moTimer = setTimeout(function () {
          moTimer = null;
          if (state.nativeTerm) scanForTerminals();
          if (isSystemSettingsPage() && !document.getElementById('cyberInlineSettings')) {
            syncLanguageAndStyleSettings();
          }
        }, 120);
      });
      mo.observe(document.body, { childList: true, subtree: true });
    }

    window.addEventListener('storage', function (ev) {
      if (!ev || !ev.key || ev.key.indexOf('luci_netframe_') !== 0) return;
      loadState();
      applyTheme(state.theme, false);
      applyFont();
      applyEffects();
      applyTermKeysMode();
    });

    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var cols = 1;
    var drops = [];
    var nodes = [];
    var hexCells = [];
    var hexRadius = 34;
    var lastFrame = 0;
    var lastCanvasW = 0;
    var canvasResizeTimer = null;
    var rafId = null;
    var reducedMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    function initScenes() {
      var w = canvas.width;
      var h = canvas.height;
      // Matrix columns
      cols = Math.max(1, Math.floor(w / 16));
      drops = [];
      for (var i = 0; i < cols; i++) {
        drops.push(Math.random() * -40);
      }
      // Network graph nodes (scaled by viewport area, capped for low CPU)
      var nodeCount = Math.max(24, Math.min(64, Math.round((w * h) / 28000)));
      nodes = [];
      for (var n = 0; n < nodeCount; n++) {
        nodes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.55,
          vy: (Math.random() - 0.5) * 0.55,
          r: 1.8 + Math.random() * 1.6,
          pulse: Math.random() * Math.PI * 2
        });
      }
      // Hexagonal grid cells
      hexCells = [];
      var dx = hexRadius * 1.5;
      var dy = hexRadius * Math.sqrt(3);
      var colIdx = 0;
      for (var hx = -hexRadius; hx < w + hexRadius * 2; hx += dx) {
        var offsetY = (colIdx % 2) ? dy / 2 : 0;
        for (var hy = -hexRadius; hy < h + hexRadius * 2; hy += dy) {
          hexCells.push({
            x: hx,
            y: hy + offsetY,
            phase: Math.random() * Math.PI * 2
          });
        }
        colIdx++;
      }
    }

    resetBgScene = function () {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };

    function resize(force) {
      var w = window.innerWidth;
      var h = window.innerHeight;
      if (!force && w === lastCanvasW && Math.abs(h - canvas.height) < 160) {
        return;
      }
      lastCanvasW = w;
      canvas.width = w;
      canvas.height = h;
      initScenes();
    }
    resize(true);
    window.addEventListener('resize', function () {
      if (canvasResizeTimer) clearTimeout(canvasResizeTimer);
      canvasResizeTimer = setTimeout(function () { resize(false); }, 120);
    });

    function drawHex(cx, cy, r) {
      ctx.beginPath();
      for (var k = 0; k < 6; k++) {
        var ang = (Math.PI / 3) * k;
        var px = cx + r * Math.cos(ang);
        var py = cy + r * Math.sin(ang);
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    }

    function draw(ts) {
      if (state.bgAnim === 'off' || document.hidden || reducedMotion) {
        rafId = null;
        return;
      }
      rafId = window.requestAnimationFrame(draw);
      var interval = state.bgAnim === 'matrix' ? 45 : 33;
      if (ts - lastFrame < interval) return;
      lastFrame = ts;

      var w = canvas.width;
      var h = canvas.height;

      if (state.bgAnim === 'matrix') {
        ctx.fillStyle = 'rgba(10, 12, 16, 0.08)';
        ctx.fillRect(0, 0, w, h);
        ctx.font = '13px monospace';
        for (var i = 0; i < cols; i++) {
          var ch = Math.random() > 0.5 ? '1' : '0';
          ctx.fillStyle = Math.random() < 0.04 ? '#f85149' : currentAccentHex;
          ctx.fillText(ch, i * 16, drops[i] * 16);
          if (drops[i] * 16 > h && Math.random() > 0.975) {
            drops[i] = 0;
          }
          drops[i] += 0.65;
        }
      } else if (state.bgAnim === 'network') {
        ctx.clearRect(0, 0, w, h);
        var maxDist = 148;
        var maxDistSq = maxDist * maxDist;
        ctx.lineWidth = 1;

        for (var a = 0; a < nodes.length; a++) {
          var na = nodes[a];
          na.x += na.vx;
          na.y += na.vy;
          if (na.x < 0 || na.x > w) na.vx *= -1;
          if (na.y < 0 || na.y > h) na.vy *= -1;
          na.x = Math.max(0, Math.min(w, na.x));
          na.y = Math.max(0, Math.min(h, na.y));

          for (var b = a + 1; b < nodes.length; b++) {
            var nb = nodes[b];
            var dx = na.x - nb.x;
            var dy = na.y - nb.y;
            var dSq = dx * dx + dy * dy;
            if (dSq < maxDistSq) {
              var alpha = (1 - Math.sqrt(dSq) / maxDist) * 0.55;
              ctx.strokeStyle = 'rgba(' + currentAccentRgb + ', ' + alpha.toFixed(3) + ')';
              ctx.beginPath();
              ctx.moveTo(na.x, na.y);
              ctx.lineTo(nb.x, nb.y);
              ctx.stroke();
            }
          }
        }

        for (var p = 0; p < nodes.length; p++) {
          var nd = nodes[p];
          var glow = 0.55 + 0.35 * Math.sin(ts * 0.002 + nd.pulse);
          ctx.fillStyle = 'rgba(' + currentAccentRgb + ', ' + glow.toFixed(3) + ')';
          ctx.beginPath();
          ctx.arc(nd.x, nd.y, nd.r, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (state.bgAnim === 'hexgrid') {
        ctx.clearRect(0, 0, w, h);
        var waveX = ((ts * 0.09) % (w + 400)) - 200;
        ctx.lineWidth = 1;
        for (var c = 0; c < hexCells.length; c++) {
          var cell = hexCells[c];
          var distWave = Math.abs(cell.x - waveX);
          var waveBoost = distWave < 180 ? (1 - distWave / 180) * 0.42 : 0;
          var shimmer = 0.14 + 0.08 * Math.sin(ts * 0.0016 + cell.phase);
          var strokeA = Math.min(0.75, shimmer + waveBoost);
          drawHex(cell.x, cell.y, hexRadius - 2);
          ctx.strokeStyle = 'rgba(' + currentAccentRgb + ', ' + strokeA.toFixed(3) + ')';
          ctx.stroke();
          if (waveBoost > 0.12) {
            ctx.fillStyle = 'rgba(' + currentAccentRgb + ', ' + (waveBoost * 0.28).toFixed(3) + ')';
            ctx.fill();
          }
        }
      }
    }

    syncMatrixLoop = function () {
      var shouldRun = state.bgAnim !== 'off' && !document.hidden && !reducedMotion;
      if (shouldRun && !rafId) {
        lastFrame = 0;
        rafId = window.requestAnimationFrame(draw);
      } else if (!shouldRun && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    document.addEventListener('visibilitychange', syncMatrixLoop);
    syncMatrixLoop();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
