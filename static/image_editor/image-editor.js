/* ==========================================================================
   Image editor — static/image_editor/image-editor.js
   Local image import, crop, brush, eraser, shapes, transform, and PNG export.
   ========================================================================== */

(function () {
  'use strict';

  const root = document.querySelector('[data-image-editor]');
  if (!root) return;

  const $ = (selector, context = root) => context.querySelector(selector);
  const $$ = (selector, context = root) => Array.from(context.querySelectorAll(selector));

  const I18N = {
    en: {
      pageTitle: 'Image editor — Nova Tools',
      toolTitle: 'Image editor',
      controlsAria: 'Image editor controls',
      imageUtility: 'Image utility',
      editImage: 'Edit an image',
      image: 'Image',
      chooseImage: 'Choose image',
      importHelp: 'Choose a file, drop one here, or paste with Ctrl+V / Cmd+V.',
      tools: 'Tools',
      toolsAria: 'Editing tools',
      crop: 'Crop',
      brush: 'Brush',
      erase: 'Erase',
      shape: 'Shape',
      shapeType: 'Shape type',
      shapeRect: 'Rectangle',
      shapeEllipse: 'Ellipse',
      shapeLine: 'Line',
      shapeArrow: 'Arrow',
      shapeSize: 'Stroke width',
      shapeSizeValue: '{n} px',
      fillShape: 'Fill shape',
      toolOptions: 'Tool options',
      brushSize: 'Brush size',
      brushSizeValue: '{n} px',
      eraserSize: 'Eraser size',
      eraserSizeValue: '{n} px',
      color: 'Color',
      colorPresets: 'Color presets',
      transform: 'Transform',
      transformHelp: 'Rotate or flip the image. Drawings move with it.',
      rotateLeft: 'Rotate left',
      rotateRight: 'Rotate right',
      flipHorizontal: 'Flip horizontal',
      flipVertical: 'Flip vertical',
      cropHelp: 'Drag the box to choose an area, or drag a handle to resize it.',
      applyCrop: 'Apply crop',
      resetCrop: 'Reset crop',
      history: 'History',
      undo: 'Undo',
      redo: 'Redo',
      clearDrawings: 'Clear drawings',
      resetAll: 'Reset all',
      confirmClearTitle: 'Clear drawings?',
      confirmClearText: 'This removes every brush and eraser stroke. The image itself stays unchanged.',
      confirmResetTitle: 'Reset all changes?',
      confirmResetText: 'This restores the original image and removes all drawings, crops, and history.',
      cancel: 'Cancel',
      downloadPng: 'Download PNG',
      copyImage: 'Copy image',
      localOnly: 'Local only',
      noImage: 'No image',
      emptyBadge: 'Empty',
      editingBadge: 'Editing',
      loadingBadge: 'Loading',
      errorBadge: 'Error',
      hintEmpty: 'Choose an image to start editing.',
      hintCrop: 'Drag the crop box. Use the handles to resize.',
      hintBrush: 'Draw on the image with the brush.',
      hintErase: 'Drag over drawings to erase them.',
      hintShape: 'Drag on the image to draw a shape. Fill applies to rectangles and ellipses.',
      hintTransform: 'Rotate or flip the image.',
      zoomLabel: 'Zoom',
      exportAria: 'Export image',
      emptyTitle: 'Drop an image here',
      emptyText: 'Choose a file, drop one here, or paste with Ctrl+V / Cmd+V.',
      canvasAria: 'Image canvas',
      cropSelection: 'Crop selection',
      loadingImage: 'Loading image…',
      imageLoaded: 'Loaded {name}.',
      notImage: 'Choose an image file.',
      imageLoadError: 'Could not load this image.',
      downloadDone: 'PNG downloaded.',
      downloadError: 'Could not create the PNG file.',
      imageCopied: 'Image copied.',
      imageCopyError: 'Could not copy the image.',
      clipboardUnsupported: 'Image clipboard is not supported in this browser.',
      cropApplied: 'Crop applied.',
      cropReset: 'Crop reset.',
      drawingsCleared: 'Drawings cleared.',
      resetDone: 'Image reset.',
      pastedImage: 'Pasted image'
    },
    vi: {
      pageTitle: 'Trình chỉnh sửa ảnh — Nova Tools',
      toolTitle: 'Trình chỉnh sửa ảnh',
      controlsAria: 'Điều khiển trình chỉnh sửa ảnh',
      imageUtility: 'Tiện ích ảnh',
      editImage: 'Chỉnh sửa ảnh',
      image: 'Ảnh',
      chooseImage: 'Chọn ảnh',
      importHelp: 'Chọn tệp, kéo thả vào đây hoặc dán bằng Ctrl+V / Cmd+V.',
      tools: 'Công cụ',
      toolsAria: 'Công cụ chỉnh sửa',
      crop: 'Cắt',
      brush: 'Cọ',
      erase: 'Tẩy',
      shape: 'Hình',
      shapeType: 'Loại hình',
      shapeRect: 'Chữ nhật',
      shapeEllipse: 'Elip',
      shapeLine: 'Đường thẳng',
      shapeArrow: 'Mũi tên',
      shapeSize: 'Độ dày nét',
      shapeSizeValue: '{n} px',
      fillShape: 'Tô màu hình',
      toolOptions: 'Tùy chọn công cụ',
      brushSize: 'Cỡ cọ',
      brushSizeValue: '{n} px',
      eraserSize: 'Cỡ tẩy',
      eraserSizeValue: '{n} px',
      color: 'Màu',
      colorPresets: 'Màu có sẵn',
      transform: 'Biến đổi',
      transformHelp: 'Xoay hoặc lật ảnh. Các nét vẽ di chuyển theo.',
      rotateLeft: 'Xoay trái',
      rotateRight: 'Xoay phải',
      flipHorizontal: 'Lật ngang',
      flipVertical: 'Lật dọc',
      cropHelp: 'Kéo khung để chọn vùng, hoặc kéo tay nắm để đổi kích thước.',
      applyCrop: 'Áp dụng cắt',
      resetCrop: 'Đặt lại vùng cắt',
      history: 'Lịch sử',
      undo: 'Hoàn tác',
      redo: 'Làm lại',
      clearDrawings: 'Xóa nét vẽ',
      resetAll: 'Đặt lại tất cả',
      confirmClearTitle: 'Xóa nét vẽ?',
      confirmClearText: 'Thao tác này xóa mọi nét cọ và tẩy. Ảnh gốc không thay đổi.',
      confirmResetTitle: 'Đặt lại mọi thay đổi?',
      confirmResetText: 'Thao tác này khôi phục ảnh gốc và xóa mọi nét vẽ, vùng cắt và lịch sử.',
      cancel: 'Hủy',
      downloadPng: 'Tải PNG',
      copyImage: 'Sao chép ảnh',
      localOnly: 'Cục bộ',
      noImage: 'Chưa có ảnh',
      emptyBadge: 'Trống',
      editingBadge: 'Đang sửa',
      loadingBadge: 'Đang tải',
      errorBadge: 'Lỗi',
      hintEmpty: 'Chọn một ảnh để bắt đầu chỉnh sửa.',
      hintCrop: 'Kéo khung cắt. Dùng tay nắm để đổi kích thước.',
      hintBrush: 'Vẽ lên ảnh bằng cọ.',
      hintErase: 'Kéo qua nét vẽ để tẩy.',
      hintShape: 'Kéo trên ảnh để vẽ hình. Tô màu áp dụng cho hình chữ nhật và elip.',
      hintTransform: 'Xoay hoặc lật ảnh.',
      zoomLabel: 'Thu phóng',
      exportAria: 'Xuất ảnh',
      emptyTitle: 'Thả ảnh vào đây',
      emptyText: 'Chọn tệp, kéo thả vào đây hoặc dán bằng Ctrl+V / Cmd+V.',
      canvasAria: 'Khung ảnh',
      cropSelection: 'Vùng cắt',
      loadingImage: 'Đang tải ảnh…',
      imageLoaded: 'Đã tải {name}.',
      notImage: 'Hãy chọn một tệp ảnh.',
      imageLoadError: 'Không thể tải ảnh này.',
      downloadDone: 'Đã tải PNG.',
      downloadError: 'Không thể tạo tệp PNG.',
      imageCopied: 'Đã sao chép ảnh.',
      imageCopyError: 'Không thể sao chép ảnh.',
      clipboardUnsupported: 'Trình duyệt này không hỗ trợ sao chép ảnh.',
      cropApplied: 'Đã cắt ảnh.',
      cropReset: 'Đã đặt lại vùng cắt.',
      drawingsCleared: 'Đã xóa nét vẽ.',
      resetDone: 'Đã đặt lại ảnh.',
      pastedImage: 'Ảnh đã dán'
    }
  };

  const i18n = window.NovaI18n;
  if (i18n) i18n.init({ dictionaries: I18N });

  function t(key, variables) {
    if (i18n) return i18n.t(key, variables);
    let value = I18N.en[key] || key;
    if (variables) {
      Object.keys(variables).forEach(function (name) {
        value = value.replace(new RegExp('\\{' + name + '\\}', 'g'), function () {
          return String(variables[name]);
        });
      });
    }
    return value;
  }

  const refs = {
    chooseButtons: $$('[data-ie-choose]'),
    file: $('[data-ie-file]'),
    toolButtons: $$('[data-ie-tool]'),
    optionPanels: $$('[data-ie-options]'),
    brushSize: $('[data-ie-brush-size]'),
    brushSizeValue: $('[data-ie-brush-size-value]'),
    eraseSize: $('[data-ie-erase-size]'),
    eraseSizeValue: $('[data-ie-erase-size-value]'),
    shapeType: $('[data-ie-shape-type]'),
    shapeSize: $('[data-ie-shape-size]'),
    shapeSizeValue: $('[data-ie-shape-size-value]'),
    shapeColor: $('[data-ie-shape-color]'),
    shapeColorValue: $('[data-ie-shape-color-value]'),
    shapeSwatches: $('[data-ie-shape-swatches]'),
    shapeFill: $('[data-ie-shape-fill]'),
    color: $('[data-ie-color]'),
    colorValue: $('[data-ie-color-value]'),
    swatches: $('[data-ie-swatches]'),
    undoButtons: $$('[data-ie-undo]'),
    redoButtons: $$('[data-ie-redo]'),
    applyCrop: $('[data-ie-apply-crop]'),
    resetCrop: $('[data-ie-reset-crop]'),
    clearDrawings: $('[data-ie-clear-drawings]'),
    reset: $('[data-ie-reset]'),
    download: $('[data-ie-download]'),
    copy: $('[data-ie-copy]'),
    exportBar: $('[data-ie-export]'),
    rotateButtons: $$('[data-ie-rotate]'),
    flipButtons: $$('[data-ie-flip]'),
    stageTitle: $('[data-ie-stage-title]'),
    badge: $('[data-ie-badge]'),
    hint: $('[data-ie-hint]'),
    dimensions: $('[data-ie-dimensions]'),
    zoom: $('[data-ie-zoom]'),
    fileName: $('[data-ie-file-name]'),
    empty: $('[data-ie-empty]'),
    canvasArea: $('[data-ie-drop]'),
    wrap: $('[data-ie-canvas-wrap]'),
    baseView: $('[data-ie-base-view]'),
    drawView: $('[data-ie-draw-view]'),
    crop: $('[data-ie-crop]'),
    toast: document.querySelector('[data-ie-toast]'),
    dialog: document.querySelector('[data-ie-confirm]'),
    dialogTitle: document.querySelector('[data-ie-confirm-title]'),
    dialogText: document.querySelector('[data-ie-confirm-text]'),
    dialogCancel: document.querySelector('[data-ie-confirm-cancel]'),
    dialogOk: document.querySelector('[data-ie-confirm-ok]')
  };

  const SWATCHES = ['#ffcc00', '#f4f4f0', '#fb923c', '#60a5fa', '#ef4444', '#22c55e', '#a78bfa'];
  const MIN_CROP = 16;

  const state = {
    tool: 'brush',
    hasImage: false,
    drawing: false,
    activeStroke: null,
    activePointerId: null,
    imageName: '',
    imageNameKey: '',
    originalCanvas: null,
    baseCanvas: null,
    strokes: [],
    history: [],
    historyIndex: -1,
    crop: null,
    cropDrag: null,
    displayScale: 1,
    loadToken: 0,
    badge: { key: 'emptyBadge', kind: '' },
    toast: null,
    toastTimer: 0,
    confirmAction: null
  };

  /* --------------------------------------------------------------------------
     Language helpers
     -------------------------------------------------------------------------- */

  function imageLabel() {
    return state.imageNameKey ? t(state.imageNameKey) : state.imageName;
  }

  function applyBadge() {
    refs.badge.textContent = t(state.badge.key);
    refs.badge.className = 'badge' + (state.badge.kind ? ' badge-' + state.badge.kind : '');
  }

  function setBadge(key, kind) {
    state.badge = { key: key, kind: kind || '' };
    applyBadge();
  }

  function renderToast() {
    if (!state.toast) {
      refs.toast.hidden = true;
      refs.toast.textContent = '';
      refs.toast.className = 'ie-toast';
      return;
    }

    refs.toast.textContent = t(state.toast.key, state.toast.vars);
    refs.toast.className = 'ie-toast' + (state.toast.kind ? ' is-' + state.toast.kind : '');
    refs.toast.hidden = false;
  }

  function setToast(key, vars, kind) {
    if (state.toastTimer) {
      window.clearTimeout(state.toastTimer);
      state.toastTimer = 0;
    }

    state.toast = key ? { key: key, vars: vars, kind: kind || '' } : null;
    renderToast();

    if (state.toast) {
      state.toastTimer = window.setTimeout(function () {
        state.toast = null;
        state.toastTimer = 0;
        renderToast();
      }, 4200);
    }
  }

  /* --------------------------------------------------------------------------
     Canvas helpers
     -------------------------------------------------------------------------- */

  function cloneCanvas(source) {
    const canvas = document.createElement('canvas');
    canvas.width = source.width;
    canvas.height = source.height;
    canvas.getContext('2d').drawImage(source, 0, 0);
    return canvas;
  }

  function cloneStrokes(strokes) {
    return strokes.map(function (stroke) {
      return {
        mode: stroke.mode,
        shape: stroke.shape,
        color: stroke.color,
        width: stroke.width,
        fill: stroke.fill,
        points: stroke.points.map(function (point) {
          return { x: point.x, y: point.y };
        })
      };
    });
  }

  function fullCrop() {
    if (!state.baseCanvas) return { x: 0, y: 0, w: 0, h: 0 };
    return { x: 0, y: 0, w: state.baseCanvas.width, h: state.baseCanvas.height };
  }

  function cropIsFull() {
    if (!state.crop || !state.baseCanvas) return true;
    const width = state.baseCanvas.width;
    const height = state.baseCanvas.height;
    return (
      Math.abs(state.crop.x) < 1 &&
      Math.abs(state.crop.y) < 1 &&
      Math.abs(state.crop.w - width) < 1 &&
      Math.abs(state.crop.h - height) < 1
    );
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function drawShape(context, stroke) {
    if (stroke.points.length < 2) return;

    const start = stroke.points[0];
    const end = stroke.points[1];
    const width = Math.max(1, stroke.width);
    const color = stroke.color;

    context.save();
    context.globalCompositeOperation = 'source-over';
    context.strokeStyle = color;
    context.fillStyle = color;
    context.lineWidth = width;
    context.lineCap = 'round';
    context.lineJoin = 'round';

    if (stroke.shape === 'line' || stroke.shape === 'arrow') {
      context.beginPath();
      context.moveTo(start.x, start.y);
      context.lineTo(end.x, end.y);

      if (stroke.shape === 'arrow') {
        const angle = Math.atan2(end.y - start.y, end.x - start.x);
        const head = Math.max(8, width * 3);
        const wing = Math.PI / 7;
        context.moveTo(end.x, end.y);
        context.lineTo(
          end.x - head * Math.cos(angle - wing),
          end.y - head * Math.sin(angle - wing)
        );
        context.moveTo(end.x, end.y);
        context.lineTo(
          end.x - head * Math.cos(angle + wing),
          end.y - head * Math.sin(angle + wing)
        );
      }

      context.stroke();
      context.restore();
      return;
    }

    const left = Math.min(start.x, end.x);
    const top = Math.min(start.y, end.y);
    const shapeWidth = Math.abs(end.x - start.x);
    const shapeHeight = Math.abs(end.y - start.y);
    context.beginPath();

    if (stroke.shape === 'ellipse') {
      context.ellipse(
        left + shapeWidth / 2,
        top + shapeHeight / 2,
        shapeWidth / 2,
        shapeHeight / 2,
        0,
        0,
        Math.PI * 2
      );
    } else {
      context.rect(left, top, shapeWidth, shapeHeight);
    }

    if (stroke.fill) context.fill();
    context.stroke();
    context.restore();
  }

  function drawStroke(context, stroke) {
    if (!stroke.points.length) return;
    if (stroke.mode === 'shape') {
      drawShape(context, stroke);
      return;
    }

    const first = stroke.points[0];

    context.save();
    context.globalCompositeOperation = stroke.mode === 'erase' ? 'destination-out' : 'source-over';
    context.strokeStyle = stroke.color;
    context.fillStyle = stroke.color;
    context.lineWidth = Math.max(1, stroke.width);
    context.lineCap = 'round';
    context.lineJoin = 'round';

    if (stroke.points.length === 1) {
      context.beginPath();
      context.arc(first.x, first.y, Math.max(0.5, stroke.width / 2), 0, Math.PI * 2);
      context.fill();
    } else {
      context.beginPath();
      context.moveTo(first.x, first.y);
      for (let index = 1; index < stroke.points.length; index += 1) {
        context.lineTo(stroke.points[index].x, stroke.points[index].y);
      }
      context.stroke();
    }

    context.restore();
  }

  function drawDot(stroke, point) {
    const context = refs.drawView.getContext('2d');
    context.save();
    context.globalCompositeOperation = stroke.mode === 'erase' ? 'destination-out' : 'source-over';
    context.fillStyle = stroke.color;
    context.beginPath();
    context.arc(point.x, point.y, Math.max(0.5, stroke.width / 2), 0, Math.PI * 2);
    context.fill();
    context.restore();
  }

  function drawSegment(stroke, from, to) {
    const context = refs.drawView.getContext('2d');
    context.save();
    context.globalCompositeOperation = stroke.mode === 'erase' ? 'destination-out' : 'source-over';
    context.strokeStyle = stroke.color;
    context.lineWidth = Math.max(1, stroke.width);
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.beginPath();
    context.moveTo(from.x, from.y);
    context.lineTo(to.x, to.y);
    context.stroke();
    context.restore();
  }

  function renderStrokes() {
    if (!state.baseCanvas) return;
    const context = refs.drawView.getContext('2d');
    context.clearRect(0, 0, refs.drawView.width, refs.drawView.height);
    state.strokes.forEach(function (stroke) {
      drawStroke(context, stroke);
    });
  }

  function renderAll() {
    if (!state.baseCanvas) return;

    const width = state.baseCanvas.width;
    const height = state.baseCanvas.height;
    [refs.baseView, refs.drawView].forEach(function (canvas) {
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;
    });

    const context = refs.baseView.getContext('2d');
    context.clearRect(0, 0, width, height);
    context.drawImage(state.baseCanvas, 0, 0);
    renderStrokes();
    updateCropOverlay();
  }

  function pointFromClient(clientX, clientY) {
    if (!state.baseCanvas) return { x: 0, y: 0 };
    const rect = refs.baseView.getBoundingClientRect();
    if (!rect.width || !rect.height) return { x: 0, y: 0 };
    const scaleX = state.baseCanvas.width / rect.width;
    const scaleY = state.baseCanvas.height / rect.height;
    return {
      x: clamp((clientX - rect.left) * scaleX, 0, state.baseCanvas.width),
      y: clamp((clientY - rect.top) * scaleY, 0, state.baseCanvas.height)
    };
  }

  function fitCanvas() {
    if (!state.hasImage || !state.baseCanvas) return;
    const width = state.baseCanvas.width;
    const height = state.baseCanvas.height;
    const availableWidth = Math.max(80, refs.canvasArea.clientWidth - 32);
    const availableHeight = Math.max(80, refs.canvasArea.clientHeight - 32);
    const scale = Math.min(availableWidth / width, availableHeight / height, 2);
    const displayWidth = Math.max(1, Math.round(width * scale));
    const displayHeight = Math.max(1, Math.round(height * scale));

    state.displayScale = displayWidth / width;
    refs.wrap.style.width = displayWidth + 'px';
    refs.wrap.style.height = displayHeight + 'px';
    refs.zoom.textContent = Math.round(state.displayScale * 100) + '%';
    updateCropOverlay();
  }

  /* --------------------------------------------------------------------------
     History
     -------------------------------------------------------------------------- */

  function uniqueBaseCount() {
    return new Set(state.history.map(function (entry) { return entry.base; })).size;
  }

  function trimHistory() {
    const maxEntries = 40;
    const pixels = Math.max(1, state.baseCanvas.width * state.baseCanvas.height);
    const maxBases = Math.max(2, Math.min(12, Math.floor(160000000 / (pixels * 4))));

    while (state.history.length > maxEntries) {
      state.history.shift();
      state.historyIndex -= 1;
    }

    while (uniqueBaseCount() > maxBases) {
      state.history.shift();
      state.historyIndex -= 1;
    }

    if (state.historyIndex < 0) state.historyIndex = 0;
  }

  function commitHistory() {
    if (!state.baseCanvas) return;

    if (state.historyIndex < state.history.length - 1) {
      state.history.splice(state.historyIndex + 1);
    }

    state.history.push({
      base: state.baseCanvas,
      strokes: cloneStrokes(state.strokes)
    });
    state.historyIndex = state.history.length - 1;
    trimHistory();
    updateUI();
  }

  function applyHistoryEntry() {
    const entry = state.history[state.historyIndex];
    if (!entry) return;

    state.baseCanvas = entry.base;
    state.strokes = cloneStrokes(entry.strokes);
    state.crop = fullCrop();
    state.cropDrag = null;
    refs.crop.classList.remove('is-dragging');

    fitCanvas();
    renderAll();
    updateUI();
  }

  function undo() {
    if (!state.hasImage || state.drawing || state.historyIndex <= 0) return;
    state.historyIndex -= 1;
    applyHistoryEntry();
  }

  function redo() {
    if (!state.hasImage || state.drawing || state.historyIndex >= state.history.length - 1) return;
    state.historyIndex += 1;
    applyHistoryEntry();
  }

  /* --------------------------------------------------------------------------
     UI state
     -------------------------------------------------------------------------- */

  function updateSizes() {
    refs.brushSizeValue.textContent = t('brushSizeValue', { n: refs.brushSize.value });
    refs.eraseSizeValue.textContent = t('eraserSizeValue', { n: refs.eraseSize.value });
    refs.shapeSizeValue.textContent = t('shapeSizeValue', { n: refs.shapeSize.value });
  }

  function updateSwatchState(container, color) {
    container.querySelectorAll('[data-ie-swatch]').forEach(function (button) {
      button.classList.toggle(
        'is-active',
        button.getAttribute('data-ie-swatch').toLowerCase() === color.toLowerCase()
      );
    });
  }

  function updateColor() {
    refs.colorValue.textContent = refs.color.value;
    refs.shapeColorValue.textContent = refs.shapeColor.value;
    updateSwatchState(refs.swatches, refs.color.value);
    updateSwatchState(refs.shapeSwatches, refs.shapeColor.value);
  }

  function updateShapeFillOption() {
    if (!refs.shapeFill) return;
    const fillable = refs.shapeType.value === 'rect' || refs.shapeType.value === 'ellipse';
    refs.shapeFill.disabled = !fillable;
    const field = refs.shapeFill.closest('.ie-check-field');
    if (field) field.classList.toggle('is-disabled', !fillable);
  }

  function updateCropOverlay() {
    if (!state.hasImage || !state.crop || !state.baseCanvas) return;

    const scaleX = refs.wrap.clientWidth / state.baseCanvas.width;
    const scaleY = refs.wrap.clientHeight / state.baseCanvas.height;
    refs.crop.style.left = state.crop.x * scaleX + 'px';
    refs.crop.style.top = state.crop.y * scaleY + 'px';
    refs.crop.style.width = state.crop.w * scaleX + 'px';
    refs.crop.style.height = state.crop.h * scaleY + 'px';
    refs.crop.hidden = state.tool !== 'crop';
  }

  function updateCropActions() {
    const full = cropIsFull();
    refs.applyCrop.disabled = !state.hasImage || state.tool !== 'crop' || full || state.drawing;
    refs.resetCrop.disabled = !state.hasImage || full || state.drawing;
    refs.crop.hidden = !state.hasImage || state.tool !== 'crop';
  }

  function updateUI() {
    const hasImage = state.hasImage;
    const toolHints = {
      crop: 'hintCrop',
      brush: 'hintBrush',
      erase: 'hintErase',
      shape: 'hintShape',
      transform: 'hintTransform'
    };

    const label = hasImage ? imageLabel() : t('noImage');

    refs.empty.hidden = hasImage;
    refs.wrap.hidden = !hasImage;
    refs.fileName.textContent = label;
    refs.stageTitle.textContent = label;
    refs.stageTitle.title = label;
    refs.dimensions.textContent = hasImage && state.baseCanvas
      ? state.baseCanvas.width + ' × ' + state.baseCanvas.height
      : '—';
    refs.zoom.textContent = hasImage ? Math.round(state.displayScale * 100) + '%' : '—';

    applyBadge();
    refs.hint.textContent = t(hasImage ? toolHints[state.tool] : 'hintEmpty');

    refs.toolButtons.forEach(function (button) {
      const active = button.getAttribute('data-ie-tool') === state.tool;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    refs.optionPanels.forEach(function (panel) {
      panel.hidden = panel.getAttribute('data-ie-options') !== state.tool;
    });

    refs.rotateButtons.concat(refs.flipButtons).forEach(function (button) {
      button.disabled = !hasImage || state.drawing;
    });

    refs.undoButtons.forEach(function (button) {
      button.disabled = !hasImage || state.drawing || state.historyIndex <= 0;
    });
    refs.redoButtons.forEach(function (button) {
      button.disabled = !hasImage || state.drawing || state.historyIndex >= state.history.length - 1;
    });

    refs.clearDrawings.disabled = !hasImage || state.drawing || state.strokes.length === 0;
    refs.reset.disabled = !hasImage || state.drawing;
    refs.download.disabled = !hasImage;
    refs.copy.disabled = !hasImage;
    refs.exportBar.hidden = !hasImage;

    refs.drawView.classList.toggle(
      'is-drawing',
      hasImage && (state.tool === 'brush' || state.tool === 'erase' || state.tool === 'shape')
    );

    updateCropActions();
    updateCropOverlay();
    updateSizes();
    updateColor();
    updateShapeFillOption();
  }

  /* --------------------------------------------------------------------------
     Tool switching
     -------------------------------------------------------------------------- */

  function setTool(tool) {
    if (!['crop', 'brush', 'erase', 'shape', 'transform'].includes(tool)) return;
    if (state.drawing) endStroke();
    if (state.cropDrag) endCropDrag();
    state.tool = tool;
    updateUI();
  }

  /* --------------------------------------------------------------------------
     Drawing
     -------------------------------------------------------------------------- */

  function startStroke(event) {
    if (!state.hasImage || state.drawing) return;
    if (event.button !== undefined && event.button !== 0) return;
    event.preventDefault();

    const point = pointFromClient(event.clientX, event.clientY);
    const rect = refs.baseView.getBoundingClientRect();
    const imagePerScreen = rect.width ? state.baseCanvas.width / rect.width : 1;

    if (state.tool === 'shape') {
      const shape = refs.shapeType.value;
      const fill = (shape === 'rect' || shape === 'ellipse') && refs.shapeFill.checked;
      const stroke = {
        mode: 'shape',
        shape: shape,
        color: refs.shapeColor.value,
        width: Math.max(1, Number(refs.shapeSize.value) * imagePerScreen),
        fill: fill,
        points: [point, { x: point.x, y: point.y }]
      };

      state.strokes.push(stroke);
      state.activeStroke = stroke;
      state.drawing = true;
      state.activePointerId = event.pointerId;
      refs.drawView.setPointerCapture(event.pointerId);
      renderStrokes();
      updateUI();
      return;
    }

    const sizeInput = state.tool === 'erase' ? refs.eraseSize : refs.brushSize;
    const width = Math.max(1, Number(sizeInput.value) * imagePerScreen);
    const stroke = {
      mode: state.tool === 'erase' ? 'erase' : 'brush',
      color: state.tool === 'erase' ? '#000000' : refs.color.value,
      width: width,
      points: [point]
    };

    state.strokes.push(stroke);
    state.activeStroke = stroke;
    state.drawing = true;
    state.activePointerId = event.pointerId;
    refs.drawView.setPointerCapture(event.pointerId);
    drawDot(stroke, point);
    updateUI();
  }

  function moveStroke(event) {
    if (!state.drawing || !state.activeStroke) return;
    if (event.pointerId !== state.activePointerId) return;
    event.preventDefault();

    const point = pointFromClient(event.clientX, event.clientY);

    if (state.activeStroke.mode === 'shape') {
      state.activeStroke.points[1] = point;
      renderStrokes();
      return;
    }

    const points = state.activeStroke.points;
    const previous = points[points.length - 1];
    const distance = Math.hypot(point.x - previous.x, point.y - previous.y);

    if (distance < 0.5) return;
    points.push(point);
    drawSegment(state.activeStroke, previous, point);
  }

  function endStroke(event) {
    if (!state.drawing) return;
    const stroke = state.activeStroke;

    if (state.activePointerId !== null && refs.drawView.hasPointerCapture(state.activePointerId)) {
      try {
        refs.drawView.releasePointerCapture(state.activePointerId);
      } catch (error) {
        // Pointer capture is already gone.
      }
    }

    state.drawing = false;
    state.activeStroke = null;
    state.activePointerId = null;

    if (stroke && stroke.mode === 'shape') {
      const start = stroke.points[0];
      const end = stroke.points[1];
      const dx = Math.abs(end.x - start.x);
      const dy = Math.abs(end.y - start.y);
      const tiny = stroke.shape === 'line' || stroke.shape === 'arrow'
        ? Math.hypot(dx, dy) < 2
        : dx < 2 && dy < 2;

      if (tiny) {
        state.strokes.pop();
        renderStrokes();
        updateUI();
        return;
      }
    }

    commitHistory();
  }

  /* --------------------------------------------------------------------------
     Crop
     -------------------------------------------------------------------------- */

  function endCropDrag(event) {
    if (!state.cropDrag) return;
    if (event && state.cropDrag.pointerId !== undefined && refs.crop.hasPointerCapture(state.cropDrag.pointerId)) {
      try {
        refs.crop.releasePointerCapture(state.cropDrag.pointerId);
      } catch (error) {
        // Pointer capture is already gone.
      }
    }
    state.cropDrag = null;
    refs.crop.classList.remove('is-dragging');
    updateCropActions();
  }

  function startCropDrag(event) {
    if (!state.hasImage || state.tool !== 'crop' || !state.crop || state.cropDrag) return;
    if (event.button !== undefined && event.button !== 0) return;

    const handle = event.target.closest('[data-handle]');
    state.cropDrag = {
      handle: handle ? handle.getAttribute('data-handle') : '',
      start: pointFromClient(event.clientX, event.clientY),
      crop: { x: state.crop.x, y: state.crop.y, w: state.crop.w, h: state.crop.h },
      pointerId: event.pointerId
    };
    refs.crop.setPointerCapture(event.pointerId);
    refs.crop.classList.add('is-dragging');
    event.preventDefault();
  }

  function moveCropDrag(event) {
    if (!state.cropDrag || event.pointerId !== state.cropDrag.pointerId) return;
    event.preventDefault();

    const point = pointFromClient(event.clientX, event.clientY);
    const start = state.cropDrag.start;
    const original = state.cropDrag.crop;
    const dx = point.x - start.x;
    const dy = point.y - start.y;
    const baseWidth = state.baseCanvas.width;
    const baseHeight = state.baseCanvas.height;
    const minSize = Math.max(2, Math.min(MIN_CROP, baseWidth, baseHeight));
    const handle = state.cropDrag.handle;

    if (handle) {
      let left = original.x;
      let right = original.x + original.w;
      let top = original.y;
      let bottom = original.y + original.h;

      if (handle.includes('w')) left = clamp(original.x + dx, 0, right - minSize);
      if (handle.includes('e')) right = clamp(original.x + original.w + dx, left + minSize, baseWidth);
      if (handle.includes('n')) top = clamp(original.y + dy, 0, bottom - minSize);
      if (handle.includes('s')) bottom = clamp(original.y + original.h + dy, top + minSize, baseHeight);

      state.crop = { x: left, y: top, w: right - left, h: bottom - top };
    } else {
      state.crop = {
        x: clamp(original.x + dx, 0, baseWidth - original.w),
        y: clamp(original.y + dy, 0, baseHeight - original.h),
        w: original.w,
        h: original.h
      };
    }

    updateCropOverlay();
    updateCropActions();
  }

  function normalizedCrop() {
    if (!state.crop || !state.baseCanvas) return null;
    const baseWidth = state.baseCanvas.width;
    const baseHeight = state.baseCanvas.height;
    let x = Math.round(state.crop.x);
    let y = Math.round(state.crop.y);
    let width = Math.round(state.crop.w);
    let height = Math.round(state.crop.h);

    x = clamp(x, 0, baseWidth - 1);
    y = clamp(y, 0, baseHeight - 1);
    width = clamp(width, 1, baseWidth - x);
    height = clamp(height, 1, baseHeight - y);

    if (width < 1 || height < 1) return null;
    return { x: x, y: y, w: width, h: height };
  }

  function applyCrop() {
    if (!state.hasImage || state.drawing || state.tool !== 'crop') return;
    const crop = normalizedCrop();
    if (!crop) return;
    if (crop.x === 0 && crop.y === 0 && crop.w === state.baseCanvas.width && crop.h === state.baseCanvas.height) {
      return;
    }

    const canvas = document.createElement('canvas');
    canvas.width = crop.w;
    canvas.height = crop.h;
    canvas.getContext('2d').drawImage(
      state.baseCanvas,
      crop.x,
      crop.y,
      crop.w,
      crop.h,
      0,
      0,
      crop.w,
      crop.h
    );

    state.baseCanvas = canvas;
    state.strokes = state.strokes.map(function (stroke) {
      return {
        mode: stroke.mode,
        shape: stroke.shape,
        color: stroke.color,
        width: stroke.width,
        fill: stroke.fill,
        points: stroke.points.map(function (point) {
          return { x: point.x - crop.x, y: point.y - crop.y };
        })
      };
    });
    state.crop = fullCrop();

    fitCanvas();
    renderAll();
    commitHistory();
    setToast('cropApplied', null, 'ok');
  }

  function resetCrop() {
    if (!state.hasImage || state.drawing) return;
    state.crop = fullCrop();
    updateCropOverlay();
    updateCropActions();
    setToast('cropReset', null, 'ok');
  }

  /* --------------------------------------------------------------------------
     Transform
     -------------------------------------------------------------------------- */

  function transform(kind) {
    if (!state.hasImage || state.drawing || !state.baseCanvas) return;

    const source = state.baseCanvas;
    const width = source.width;
    const height = source.height;
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    let mapPoint;

    if (kind === 'rotate-cw') {
      canvas.width = height;
      canvas.height = width;
      context.translate(canvas.width, 0);
      context.rotate(Math.PI / 2);
      mapPoint = function (point) {
        return { x: height - point.y, y: point.x };
      };
    } else if (kind === 'rotate-ccw') {
      canvas.width = height;
      canvas.height = width;
      context.translate(0, canvas.height);
      context.rotate(-Math.PI / 2);
      mapPoint = function (point) {
        return { x: point.y, y: width - point.x };
      };
    } else if (kind === 'flip-horizontal') {
      canvas.width = width;
      canvas.height = height;
      context.translate(width, 0);
      context.scale(-1, 1);
      mapPoint = function (point) {
        return { x: width - point.x, y: point.y };
      };
    } else if (kind === 'flip-vertical') {
      canvas.width = width;
      canvas.height = height;
      context.translate(0, height);
      context.scale(1, -1);
      mapPoint = function (point) {
        return { x: point.x, y: height - point.y };
      };
    } else {
      return;
    }

    context.drawImage(source, 0, 0);
    state.baseCanvas = canvas;
    state.strokes = state.strokes.map(function (stroke) {
      return {
        mode: stroke.mode,
        shape: stroke.shape,
        color: stroke.color,
        width: stroke.width,
        fill: stroke.fill,
        points: stroke.points.map(mapPoint)
      };
    });
    state.crop = fullCrop();

    fitCanvas();
    renderAll();
    commitHistory();
  }

  /* --------------------------------------------------------------------------
     Import
     -------------------------------------------------------------------------- */

  function isImageFile(file) {
    if (!file) return false;
    if (file.type && file.type.startsWith('image/')) return true;
    return /\.(png|jpe?g|gif|webp|bmp|svg)$/i.test(file.name || '');
  }

  function loadImageSource(file) {
    if ('createImageBitmap' in window) {
      return Promise.resolve().then(function () {
        return window.createImageBitmap(file);
      }).then(function (bitmap) {
        return {
          source: bitmap,
          width: bitmap.width,
          height: bitmap.height,
          close: function () {
            if (typeof bitmap.close === 'function') bitmap.close();
          }
        };
      }).catch(function () {
        return loadImageElement(file);
      });
    }
    return loadImageElement(file);
  }

  function loadImageElement(file) {
    return new Promise(function (resolve, reject) {
      const url = URL.createObjectURL(file);
      const image = new Image();
      image.onload = function () {
        resolve({
          source: image,
          width: image.naturalWidth,
          height: image.naturalHeight,
          close: function () {
            URL.revokeObjectURL(url);
          }
        });
      };
      image.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error('Image could not be loaded.'));
      };
      image.src = url;
    });
  }

  async function loadFile(file) {
    if (state.drawing) return;
    if (!isImageFile(file)) {
      setToast('notImage', null, 'error');
      return;
    }

    const token = state.loadToken + 1;
    state.loadToken = token;
    setBadge('loadingBadge', '');
    setToast('loadingImage', null, 'busy');

    let source = null;

    try {
      source = await loadImageSource(file);
      if (token !== state.loadToken) return;
      if (!source.width || !source.height) throw new Error('Empty image.');

      const canvas = document.createElement('canvas');
      canvas.width = source.width;
      canvas.height = source.height;
      const context = canvas.getContext('2d');
      if (!context) throw new Error('Canvas is unavailable.');
      context.drawImage(source.source, 0, 0);
      source.close();
      source = null;

      state.originalCanvas = cloneCanvas(canvas);
      state.baseCanvas = canvas;
      state.hasImage = true;
      state.imageName = file.name || '';
      state.imageNameKey = file.name ? '' : 'pastedImage';
      state.strokes = [];
      state.history = [];
      state.historyIndex = -1;
      state.crop = fullCrop();
      state.tool = 'brush';
      state.cropDrag = null;
      refs.crop.classList.remove('is-dragging');

      resizeCanvases();
      refs.empty.hidden = true;
      refs.wrap.hidden = false;
      updateUI();
      fitCanvas();
      renderAll();
      commitHistory();
      setBadge('editingBadge', 'accent');
      setToast('imageLoaded', { name: imageLabel() }, 'ok');

      window.requestAnimationFrame(function () {
        if (state.hasImage) fitCanvas();
      });
    } catch (error) {
      if (token !== state.loadToken) return;
      setBadge(state.hasImage ? 'editingBadge' : 'emptyBadge', state.hasImage ? 'accent' : '');
      setToast('imageLoadError', null, 'error');
    } finally {
      if (source) source.close();
    }
  }

  function resizeCanvases() {
    if (!state.baseCanvas) return;
    const width = state.baseCanvas.width;
    const height = state.baseCanvas.height;
    [refs.baseView, refs.drawView].forEach(function (canvas) {
      canvas.width = width;
      canvas.height = height;
    });
  }

  /* --------------------------------------------------------------------------
     Export
     -------------------------------------------------------------------------- */

  function exportCanvas() {
    if (!state.baseCanvas) return null;
    const canvas = document.createElement('canvas');
    canvas.width = state.baseCanvas.width;
    canvas.height = state.baseCanvas.height;
    const context = canvas.getContext('2d');
    context.drawImage(state.baseCanvas, 0, 0);
    context.drawImage(refs.drawView, 0, 0);
    return canvas;
  }

  function exportBlob() {
    return new Promise(function (resolve, reject) {
      const canvas = exportCanvas();
      if (!canvas) {
        reject(new Error('No image.'));
        return;
      }
      canvas.toBlob(function (blob) {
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
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  async function downloadPng() {
    if (!state.hasImage) return;
    try {
      const blob = await exportBlob();
      downloadBlob(blob, 'nova-image-edited.png');
      setToast('downloadDone', null, 'ok');
    } catch (error) {
      setToast('downloadError', null, 'error');
    }
  }

  async function copyImage() {
    if (!state.hasImage) return;
    if (!navigator.clipboard || !window.ClipboardItem) {
      setToast('clipboardUnsupported', null, 'error');
      return;
    }

    try {
      const blob = await exportBlob();
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      setToast('imageCopied', null, 'ok');
    } catch (error) {
      setToast('imageCopyError', null, 'error');
    }
  }

  /* --------------------------------------------------------------------------
     Reset
     -------------------------------------------------------------------------- */

  function clearDrawings() {
    if (!state.hasImage || state.drawing || !state.strokes.length) return;
    state.strokes = [];
    renderStrokes();
    commitHistory();
    setToast('drawingsCleared', null, 'ok');
  }

  function resetAll() {
    if (!state.hasImage || state.drawing || !state.originalCanvas) return;
    state.baseCanvas = cloneCanvas(state.originalCanvas);
    state.strokes = [];
    state.crop = fullCrop();
    state.history = [];
    state.historyIndex = -1;
    state.cropDrag = null;
    refs.crop.classList.remove('is-dragging');

    resizeCanvases();
    fitCanvas();
    renderAll();
    commitHistory();
    setToast('resetDone', null, 'ok');
  }

  function confirmCopy(kind) {
    return kind === 'clear'
      ? { title: 'confirmClearTitle', text: 'confirmClearText', action: 'clearDrawings' }
      : { title: 'confirmResetTitle', text: 'confirmResetText', action: 'resetAll' };
  }

  function renderConfirm() {
    if (!state.confirmAction) return;
    const copy = confirmCopy(state.confirmAction);
    refs.dialogTitle.textContent = t(copy.title);
    refs.dialogText.textContent = t(copy.text);
    refs.dialogOk.textContent = t(copy.action);
  }

  function askConfirm(kind) {
    if (!refs.dialog || refs.dialog.open) return;

    state.confirmAction = kind;
    renderConfirm();

    if (typeof refs.dialog.showModal === 'function') {
      refs.dialog.showModal();
    } else {
      refs.dialog.setAttribute('open', '');
    }

    refs.dialogCancel.focus();
  }

  function closeConfirm() {
    state.confirmAction = null;
    if (refs.dialog && refs.dialog.open) refs.dialog.close();
  }

  function acceptConfirm() {
    const kind = state.confirmAction;
    closeConfirm();
    if (kind === 'clear') clearDrawings();
    else if (kind === 'reset') resetAll();
  }

  /* --------------------------------------------------------------------------
     Swatches
     -------------------------------------------------------------------------- */

  function buildSwatches(container) {
    SWATCHES.forEach(function (color) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'ie-swatch';
      button.style.backgroundColor = color;
      button.setAttribute('data-ie-swatch', color);
      button.setAttribute('aria-label', color);
      button.setAttribute('title', color);
      container.appendChild(button);
    });
  }

  /* --------------------------------------------------------------------------
     Events
     -------------------------------------------------------------------------- */

  refs.chooseButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      refs.file.click();
    });
  });

  refs.file.addEventListener('change', function () {
    const file = refs.file.files && refs.file.files[0];
    refs.file.value = '';
    if (file) loadFile(file);
  });

  refs.toolButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      setTool(button.getAttribute('data-ie-tool'));
    });
  });

  refs.brushSize.addEventListener('input', updateSizes);
  refs.eraseSize.addEventListener('input', updateSizes);
  refs.shapeSize.addEventListener('input', updateSizes);
  refs.shapeType.addEventListener('change', updateShapeFillOption);

  refs.color.addEventListener('input', function () {
    updateColor();
  });

  refs.shapeColor.addEventListener('input', function () {
    updateColor();
  });

  refs.swatches.addEventListener('click', function (event) {
    const button = event.target.closest('[data-ie-swatch]');
    if (!button) return;
    refs.color.value = button.getAttribute('data-ie-swatch');
    updateColor();
  });

  refs.shapeSwatches.addEventListener('click', function (event) {
    const button = event.target.closest('[data-ie-swatch]');
    if (!button) return;
    refs.shapeColor.value = button.getAttribute('data-ie-swatch');
    updateColor();
  });

  refs.rotateButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      transform('rotate-' + button.getAttribute('data-ie-rotate'));
    });
  });

  refs.flipButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      transform('flip-' + button.getAttribute('data-ie-flip'));
    });
  });

  refs.undoButtons.forEach(function (button) {
    button.addEventListener('click', undo);
  });

  refs.redoButtons.forEach(function (button) {
    button.addEventListener('click', redo);
  });

  refs.applyCrop.addEventListener('click', applyCrop);
  refs.resetCrop.addEventListener('click', resetCrop);
  refs.clearDrawings.addEventListener('click', function () { askConfirm('clear'); });
  refs.reset.addEventListener('click', function () { askConfirm('reset'); });
  refs.download.addEventListener('click', downloadPng);
  refs.copy.addEventListener('click', copyImage);

  if (refs.dialog) {
    refs.dialogCancel.addEventListener('click', closeConfirm);
    refs.dialogOk.addEventListener('click', acceptConfirm);
    refs.dialog.addEventListener('cancel', function () {
      state.confirmAction = null;
    });
    refs.dialog.addEventListener('close', function () {
      state.confirmAction = null;
    });
    refs.dialog.addEventListener('click', function (event) {
      if (event.target === refs.dialog) closeConfirm();
    });
  }

  refs.drawView.addEventListener('pointerdown', startStroke);
  refs.drawView.addEventListener('pointermove', moveStroke);
  refs.drawView.addEventListener('pointerup', endStroke);
  refs.drawView.addEventListener('pointercancel', endStroke);

  refs.crop.addEventListener('pointerdown', startCropDrag);
  refs.crop.addEventListener('pointermove', moveCropDrag);
  refs.crop.addEventListener('pointerup', endCropDrag);
  refs.crop.addEventListener('pointercancel', endCropDrag);

  ['dragenter', 'dragover'].forEach(function (type) {
    refs.canvasArea.addEventListener(type, function (event) {
      event.preventDefault();
      refs.canvasArea.classList.add('is-dragging');
    });
  });

  refs.canvasArea.addEventListener('dragleave', function (event) {
    if (refs.canvasArea.contains(event.relatedTarget)) return;
    refs.canvasArea.classList.remove('is-dragging');
  });

  refs.canvasArea.addEventListener('drop', function (event) {
    event.preventDefault();
    refs.canvasArea.classList.remove('is-dragging');
    const file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
    if (file) loadFile(file);
  });

  function isEditableTarget(target) {
    return Boolean(target && target.closest &&
      target.closest('input, textarea, select, [contenteditable="true"]'));
  }

  document.addEventListener('paste', function (event) {
    if (isEditableTarget(event.target)) return;
    const items = event.clipboardData && event.clipboardData.items;
    if (!items) return;

    for (const item of Array.from(items)) {
      if (item.type && item.type.startsWith('image/')) {
        const file = item.getAsFile();
        if (file) {
          event.preventDefault();
          loadFile(file);
          return;
        }
      }
    }
  });

  document.addEventListener('keydown', function (event) {
    if (!state.hasImage || state.drawing) return;
    if (!(event.ctrlKey || event.metaKey) || event.altKey) return;
    if (isEditableTarget(event.target)) return;
    if (refs.dialog && refs.dialog.open) return;

    const key = event.key.toLowerCase();
    if (key === 'z' && !event.shiftKey) {
      event.preventDefault();
      undo();
      return;
    }

    if (key === 'y' || (key === 'z' && event.shiftKey)) {
      event.preventDefault();
      redo();
    }
  });

  if (window.ResizeObserver) {
    new ResizeObserver(function () {
      if (state.hasImage) fitCanvas();
    }).observe(refs.canvasArea);
  }

  window.addEventListener('resize', function () {
    if (state.hasImage) fitCanvas();
  });

  if (i18n) {
    i18n.onChange(function () {
      updateUI();
      if (state.toast && state.toast.key === 'imageLoaded') {
        state.toast.vars = { name: imageLabel() };
      }
      renderToast();
      renderConfirm();
    });
  }

  /* --------------------------------------------------------------------------
     Initial state
     -------------------------------------------------------------------------- */

  buildSwatches(refs.swatches);
  buildSwatches(refs.shapeSwatches);
  updateUI();
})();
