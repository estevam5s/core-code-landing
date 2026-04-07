let animationFrameId = null;
let cleanupCanvasListeners = null;
let mouseMoveHandler = null;

function n(e) {
  this.init(e || {});
}
n.prototype = {
  init: function (config) {
    this.phase = config.phase || 0;
    this.offset = config.offset || 0;
    this.frequency = config.frequency || 0.001;
    this.amplitude = config.amplitude || 1;
  },
  update: function () {
    return (
      this.phase += this.frequency,
      e = this.offset + Math.sin(this.phase) * this.amplitude
    );
  },
  value: function () {
    return e;
  },
};

function Line(e) {
  this.init(e || {});
}

Line.prototype = {
  init: function (config) {
    this.spring = config.spring + 0.1 * Math.random() - 0.05;
    this.friction = E.friction + 0.01 * Math.random() - 0.005;
    this.nodes = [];
    for (let index = 0; index < E.size; index++) {
      const node = new Node();
      node.x = pos.x;
      node.y = pos.y;
      this.nodes.push(node);
    }
  },
  update: function () {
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
        node.vx += previousNode.vx * E.dampening;
        node.vy += previousNode.vy * E.dampening;
      }

      node.vx *= this.friction;
      node.vy *= this.friction;
      node.x += node.vx;
      node.y += node.vy;
      spring *= E.tension;
    }
  },
  draw: function () {
    let currentNode;
    let nextNode;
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
  },
};

// Track the canvas element for coordinate mapping
let canvasEl = null;

function onMousemove(event) {
  function o() {
    lines = [];
    for (let trailIndex = 0; trailIndex < E.trails; trailIndex++) {
      lines.push(new Line({ spring: 0.45 + (trailIndex / E.trails) * 0.025 }));
    }
  }
  function c(moveEvent) {
    // Always use clientX/Y and subtract the canvas bounding rect
    // so the effect is always perfectly under the cursor
    const rect = canvasEl
      ? canvasEl.getBoundingClientRect()
      : { left: 0, top: 0 };
    if (moveEvent.touches) {
      pos.x = moveEvent.touches[0].clientX - rect.left;
      pos.y = moveEvent.touches[0].clientY - rect.top;
    } else {
      pos.x = moveEvent.clientX - rect.left;
      pos.y = moveEvent.clientY - rect.top;
    }
  }
  document.removeEventListener("mousemove", onMousemove);
  mouseMoveHandler = c;
  document.addEventListener("mousemove", mouseMoveHandler);
  c(event);
  o();
  render();
}

function render() {
  if (ctx.running) {
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.globalCompositeOperation = "lighter";
    ctx.strokeStyle = "hsla(" + Math.round(f.update()) + ",100%,50%,0.025)";
    ctx.lineWidth = 10;
    for (let trailIndex = 0; trailIndex < E.trails; trailIndex++) {
      const line = lines[trailIndex];
      line.update();
      line.draw();
    }
    ctx.frame++;
    animationFrameId = window.requestAnimationFrame(render);
  }
}

function resizeCanvas() {
  if (!canvasEl) return;
  // Use the canvas element's actual rendered dimensions
  const rect = canvasEl.getBoundingClientRect();
  ctx.canvas.width = rect.width;
  ctx.canvas.height = rect.height;
}

let ctx;
let f;
let e = 0;
const pos = { x: 0, y: 0 };
let lines = [];
const E = {
  debug: true,
  friction: 0.5,
  trails: 80,
  size: 50,
  dampening: 0.025,
  tension: 0.99,
};

function Node() {
  this.x = 0;
  this.y = 0;
  this.vy = 0;
  this.vx = 0;
}

export const renderCanvas = function () {
  cleanupCanvas();
  canvasEl = document.getElementById("hero-canvas");
  if (!canvasEl) return;
  ctx = canvasEl.getContext("2d");
  ctx.running = true;
  ctx.frame = 1;
  f = new n({
    phase: Math.random() * 2 * Math.PI,
    amplitude: 85,
    frequency: 0.0015,
    offset: 285,
  });
  const handleFocus = () => {
    if (!ctx.running) {
      ctx.running = true;
      render();
    }
  };
  const handleBlur = () => {
    ctx.running = false;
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

export const cleanupCanvas = function () {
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
  lines = [];
};
