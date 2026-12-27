import { useEffect, useRef, useState, type RefObject } from 'react';
import { drawRobot } from './robot3d';

interface Track {
  d: string;
  /** The last stretch, inside the yellow finish area. */
  end: string;
  width: number;
  height: number;
  /** Base size in px; the line width is derived from it. */
  robot: number;
}

/** Driving speed along the line, in px per second. */
const SPEED = 170;
/** Canvas side in robot units; big enough for the robot at any heading. */
const VIEW = 96;

/** Same breakpoints as `.wrap`, so the line always runs in the page margin. */
function gutters(width: number) {
  if (width < 768) return { left: 18, right: width - 15, robot: 24 };
  const margin = Math.max(80, (width - 1120) / 2);
  return { left: margin - 42, right: width - margin + 42, robot: 46 };
}

/**
 * The black line of a robotics competition mat, drawn down the page margins.
 * It starts at `[data-track="start"]`, crosses the page at the top of every
 * `[data-track="cross"]` element and stops at `[data-track="finish"]`. A small
 * robot follows it to wherever the reader has scrolled.
 */
export function LineTrack({ container }: { container: RefObject<HTMLDivElement> }) {
  const [track, setTrack] = useState<Track | null>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const robotRef = useRef<HTMLCanvasElement>(null);
  /** Distance driven, kept when the page is measured again. */
  const drivenRef = useRef(0);

  useEffect(() => {
    const root = container.current;
    if (!root) return;

    const measure = () => {
      const box = root.getBoundingClientRect();
      const width = root.clientWidth;
      const topOf = (el: Element) => el.getBoundingClientRect().top - box.top;
      const start = root.querySelector('[data-track="start"]');
      const finish = root.querySelector('[data-track="finish"]');
      if (!start || !finish) return;

      const { left, right, robot } = gutters(width);
      const r = robot * 0.8;
      let x = left;
      let d = `M ${x} ${topOf(start) + robot}`;
      root.querySelectorAll('[data-track="cross"]').forEach((el) => {
        const y = topOf(el);
        const next = x === left ? right : left;
        const dir = Math.sign(next - x);
        d += ` V ${y - r} Q ${x} ${y} ${x + dir * r} ${y} H ${next - dir * r} Q ${next} ${y} ${next} ${y + r}`;
        x = next;
      });
      d += ` V ${topOf(finish) + robot * 1.6}`;
      const end = `M ${x} ${topOf(finish)} V ${topOf(finish) + robot * 1.6}`;
      setTrack({ d, end, width, height: root.scrollHeight, robot });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    void document.fonts?.ready.then(measure);
    return () => observer.disconnect();
  }, [container]);

  useEffect(() => {
    const path = pathRef.current;
    const canvas = robotRef.current;
    const ctx = canvas?.getContext('2d');
    const root = container.current;
    if (!track || !path || !canvas || !ctx || !root) return;

    const total = path.getTotalLength();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    // On phones the robot has to fit in the narrow margin.
    const scale = track.robot < 30 ? 0.6 : 1.2;
    const size = VIEW * scale;
    const ratio = window.devicePixelRatio || 1;
    canvas.width = canvas.height = size * ratio;
    canvas.style.width = canvas.style.height = `${size}px`;

    // The line only ever goes down or across, so y grows with length.
    const lengthAt = (y: number) => {
      let lo = 0;
      let hi = total;
      for (let i = 0; i < 18; i++) {
        const mid = (lo + hi) / 2;
        if (path.getPointAtLength(mid).y < y) lo = mid;
        else hi = mid;
      }
      return hi;
    };

    const rootTop = () => root.getBoundingClientRect().top;
    const target = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY < 8) return 0;
      if (window.scrollY > scrollable - 8) return total;
      // Aim low on the screen, so a crossing is still in view while the robot drives it.
      return lengthAt(window.innerHeight * 0.75 - rootTop());
    };

    const point = (s: number) => path.getPointAtLength(Math.max(0, Math.min(total, s)));
    /** Direction of the line, looking a little to each side so corners are steered smoothly. */
    const headingAt = (s: number) => {
      const reach = 30;
      const from = Math.max(0, Math.min(total - reach, s - reach / 2));
      const a = point(from);
      const b = point(from + reach);
      return Math.atan2(b.y - a.y, b.x - a.x);
    };

    let driven = Math.min(total, drivenRef.current);
    let heading = headingAt(driven);
    let leftWheel = 0;
    let rightWheel = 0;
    let velocity = 0;
    let last = 0;
    let frame = 0;

    const draw = () => {
      const at = point(driven);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, size, size);
      ctx.setTransform(ratio * scale, 0, 0, ratio * scale, (size * ratio) / 2, (size * ratio) / 2);
      drawRobot(ctx, { heading, leftWheel, rightWheel });
      canvas.style.transform = `translate(${at.x - size / 2}px, ${at.y - size / 2}px)`;
    };

    const step = (time: number) => {
      const dt = Math.min(0.05, last ? (time - last) / 1000 : 0.016);
      last = time;
      const goal = target();

      if (reduced.matches) driven = goal;
      else {
        // Left far behind by a fast scroll: rejoin the line just outside the screen.
        const y = point(driven).y + rootTop();
        if (y < -120 && goal > driven) driven = Math.max(driven, lengthAt(-60 - rootTop()));
        if (y > window.innerHeight + 120 && goal < driven) {
          driven = Math.min(driven, lengthAt(window.innerHeight + 60 - rootTop()));
        }
      }

      const gap = goal - driven;
      // Accelerate gently and slow down on arrival; reversing is allowed.
      const wanted = Math.sign(gap) * Math.min(SPEED, Math.abs(gap) * 2);
      velocity += Math.max(-420 * dt, Math.min(420 * dt, wanted - velocity));
      const move = Math.abs(velocity * dt) > Math.abs(gap) ? gap : velocity * dt;
      driven += move;
      drivenRef.current = driven;

      // A sensor-guided robot keeps correcting from side to side.
      const weave = reduced.matches ? 0 : Math.sin(driven / 11) * 0.055 * Math.min(1, Math.abs(velocity) / 50);
      const next = headingAt(driven) + weave;
      const turned = Math.atan2(Math.sin(next - heading), Math.cos(next - heading));
      heading = next;
      // Differential drive: the outer wheel rolls further in a turn.
      leftWheel -= (move / scale + turned * 17) / 11;
      rightWheel -= (move / scale - turned * 17) / 11;
      draw();

      if (Math.abs(goal - driven) < 0.5 && Math.abs(velocity) < 2) {
        velocity = 0;
        last = 0;
        frame = 0;
        return;
      }
      frame = requestAnimationFrame(step);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };

    draw();
    wake();
    window.addEventListener('scroll', wake, { passive: true });
    return () => {
      window.removeEventListener('scroll', wake);
      cancelAnimationFrame(frame);
    };
  }, [track, container]);

  if (!track) return null;

  return (
    <>
      <svg
        aria-hidden="true"
        width={track.width}
        height={track.height}
        className="pointer-events-none absolute left-0 top-0 z-10"
      >
        <path ref={pathRef} d={track.d} fill="none" strokeWidth={track.robot * 0.26} style={{ stroke: 'rgb(var(--ink))' }} />
        {/* Stays dark on yellow in both themes. */}
        <path d={track.end} fill="none" stroke="#14211d" strokeWidth={track.robot * 0.26} />
      </svg>
      <canvas ref={robotRef} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-20" />
    </>
  );
}
