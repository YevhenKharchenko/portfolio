const grid = {
  spacing: 7,
  rows: 14,
  perspective: 0.09,
  radius: 0.83,
  opacity: 0.78,
  edgeFade: 0.055,
};

const profile = {
  valley: 0.51,
  left: 0.085,
  right: 1.1,
  rise: 0.65,
  valleyHeight: 36,
  depth: 0.4,
  twist: 3.5 * Math.PI,
  accent: 0.91,
  warmth: 1,
};

// Quantize the silver-to-accent blend so most points reuse the same fill.
const colors = Array.from({ length: 33 }, (_, index) => {
  const heat = index / 32;
  return `rgb(${220 + 35 * heat} ${224 - 117 * heat} ${231 - 178 * heat})`;
});

function smooth(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

const influence = { width: 132, height: 96, displacement: 22 };

type Point = {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  heat: number;
  reflectivity: number;
  travel: number;
};

function distanceSquared(point: Point, x: number, y: number) {
  const dx = (point.x - x) / influence.width;
  const dy = (point.y - y) / influence.height;
  return dx * dx + dy * dy;
}

export function createHeroSurface(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
) {
  const points: Point[] = [];
  const wide = smooth((width - 480) / 720);
  const rows = Math.round(6 + (grid.rows - 6) * wide);
  const columns = Math.ceil(width / (5 + (grid.spacing - 5) * wide));
  const bottom = Math.min(profile.valleyHeight, height * (0.36 - 0.23 * wide));
  const rise = height * (0.33 + (profile.rise - 0.33) * wide);
  const depth = height * (0.32 + (profile.depth - 0.32) * wide);
  const waist = 0.46 - 0.22 * wide;
  const mobile = 1 - smooth((width - 480) / 288);
  const edgeWidth = grid.edgeFade + 0.045 * mobile;

  for (let row = 1 - rows; row < rows; row++) {
    // Project each row about the center, spreading the foreground points.
    const t = row / rows;
    const scale = 1 / (1 - grid.perspective * t);
    const z = t * scale;
    const extent = Math.ceil(columns / (2 * scale));
    const fade =
      smooth(1 - Math.abs(t)) * (t < 0 ? scale : 1 + 0.27 * wide * t);
    const ridge = Math.exp(-45 * t * t);
    const reflectivity = 0.43 + 0.43 * smooth(1 - 2 * Math.abs(t));
    const drift = 0.001 * Math.sin(5 * t);
    const fold = z * z * (t < 0 ? 0.12 : 0.93);

    for (let column = -extent; column <= extent; column++) {
      const u = column / columns;
      const x = 0.5 + u * scale + drift;
      if (x < 0 || x > 1) continue;

      const offset = u + 0.5 - profile.valley;
      const crest = offset < 0 ? profile.left : profile.right;
      const phase = (Math.PI * offset) / (crest - profile.valley);
      const lift = ((1 - Math.cos(phase)) / 2) ** (offset < 0 ? 1.75 : 1.2);
      const elevation = lift * rise * (offset < 0 ? 0.86 : 1);

      // Compress the far rows at the crests and flatten the central band.
      const twist = Math.sin(profile.twist * x);
      const spread = waist + lift * (1 - waist + 0.08 * twist);
      // Roll the slopes gently with depth, tapering off at the valley and crests.
      const roll = wide * lift * (1 - lift) * Math.sin(2 * profile.twist * x);
      const bend = z * (1 - lift * 0.72 + 0.62 * roll) + fold * lift;
      const y = height - bottom - elevation + depth * spread * bend;
      if (y <= 0 || y >= height) continue;

      const distance = (x - profile.accent) / 0.105;
      const reflection = t + 0.1;
      const heat =
        profile.warmth *
        Math.exp(-distance * distance - (14 - 4 * mobile) * reflection ** 2);
      const edge = smooth(Math.min(x, 1 - x) / edgeWidth);
      const contrast = 0.34 + 0.48 * lift + heat * 0.76 + 0.29 * ridge;
      const alpha =
        Math.min(1, grid.opacity * fade * contrast) *
        (edge + 0.28 * (1 - mobile) * (1 - edge)) *
        smooth((height - y) / bottom);
      points.push({
        x: x * width,
        y,
        radius: grid.radius * scale * (0.9 + 0.26 * heat + 0.07 * ridge),
        alpha,
        heat,
        reflectivity,
        // Keep the lower rows in order and inside the canvas as they compress.
        travel: Math.min(influence.displacement, (height - y) * 0.36),
      });
    }
  }

  function near(x: number, y: number) {
    return (
      y > -influence.height &&
      points.some(
        (point) => point.alpha > 0.05 && distanceSquared(point, x, y) < 1,
      )
    );
  }

  // Redraw the previous and current footprint together. Align the clip with
  // backing pixels so fractional device scales cannot leave a seam.
  const pixelScale = context.canvas.width / width;
  let initialized = false;
  let previousX: number | undefined;
  function draw(x = 0, y = 0, strength = 0) {
    let left = 0;
    let right = width;
    const partial = initialized && strength > 0;
    if (partial) {
      const padding = influence.width + 2;
      left =
        Math.floor((Math.min(previousX ?? x, x) - padding) * pixelScale) /
        pixelScale;
      right =
        Math.ceil((Math.max(previousX ?? x, x) + padding) * pixelScale) /
        pixelScale;
      context.save();
      context.beginPath();
      context.rect(left, 0, right - left, height);
      context.clip();
    }
    previousX = strength ? x : undefined;
    context.clearRect(0, 0, width, height);
    for (const point of points) {
      if (point.x < left - 2 || point.x > right + 2) continue;
      let offset = 0;
      let light = 0;
      if (strength && Math.abs(point.x - x) < influence.width) {
        const distance = distanceSquared(point, x, y);
        const falloff = Math.max(0, 1 - distance);
        offset = strength * point.travel * falloff ** 3;
        // A narrower reflection follows the ridge inside the deformed area.
        light =
          strength * point.reflectivity * Math.max(0, 1 - 1.65 * distance) ** 2;
      }
      const heat = point.heat + (1 - point.heat) * light;
      context.globalAlpha = point.alpha * (1 + light * (1 - point.alpha));
      context.fillStyle = colors[Math.round(heat * 32)];
      context.beginPath();
      context.arc(point.x, point.y + offset, point.radius, 0, 2 * Math.PI);
      context.fill();
    }
    if (partial) context.restore();
    initialized = true;
  }

  return { near, draw };
}
