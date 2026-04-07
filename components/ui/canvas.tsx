type CanvasContext = CanvasRenderingContext2D & {
  running: boolean;
  frame: number;
};

type OscillatorConfig = {
  phase?: number;
  offset?: number;
  frequency?: number;
  amplitude?: number;
};

type TrailConfig = {
  spring: number;
};

class NodePoint {
  x = 0;
  y = 0;
  vx = 0;
  vy = 0;
}

const EFFECT_CONFIG = {
  friction: 0.5,
  trails: 80,
  size: 50,
  dampening: 0.025,
  tension: 0.99,
} as const;

let animationFrameId: number | null = null;
let cleanupCanvasListeners: (() => void) | null = null;
let mouseMoveHandler: ((event: MouseEvent) => void) | null = null;
let canvasEl: HTMLCanvasElement | null = null;
let ctx: CanvasContext | null = null;
let oscillator: Oscillator | null = null;
let currentHue = 0;
const pos = { x: 0, y: 0 };
let lines: Line[] = [];

class Oscillator {
  phase: number;
  offset: number;
  frequency: number;
  amplitude: number;

  constructor(config: OscillatorConfig = {}) {
    this.phase = config.phase ?? 0;
    this.offset = config.offset ?? 0;
    this.frequency = config.frequency ?? 0.001;
    this.amplitude = config.amplitude ?? 1;
  }

  update() {
    this.phase += this.frequency;
    currentHue = this.offset + Math.sin(this.phase) * this.amplitude;
    return currentHue;
  }

  value() {
    return currentHue;
  }
}

class Line {
  spring: number;
  friction: number;
  nodes: NodePoint[];

  constructor(config: TrailConfig) {
    this.spring = config.spring + 0.1 * Math.random() - 0.05;
    this.friction = EFFECT_CONFIG.friction + 0.01 * Math.random() - 0.005;
    this.nodes = [];

    for (let index = 0; index < EFFECT_CONFIG.size; index++) {
      const node = new NodePoint();
      node.x = pos.x;
      node.y = pos.y;
      this.nodes.push(node);
    }
  }

  update() {
    let spring = this.spring;
    let node = this.nodes[0];
    node.vx += (pos.x - node.x) * spring;
    node.vy += (pos.y - node.y) * spring;

    for (let index = 0; index < this.nodes.length; index++) {
      node = this.nodes[index];

      if (index > 0) {
        const previousNode = this.nodes[index - 1];
        node.vx += (previousNode.x - node.x) * spring;
        node.vy += (previousNode.y - node.y) * spring;
        node.vx += previousNode.vx * EFFECT_CONFIG.dampening;
        node.vy += previousNode.vy * EFFECT_CONFIG.dampening;
      }

      node.vx *= this.friction;
      node.vy *= this.friction;
      node.x += node.vx;
      node.y += node.vy;
      spring *= EFFECT_CONFIG.tension;
    }
  }

  draw() {
    if (!ctx) return;

    let currentNode: NodePoint;
    let nextNode: NodePoint;
    let x = this.nodes[0].x;
    let y = this.nodes[0].y;

    ctx.beginPath();
    ctx.moveTo(x, y);

    let index = 1;
    const lastCurveIndex = this.nodes.length - 2;

    for (; index < lastCurveIndex; index++) {
      currentNode = this.nodes[index];
      nextNode = this.nodes[index + 1];
      x = 0.5 * (currentNode.x + nextNode.x);
      y = 0.5 * (currentNode.y + nextNode.y);
      ctx.quadraticCurveTo(currentNode.x, currentNode.y, x, y);
    }

    currentNode = this.nodes[index];
    nextNode = this.nodes[index + 1];
    ctx.quadraticCurveTo(currentNode.x, currentNode.y, nextNode.x, nextNode.y);
    ctx.stroke();
    ctx.closePath();
  }
}

function seedLines() {
  lines = [];

  for (let trailIndex = 0; trailIndex < EFFECT_CONFIG.trails; trailIndex++) {
    lines.push(new Line({ spring: 0.45 + (trailIndex / EFFECT_CONFIG.trails) * 0.025 }));
  }
}

function trackCursor(event: MouseEvent) {
  const rect = canvasEl?.getBoundingClientRect() ?? { left: 0, top: 0 };
  pos.x = event.clientX - rect.left;
  pos.y = event.clientY - rect.top;
}

function onMousemove(event: MouseEvent) {
  document.removeEventListener("mousemove", onMousemove);

  mouseMoveHandler = trackCursor;
  document.addEventListener("mousemove", mouseMoveHandler);

  trackCursor(event);
  seedLines();
  render();
}

function render() {
  if (!ctx?.running || !oscillator) return;

  ctx.globalCompositeOperation = "source-over";
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.globalCompositeOperation = "lighter";
  ctx.strokeStyle = `hsla(${Math.round(oscillator.update())},100%,50%,0.025)`;
  ctx.lineWidth = 10;

  for (let trailIndex = 0; trailIndex < EFFECT_CONFIG.trails; trailIndex++) {
    const line = lines[trailIndex];
    line?.update();
    line?.draw();
  }

  ctx.frame++;
  animationFrameId = window.requestAnimationFrame(render);
}

function resizeCanvas() {
  if (!canvasEl || !ctx) return;

  const rect = canvasEl.getBoundingClientRect();
  ctx.canvas.width = rect.width;
  ctx.canvas.height = rect.height;
}

export const renderCanvas = function renderCanvas() {
  cleanupCanvas();

  canvasEl = document.getElementById("hero-canvas") as HTMLCanvasElement | null;
  if (!canvasEl) return;

  const nextContext = canvasEl.getContext("2d");
  if (!nextContext) return;

  ctx = nextContext as CanvasContext;
  ctx.running = true;
  ctx.frame = 1;

  oscillator = new Oscillator({
    phase: Math.random() * 2 * Math.PI,
    amplitude: 85,
    frequency: 0.0015,
    offset: 285,
  });

  const handleFocus = () => {
    if (!ctx) return;

    if (!ctx.running) {
      ctx.running = true;
      render();
    }
  };

  const handleBlur = () => {
    if (ctx) {
      ctx.running = false;
    }
  };

  document.addEventListener("mousemove", onMousemove);
  window.addEventListener("resize", resizeCanvas);
  window.addEventListener("orientationchange", resizeCanvas);
  window.addEventListener("focus", handleFocus);
  window.addEventListener("blur", handleBlur);
  resizeCanvas();

  cleanupCanvasListeners = () => {
    document.removeEventListener("mousemove", onMousemove);

    if (mouseMoveHandler) {
      document.removeEventListener("mousemove", mouseMoveHandler);
      mouseMoveHandler = null;
    }

    window.removeEventListener("resize", resizeCanvas);
    window.removeEventListener("orientationchange", resizeCanvas);
    window.removeEventListener("focus", handleFocus);
    window.removeEventListener("blur", handleBlur);
  };

  return cleanupCanvas;
};

export const cleanupCanvas = function cleanupCanvas() {
  if (cleanupCanvasListeners) {
    cleanupCanvasListeners();
    cleanupCanvasListeners = null;
  }

  if (animationFrameId !== null) {
    window.cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
  }

  if (ctx) {
    ctx.running = false;
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  }

  canvasEl = null;
  oscillator = null;
  lines = [];
};
