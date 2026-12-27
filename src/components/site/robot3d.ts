/**
 * A small 3D competition robot, drawn on a 2D canvas.
 * Robot space: x forward, y to its right, z up, in units where the robot is about 44 wide.
 */

type V3 = [number, number, number];

interface Face {
  pts: V3[];
  normal: V3;
  colour: string;
}

interface Part {
  faces: Face[];
  /** Flat details painted straight after the part they sit on. */
  decals?: Face[];
}

export interface Pose {
  heading: number;
  leftWheel: number;
  rightWheel: number;
}

/** Camera tilt away from straight down, so the sides of the robot show. */
const TILT = (38 * Math.PI) / 180;
const SIN = Math.sin(TILT);
const COS = Math.cos(TILT);

const WHITE = '#e9ebea';
const GREY = '#9aa1a5';
const DARK = '#4a5054';
const BLACK = '#1d1f21';
const RED = '#c8281e';
const YELLOW = '#f2b90f';

function box(cx: number, cy: number, cz: number, lx: number, ly: number, lz: number, colour: string): Part {
  const x = [cx - lx / 2, cx + lx / 2];
  const y = [cy - ly / 2, cy + ly / 2];
  const z = [cz - lz / 2, cz + lz / 2];
  const p = (i: number, j: number, k: number): V3 => [x[i], y[j], z[k]];
  return {
    faces: [
      { normal: [0, 0, 1], colour, pts: [p(0, 0, 1), p(1, 0, 1), p(1, 1, 1), p(0, 1, 1)] },
      { normal: [1, 0, 0], colour, pts: [p(1, 0, 0), p(1, 1, 0), p(1, 1, 1), p(1, 0, 1)] },
      { normal: [-1, 0, 0], colour, pts: [p(0, 0, 0), p(0, 0, 1), p(0, 1, 1), p(0, 1, 0)] },
      { normal: [0, 1, 0], colour, pts: [p(0, 1, 0), p(0, 1, 1), p(1, 1, 1), p(1, 1, 0)] },
      { normal: [0, -1, 0], colour, pts: [p(0, 0, 0), p(1, 0, 0), p(1, 0, 1), p(0, 0, 1)] },
    ],
  };
}

/** A flat rectangle lying on a horizontal surface. */
const plate = (cx: number, cy: number, z: number, lx: number, ly: number, colour: string): Face => ({
  normal: [0, 0, 1],
  colour,
  pts: [
    [cx - lx / 2, cy - ly / 2, z],
    [cx + lx / 2, cy - ly / 2, z],
    [cx + lx / 2, cy + ly / 2, z],
    [cx - lx / 2, cy + ly / 2, z],
  ],
});

/** A wheel with its axle across the robot. `spin` turns the hub spokes and tread. */
function wheel(cx: number, cy: number, radius: number, width: number, spin: number): Part {
  const sides = 20;
  const outer = Math.sign(cy);
  const ring = (y: number, r: number, i: number): V3 => {
    const a = spin + (i / sides) * Math.PI * 2;
    return [cx + Math.cos(a) * r, y, radius + Math.sin(a) * r];
  };
  const inner = cy - (outer * width) / 2;
  const face = cy + (outer * width) / 2;
  const faces: Face[] = [];
  for (let i = 0; i < sides; i++) {
    const mid = spin + ((i + 0.5) / sides) * Math.PI * 2;
    faces.push({
      normal: [Math.cos(mid), 0, Math.sin(mid)],
      colour: i % 2 ? BLACK : '#34383b',
      pts: [ring(inner, radius, i), ring(inner, radius, i + 1), ring(face, radius, i + 1), ring(face, radius, i)],
    });
  }
  const disc = (r: number, offset: number, colour: string): Face => ({
    normal: [0, outer, 0],
    colour,
    pts: Array.from({ length: sides }, (_, i) => ring(face + outer * offset, r, i)),
  });
  const spokes = [0, 1, 2].map((n): Face => {
    const i = (n * sides) / 3;
    return {
      normal: [0, outer, 0],
      colour: DARK,
      pts: [ring(face + outer * 0.2, 1, i + 5), ring(face + outer * 0.2, radius * 0.55, i), ring(face + outer * 0.2, 1, i - 5)],
    };
  });
  faces.push(disc(radius, 0, BLACK));
  return { faces, decals: [disc(radius * 0.62, 0.1, GREY), ...spokes] };
}

function parts(pose: Pose): Part[] {
  const brick = box(-3, 0, 19, 26, 22, 9, WHITE);
  brick.decals = [
    plate(-12, 0, 23.6, 8, 22, GREY),
    plate(2, 0, 23.6, 12, 16, DARK),
    plate(2, 0, 23.7, 10, 14, '#8fb3a6'),
    plate(-9, 0, 23.8, 4, 4, DARK),
    plate(-9, -5.5, 23.8, 3, 4, BLACK),
    plate(-9, 5.5, 23.8, 3, 4, BLACK),
    plate(-14, -8, 23.8, 3, 3, RED),
  ];
  return [
    box(-1, 0, 10, 34, 20, 7, GREY),
    wheel(4, -17, 11, 9, pose.leftWheel),
    wheel(4, 17, 11, 9, pose.rightWheel),
    box(-17, 0, 4, 6, 6, 6, DARK),
    box(4, -11, 13, 14, 3, 8, WHITE),
    box(4, 11, 13, 14, 3, 8, WHITE),
    brick,
    box(-17, 0, 14, 4, 26, 5, YELLOW),
    box(14, 0, 16, 5, 24, 4, RED),
    // Colour sensor, held just above the line.
    box(19, 0, 10, 4, 3, 12, DARK),
    box(21, 0, 5, 7, 8, 6, BLACK),
    // Front arms.
    box(22, -12, 15, 18, 2.5, 2.5, BLACK),
    box(22, 12, 15, 18, 2.5, 2.5, BLACK),
    box(31, -12, 15, 3, 3, 3, RED),
    box(31, 12, 15, 3, 3, 3, RED),
  ];
}

const CABLES: V3[][] = [
  [[-15, -7, 21], [-24, -16, 26], [-4, -20, 30], [4, -12, 17]],
  [[-15, 7, 21], [-24, 16, 26], [-4, 20, 30], [4, 12, 17]],
  [[10, 3, 22], [20, 8, 30], [27, 4, 20], [21, 1, 8]],
];

function shade(hex: string, light: number) {
  const n = parseInt(hex.slice(1), 16);
  const channel = (shift: number) => Math.min(255, Math.round(((n >> shift) & 255) * light));
  return `rgb(${channel(16)} ${channel(8)} ${channel(0)})`;
}

/** Draws the robot with the centre of its footprint at (0, 0) of the current transform. */
export function drawRobot(ctx: CanvasRenderingContext2D, pose: Pose) {
  const cos = Math.cos(pose.heading);
  const sin = Math.sin(pose.heading);
  const turn = ([x, y, z]: V3): V3 => [x * cos - y * sin, x * sin + y * cos, z];
  const project = (p: V3): [number, number] => {
    const [x, y, z] = turn(p);
    return [x, y * COS - z * SIN];
  };
  const depth = (p: V3) => {
    const [, y, z] = turn(p);
    return y * SIN + z * COS;
  };
  const centre = (part: Part) => {
    const pts = part.faces.flatMap((f) => f.pts);
    return pts.reduce((sum, p) => sum + depth(p), 0) / pts.length;
  };

  const paint = (face: Face) => {
    const [nx, ny, nz] = turn(face.normal);
    if (ny * SIN + nz * COS <= 0.001) return;
    // Light from above and slightly to the upper left of the page.
    const light = 0.62 + 0.42 * Math.max(0, -0.35 * nx - 0.3 * ny + 0.89 * nz);
    ctx.beginPath();
    face.pts.forEach((p, i) => {
      const [x, y] = project(p);
      if (i) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = ctx.strokeStyle = shade(face.colour, light);
    ctx.lineWidth = 0.35;
    ctx.fill();
    ctx.stroke();
  };

  // Soft shadow on the mat.
  const shadow = ctx.createRadialGradient(3, 3, 6, 3, 3, 32);
  shadow.addColorStop(0, 'rgb(20 33 29 / 0.45)');
  shadow.addColorStop(1, 'rgb(20 33 29 / 0)');
  ctx.fillStyle = shadow;
  ctx.beginPath();
  ctx.arc(3, 3, 32, 0, Math.PI * 2);
  ctx.fill();

  // The sensor's light on the line.
  const [lx, ly] = project([22, 0, 0]);
  ctx.fillStyle = 'rgb(255 60 40 / 0.75)';
  ctx.beginPath();
  ctx.ellipse(lx, ly, 3.5, 3.5 * COS, 0, 0, Math.PI * 2);
  ctx.fill();

  parts(pose)
    .map((part) => ({ part, z: centre(part) }))
    .sort((a, b) => a.z - b.z)
    .forEach(({ part }) => {
      part.faces.forEach(paint);
      part.decals?.forEach(paint);
    });

  ctx.strokeStyle = BLACK;
  ctx.lineWidth = 1.8;
  ctx.lineCap = 'round';
  CABLES.forEach((cable) => {
    const [a, b, c, d] = cable.map(project);
    ctx.beginPath();
    ctx.moveTo(...a);
    ctx.bezierCurveTo(...b, ...c, ...d);
    ctx.stroke();
  });
}
