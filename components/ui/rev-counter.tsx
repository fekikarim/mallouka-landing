"use client";

import { useEffect, useRef } from "react";

/** The drawing starts at 0 0: browsers place a pivot differently when it does not. */
const CENTER = { x: 380, y: 380 };
/** Degrees from vertical. The dial runs from 0 to 8, and turns red at 6.5. */
const START = -78;
const DEGREES_PER_UNIT = 19.5;
const RED_FROM = 6.5;
const REV_TO = 7.4;

/** Spring that moves the needle: quick to rise, with a small overshoot. */
const STIFFNESS = 0.00006;
const DAMPING = 0.0095;
const MAX_STEP_MS = 8;

const round = (value: number) => Math.round(value * 10) / 10;
const at = (radius: number, value: number) => {
  const angle = ((START + value * DEGREES_PER_UNIT) * Math.PI) / 180;
  return {
    x: round(CENTER.x + radius * Math.sin(angle)),
    y: round(CENTER.y - radius * Math.cos(angle)),
  };
};
const line = (from: number, to: number, value: number) => {
  const a = at(from, value);
  const b = at(to, value);
  return `M${a.x} ${a.y}L${b.x} ${b.y}`;
};
const arc = (radius: number, from: number, to: number) => {
  const a = at(radius, from);
  const b = at(radius, to);
  return `M${a.x} ${a.y}A${radius} ${radius} 0 0 1 ${b.x} ${b.y}`;
};

const UNITS = [0, 1, 2, 3, 4, 5, 6, 7, 8];
const MAJOR_TICKS = UNITS.map((value) => line(312, 352, value)).join("");
const MINOR_TICKS = UNITS.slice(0, -1)
  .map((value) => line(332, 352, value + 0.5))
  .join("");

/** The stalled engine of the error page. Hold it to rev, let go and it drops. */
export const RevCounter = ({ label }: { label: string }) => {
  const needle = useRef<SVGGElement>(null);
  const motion = useRef({ value: 0, speed: 0, target: 0, frame: 0 });

  useEffect(() => {
    const state = motion.current;
    return () => cancelAnimationFrame(state.frame);
  }, []);

  const draw = () => {
    if (needle.current) {
      needle.current.style.transform = `rotate(${motion.current.value * DEGREES_PER_UNIT}deg)`;
    }
  };

  const revTo = (target: number) => {
    const state = motion.current;
    state.target = target;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      state.value = target;
      draw();
      return;
    }
    if (state.frame) return;

    let last = performance.now();
    const step = (now: number) => {
      let remaining = Math.min(Math.max(now - last, 0), 50);
      last = now;
      // Small fixed steps keep the spring stable when a frame is late.
      while (remaining > 0) {
        const time = Math.min(remaining, MAX_STEP_MS);
        state.speed += ((state.target - state.value) * STIFFNESS - state.speed * DAMPING) * time;
        state.value += state.speed * time;
        remaining -= time;
      }
      if (state.value < 0) {
        // The needle rests on its stop pin.
        state.value = 0;
        state.speed = 0;
      }
      const settled =
        Math.abs(state.target - state.value) < 0.005 && Math.abs(state.speed) < 0.0001;
      if (settled) state.value = state.target;
      draw();
      state.frame = settled ? 0 : requestAnimationFrame(step);
    };
    state.frame = requestAnimationFrame(step);
  };

  const rev = () => revTo(REV_TO);
  const release = () => revTo(0);
  const isPressKey = (event: React.KeyboardEvent) => event.key === "Enter" || event.key === " ";

  return (
    <div className="rev-counter">
      <svg viewBox="0 0 760 380" className="block w-full" aria-hidden>
        <path d="M0 380A380 380 0 0 1 760 380Z" className="fill-navy" />
        <path d={arc(332, RED_FROM, 8)} className="fill-none stroke-stripe" strokeWidth="40" />
        <path d={MINOR_TICKS} className="stroke-control" strokeWidth="6" />
        <path d={MAJOR_TICKS} className="stroke-wall" strokeWidth="10" />
        <g className="fill-wall" fontSize="46" fontWeight="800" textAnchor="middle">
          {UNITS.map((value) => {
            const { x, y } = at(262, value);
            return (
              <text key={value} x={x} y={y + 16}>
                {value}
              </text>
            );
          })}
        </g>
        <g className="rev-stall">
          <g ref={needle} className="rev-needle">
            <g transform={`rotate(${START} ${CENTER.x} ${CENTER.y})`}>
              <path d="M372 380L377 156H383L388 380Z" className="fill-stripe stroke-stripe" strokeWidth="4" />
            </g>
          </g>
        </g>
        <circle cx={CENTER.x} cy={CENTER.y} r="58" className="fill-control" />
        <circle cx={CENTER.x} cy={CENTER.y} r="30" className="fill-wall" />
      </svg>
      {/* Over the drawing, so that the numbers are not read as its label. */}
      <button
        type="button"
        aria-label={label}
        className="rev-pedal"
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          rev();
        }}
        onPointerUp={release}
        onPointerCancel={release}
        onKeyDown={(event) => {
          if (isPressKey(event)) rev();
        }}
        onKeyUp={(event) => {
          if (isPressKey(event)) release();
        }}
        onBlur={release}
        onContextMenu={(event) => event.preventDefault()}
      />
    </div>
  );
};
