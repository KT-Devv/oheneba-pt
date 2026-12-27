import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import {
  COLS,
  DIFFICULTIES,
  MODES,
  ROWS,
  SnakeGame,
  speedFor,
  type Direction,
  type ModeKey,
} from '@/lib/snake';

const CELL = 20;
const PICKUP_COLOURS = { bonus: '#ffc72c', slow: '#2f80ed', ghost: '#9b9b9b', double: '#9b51e0' };

const KEYS: Record<string, Direction> = {
  ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right',
  w: 'up', s: 'down', a: 'left', d: 'right',
};

type Status = 'ready' | 'playing' | 'paused' | 'over';

const highKey = (mode: ModeKey) => `snake-high-${mode}`;

/** Browser storage can be blocked; the game still works without a saved score. */
function readHigh(mode: ModeKey) {
  try {
    return Number(localStorage.getItem(highKey(mode))) || 0;
  } catch {
    return 0;
  }
}

function saveHigh(mode: ModeKey, score: number) {
  try {
    localStorage.setItem(highKey(mode), String(score));
  } catch {
    // Not saved; nothing else depends on it.
  }
}

export const Snake: React.FC = () => {
  const [mode, setMode] = useState<ModeKey>('classic');
  const [speed, setSpeed] = useState<number>(DIFFICULTIES[0].speed);
  const [status, setStatus] = useState<Status>('ready');
  const [score, setScore] = useState(0);
  const [high, setHigh] = useState(() => readHigh('classic'));
  const gameRef = useRef(new SnakeGame('classic'));
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const touchRef = useRef<{ x: number; y: number }>();

  const draw = useCallback(() => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const game = gameRef.current;
    const square = ([x, y]: readonly number[], colour: string) => {
      ctx.fillStyle = colour;
      ctx.fillRect(x * CELL + 1, y * CELL + 1, CELL - 2, CELL - 2);
    };
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, COLS * CELL, ROWS * CELL);
    game.obstacles.forEach((cell) => square(cell.split(',').map(Number), '#14211d'));
    if (game.food) square(game.food, '#d63b3b');
    if (game.pickup) square(game.pickup.pos, PICKUP_COLOURS[game.pickup.kind]);
    game.snake.forEach((cell, i) => square(cell, i === 0 ? '#14211d' : '#006b57'));
  }, []);

  const restart = useCallback(
    (nextMode: ModeKey, nextStatus: Status) => {
      gameRef.current = new SnakeGame(nextMode);
      setScore(0);
      setHigh(readHigh(nextMode));
      setStatus(nextStatus);
      draw();
    },
    [draw],
  );

  useEffect(draw, [draw]);

  useEffect(() => {
    if (status !== 'playing') return;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const game = gameRef.current;
      const multiplier = game.effects.slow ? 0.6 : 1;
      const delay = 1000 / (speedFor(speed, game.score) * multiplier);
      timer = setTimeout(() => {
        game.step(delay);
        setScore(game.score);
        draw();
        if (game.alive) return tick();
        if (game.score > readHigh(mode)) {
          saveHigh(mode, game.score);
          setHigh(game.score);
        }
        setStatus('over');
      }, delay);
    };
    tick();
    return () => clearTimeout(timer);
  }, [status, speed, mode, draw]);

  const turn = useCallback((direction: Direction) => gameRef.current.queueTurn(direction), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const direction = KEYS[e.key.length === 1 ? e.key.toLowerCase() : e.key];
      if (direction && status === 'playing') {
        e.preventDefault();
        turn(direction);
      } else if (e.key === 'p' || e.key === 'Escape') {
        setStatus((s) => (s === 'playing' ? 'paused' : s === 'paused' ? 'playing' : s));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [status, turn]);

  const swipe = (e: React.TouchEvent) => {
    const start = touchRef.current;
    if (!start) return;
    const { clientX: x, clientY: y } = e.touches[0];
    const dx = x - start.x;
    const dy = y - start.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    touchRef.current = { x, y };
    turn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up');
  };

  const choice = (active: boolean) =>
    cn('border-2 border-ink px-4 py-2 font-semibold', active ? 'bg-ink text-mat' : 'bg-surface hover:bg-zone hover:text-[#14211d]');

  const action = status === 'playing' ? 'Pause' : status === 'paused' ? 'Resume' : status === 'over' ? 'Play again' : 'Start';

  return (
    <div className="page pb-28 pt-16 md:pt-24">
      <h1 className="type-display">Snake</h1>
      <p className="mt-6 max-w-[40rem] text-lg text-muted">
        A browser version of my Python game, with the same modes, speeds and pickups. Use the arrow keys or WASD, or
        swipe on the board. <Link to="/projects" className="link">Back to projects</Link>
      </p>

      <div className="mt-10 max-w-[600px]">
        <div role="group" aria-label="Mode" className="flex flex-wrap gap-2">
          {MODES.map((m) => (
            <button key={m.key} type="button" aria-pressed={mode === m.key} className={choice(mode === m.key)}
              onClick={(e) => { setMode(m.key); restart(m.key, 'ready'); e.currentTarget.blur(); }}>
              {m.label}
            </button>
          ))}
        </div>
        <p className="mt-2 text-muted">{MODES.find((m) => m.key === mode)?.blurb}</p>
        <div role="group" aria-label="Difficulty" className="mt-4 flex flex-wrap gap-2">
          {DIFFICULTIES.map((d) => (
            <button key={d.label} type="button" aria-pressed={speed === d.speed} className={choice(speed === d.speed)}
              onClick={(e) => { setSpeed(d.speed); e.currentTarget.blur(); }}>
              {d.label}
            </button>
          ))}
        </div>

        <p className="mt-6 flex justify-between font-semibold tabular-nums">
          <span>Score {score}</span>
          <span>Best {high}</span>
        </p>
        <canvas
          ref={canvasRef}
          width={COLS * CELL}
          height={ROWS * CELL}
          aria-label="Snake game board"
          className="mt-2 block w-full touch-none border-4 border-ink"
          onTouchStart={(e) => { touchRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
          onTouchMove={swipe}
        />
        <p role="status" className="mt-3 min-h-7 font-semibold">
          {status === 'over' ? `Game over. You scored ${score}.` : status === 'paused' ? 'Paused.' : ''}
        </p>
        <button type="button" className="btn mt-2 w-full sm:w-auto"
          onClick={(e) => {
            e.currentTarget.blur();
            if (status === 'playing') setStatus('paused');
            else if (status === 'over') restart(mode, 'playing');
            else setStatus('playing');
          }}>
          {action}
        </button>
        <p className="mt-6 text-base text-muted">
          Pickups: yellow gives bonus points, blue slows you down, grey lets you pass through walls and yourself, purple
          doubles your score.
        </p>
      </div>
    </div>
  );
};
