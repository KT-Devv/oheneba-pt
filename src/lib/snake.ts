/** Game rules ported from snake_game/engine.py and maps.py in github.com/KT-Devv/Snake_game. */

export const COLS = 30;
export const ROWS = 20;

export type Direction = 'up' | 'down' | 'left' | 'right';
export type ModeKey = 'classic' | 'wrap' | 'obstacles' | 'levels';
export type PickupKind = 'bonus' | 'slow' | 'ghost' | 'double';
export type Cell = [number, number];

const VECTORS: Record<Direction, Cell> = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const OPPOSITE: Record<Direction, Direction> = { up: 'down', down: 'up', left: 'right', right: 'left' };

export const DIFFICULTIES = [
  { label: 'Easy', speed: 10 },
  { label: 'Medium', speed: 15 },
  { label: 'Hard', speed: 20 },
] as const;

export const MODES: { key: ModeKey; label: string; blurb: string }[] = [
  { key: 'classic', label: 'Classic', blurb: 'Walls are deadly. Eat, grow, survive.' },
  { key: 'wrap', label: 'Wrap', blurb: 'The edges loop around to the other side.' },
  { key: 'obstacles', label: 'Obstacles', blurb: 'New walls appear as you eat.' },
  { key: 'levels', label: 'Levels', blurb: 'Clear hand-made maps, one after another.' },
];

const PICKUP_WEIGHTS: [PickupKind, number][] = [['bonus', 5], ['slow', 2], ['ghost', 2], ['double', 2]];
const EFFECT_MS = { slow: 6000, ghost: 5000, double: 8000 };
const PICKUP_LIFETIME_MS = 5000;
const PICKUP_COOLDOWN_MS = 10000;
const PICKUP_SPAWN_CHANCE = 0.06;
const BONUS_POINTS = 3;
const OBSTACLE_EVERY = 4;
const MAX_OBSTACLE_CELLS = 48;
const FOODS_PER_LEVEL = 8;

/** One extra move per second every 5 points, up to 8. */
export const speedFor = (base: number, score: number) => base + Math.min(Math.floor(score / 5), 8);

const key = (x: number, y: number) => `${x},${y}`;

const hline = (x0: number, x1: number, y: number): Cell[] =>
  Array.from({ length: x1 - x0 + 1 }, (_, i) => [x0 + i, y]);
const vline = (x: number, y0: number, y1: number): Cell[] =>
  Array.from({ length: y1 - y0 + 1 }, (_, i) => [x, y0 + i]);
const block = (x: number, y: number): Cell[] => [[x, y], [x + 1, y], [x, y + 1], [x + 1, y + 1]];

const DOORS = new Set(['14,4', '15,4', '14,15', '15,15', '8,9', '8,10', '21,9', '21,10']);

const LEVELS: Cell[][] = [
  [],
  ([[5, 3], [23, 3], [5, 15], [23, 15], [14, 5], [14, 13]] as Cell[]).flatMap(([x, y]) => block(x, y)),
  [...hline(5, 24, 5), ...hline(5, 24, 14)],
  [...vline(15, 1, 7), ...vline(15, 12, 18), ...hline(2, 9, 10), ...hline(21, 28, 10)],
  [...hline(8, 21, 4), ...hline(8, 21, 15), ...vline(8, 4, 15), ...vline(21, 4, 15)].filter(
    ([x, y]) => !DOORS.has(key(x, y)),
  ),
  [...vline(7, 0, 13), ...vline(23, 6, 19), ...hline(12, 20, 3), ...hline(12, 20, 16)],
];

const levelCells = (level: number) => new Set(LEVELS[(level - 1) % LEVELS.length].map(([x, y]) => key(x, y)));

const same = (a: Cell, b: Cell) => a[0] === b[0] && a[1] === b[1];

export class SnakeGame {
  snake: Cell[] = [];
  food: Cell | null = null;
  pickup: { kind: PickupKind; pos: Cell; leftMs: number } | null = null;
  effects: Partial<Record<'slow' | 'ghost' | 'double', number>> = {};
  obstacles = new Set<string>();
  score = 0;
  alive = true;
  private foodsEaten = 0;
  private level = 1;
  private cooldown = PICKUP_COOLDOWN_MS;
  private direction: Direction = 'right';
  private turns: Direction[] = [];
  private growth = 0;

  constructor(private mode: ModeKey) {
    if (mode === 'levels') this.obstacles = levelCells(1);
    this.spawnSnake();
    this.food = this.freeCell();
  }

  private spawnSnake() {
    const x = COLS / 2;
    const y = ROWS / 2;
    this.snake = [[x, y], [x - 1, y], [x - 2, y]];
    this.direction = 'right';
    this.turns = [];
    this.growth = 0;
  }

  /** Buffers up to three turns so quick taps are not lost. Reversals are ignored. */
  queueTurn(direction: Direction) {
    const last = this.turns[this.turns.length - 1] ?? this.direction;
    if (direction !== last && direction !== OPPOSITE[last] && this.turns.length < 3) this.turns.push(direction);
  }

  step(dtMs: number) {
    if (!this.alive) return;
    this.direction = this.turns.shift() ?? this.direction;
    const [dx, dy] = VECTORS[this.direction];
    let x = this.snake[0][0] + dx;
    let y = this.snake[0][1] + dy;
    if (this.mode === 'wrap') {
      x = (x + COLS) % COLS;
      y = (y + ROWS) % ROWS;
    } else if (x < 0 || x >= COLS || y < 0 || y >= ROWS) {
      this.alive = false;
      return;
    }
    const head: Cell = [x, y];
    const pickup = this.pickup && same(this.pickup.pos, head) ? this.pickup : null;
    const eats = !!this.food && same(this.food, head);
    const grows = this.growth > 0 || eats || pickup?.kind === 'bonus';

    if (!this.effects.ghost) {
      // The tail moves away this step unless the snake is growing.
      const body = grows ? this.snake : this.snake.slice(0, -1);
      if (body.some((c) => same(c, head)) || this.obstacles.has(key(x, y))) {
        this.alive = false;
        return;
      }
    }

    const multiplier = this.effects.double ? 2 : 1;
    if (eats) {
      this.score += multiplier;
      this.growth += 1;
      this.foodsEaten += 1;
    }
    if (pickup) {
      this.clearPickup();
      if (pickup.kind === 'bonus') {
        this.score += BONUS_POINTS * multiplier;
        this.growth += BONUS_POINTS;
      } else {
        this.effects[pickup.kind] = EFFECT_MS[pickup.kind];
      }
    }

    this.snake.unshift(head);
    if (this.growth > 0) this.growth -= 1;
    else this.snake.pop();

    if (eats) {
      if (this.mode === 'levels' && this.foodsEaten % FOODS_PER_LEVEL === 0) {
        this.nextLevel();
        return;
      }
      this.food = null;
      this.food = this.freeCell();
      if (!this.food) {
        this.alive = false;
        return;
      }
      if (this.mode === 'obstacles' && this.foodsEaten % OBSTACLE_EVERY === 0) this.addObstacle();
    }
    this.tickTimers(dtMs);
  }

  private nextLevel() {
    this.level += 1;
    this.obstacles = levelCells(this.level);
    this.clearPickup();
    this.effects = {};
    this.spawnSnake();
    this.food = null;
    this.food = this.freeCell();
  }

  private clearPickup() {
    this.pickup = null;
    this.cooldown = PICKUP_COOLDOWN_MS;
  }

  private tickTimers(dtMs: number) {
    (Object.keys(this.effects) as (keyof SnakeGame['effects'])[]).forEach((kind) => {
      const left = this.effects[kind]! - dtMs;
      if (left > 0) this.effects[kind] = left;
      // Keep ghost on while the head is inside a wall or the body.
      else if (kind === 'ghost' && this.headOverlaps()) this.effects[kind] = 1;
      else delete this.effects[kind];
    });
    if (this.pickup) {
      this.pickup.leftMs -= dtMs;
      if (this.pickup.leftMs <= 0) this.clearPickup();
      return;
    }
    this.cooldown -= dtMs;
    if (this.cooldown > 0 || Math.random() >= PICKUP_SPAWN_CHANCE) return;
    const pos = this.freeCell();
    if (!pos) return;
    let roll = Math.random() * PICKUP_WEIGHTS.reduce((sum, [, w]) => sum + w, 0);
    const [kind] = PICKUP_WEIGHTS.find(([, w]) => (roll -= w) < 0) ?? PICKUP_WEIGHTS[0];
    this.pickup = { kind, pos, leftMs: PICKUP_LIFETIME_MS };
  }

  private headOverlaps() {
    const [head, ...body] = this.snake;
    return this.obstacles.has(key(...head)) || body.some((c) => same(c, head));
  }

  /** Adds a short wall away from the player, never splitting the open space. */
  private addObstacle() {
    if (this.obstacles.size + 3 > MAX_OBSTACLE_CELLS) return;
    const occupied = new Set([...this.obstacles, ...this.snake.map((c) => key(...c))]);
    if (this.food) occupied.add(key(...this.food));
    if (this.pickup) occupied.add(key(...this.pickup.pos));
    const [hx, hy] = this.snake[0];
    for (let attempt = 0; attempt < 60; attempt++) {
      const length = Math.random() < 0.5 ? 2 : 3;
      const horizontal = Math.random() < 0.5;
      const x = Math.floor(Math.random() * (COLS - (horizontal ? length - 1 : 0)));
      const y = Math.floor(Math.random() * (ROWS - (horizontal ? 0 : length - 1)));
      const cells = horizontal ? hline(x, x + length - 1, y) : vline(x, y, y + length - 1);
      if (cells.some(([cx, cy]) => occupied.has(key(cx, cy)) || Math.abs(cx - hx) + Math.abs(cy - hy) <= 5)) continue;
      const walls = new Set([...this.obstacles, ...cells.map((c) => key(...c))]);
      if (connected(walls)) {
        this.obstacles = walls;
        return;
      }
    }
  }

  private freeCell(): Cell | null {
    const taken = new Set([...this.obstacles, ...this.snake.map((c) => key(...c))]);
    if (this.food) taken.add(key(...this.food));
    if (this.pickup) taken.add(key(...this.pickup.pos));
    const free: Cell[] = [];
    for (let x = 0; x < COLS; x++) {
      for (let y = 0; y < ROWS; y++) if (!taken.has(key(x, y))) free.push([x, y]);
    }
    return free.length ? free[Math.floor(Math.random() * free.length)] : null;
  }
}

/** True when every open cell can still be reached from every other. */
function connected(walls: Set<string>) {
  let start: Cell | undefined;
  for (let x = 0; x < COLS && !start; x++) {
    for (let y = 0; y < ROWS && !start; y++) if (!walls.has(key(x, y))) start = [x, y];
  }
  if (!start) return false;
  const seen = new Set([key(...start)]);
  const stack = [start];
  while (stack.length) {
    const [x, y] = stack.pop()!;
    for (const [dx, dy] of Object.values(VECTORS)) {
      const nx = x + dx;
      const ny = y + dy;
      const k = key(nx, ny);
      if (nx >= 0 && nx < COLS && ny >= 0 && ny < ROWS && !walls.has(k) && !seen.has(k)) {
        seen.add(k);
        stack.push([nx, ny]);
      }
    }
  }
  return seen.size === COLS * ROWS - walls.size;
}
