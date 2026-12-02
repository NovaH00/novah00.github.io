/* ==========================================================================
   Nova neural playground — static/neural_playground/neural-playground.js
   A small, dependency-free classification playground.
   ========================================================================== */
(function () {
  'use strict';

  const root = document.querySelector('[data-neural-playground]');
  if (!root) return;

  const $ = (selector, context = root) => context.querySelector(selector);
  const $$ = (selector, context = root) => Array.from(context.querySelectorAll(selector));

  const I18N = {
    en: {
      pageTitle: 'Neural playground — Nova Tools',
      toolTitle: 'Neural playground',
      railAria: 'Playground controls',
      configuration: 'Configuration',
      railTitle: 'Train a tiny network',
      data: 'Data',
      newData: 'New data',
      datasetShape: 'Dataset shape',
      noise: 'Noise',
      features: 'Features',
      featuresHelp: 'The network receives only the checked features.',
      network: 'Network',
      hiddenLayers: 'Hidden layers',
      removeLayer: 'Remove hidden layer',
      addLayer: 'Add hidden layer',
      activation: 'Activation',
      training: 'Training',
      learningRate: 'Learning rate',
      batchSize: 'Batch size',
      regularization: 'Regularization',
      regularizationType: 'Regularization type',
      regularizationRate: 'Regularization rate',
      regNone: 'None',
      regOff: 'Off',
      resetTraining: 'Reset training',
      playTraining: 'Play training',
      pauseTraining: 'Pause training',
      stepOne: 'Step one epoch',
      statusTraining: 'Training',
      statusPaused: 'Paused',
      epoch: 'epoch',
      liveTraining: 'Live training',
      decisionSurface: 'Decision surface',
      lede: 'Change the data, features, or network shape.',
      trainLoss: 'Train loss',
      testLoss: 'Test loss',
      trainAcc: 'Train acc',
      testAcc: 'Test acc',
      decisionBoundary: 'Decision boundary',
      dots: 'Dots are labelled samples.',
      boundaryAria: 'Decision boundary plot',
      class0: 'Class 0',
      class1: 'Class 1',
      train: 'Train',
      test: 'Test',
      probe: 'probe',
      hoverHelp: 'Hover a node to inspect it. Green positive, red negative.',
      networkAria: 'Network architecture and activations',
      loss: 'Loss',
      lossHelp: 'Train and test cross-entropy.',
      lossAria: 'Loss over epochs',
      lossEpochs: 'epochs',
      featureCount: '{n} of {total}',
      layerCountOne: '{n} layer',
      layerCountMany: '{n} layers',
      layerN: 'Layer {n}',
      removeNeuron: 'Remove neuron from layer {n}',
      addNeuron: 'Add neuron to layer {n}',
      noHiddenLayers: 'No hidden layers. The output is a linear classifier.',
      noteKeepFeature: 'Keep at least one input feature.',
      datasetCircle: 'Circle',
      datasetXor: 'XOR',
      datasetGaussian: 'Gaussian',
      datasetSpiral: 'Spiral',
      networkInput: 'Input',
      networkOutput: 'Output',
      networkHidden: 'Hidden {n}',
      previewHidden: 'Hidden {layer} · #{node}',
      previewInput: 'Input',
      previewOutput: 'Output',
    },
    vi: {
      pageTitle: 'Sân chơi mạng nơ-ron — Nova Tools',
      toolTitle: 'Sân chơi mạng nơ-ron',
      railAria: 'Điều khiển sân chơi',
      configuration: 'Cấu hình',
      railTitle: 'Huấn luyện mạng nhỏ',
      data: 'Dữ liệu',
      newData: 'Dữ liệu mới',
      datasetShape: 'Dạng dữ liệu',
      noise: 'Nhiễu',
      features: 'Đặc trưng',
      featuresHelp: 'Mạng chỉ nhận các đặc trưng được chọn.',
      network: 'Mạng',
      hiddenLayers: 'Lớp ẩn',
      removeLayer: 'Xóa lớp ẩn',
      addLayer: 'Thêm lớp ẩn',
      activation: 'Hàm kích hoạt',
      training: 'Huấn luyện',
      learningRate: 'Tốc độ học',
      batchSize: 'Kích thước lô',
      regularization: 'Điều chuẩn',
      regularizationType: 'Loại điều chuẩn',
      regularizationRate: 'Tỷ lệ điều chuẩn',
      regNone: 'Không',
      regOff: 'Tắt',
      resetTraining: 'Đặt lại huấn luyện',
      playTraining: 'Chạy huấn luyện',
      pauseTraining: 'Tạm dừng huấn luyện',
      stepOne: 'Chạy một vòng',
      statusTraining: 'Đang huấn luyện',
      statusPaused: 'Tạm dừng',
      epoch: 'vòng',
      liveTraining: 'Huấn luyện trực tiếp',
      decisionSurface: 'Bề mặt quyết định',
      lede: 'Thay đổi dữ liệu, đặc trưng hoặc cấu trúc mạng.',
      trainLoss: 'Loss train',
      testLoss: 'Loss test',
      trainAcc: 'Acc train',
      testAcc: 'Acc test',
      decisionBoundary: 'Ranh giới quyết định',
      dots: 'Các điểm được gán nhãn.',
      boundaryAria: 'Đồ thị ranh giới quyết định',
      class0: 'Lớp 0',
      class1: 'Lớp 1',
      train: 'Train',
      test: 'Test',
      probe: 'thử',
      hoverHelp: 'Rê chuột lên nút để xem. Xanh lá dương, đỏ âm.',
      networkAria: 'Cấu trúc mạng và kích hoạt',
      loss: 'Loss',
      lossHelp: 'Entropy chéo train và test.',
      lossAria: 'Loss theo số vòng',
      lossEpochs: 'vòng',
      featureCount: '{n} / {total}',
      layerCountOne: '{n} lớp',
      layerCountMany: '{n} lớp',
      layerN: 'Lớp {n}',
      removeNeuron: 'Xóa nơ-ron khỏi lớp {n}',
      addNeuron: 'Thêm nơ-ron vào lớp {n}',
      noHiddenLayers: 'Không có lớp ẩn. Đầu ra là bộ phân loại tuyến tính.',
      noteKeepFeature: 'Giữ lại ít nhất một đặc trưng đầu vào.',
      datasetCircle: 'Vòng tròn',
      datasetXor: 'XOR',
      datasetGaussian: 'Gaussian',
      datasetSpiral: 'Xoắn ốc',
      networkInput: 'Đầu vào',
      networkOutput: 'Đầu ra',
      networkHidden: 'Ẩn {n}',
      previewHidden: 'Ẩn {layer} · #{node}',
      previewInput: 'Đầu vào',
      previewOutput: 'Đầu ra',
    },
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

  const CANVAS_SIZE = 600;
  const PLOT_PAD = 20;
  const DOMAIN = 1.05;
  const GRID_SIZE = 72;
  const PREVIEW_GRID = 48;
  const PREVIEW_INTERVAL = 80;
  const MAX_HISTORY = 320;

  const CLASS_COLORS = ['#60a5fa', '#fb923c'];
  const TRAIN_INK = '#f4f4f0';

  const FEATURES = [
    { key: 'x1', label: 'x₁', fn: (p) => p.x },
    { key: 'x2', label: 'x₂', fn: (p) => p.y },
    { key: 'x1sq', label: 'x₁²', fn: (p) => p.x * p.x },
    { key: 'x2sq', label: 'x₂²', fn: (p) => p.y * p.y },
    { key: 'x1x2', label: 'x₁·x₂', fn: (p) => p.x * p.y },
    { key: 'sinx1', label: 'sin(x₁)', fn: (p) => Math.sin(Math.PI * p.x) },
    { key: 'sinx2', label: 'sin(x₂)', fn: (p) => Math.sin(Math.PI * p.y) },
  ];

  const DATASETS = [
    { key: 'circle', label: 'Circle' },
    { key: 'xor', label: 'XOR' },
    { key: 'gaussian', label: 'Gaussian' },
    { key: 'spiral', label: 'Spiral' },
  ];

  const state = {
    dataset: 'circle',
    noise: 0,
    seed: 1337,
    features: {
      x1: true,
      x2: true,
      x1sq: false,
      x2sq: false,
      x1x2: false,
      sinx1: false,
      sinx2: false,
    },
    hidden: [4, 2],
    activation: 'tanh',
    learningRate: 0.3,
    batchSize: 10,
    regType: 'none',
    regRate: 0,
    playing: true,
    epochs: 0,
    data: { train: [], test: [] },
    activeFeatures: [],
    net: null,
    metrics: null,
    history: [],
    probe: { x: 0.35, y: 0.35 },
  };

  /* ------------------------------------------------------------------------
     Utilities
     ------------------------------------------------------------------------ */

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function random() {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function gaussianRandom(random) {
    let u = 0;
    let v = 0;
    while (u === 0) u = random();
    while (v === 0) v = random();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }

  function shuffle(array, random = Math.random) {
    for (let i = array.length - 1; i > 0; i -= 1) {
      const j = Math.floor(random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  function formatLoss(value) {
    return Number.isFinite(value) ? value.toFixed(3) : '—';
  }

  function formatPercent(value) {
    return Number.isFinite(value) ? `${Math.round(value * 100)}%` : '—';
  }

  function selectedFeatures() {
    return FEATURES.filter((feature) => state.features[feature.key]);
  }

  function featureVector(point) {
    return Float32Array.from(state.activeFeatures, (feature) => feature.fn(point));
  }

  /* ------------------------------------------------------------------------
     Data
     ------------------------------------------------------------------------ */

  function makeDataset(type, seed, noise) {
    const random = mulberry32(seed);
    const points = [];
    const jitter = (noise / 100) * 0.16;
    const flipChance = (noise / 100) * 0.38;

    function push(x, y, label) {
      let nextLabel = label;
      let nextX = x + (random() * 2 - 1) * jitter;
      let nextY = y + (random() * 2 - 1) * jitter;

      if (random() < flipChance) nextLabel = 1 - nextLabel;

      points.push({
        x: clamp(nextX, -1, 1),
        y: clamp(nextY, -1, 1),
        label: nextLabel,
      });
    }

    if (type === 'circle') {
      for (let i = 0; i < 120; i += 1) {
        const angle = random() * Math.PI * 2;
        const radius = Math.sqrt(random()) * 0.42;
        push(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
      }
      for (let i = 0; i < 120; i += 1) {
        const angle = random() * Math.PI * 2;
        const radius = 0.58 + Math.sqrt(random()) * 0.42;
        push(Math.cos(angle) * radius, Math.sin(angle) * radius, 1);
      }
    } else if (type === 'xor') {
      for (let i = 0; i < 240; i += 1) {
        const x = (random() * 2 - 1) * 0.9;
        const y = (random() * 2 - 1) * 0.9;
        push(x, y, x * y >= 0 ? 1 : 0);
      }
    } else if (type === 'gaussian') {
      for (let i = 0; i < 120; i += 1) {
        push(-0.48 + gaussianRandom(random) * 0.26, -0.48 + gaussianRandom(random) * 0.26, 0);
      }
      for (let i = 0; i < 120; i += 1) {
        push(0.48 + gaussianRandom(random) * 0.26, 0.48 + gaussianRandom(random) * 0.26, 1);
      }
    } else {
      for (let label = 0; label < 2; label += 1) {
        for (let i = 0; i < 120; i += 1) {
          const t = i / 119;
          const radius = 0.1 + t * 0.88;
          const angle = t * Math.PI * 3.2 + label * Math.PI;
          push(Math.cos(angle) * radius, Math.sin(angle) * radius, label);
        }
      }
    }

    shuffle(points, random);
    return {
      train: points.slice(0, points.length / 2),
      test: points.slice(points.length / 2),
    };
  }

  /* ------------------------------------------------------------------------
     Network
     ------------------------------------------------------------------------ */

  function sigmoid(value) {
    if (value >= 0) return 1 / (1 + Math.exp(-value));
    const exp = Math.exp(value);
    return exp / (1 + exp);
  }

  function activate(value, type) {
    if (type === 'relu') return Math.max(0, value);
    if (type === 'sigmoid') return sigmoid(value);
    if (type === 'linear') return value;
    return Math.tanh(value);
  }

  function derivative(activated, z, type) {
    if (type === 'relu') return z > 0 ? 1 : 0;
    if (type === 'sigmoid') return activated * (1 - activated);
    if (type === 'linear') return 1;
    return 1 - activated * activated;
  }

  function createNetwork(inputSize, hiddenLayers) {
    const sizes = [inputSize, ...hiddenLayers, 1];
    const last = sizes.length - 1;
    const gain = state.activation === 'relu' ? Math.SQRT2 : 1;
    const weights = [null];
    const biases = [null];

    for (let layer = 1; layer <= last; layer += 1) {
      const fanIn = sizes[layer - 1];
      const limit = gain / Math.sqrt(Math.max(1, fanIn));
      const rows = [];

      for (let node = 0; node < sizes[layer]; node += 1) {
        const row = new Float32Array(fanIn);
        for (let input = 0; input < fanIn; input += 1) {
          row[input] = (Math.random() * 2 - 1) * limit;
        }
        rows.push(row);
      }

      weights[layer] = rows;
      biases[layer] = new Float32Array(sizes[layer]);
    }

    return { sizes, weights, biases, activation: state.activation };
  }

  function forward(network, input) {
    const acts = [input];
    const zs = [];
    const last = network.sizes.length - 1;

    for (let layer = 1; layer <= last; layer += 1) {
      const previous = acts[layer - 1];
      const rows = network.weights[layer];
      const biases = network.biases[layer];
      const size = network.sizes[layer];
      const z = new Float32Array(size);
      const a = new Float32Array(size);

      for (let node = 0; node < size; node += 1) {
        const row = rows[node];
        let sum = biases[node];
        for (let index = 0; index < previous.length; index += 1) {
          sum += row[index] * previous[index];
        }
        z[node] = sum;
        a[node] = layer === last ? sigmoid(sum) : activate(sum, network.activation);
      }

      zs.push(z);
      acts.push(a);
    }

    return { acts, zs };
  }

  function predict(point) {
    if (!state.net) return null;
    return forward(state.net, featureVector(point));
  }

  function binaryCrossEntropy(probability, label) {
    const p = clamp(probability, 1e-7, 1 - 1e-7);
    return -(label * Math.log(p) + (1 - label) * Math.log(1 - p));
  }

  function evaluate(points) {
    if (!state.net || points.length === 0) {
      return { loss: 0, accuracy: 0 };
    }

    let loss = 0;
    let correct = 0;

    for (const point of points) {
      const output = forward(state.net, featureVector(point)).acts.at(-1)[0];
      loss += binaryCrossEntropy(output, point.label);
      if ((output >= 0.5 ? 1 : 0) === point.label) correct += 1;
    }

    return {
      loss: loss / points.length,
      accuracy: correct / points.length,
    };
  }

  function evaluateAll() {
    return {
      train: evaluate(state.data.train),
      test: evaluate(state.data.test),
    };
  }

  function trainEpoch() {
    if (!state.net) return;

    const network = state.net;
    const sizes = network.sizes;
    const weights = network.weights;
    const biases = network.biases;
    const last = sizes.length - 1;
    const train = state.data.train;
    const order = train.slice();
    const batchSize = Math.max(1, Math.min(state.batchSize, train.length));
    const learningRate = state.learningRate;
    const regType = state.regType;
    const regRate = state.regRate;

    shuffle(order);

    const gradWeights = [null];
    const gradBiases = [null];
    for (let layer = 1; layer <= last; layer += 1) {
      gradWeights[layer] = Array.from({ length: sizes[layer] }, () => new Float32Array(sizes[layer - 1]));
      gradBiases[layer] = new Float32Array(sizes[layer]);
    }

    for (let start = 0; start < order.length; start += batchSize) {
      const end = Math.min(start + batchSize, order.length);
      const batchLength = end - start;

      for (let layer = 1; layer <= last; layer += 1) {
        for (let node = 0; node < sizes[layer]; node += 1) {
          gradWeights[layer][node].fill(0);
        }
        gradBiases[layer].fill(0);
      }

      for (let index = start; index < end; index += 1) {
        const point = order[index];
        const { acts, zs } = forward(network, featureVector(point));

        let delta = new Float32Array([acts[last][0] - point.label]);

        for (let layer = last; layer >= 1; layer -= 1) {
          const previous = acts[layer - 1];
          const rows = gradWeights[layer];
          const biasGrad = gradBiases[layer];

          for (let node = 0; node < sizes[layer]; node += 1) {
            const d = delta[node];
            if (d === 0) continue;

            const row = rows[node];
            for (let input = 0; input < sizes[layer - 1]; input += 1) {
              row[input] += d * previous[input];
            }
            biasGrad[node] += d;
          }

          if (layer > 1) {
            const previousDelta = new Float32Array(sizes[layer - 1]);
            const previousActivation = acts[layer - 1];
            const previousZ = zs[layer - 2];

            for (let input = 0; input < sizes[layer - 1]; input += 1) {
              let sum = 0;
              for (let node = 0; node < sizes[layer]; node += 1) {
                sum += weights[layer][node][input] * delta[node];
              }
              previousDelta[input] =
                sum * derivative(previousActivation[input], previousZ[input], network.activation);
            }

            delta = previousDelta;
          }
        }
      }

      const scale = learningRate / batchLength;
      const regularize = regRate > 0 && regType !== 'none';

      for (let layer = 1; layer <= last; layer += 1) {
        for (let node = 0; node < sizes[layer]; node += 1) {
          const weightRow = weights[layer][node];
          const gradRow = gradWeights[layer][node];

          for (let input = 0; input < sizes[layer - 1]; input += 1) {
            const weight = weightRow[input];
            let gradient = gradRow[input] * scale;

            if (regularize) {
              gradient += learningRate * regRate * (regType === 'l1' ? Math.sign(weight) : weight);
            }

            const nextWeight = weight - gradient;
            weightRow[input] = Number.isFinite(nextWeight) ? clamp(nextWeight, -30, 30) : 0;
          }

          const nextBias = biases[layer][node] - gradBiases[layer][node] * scale;
          biases[layer][node] = Number.isFinite(nextBias) ? clamp(nextBias, -30, 30) : 0;
        }
      }
    }

    state.epochs += 1;
    state.metrics = evaluateAll();

    state.history.push({
      train: state.metrics.train.loss,
      test: state.metrics.test.loss,
    });
    if (state.history.length > MAX_HISTORY) state.history.shift();

    updateMetrics();
    if (state.epochs % 2 === 0 || state.epochs < 2) drawBoundary();
    renderNetwork();
    renderLoss();
    $('[data-np-epoch]').textContent = String(state.epochs);
  }

  /* ------------------------------------------------------------------------
     Drawing — decision surface
     ------------------------------------------------------------------------ */

  const boundaryCanvas = $('[data-np-boundary]');
  const overlayCanvas = $('[data-np-overlay]');
  const boundaryContext = boundaryCanvas.getContext('2d');
  const overlayContext = overlayCanvas.getContext('2d');
  const gridCanvas = document.createElement('canvas');
  gridCanvas.width = GRID_SIZE;
  gridCanvas.height = GRID_SIZE;
  const gridContext = gridCanvas.getContext('2d', { willReadFrequently: true });

  function mapX(x) {
    return PLOT_PAD + ((x + DOMAIN) / (DOMAIN * 2)) * (CANVAS_SIZE - PLOT_PAD * 2);
  }

  function mapY(y) {
    return PLOT_PAD + ((DOMAIN - y) / (DOMAIN * 2)) * (CANVAS_SIZE - PLOT_PAD * 2);
  }

  function drawBoundary() {
    const size = CANVAS_SIZE;
    boundaryContext.clearRect(0, 0, size, size);
    boundaryContext.fillStyle = '#141414';
    boundaryContext.fillRect(0, 0, size, size);

    if (state.net && state.activeFeatures.length > 0) {
      const image = gridContext.createImageData(GRID_SIZE, GRID_SIZE);

      for (let row = 0; row < GRID_SIZE; row += 1) {
        for (let column = 0; column < GRID_SIZE; column += 1) {
          const x = -DOMAIN + ((column + 0.5) / GRID_SIZE) * DOMAIN * 2;
          const y = DOMAIN - ((row + 0.5) / GRID_SIZE) * DOMAIN * 2;
          const probability = forward(state.net, Float32Array.from(state.activeFeatures, (feature) => feature.fn({ x, y }))).acts.at(-1)[0];
          const offset = (row * GRID_SIZE + column) * 4;
          const color = probability >= 0.5 ? CLASS_COLORS[1] : CLASS_COLORS[0];
          const hex = color.slice(1);
          const confidence = Math.abs(probability - 0.5) * 2;

          image.data[offset] = parseInt(hex.slice(0, 2), 16);
          image.data[offset + 1] = parseInt(hex.slice(2, 4), 16);
          image.data[offset + 2] = parseInt(hex.slice(4, 6), 16);
          image.data[offset + 3] = Math.round(22 + confidence * 190);
        }
      }

      gridContext.putImageData(image, 0, 0);
      boundaryContext.imageSmoothingEnabled = true;
      boundaryContext.drawImage(
        gridCanvas,
        PLOT_PAD,
        PLOT_PAD,
        CANVAS_SIZE - PLOT_PAD * 2,
        CANVAS_SIZE - PLOT_PAD * 2,
      );
    }

    drawGridLines();
  }

  function drawGridLines() {
    const context = boundaryContext;
    const left = PLOT_PAD;
    const right = CANVAS_SIZE - PLOT_PAD;
    const top = PLOT_PAD;
    const bottom = CANVAS_SIZE - PLOT_PAD;

    context.save();
    context.lineWidth = 1;
    context.strokeStyle = 'rgba(244, 244, 240, 0.08)';

    for (const value of [-0.5, 0, 0.5]) {
      const x = mapX(value);
      const y = mapY(value);
      context.beginPath();
      context.moveTo(x, top);
      context.lineTo(x, bottom);
      context.stroke();
      context.beginPath();
      context.moveTo(left, y);
      context.lineTo(right, y);
      context.stroke();
    }

    context.strokeStyle = 'rgba(244, 244, 240, 0.16)';
    context.beginPath();
    context.moveTo(mapX(0), top);
    context.lineTo(mapX(0), bottom);
    context.moveTo(left, mapY(0));
    context.lineTo(right, mapY(0));
    context.stroke();
    context.restore();
  }

  function drawOverlay() {
    const context = overlayContext;
    context.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    for (const point of state.data.train) drawPoint(context, point, false);
    for (const point of state.data.test) drawPoint(context, point, true);

    const px = mapX(state.probe.x);
    const py = mapY(state.probe.y);

    context.save();
    context.strokeStyle = TRAIN_INK;
    context.lineWidth = 1.5;
    context.beginPath();
    context.arc(px, py, 9, 0, Math.PI * 2);
    context.stroke();

    context.globalAlpha = 0.55;
    context.beginPath();
    context.moveTo(px - 14, py);
    context.lineTo(px - 10, py);
    context.moveTo(px + 10, py);
    context.lineTo(px + 14, py);
    context.moveTo(px, py - 14);
    context.lineTo(px, py - 10);
    context.moveTo(px, py + 10);
    context.lineTo(px, py + 14);
    context.stroke();
    context.restore();
  }

  function drawPoint(context, point, test) {
    const px = mapX(point.x);
    const py = mapY(point.y);
    const color = CLASS_COLORS[point.label];

    context.save();
    context.beginPath();
    context.arc(px, py, test ? 5 : 4.4, 0, Math.PI * 2);

    if (test) {
      context.fillStyle = 'rgba(20, 20, 20, 0.7)';
      context.fill();
      context.strokeStyle = color;
      context.lineWidth = 1.6;
      context.stroke();
    } else {
      context.fillStyle = color;
      context.fill();
      context.strokeStyle = 'rgba(20, 20, 20, 0.85)';
      context.lineWidth = 1;
      context.stroke();
    }

    context.restore();
  }

  /* ------------------------------------------------------------------------
     Drawing — network
     ------------------------------------------------------------------------ */

  const networkSvg = $('[data-np-network]');

  const nodePreview = document.createElement('div');
  nodePreview.className = 'np-node-preview';
  nodePreview.hidden = true;
  nodePreview.setAttribute('aria-hidden', 'true');
  nodePreview.innerHTML = `<div class="np-node-preview-head"><span class="np-node-preview-label" data-np-preview-label></span><span class="np-node-preview-value" data-np-preview-value></span></div><canvas class="np-node-preview-canvas" width="${PREVIEW_GRID}" height="${PREVIEW_GRID}"></canvas>`;
  document.body.appendChild(nodePreview);

  const previewCanvas = $('.np-node-preview-canvas', nodePreview);
  const previewContext = previewCanvas.getContext('2d');
  const previewLabel = $('[data-np-preview-label]', nodePreview);
  const previewValue = $('[data-np-preview-value]', nodePreview);

  let hoveredNode = null;
  let previewUpdatedAt = 0;

  function nodeExists(layer, node) {
    if (!state.net) return false;
    const sizes = state.net.sizes;
    return Number.isInteger(layer) && Number.isInteger(node) && layer >= 0 && layer < sizes.length && node >= 0 && node < sizes[layer];
  }

  function previewLabelFor(layer, node) {
    const last = state.net.sizes.length - 1;
    if (layer === 0) return state.activeFeatures[node] ? state.activeFeatures[node].label : t('previewInput');
    if (layer === last) return t('previewOutput');
    return t('previewHidden', { layer: layer, node: node + 1 });
  }

  function getNodeElement(layer, node) {
    return networkSvg.querySelector(`.np-net-node[data-node-layer="${layer}"][data-node-index="${node}"]`);
  }

  function divergentPreviewColor(value, maxAbs) {
    const strength = maxAbs > 0 ? Math.pow(clamp(Math.abs(value) / maxAbs, 0, 1), 0.8) : 0;
    const tint = value >= 0 ? [255, 221, 51] : [96, 165, 250];
    const base = 20;
    const mix = 0.1 + strength * 0.9;
    return [
      Math.round(base + (tint[0] - base) * mix),
      Math.round(base + (tint[1] - base) * mix),
      Math.round(base + (tint[2] - base) * mix),
    ];
  }

  function outputPreviewColor(probability) {
    const tint = probability >= 0.5 ? [251, 146, 60] : [96, 165, 250];
    const strength = Math.pow(clamp(Math.abs(probability - 0.5) * 2, 0, 1), 0.8);
    const base = 20;
    const mix = 0.12 + strength * 0.88;
    return [
      Math.round(base + (tint[0] - base) * mix),
      Math.round(base + (tint[1] - base) * mix),
      Math.round(base + (tint[2] - base) * mix),
    ];
  }

  function positionNodePreview() {
    if (!hoveredNode) return;
    const element = getNodeElement(hoveredNode.layer, hoveredNode.node);
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const card = nodePreview.getBoundingClientRect();
    const margin = 8;
    const gap = 12;
    let left = rect.right + gap;
    let top = rect.top + rect.height / 2 - card.height / 2;

    if (left + card.width > window.innerWidth - margin) {
      left = rect.left - card.width - gap;
    }

    left = clamp(left, margin, Math.max(margin, window.innerWidth - card.width - margin));
    top = clamp(top, margin, Math.max(margin, window.innerHeight - card.height - margin));

    nodePreview.style.left = `${Math.round(left)}px`;
    nodePreview.style.top = `${Math.round(top)}px`;
  }

  function renderNodePreview() {
    if (!hoveredNode || !nodeExists(hoveredNode.layer, hoveredNode.node)) {
      nodePreview.hidden = true;
      return;
    }

    const { layer, node } = hoveredNode;
    const last = state.net.sizes.length - 1;
    const values = new Float32Array(PREVIEW_GRID * PREVIEW_GRID);
    let maxAbs = 0;

    for (let row = 0; row < PREVIEW_GRID; row += 1) {
      const y = DOMAIN - ((row + 0.5) / PREVIEW_GRID) * DOMAIN * 2;

      for (let column = 0; column < PREVIEW_GRID; column += 1) {
        const x = -DOMAIN + ((column + 0.5) / PREVIEW_GRID) * DOMAIN * 2;
        let value;

        if (layer === 0) {
          const feature = state.activeFeatures[node];
          value = feature ? feature.fn({ x, y }) : 0;
        } else {
          const point = Float32Array.from(state.activeFeatures, (feature) => feature.fn({ x, y }));
          value = forward(state.net, point).acts[layer][node];
        }

        values[row * PREVIEW_GRID + column] = value;
        maxAbs = Math.max(maxAbs, Math.abs(value));
      }
    }

    const image = previewContext.createImageData(PREVIEW_GRID, PREVIEW_GRID);

    for (let index = 0; index < values.length; index += 1) {
      const value = values[index];
      const [red, green, blue] = layer === last ? outputPreviewColor(value) : divergentPreviewColor(value, maxAbs);
      const offset = index * 4;
      image.data[offset] = red;
      image.data[offset + 1] = green;
      image.data[offset + 2] = blue;
      image.data[offset + 3] = 255;
    }

    previewContext.putImageData(image, 0, 0);
    previewLabel.textContent = previewLabelFor(layer, node);

    const probeOutput = predict(state.probe);
    const probeValue = probeOutput && probeOutput.acts[layer] ? probeOutput.acts[layer][node] : NaN;
    previewValue.textContent = Number.isFinite(probeValue) ? probeValue.toFixed(2) : '—';
    nodePreview.hidden = false;
    positionNodePreview();
  }

  function refreshNodePreview(force = false) {
    if (!hoveredNode) return;
    const now = performance.now();
    if (!force && now - previewUpdatedAt < PREVIEW_INTERVAL) return;
    previewUpdatedAt = now;
    renderNodePreview();
  }

  function highlightHoveredNode() {
    for (const element of $$('.np-net-node', networkSvg)) {
      const highlighted =
        hoveredNode &&
        Number(element.dataset.nodeLayer) === hoveredNode.layer &&
        Number(element.dataset.nodeIndex) === hoveredNode.node;
      element.classList.toggle('is-hovered', Boolean(highlighted));
    }
  }

  function clearHoveredNode() {
    hoveredNode = null;
    nodePreview.hidden = true;
    highlightHoveredNode();
  }

  function setHoveredNode(layer, node) {
    if (!nodeExists(layer, node)) {
      clearHoveredNode();
      return;
    }

    const changed = !hoveredNode || hoveredNode.layer !== layer || hoveredNode.node !== node;
    hoveredNode = { layer, node };
    highlightHoveredNode();

    if (changed) {
      nodePreview.hidden = false;
      refreshNodePreview(true);
    } else {
      positionNodePreview();
    }
  }

  networkSvg.addEventListener('pointerover', (event) => {
    const target = event.target.closest('.np-net-node');
    if (!target) return;
    setHoveredNode(Number(target.dataset.nodeLayer), Number(target.dataset.nodeIndex));
  });

  networkSvg.addEventListener('pointermove', (event) => {
    const target = event.target.closest('.np-net-node');
    if (target) {
      setHoveredNode(Number(target.dataset.nodeLayer), Number(target.dataset.nodeIndex));
    } else {
      clearHoveredNode();
    }
  });

  networkSvg.addEventListener('pointerleave', clearHoveredNode);
  window.addEventListener('scroll', () => {
    if (hoveredNode) positionNodePreview();
  }, true);
  window.addEventListener('resize', () => {
    if (hoveredNode) positionNodePreview();
  });

  function renderNetwork() {
    if (!state.net) {
      clearHoveredNode();
      networkSvg.innerHTML = '';
      return;
    }

    if (hoveredNode && !nodeExists(hoveredNode.layer, hoveredNode.node)) {
      clearHoveredNode();
    }

    const network = state.net;
    const sizes = network.sizes;
    const last = sizes.length - 1;
    const probeOutput = predict(state.probe);
    const acts = probeOutput ? probeOutput.acts : [];

    const width = 860;
    const height = 400;
    const left = 172;
    const right = 774;
    const top = 88;
    const bottom = 334;

    let maxWeight = 0.0001;
    for (let layer = 1; layer <= last; layer += 1) {
      for (const row of network.weights[layer]) {
        for (const weight of row) maxWeight = Math.max(maxWeight, Math.abs(weight));
      }
    }

    const positions = sizes.map((count, layer) => {
      const x = left + ((right - left) * layer) / Math.max(1, last);
      const spacing = count > 1 ? Math.min(52, (bottom - top) / (count - 1)) : 0;
      const start = (top + bottom) / 2 - (spacing * (count - 1)) / 2;
      return Array.from({ length: count }, (_, node) => ({
        x,
        y: start + node * spacing,
      }));
    });

    const edgeParts = [];
    for (let layer = 1; layer <= last; layer += 1) {
      for (let node = 0; node < sizes[layer]; node += 1) {
        for (let input = 0; input < sizes[layer - 1]; input += 1) {
          const weight = network.weights[layer][node][input];
          const magnitude = Math.abs(weight) / maxWeight;
          const from = positions[layer - 1][input];
          const to = positions[layer][node];
          const color = weight >= 0 ? '#4ade80' : '#f87171';
          const opacity = 0.08 + magnitude * 0.62;
          const strokeWidth = 0.4 + magnitude * 2.5;

          edgeParts.push(
            `<line class="np-net-edge" x1="${from.x.toFixed(2)}" y1="${from.y.toFixed(2)}" x2="${to.x.toFixed(2)}" y2="${to.y.toFixed(2)}" stroke="${color}" stroke-opacity="${opacity.toFixed(3)}" stroke-width="${strokeWidth.toFixed(2)}" />`,
          );
        }
      }
    }

    const nodeParts = [];
    for (let layer = 0; layer <= last; layer += 1) {
      for (let node = 0; node < sizes[layer]; node += 1) {
        const position = positions[layer][node];
        const value = acts[layer] ? acts[layer][node] : 0;
        let fill = '#202020';
        let label = '';
        let labelFill = '#181818';

        if (layer === last) {
          const probability = acts[last] ? acts[last][0] : 0.5;
          fill = probability >= 0.5 ? CLASS_COLORS[1] : CLASS_COLORS[0];
          label = 'p';
          labelFill = '#181818';
        } else {
          const strength = clamp(Math.abs(value) / 1.2, 0, 1);
          const alpha = 0.14 + strength * 0.72;
          fill = value >= 0 ? `rgba(255, 221, 51, ${alpha.toFixed(3)})` : `rgba(96, 165, 250, ${alpha.toFixed(3)})`;
          if (layer === 0) {
            label = state.activeFeatures[node] ? state.activeFeatures[node].label : '';
            labelFill = '#f4f4f0';
          }
        }

        const radius = layer === 0 ? 13 : 15;
        const hovered = hoveredNode && hoveredNode.layer === layer && hoveredNode.node === node;
        nodeParts.push(
          `<circle class="np-net-node${hovered ? ' is-hovered' : ''}" data-node-layer="${layer}" data-node-index="${node}" cx="${position.x.toFixed(2)}" cy="${position.y.toFixed(2)}" r="${radius}" fill="${fill}" />`,
        );

        if (label) {
          if (layer === 0) {
            nodeParts.push(
              `<text x="${(position.x - 22).toFixed(2)}" y="${(position.y + 4).toFixed(2)}" text-anchor="end" class="np-net-node-label" fill="${labelFill}">${label}</text>`,
            );
          } else {
            nodeParts.push(
              `<text x="${position.x.toFixed(2)}" y="${(position.y + 4).toFixed(2)}" text-anchor="middle" class="np-net-node-label" fill="${labelFill}">${label}</text>`,
            );
          }
        }
      }
    }

    const labels = [];
    for (let layer = 0; layer <= last; layer += 1) {
      let text = t('networkInput');
      if (layer === last) text = t('networkOutput');
      else if (layer > 0) text = t('networkHidden', { n: layer });

      labels.push(
        `<text class="np-net-layer-label" x="${positions[layer][0].x.toFixed(2)}" y="42" text-anchor="middle">${text}</text>`,
      );
    }

    networkSvg.innerHTML = `${edgeParts.join('')}${nodeParts.join('')}${labels.join('')}`;
    if (hoveredNode) refreshNodePreview(false);
  }

  /* ------------------------------------------------------------------------
     Drawing — loss chart
     ------------------------------------------------------------------------ */

  const lossCanvas = $('[data-np-loss]');
  const lossContext = lossCanvas.getContext('2d');

  function renderLoss() {
    const width = lossCanvas.width;
    const height = lossCanvas.height;
    const left = 38;
    const right = width - 14;
    const top = 16;
    const bottom = height - 24;

    lossContext.clearRect(0, 0, width, height);
    lossContext.fillStyle = '#141414';
    lossContext.fillRect(0, 0, width, height);

    const history = state.history.slice(-240);
    const values = history.flatMap((entry) => [entry.train, entry.test]);
    const maxLoss = values.length > 0 ? Math.max(0.7, Math.min(2.4, Math.max(...values))) : 1;

    lossContext.save();
    lossContext.strokeStyle = 'rgba(244, 244, 240, 0.10)';
    lossContext.lineWidth = 1;
    lossContext.fillStyle = '#767670';
    lossContext.font = '11px "Iosevka Web", ui-monospace, monospace';
    lossContext.textAlign = 'right';
    lossContext.textBaseline = 'middle';

    for (let step = 0; step <= 4; step += 1) {
      const ratio = step / 4;
      const y = bottom - ratio * (bottom - top);
      lossContext.beginPath();
      lossContext.moveTo(left, y);
      lossContext.lineTo(right, y);
      lossContext.stroke();
      lossContext.fillText((maxLoss * ratio).toFixed(2), left - 6, y);
    }

    lossContext.textAlign = 'left';
    lossContext.textBaseline = 'alphabetic';
    lossContext.fillText(t('lossEpochs'), right - 38, height - 7);
    lossContext.restore();

    if (history.length === 0) return;

    function xFor(index) {
      if (history.length === 1) return left;
      return left + (index / (history.length - 1)) * (right - left);
    }

    function yFor(value) {
      return bottom - (clamp(value, 0, maxLoss) / maxLoss) * (bottom - top);
    }

    function strokeSeries(key, color) {
      lossContext.save();
      lossContext.strokeStyle = color;
      lossContext.lineWidth = 1.8;
      lossContext.lineJoin = 'round';
      lossContext.lineCap = 'round';
      lossContext.beginPath();

      history.forEach((entry, index) => {
        const x = xFor(index);
        const y = yFor(entry[key]);
        if (index === 0) lossContext.moveTo(x, y);
        else lossContext.lineTo(x, y);
      });

      lossContext.stroke();

      if (history.length === 1) {
        lossContext.fillStyle = color;
        lossContext.beginPath();
        lossContext.arc(xFor(0), yFor(history[0][key]), 2.5, 0, Math.PI * 2);
        lossContext.fill();
      }

      lossContext.restore();
    }

    strokeSeries('train', '#ffdd33');
    strokeSeries('test', '#60a5fa');
  }

  /* ------------------------------------------------------------------------
     UI rendering
     ------------------------------------------------------------------------ */

  function renderDatasets() {
    $('[data-np-datasets]').innerHTML = DATASETS.map((dataset) => {
      const name = t('dataset' + dataset.key.charAt(0).toUpperCase() + dataset.key.slice(1));
      return `<button class="np-dataset" type="button" data-dataset="${dataset.key}" aria-pressed="${state.dataset === dataset.key}"><span class="np-dataset-dot" aria-hidden="true"></span>${name}</button>`;
    }).join('');
  }

  function renderFeatures() {
    $('[data-np-features]').innerHTML = FEATURES.map((feature) => {
      const checked = state.features[feature.key] ? ' checked' : '';
      return `<label class="np-check"><input type="checkbox" data-feature="${feature.key}"${checked}><span>${feature.label}</span></label>`;
    }).join('');
  }

  function renderLayers() {
    const container = $('[data-np-layers]');

    if (state.hidden.length === 0) {
      container.innerHTML = `<p class="np-help">${t('noHiddenLayers')}</p>`;
      return;
    }

    container.innerHTML = state.hidden.map((count, index) => {
      return `<div class="np-layer"><span class="np-layer-label">${t('layerN', { n: index + 1 })}</span><div class="np-stepper"><button class="np-step-btn" type="button" data-action="remove-neuron" data-layer="${index}" aria-label="${t('removeNeuron', { n: index + 1 })}"${count <= 1 ? ' disabled' : ''}>−</button><output class="np-step-value">${count}</output><button class="np-step-btn" type="button" data-action="add-neuron" data-layer="${index}" aria-label="${t('addNeuron', { n: index + 1 })}"${count >= 6 ? ' disabled' : ''}>+</button></div></div>`;
    }).join('');
  }

  function updateMetrics() {
    const metrics = state.metrics;
    if (!metrics) return;

    $('[data-np-train-loss]').textContent = formatLoss(metrics.train.loss);
    $('[data-np-test-loss]').textContent = formatLoss(metrics.test.loss);
    $('[data-np-train-acc]').textContent = formatPercent(metrics.train.accuracy);
    $('[data-np-test-acc]').textContent = formatPercent(metrics.test.accuracy);
  }

  function syncChrome() {
    const selected = state.activeFeatures.length ? state.activeFeatures : selectedFeatures();

    $('[data-np-feature-count]').textContent = t('featureCount', { n: selected.length, total: FEATURES.length });
    $('[data-np-arch-count]').textContent = t(
      state.hidden.length === 1 ? 'layerCountOne' : 'layerCountMany',
      { n: state.hidden.length },
    );
    $('[data-np-layer-count]').textContent = String(state.hidden.length);
    $('[data-np-network-meta]').textContent = [selected.length, ...state.hidden, 1].join(' → ');
    $('[data-np-reg-value]').textContent = state.regType === 'none' || state.regRate === 0
      ? t('regOff')
      : `${state.regType.toUpperCase()} ${state.regRate}`;

    const addLayer = $('[data-action="add-layer"]');
    const removeLayer = $('[data-action="remove-layer"]');
    if (addLayer) addLayer.disabled = state.hidden.length >= 4;
    if (removeLayer) removeLayer.disabled = state.hidden.length <= 0;

    const playButton = $('[data-np-play]');
    if (playButton) {
      const playLabel = t(state.playing ? 'pauseTraining' : 'playTraining');
      playButton.classList.toggle('is-paused', !state.playing);
      playButton.setAttribute('aria-label', playLabel);
      playButton.setAttribute('title', playLabel);
    }

    const badge = $('[data-np-state-badge]');
    if (badge) {
      badge.textContent = t(state.playing ? 'statusTraining' : 'statusPaused');
      badge.className = state.playing ? 'badge badge-accent' : 'badge';
    }

    const dot = $('[data-np-status-dot]');
    if (dot) dot.classList.toggle('is-paused', !state.playing);

    const status = $('[data-np-status-text]');
    if (status) status.textContent = t(state.playing ? 'statusTraining' : 'statusPaused');
  }

  function renderProbeLabel() {
    const target = $('[data-np-probe]');
    if (!target) return;

    const output = predict(state.probe);
    if (!output) {
      target.textContent = '—';
      return;
    }

    target.textContent = output.acts.at(-1)[0].toFixed(2);
  }

  function updateNoiseLabel() {
    $('[data-np-noise-value]').textContent = `${state.noise}%`;
    $('[data-np-noise]').value = String(state.noise);
  }

  function showNote(message) {
    const note = $('[data-np-note]');
    note.textContent = message;
    note.hidden = false;
    window.clearTimeout(showNote.timer);
    showNote.timer = window.setTimeout(() => {
      note.hidden = true;
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     State changes
     ------------------------------------------------------------------------ */

  function rebuildNetwork({ keepHistory = false } = {}) {
    state.activeFeatures = selectedFeatures();
    state.net = createNetwork(state.activeFeatures.length, state.hidden);
    state.epochs = 0;
    state.history = [];
    state.metrics = evaluateAll();

    if (!keepHistory) {
      // The history reset above is intentional: weights changed.
    }

    drawBoundary();
    drawOverlay();
    renderNetwork();
    renderLoss();
    renderProbeLabel();
    updateMetrics();
    syncChrome();
    $('[data-np-epoch]').textContent = '0';
  }

  function regenerateData() {
    state.data = makeDataset(state.dataset, state.seed, state.noise);
    rebuildNetwork();
  }

  function resetTraining() {
    rebuildNetwork();
  }

  function setPlaying(playing) {
    state.playing = playing;
    if (playing) startLoop();
    else stopLoop();
    syncChrome();
  }

  function handleDataset(key) {
    if (!DATASETS.some((dataset) => dataset.key === key)) return;
    state.dataset = key;
    renderDatasets();
    regenerateData();
  }

  function handleFeature(key, checked) {
    if (!(key in state.features)) return;

    if (!checked) {
      const checkedCount = Object.values(state.features).filter(Boolean).length;
      if (checkedCount <= 1) {
        const input = $(`[data-feature="${key}"]`);
        if (input) input.checked = true;
        showNote(t('noteKeepFeature'));
        return;
      }
    }

    state.features[key] = checked;
    rebuildNetwork();
  }

  /* ------------------------------------------------------------------------
     Events
     ------------------------------------------------------------------------ */

  root.addEventListener('click', (event) => {
    const actionButton = event.target.closest('[data-action]');
    if (actionButton && root.contains(actionButton)) {
      const action = actionButton.dataset.action;

      if (action === 'play') {
        setPlaying(!state.playing);
      } else if (action === 'step') {
        setPlaying(false);
        trainEpoch();
        drawBoundary();
      } else if (action === 'reset') {
        resetTraining();
      } else if (action === 'regenerate') {
        state.seed = Math.floor(Math.random() * 1000000000);
        regenerateData();
      } else if (action === 'add-layer') {
        if (state.hidden.length < 4) {
          state.hidden.push(4);
          renderLayers();
          rebuildNetwork();
        }
      } else if (action === 'remove-layer') {
        if (state.hidden.length > 0) {
          state.hidden.pop();
          renderLayers();
          rebuildNetwork();
        }
      } else if (action === 'add-neuron') {
        const layer = Number(actionButton.dataset.layer);
        if (Number.isInteger(layer) && state.hidden[layer] < 6) {
          state.hidden[layer] += 1;
          renderLayers();
          rebuildNetwork();
        }
      } else if (action === 'remove-neuron') {
        const layer = Number(actionButton.dataset.layer);
        if (Number.isInteger(layer) && state.hidden[layer] > 1) {
          state.hidden[layer] -= 1;
          renderLayers();
          rebuildNetwork();
        }
      }

      return;
    }

    const datasetButton = event.target.closest('[data-dataset]');
    if (datasetButton && root.contains(datasetButton)) {
      handleDataset(datasetButton.dataset.dataset);
    }
  });

  root.addEventListener('change', (event) => {
    const target = event.target;

    if (target.matches('[data-feature]')) {
      handleFeature(target.dataset.feature, target.checked);
      return;
    }

    if (target.matches('[data-np-activation]')) {
      state.activation = target.value;
      rebuildNetwork();
      return;
    }

    if (target.matches('[data-np-learning-rate]')) {
      state.learningRate = Number(target.value);
      return;
    }

    if (target.matches('[data-np-batch]')) {
      state.batchSize = Number(target.value);
      return;
    }

    if (target.matches('[data-np-reg-type]')) {
      state.regType = target.value;
      syncChrome();
      return;
    }

    if (target.matches('[data-np-reg-rate]')) {
      state.regRate = Number(target.value);
      syncChrome();
    }
  });

  const noiseInput = $('[data-np-noise]');
  noiseInput.addEventListener('input', () => {
    state.noise = Number(noiseInput.value);
    updateNoiseLabel();
  });
  noiseInput.addEventListener('change', () => {
    regenerateData();
  });

  const plot = $('[data-np-plot]');

  function probeFromEvent(event) {
    const rect = plot.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const canvasX = ((event.clientX - rect.left) / rect.width) * CANVAS_SIZE;
    const canvasY = ((event.clientY - rect.top) / rect.height) * CANVAS_SIZE;
    const plotSize = CANVAS_SIZE - PLOT_PAD * 2;

    const normalizedX = clamp((canvasX - PLOT_PAD) / plotSize, 0, 1);
    const normalizedY = clamp((canvasY - PLOT_PAD) / plotSize, 0, 1);

    state.probe = {
      x: -DOMAIN + normalizedX * DOMAIN * 2,
      y: DOMAIN - normalizedY * DOMAIN * 2,
    };

    drawOverlay();
    renderNetwork();
    renderProbeLabel();
  }

  plot.addEventListener('pointermove', probeFromEvent);
  plot.addEventListener('pointerdown', probeFromEvent);

  /* ------------------------------------------------------------------------
     Training loop
     ------------------------------------------------------------------------ */

  let frameId = null;
  let lastTrainAt = 0;

  function loop(timestamp) {
    frameId = null;
    if (!state.playing) return;

    if (!lastTrainAt) lastTrainAt = timestamp;
    if (timestamp - lastTrainAt >= 34) {
      lastTrainAt = timestamp;
      trainEpoch();
    }

    frameId = window.requestAnimationFrame(loop);
  }

  function startLoop() {
    if (frameId !== null) return;
    lastTrainAt = 0;
    frameId = window.requestAnimationFrame(loop);
  }

  function stopLoop() {
    if (frameId !== null) {
      window.cancelAnimationFrame(frameId);
      frameId = null;
    }
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */

  state.data = makeDataset(state.dataset, state.seed, state.noise);
  state.activeFeatures = selectedFeatures();

  renderDatasets();
  renderFeatures();
  renderLayers();
  updateNoiseLabel();
  rebuildNetwork();
  setPlaying(true);

  if (i18n) {
    i18n.onChange(() => {
      const note = $('[data-np-note]');
      if (note) note.hidden = true;
      renderDatasets();
      renderLayers();
      syncChrome();
      renderNetwork();
      renderLoss();
      renderNodePreview();
    });
  }
})();
