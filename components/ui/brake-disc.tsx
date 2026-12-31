"use client";

import { useEffect, useRef } from "react";

/** Speeds are in degrees per millisecond. */
const MAX_SPEED = 1.4;
const TAP_SPEED = 0.9;
const HOVER_SPEED = 0.16;
const STOP_SPEED = 0.004;
/** Time for the disc to lose about two thirds of its speed. */
const COAST_MS = 850;
const TAP_DISTANCE_PX = 6;

const CENTER = 200;
const round = (value: number) => Math.round(value * 10) / 10;
const point = (radius: number, degrees: number) => ({
  cx: round(CENTER + radius * Math.cos((degrees * Math.PI) / 180)),
  cy: round(CENTER + radius * Math.sin((degrees * Math.PI) / 180)),
});

const HOLES = Array.from({ length: 12 }, (_, i) => i * 30).flatMap((angle) => [
  point(179, angle),
  point(154, angle + 9),
  point(129, angle + 18),
]);
const BOLTS = Array.from({ length: 5 }, (_, i) => point(62, i * 72 - 90));

const at = (radius: number, degrees: number) => {
  const { cx, cy } = point(radius, degrees);
  return `${cx} ${cy}`;
};
const CALIPER = `M${at(206, -80)}A206 206 0 0 1 ${at(206, -10)}L${at(122, -10)}A122 122 0 0 0 ${at(122, -80)}Z`;
const CALIPER_GROOVE = `M${at(178, -74)}A178 178 0 0 1 ${at(178, -16)}`;

const clampSpeed = (speed: number) => Math.max(-MAX_SPEED, Math.min(MAX_SPEED, speed));
const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The 0 of the 404: a brake disc to flick, tap or spin from the keyboard. */
export const BrakeDisc = ({ label }: { label: string }) => {
  const rotor = useRef<SVGSVGElement>(null);
  const motion = useRef({ angle: 0, speed: 0, frame: 0 });
  const drag = useRef<{ angle: number; time: number; x: number; y: number; moved: boolean } | null>(
    null
  );
  /** A drag also ends in a click, which must not add a second push. */
  const suppressClick = useRef(false);

  useEffect(() => {
    const state = motion.current;
    return () => cancelAnimationFrame(state.frame);
  }, []);

  const turn = (degrees: number) => {
    motion.current.angle = (motion.current.angle + degrees) % 360;
    if (rotor.current) rotor.current.style.transform = `rotate(${motion.current.angle}deg)`;
  };

  const coast = (speed: number) => {
    const state = motion.current;
    cancelAnimationFrame(state.frame);
    state.speed = clampSpeed(speed);
    if (prefersReducedMotion()) return;

    let last = performance.now();
    const step = (now: number) => {
      const elapsed = Math.min(Math.max(now - last, 0), 50);
      last = now;
      turn(state.speed * elapsed);
      state.speed *= Math.exp(-elapsed / COAST_MS);
      state.frame = Math.abs(state.speed) > STOP_SPEED ? requestAnimationFrame(step) : 0;
      if (!state.frame) state.speed = 0;
    };
    state.frame = requestAnimationFrame(step);
  };

  const pointerAngle = (event: React.PointerEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - box.left - box.width / 2;
    const y = event.clientY - box.top - box.height / 2;
    return (Math.atan2(y, x) * 180) / Math.PI;
  };

  const onPointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.button !== 0) return;
    suppressClick.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
    cancelAnimationFrame(motion.current.frame);
    motion.current.speed = 0;
    drag.current = {
      angle: pointerAngle(event),
      time: event.timeStamp,
      x: event.clientX,
      y: event.clientY,
      moved: false,
    };
  };

  const onPointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    const from = drag.current;
    if (!from) return;
    if (!from.moved) {
      from.moved = Math.hypot(event.clientX - from.x, event.clientY - from.y) > TAP_DISTANCE_PX;
      if (!from.moved) return;
    }

    const angle = pointerAngle(event);
    // Shortest way round, so crossing the 180° line does not jump.
    const delta = ((angle - from.angle + 540) % 360) - 180;
    const elapsed = Math.max(event.timeStamp - from.time, 1);
    motion.current.speed = motion.current.speed * 0.6 + (delta / elapsed) * 0.4;
    turn(delta);
    from.angle = angle;
    from.time = event.timeStamp;
  };

  const release = (event: React.PointerEvent<HTMLButtonElement>) => {
    const from = drag.current;
    if (!from) return;
    drag.current = null;
    if (!from.moved) return;
    // Holding still before letting go should not throw the disc.
    const held = event.timeStamp - from.time > 80;
    coast(held ? 0 : motion.current.speed);
    suppressClick.current = true;
  };

  const onClick = () => {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    if (prefersReducedMotion()) turn(72);
    else coast(motion.current.speed + TAP_SPEED);
  };

  const onPointerEnter = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === "mouse" && !motion.current.frame && !drag.current) coast(HOVER_SPEED);
  };

  return (
    <button
      type="button"
      aria-label={label}
      className="disc"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={release}
      onPointerCancel={release}
      onPointerEnter={onPointerEnter}
      onClick={onClick}
    >
      <span className="disc-roll">
        <svg ref={rotor} viewBox="0 0 400 400" className="disc-rotor" aria-hidden>
          <circle cx={CENTER} cy={CENTER} r="200" className="fill-control" />
          <circle cx={CENTER} cy={CENTER} r="104" className="fill-line" />
          <circle cx={CENTER} cy={CENTER} r="94" className="fill-navy" />
          <g className="fill-wall">
            {HOLES.map((hole) => (
              <circle key={`${hole.cx}-${hole.cy}`} {...hole} r="7" />
            ))}
            {BOLTS.map((bolt) => (
              <circle key={`${bolt.cx}-${bolt.cy}`} {...bolt} r="10" />
            ))}
            <circle cx={CENTER} cy={CENTER} r="27" />
          </g>
        </svg>
      </span>
      <svg viewBox="0 0 400 400" className="disc-caliper" aria-hidden>
        <path d={CALIPER} className="fill-stripe stroke-stripe" strokeWidth="16" strokeLinejoin="round" />
        <path d={CALIPER_GROOVE} className="fill-none stroke-stripe-deep" strokeWidth="8" strokeLinecap="round" />
        <circle {...point(140, -72)} r="8" className="fill-wall" />
        <circle {...point(140, -18)} r="8" className="fill-wall" />
      </svg>
    </button>
  );
};
