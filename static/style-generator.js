/* ==========================================================================
   Nova style generator — static/style-generator.js
   Standalone tool that customizes nova-design and exports a ZIP.
   Can also register through NovaTools when loaded on a plugin page.
   ========================================================================== */
(function () {
  'use strict';

  const SOURCE_ROOT = (document.currentScript && document.currentScript.dataset.sourceRoot) || 'nova-design/';
  const DEFAULT_ACCENT = '#ffdd33';
  const DEFAULT_CANVAS = '#181818';
  const DARK_CANVAS_MAX_LUMINANCE = 0.14;
  const LAST_STEP = 7;

  const FONTS = {
    iosevka: {
      label: 'Iosevka Web',
      stack: '"Iosevka Web", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
    },
    mono: {
      label: 'System monospace',
      stack: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
    },
    sans: {
      label: 'System sans-serif',
      stack: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    },
  };

  const ACCENT_PRESETS = ['#ffdd33', '#60a5fa', '#4ade80', '#f87171', '#c084fc', '#fb923c'];
  const CANVAS_PRESETS = ['#181818', '#101418', '#1a1612', '#0f1a16', '#1b1420', '#080808'];

  const TYPE_NAMES = ['xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl'];
  const TYPE_RATIOS = [0.875, 0.9375, 1, 1.125, 1.25, 1.5, 2, 2.75];
  const SPACE_BASE = [
    ['1', 0.25],
    ['2', 0.5],
    ['3', 0.75],
    ['4', 1],
    ['5', 1.25],
    ['6', 1.5],
    ['8', 2],
    ['10', 2.5],
    ['12', 3],
    ['16', 4],
  ];

  const I18N = {
    vi: {
      kicker: 'Tùy biến nova-design',
      langSwitch: 'EN',
      langAria: 'Chuyển sang tiếng Anh',
      step1: 'Màu nhấn',
      step2: 'Màu nền',
      step3: 'Kiểu chữ',
      step4: 'Bề mặt',
      step5: 'Viền',
      step6: 'Khoảng cách',
      step7: 'Bo góc',
      step8: 'Xuất',
      accentLabel: 'Màu nhấn',
      accentHelp: 'Dùng cho nút chính, liên kết và focus ring. Dán mã hex hoặc ảnh để chọn.',
      canvasLabel: 'Màu nền',
      canvasHelp: 'Dark-first: chọn nền tối. Dán mã hex hoặc ảnh để chọn.',
      clipboardBusy: 'Đang đọc ảnh từ clipboard…',
      clipboardPicked: 'Đã chọn {color} từ ảnh trong clipboard.',
      clipboardReadError: 'Không thể đọc ảnh từ clipboard.',
      clipboardNoPixels: 'Ảnh không có pixel nào có thể đọc.',
      contrastLabel: 'Tương phản màu nhấn / nền',
      contrastGood: 'Đạt',
      contrastLow: 'Thấp',
      canvasWarning: 'Nền quá sáng cho chế độ dark-first. Hãy chọn màu tối hơn (độ sáng tương đối ≤ 14%).',
      fontLabel: 'Kiểu chữ',
      fontHelp: 'Hệ thống chỉ dùng một họ chữ; phân cấp đến từ kích thước, độ đậm và màu sắc.',
      fontIosevka: 'Iosevka Web (mặc định)',
      fontMono: 'Monospace hệ thống',
      fontSans: 'Sans-serif hệ thống',
      surfaceLabel: 'Độ nổi của bề mặt',
      surfaceHelp: 'Điều chỉnh khoảng cách giữa nền và các lớp surface/elevated.',
      surfaceValue: '{v}%',
      typeBaseLabel: 'Cỡ chữ gốc',
      typeBaseHelp: 'Điều chỉnh toàn bộ thang chữ. Không xuống dưới 14px.',
      typeBaseValue: '{v}px',
      borderLabel: 'Độ đậm viền',
      borderHelp: 'Làm viền mờ hơn hoặc rõ hơn. 100% là mặc định.',
      borderValue: '{v}%',
      spacingLabel: 'Mật độ khoảng cách',
      spacingHelp: 'Co giãn toàn bộ thang spacing. 100% là mặc định.',
      spacingValue: '{v}%',
      leadingLabel: 'Giãn dòng',
      leadingHelp: 'Điều chỉnh line-height cho văn bản nội dung. 1.6 là giá trị mặc định.',
      leadingValue: '{v}×',
      radiusLabel: 'Bo góc',
      radiusHelp: 'Nova Design mặc định dùng góc vuông. Tăng giá trị nếu bạn muốn bo góc mềm hơn.',
      radiusValue: '{v}px',
      previewLabel: 'Xem trước trực tiếp',
      previewNote: 'Mọi thay đổi được áp dụng ngay vào mẫu bên dưới.',
      previewLink: 'Liên kết màu nhấn',
      demoEyebrow: 'Bảng điều khiển',
      demoTitle: 'Trạng thái hệ thống',
      demoCopy: 'Theo dõi dịch vụ, triển khai và cảnh báo trong một màn hình.',
      demoPrimary: 'Triển khai',
      demoSecondary: 'Chi tiết',
      demoPanelTitle: 'Hoạt động gần đây',
      demoBadge: 'Đang chạy',
      demoPanelCopy: 'Không có sự cố nào được ghi nhận trong 24 giờ qua.',
      demoInputLabel: 'Tên dự án',
      demoMetricLabel: 'Thời gian hoạt động',
      demoMetricLabel2: 'Sự cố',
      demoStatus: 'Tất cả dịch vụ ổn định',
      exportHelp: 'ZIP chứa cấu hình đã tạo và các tệp nova-design cần thiết.',
      summaryTitle: 'Tóm tắt cấu hình',
      summaryAccent: 'Màu nhấn',
      summaryCanvas: 'Màu nền',
      summaryFont: 'Kiểu chữ',
      summaryTypeBase: 'Cỡ chữ gốc',
      summarySurface: 'Độ nổi bề mặt',
      summaryBorder: 'Độ đậm viền',
      summarySpacing: 'Mật độ',
      summaryLeading: 'Giãn dòng',
      summaryRadius: 'Bo góc',
      summaryFonts: 'Font đi kèm',
      yes: 'Có',
      no: 'Không',
      includeFonts: 'Bao gồm font Iosevka',
      includeFontsHelp: 'Thêm 4 tệp WOFF2 (~6 MB) để ZIP chạy được ngay, không cần cài font.',
      back: 'Quay lại',
      next: 'Tiếp tục',
      generate: 'Tạo ZIP',
      generating: 'Đang tạo ZIP…',
      fetching: 'Đang tải tệp nguồn ({done}/{total})…',
      packing: 'Đang đóng gói…',
      done: 'Đã tải xuống {name}',
      error: 'Không thể tạo ZIP: {message}',
      cardTitle: 'Tạo style',
      cardDesc: 'Tùy biến màu sắc, kiểu chữ và tải về một bản nova-design riêng dưới dạng ZIP.',
      badge: 'Mới',
    },
    en: {
      kicker: 'Customize nova-design',
      langSwitch: 'VI',
      langAria: 'Switch to Vietnamese',
      step1: 'Accent color',
      step2: 'Canvas color',
      step3: 'Typography',
      step4: 'Surfaces',
      step5: 'Borders',
      step6: 'Spacing',
      step7: 'Shape',
      step8: 'Export',
      accentLabel: 'Accent color',
      accentHelp: 'Used for primary buttons, links, and focus rings. Paste a hex value or an image.',
      canvasLabel: 'Canvas color',
      canvasHelp: 'Dark-first: pick a dark canvas. Paste a hex value or an image.',
      clipboardBusy: 'Reading image from clipboard…',
      clipboardPicked: 'Picked {color} from the clipboard image.',
      clipboardReadError: 'Could not read the image from the clipboard.',
      clipboardNoPixels: 'The image has no readable pixels.',
      contrastLabel: 'Accent / canvas contrast',
      contrastGood: 'Pass',
      contrastLow: 'Low',
      canvasWarning: 'This canvas is too light for dark-first mode. Pick a darker color (relative luminance ≤ 14%).',
      fontLabel: 'Typeface',
      fontHelp: 'The system uses one family; hierarchy comes from size, weight, and color.',
      fontIosevka: 'Iosevka Web (default)',
      fontMono: 'System monospace',
      fontSans: 'System sans-serif',
      surfaceLabel: 'Surface lift',
      surfaceHelp: 'Adjust the gap between the canvas and the surface/elevated layers.',
      surfaceValue: '{v}%',
      typeBaseLabel: 'Type base size',
      typeBaseHelp: 'Scale the entire type ramp. It never goes below 14px.',
      typeBaseValue: '{v}px',
      borderLabel: 'Border contrast',
      borderHelp: 'Make borders softer or stronger. 100% is the default.',
      borderValue: '{v}%',
      spacingLabel: 'Spacing density',
      spacingHelp: 'Scale the entire spacing ramp. 100% is the default.',
      spacingValue: '{v}%',
      leadingLabel: 'Line spacing',
      leadingHelp: 'Adjust the body line-height. 1.6 is the default.',
      leadingValue: '{v}×',
      radiusLabel: 'Border radius',
      radiusHelp: 'Nova Design is sharp by default. Increase this if you prefer softer corners.',
      radiusValue: '{v}px',
      previewLabel: 'Live preview',
      previewNote: 'Every change is applied to the specimen below.',
      previewLink: 'Accent link',
      demoEyebrow: 'Console',
      demoTitle: 'System status',
      demoCopy: 'Track services, deployments, and alerts from one screen.',
      demoPrimary: 'Deploy',
      demoSecondary: 'Details',
      demoPanelTitle: 'Recent activity',
      demoBadge: 'Running',
      demoPanelCopy: 'No incidents recorded in the last 24 hours.',
      demoInputLabel: 'Project name',
      demoMetricLabel: 'Uptime',
      demoMetricLabel2: 'Incidents',
      demoStatus: 'All services operational',
      exportHelp: 'The ZIP contains the generated configuration and the nova-design files you need.',
      summaryTitle: 'Configuration summary',
      summaryAccent: 'Accent color',
      summaryCanvas: 'Canvas color',
      summaryFont: 'Typeface',
      summaryTypeBase: 'Type base',
      summarySurface: 'Surface lift',
      summaryBorder: 'Border contrast',
      summarySpacing: 'Density',
      summaryLeading: 'Line spacing',
      summaryRadius: 'Border radius',
      summaryFonts: 'Bundled fonts',
      yes: 'Yes',
      no: 'No',
      includeFonts: 'Include Iosevka fonts',
      includeFontsHelp: 'Adds four WOFF2 files (~6 MB) so the ZIP works without installing anything.',
      back: 'Back',
      next: 'Continue',
      generate: 'Generate ZIP',
      generating: 'Generating ZIP…',
      fetching: 'Fetching source files ({done}/{total})…',
      packing: 'Packing files…',
      done: 'Downloaded {name}',
      error: 'Could not generate the ZIP: {message}',
      cardTitle: 'Style generator',
      cardDesc: 'Customize colors and typography, then download your own nova-design as a ZIP.',
      badge: 'New',
    },
  };

  const state = {
    lang: 'vi',
    step: 0,
    accent: DEFAULT_ACCENT,
    canvas: DEFAULT_CANVAS,
    surface: 4,
    typeBase: 16,
    borderStrength: 1,
    spacingScale: 1,
    lineHeight: 1.6,
    radius: 0,
    font: 'iosevka',
    includeFonts: true,
    busy: false,
    clipboardBusy: false,
  };

  /* ------------------------------------------------------------------------
     Color utilities
     ------------------------------------------------------------------------ */

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function formatNumber(value) {
    return Number(value.toFixed(2)).toString();
  }

  function formatRem(value) {
    return Number(value.toFixed(4)).toString() + 'rem';
  }

  function buildTypeVars(basePx) {
    const vars = {};
    TYPE_NAMES.forEach((name, index) => {
      const px = Math.max(14, basePx * TYPE_RATIOS[index]);
      vars['--text-' + name] = formatRem(px / 16);
    });
    return vars;
  }

  function buildSpacingVars(scale) {
    const vars = {};
    SPACE_BASE.forEach(([key, value]) => {
      vars['--space-' + key] = formatRem(value * scale);
    });
    return vars;
  }

  function hexToRgb(hex) {
    if (typeof hex !== 'string') return null;
    let value = hex.trim().replace(/^#/, '');
    if (value.length === 3) {
      value = value.split('').map(ch => ch + ch).join('');
    }
    if (!/^[0-9a-f]{6}$/i.test(value)) return null;
    return {
      r: parseInt(value.slice(0, 2), 16),
      g: parseInt(value.slice(2, 4), 16),
      b: parseInt(value.slice(4, 6), 16),
    };
  }

  function rgbToHex(rgb) {
    return '#' + [rgb.r, rgb.g, rgb.b]
      .map(channel => clamp(Math.round(channel), 0, 255).toString(16).padStart(2, '0'))
      .join('');
  }

  function mix(colorA, colorB, amount) {
    const a = hexToRgb(colorA);
    const b = hexToRgb(colorB);
    if (!a || !b) return colorA;
    const t = clamp(amount, 0, 1);
    return rgbToHex({
      r: a.r + (b.r - a.r) * t,
      g: a.g + (b.g - a.g) * t,
      b: a.b + (b.b - a.b) * t,
    });
  }

  function toRgba(hex, alpha) {
    const rgb = hexToRgb(hex);
    if (!rgb) return hex;
    return 'rgb(' + rgb.r + ' ' + rgb.g + ' ' + rgb.b + ' / ' + alpha + ')';
  }

  function relativeLuminance(hex) {
    const rgb = hexToRgb(hex);
    if (!rgb) return 0;
    const channels = [rgb.r, rgb.g, rgb.b].map(channel => {
      const srgb = channel / 255;
      return srgb <= 0.04045 ? srgb / 12.92 : Math.pow((srgb + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  }

  function contrastRatio(colorA, colorB) {
    const a = relativeLuminance(colorA);
    const b = relativeLuminance(colorB);
    const light = Math.max(a, b);
    const dark = Math.min(a, b);
    return (light + 0.05) / (dark + 0.05);
  }

  function normalizeHex(value) {
    const rgb = hexToRgb(value);
    return rgb ? rgbToHex(rgb) : null;
  }

  function ensureContrast(foreground, background, minimum) {
    if (contrastRatio(foreground, background) >= minimum) return foreground;
    const target = relativeLuminance(background) < 0.4 ? '#ffffff' : '#000000';
    let candidate = foreground;
    for (let i = 0; i < 18 && contrastRatio(candidate, background) < minimum; i += 1) {
      candidate = mix(candidate, target, 0.07);
    }
    return candidate;
  }

  function bestTextOn(background, preferredDark, preferredLight) {
    if (contrastRatio(preferredDark, background) >= 4.5) return preferredDark;
    if (contrastRatio(preferredLight, background) >= 4.5) return preferredLight;
    return contrastRatio('#000000', background) >= contrastRatio('#ffffff', background)
      ? '#000000'
      : '#ffffff';
  }

  async function loadImage(blob) {
    if (typeof createImageBitmap === 'function') {
      try {
        return await createImageBitmap(blob);
      } catch (error) {
        // Fall through to the Image element path.
      }
    }

    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(blob);
      const image = new Image();
      image.onload = () => {
        URL.revokeObjectURL(url);
        resolve(image);
      };
      image.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error(t('clipboardReadError')));
      };
      image.src = url;
    });
  }

  async function dominantColorFromBlob(blob) {
    const image = await loadImage(blob);
    const width = image.width || image.naturalWidth;
    const height = image.height || image.naturalHeight;

    if (!width || !height) {
      throw new Error(t('clipboardReadError'));
    }

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) {
      throw new Error(t('clipboardReadError'));
    }

    context.drawImage(image, 0, 0, width, height);
    if (typeof image.close === 'function') image.close();

    let pixels;
    try {
      pixels = context.getImageData(0, 0, width, height).data;
    } catch (error) {
      throw new Error(t('clipboardReadError'));
    }

    const counts = new Map();
    for (let i = 0; i < pixels.length; i += 4) {
      if (pixels[i + 3] < 128) continue;
      const key = (pixels[i] << 16) | (pixels[i + 1] << 8) | pixels[i + 2];
      counts.set(key, (counts.get(key) || 0) + 1);
    }

    if (!counts.size) {
      throw new Error(t('clipboardNoPixels'));
    }

    let bestKey = 0;
    let bestCount = -1;
    counts.forEach((count, key) => {
      if (count > bestCount) {
        bestKey = key;
        bestCount = count;
      }
    });

    return '#' + bestKey.toString(16).padStart(6, '0');
  }

  /* ------------------------------------------------------------------------
     Palette derivation
     ------------------------------------------------------------------------ */

  function buildPalette() {
    const accent = state.accent;
    const canvas = state.canvas;
    const lift = state.surface / 100;
    const borderStrength = state.borderStrength;
    const font = FONTS[state.font] || FONTS.iosevka;

    const bgCanvas = canvas;
    const bgSurface = mix(canvas, '#ffffff', lift);
    const bgElevated = mix(canvas, '#ffffff', lift * 1.8);
    const bgSubtle = mix(canvas, '#000000', lift * 0.55);
    const bgHover = mix(canvas, '#ffffff', lift * 2.35);
    const bgOverlay = 'rgb(0 0 0 / 0.65)';

    const fgPrimary = mix(canvas, '#ffffff', 0.94);
    const fgSecondary = mix(canvas, fgPrimary, 0.68);
    const fgMuted = mix(canvas, fgPrimary, 0.44);
    const fgDisabled = mix(canvas, fgPrimary, 0.27);
    const fgOnAccent = bestTextOn(accent, canvas, fgPrimary);

    const borderSubtle = mix(canvas, fgPrimary, clamp(0.06 * borderStrength, 0, 0.7));
    const borderDefault = mix(canvas, fgPrimary, clamp(0.115 * borderStrength, 0, 0.8));
    const borderStrong = mix(canvas, fgPrimary, clamp(0.21 * borderStrength, 0, 0.9));

    const accentFg = ensureContrast(accent, canvas, 4.5);
    const accentHover = mix(accent, '#ffffff', 0.18);
    const accentActive = mix(accent, '#000000', 0.12);

    const successFg = '#4ade80';
    const warningFg = '#fb923c';
    const dangerFg = '#f87171';
    const infoFg = '#60a5fa';

    return {
      bgCanvas,
      bgSurface,
      bgElevated,
      bgSubtle,
      bgHover,
      bgOverlay,
      fgPrimary,
      fgSecondary,
      fgMuted,
      fgDisabled,
      fgOnAccent,
      borderSubtle,
      borderDefault,
      borderStrong,
      ringFocus: accentFg,
      accentDefault: accent,
      accentHover,
      accentActive,
      accentFg,
      accentSubtle: toRgba(accent, 0.12),
      accentBorder: toRgba(accent, 0.35),
      successFg,
      successBg: mix(canvas, successFg, 0.1),
      successBorder: mix(canvas, successFg, 0.25),
      warningFg,
      warningBg: mix(canvas, warningFg, 0.1),
      warningBorder: mix(canvas, warningFg, 0.25),
      dangerSolid: '#dc2626',
      dangerFg,
      dangerBg: mix(canvas, dangerFg, 0.1),
      dangerBorder: mix(canvas, dangerFg, 0.25),
      infoFg,
      infoBg: mix(canvas, infoFg, 0.1),
      infoBorder: mix(canvas, infoFg, 0.25),
      leadingNormal: state.lineHeight,
      radiusDefault: state.radius,
      typeBase: state.typeBase,
      borderStrength: state.borderStrength,
      spacingScale: state.spacingScale,
      typeVars: buildTypeVars(state.typeBase),
      spacingVars: buildSpacingVars(state.spacingScale),
      font,
    };
  }

  function paletteToCssVars(palette) {
    return {
      '--bg-canvas': palette.bgCanvas,
      '--bg-surface': palette.bgSurface,
      '--bg-elevated': palette.bgElevated,
      '--bg-subtle': palette.bgSubtle,
      '--bg-hover': palette.bgHover,
      '--bg-overlay': palette.bgOverlay,
      '--fg-primary': palette.fgPrimary,
      '--fg-secondary': palette.fgSecondary,
      '--fg-muted': palette.fgMuted,
      '--fg-disabled': palette.fgDisabled,
      '--fg-on-accent': palette.fgOnAccent,
      '--border-subtle': palette.borderSubtle,
      '--border-default': palette.borderDefault,
      '--border-strong': palette.borderStrong,
      '--ring-focus': palette.ringFocus,
      '--accent-default': palette.accentDefault,
      '--accent-hover': palette.accentHover,
      '--accent-active': palette.accentActive,
      '--accent-fg': palette.accentFg,
      '--accent-subtle': palette.accentSubtle,
      '--accent-border': palette.accentBorder,
      '--success-fg': palette.successFg,
      '--success-bg': palette.successBg,
      '--success-border': palette.successBorder,
      '--warning-fg': palette.warningFg,
      '--warning-bg': palette.warningBg,
      '--warning-border': palette.warningBorder,
      '--danger-solid': palette.dangerSolid,
      '--danger-fg': palette.dangerFg,
      '--danger-bg': palette.dangerBg,
      '--danger-border': palette.dangerBorder,
      '--info-fg': palette.infoFg,
      '--info-bg': palette.infoBg,
      '--info-border': palette.infoBorder,
      '--font-mono': palette.font.stack,
      '--font-sans': 'var(--font-mono)',
      '--leading-normal': formatNumber(palette.leadingNormal),
      '--radius-none': '0',
      '--radius-default': formatNumber(palette.radiusDefault) + 'px',
      ...palette.typeVars,
      ...palette.spacingVars,
    };
  }

  function isDarkCanvas(palette) {
    return relativeLuminance(palette.bgCanvas) <= DARK_CANVAS_MAX_LUMINANCE;
  }

  /* ------------------------------------------------------------------------
     Generated files
     ------------------------------------------------------------------------ */

  function generateTokens(palette) {
    const typeLines = TYPE_NAMES
      .map(name => '  --text-' + name + ': ' + palette.typeVars['--text-' + name] + ';')
      .join('\n');
    const spacingLines = SPACE_BASE
      .map(([key]) => '  --space-' + key + ': ' + palette.spacingVars['--space-' + key] + ';')
      .join('\n');

    return `:root {
  color-scheme: dark;

  /* Surfaces */
  --bg-canvas: ${palette.bgCanvas};
  --bg-surface: ${palette.bgSurface};
  --bg-elevated: ${palette.bgElevated};
  --bg-subtle: ${palette.bgSubtle};
  --bg-hover: ${palette.bgHover};
  --bg-overlay: ${palette.bgOverlay};

  /* Foregrounds */
  --fg-primary: ${palette.fgPrimary};
  --fg-secondary: ${palette.fgSecondary};
  --fg-muted: ${palette.fgMuted};
  --fg-disabled: ${palette.fgDisabled};
  --fg-on-accent: ${palette.fgOnAccent};

  /* Borders & Focus */
  --border-subtle: ${palette.borderSubtle};
  --border-default: ${palette.borderDefault};
  --border-strong: ${palette.borderStrong};
  --ring-focus: ${palette.ringFocus};

  /* Brand / Accent (${palette.accentDefault}) */
  --accent-default: ${palette.accentDefault};
  --accent-hover: ${palette.accentHover};
  --accent-active: ${palette.accentActive};
  --accent-fg: ${palette.accentFg};
  --accent-subtle: ${palette.accentSubtle};
  --accent-border: ${palette.accentBorder};

  /* Semantic Status */
  --success-fg: ${palette.successFg};
  --success-bg: ${palette.successBg};
  --success-border: ${palette.successBorder};

  --warning-fg: ${palette.warningFg};
  --warning-bg: ${palette.warningBg};
  --warning-border: ${palette.warningBorder};

  --danger-solid: ${palette.dangerSolid};
  --danger-fg: ${palette.dangerFg};
  --danger-bg: ${palette.dangerBg};
  --danger-border: ${palette.dangerBorder};

  --info-fg: ${palette.infoFg};
  --info-bg: ${palette.infoBg};
  --info-border: ${palette.infoBorder};

  /* Typography — Families */
  --font-mono: ${palette.font.stack};
  --font-sans: var(--font-mono);

  /* Typography — Scale (minimum floor: 14px / 0.875rem) */
${typeLines}

  /* Typography — Weights */
  --weight-normal: 400;
  --weight-medium: 500;
  --weight-semibold: 600;
  --weight-bold: 700;

  /* Typography — Line Heights */
  --leading-none: 1;
  --leading-tight: 1.15;
  --leading-snug: 1.3;
  --leading-normal: ${formatNumber(palette.leadingNormal)};

  /* Typography — Tracking & Measure */
  --tracking-tight: -0.02em;
  --tracking-normal: 0;
  --tracking-wide: 0.06em;
  --measure-prose: 65ch;

  /* Spacing (scaled 4px base) */
${spacingLines}

  /* Shape */
  --radius-none: 0;
  --radius-default: ${formatNumber(palette.radiusDefault)}px;

  /* Layout Containers */
  --container-sm: 40rem;
  --container-md: 60rem;
  --container-lg: 75rem;

  /* Z-Index Layers */
  --z-base: 0;
  --z-sticky: 100;
  --z-dropdown: 200;
  --z-overlay: 300;
  --z-modal: 400;
  --z-toast: 500;
}
`;
  }

  function generateReadme(palette, includeFonts) {
    const fontLine = includeFonts
      ? '* `assets/fonts/iosevka/` — Local Iosevka font files.'
      : '* Fonts are not bundled. The generated tokens fall back along the selected font stack.';
    const indexLine = includeFonts
      ? '* [`styles/index.css`](styles/index.css) — Entry point importing the local font and all stylesheets in order.'
      : '* [`styles/index.css`](styles/index.css) — Entry point importing all stylesheets in order.';
    const cornerLabel = palette.radiusDefault > 0
      ? 'rounded (`border-radius: ' + formatNumber(palette.radiusDefault) + 'px`)'
      : 'sharp (`border-radius: 0`)';
    const radiusLine = palette.radiusDefault > 0
      ? formatNumber(palette.radiusDefault) + 'px radius'
      : 'zero-radius';
    const spacingLine = Math.round(palette.spacingScale * 100) + '% of `4px` base';

    return `# Nova Design

A dark-first (\`${palette.bgCanvas}\`), ${cornerLabel}, single-family (\`${palette.font.label}\`) frontend design system accented with \`${palette.accentDefault}\`.

## Usage

Copy \`styles/\`${includeFonts ? ' and `assets/`' : ''} into your project and import \`styles/index.css\`:

\`\`\`html
<link rel="stylesheet" href="./styles/index.css" />
\`\`\`

Or in CSS:

\`\`\`css
@import "./styles/index.css";
\`\`\`

## Structure

* [\`PHILOSOPHY.md\`](PHILOSOPHY.md) — Design principles, 60/30/10 color rules, copywriting guidelines, and anti-patterns.
${indexLine}
* [\`styles/tokens.css\`](styles/tokens.css) — Color, typography (base \`${palette.typeBase}px\`), line-height, spacing (${spacingLine}), ${radiusLine}, container, and \`z-index\` tokens. Generated by the Nova style generator.
* [\`styles/base.css\`](styles/base.css) — Reset, dark-first \`body\` defaults, \`:focus-visible\`, and \`::selection\`.
* [\`styles/typography.css\`](styles/typography.css) — \`h1–h4\`, \`p\`, \`blockquote\`, \`label\`, \`a\`, \`code\`, and \`.text-*\` role classes.
* [\`styles/components.css\`](styles/components.css) — \`.btn\`, \`.card\`, \`.input\`, \`.textarea\`, \`.select\`, and \`.badge\` primitives.
${fontLine}
* [\`index.html\`](index.html) — Specimen page for previewing all features (colors, typography, spacing, and components).

## Preview

\`index.html\` is for previewing the features of the design system. Serve the root directory over HTTP so the local font loads cleanly:

\`\`\`bash
python3 -m http.server 8000
\`\`\`

Then open \`http://localhost:8000\` in your browser.
`;
  }

  function tokenReplacementMap(palette) {
    return {
      '#181818': palette.bgCanvas,
      '#202020': palette.bgSurface,
      '#282828': palette.bgElevated,
      '#141414': palette.bgSubtle,
      '#2c2c2c': palette.bgHover,
      '#f4f4f0': palette.fgPrimary,
      '#a8a8a2': palette.fgSecondary,
      '#767670': palette.fgMuted,
      '#4d4d49': palette.fgDisabled,
      '#262626': palette.borderSubtle,
      '#333333': palette.borderDefault,
      '#4a4a47': palette.borderStrong,
      '#ffdd33': palette.accentDefault,
      '#ffe566': palette.accentHover,
      '#e6c200': palette.accentActive,
      '#4ade80': palette.successFg,
      '#15261c': palette.successBg,
      '#234731': palette.successBorder,
      '#fb923c': palette.warningFg,
      '#291c13': palette.warningBg,
      '#4d301b': palette.warningBorder,
      '#dc2626': palette.dangerSolid,
      '#f87171': palette.dangerFg,
      '#291616': palette.dangerBg,
      '#522323': palette.dangerBorder,
      '#60a5fa': palette.infoFg,
      '#162130': palette.infoBg,
      '#243b5e': palette.infoBorder,
    };
  }

  function replaceHexTokens(text, palette) {
    const map = tokenReplacementMap(palette);
    return text.replace(/#[0-9a-f]{6}\b/gi, match => map[match.toLowerCase()] || match);
  }

  function personalizeText(text, palette) {
    return replaceHexTokens(text, palette)
      .replace(/Iosevka Web/g, palette.font.label)
      .replace(/yellow/g, 'accent');
  }

  function personalizeSpecimen(text, palette) {
    const radiusPx = formatNumber(palette.radiusDefault);
    const radiusWord = palette.radiusDefault > 0 ? radiusPx + 'px radius' : 'zero-radius';
    const radiusTitle = palette.radiusDefault > 0 ? radiusPx + 'px Radius' : 'Zero-Radius';
    const radiusOption = palette.radiusDefault > 0 ? 'Option B — ' + radiusPx + 'px Radius' : 'Option B — Zero Radius';
    const typePx = ratio => Math.round(Math.max(14, palette.typeBase * ratio));
    const spacingPx = rem => formatNumber(rem * 16 * palette.spacingScale);

    let output = personalizeText(text, palette)
      .replace(/zero-radius/g, radiusWord)
      .replace(/Zero-Radius/g, radiusTitle)
      .replace(/--radius-default: 0 everywhere/g, '--radius-default: ' + radiusPx + 'px everywhere')
      .replace(/Option B — Zero Radius/g, radiusOption)
      .replace(/Display Headline \(44px\)/g, 'Display Headline (' + typePx(2.75) + 'px)')
      .replace(/Heading 1 — Page Title \(32px\)/g, 'Heading 1 — Page Title (' + typePx(2) + 'px)')
      .replace(/Heading 2 — Section Title \(24px\)/g, 'Heading 2 — Section Title (' + typePx(1.5) + 'px)')
      .replace(/Heading 3 — Card or Group Title \(20px\)/g, 'Heading 3 — Card or Group Title (' + typePx(1.25) + 'px)')
      .replace(/Heading 4 — Minor Heading \(18px\)/g, 'Heading 4 — Minor Heading (' + typePx(1.125) + 'px)')
      .replace(/Lead paragraph \(18px\)/g, 'Lead paragraph (' + typePx(1.125) + 'px)')
      .replace(/Body paragraph \(16px, max-width 65ch\)/g, 'Body paragraph (' + typePx(1) + 'px, max-width 65ch)')
      .replace(/Caption \/ helper text \(14px floor\)/g, 'Caption / helper text (' + typePx(0.875) + 'px floor)')
      .replace(/4px base scale \(--space-1 to --space-12\)/g,
        Math.round(palette.spacingScale * 100) + '% of the 4px base scale (--space-1 to --space-12)');

    const spaceLabels = { 1: 0.25, 2: 0.5, 3: 0.75, 4: 1, 6: 1.5, 8: 2, 12: 3 };
    Object.keys(spaceLabels).forEach(key => {
      const basePx = spaceLabels[key] * 16;
      output = output.replace(
        '--space-' + key + ' (' + formatNumber(basePx) + 'px)',
        '--space-' + key + ' (' + spacingPx(spaceLabels[key]) + 'px)'
      );
    });

    return output;
  }

  function personalizePhilosophy(text, palette) {
    const radiusPx = formatNumber(palette.radiusDefault);
    const cornerPhrase = palette.radiusDefault > 0
      ? 'softened `' + radiusPx + 'px` corners'
      : 'razor-sharp `0` corners';
    const firstLineCorner = palette.radiusDefault > 0
      ? 'with `' + radiusPx + 'px` corners'
      : 'sharp (`border-radius: 0`)';

    let output = replaceHexTokens(text, palette);
    output = output.replace(
      /^> Dark-first.*$/m,
      '> Dark-first (`' + palette.bgCanvas + '`), ' + firstLineCorner + ', set in `' +
        palette.font.label + '`, accented with `' + palette.accentDefault + '`.'
    );
    output = output.replace(/razor-sharp `0` corners/, cornerPhrase);

    if (palette.radiusDefault > 0) {
      output = output.replace(
        '* No rounded corners (`border-radius` stays `0`).',
        '* No mismatched corner radii—keep the configured `' + radiusPx + 'px` radius consistent.'
      );
      output = output.replace(/`0` radius/, '`' + radiusPx + 'px` radius');
    }

    return output
      .replace(/Iosevka Web/g, palette.font.label)
      .replace(/yellow/g, 'accent')
      .replace(/charcoal/g, 'background')
      .replace(/monospace-driven/g, 'single-family');
  }

  /* ------------------------------------------------------------------------
     ZIP writer (store-only)
     ------------------------------------------------------------------------ */

  const CRC_TABLE = (function () {
    const table = new Uint32Array(256);
    for (let n = 0; n < 256; n += 1) {
      let c = n;
      for (let k = 0; k < 8; k += 1) {
        c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      }
      table[n] = c >>> 0;
    }
    return table;
  }());

  function crc32(bytes) {
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i += 1) {
      crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }

  function dosDateTime(date) {
    const year = Math.max(1980, date.getFullYear());
    return {
      time: (date.getHours() << 11) | (date.getMinutes() << 5) | Math.floor(date.getSeconds() / 2),
      date: ((year - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate(),
    };
  }

  function buildZip(entries) {
    const encoder = new TextEncoder();
    const prepared = entries.map(entry => {
      const nameBytes = encoder.encode(entry.path);
      const data = entry.data instanceof Uint8Array
        ? entry.data
        : encoder.encode(String(entry.data));
      return { nameBytes, data, crc: crc32(data), offset: 0 };
    });

    let localSize = 0;
    let centralSize = 0;
    prepared.forEach(file => {
      localSize += 30 + file.nameBytes.length + file.data.length;
      centralSize += 46 + file.nameBytes.length;
    });

    const output = new Uint8Array(localSize + centralSize + 22);
    const view = new DataView(output.buffer);
    const stamp = dosDateTime(new Date());
    let offset = 0;

    prepared.forEach(file => {
      file.offset = offset;
      view.setUint32(offset, 0x04034b50, true); offset += 4;
      view.setUint16(offset, 20, true); offset += 2;
      view.setUint16(offset, 0x0800, true); offset += 2;
      view.setUint16(offset, 0, true); offset += 2;
      view.setUint16(offset, stamp.time, true); offset += 2;
      view.setUint16(offset, stamp.date, true); offset += 2;
      view.setUint32(offset, file.crc, true); offset += 4;
      view.setUint32(offset, file.data.length, true); offset += 4;
      view.setUint32(offset, file.data.length, true); offset += 4;
      view.setUint16(offset, file.nameBytes.length, true); offset += 2;
      view.setUint16(offset, 0, true); offset += 2;
      output.set(file.nameBytes, offset); offset += file.nameBytes.length;
      output.set(file.data, offset); offset += file.data.length;
    });

    const centralStart = offset;
    prepared.forEach(file => {
      view.setUint32(offset, 0x02014b50, true); offset += 4;
      view.setUint16(offset, 20, true); offset += 2;
      view.setUint16(offset, 20, true); offset += 2;
      view.setUint16(offset, 0x0800, true); offset += 2;
      view.setUint16(offset, 0, true); offset += 2;
      view.setUint16(offset, stamp.time, true); offset += 2;
      view.setUint16(offset, stamp.date, true); offset += 2;
      view.setUint32(offset, file.crc, true); offset += 4;
      view.setUint32(offset, file.data.length, true); offset += 4;
      view.setUint32(offset, file.data.length, true); offset += 4;
      view.setUint16(offset, file.nameBytes.length, true); offset += 2;
      view.setUint16(offset, 0, true); offset += 2;
      view.setUint16(offset, 0, true); offset += 2;
      view.setUint16(offset, 0, true); offset += 2;
      view.setUint16(offset, 0, true); offset += 2;
      view.setUint32(offset, 0, true); offset += 4;
      view.setUint32(offset, file.offset, true); offset += 4;
      output.set(file.nameBytes, offset); offset += file.nameBytes.length;
    });

    const centralSizeActual = offset - centralStart;
    view.setUint32(offset, 0x06054b50, true); offset += 4;
    view.setUint16(offset, 0, true); offset += 2;
    view.setUint16(offset, 0, true); offset += 2;
    view.setUint16(offset, prepared.length, true); offset += 2;
    view.setUint16(offset, prepared.length, true); offset += 2;
    view.setUint32(offset, centralSizeActual, true); offset += 4;
    view.setUint32(offset, centralStart, true); offset += 4;
    view.setUint16(offset, 0, true); offset += 2;

    return output;
  }

  function downloadBytes(bytes, filename) {
    const blob = new Blob([bytes], { type: 'application/zip' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  /* ------------------------------------------------------------------------
     Source loading & export
     ------------------------------------------------------------------------ */

  function isTextFile(path) {
    return /\.(css|md|html)$/i.test(path);
  }

  async function loadSources(includeFonts, onProgress) {
    const paths = [
      'styles/index.css',
      'styles/base.css',
      'styles/typography.css',
      'styles/components.css',
      'README.md',
      'PHILOSOPHY.md',
      'index.html',
    ];

    if (includeFonts) {
      paths.push(
        'assets/fonts/iosevka/iosevka.css',
        'assets/fonts/iosevka/LICENSE',
        'assets/fonts/iosevka/README.md',
        'assets/fonts/iosevka/woff2/iosevka-bold.woff2',
        'assets/fonts/iosevka/woff2/iosevka-extrabold.woff2',
        'assets/fonts/iosevka/woff2/iosevka-bolditalic.woff2',
        'assets/fonts/iosevka/woff2/iosevka-extrabolditalic.woff2'
      );
    }

    const entries = [];
    const decoder = new TextDecoder();

    for (let i = 0; i < paths.length; i += 1) {
      const path = paths[i];
      const response = await fetch(SOURCE_ROOT + path, { cache: 'no-cache' });
      if (!response.ok) {
        throw new Error(path + ': HTTP ' + response.status);
      }
      const buffer = new Uint8Array(await response.arrayBuffer());
      entries.push({
        path: 'nova-design/' + path,
        data: buffer,
        text: isTextFile(path) ? decoder.decode(buffer) : null,
      });
      if (onProgress) onProgress(i + 1, paths.length);
    }

    return entries;
  }

  function buildExportEntries(sources, palette) {
    const entries = sources.map(entry => {
      if (!entry.text) return { path: entry.path, data: entry.data };

      let text = entry.text;
      if (entry.path === 'nova-design/styles/index.css' && !state.includeFonts) {
        text = text.replace(/^@import "\.\.\/assets\/fonts\/iosevka\/iosevka\.css";\r?\n/, '');
      }

      if (entry.path === 'nova-design/README.md') {
        text = generateReadme(palette, state.includeFonts);
      } else if (entry.path === 'nova-design/PHILOSOPHY.md') {
        text = personalizePhilosophy(text, palette);
      } else if (entry.path === 'nova-design/index.html') {
        text = personalizeSpecimen(text, palette);
      } else {
        text = personalizeText(text, palette);
      }

      return { path: entry.path, data: new TextEncoder().encode(text) };
    });

    entries.push({
      path: 'nova-design/styles/tokens.css',
      data: new TextEncoder().encode(generateTokens(palette)),
    });

    return entries;
  }

  /* ------------------------------------------------------------------------
     UI
     ------------------------------------------------------------------------ */

  function createTool(container) {
    const card = container.closest('.tool-card');
    if (card) {
      card.classList.add('tool-card--wide');
      card.style.colorScheme = 'dark';
    }

    const root = document.createElement('div');
    root.className = 'sg';
    root.setAttribute('lang', state.lang);
    container.appendChild(root);

    root.innerHTML = `
        <aside class="sg-rail">
          <div class="sg-head">
            <p class="sg-kicker" data-i18n="kicker"></p>
            <button type="button" class="btn btn-secondary btn-sm sg-lang" data-i18n="langSwitch" data-i18n-aria="langAria"></button>
          </div>

          <div class="sg-progress" aria-live="polite">
            <span class="sg-step-count" id="sg-step-count"></span>
            <span class="sg-step-name" id="sg-step-name"></span>
          </div>

          <div class="sg-panels">
            <section class="sg-panel" data-panel="0">
              <div class="sg-field">
                <div class="sg-label-row">
                  <label for="sg-accent" data-i18n="accentLabel"></label>
                  <code class="sg-value" id="sg-accent-value"></code>
                </div>
                <div class="sg-color-row">
                  <input type="color" class="sg-color" id="sg-accent" value="${DEFAULT_ACCENT}" aria-label="Accent color">
                  <input type="text" class="input sg-hex" id="sg-accent-hex" value="${DEFAULT_ACCENT}" spellcheck="false" autocomplete="off" aria-label="Accent hex">
                </div>
                <p class="sg-help" data-i18n="accentHelp"></p>
                <div class="sg-presets" data-presets="accent"></div>
              </div>
            </section>

            <section class="sg-panel" data-panel="1" hidden>
              <div class="sg-field">
                <div class="sg-label-row">
                  <label for="sg-canvas" data-i18n="canvasLabel"></label>
                  <code class="sg-value" id="sg-canvas-value"></code>
                </div>
                <div class="sg-color-row">
                  <input type="color" class="sg-color" id="sg-canvas" value="${DEFAULT_CANVAS}" aria-label="Canvas color">
                  <input type="text" class="input sg-hex" id="sg-canvas-hex" value="${DEFAULT_CANVAS}" spellcheck="false" autocomplete="off" aria-label="Canvas hex">
                </div>
                <p class="sg-help" data-i18n="canvasHelp"></p>
                <div class="sg-presets" data-presets="canvas"></div>
              </div>

              <div class="sg-contrast">
                <span data-i18n="contrastLabel"></span>
                <strong id="sg-contrast-value"></strong>
                <span class="badge" id="sg-contrast-badge"></span>
              </div>
              <p class="sg-warning" id="sg-canvas-warning" data-i18n="canvasWarning" hidden></p>
            </section>

            <section class="sg-panel" data-panel="2" hidden>
              <div class="sg-field">
                <label for="sg-font" data-i18n="fontLabel"></label>
                <select class="select" id="sg-font">
                  <option value="iosevka" data-i18n="fontIosevka"></option>
                  <option value="mono" data-i18n="fontMono"></option>
                  <option value="sans" data-i18n="fontSans"></option>
                </select>
                <p class="sg-help" data-i18n="fontHelp"></p>
              </div>

              <div class="sg-field">
                <div class="sg-label-row">
                  <label for="sg-type-base" data-i18n="typeBaseLabel"></label>
                  <output class="sg-value" id="sg-type-base-value"></output>
                </div>
                <input type="range" class="sg-range" id="sg-type-base" min="14" max="18" step="1" value="16">
                <p class="sg-help" data-i18n="typeBaseHelp"></p>
              </div>
            </section>

            <section class="sg-panel" data-panel="3" hidden>
              <div class="sg-field">
                <div class="sg-label-row">
                  <label for="sg-surface" data-i18n="surfaceLabel"></label>
                  <output class="sg-value" id="sg-surface-value"></output>
                </div>
                <input type="range" class="sg-range" id="sg-surface" min="2" max="12" step="1" value="4">
                <p class="sg-help" data-i18n="surfaceHelp"></p>
                <div class="sg-surface-grid">
                  <div class="sg-surface-chip" data-surface-chip="canvas"><span>--bg-canvas</span><code></code></div>
                  <div class="sg-surface-chip" data-surface-chip="surface"><span>--bg-surface</span><code></code></div>
                  <div class="sg-surface-chip" data-surface-chip="elevated"><span>--bg-elevated</span><code></code></div>
                </div>
              </div>
            </section>

            <section class="sg-panel" data-panel="4" hidden>
              <div class="sg-field">
                <div class="sg-label-row">
                  <label for="sg-border" data-i18n="borderLabel"></label>
                  <output class="sg-value" id="sg-border-value"></output>
                </div>
                <input type="range" class="sg-range" id="sg-border" min="0.5" max="2" step="0.05" value="1">
                <p class="sg-help" data-i18n="borderHelp"></p>
              </div>
            </section>

            <section class="sg-panel" data-panel="5" hidden>
              <div class="sg-field">
                <div class="sg-label-row">
                  <label for="sg-spacing" data-i18n="spacingLabel"></label>
                  <output class="sg-value" id="sg-spacing-value"></output>
                </div>
                <input type="range" class="sg-range" id="sg-spacing" min="0.85" max="1.25" step="0.05" value="1">
                <p class="sg-help" data-i18n="spacingHelp"></p>
              </div>

              <div class="sg-field">
                <div class="sg-label-row">
                  <label for="sg-leading" data-i18n="leadingLabel"></label>
                  <output class="sg-value" id="sg-leading-value"></output>
                </div>
                <input type="range" class="sg-range" id="sg-leading" min="1.3" max="2" step="0.05" value="1.6">
                <p class="sg-help" data-i18n="leadingHelp"></p>
              </div>
            </section>

            <section class="sg-panel" data-panel="6" hidden>
              <div class="sg-field">
                <div class="sg-label-row">
                  <label for="sg-radius" data-i18n="radiusLabel"></label>
                  <output class="sg-value" id="sg-radius-value"></output>
                </div>
                <input type="range" class="sg-range" id="sg-radius" min="0" max="16" step="1" value="0">
                <p class="sg-help" data-i18n="radiusHelp"></p>
                <div class="sg-radius-demo" aria-hidden="true">
                  <span class="sg-radius-demo-box"></span>
                  <span class="sg-radius-demo-box"></span>
                  <span class="sg-radius-demo-box"></span>
                </div>
              </div>
            </section>

            <section class="sg-panel" data-panel="7" hidden>
              <p class="sg-help" data-i18n="exportHelp"></p>
              <ul class="sg-file-list">
                <li><code>styles/tokens.css</code></li>
                <li><code>README.md</code> · <code>PHILOSOPHY.md</code></li>
                <li><code>index.html</code></li>
                <li><code>assets/fonts/iosevka/</code></li>
              </ul>

              <label class="sg-check">
                <input type="checkbox" id="sg-include-fonts" checked>
                <span>
                  <strong data-i18n="includeFonts"></strong>
                  <small data-i18n="includeFontsHelp"></small>
                </span>
              </label>
            </section>
          </div>

          <div class="sg-nav">
            <button type="button" class="btn btn-secondary btn-sm sg-back" data-i18n="back"></button>
            <button type="button" class="btn btn-primary btn-sm sg-next" data-i18n="next"></button>
          </div>
        </aside>

        <section class="sg-stage" aria-label="Live preview">
          <header class="sg-stage-head">
            <p class="sg-stage-kicker" data-i18n="previewLabel"></p>
            <p class="sg-stage-note" data-i18n="previewNote"></p>
          </header>

          <div class="sg-specimen">
            <div class="sg-specimen-top">
              <span class="sg-specimen-brand">nova / console</span>
              <span class="badge badge-success">Live</span>
            </div>
            <div class="sg-specimen-body">
              <div class="sg-specimen-main">
                <p class="sg-specimen-eyebrow" data-i18n="demoEyebrow"></p>
                <h3 class="sg-specimen-title" data-i18n="demoTitle"></h3>
                <p class="sg-specimen-copy" data-i18n="demoCopy"></p>
                <div class="sg-specimen-actions">
                  <button type="button" class="btn btn-primary btn-sm" data-i18n="demoPrimary"></button>
                  <button type="button" class="btn btn-secondary btn-sm" data-i18n="demoSecondary"></button>
                  <span class="sg-preview-link" data-i18n="previewLink"></span>
                </div>
                <div class="sg-specimen-panel">
                  <div class="sg-specimen-panel-head">
                    <span data-i18n="demoPanelTitle"></span>
                    <span class="badge badge-accent" data-i18n="demoBadge"></span>
                  </div>
                  <p data-i18n="demoPanelCopy"></p>
                  <label class="sg-specimen-field">
                    <span data-i18n="demoInputLabel"></span>
                    <input class="input" type="text" value="nova-console" readonly>
                  </label>
                </div>
              </div>
              <aside class="sg-specimen-aside">
                <div class="sg-specimen-metric">
                  <span data-i18n="demoMetricLabel"></span>
                  <strong>99.98%</strong>
                </div>
                <div class="sg-specimen-metric">
                  <span data-i18n="demoMetricLabel2"></span>
                  <strong>12</strong>
                </div>
                <div class="sg-specimen-status">
                  <span class="sg-dot"></span>
                  <span data-i18n="demoStatus"></span>
                </div>
                <div class="sg-specimen-tags">
                  <span class="badge">Stable</span>
                  <span class="badge badge-warning">Warning</span>
                  <span class="badge badge-danger">Error</span>
                  <span class="badge badge-info">Info</span>
                </div>
              </aside>
            </div>
          </div>

          <section class="sg-summary-block">
            <h2 class="sg-stage-kicker" data-i18n="summaryTitle"></h2>
            <dl class="sg-summary">
              <div><dt data-i18n="summaryAccent"></dt><dd><span class="sg-dot" id="sg-sum-accent"></span><code id="sg-sum-accent-value"></code></dd></div>
              <div><dt data-i18n="summaryCanvas"></dt><dd><span class="sg-dot" id="sg-sum-canvas"></span><code id="sg-sum-canvas-value"></code></dd></div>
              <div><dt data-i18n="summaryFont"></dt><dd id="sg-sum-font"></dd></div>
              <div><dt data-i18n="summaryTypeBase"></dt><dd id="sg-sum-type-base"></dd></div>
              <div><dt data-i18n="summarySurface"></dt><dd id="sg-sum-surface"></dd></div>
              <div><dt data-i18n="summaryBorder"></dt><dd id="sg-sum-border"></dd></div>
              <div><dt data-i18n="summarySpacing"></dt><dd id="sg-sum-spacing"></dd></div>
              <div><dt data-i18n="summaryLeading"></dt><dd id="sg-sum-leading"></dd></div>
              <div><dt data-i18n="summaryRadius"></dt><dd id="sg-sum-radius"></dd></div>
              <div><dt data-i18n="summaryFonts"></dt><dd id="sg-sum-fonts"></dd></div>
            </dl>
          </section>
        </section>

        <div class="sg-toast" role="status" aria-live="polite" hidden></div>
    `;

    const refs = {
      root,
      card,
      langBtn: root.querySelector('.sg-lang'),
      stepCount: root.querySelector('#sg-step-count'),
      stepName: root.querySelector('#sg-step-name'),
      panels: Array.from(root.querySelectorAll('[data-panel]')),
      backBtn: root.querySelector('.sg-back'),
      nextBtn: root.querySelector('.sg-next'),
      toast: root.querySelector('.sg-toast'),
      accentInput: root.querySelector('#sg-accent'),
      accentHex: root.querySelector('#sg-accent-hex'),
      accentValue: root.querySelector('#sg-accent-value'),
      canvasInput: root.querySelector('#sg-canvas'),
      canvasHex: root.querySelector('#sg-canvas-hex'),
      canvasValue: root.querySelector('#sg-canvas-value'),
      contrastValue: root.querySelector('#sg-contrast-value'),
      contrastBadge: root.querySelector('#sg-contrast-badge'),
      canvasWarning: root.querySelector('#sg-canvas-warning'),
      fontSelect: root.querySelector('#sg-font'),
      typeBaseRange: root.querySelector('#sg-type-base'),
      typeBaseValue: root.querySelector('#sg-type-base-value'),
      surfaceRange: root.querySelector('#sg-surface'),
      surfaceValue: root.querySelector('#sg-surface-value'),
      surfaceChips: Array.from(root.querySelectorAll('[data-surface-chip]')),
      borderRange: root.querySelector('#sg-border'),
      borderValue: root.querySelector('#sg-border-value'),
      spacingRange: root.querySelector('#sg-spacing'),
      spacingValue: root.querySelector('#sg-spacing-value'),
      leadingRange: root.querySelector('#sg-leading'),
      leadingValue: root.querySelector('#sg-leading-value'),
      radiusRange: root.querySelector('#sg-radius'),
      radiusValue: root.querySelector('#sg-radius-value'),
      includeFonts: root.querySelector('#sg-include-fonts'),
      sumAccent: root.querySelector('#sg-sum-accent'),
      sumAccentValue: root.querySelector('#sg-sum-accent-value'),
      sumCanvas: root.querySelector('#sg-sum-canvas'),
      sumCanvasValue: root.querySelector('#sg-sum-canvas-value'),
      sumFont: root.querySelector('#sg-sum-font'),
      sumTypeBase: root.querySelector('#sg-sum-type-base'),
      sumSurface: root.querySelector('#sg-sum-surface'),
      sumBorder: root.querySelector('#sg-sum-border'),
      sumSpacing: root.querySelector('#sg-sum-spacing'),
      sumLeading: root.querySelector('#sg-sum-leading'),
      sumRadius: root.querySelector('#sg-sum-radius'),
      sumFonts: root.querySelector('#sg-sum-fonts'),
      presetGroups: Array.from(root.querySelectorAll('[data-presets]')),
    };

    buildPresets(refs);
    applyI18n(refs);
    refresh(refs);
    setStep(refs, 0);
    bindEvents(refs);

    function buildPresets(refs) {
      refs.presetGroups.forEach(group => {
        const type = group.getAttribute('data-presets');
        const colors = type === 'accent' ? ACCENT_PRESETS : CANVAS_PRESETS;
        colors.forEach(color => {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'sg-preset';
          button.style.backgroundColor = color;
          button.setAttribute('data-color', color);
          button.setAttribute('aria-label', color);
          button.setAttribute('aria-pressed', 'false');
          group.appendChild(button);
        });
      });
    }

    function bindEvents(refs) {
      refs.langBtn.addEventListener('click', () => {
        state.lang = state.lang === 'vi' ? 'en' : 'vi';
        refs.root.setAttribute('lang', state.lang);
        applyI18n(refs);
        refresh(refs);
        setStep(refs, state.step);
        if (!state.busy) setStatus(refs, '', '');
      });

      bindColor('accent', refs.accentInput, refs.accentHex);
      bindColor('canvas', refs.canvasInput, refs.canvasHex);

      refs.presetGroups.forEach(group => {
        group.addEventListener('click', event => {
          const button = event.target.closest('[data-color]');
          if (!button) return;
          const type = group.getAttribute('data-presets');
          const color = button.getAttribute('data-color');
          setColor(type, color, refs, true);
        });
      });

      refs.fontSelect.addEventListener('change', () => {
        state.font = refs.fontSelect.value;
        refresh(refs);
      });

      refs.typeBaseRange.addEventListener('input', () => {
        state.typeBase = Number(refs.typeBaseRange.value);
        refresh(refs);
      });

      refs.surfaceRange.addEventListener('input', () => {
        state.surface = Number(refs.surfaceRange.value);
        refresh(refs);
      });

      refs.borderRange.addEventListener('input', () => {
        state.borderStrength = Number(refs.borderRange.value);
        refresh(refs);
      });

      refs.spacingRange.addEventListener('input', () => {
        state.spacingScale = Number(refs.spacingRange.value);
        refresh(refs);
      });

      refs.leadingRange.addEventListener('input', () => {
        state.lineHeight = Number(refs.leadingRange.value);
        refresh(refs);
      });

      refs.radiusRange.addEventListener('input', () => {
        state.radius = Number(refs.radiusRange.value);
        refresh(refs);
      });

      refs.includeFonts.addEventListener('change', () => {
        state.includeFonts = refs.includeFonts.checked;
        updateSummary(refs, buildPalette());
      });

      refs.backBtn.addEventListener('click', () => setStep(refs, state.step - 1));
      refs.nextBtn.addEventListener('click', () => {
        if (state.step < LAST_STEP) {
          setStep(refs, state.step + 1);
        } else {
          generateZip(refs);
        }
      });
    }

    function bindColor(type, colorInput, hexInput) {
      colorInput.addEventListener('input', () => {
        setColor(type, colorInput.value, refs, false);
      });

      hexInput.addEventListener('input', () => {
        const normalized = normalizeHex(hexInput.value);
        if (!normalized) return;
        state[type] = normalized;
        colorInput.value = normalized;
        refresh(refs);
      });

      hexInput.addEventListener('paste', event => {
        const data = event.clipboardData;
        if (!data) return;

        const imageItem = Array.from(data.items || []).find(item =>
          item.kind === 'file' && item.type.startsWith('image/')
        );

        if (imageItem) {
          event.preventDefault();
          const file = imageItem.getAsFile();
          if (file) {
            pickColorFromBlob(file, type, refs);
          } else {
            setStatus(refs, t('clipboardReadError'), 'error');
          }
          return;
        }

        const normalized = normalizeHex(data.getData('text'));
        if (normalized) {
          event.preventDefault();
          setColor(type, normalized, refs, true);
        }
      });

      hexInput.addEventListener('blur', () => {
        const normalized = normalizeHex(hexInput.value) || state[type];
        hexInput.value = normalized;
        state[type] = normalized;
        refresh(refs);
      });
    }

    function setColor(type, value, refs, syncText) {
      const normalized = normalizeHex(value);
      if (!normalized) return;
      state[type] = normalized;
      if (type === 'accent') {
        refs.accentInput.value = normalized;
        if (syncText) refs.accentHex.value = normalized;
      } else {
        refs.canvasInput.value = normalized;
        if (syncText) refs.canvasHex.value = normalized;
      }
      refresh(refs);
    }

    async function pickColorFromBlob(blob, type, refs) {
      if (state.clipboardBusy) return;

      state.clipboardBusy = true;
      setStatus(refs, t('clipboardBusy'), 'busy');

      try {
        const color = await dominantColorFromBlob(blob);
        setColor(type, color, refs, true);
        setStatus(refs, t('clipboardPicked', { color: color }), 'ok');
      } catch (error) {
        setStatus(refs, error.message || t('clipboardReadError'), 'error');
      } finally {
        state.clipboardBusy = false;
      }
    }

    function setStep(refs, nextStep) {
      state.step = clamp(nextStep, 0, LAST_STEP);

      refs.panels.forEach((panel, index) => {
        panel.hidden = index !== state.step;
      });

      refs.stepCount.textContent =
        String(state.step + 1).padStart(2, '0') + ' / ' + String(LAST_STEP + 1).padStart(2, '0');
      refs.stepName.textContent = t('step' + (state.step + 1));

      const palette = buildPalette();
      refs.backBtn.disabled = state.step === 0 || state.busy;
      refs.nextBtn.textContent = state.step === LAST_STEP ? t('generate') : t('next');
      refs.nextBtn.disabled = state.busy || !isDarkCanvas(palette);
    }

    function refresh(refs) {
      const palette = buildPalette();
      applyPalette(refs, palette);

      refs.accentValue.textContent = palette.accentDefault;
      refs.canvasValue.textContent = palette.bgCanvas;
      if (document.activeElement !== refs.accentHex) refs.accentHex.value = palette.accentDefault;
      if (document.activeElement !== refs.canvasHex) refs.canvasHex.value = palette.bgCanvas;

      refs.fontSelect.value = state.font;
      refs.typeBaseRange.value = String(state.typeBase);
      refs.typeBaseValue.textContent = t('typeBaseValue', { v: state.typeBase });
      refs.surfaceRange.value = String(state.surface);
      refs.surfaceValue.textContent = t('surfaceValue', { v: state.surface });
      refs.borderRange.value = String(state.borderStrength);
      refs.borderValue.textContent = t('borderValue', { v: Math.round(state.borderStrength * 100) });
      refs.spacingRange.value = String(state.spacingScale);
      refs.spacingValue.textContent = t('spacingValue', { v: Math.round(state.spacingScale * 100) });
      refs.leadingRange.value = String(state.lineHeight);
      refs.leadingValue.textContent = t('leadingValue', { v: formatNumber(state.lineHeight) });
      refs.radiusRange.value = String(state.radius);
      refs.radiusValue.textContent = t('radiusValue', { v: formatNumber(state.radius) });

      updateContrast(refs, palette);
      updateSurfaceChips(refs, palette);
      updatePresets(refs);
      updateSummary(refs, palette);

      refs.backBtn.disabled = state.step === 0 || state.busy;
      refs.nextBtn.disabled = state.busy || !isDarkCanvas(palette);
    }

    function applyPalette(refs, palette) {
      const host = refs.card || refs.root;
      const vars = paletteToCssVars(palette);
      Object.keys(vars).forEach(name => host.style.setProperty(name, vars[name]));
      host.style.colorScheme = 'dark';
    }

    function updateContrast(refs, palette) {
      const ratio = contrastRatio(palette.accentDefault, palette.bgCanvas);
      const good = ratio >= 4.5;
      refs.contrastValue.textContent = ratio.toFixed(2) + ':1';
      refs.contrastBadge.textContent = t(good ? 'contrastGood' : 'contrastLow');
      refs.contrastBadge.className = 'badge ' + (good ? 'badge-success' : 'badge-warning');
      refs.canvasWarning.hidden = isDarkCanvas(palette);
    }

    function updateSurfaceChips(refs, palette) {
      const values = {
        canvas: palette.bgCanvas,
        surface: palette.bgSurface,
        elevated: palette.bgElevated,
      };
      refs.surfaceChips.forEach(chip => {
        const key = chip.getAttribute('data-surface-chip');
        chip.style.backgroundColor = values[key];
        const code = chip.querySelector('code');
        if (code) code.textContent = values[key];
      });
    }

    function updatePresets(refs) {
      refs.presetGroups.forEach(group => {
        const type = group.getAttribute('data-presets');
        const current = type === 'accent' ? state.accent : state.canvas;
        group.querySelectorAll('[data-color]').forEach(button => {
          button.setAttribute('aria-pressed', String(button.getAttribute('data-color') === current));
        });
      });
    }

    function updateSummary(refs, palette) {
      refs.sumAccent.style.backgroundColor = palette.accentDefault;
      refs.sumCanvas.style.backgroundColor = palette.bgCanvas;
      refs.sumAccentValue.textContent = palette.accentDefault;
      refs.sumCanvasValue.textContent = palette.bgCanvas;
      refs.sumFont.textContent = palette.font.label;
      refs.sumTypeBase.textContent = t('typeBaseValue', { v: palette.typeBase });
      refs.sumSurface.textContent = t('surfaceValue', { v: state.surface });
      refs.sumBorder.textContent = t('borderValue', { v: Math.round(palette.borderStrength * 100) });
      refs.sumSpacing.textContent = t('spacingValue', { v: Math.round(palette.spacingScale * 100) });
      refs.sumLeading.textContent = t('leadingValue', { v: formatNumber(palette.leadingNormal) });
      refs.sumRadius.textContent = t('radiusValue', { v: formatNumber(palette.radiusDefault) });
      refs.sumFonts.textContent = t(state.includeFonts ? 'yes' : 'no');
    }

    function applyI18n(refs) {
      refs.root.querySelectorAll('[data-i18n]').forEach(element => {
        element.textContent = t(element.getAttribute('data-i18n'));
      });
      refs.root.querySelectorAll('[data-i18n-aria]').forEach(element => {
        element.setAttribute('aria-label', t(element.getAttribute('data-i18n-aria')));
      });
      refs.langBtn.textContent = t('langSwitch');
      refs.langBtn.setAttribute('aria-label', t('langAria'));
      refs.nextBtn.textContent = state.step === LAST_STEP ? t('generate') : t('next');
      updateCardMeta(refs);
    }

    function updateCardMeta(refs) {
      if (!refs.card) return;
      const title = refs.card.querySelector('.tool-card-title');
      const description = refs.card.querySelector('.tool-card-desc');
      const badge = refs.card.querySelector('.tool-card-header .badge');
      if (title) title.textContent = t('cardTitle');
      if (description) description.textContent = t('cardDesc');
      if (badge) badge.textContent = t('badge');
      refs.card.setAttribute('aria-label', t('cardTitle'));
    }
  }

  function t(key, vars) {
    const dictionary = I18N[state.lang] || I18N.vi;
    let value = dictionary[key] || I18N.vi[key] || key;
    if (vars) {
      Object.keys(vars).forEach(name => {
        value = value.replace(new RegExp('\\{' + name + '\\}', 'g'), String(vars[name]));
      });
    }
    return value;
  }

  let toastTimer = null;

  function setStatus(refs, text, kind) {
    const toast = refs.toast;
    if (!toast) return;

    if (toastTimer !== null) {
      window.clearTimeout(toastTimer);
      toastTimer = null;
    }

    if (!text) {
      toast.hidden = true;
      toast.textContent = '';
      toast.className = 'sg-toast';
      return;
    }

    toast.textContent = text;
    toast.className = 'sg-toast' + (kind ? ' is-' + kind : '');
    toast.hidden = false;

    toastTimer = window.setTimeout(() => {
      toast.hidden = true;
      toast.textContent = '';
      toast.className = 'sg-toast';
      toastTimer = null;
    }, 5000);
  }

  async function generateZip(refs) {
    if (state.busy) return;
    const palette = buildPalette();
    if (!isDarkCanvas(palette)) return;

    state.busy = true;
    refs.nextBtn.disabled = true;
    refs.backBtn.disabled = true;
    setStatus(refs, t('generating'), 'busy');

    try {
      const sources = await loadSources(state.includeFonts, (done, total) => {
        setStatus(refs, t('fetching', { done: done, total: total }), 'busy');
      });
      setStatus(refs, t('packing'), 'busy');
      const entries = buildExportEntries(sources, palette);
      const bytes = buildZip(entries);
      const filename = 'nova-design-' + palette.accentDefault.slice(1) + '-' + palette.bgCanvas.slice(1) + '.zip';
      downloadBytes(bytes, filename);
      setStatus(refs, t('done', { name: filename }), 'ok');
    } catch (error) {
      console.error('[StyleGenerator] export failed:', error);
      setStatus(refs, t('error', { message: error.message || String(error) }), 'error');
    } finally {
      state.busy = false;
      refs.backBtn.disabled = state.step === 0;
      refs.nextBtn.disabled = !isDarkCanvas(buildPalette());
    }
  }

  const mountTarget = document.querySelector('[data-style-generator]');
  if (mountTarget) {
    createTool(mountTarget);
  } else if (window.NovaTools) {
    window.NovaTools.register({
      id: 'style-generator',
      title: 'Tạo style',
      description: 'Tùy biến màu sắc, kiểu chữ và tải về một bản nova-design riêng dưới dạng ZIP.',
      badge: 'Mới',
      bare: true,
      mount: createTool,
    });
  } else {
    console.warn('[StyleGenerator] No [data-style-generator] mount point found.');
  }
}());
