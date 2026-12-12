// AA72 v2, part B (script paragraphs 18-34): clocks at every scale, slowing together, the twin, the enlarged
// world (block universe, branching worlds) struck, Rovelli's paths, the plastic web, the riverbed kept, the lived
// hour, the dropped cup, the lag trap, no clock inside, the anaesthesia test, absorption read as a container,
// where is time?, the three times, caught, things.
// Stance: time, spacetime, the mind, a block universe, many worlds or a timeless awareness are drawn as a ground or
// container only to be struck out or dissolved; clocks keep working on screen throughout.
import React from "react";
import { AbsoluteFill } from "remotion";
import {
  At, CHALK, DIM, DrawPath, Flow, GOLD, GREEN, Hand, ICE, Orb, ROSE, Ring, Svg, TEAL, VIOLET, WARM, between, pop, ramp, rand, useCue, useT,
} from "../../lib";
import { Items, K, Note, Phase, SK, Wd } from "./common";

// ---------------------------------------------------------------- cue phrases (word for word from the narration)
export const PHRASES_B: string[] = [
  // 18 gps and scales
  "Relativity also says that clocks run at different rates", "depending on how they move and on gravity",
  "This has been measured at every scale", "A clock on a GPS satellite gains about", "would put your position out by more than",
  "a clock raised by a third of a metre", "the difference was measured across a single cloud of atoms",
  // 19 together
  "And here is what time running slower means", "When a clock runs slower, it is not alone",
  "The atoms there, the motion", "the blood flow, the ageing and the thoughts", "That shared rate is what we call time running slower",
  "Apart from them, no time is found",
  // 20 twin
  "Now bring those four everyday assumptions to relativity", "A traveller goes out near the speed of light",
  "comes back younger than the twin who stayed at home", "To most people this is deeply puzzling",
  "how can it flow at two rates", "Which one is the true time", "The puzzle is not in the measurements",
  "It is in the framework that hears them",
  // 21 enlarged world
  "Held inside that framework, relativity has to be made to fit", "the usual way is to enlarge the world",
  "then all events must exist together", "That is the block universe", "Quantum physics shows the same pattern",
  "every outcome must happen somewhere", "In both cases the framework is kept", "the world is multiplied to fit it",
  // 22 paths
  "Other physicists change the framework instead", "there is no single time for the universe",
  "Each clock's time belongs to its own path", "That is the twin without the puzzle", "compared when they meet",
  "and no third, true time to settle which is right",
  // 23 plastic
  "Sitting with this begins to loosen the feel of a solid world", "Gravity and motion stretch and compress everything",
  "the very pace of thought", "it could not be so plastic", "And no one inside notices any change",
  "A separate observer, standing apart, would feel the drag", "because the knowing was never standing outside those processes",
  "It is a first glimpse of",
  // 24 kept
  "But the glimpse is easily stopped halfway", "The plasticity gets credited to spacetime itself",
  "So this view took away the single clock", "What it kept was spacetime, the fields and the frames",
  "The river was taken away", "The riverbed was kept",
  // 25 lived
  "Then a different question came in", "But, what is the time we live", "An hour in a dentist's chair",
  "and an hour with an old friend", "and nothing alike in experience",
  // 26 cup
  "Watch someone across the room drop a cup", "You see it hit the floor and hear the crash", "It feels like a single",
  "The brain sciences show that this seamless present is put together", "Sight and sound reach the brain at different speeds",
  "It holds back a fraction of a second",
  // 26 flash
  "What we see at the moment of a flash", "depends on what happens in the next", "And the felt present has width",
  "William James called it",
  // 27 lag
  "It is easy to hear this as lag", "a true now out there, which we see late", "back in through the back door",
  "Light crossing the room, sound reaching the ear, neurons firing", "all are processes in the same web of conditions",
  "The present is what forms when those conditions meet",
  // 28 no clock
  "psychologists looked for a clock inside the brain", "The evidence now points elsewhere", "Networks of neurons time intervals",
  "The brain does not read time off a hidden clock", "It names duration on change",
  // 29 anaesthesia
  "Anyone who has had surgery can check this", "you count backward from ten", "and then a nurse is saying your name",
  "Three hours have passed on the clock", "If time were a river flowing by itself", "it should have carried you through those hours",
  // 30 indoors
  "Here time is felt as mine", "In deep absorption, time seems to stop altogether", "a glimpse of a timeless awareness",
  "standing still while the moments pass through it", "The experience is genuine", "What goes wrong is the reading",
  "Time had moved from the world into the mind", "The river had been moved indoors",
  // 31 where
  "The first three views each asked: where is time", "Out there, in a river", "Out there, in spacetime", "In here, in the mind",
  "asks something else", "Can time be found at all", "as a thing in its own right, anywhere",
  // 32 three times
  "What makes the present the present", "Only that it comes after the past and before the future",
  "Take away before and after, and now loses its meaning", "as left does without right", "If the present depended on the past",
  "If it is not there in the past", "So the three times hold only as designations made together",
  // 32 opening
  "Relativity showed that now, across distance", "shows that now depends on before and after even here", "with no distance at all",
  // 33 caught
  "a time that does not stay is not grasped", "and a time that stays is not found",
  "A moment that lasted unchanged would be frozen", "So time is not an item we catch", "Time is designated on change",
  // 34 things
  "if time depends on things, how could there be time without things", "eighteen centuries early",
  "And not a single thing is found", "Physics took away the stage and kept the actors", "The Dharma looks for the actors as well",
];

// ---------------------------------------------------------------- drawings
/** A watch face whose hands keep moving; ph overrides the time that drives the hands (for slowed clocks). */
export const Clock: React.FC<{ size?: number; c?: string; rate?: number; ph?: number; dashed?: boolean }> =
  ({ size = 160, c = ICE, rate = 1, ph, dashed }) => {
    const { t } = useT();
    const s = (ph ?? t) * 36 * rate;
    return (
      <svg width={size} height={size} viewBox="-100 -100 200 200" style={{ overflow: "visible", filter: `drop-shadow(0 0 8px ${c})` }}>
        <circle r={86} fill="rgba(10,12,30,0.8)" stroke={c} strokeWidth={6} strokeDasharray={dashed ? "14 12" : undefined} />
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1={0} y1={-72} x2={0} y2={i % 3 ? -64 : -56} stroke={c} strokeWidth={i % 3 ? 3 : 5} transform={`rotate(${i * 30})`} />
        ))}
        <line x1={0} y1={8} x2={0} y2={-44} stroke={CHALK} strokeWidth={7} strokeLinecap="round" transform={`rotate(${s / 60 + 40})`} />
        <line x1={0} y1={10} x2={0} y2={-62} stroke={CHALK} strokeWidth={5} strokeLinecap="round" transform={`rotate(${s / 12})`} />
        <line x1={0} y1={14} x2={0} y2={-70} stroke={WARM} strokeWidth={2.5} strokeLinecap="round" transform={`rotate(${s})`} />
        <circle r={6} fill={WARM} />
      </svg>
    );
  };

/** A river seen from above: banks, flowing water lines and an optional grey bed. */
const River: React.FC<{ w?: number; h?: number; water?: number; bed?: number }> = ({ w = 1300, h = 220, water = 1, bed = 0 }) => {
  const { t } = useT();
  return (
    <svg width={w} height={h + 40} viewBox={`0 -20 ${w} ${h + 40}`} style={{ overflow: "visible" }}>
      <rect x={0} y={0} width={w} height={h} rx={30} fill="rgba(120,116,108,0.35)" stroke={DIM} strokeWidth={4} opacity={bed} />
      <g stroke={DIM} strokeWidth={4} opacity={0.4 + 0.6 * bed}>
        <line x1={0} y1={0} x2={w} y2={0} /><line x1={0} y1={h} x2={w} y2={h} />
      </g>
      <defs><clipPath id="aa72v2b-river"><rect x={0} y={0} width={w} height={h} /></clipPath></defs>
      <g clipPath="url(#aa72v2b-river)" opacity={water}>
        {[0, 1, 2, 3].map((k) => {
          const off = (t * 110 + k * 70) % 160;
          let d = `M ${-160 + off} ${h * (0.2 + k * 0.2)}`;
          for (let i = 0; i < Math.ceil(w / 80) + 3; i++) d += " q 40 -14 80 0";
          return <path key={k} d={d} fill="none" stroke={k % 2 ? TEAL : ICE} strokeWidth={3} opacity={0.75} />;
        })}
      </g>
    </svg>
  );
};

/** Water lines flowing: a small river picture. */
export const Waves: React.FC<{ w?: number; c?: string; speed?: number }> = ({ w = 360, c: col = ICE, speed = 2 }) => {
  const { t } = useT();
  return (
    <svg width={w} height={110} viewBox={`0 0 ${w} 110`} style={{ overflow: "visible" }}>
      {[25, 55, 85].map((y, k) => {
        let d = `M 0 ${y}`;
        for (let x = 0; x <= w; x += 12) d += ` L ${x} ${y + Math.sin(x / 30 + t * speed + k) * 7}`;
        return <path key={k} d={d} fill="none" stroke={col} strokeWidth={3} opacity={0.8 - k * 0.15} style={{ filter: `drop-shadow(0 0 6px ${col})` }} />;
      })}
    </svg>
  );
};

/** A stick figure. */
export const Person: React.FC<{ c?: string; size?: number; dashed?: boolean }> = ({ c = VIOLET, size = 110, dashed }) => (
  <svg width={size * 0.6} height={size} viewBox="-30 -10 60 100" style={{ overflow: "visible", filter: `drop-shadow(0 0 6px ${c})` }}>
    <g stroke={c} strokeWidth={4} fill="none" strokeLinecap="round" strokeDasharray={dashed ? "7 7" : undefined}>
      <circle cx={0} cy={6} r={10} /><path d="M 0 16 L 0 52 M -18 30 L 18 30 M 0 52 L -14 86 M 0 52 L 14 86" />
    </g>
  </svg>
);

/** A seated figure, cross-legged. */
export const Sitter: React.FC<{ c?: string }> = ({ c = VIOLET }) => (
  <svg width={120} height={130} viewBox="-60 -10 120 130" style={{ overflow: "visible", filter: `drop-shadow(0 0 6px ${c})` }}>
    <g stroke={c} strokeWidth={4} fill="none" strokeLinecap="round">
      <circle cx={0} cy={8} r={13} /><path d="M 0 21 L 0 72 M 0 38 L -26 62 L -6 76 M 0 38 L 26 62 L 6 76 M -50 100 Q 0 70 50 100 Q 0 90 -50 100" />
    </g>
  </svg>
);

/** The earth with a satellite going round it. */
const Sat: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x},${y})`} style={{ filter: `drop-shadow(0 0 8px ${GOLD})` }}>
    <rect x={-46} y={-8} width={30} height={16} fill="rgba(169,221,242,0.4)" stroke={ICE} strokeWidth={2} />
    <rect x={16} y={-8} width={30} height={16} fill="rgba(169,221,242,0.4)" stroke={ICE} strokeWidth={2} />
    <rect x={-14} y={-14} width={28} height={28} rx={4} fill="rgba(228,194,122,0.4)" stroke={GOLD} strokeWidth={3} />
  </g>
);
export const Orbit: React.FC = () => {
  const { t } = useT();
  const a = t * 0.5;
  const sx = Math.cos(a) * 300, sy = Math.sin(a) * 110;
  return (
    <svg width={760} height={420} viewBox="-380 -210 760 420" style={{ overflow: "visible" }}>
      <defs><radialGradient id="aa72v2b-earth" cx="35%" cy="30%"><stop offset="0" stopColor="#9fd6ff" /><stop offset="1" stopColor="#1f4f8a" /></radialGradient></defs>
      <ellipse rx={300} ry={110} fill="none" stroke={DIM} strokeWidth={2} strokeDasharray="10 10" />
      {sy < 0 && <Sat x={sx} y={sy} />}
      <circle r={120} fill="url(#aa72v2b-earth)" stroke={ICE} strokeWidth={3} style={{ filter: `drop-shadow(0 0 20px ${ICE})` }} />
      <path d="M -60 -40 q 30 -30 60 -10 q 20 30 -10 50 q -40 10 -50 -40 Z M 30 40 q 30 -10 50 10 q -10 30 -40 20 Z" fill="rgba(143,212,154,0.6)" />
      {sy >= 0 && <Sat x={sx} y={sy} />}
    </svg>
  );
};

/** A clock on a bench raised by a step above its twin. */
export const Bench: React.FC = () => (
  <svg width={160} height={100} viewBox="0 0 160 100" style={{ filter: `drop-shadow(0 0 6px ${ICE})` }}>
    <path d="M 4 94 L 156 94 M 84 94 L 84 60 L 156 60 L 156 94" fill="none" stroke={ICE} strokeWidth={4} />
    <circle cx={42} cy={78} r={13} fill="none" stroke={GOLD} strokeWidth={3} /><circle cx={120} cy={44} r={13} fill="none" stroke={GOLD} strokeWidth={3} />
  </svg>
);
export const Atoms: React.FC<{ jig?: number; c?: string }> = ({ jig = 0, c = ICE }) => {
  const { t } = useT();
  return (
    <svg width={130} height={110} viewBox="0 0 130 110" style={{ filter: `drop-shadow(0 0 6px ${c})`, overflow: "visible" }}>
      {Array.from({ length: 36 }).map((_, i) => <circle key={i} cx={20 + rand(i) * 90 + Math.sin(t * 7 + i) * jig} cy={14 + rand(i + 50) * 80 + Math.cos(t * 6 + i * 2) * jig} r={3.2} fill={i % 2 ? c : TEAL} />)}
    </svg>
  );
};

/** A head in profile, facing right, drawn as an outline (p 0..1); children sit inside it. */
const HEAD = "M 110 330 L 110 268 C 50 246 26 190 34 132 C 44 62 104 18 176 18 C 248 18 296 70 296 140 C 296 168 306 186 318 204 L 298 214 L 302 246 C 298 262 280 266 258 264 L 254 330";
export const Head: React.FC<{ p: number; c?: string; s?: number; children?: React.ReactNode }> = ({ p, c: col = VIOLET, s = 1, children }) => (
  <div style={{ position: "relative", width: 340 * s, height: 340 * s }}>
    <svg width={340 * s} height={340 * s} viewBox="0 0 340 340" style={{ overflow: "visible" }}>
      <DrawPath d={HEAD} p={p} color={col} width={4} len={1200} />
    </svg>
    {children ? <div style={{ position: "absolute", left: 170 * s, top: 150 * s, transform: "translate(-50%,-50%)" }}>{children}</div> : null}
  </div>
);

/** A warm cross drawn over something (p 0..1). */
export const Cross: React.FC<{ p: number; size?: number }> = ({ p, size = 160 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
    <DrawPath d="M 10 10 L 90 90" p={Math.min(1, p * 2)} color={WARM} width={7} len={115} />
    <DrawPath d="M 90 10 L 10 90" p={Math.max(0, p * 2 - 1)} color={WARM} width={7} len={115} />
  </svg>
);

/** A drop of blood. */
export const Drop: React.FC<{ c?: string }> = ({ c = ROSE }) => (
  <svg width={60} height={80} viewBox="0 0 60 80" style={{ filter: `drop-shadow(0 0 6px ${c})` }}>
    <path d="M 30 6 C 42 28 52 40 52 54 C 52 68 42 76 30 76 C 18 76 8 68 8 54 C 8 40 18 28 30 6 Z" fill={`${c}33`} stroke={c} strokeWidth={4} />
  </svg>
);
/** A thought cloud. */
export const Thought: React.FC<{ c?: string; w?: number }> = ({ c = VIOLET, w = 120 }) => (
  <svg width={w} height={w * 0.75} viewBox="0 0 160 120" style={{ filter: `drop-shadow(0 0 6px ${c})` }}>
    <path d="M40 70 Q15 70 18 50 Q20 28 45 32 Q55 10 82 16 Q105 4 120 26 Q148 28 142 54 Q146 78 118 78 Q100 92 78 80 Q58 90 40 70 Z" fill={`${c}22`} stroke={c} strokeWidth={4} />
    <circle cx={34} cy={96} r={8} fill="none" stroke={c} strokeWidth={3} />
  </svg>
);
/** A cup. */
export const Cup: React.FC<{ broken?: boolean }> = ({ broken }) => (
  <svg width={70} height={60} viewBox="0 0 70 60" style={{ overflow: "visible", filter: `drop-shadow(0 0 6px ${ICE})` }}>
    {broken
      ? <g stroke={ICE} strokeWidth={4} fill="none" strokeLinecap="round"><path d="M 2 56 L 18 44 L 26 56 M 34 56 L 42 40 L 52 56 M 58 56 L 68 48" /></g>
      : <g stroke={ICE} strokeWidth={4} fill={`${ICE}22`}><path d="M 8 6 L 50 6 L 46 54 L 12 54 Z" /><path d="M 50 16 Q 66 18 62 32 Q 58 42 48 40" fill="none" /></g>}
  </svg>
);
/** An eye. */
export const Eye: React.FC<{ c?: string }> = ({ c = ICE }) => (
  <svg width={110} height={60} viewBox="0 0 110 60" style={{ filter: `drop-shadow(0 0 6px ${c})` }}>
    <path d="M 5 30 Q 55 -10 105 30 Q 55 70 5 30 Z" fill={`${c}18`} stroke={c} strokeWidth={4} />
    <circle cx={55} cy={30} r={12} fill={c} />
  </svg>
);

const NODES = Array.from({ length: 16 }).map((_, i) => ({ x: 640 + rand(i) * 640, y: 260 + rand(i + 20) * 280 }));
const Network: React.FC = () => {
  const { t } = useT();
  const on = (i: number) => (Math.sin(t * 2.6 + i * 1.9) > 0.2 ? 1 : 0.25);
  return (
    <Svg>
      {NODES.map((a, i) => NODES.map((b, j) => j > i && Math.hypot(a.x - b.x, a.y - b.y) < 220 ?
        <line key={`${i}-${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={VIOLET} strokeWidth={2} opacity={0.2 + 0.4 * on(i) * on(j)} /> : null))}
      {NODES.map((a, i) => <circle key={i} cx={a.x} cy={a.y} r={12} fill={on(i) > 0.5 ? VIOLET : `${VIOLET}44`} stroke={VIOLET} strokeWidth={2}
        style={{ filter: on(i) > 0.5 ? `drop-shadow(0 0 10px ${VIOLET})` : undefined }} />)}
    </Svg>
  );
};

const SpaceGrid: React.FC = () => (
  <svg width={160} height={100} viewBox="0 0 160 100" style={{ filter: `drop-shadow(0 0 6px ${TEAL})` }}>
    {[0, 1, 2, 3, 4].map((i) => <path key={`h${i}`} d={`M 0 ${10 + i * 20} Q 80 ${30 + i * 20 + (i === 2 ? 20 : 0)} 160 ${10 + i * 20}`} fill="none" stroke={TEAL} strokeWidth={2} />)}
    {[0, 1, 2, 3, 4, 5].map((i) => <line key={`v${i}`} x1={8 + i * 29} y1={6} x2={8 + i * 29} y2={94} stroke={TEAL} strokeWidth={2} opacity={0.6} />)}
  </svg>
);

/** A spacetime grid in perspective that ripples (stretching and compressing). */
export const Grid: React.FC<{ bend?: number; c?: string }> = ({ bend = 0, c = ICE }) => {
  const n = 12, W2 = 900, H2 = 380;
  const pt = (i: number, j: number) => {
    const u = i / n - 0.5, v = j / n - 0.5;
    const x = u * W2 * (0.7 + 0.3 * (v + 0.5)), y = v * H2;
    const dip = bend * 170 * Math.exp(-(u * u * 9 + v * v * 9));
    return [x, y + dip];
  };
  const lines: string[] = [];
  for (let i = 0; i <= n; i++) {
    lines.push(Array.from({ length: n + 1 }).map((_, j) => pt(i, j)).map(([x, y], k) => `${k ? "L" : "M"} ${x} ${y}`).join(" "));
    lines.push(Array.from({ length: n + 1 }).map((_, j) => pt(j, i)).map(([x, y], k) => `${k ? "L" : "M"} ${x} ${y}`).join(" "));
  }
  return (
    <svg width={W2} height={H2 + 200} viewBox={`${-W2 / 2} ${-H2 / 2 - 20} ${W2} ${H2 + 200}`} style={{ overflow: "visible" }}>
      <g fill="none" stroke={c} strokeWidth={2} opacity={0.7}>{lines.map((d, i) => <path key={i} d={d} />)}</g>
    </svg>
  );
};

const Actor: React.FC<{ c: string; dash?: boolean }> = ({ c: col, dash }) => (
  <svg width={70} height={130} viewBox="0 0 70 130" style={{ overflow: "visible", filter: `drop-shadow(0 0 6px ${col})` }}>
    <g fill="none" stroke={col} strokeWidth={4} strokeDasharray={dash ? "8 8" : undefined} strokeLinecap="round">
      <circle cx={35} cy={22} r={16} /><path d="M 35 38 L 35 85 M 12 58 L 58 58 M 35 85 L 18 125 M 35 85 L 52 125" />
    </g>
  </svg>
);

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

// ---------------------------------------------------------------- 18: clocks at every scale
export const BGpsScene: React.FC = () => (
  <AbsoluteFill>
    <Phase to="A clock on a GPS satellite gains about">
      <Items items={[
        ["Relativity also says that clocks run at different rates", 960, 160, <Wd c={ICE} s={42} serif>Clocks run at different rates</Wd>],
        ["Relativity also says that clocks run at different rates", 700, 420, <Clock size={200} c={ICE} />, { d: 0.6, pop: true }],
        ["Relativity also says that clocks run at different rates", 1220, 420, <Clock size={200} c={TEAL} rate={1.3} />, { d: 1, pop: true }],
        ["depending on how they move and on gravity", 960, 600, <Wd c={CHALK} s={30}>with motion · with gravity</Wd>],
        ["This has been measured at every scale", 960, 710, <K c={GOLD} s={30}>measured at every scale</K>, { pop: true }],
      ]} />
    </Phase>
    <Phase from="A clock on a GPS satellite gains about" to="a clock raised by a third of a metre">
      <Items items={[
        ["A clock on a GPS satellite gains about", 640, 470, <Orbit />],
        ["A clock on a GPS satellite gains about", 1440, 260, <K c={GOLD} s={34}>+38 millionths of a second a day</K>, { d: 1.2, pop: true }],
        ["would put your position out by more than", 1440, 400, <Wd c={WARM} s={30}>uncorrected, one day: over 11 km out</Wd>],
        ["would put your position out by more than", 1440, 520, <Clock size={120} c={GOLD} rate={1.05} />, { d: 1, pop: true }],
      ]} />
    </Phase>
    <Phase from="a clock raised by a third of a metre">
      <Items items={[
        ["a clock raised by a third of a metre", 960, 140, <Wd c={ICE} s={40} serif>measured at every scale</Wd>],
        ["a clock raised by a third of a metre", 520, 340, <Bench />, { pop: true }],
        ["a clock raised by a third of a metre", 1060, 340, <Wd c={CHALK} s={30}>2010 · raised a third of a metre: ticks faster than its twin</Wd>, { d: 0.4 }],
        ["the difference was measured across a single cloud of atoms", 520, 570, <Atoms />, { pop: true }],
        ["the difference was measured across a single cloud of atoms", 1060, 570, <Wd c={CHALK} s={30}>2022 · across one cloud of atoms, 1 mm high</Wd>, { d: 0.4 }],
        ["the difference was measured across a single cloud of atoms", 260, 460, <Wd c={GOLD} s={80}>↓</Wd>, { d: 1.2 }],
      ]} />
    </Phase>
  </AbsoluteFill>
);

// ---------------------------------------------------------------- 19: slower, together
/** A place where clock, atoms, blood and thoughts all run at one pace (ph is the place's own time). */
const Place: React.FC<{ x: number; ph: number; col: string; show: number[] }> = ({ x, ph, col, show }) => {
  const y0 = 230, y1 = 640;
  return (
    <>
      <Svg>
        <rect x={x - 290} y={y0} width={580} height={y1 - y0} rx={22} fill="rgba(10,12,30,0.45)" stroke={col} strokeWidth={3} opacity={show[0]} />
        <g opacity={show[2]}>
          <line x1={x - 250} y1={580} x2={x + 250} y2={580} stroke={ROSE} strokeWidth={14} strokeOpacity={0.25} strokeLinecap="round" />
          {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={x - 250 + ((ph * 110 + i * 62.5) % 500)} cy={580} r={7} fill={ROSE} />)}
        </g>
        <g opacity={show[1]}>
          {Array.from({ length: 22 }).map((_, i) => <circle key={i} cx={x + 40 + rand(i) * 110 + Math.sin(ph * 8 + i) * 7} cy={300 + rand(i + 40) * 110 + Math.cos(ph * 7 + i * 2) * 7} r={4} fill={i % 2 ? ICE : TEAL} />)}
        </g>
        <g opacity={show[3]}>
          {[0, 1, 2].map((i) => {
            const life = ((ph * 0.35 + i / 3) % 1);
            return <circle key={i} cx={x + 200} cy={490 - life * 120} r={8 + life * 16} fill="none" stroke={VIOLET} strokeWidth={3} opacity={Math.sin(life * Math.PI)} />;
          })}
        </g>
      </Svg>
      <At x={x - 150} y={380} o={show[0]}><Clock size={170} c={col} ph={ph} /></At>
    </>
  );
};

export const BTogetherScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const slow = c("When a clock runs slower, it is not alone") + 0.8;
  const phR = t - 0.55 * Math.max(0, t - slow);
  const a0 = ramp(t, c("And here is what time running slower means") + 0.5, 0.6);
  const sh = (k: number) => [a0, ramp(t, c("The atoms there, the motion"), 0.6), ramp(t, c("the blood flow, the ageing and the thoughts"), 0.6),
    ramp(t, c("the blood flow, the ageing and the thoughts") + 1.2, 0.6)][k];
  const show = [0, 1, 2, 3].map(sh);
  return (
    <AbsoluteFill>
      <Place x={580} ph={t} col={ICE} show={show} />
      <Place x={1340} ph={phR} col={TEAL} show={show} />
      <Items items={[
        ["And here is what time running slower means", 960, 120, <Wd c={GOLD} s={44} serif>what "time running slower" means</Wd>],
        ["And here is what time running slower means", 580, 680, <Wd c={ICE} s={28}>here</Wd>, { d: 0.6 }],
        ["When a clock runs slower, it is not alone", 1340, 680, <Wd c={TEAL} s={28}>there: the clock runs slower</Wd>, { d: 0.4, until: "the blood flow, the ageing and the thoughts" }],
        ["The atoms there, the motion", 1060, 330, <Wd c={ICE} s={24}>atoms</Wd>],
        ["the blood flow, the ageing and the thoughts", 1170, 560, <Wd c={ROSE} s={24}>blood</Wd>],
        ["the blood flow, the ageing and the thoughts", 1540, 320, <Wd c={VIOLET} s={24}>thoughts</Wd>, { d: 1.2 }],
        ["the blood flow, the ageing and the thoughts", 1340, 680, <Wd c={TEAL} s={28}>there: all slower together</Wd>, { d: 1.6 }],
        ["That shared rate is what we call time running slower", 960, 780, <K c={GOLD} s={32}>one shared rate = "time running slower"</K>, { pop: true, until: "Apart from them, no time is found" }],
        ["Apart from them, no time is found", 960, 780, <SK c={DIM} s={30} at="Apart from them, no time is found" d={1}>a time running slower by itself</SK>, { d: 0.2 }],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 20: the twin
export const BTwinScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const go = c("A traveller goes out near the speed of light") + 0.6;
  const u = clamp01((t - go) / 5);
  const sw = Math.sin(Math.PI * u);
  const tx = 580 + 420 * sw, ty = 420 - 170 * sw;
  const fr = ramp(t, c("It is in the framework that hears them") + 0.3, 1.4);
  return (
    <AbsoluteFill>
      <Svg>
        <path d={`M 580 420 Q 790 170 1000 250`} fill="none" stroke={TEAL} strokeWidth={3} strokeDasharray="10 10" opacity={0.6 * ramp(t, go, 0.5)} />
        <DrawPath d="M 1080 230 L 1780 230 L 1780 620 L 1080 620 Z" p={fr} color={WARM} width={5} len={2200} />
      </Svg>
      <At x={tx} y={ty} o={ramp(t, go - 0.4, 0.5)}><Person c={TEAL} size={110} /></At>
      <Items items={[
        ["Now bring those four everyday assumptions to relativity", 960, 110, <Wd c={CHALK} s={40} serif>the four everyday assumptions, brought to relativity</Wd>],
        ["A traveller goes out near the speed of light", 420, 420, <Person c={GOLD} size={110} />, { pop: true }],
        ["A traveller goes out near the speed of light", 900, 170, <Wd c={TEAL} s={26}>out and back, near light speed</Wd>, { d: 1.2 }],
        ["comes back younger than the twin who stayed at home", 400, 540, <K c={GOLD} s={26}>stayed home: older</K>, { pop: true, d: 0.6 }],
        ["comes back younger than the twin who stayed at home", 640, 600, <K c={TEAL} s={26}>traveller: younger</K>, { pop: true, d: 1.2 }],
        ["To most people this is deeply puzzling", 1430, 320, <Wd c={GOLD} s={80} serif>?</Wd>, { pop: true }],
        ["how can it flow at two rates", 1300, 450, <Waves w={240} c={ICE} speed={2} />, { pop: true }],
        ["how can it flow at two rates", 1580, 450, <Waves w={240} c={TEAL} speed={5} />, { pop: true, d: 0.3 }],
        ["how can it flow at two rates", 1430, 545, <Wd c={CHALK} s={26}>one time, flowing by itself, at two rates?</Wd>, { d: 0.6 }],
        ["Which one is the true time", 1430, 260, <Wd c={WARM} s={30}>which is the true time?</Wd>],
        ["The puzzle is not in the measurements", 560, 730, <K c={GREEN} s={28}>the measurements: clean</K>, { pop: true }],
        ["It is in the framework that hears them", 1430, 690, <K c={WARM} s={28}>the puzzle: in the framework that hears them</K>, { d: 1.2, pop: true }],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 21: the world enlarged to fit (struck)
const Block: React.FC<{ p: number }> = ({ p }) => {
  const x0 = 260, y0 = 300, w = 520, h = 220, dx = 70, dy = -60;
  return (
    <Svg>
      <g opacity={p}>
        <path d={`M ${x0} ${y0} L ${x0 + dx} ${y0 + dy} L ${x0 + w + dx} ${y0 + dy} L ${x0 + w} ${y0} Z`} fill={`${ICE}18`} stroke={ICE} strokeWidth={3} />
        <path d={`M ${x0 + w} ${y0} L ${x0 + w + dx} ${y0 + dy} L ${x0 + w + dx} ${y0 + h + dy} L ${x0 + w} ${y0 + h} Z`} fill={`${ICE}10`} stroke={ICE} strokeWidth={3} />
        <rect x={x0} y={y0} width={w} height={h} fill={`${ICE}14`} stroke={ICE} strokeWidth={3} />
        {[1, 2, 3, 4, 5].map((k) => <line key={k} x1={x0 + k * w / 6} y1={y0} x2={x0 + k * w / 6} y2={y0 + h} stroke={ICE} strokeWidth={1.5} opacity={0.5} />)}
        <line x1={x0 + w / 2} y1={y0 - 10} x2={x0 + w / 2} y2={y0 + h + 10} stroke={GOLD} strokeWidth={4} />
        {Array.from({ length: 18 }).map((_, i) => <circle key={i} cx={x0 + 20 + rand(i + 7) * (w - 40)} cy={y0 + 20 + rand(i + 70) * (h - 40)} r={6} fill={i % 3 ? TEAL : GOLD} opacity={ramp(p, 0.3 + i * 0.03, 0.2)} />)}
      </g>
    </Svg>
  );
};
const Branches: React.FC<{ p: number; o: number }> = ({ p, o }) => {
  const segs: React.ReactNode[] = [];
  const go = (x: number, y: number, lvl: number, spread: number, key: string) => {
    if (lvl > 4) return;
    for (const s of [-1, 1]) {
      const nx = x + 140, ny = y + s * spread;
      const lp = clamp01(p * 5 - lvl);
      segs.push(<DrawPath key={key + s} d={`M ${x} ${y} L ${nx} ${ny}`} p={lp} color={lvl % 2 ? VIOLET : TEAL} width={3} len={Math.hypot(140, spread) + 2} />);
      go(nx, ny, lvl + 1, spread / 2, key + s);
    }
  };
  go(1080, 410, 0, 120, "b");
  return <Svg><g opacity={o}>{segs}</g></Svg>;
};

export const BEnlargeScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const bl = ramp(t, c("then all events must exist together"), 1.6);
  const br = ramp(t, c("every outcome must happen somewhere") - 0.4, 3);
  const st = c("the world is multiplied to fit it") + 0.8;
  return (
    <AbsoluteFill>
      <Block p={bl} />
      <Branches p={br} o={ramp(t, c("Quantum physics shows the same pattern"), 0.5)} />
      <Items items={[
        ["Held inside that framework, relativity has to be made to fit", 960, 110, <Wd c={CHALK} s={40} serif>relativity, made to fit the old framework</Wd>],
        ["the usual way is to enlarge the world", 960, 180, <Wd c={WARM} s={30}>the usual way: enlarge the world</Wd>],
        ["then all events must exist together", 560, 590, <Wd c={ICE} s={26}>past · now · future, all existing together</Wd>, { d: 0.6 }],
        ["That is the block universe", 560, 650, <K c={ICE} s={28}>a block universe</K>, { pop: true }],
        ["Quantum physics shows the same pattern", 1400, 250, <Wd c={CHALK} s={28}>quantum physics: the same pattern</Wd>],
        ["every outcome must happen somewhere", 1400, 650, <K c={VIOLET} s={28}>a universe branching at every measurement</K>, { pop: true, d: 1 }],
        ["In both cases the framework is kept", 960, 740, <K c={GOLD} s={30}>both: the framework kept</K>, { pop: true }],
        ["the world is multiplied to fit it", 960, 810, <Wd c={WARM} s={30}>and the world multiplied to fit it</Wd>],
        ["the world is multiplied to fit it", 560, 400, <Cross p={ramp(t, st, 0.8)} size={300} />],
        ["the world is multiplied to fit it", 1400, 410, <Cross p={ramp(t, st + 0.6, 0.8)} size={300} />],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 22: each clock's time is its own path
const P0 = [420, 620], P1 = [700, 200], P2 = [1220, 200], P3 = [1500, 620];
const bez = (u: number) => {
  const a = (1 - u) ** 3, b = 3 * (1 - u) ** 2 * u, d = 3 * (1 - u) * u * u, e = u ** 3;
  return [a * P0[0] + b * P1[0] + d * P2[0] + e * P3[0], a * P0[1] + b * P1[1] + d * P2[1] + e * P3[1]];
};
export const BPathsScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const st = c("Each clock's time belongs to its own path");
  const u = clamp01((t - st - 0.6) / 4.5);
  const [bx, by] = bez(u);
  const hx = P0[0] + (P3[0] - P0[0]) * u;
  const ph0 = Math.max(0, t - st);
  return (
    <AbsoluteFill>
      <Svg>
        <DrawPath d={`M ${P0[0]} ${P0[1]} L ${P3[0]} ${P3[1]}`} p={ramp(t, st, 1)} color={GOLD} width={4} len={1100} />
        <DrawPath d={`M ${P0[0]} ${P0[1]} C ${P1[0]} ${P1[1]} ${P2[0]} ${P2[1]} ${P3[0]} ${P3[1]}`} p={ramp(t, st + 0.3, 1.2)} color={TEAL} width={4} len={1500} />
        <circle cx={P0[0]} cy={P0[1]} r={10} fill={CHALK} opacity={ramp(t, st, 0.4)} />
        <circle cx={P3[0]} cy={P3[1]} r={10} fill={CHALK} opacity={ramp(t, st + 1, 0.4)} />
      </Svg>
      <At x={hx} y={P0[1] - 70} o={ramp(t, st + 0.4, 0.5)}><Clock size={100} c={GOLD} ph={ph0} rate={2} /></At>
      <At x={bx} y={by - 70} o={ramp(t, st + 0.6, 0.5)}><Clock size={100} c={TEAL} ph={ph0} rate={1.2} /></At>
      <Items items={[
        ["Other physicists change the framework instead", 960, 110, <Wd c={GOLD} s={42} serif>change the framework instead</Wd>, { until: "there is no single time for the universe" }],
        ["there is no single time for the universe", 960, 110, <SK c={DIM} s={32} at="there is no single time for the universe" d={1}>one time for the whole universe</SK>],
        ["Each clock's time belongs to its own path", 960, 690, <Wd c={GOLD} s={26}>stayed home</Wd>, { d: 0.8 }],
        ["Each clock's time belongs to its own path", 960, 260, <Wd c={TEAL} s={26}>travelled</Wd>, { d: 1.2 }],
        ["Each clock's time belongs to its own path", 300, 450, <Note c={CHALK} s={26} w={260}>each clock's time: its own path</Note>, { d: 1.6 }],
        ["That is the twin without the puzzle", 960, 790, <Wd c={GOLD} s={36} serif>the twin, without the puzzle</Wd>],
        ["compared when they meet", 1600, 720, <K c={GREEN} s={26}>two paths · two readings, compared</K>, { pop: true }],
        ["and no third, true time to settle which is right", 1700, 360, <Clock size={130} c={DIM} dashed ph={0} />, { pop: true }],
        ["and no third, true time to settle which is right", 1700, 360, <Cross p={ramp(t, c("and no third, true time to settle which is right") + 1.2, 0.8)} size={170} />],
        ["and no third, true time to settle which is right", 1700, 480, <Wd c={DIM} s={24}>a third, true time?</Wd>, { d: 0.4 }],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 23: the plastic web, no observer outside
export const BPlasticScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const g = c("Gravity and motion stretch and compress everything");
  const amt = ramp(t, g, 1);
  const w = Math.sin((t - g) * 1.6) * amt;
  const sx = 1 + 0.28 * w, sy = 1 - 0.16 * w;
  const o = (cue: string, d = 0) => ramp(t, c(cue) + d, 0.6);
  const inside = o("And no one inside notices any change");
  return (
    <AbsoluteFill>
      <At x={960} y={400} o={o("Sitting with this begins to loosen the feel of a solid world", 0.6)}>
        <div style={{ position: "relative", width: 760, height: 320, transform: `scale(${sx}, ${sy})` }}>
          <svg width={760} height={320} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <rect x={0} y={0} width={760} height={320} rx={30} fill="none" stroke={TEAL} strokeWidth={3} strokeDasharray="12 10" opacity={0.6} />
            {[[110, 150, 290, 150], [290, 150, 470, 150], [470, 150, 650, 140], [110, 150, 380, 260], [650, 140, 380, 260]].map(([x1, y1, x2, y2], i) =>
              <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={GOLD} strokeWidth={2} opacity={0.4 * amt} />)}
          </svg>
          <div style={{ position: "absolute", left: 110, top: 150, transform: "translate(-50%,-50%)" }}><Clock size={130} ph={t * (1 - 0.3 * w)} /></div>
          <div style={{ position: "absolute", left: 290, top: 150, transform: "translate(-50%,-50%)", opacity: o("Gravity and motion stretch and compress everything", 0.6) }}><Atoms jig={5} /></div>
          <div style={{ position: "absolute", left: 470, top: 150, transform: "translate(-50%,-50%)", opacity: o("Gravity and motion stretch and compress everything", 1.2) }}><Drop /></div>
          <div style={{ position: "absolute", left: 650, top: 140, transform: "translate(-50%,-50%)", opacity: o("the very pace of thought") }}><Thought w={130} /></div>
          <div style={{ position: "absolute", left: 380, top: 255, transform: "translate(-50%,-50%)", opacity: inside }}><Person c={GREEN} size={90} /></div>
        </div>
      </At>
      <Items items={[
        ["Sitting with this begins to loosen the feel of a solid world", 960, 110, <Wd c={CHALK} s={40} serif>the feel of a solid world loosens</Wd>],
        ["Gravity and motion stretch and compress everything", 960, 620, <Wd c={TEAL} s={28}>stretched and compressed, all at once</Wd>, { d: 0.6 }],
        ["the very pace of thought", 960, 670, <Wd c={CHALK} s={26}>clocks · atoms · blood · the pace of thought</Wd>, { d: 0.4 }],
        ["it could not be so plastic", 960, 750, <Wd c={GOLD} s={30}>a fixed nature of its own could not be so plastic</Wd>, { until: "And no one inside notices any change" }],
        ["And no one inside notices any change", 960, 750, <Wd c={GREEN} s={30}>inside: no change noticed</Wd>, { d: 0.4, until: "because the knowing was never standing outside those processes" }],
        ["A separate observer, standing apart, would feel the drag", 1700, 400, <Person c={DIM} size={130} dashed />, { pop: true }],
        ["A separate observer, standing apart, would feel the drag", 1700, 530, <Note c={DIM} s={24} w={280}>an observer standing apart would feel the drag</Note>, { d: 0.6 }],
        ["because the knowing was never standing outside those processes", 1700, 420, <Cross p={ramp(t, c("because the knowing was never standing outside those processes") + 0.4, 0.8)} size={190} />],
        ["because the knowing was never standing outside those processes", 960, 750, <Wd c={GOLD} s={30}>the knowing: never standing outside the processes</Wd>, { d: 0.8 }],
        ["It is a first glimpse of", 960, 820, <K c={VIOLET} s={28}>a first glimpse of non-duality</K>, { pop: true }],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 24: the riverbed kept
export const BKeptScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const cr = c("The plasticity gets credited to spacetime itself");
  const bend = ramp(t, cr, 1) * (0.6 + 0.4 * Math.sin((t - cr) * 1.8));
  const water = 1 - ramp(t, c("The river was taken away") + 0.4, 1.6);
  const bed = ramp(t, c("The riverbed was kept"), 1);
  return (
    <AbsoluteFill>
      <Phase to="So this view took away the single clock">
        <Items items={[
          ["But the glimpse is easily stopped halfway", 960, 110, <Wd c={CHALK} s={42} serif>the glimpse, stopped halfway</Wd>],
          ["The plasticity gets credited to spacetime itself", 960, 430, <Grid bend={bend} c={TEAL} />],
          ["The plasticity gets credited to spacetime itself", 960, 760, <K c={WARM} s={30}>spacetime itself, the new solid thing, doing the stretching</K>, { d: 1, pop: true }],
        ]} />
      </Phase>
      <Phase from="So this view took away the single clock">
        <Items items={[
          ["So this view took away the single clock", 500, 150, <SK c={DIM} s={28} at="So this view took away the single clock" d={0.8}>the single clock</SK>, { pop: true }],
          ["So this view took away the single clock", 960, 150, <SK c={DIM} s={28} at="So this view took away the single clock" d={1.8}>the universal now</SK>, { d: 1, pop: true }],
          ["So this view took away the single clock", 1420, 150, <SK c={DIM} s={28} at="So this view took away the single clock" d={2.8}>the empty stage</SK>, { d: 2, pop: true }],
          ["What it kept was spacetime, the fields and the frames", 960, 260, <Wd c={CHALK} s={30}>kept: taken as there, independent of anyone looking</Wd>],
        ]} />
        <At x={960} y={480} o={ramp(t, c("What it kept was spacetime, the fields and the frames") + 0.6, 0.8)}>
          <River w={1300} h={200} water={water} bed={bed} />
        </At>
        <Items items={[
          ["The river was taken away", 960, 330, <Wd c={TEAL} s={28}>the river: taken away</Wd>, { d: 0.6, until: "The riverbed was kept" }],
          ["The riverbed was kept", 960, 480, <Wd c={CHALK} s={36} serif>spacetime · fields · frames</Wd>, { d: 0.8 }],
          ["The riverbed was kept", 960, 690, <K c={WARM} s={30}>what this view kept, unexamined: the riverbed</K>, { d: 1.2, pop: true }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 25: the lived hour
export const BLivedScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const e = ramp(t, c("and nothing alike in experience") + 0.4, 1.6);
  return (
    <AbsoluteFill>
      <Items items={[
        ["Then a different question came in", 960, 120, <SK c={DIM} s={32} at="But, what is the time we live">what is time out there?</SK>],
        ["But, what is the time we live", 960, 220, <Wd c={GOLD} s={50} serif>what is the time we live?</Wd>, { d: 0.3 }],
        ["An hour in a dentist's chair", 600, 400, <Clock size={170} />, { pop: true }],
        ["An hour in a dentist's chair", 600, 520, <Wd s={28}>in a dentist's chair</Wd>, { d: 0.3 }],
        ["and an hour with an old friend", 1320, 400, <Clock size={170} c={TEAL} />, { pop: true }],
        ["and an hour with an old friend", 1320, 520, <Wd s={28}>with an old friend</Wd>, { d: 0.3 }],
        ["and an hour with an old friend", 960, 400, <Wd c={ICE} s={30}>same hour on the clock</Wd>, { d: 1.2 }],
        ["and nothing alike in experience", 960, 610, <Wd c={VIOLET} s={28}>in experience</Wd>],
        ["and nothing alike in experience", 600, 720, <Wd c={WARM} s={26}>endless</Wd>, { d: 1.4 }],
        ["and nothing alike in experience", 1320, 720, <Wd c={TEAL} s={26}>gone in a blink</Wd>, { d: 1.4 }],
      ]} />
      <Svg>
        <DrawPath d="M 360 665 L 840 665" p={e} color={WARM} width={16} len={480} />
        <DrawPath d="M 1260 665 L 1380 665" p={e} color={TEAL} width={16} len={120} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 26: the dropped cup
export const BCupScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const f0 = c("Watch someone across the room drop a cup") + 1.2;
  const fall = clamp01((t - f0) / 0.6);
  const cy = 380 + 260 * fall * fall;
  const hit = t > f0 + 0.6;
  const s0 = c("Sight and sound reach the brain at different speeds") + 0.4;
  return (
    <AbsoluteFill>
      <Svg><line x1={300} y1={680} x2={700} y2={680} stroke={DIM} strokeWidth={4} opacity={ramp(t, f0 - 1, 0.5)} /></Svg>
      <Ring x={500} y={665} p={hit ? ((t - f0 - 0.6) % 1.4) / 1.4 : 0} r0={10} r1={110} color={GOLD} />
      <At x={430} y={460} o={ramp(t, f0 - 1, 0.5)}><Person c={VIOLET} size={200} /></At>
      <At x={500} y={hit ? 660 : cy} o={ramp(t, f0 - 1, 0.5)}><Cup broken={hit} /></At>
      <Flow x1={540} y1={650} x2={1290} y2={360} color={ICE} p={ramp(t, s0, 0.4)} />
      <Flow x1={540} y1={665} x2={1290} y2={440} color={GOLD} p={ramp(t, s0, 2.4)} />
      <Items items={[
        ["Watch someone across the room drop a cup", 960, 110, <Wd c={CHALK} s={42} serif>someone across the room drops a cup</Wd>],
        ["Watch someone across the room drop a cup", 1400, 420, <Head p={ramp(t, c("Watch someone across the room drop a cup") + 0.4, 1.4)} s={0.8} />],
        ["You see it hit the floor and hear the crash", 1450, 330, <Eye />, { pop: true }],
        ["You see it hit the floor and hear the crash", 900, 300, <K c={ICE} s={26}>see it hit</K>, { pop: true, d: 0.3, until: "Sight and sound reach the brain at different speeds" }],
        ["You see it hit the floor and hear the crash", 900, 560, <K c={GOLD} s={26}>hear the crash</K>, { pop: true, d: 1, until: "Sight and sound reach the brain at different speeds" }],
        ["You see it hit the floor and hear the crash", 900, 430, <Wd c={CHALK} s={26}>at the same instant</Wd>, { d: 1.8, until: "Sight and sound reach the brain at different speeds" }],
        ["It feels like a single", 960, 200, <SK c={DIM} s={30} at="The brain sciences show that this seamless present is put together" d={0.8}>a single, ready-made now</SK>, { pop: true }],
        ["The brain sciences show that this seamless present is put together", 960, 790, <Wd c={GOLD} s={36} serif>this seamless present is put together</Wd>, { d: 1 }],
        ["Sight and sound reach the brain at different speeds", 860, 420, <Wd c={ICE} s={26}>sight · fast</Wd>, { d: 0.4 }],
        ["Sight and sound reach the brain at different speeds", 960, 590, <Wd c={GOLD} s={26}>sound · slower</Wd>, { d: 0.8 }],
        ["Sight and sound reach the brain at different speeds", 1410, 450, <Orb size={80} color={VIOLET} core={1} />, { pop: true, d: 3 }],
        ["Sight and sound reach the brain at different speeds", 1420, 620, <Wd c={VIOLET} s={26}>bound into one event</Wd>, { d: 3.3 }],
        ["It holds back a fraction of a second", 1420, 690, <K c={VIOLET} s={26}>held back: a fraction of a second</K>, { pop: true }],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 26: the flash and the width of the present
export const BFlashScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const fl = c("What we see at the moment of a flash");
  const br = ramp(t, c("depends on what happens in the next") + 0.2, 1.2);
  const w = c("And the felt present has width");
  return (
    <AbsoluteFill>
      <Phase to="And the felt present has width">
        <Svg>
          <DrawPath d="M 360 460 L 1560 460" p={ramp(t, fl, 1)} color={CHALK} width={4} len={1200} />
          <DrawPath d="M 560 420 L 560 400 L 1000 400 L 1000 420" p={br} color={GOLD} width={4} len={480} />
        </Svg>
        <Ring x={560} y={460} p={((t - fl) % 1.6) / 1.6} r0={10} r1={90} color={GOLD} />
        <Items items={[
          ["What we see at the moment of a flash", 960, 130, <Wd c={CHALK} s={40} serif>what we see at a flash</Wd>],
          ["What we see at the moment of a flash", 560, 460, <Orb size={60} color={GOLD} core={1} />, { pop: true }],
          ["What we see at the moment of a flash", 560, 530, <Wd s={28}>flash</Wd>],
          ["depends on what happens in the next", 780, 350, <Wd c={GOLD} s={28}>the next 80 milliseconds</Wd>, { d: 0.6 }],
          ["depends on what happens in the next", 960, 640, <Wd c={CHALK} s={34} serif>depends on what comes after</Wd>, { d: 1.4 }],
        ]} />
      </Phase>
      <Phase from="And the felt present has width">
        <Svg>
          <DrawPath d="M 560 290 L 560 540" p={ramp(t, w, 0.8)} color={DIM} width={3} len={250} />
          <DrawPath d="M 1080 300 C 1120 480 1180 500 1320 500 C 1460 500 1520 480 1560 300" p={ramp(t, w + 0.8, 1.4)} color={GOLD} width={6} len={700} />
          <DrawPath d="M 1180 560 L 1460 560" p={ramp(t, w + 2, 0.8)} color={TEAL} width={4} len={280} />
        </Svg>
        <Items items={[
          ["And the felt present has width", 960, 130, <Wd c={CHALK} s={40} serif>the felt present has width</Wd>],
          ["And the felt present has width", 560, 620, <SK c={DIM} s={28} at="William James called it" d={1.5}>a knife-edge</SK>],
          ["And the felt present has width", 1320, 610, <Wd c={TEAL} s={28}>a width, not a point</Wd>, { d: 2.2 }],
          ["William James called it", 1320, 700, <K c={GOLD} s={30}>a saddle-back · William James</K>, { pop: true }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 27: the lag trap, struck; the web of conditions
export const BLagScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const lt = c("a true now out there, which we see late");
  const web = c("all are processes in the same web of conditions");
  const meet = c("The present is what forms when those conditions meet");
  const nodes: [number, number, string][] = [[520, 300, ICE], [520, 580, GOLD], [1400, 300, VIOLET], [1400, 580, TEAL]];
  return (
    <AbsoluteFill>
      <Phase to="Light crossing the room, sound reaching the ear, neurons firing">
        <Flow x1={720} y1={360} x2={1220} y2={360} color={DIM} p={ramp(t, lt + 0.6, 1.2)} />
        <Items items={[
          ["It is easy to hear this as lag", 960, 120, <Wd c={CHALK} s={42} serif>heard as lag?</Wd>],
          ["a true now out there, which we see late", 540, 360,
            <div style={{ width: 340, height: 150, border: `3px dashed ${GOLD}`, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(10,12,30,0.5)" }}>
              <Wd c={GOLD} s={30} serif>a true now, out there</Wd></div>, { pop: true }],
          ["a true now out there, which we see late", 1320, 360, <Eye />, { pop: true, d: 1.2 }],
          ["a true now out there, which we see late", 1320, 440, <Wd c={DIM} s={26}>seen late</Wd>, { d: 1.6 }],
          ["back in through the back door", 960, 580, <K c={WARM} s={28}>Newton's objective now, back through the back door</K>, { pop: true }],
          ["back in through the back door", 960, 380, <Cross p={ramp(t, c("back in through the back door") + 1.4, 0.8)} size={320} />],
        ]} />
      </Phase>
      <Phase from="Light crossing the room, sound reaching the ear, neurons firing">
        {nodes.map(([x, y, col], i) => <Flow key={i} x1={x} y1={y} x2={960} y2={440} color={col} p={ramp(t, web + i * 0.25, 0.8)} />)}
        <Svg>
          <g opacity={ramp(t, web + 1, 0.8) * 0.5} stroke={DIM} strokeWidth={2} strokeDasharray="8 10">
            <line x1={520} y1={300} x2={1400} y2={300} /><line x1={520} y1={580} x2={1400} y2={580} />
            <line x1={520} y1={300} x2={520} y2={580} /><line x1={1400} y1={300} x2={1400} y2={580} />
          </g>
        </Svg>
        <Ring x={960} y={440} p={t > meet ? ((t - meet) % 2) / 2 : 0} r0={30} r1={140} color={GOLD} />
        <Items items={[
          ["Light crossing the room, sound reaching the ear, neurons firing", 520, 300, <K c={ICE} s={26}>light crossing the room</K>, { pop: true }],
          ["Light crossing the room, sound reaching the ear, neurons firing", 520, 580, <K c={GOLD} s={26}>sound reaching the ear</K>, { pop: true, d: 0.8 }],
          ["Light crossing the room, sound reaching the ear, neurons firing", 1400, 300, <K c={VIOLET} s={26}>neurons firing</K>, { pop: true, d: 1.6 }],
          ["all are processes in the same web of conditions", 1400, 580, <K c={TEAL} s={26}>the cup, the room</K>, { pop: true }],
          ["all are processes in the same web of conditions", 960, 140, <Wd c={CHALK} s={38} serif>one web of conditions</Wd>, { d: 0.6 }],
          ["The present is what forms when those conditions meet", 960, 440, <Orb size={90} color={GOLD} core={1} />, { pop: true }],
          ["The present is what forms when those conditions meet", 960, 740, <Wd c={GOLD} s={36} serif>the present: what forms where they meet</Wd>, { d: 0.6 }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 28: no clock inside
export const BNoClockScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const net = c("Networks of neurons time intervals");
  return (
    <AbsoluteFill>
      <Phase to="Networks of neurons time intervals">
        <Items items={[
          ["psychologists looked for a clock inside the brain", 960, 120, <Wd c={CHALK} s={40} serif>a clock inside the brain?</Wd>],
          ["psychologists looked for a clock inside the brain", 960, 440, <Head p={ramp(t, c("psychologists looked for a clock inside the brain"), 1.6)}><Clock size={120} c={VIOLET} /></Head>],
          ["The evidence now points elsewhere", 960, 410, <Cross p={ramp(t, c("The evidence now points elsewhere") + 0.3, 1)} size={150} />],
          ["The evidence now points elsewhere", 960, 680, <Wd c={WARM} s={30}>not found there</Wd>, { d: 0.8 }],
        ]} />
      </Phase>
      <Phase from="Networks of neurons time intervals" to="The brain does not read time off a hidden clock">
        <Network />
        <Svg><DrawPath d="M 660 640 L 1260 640" p={((t - net) % 4) / 4} color={GOLD} width={10} len={600} /></Svg>
        <Items items={[
          ["Networks of neurons time intervals", 960, 140, <Wd c={VIOLET} s={38} serif>activity changing, state by state</Wd>],
          ["Networks of neurons time intervals", 960, 710, <Wd c={GOLD} s={28}>the changing state itself times the interval</Wd>, { d: 1.2 }],
        ]} />
      </Phase>
      <Phase from="The brain does not read time off a hidden clock">
        <Items items={[
          ["The brain does not read time off a hidden clock", 960, 250, <SK c={DIM} s={32} at="It names duration on change">reading time off a hidden clock</SK>],
          ["It names duration on change", 960, 420, <Wd c={TEAL} s={46} serif>duration is named on change</Wd>, { d: 0.4 }],
          ["It names duration on change", 960, 600, <K c={GOLD} s={36}>more change, more time</K>, { pop: true, d: 1.6 }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 29: the anaesthesia test
export const BAnaesthesiaScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const h = c("Three hours have passed on the clock");
  const p = ramp(t, h + 0.4, 1.8);
  return (
    <AbsoluteFill>
      <Svg>
        <DrawPath d="M 680 240 L 1340 240" p={ramp(t, c("and then a nurse is saying your name") - 0.6, 0.8)} color={DIM} width={3} len={660} />
        <DrawPath d="M 360 470 L 1500 470" p={p} color={TEAL} width={14} len={1140} />
        <DrawPath d="M 360 600 L 620 600" p={p} color={VIOLET} width={14} len={260} />
        <DrawPath d="M 1460 600 L 1500 600" p={ramp(t, h + 2.2, 0.4)} color={VIOLET} width={14} len={40} />
      </Svg>
      <Items items={[
        ["Anyone who has had surgery can check this", 960, 110, <Wd c={GOLD} s={42} serif>a test anyone can check</Wd>],
        ["you count backward from ten", 330, 240, <Wd c={CHALK} s={44}>10</Wd>, { pop: true }],
        ["you count backward from ten", 430, 240, <Wd c={CHALK} s={44}>9</Wd>, { pop: true, d: 0.7 }],
        ["you count backward from ten", 520, 240, <Wd c={CHALK} s={44}>8</Wd>, { pop: true, d: 1.3 }],
        ["you count backward from ten", 610, 240, <Wd c={CHALK} s={44}>7</Wd>, { pop: true, d: 1.9 }],
        ["and then a nurse is saying your name", 1010, 210, <Wd c={DIM} s={24}>nothing</Wd>],
        ["and then a nurse is saying your name", 1560, 240, <K c={GREEN} s={28}>"…your name"</K>, { pop: true, d: 0.4 }],
        ["and then a nurse is saying your name", 1560, 320, <Wd c={DIM} s={22}>another room</Wd>, { d: 1 }],
        ["Three hours have passed on the clock", 1700, 470, <Clock size={110} c={TEAL} rate={10} />, { pop: true }],
        ["Three hours have passed on the clock", 930, 420, <Wd c={TEAL} s={28}>on the clock: three hours</Wd>, { d: 0.8 }],
        ["Three hours have passed on the clock", 1040, 650, <Wd c={VIOLET} s={28}>in experience: none</Wd>, { d: 2.2 }],
        ["If time were a river flowing by itself", 960, 750, <SK c={ICE} s={28} at="it should have carried you through those hours" d={1.4}>a river by itself would have carried you through</SK>],
        ["it should have carried you through those hours", 960, 830, <Wd c={GOLD} s={30} serif>it did not</Wd>, { d: 2 }],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 30: absorption read as a container (struck); moved indoors
export const BIndoorsScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const ring = ramp(t, c("a glimpse of a timeless awareness"), 1);
  const mom = ramp(t, c("standing still while the moments pass through it"), 0.6);
  const wr = c("What goes wrong is the reading");
  const mv = ramp(t, c("The river had been moved indoors") - 0.4, 1.6);
  const tm = c("Time had moved from the world into the mind");
  return (
    <AbsoluteFill>
      <Phase to="Time had moved from the world into the mind">
        <Svg>
          <circle cx={960} cy={440} r={230} fill="none" stroke={VIOLET} strokeWidth={4} strokeDasharray="14 12" opacity={ring} style={{ filter: `drop-shadow(0 0 10px ${VIOLET})` }} />
          {Array.from({ length: 7 }).map((_, i) => {
            const x = 560 + ((t * 120 + i * 120) % 840);
            return <circle key={i} cx={x} cy={440 + Math.sin(i * 2) * 60} r={10} fill={GOLD} opacity={mom * Math.sin(((x - 560) / 840) * Math.PI)} />;
          })}
        </Svg>
        <Items items={[
          ["Here time is felt as mine", 960, 110, <Wd c={CHALK} s={42} serif>time, felt as mine</Wd>],
          ["In deep absorption, time seems to stop altogether", 960, 460, <Sitter />, { pop: true }],
          ["In deep absorption, time seems to stop altogether", 1420, 260, <Clock size={110} c={DIM} ph={0} />, { d: 0.6, pop: true }],
          ["In deep absorption, time seems to stop altogether", 1420, 350, <Wd c={DIM} s={24}>seems to stop</Wd>, { d: 1 }],
          ["a glimpse of a timeless awareness", 960, 720, <SK c={VIOLET} s={28} at="What goes wrong is the reading" d={0.8}>a timeless awareness, unmoving, moments passing through it</SK>, { d: 0.4 }],
          ["The experience is genuine", 480, 250, <K c={GREEN} s={28}>the experience: genuine</K>, { pop: true }],
          ["What goes wrong is the reading", 960, 440, <Cross p={ramp(t, wr + 0.4, 0.9)} size={330} />],
          ["What goes wrong is the reading", 960, 810, <Wd c={WARM} s={30}>what goes wrong: the reading</Wd>, { d: 1.2 }],
        ]} />
      </Phase>
      <Phase from="Time had moved from the world into the mind">
        <Items items={[
          ["Time had moved from the world into the mind", 960, 120, <Wd c={WARM} s={36} serif>a new container: the mind</Wd>],
          ["Time had moved from the world into the mind", 1300, 460, <Head p={ramp(t, tm, 1.4)} c={VIOLET} s={1.1} />],
          ["Time had moved from the world into the mind", 500, 650, <Wd c={ICE} s={26}>the world</Wd>],
          ["Time had moved from the world into the mind", 1300, 680, <Wd c={VIOLET} s={26}>the mind</Wd>, { d: 0.6 }],
          ["The river had been moved indoors", 960, 790, <Wd c={GOLD} s={34} serif>the river, moved indoors</Wd>, { d: 1 }],
          ["The river had been moved indoors", 1300, 450, <Cross p={ramp(t, c("The river had been moved indoors") + 2.2, 0.8)} size={300} />],
        ]} />
        <At x={500 + 830 * mv} y={480 - 20 * mv} s={1 - 0.45 * mv} o={ramp(t, tm, 0.6)}><Waves w={360} /></At>
      </Phase>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 31: where is time?
export const BWhereScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const dim = 1 - 0.65 * ramp(t, c("asks something else"), 1);
  return (
    <AbsoluteFill>
      <Items items={[["The first three views each asked: where is time", 960, 120, <Wd c={CHALK} s={46} serif>where is time?</Wd>]]} />
      <div style={{ position: "absolute", inset: 0, opacity: dim }}>
        <Items items={[
          ["Out there, in a river", 420, 300, <Waves w={240} />, { pop: true }],
          ["Out there, in a river", 420, 410, <K c={ICE} s={28}>out there, in a river</K>],
          ["Out there, in spacetime", 960, 300, <SpaceGrid />, { pop: true }],
          ["Out there, in spacetime", 960, 410, <K c={TEAL} s={28}>out there, in spacetime</K>],
          ["In here, in the mind", 1500, 300, <Head p={1} s={0.4} />, { pop: true }],
          ["In here, in the mind", 1500, 410, <K c={VIOLET} s={28}>in here, in the mind</K>],
        ]} />
      </div>
      <Items items={[
        ["asks something else", 960, 540, <K c={GOLD} s={30}>Nāgārjuna asks something else</K>, { pop: true }],
        ["Can time be found at all", 960, 650, <Wd c={GOLD} s={54} serif>can time be found at all?</Wd>],
        ["as a thing in its own right, anywhere", 960, 740, <Wd c={CHALK} s={28}>as a thing in its own right, anywhere?</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 32: the three times
export const BThreeTimesScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const tk = c("Take away before and after, and now loses its meaning"), lr = c("as left does without right");
  const a = c("If the present depended on the past"), b = c("If it is not there in the past");
  const e = c("So the three times hold only as designations made together");
  const q = ramp(t, e, 1.4);
  const slide = between(t, a + 0.6, b, 0.9);
  const gone = ramp(t, b + 2, 0.8) * (1 - q);
  const away = between(t, tk + 0.4, a, 0.6);
  const L = (x0: number, y0: number, x1: number, y1: number) => [x0 + (x1 - x0) * q, y0 + (y1 - y0) * q];
  const [px, py] = L(960 - 380 * slide, 360, 960, 300);
  const [ax, ay] = L(580, 360, 880, 440);
  const [fx, fy] = L(1340, 360, 1040, 440);
  const show = ramp(t, c("Only that it comes after the past and before the future"), 0.6);
  const circ = (x: number, y: number, col: string, label: string, o = 1, dash = false) => (
    <g opacity={o * show}>
      <circle cx={x} cy={y} r={110} fill={`${col}1c`} stroke={col} strokeWidth={4} strokeDasharray={dash ? "10 10" : undefined} style={{ filter: `drop-shadow(0 0 8px ${col})` }} />
      <text x={x} y={y + 10} textAnchor="middle" fill={CHALK} fontSize={32} fontFamily="SourceSans">{label}</text>
    </g>
  );
  const right = ramp(t, lr, 0.5) * (1 - ramp(t, lr + 1.4, 0.6));
  const lrOut = 1 - ramp(t, a, 0.5);
  return (
    <AbsoluteFill>
      <Svg>
        {circ(ax, ay, ICE, "past", 1 - 0.85 * away)}
        {circ(fx, fy, TEAL, "future", 1 - 0.85 * away)}
        {circ(px, py, GOLD, slide > 0.8 ? "= past" : "present", 1 - 0.6 * Math.max(gone, 0.7 * away), gone > 0.3 || away > 0.5)}
        <line x1={690} y1={360} x2={850} y2={360} stroke={WARM} strokeWidth={4} strokeDasharray="10 12" opacity={between(t, b + 0.4, e) * (1 - q)} />
      </Svg>
      <At x={860} y={740} o={ramp(t, lr, 0.5) * lrOut * (1 - 0.6 * ramp(t, lr + 1.6, 0.6))}><K c={ICE} s={28}>left</K></At>
      <At x={1060} y={740} o={right * lrOut}><K c={ICE} s={28}>right</K></At>
      <Items items={[
        ["What makes the present the present", 960, 110, <Wd c={CHALK} s={44} serif>what makes the present the present?</Wd>],
        ["Only that it comes after the past and before the future", 960, 560, <Wd c={CHALK} s={30}>after the past · before the future</Wd>, { d: 0.5, until: "Take away before and after, and now loses its meaning" }],
        ["Take away before and after, and now loses its meaning", 960, 560, <Wd c={WARM} s={30}>no before, no after: "now" loses its meaning</Wd>, { d: 0.3, until: "If the present depended on the past" }],
        ["as left does without right", 960, 810, <Wd c={CHALK} s={26}>as "left" does without "right"</Wd>, { d: 1, until: "If the present depended on the past" }],
        ["If the present depended on the past", 960, 560, <Wd c={WARM} s={30}>in the past? then it would be past</Wd>, { d: 1, until: "If it is not there in the past" }],
        ["If it is not there in the past", 960, 560, <Wd c={WARM} s={30}>not in the past? then how could it depend on it?</Wd>, { d: 0.4, until: "So the three times hold only as designations made together" }],
        ["So the three times hold only as designations made together", 960, 650, <Wd c={GOLD} s={38} serif>designated together, each through the others</Wd>, { d: 1.2 }],
        ["So the three times hold only as designations made together", 960, 740, <Wd c={CHALK} s={28}>none stands alone</Wd>, { d: 2 }],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 32: relativity's now and Nāgārjuna's now
export const BOpeningScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const r = c("Relativity showed that now, across distance");
  const tilt = Math.sin((t - r) * 1.2) * 14 * ramp(t, r + 1, 1);
  const h = c("shows that now depends on before and after even here");
  return (
    <AbsoluteFill>
      <Svg>
        <g opacity={ramp(t, r, 0.6)}>
          <circle cx={300} cy={400} r={14} fill={ICE} /><circle cx={820} cy={400} r={14} fill={ICE} />
          <line x1={300} y1={400} x2={820} y2={400} stroke={DIM} strokeWidth={3} strokeDasharray="8 10" />
          <line x1={260} y1={400} x2={860} y2={400} stroke={TEAL} strokeWidth={4} transform={`rotate(${tilt} 560 400)`} style={{ filter: `drop-shadow(0 0 6px ${TEAL})` }} />
        </g>
        <g opacity={ramp(t, h, 0.6)}>
          <DrawPath d="M 1380 400 L 1160 400" p={ramp(t, h + 0.6, 0.8)} color={ICE} width={4} len={220} />
          <DrawPath d="M 1400 400 L 1620 400" p={ramp(t, h + 1.2, 0.8)} color={TEAL} width={4} len={220} />
          <circle cx={1390} cy={400} r={18} fill={GOLD} style={{ filter: `drop-shadow(0 0 10px ${GOLD})` }} />
        </g>
      </Svg>
      <Items items={[
        ["Relativity showed that now, across distance", 960, 120, <Wd c={GOLD} s={42} serif>two kinds of dependence</Wd>],
        ["Relativity showed that now, across distance", 560, 330, <Wd c={TEAL} s={26}>"now", far apart</Wd>, { d: 0.6 }],
        ["Relativity showed that now, across distance", 560, 520, <K c={ICE} s={26}>relativity: now depends on the frame</K>, { d: 1.2 }],
        ["shows that now depends on before and after even here", 1140, 350, <Wd c={ICE} s={26}>before</Wd>, { d: 0.8 }],
        ["shows that now depends on before and after even here", 1640, 350, <Wd c={TEAL} s={26}>after</Wd>, { d: 1.4 }],
        ["shows that now depends on before and after even here", 1390, 450, <Wd c={GOLD} s={26}>now, here</Wd>, { d: 0.4 }],
        ["shows that now depends on before and after even here", 1390, 520, <K c={GOLD} s={26}>Nāgārjuna: depends on before and after</K>, { d: 1.8 }],
        ["with no distance at all", 960, 680, <Wd c={CHALK} s={36} serif>even here, with no distance at all</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 33: not caught
export const BCaughtScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const ox = 240 + ((t * 160) % 560);
  const ch = c("Time is designated on change");
  return (
    <AbsoluteFill>
      <Phase to="So time is not an item we catch">
        <At x={ox} y={330} o={ramp(t, c("a time that does not stay is not grasped"), 0.5)}><Orb size={50} color={GOLD} /></At>
        <Svg><circle cx={1400} cy={330} r={80} fill="none" stroke={DIM} strokeWidth={4} strokeDasharray="12 12" opacity={ramp(t, c("and a time that stays is not found"), 0.6)} /></Svg>
        <Items items={[
          ["a time that does not stay is not grasped", 520, 390, <Hand size={130} />, { pop: true }],
          ["a time that does not stay is not grasped", 520, 520, <Wd c={GOLD} s={30}>does not stay: not grasped</Wd>, { d: 0.6 }],
          ["and a time that stays is not found", 1400, 330, <Wd c={DIM} s={56}>?</Wd>],
          ["and a time that stays is not found", 1400, 520, <Wd c={ICE} s={30}>stays: not found</Wd>, { d: 0.6 }],
          ["A moment that lasted unchanged would be frozen", 1400, 620, <Note c={CHALK} s={24} w={420}>unchanged, it would be frozen, not passing</Note>],
        ]} />
      </Phase>
      <Phase from="So time is not an item we catch">
        <Svg>
          {Array.from({ length: 9 }).map((_, i) => {
            const k = Math.floor(t * 2 + i) % 3;
            return <circle key={i} cx={640 + i * 80} cy={600} r={14 + k * 5} fill={[TEAL, GOLD, VIOLET][k]} opacity={ramp(t, ch + 0.6 + i * 0.1, 0.4)} />;
          })}
        </Svg>
        <Items items={[
          ["So time is not an item we catch", 960, 260, <SK c={DIM} s={32} at="Time is designated on change">time: an item to catch</SK>],
          ["Time is designated on change", 960, 420, <Wd c={GOLD} s={50} serif>time is designated on change</Wd>, { d: 0.4 }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 34: the stage, and the actors looked for
export const BThingsScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const nf = ramp(t, c("And not a single thing is found"), 0.8);
  const df = ramp(t, c("The Dharma looks for the actors as well") + 0.8, 0.8);
  return (
    <AbsoluteFill>
      <Phase to="Physics took away the stage and kept the actors">
        <Svg>
          {[560, 760, 1160, 1360].map((x, i) => <circle key={x} cx={x} cy={360} r={44} fill={nf > 0.5 ? "none" : `${ICE}33`} stroke={ICE} strokeWidth={4}
            strokeDasharray={nf > 0.5 ? "10 10" : undefined} opacity={ramp(t, c("if time depends on things, how could there be time without things") + i * 0.3, 0.5) * (1 - 0.5 * nf)} />)}
        </Svg>
        <Items items={[
          ["if time depends on things, how could there be time without things", 960, 130, <Wd c={CHALK} s={40} serif>without things, how could there be time?</Wd>],
          ["if time depends on things, how could there be time without things", 960, 360, <Clock size={120} />, { pop: true, d: 1.4 }],
          ["eighteen centuries early", 960, 520, <K c={TEAL} s={28}>Einstein's answer, eighteen centuries early</K>, { pop: true }],
          ["And not a single thing is found", 960, 640, <Wd c={GOLD} s={42} serif>and not a single thing is found</Wd>, { d: 0.3 }],
        ]} />
      </Phase>
      <Phase from="Physics took away the stage and kept the actors">
        <Svg><path d="M 560 560 L 1360 560 L 1300 470 L 620 470 Z" fill={`${DIM}22`} stroke={DIM} strokeWidth={3} opacity={1 - 0.6 * ramp(t, c("Physics took away the stage and kept the actors") + 1, 0.8)} /></Svg>
        {[760, 960, 1160].map((x, i) => <At key={x} x={x} y={390} o={1 - 0.5 * df}><Actor c={[ICE, GOLD, TEAL][i]} dash={df > 0.5} /></At>)}
        <Items items={[
          ["Physics took away the stage and kept the actors", 960, 620, <SK c={DIM} s={28} at="Physics took away the stage and kept the actors" d={1}>the stage</SK>],
          ["Physics took away the stage and kept the actors", 960, 160, <K c={ICE} s={30}>physics: stage gone, actors kept</K>, { d: 1.6 }],
          ["The Dharma looks for the actors as well", 960, 720, <Wd c={GOLD} s={38} serif>the Dharma looks for the actors too</Wd>],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- order
export const ORDER_B: [string, "open" | "newton" | "einstein" | "mind" | "enquiry" | "hurdle" | "truths" | "huayan" | "night", React.ReactNode][] = [
  ["Relativity also says that clocks run at different rates", "einstein", <BGpsScene />],
  ["And here is what time running slower means", "einstein", <BTogetherScene />],
  ["Now bring those four everyday assumptions to relativity", "einstein", <BTwinScene />],
  ["Held inside that framework, relativity has to be made to fit", "einstein", <BEnlargeScene />],
  ["Other physicists change the framework instead", "einstein", <BPathsScene />],
  ["Sitting with this begins to loosen the feel of a solid world", "mind", <BPlasticScene />],
  ["But the glimpse is easily stopped halfway", "einstein", <BKeptScene />],
  ["Then a different question came in", "mind", <BLivedScene />],
  ["Watch someone across the room drop a cup", "mind", <BCupScene />],
  ["What we see at the moment of a flash", "mind", <BFlashScene />],
  ["It is easy to hear this as lag", "mind", <BLagScene />],
  ["psychologists looked for a clock inside the brain", "mind", <BNoClockScene />],
  ["Anyone who has had surgery can check this", "night", <BAnaesthesiaScene />],
  ["Here time is felt as mine", "mind", <BIndoorsScene />],
  ["The first three views each asked: where is time", "enquiry", <BWhereScene />],
  ["What makes the present the present", "enquiry", <BThreeTimesScene />],
  ["Relativity showed that now, across distance", "enquiry", <BOpeningScene />],
  ["a time that does not stay is not grasped", "enquiry", <BCaughtScene />],
  ["if time depends on things, how could there be time without things", "enquiry", <BThingsScene />],
];
