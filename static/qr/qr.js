/* ==========================================================================
   QR tool — static/qr/qr.js
   Generate QR codes and decode them from uploaded or pasted images.
   ========================================================================== */

(function () {
  'use strict';

  const root = document.querySelector('[data-qr-tool]');
  if (!root) return;

  const $ = (selector, context = root) => context.querySelector(selector);
  const $$ = (selector, context = root) => Array.from(context.querySelectorAll(selector));

  const I18N = {
    en: {
      pageTitle: 'QR tool — Nova Tools',
      toolTitle: 'QR tool',
      qrControls: 'QR controls',
      qrUtility: 'QR utility',
      generateOrScan: 'Generate or scan',
      toolMode: 'Tool mode',
      generatorSettings: 'Generator settings',
      scannerSettings: 'Scanner settings',
      generate: 'Generate',
      scan: 'Scan',
      textOrUrl: 'Text or URL',
      colors: 'Colors',
      foreground: 'Foreground',
      background: 'Background',
      contrastValue: 'Contrast {ratio}:1',
      lowContrastWarning: 'Low contrast may not scan reliably.',
      invertedWarning: 'Light modules on a dark background may not scan in every app.',
      encoding: 'Encoding',
      errorCorrection: 'Error correction',
      ecL: 'L — 7% recovery',
      ecM: 'M — 15% recovery',
      ecQ: 'Q — 25% recovery',
      ecH: 'H — 30% recovery',
      quietZone: 'Quiet zone',
      quietZoneModules: '{n} modules',
      export: 'Export',
      pngSize: 'PNG size',
      image: 'Image',
      chooseImage: 'Choose image',
      dragPaste: 'Drag and drop, or paste with Ctrl+V / Cmd+V.',
      tips: 'Tips',
      tip1: 'Use a sharp screenshot or photo.',
      tip2: 'Crop close to the code if it is small in the frame.',
      tip3: 'High contrast and a clear quiet zone scan best.',
      privacy: 'Privacy',
      privacyText: 'Images are decoded in this browser and never uploaded.',
      localOnly: 'Local only',
      generator: 'Generator',
      scanner: 'Scanner',
      generatorTitle: 'Your QR code',
      generatorLede: 'The preview updates as you type.',
      scannerTitle: 'Read an image',
      scannerLede: 'Drop, choose, or paste an image. Decoding happens locally.',
      waiting: 'Waiting',
      ready: 'Ready',
      verified: 'Verified',
      unverified: 'Unverified',
      lowContrast: 'Low contrast',
      inverted: 'Inverted',
      tooLong: 'Too long',
      error: 'Error',
      decoding: 'Decoding',
      noCode: 'No code',
      readError: 'Read error',
      found: 'Found',
      emptyText: 'Enter text or a URL to generate a code.',
      tooLongEmpty: 'This text is too long for the selected error-correction level.',
      version: 'Version',
      modules: 'Modules',
      correction: 'Correction',
      versionValue: 'Version {version}',
      downloadPng: 'Download PNG',
      downloadSvg: 'Download SVG',
      copyImage: 'Copy image',
      pngDownloaded: 'PNG downloaded.',
      svgDownloaded: 'SVG downloaded.',
      imageCopied: 'QR image copied.',
      imageCopyError: 'Could not copy the image.',
      clipboardUnsupported: 'Image clipboard is not supported in this browser.',
      pngCreateError: 'Could not create the PNG file.',
      verifyFailed: 'The preview could not be read back. Increase contrast or use a larger quiet zone.',
      lowContrastMessage: 'The code is readable here, but low contrast may fail in other apps.',
      invertedMessage: 'Light modules on a dark background may not scan in every app.',
      tooLongMessage: 'Reduce the text or choose a lower error-correction level.',
      encoderMissing: 'The QR encoder did not load.',
      encoderMissingMessage: 'Reload the page to load the QR encoder.',
      decoderMissingMessage: 'The QR decoder did not load. Reload the page.',
      qrFor: 'QR code for {text}',
      scanFound: 'QR code found.',
      dropImage: 'Drop an image here',
      orChoose: 'or click to choose a file',
      pasteImage: 'You can also paste an image.',
      dropAnother: 'Drop, choose, or paste another image',
      decodingMessage: 'Decoding image…',
      noCodeMessage: 'No QR code found. Try a sharper image or crop closer.',
      readErrorMessage: 'Could not read this image. Try PNG, JPEG, or WebP.',
      chooseImageError: 'Choose an image file.',
      notImage: 'Not an image',
      decoded: 'Decoded',
      qrContent: 'QR content',
      copyText: 'Copy text',
      clear: 'Clear',
      openLink: 'Open link',
      textCopied: 'Text copied.',
      textCopyError: 'Could not copy the text.',
      scanMeta: 'Version {version} · {count} characters',
      emptyQr: '(empty QR code)',
      selectedImage: 'Selected image: {name}',
      pastedImage: 'Pasted image',
      fileAlt: 'Selected image: {name}',
      characters: '{count} characters',
      bytesChars: '{bytes} bytes · {chars} chars',
      scanAria: 'Scan a QR image',
      generatedAria: 'Generated QR code',
      dropAria: 'Choose or drop a QR image'
    },
    vi: {
      pageTitle: 'Công cụ QR — Nova Tools',
      toolTitle: 'Công cụ QR',
      qrControls: 'Điều khiển QR',
      qrUtility: 'Tiện ích QR',
      generateOrScan: 'Tạo hoặc quét',
      toolMode: 'Chế độ công cụ',
      generatorSettings: 'Cài đặt tạo mã',
      scannerSettings: 'Cài đặt quét',
      generate: 'Tạo',
      scan: 'Quét',
      textOrUrl: 'Văn bản hoặc URL',
      colors: 'Màu sắc',
      foreground: 'Màu tiền cảnh',
      background: 'Màu nền',
      contrastValue: 'Tương phản {ratio}:1',
      lowContrastWarning: 'Tương phản thấp có thể khiến mã khó quét.',
      invertedWarning: 'Mô-đun sáng trên nền tối có thể không quét được trong một số ứng dụng.',
      encoding: 'Mã hóa',
      errorCorrection: 'Sửa lỗi',
      ecL: 'L — phục hồi 7%',
      ecM: 'M — phục hồi 15%',
      ecQ: 'Q — phục hồi 25%',
      ecH: 'H — phục hồi 30%',
      quietZone: 'Vùng trống',
      quietZoneModules: '{n} mô-đun',
      export: 'Xuất',
      pngSize: 'Kích thước PNG',
      image: 'Ảnh',
      chooseImage: 'Chọn ảnh',
      dragPaste: 'Kéo thả, hoặc dán bằng Ctrl+V / Cmd+V.',
      tips: 'Mẹo',
      tip1: 'Dùng ảnh chụp màn hình hoặc ảnh chụp rõ nét.',
      tip2: 'Cắt sát mã nếu mã nhỏ trong khung.',
      tip3: 'Độ tương phản cao và vùng trống rõ giúp quét tốt hơn.',
      privacy: 'Quyền riêng tư',
      privacyText: 'Ảnh được giải mã trong trình duyệt này và không bao giờ được tải lên.',
      localOnly: 'Chỉ cục bộ',
      generator: 'Trình tạo',
      scanner: 'Máy quét',
      generatorTitle: 'Mã QR của bạn',
      generatorLede: 'Bản xem trước cập nhật khi bạn nhập.',
      scannerTitle: 'Đọc ảnh',
      scannerLede: 'Kéo thả, chọn hoặc dán ảnh. Việc giải mã diễn ra cục bộ.',
      waiting: 'Đang chờ',
      ready: 'Sẵn sàng',
      verified: 'Đã xác minh',
      unverified: 'Chưa xác minh',
      lowContrast: 'Tương phản thấp',
      inverted: 'Đảo màu',
      tooLong: 'Quá dài',
      error: 'Lỗi',
      decoding: 'Đang giải mã',
      noCode: 'Không thấy mã',
      readError: 'Lỗi đọc',
      found: 'Đã tìm thấy',
      emptyText: 'Nhập văn bản hoặc URL để tạo mã.',
      tooLongEmpty: 'Văn bản quá dài cho mức sửa lỗi đã chọn.',
      version: 'Phiên bản',
      modules: 'Mô-đun',
      correction: 'Sửa lỗi',
      versionValue: 'Phiên bản {version}',
      downloadPng: 'Tải PNG',
      downloadSvg: 'Tải SVG',
      copyImage: 'Sao chép ảnh',
      pngDownloaded: 'Đã tải PNG.',
      svgDownloaded: 'Đã tải SVG.',
      imageCopied: 'Đã sao chép ảnh QR.',
      imageCopyError: 'Không thể sao chép ảnh.',
      clipboardUnsupported: 'Trình duyệt này không hỗ trợ sao chép ảnh.',
      pngCreateError: 'Không thể tạo tệp PNG.',
      verifyFailed: 'Không thể đọc lại bản xem trước. Tăng tương phản hoặc dùng vùng trống lớn hơn.',
      lowContrastMessage: 'Mã đọc được ở đây, nhưng tương phản thấp có thể lỗi trong ứng dụng khác.',
      invertedMessage: 'Mô-đun sáng trên nền tối có thể không quét được trong một số ứng dụng.',
      tooLongMessage: 'Giảm văn bản hoặc chọn mức sửa lỗi thấp hơn.',
      encoderMissing: 'Bộ mã hóa QR chưa tải.',
      encoderMissingMessage: 'Tải lại trang để tải bộ mã hóa QR.',
      decoderMissingMessage: 'Bộ giải mã QR chưa tải. Tải lại trang.',
      qrFor: 'Mã QR cho {text}',
      scanFound: 'Đã tìm thấy mã QR.',
      dropImage: 'Thả ảnh vào đây',
      orChoose: 'hoặc nhấp để chọn tệp',
      pasteImage: 'Bạn cũng có thể dán ảnh.',
      dropAnother: 'Thả, chọn hoặc dán ảnh khác',
      decodingMessage: 'Đang giải mã ảnh…',
      noCodeMessage: 'Không tìm thấy mã QR. Thử ảnh rõ hơn hoặc cắt sát hơn.',
      readErrorMessage: 'Không thể đọc ảnh này. Thử PNG, JPEG hoặc WebP.',
      chooseImageError: 'Chọn một tệp ảnh.',
      notImage: 'Không phải ảnh',
      decoded: 'Đã giải mã',
      qrContent: 'Nội dung QR',
      copyText: 'Sao chép văn bản',
      clear: 'Xóa',
      openLink: 'Mở liên kết',
      textCopied: 'Đã sao chép văn bản.',
      textCopyError: 'Không thể sao chép văn bản.',
      scanMeta: 'Phiên bản {version} · {count} ký tự',
      emptyQr: '(mã QR trống)',
      selectedImage: 'Ảnh đã chọn: {name}',
      pastedImage: 'Ảnh đã dán',
      fileAlt: 'Ảnh đã chọn: {name}',
      characters: '{count} ký tự',
      bytesChars: '{bytes} byte · {chars} ký tự',
      scanAria: 'Quét ảnh QR',
      generatedAria: 'Mã QR đã tạo',
      dropAria: 'Chọn hoặc thả ảnh QR'
    }
  };

  const i18n = window.NovaI18n;
  if (i18n) i18n.init({ dictionaries: I18N });

  function t(key, variables) {
    if (i18n) return i18n.t(key, variables);
    let value = I18N.en[key] || key;
    if (variables) {
      Object.keys(variables).forEach((name) => {
        value = value.replace(new RegExp('\\{' + name + '\\}', 'g'), () => String(variables[name]));
      });
    }
    return value;
  }

  const refs = {
    tabs: $$('[data-qr-mode]'),
    panels: $$('[data-qr-panel]'),
    views: $$('[data-qr-view]'),
    modeLabel: $('[data-qr-mode-label]'),
    stageKicker: $('[data-qr-stage-kicker]'),
    stageTitle: $('[data-qr-stage-title]'),
    stageLede: $('[data-qr-stage-lede]'),
    badge: $('[data-qr-badge]'),

    data: $('[data-qr-data]'),
    count: $('[data-qr-count]'),
    version: $('[data-qr-version]'),
    fg: $('[data-qr-fg]'),
    fgValue: $('[data-qr-fg-value]'),
    bg: $('[data-qr-bg]'),
    bgValue: $('[data-qr-bg-value]'),
    contrast: $('[data-qr-contrast]'),
    contrastWarning: $('[data-qr-contrast-warning]'),
    ec: $('[data-qr-ec]'),
    margin: $('[data-qr-margin]'),
    marginValue: $('[data-qr-margin-value]'),
    pngSize: $('[data-qr-size]'),

    canvas: $('[data-qr-canvas]'),
    empty: $('[data-qr-empty]'),
    emptyText: $('[data-qr-empty] p'),
    metaVersion: $('[data-qr-meta-version]'),
    metaModules: $('[data-qr-meta-modules]'),
    metaEc: $('[data-qr-meta-ec]'),
    message: $('[data-qr-message]'),
    downloadPng: $('[data-qr-download-png]'),
    downloadSvg: $('[data-qr-download-svg]'),
    copyImage: $('[data-qr-copy-image]'),

    choose: $('[data-qr-choose]'),
    file: $('[data-qr-file]'),
    drop: $('[data-qr-drop]'),
    scanMessage: $('[data-qr-scan-message]'),
    scanLayout: $('[data-qr-scan-layout]'),
    source: $('[data-qr-source]'),
    sourceName: $('[data-qr-source-name]'),
    result: $('[data-qr-result]'),
    resultText: $('[data-qr-result-text]'),
    scanMeta: $('[data-qr-scan-meta]'),
    copyText: $('[data-qr-copy-text]'),
    open: $('[data-qr-open]'),
    clear: $('[data-qr-clear]')
  };

  const state = {
    mode: 'generate',
    qr: null,
    moduleCount: 0,
    totalModules: 0,
    text: '',
    fg: '#000000',
    bg: '#ffffff',
    ec: 'M',
    margin: 4,
    pngSize: 1024,
    renderTimer: 0,
    scanUrl: '',
    scanToken: 0,
    decoded: '',
    scanResult: null,
    emptyKey: 'emptyText',
    generateMessage: { key: '', kind: '' },
    scanMessage: { key: '', kind: '' },
    badges: {
      generate: { key: 'waiting', kind: '' },
      scan: { key: 'ready', kind: '' }
    }
  };

  const modeCopy = {
    generate: {
      label: 'generator',
      kicker: 'generator',
      title: 'generatorTitle',
      lede: 'generatorLede'
    },
    scan: {
      label: 'scanner',
      kicker: 'scanner',
      title: 'scannerTitle',
      lede: 'scannerLede'
    }
  };

  function setBadge(mode, key, kind) {
    state.badges[mode] = { key: key, kind: kind || '' };
    if (state.mode === mode) applyBadge();
  }

  function applyBadge() {
    const badge = state.badges[state.mode];
    refs.badge.textContent = t(badge.key);
    refs.badge.className = 'badge' + (badge.kind ? ' badge-' + badge.kind : '');
  }

  function setMode(mode) {
    if (!modeCopy[mode]) return;
    state.mode = mode;

    refs.tabs.forEach((tab) => {
      const active = tab.dataset.qrMode === mode;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-pressed', String(active));
    });

    refs.panels.forEach((panel) => {
      panel.hidden = panel.dataset.qrPanel !== mode;
    });

    refs.views.forEach((view) => {
      view.hidden = view.dataset.qrView !== mode;
    });

    const copy = modeCopy[mode];
    refs.modeLabel.textContent = t(copy.label);
    refs.stageKicker.textContent = t(copy.kicker);
    refs.stageTitle.textContent = t(copy.title);
    refs.stageLede.textContent = t(copy.lede);
    applyBadge();
  }

  function setGenerateMessage(key, kind) {
    state.generateMessage = { key: key || '', kind: kind || '' };
    refs.message.textContent = key ? t(key) : '';
    refs.message.className = 'qr-message' + (kind ? ' is-' + kind : '');
  }

  function setScanMessage(key, kind) {
    state.scanMessage = { key: key || '', kind: kind || '' };
    refs.scanMessage.textContent = key ? t(key) : '';
    refs.scanMessage.className = 'qr-scan-message' + (kind ? ' is-' + kind : '');
  }

  function setExportEnabled(enabled) {
    refs.downloadPng.disabled = !enabled;
    refs.downloadSvg.disabled = !enabled;
    refs.copyImage.disabled = !enabled;
  }

  function hexChannels(hex) {
    const value = parseInt(hex.slice(1), 16);
    return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
  }

  function linearChannel(value) {
    const channel = value / 255;
    return channel <= 0.03928
      ? channel / 12.92
      : Math.pow((channel + 0.055) / 1.055, 2.4);
  }

  function luminance(hex) {
    const [r, g, b] = hexChannels(hex);
    return 0.2126 * linearChannel(r) + 0.7152 * linearChannel(g) + 0.0722 * linearChannel(b);
  }

  function contrastRatio(a, b) {
    const first = luminance(a);
    const second = luminance(b);
    const lighter = Math.max(first, second);
    const darker = Math.min(first, second);
    return (lighter + 0.05) / (darker + 0.05);
  }

  function updateContrast() {
    const ratio = contrastRatio(state.fg, state.bg);
    const inverted = luminance(state.fg) > luminance(state.bg);
    refs.contrast.textContent = t('contrastValue', { ratio: ratio.toFixed(1) });

    const warnings = [];
    if (ratio < 3) {
      warnings.push(t('lowContrastWarning'));
    }
    if (inverted) {
      warnings.push(t('invertedWarning'));
    }

    refs.contrastWarning.hidden = warnings.length === 0;
    refs.contrastWarning.textContent = warnings.join(' ');

    return { ratio, inverted };
  }

  function updateCounts() {
    const bytes = new TextEncoder().encode(state.text).length;
    const chars = Array.from(state.text).length;
    refs.count.textContent = t('bytesChars', { bytes: bytes, chars: chars });
  }

  function clearGenerated(key) {
    state.qr = null;
    state.moduleCount = 0;
    state.totalModules = 0;
    state.emptyKey = key || 'emptyText';
    refs.canvas.hidden = true;
    refs.empty.hidden = false;
    refs.emptyText.textContent = t(state.emptyKey);
    refs.metaVersion.textContent = '—';
    refs.metaModules.textContent = '—';
    refs.metaEc.textContent = state.ec;
    refs.version.textContent = '—';
    setExportEnabled(false);
  }

  function drawPreview(qr, totalModules) {
    const target = 720;
    const scale = Math.max(1, Math.floor(target / totalModules));
    const size = totalModules * scale;
    const canvas = refs.canvas;
    const context = canvas.getContext('2d');

    canvas.width = size;
    canvas.height = size;
    canvas.hidden = false;
    context.imageSmoothingEnabled = false;
    context.fillStyle = state.bg;
    context.fillRect(0, 0, size, size);
    context.fillStyle = state.fg;

    for (let row = 0; row < state.moduleCount; row += 1) {
      for (let col = 0; col < state.moduleCount; col += 1) {
        if (!qr.isDark(row, col)) continue;
        context.fillRect(
          (state.margin + col) * scale,
          (state.margin + row) * scale,
          scale,
          scale
        );
      }
    }
  }

  function drawExportCanvas(size) {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    const cell = size / state.totalModules;

    canvas.width = size;
    canvas.height = size;
    context.imageSmoothingEnabled = false;
    context.fillStyle = state.bg;
    context.fillRect(0, 0, size, size);
    context.fillStyle = state.fg;

    for (let row = 0; row < state.moduleCount; row += 1) {
      for (let col = 0; col < state.moduleCount; col += 1) {
        if (!state.qr.isDark(row, col)) continue;
        const x0 = Math.floor((state.margin + col) * cell);
        const x1 = Math.floor((state.margin + col + 1) * cell);
        const y0 = Math.floor((state.margin + row) * cell);
        const y1 = Math.floor((state.margin + row + 1) * cell);
        context.fillRect(x0, y0, Math.max(1, x1 - x0), Math.max(1, y1 - y0));
      }
    }

    return canvas;
  }

  function buildSvg() {
    const cells = [];
    for (let row = 0; row < state.moduleCount; row += 1) {
      for (let col = 0; col < state.moduleCount; col += 1) {
        if (!state.qr.isDark(row, col)) continue;
        cells.push('M' + (state.margin + col) + ' ' + (state.margin + row) + 'h1v1h-1z');
      }
    }

    const total = state.totalModules;
    return (
      '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + total + ' ' + total + '"' +
      ' width="1024" height="1024" shape-rendering="crispEdges" role="img" aria-label="QR code">' +
      '<rect width="100%" height="100%" fill="' + state.bg + '"/>' +
      '<path d="' + cells.join('') + '" fill="' + state.fg + '"/>' +
      '</svg>'
    );
  }

  function verifyGenerated() {
    if (typeof window.jsQR !== 'function') return false;
    try {
      const context = refs.canvas.getContext('2d');
      const image = context.getImageData(0, 0, refs.canvas.width, refs.canvas.height);
      const result = window.jsQR(image.data, image.width, image.height, {
        inversionAttempts: 'attemptBoth'
      });
      return Boolean(result && result.data === state.text);
    } catch (error) {
      return false;
    }
  }

  function renderGenerate() {
    state.text = refs.data.value;
    updateCounts();
    const contrast = updateContrast();

    if (!state.text) {
      clearGenerated('emptyText');
      setBadge('generate', 'waiting', '');
      setGenerateMessage('', '');
      return;
    }

    if (typeof window.qrcode !== 'function') {
      clearGenerated('encoderMissing');
      setBadge('generate', 'error', 'danger');
      setGenerateMessage('encoderMissingMessage', 'error');
      return;
    }

    try {
      const qr = window.qrcode(0, state.ec);
      qr.addData(state.text);
      qr.make();

      state.qr = qr;
      state.moduleCount = qr.getModuleCount();
      state.totalModules = state.moduleCount + state.margin * 2;

      const version = Math.round((state.moduleCount - 17) / 4);
      refs.version.textContent = t('versionValue', { version: version });
      refs.metaVersion.textContent = String(version);
      refs.metaModules.textContent = state.moduleCount + ' × ' + state.moduleCount;
      refs.metaEc.textContent = state.ec;

      drawPreview(qr, state.totalModules);
      refs.empty.hidden = true;
      refs.canvas.setAttribute('aria-label', t('qrFor', { text: state.text.slice(0, 80) }));
      setExportEnabled(true);

      const verified = verifyGenerated();
      if (!verified) {
        setBadge('generate', 'unverified', 'warning');
        setGenerateMessage('verifyFailed', 'error');
      } else if (contrast.ratio < 3) {
        setBadge('generate', 'lowContrast', 'warning');
        setGenerateMessage('lowContrastMessage', '');
      } else if (contrast.inverted) {
        setBadge('generate', 'inverted', 'warning');
        setGenerateMessage('invertedMessage', '');
      } else {
        setBadge('generate', 'verified', 'success');
        setGenerateMessage('', '');
      }
    } catch (error) {
      clearGenerated('tooLongEmpty');
      setBadge('generate', 'tooLong', 'danger');
      setGenerateMessage('tooLongMessage', 'error');
    }
  }

  function scheduleRender() {
    window.clearTimeout(state.renderTimer);
    state.renderTimer = window.setTimeout(renderGenerate, 100);
  }

  function makePngBlob(size) {
    return new Promise((resolve, reject) => {
      const canvas = drawExportCanvas(size);
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error('PNG encoding failed.'));
      }, 'image/png');
    });
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function downloadPng() {
    if (!state.qr) return;
    try {
      const blob = await makePngBlob(state.pngSize);
      downloadBlob(blob, 'nova-qr.png');
      setGenerateMessage('pngDownloaded', 'ok');
    } catch (error) {
      setGenerateMessage('pngCreateError', 'error');
    }
  }

  function downloadSvg() {
    if (!state.qr) return;
    const blob = new Blob([buildSvg()], { type: 'image/svg+xml' });
    downloadBlob(blob, 'nova-qr.svg');
    setGenerateMessage('svgDownloaded', 'ok');
  }

  async function copyImage() {
    if (!state.qr) return;
    if (!navigator.clipboard || !window.ClipboardItem) {
      setGenerateMessage('clipboardUnsupported', 'error');
      return;
    }

    try {
      const blob = await makePngBlob(state.pngSize);
      await navigator.clipboard.write([
        new ClipboardItem({ 'image/png': blob })
      ]);
      setGenerateMessage('imageCopied', 'ok');
    } catch (error) {
      setGenerateMessage('imageCopyError', 'error');
    }
  }

  function loadImageSource(file) {
    if ('createImageBitmap' in window) {
      return window.createImageBitmap(file).then((bitmap) => ({
        source: bitmap,
        width: bitmap.width,
        height: bitmap.height,
        close: () => {
          if (typeof bitmap.close === 'function') bitmap.close();
        }
      })).catch(() => loadImageElement(file));
    }
    return loadImageElement(file);
  }

  function loadImageElement(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const image = new Image();
      image.onload = () => {
        resolve({
          source: image,
          width: image.naturalWidth,
          height: image.naturalHeight,
          close: () => URL.revokeObjectURL(url)
        });
      };
      image.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('Image could not be loaded.'));
      };
      image.src = url;
    });
  }

  async function decodeFile(file) {
    const source = await loadImageSource(file);
    const longest = Math.max(source.width, source.height);

    try {
      const tried = new Set();
      const caps = [1200, 2200, 3200];

      for (const cap of caps) {
        const size = Math.min(longest, cap);
        if (tried.has(size)) continue;
        tried.add(size);

        const scale = size / longest;
        const width = Math.max(1, Math.round(source.width * scale));
        const height = Math.max(1, Math.round(source.height * scale));
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        canvas.width = width;
        canvas.height = height;

        context.fillStyle = '#ffffff';
        context.fillRect(0, 0, width, height);
        context.drawImage(source.source, 0, 0, width, height);

        const image = context.getImageData(0, 0, width, height);
        const result = window.jsQR(image.data, width, height, {
          inversionAttempts: 'attemptBoth'
        });

        if (result) return result;
      }

      return null;
    } finally {
      source.close();
    }
  }

  function safeLink(text) {
    try {
      const url = new URL(text);
      if (['http:', 'https:', 'mailto:', 'tel:'].includes(url.protocol)) {
        return url.href;
      }
    } catch (error) {
      // Not a URL.
    }
    return '';
  }

  function resetScanResult() {
    state.decoded = '';
    state.scanResult = null;
    refs.result.hidden = true;
    refs.resultText.textContent = '';
    refs.scanMeta.textContent = '';
    refs.copyText.disabled = true;
    refs.open.hidden = true;
    refs.open.href = '#';
  }

  function updateScanMeta() {
    if (!state.scanResult) {
      refs.scanMeta.textContent = '';
      return;
    }
    const text = state.scanResult.data || '';
    refs.scanMeta.textContent = t('scanMeta', {
      version: state.scanResult.version || '—',
      count: Array.from(text).length
    });
  }

  function clearScan() {
    state.scanToken += 1;
    resetScanResult();
    refs.scanLayout.hidden = true;
    refs.drop.classList.remove('is-loaded');
    refs.source.removeAttribute('src');
    refs.sourceName.textContent = '';
    if (state.scanUrl) {
      URL.revokeObjectURL(state.scanUrl);
      state.scanUrl = '';
    }
    setScanMessage('', '');
    setBadge('scan', 'ready', '');
  }

  function showScanResult(result) {
    const text = result.data || '';
    state.decoded = text;
    state.scanResult = result;
    refs.result.hidden = false;
    refs.resultText.textContent = text || t('emptyQr');
    refs.copyText.disabled = !text;

    const link = safeLink(text);
    if (link) {
      refs.open.href = link;
      refs.open.hidden = false;
    } else {
      refs.open.hidden = true;
      refs.open.href = '#';
    }

    updateScanMeta();
    setScanMessage('scanFound', 'ok');
    setBadge('scan', 'found', 'success');

    if (window.matchMedia('(max-width: 55.99rem)').matches) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      refs.result.scrollIntoView({
        behavior: reduced ? 'auto' : 'smooth',
        block: 'center'
      });
    }
  }

  async function handleFile(file) {
    if (!file) return;
    if (file.type && !file.type.startsWith('image/')) {
      setScanMessage('chooseImageError', 'error');
      setBadge('scan', 'notImage', 'danger');
      return;
    }

    if (typeof window.jsQR !== 'function') {
      setScanMessage('decoderMissingMessage', 'error');
      setBadge('scan', 'readError', 'danger');
      return;
    }

    const token = state.scanToken + 1;
    state.scanToken = token;
    resetScanResult();
    if (state.scanUrl) URL.revokeObjectURL(state.scanUrl);
    state.scanUrl = URL.createObjectURL(file);

    refs.source.src = state.scanUrl;
    const name = file.name || t('pastedImage');
    refs.source.alt = t('fileAlt', { name: name });
    refs.sourceName.textContent = name;
    refs.scanLayout.hidden = false;
    refs.drop.classList.add('is-loaded');
    setScanMessage('decodingMessage', '');
    setBadge('scan', 'decoding', '');

    await new Promise((resolve) => window.setTimeout(resolve, 20));
    if (token !== state.scanToken) return;

    try {
      const result = await decodeFile(file);
      if (token !== state.scanToken) return;
      if (!result) {
        setScanMessage('noCodeMessage', 'error');
        setBadge('scan', 'noCode', 'warning');
        return;
      }
      showScanResult(result);
    } catch (error) {
      if (token !== state.scanToken) return;
      setScanMessage('readErrorMessage', 'error');
      setBadge('scan', 'readError', 'danger');
    }
  }

  async function copyText(text) {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setScanMessage('textCopied', 'ok');
    } catch (error) {
      const field = document.createElement('textarea');
      field.value = text;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();

      try {
        if (document.execCommand('copy')) setScanMessage('textCopied', 'ok');
        else setScanMessage('textCopyError', 'error');
      } catch (fallbackError) {
        setScanMessage('textCopyError', 'error');
      }

      field.remove();
    }
  }

  function openFilePicker() {
    refs.file.click();
  }

  function isEditableTarget(target) {
    return Boolean(target && target.closest &&
      target.closest('input, textarea, select, [contenteditable="true"]'));
  }

  /* Events */

  refs.tabs.forEach((tab) => {
    tab.addEventListener('click', () => setMode(tab.dataset.qrMode));
  });

  refs.data.addEventListener('input', scheduleRender);

  refs.fg.addEventListener('input', () => {
    state.fg = refs.fg.value;
    refs.fgValue.textContent = state.fg;
    scheduleRender();
  });

  refs.bg.addEventListener('input', () => {
    state.bg = refs.bg.value;
    refs.bgValue.textContent = state.bg;
    scheduleRender();
  });

  refs.ec.addEventListener('change', () => {
    state.ec = refs.ec.value;
    scheduleRender();
  });

  refs.margin.addEventListener('input', () => {
    state.margin = Number(refs.margin.value);
    refs.marginValue.textContent = t('quietZoneModules', { n: state.margin });
    scheduleRender();
  });

  refs.pngSize.addEventListener('change', () => {
    state.pngSize = Number(refs.pngSize.value);
  });

  refs.downloadPng.addEventListener('click', downloadPng);
  refs.downloadSvg.addEventListener('click', downloadSvg);
  refs.copyImage.addEventListener('click', copyImage);

  refs.choose.addEventListener('click', openFilePicker);

  refs.file.addEventListener('change', () => {
    const file = refs.file.files && refs.file.files[0];
    refs.file.value = '';
    if (file) handleFile(file);
  });

  refs.drop.addEventListener('click', openFilePicker);

  refs.drop.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openFilePicker();
    }
  });

  ['dragenter', 'dragover'].forEach((type) => {
    refs.drop.addEventListener(type, (event) => {
      event.preventDefault();
      refs.drop.classList.add('is-dragging');
    });
  });

  ['dragleave', 'drop'].forEach((type) => {
    refs.drop.addEventListener(type, (event) => {
      event.preventDefault();
      refs.drop.classList.remove('is-dragging');
    });
  });

  refs.drop.addEventListener('drop', (event) => {
    const file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
    if (file) handleFile(file);
  });

  document.addEventListener('paste', (event) => {
    if (state.mode !== 'scan' || isEditableTarget(event.target)) return;
    const items = event.clipboardData && event.clipboardData.items;
    if (!items) return;

    for (const item of items) {
      if (item.type && item.type.startsWith('image/')) {
        const file = item.getAsFile();
        if (file) {
          event.preventDefault();
          handleFile(file);
          return;
        }
      }
    }
  });

  refs.copyText.addEventListener('click', () => copyText(state.decoded));
  refs.clear.addEventListener('click', clearScan);

  window.addEventListener('pagehide', () => {
    if (state.scanUrl) URL.revokeObjectURL(state.scanUrl);
  });

  /* Initial state */

  state.fg = refs.fg.value;
  state.bg = refs.bg.value;
  state.ec = refs.ec.value;
  state.margin = Number(refs.margin.value);
  state.pngSize = Number(refs.pngSize.value);

  refs.fgValue.textContent = state.fg;
  refs.bgValue.textContent = state.bg;
  refs.marginValue.textContent = t('quietZoneModules', { n: state.margin });

  setMode('generate');
  renderGenerate();

  if (i18n) {
    i18n.onChange(() => {
      setMode(state.mode);
      renderGenerate();
      updateScanMeta();
      setGenerateMessage(state.generateMessage.key, state.generateMessage.kind);
      setScanMessage(state.scanMessage.key, state.scanMessage.kind);
      refs.marginValue.textContent = t('quietZoneModules', { n: state.margin });
      if (state.scanResult) {
        refs.resultText.textContent = state.scanResult.data || t('emptyQr');
      }
    });
  }
})();
