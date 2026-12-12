// AA72 v2, part D (paragraphs 50-60): the six-link chain, the taste in ordinary moments, Huayan's ten times and the
// guard, one complete stroke and Dōgen's firewood, the ticking clock, the bell at noon, the mountain, production seen
// through, the rainbow, waiting and the train at nine, the clock on the wall.
// Stance: time, awareness, the web, the totality or an eternal now are never drawn as a ground or container except to
// be struck out; mutual dependence is drawn flat; clocks and trains keep working on screen.
import React from "react";
import { AbsoluteFill } from "remotion";
import {
  At, CHALK, DIM, DrawPath, Flow, GOLD, GREEN, ICE, ROSE, Ring, Strike, Sun, Svg, TEAL, VIOLET, WARM,
  ramp, useCue, useT,
} from "../../lib";
import { Items, K, Note, Phase, SK, Wd } from "./common";

export const PHRASES_D: string[] = [
  // 50
  "So the whole path links up as one chain",
  "The solid clock cracks",
  "Time is a working name, like a chariot",
  "named on its parts and found nowhere among them",
  "There is no watcher here and no solid world there",
  "Nothing is left outside",
  "And the last link is one complete stroke",
  // 51
  "the taste came in ordinary moments",
  "walking, hearing traffic in the distance, washing a cup",
  "The whole universe appears completely occupied with this one event",
  "This moment is not a thin slice of a long river",
  "Nothing is left over, standing outside it",
  // 52
  "gathered this into one formula, the ten times",
  "Past, present and future are defined only through one another",
  "a memory or a plan, appearing now",
  "Three times three make nine",
  "The tenth is the one",
  "But the guard matters",
  "as in a box",
  "That would be the eternal now",
  "The times enter one another",
  "As five fingers make a fist",
  "and do not lose the fingers",
  // 53
  "Without the time framework, what is here is one complete stroke",
  "This sound, wholly sound",
  "This seeing, wholly seeing",
  "Lined up in time",
  "neither the same as before, nor cut off from it",
  "Firewood dwells in its own place as firewood",
  "Ash does not turn back into firewood",
  "Not two worlds",
  "One appearing, seen without the framework",
  // 54
  "Listen to a clock",
  "Each tick is wholly a tick",
  "Look for the time behind the ticks",
  "No river under them",
  "And the ticks are not dark",
  "That is the subjective become objective, tasted",
  // 55
  "The bell rings at noon",
  "The sound is vivid, and then gone",
  "You can say correctly that it began at noon",
  "What falls away is only a thing that does the arising",
  "Change is not denied",
  "It is met without a thing that changes",
  // 56
  "On the mountain, nothing feels faster",
  "The ageing, the thoughts, the motion and the tick",
  "There is no further time behind them",
  "Intimate, and light",
  // 57
  "And the seamless taste opens the next insight",
  "To say this produces that",
  "does the brain produce the mind",
  "or does awareness produce the world",
  "finds no producer",
  "Mutual dependence has no hierarchy and no sequence",
  "Time does not produce change",
  "no subject given here and no object given there",
  "The feeling that everything must come from something",
  "It is not how things are",
  // 58
  "Think of a rainbow",
  "Red and orange are clearly distinct",
  "You can predict it from the angle of the sun",
  "Walk on, and it moves with you",
  "Two people a few metres apart",
  "There is no master rainbow",
  "Nothing produces it",
  "And it is not unreal",
  "Empty, and working",
  // 59
  "Waiting is just waiting",
  "Hurrying is just hurrying",
  "None of this stops a clock",
  "The train leaves at nine, and you can miss it",
  "Bodies age",
  "actions done now ripen later",
  "What goes is only the extra picture",
  // 60
  "So look at the clock on the wall",
  "It is right",
  "It agrees with the others",
  "no time is found behind it, ticking by itself",
  "Nothing is missing",
  "Time, fully working, and nowhere found",
];

// ---------------------------------------------------------------- drawings
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
/** Ease-in progress (for a train pulling away). */
const go = (t: number, a: number, d: number) => { const x = Math.min(1, Math.max(0, (t - a) / d)); return x * x; };

/** A wall clock; the second hand ticks once a second. */
const Clock: React.FC<{ size?: number; c?: string; h?: number; m?: number; tick?: boolean; dashed?: boolean }> =
  ({ size = 160, c: col = CHALK, h = 9, m = 0, tick = true, dashed }) => {
    const { t } = useT();
    const r = size / 2 - 6;
    return (
      <svg width={size} height={size} viewBox={`${-size / 2} ${-size / 2} ${size} ${size}`} style={{ overflow: "visible", filter: `drop-shadow(0 0 8px ${col})` }}>
        <circle r={r} fill="rgba(10,12,30,0.6)" stroke={col} strokeWidth={4} strokeDasharray={dashed ? "10 8" : undefined} />
        {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={0} y1={-r * 0.8} x2={0} y2={-r * 0.94} stroke={col} strokeWidth={i % 3 ? 2 : 4} transform={`rotate(${i * 30})`} />)}
        <line x1={0} y1={0} x2={0} y2={-r * 0.48} stroke={col} strokeWidth={6} strokeLinecap="round" transform={`rotate(${h * 30 + m * 0.5})`} />
        <line x1={0} y1={0} x2={0} y2={-r * 0.74} stroke={col} strokeWidth={4} strokeLinecap="round" transform={`rotate(${m * 6})`} />
        {tick && <line x1={0} y1={r * 0.15} x2={0} y2={-r * 0.8} stroke={WARM} strokeWidth={2} transform={`rotate(${Math.floor(t) * 6})`} />}
        <circle r={5} fill={col} />
      </svg>
    );
  };

/** A train of three carriages, the engine on the right. */
const Train: React.FC<{ dx?: number; c?: string }> = ({ dx = 0, c: col = TEAL }) => (
  <svg width={420} height={130} viewBox="0 0 420 130" style={{ overflow: "visible", filter: `drop-shadow(0 0 6px ${col})` }}>
    <line x1={-30} y1={120} x2={450} y2={120} stroke={DIM} strokeWidth={3} />
    <g transform={`translate(${dx} 0)`} stroke={col} strokeWidth={3} fill="rgba(95,211,198,0.12)">
      {[0, 140, 280].map((x) => (
        <g key={x}>
          <rect x={x + 4} y={30} width={130} height={72} rx={x === 280 ? 28 : 10} />
          {[0, 1, 2].map((k) => <rect key={k} x={x + 16 + k * 38} y={44} width={28} height={22} rx={4} fill="rgba(241,236,224,0.25)" />)}
          <circle cx={x + 30} cy={108} r={10} /><circle cx={x + 108} cy={108} r={10} />
        </g>
      ))}
    </g>
  </svg>
);

/** A train at a platform with a nine o'clock sign; it pulls away from `leave`. */
const Departure: React.FC<{ leave: number; scale?: number }> = ({ leave, scale = 1 }) => {
  const { t } = useT();
  const g = go(t, leave, 5);
  return (
    <div style={{ transform: `scale(${scale})`, position: "relative", width: 420, height: 230 }}>
      <div style={{ position: "absolute", left: 140, top: 0 }}><K c={GOLD} s={26}>9:00</K></div>
      <div style={{ position: "absolute", left: 0, top: 90, opacity: 1 - g * 0.9 }}><Train dx={g * 260} /></div>
    </div>
  );
};

/** Three figures: child, adult, elder. */
const Ages: React.FC = () => (
  <svg width={260} height={170} viewBox="0 0 260 170" style={{ overflow: "visible", filter: `drop-shadow(0 0 6px ${ROSE})` }}>
    <g stroke={ROSE} strokeWidth={3.5} fill="none" strokeLinecap="round">
      <circle cx={40} cy={110} r={11} /><path d="M 40 121 L 40 145 M 40 130 L 28 138 M 40 130 L 52 138 M 40 145 L 32 165 M 40 145 L 48 165" />
      <circle cx={125} cy={48} r={15} /><path d="M 125 63 L 125 115 M 125 78 L 105 98 M 125 78 L 145 98 M 125 115 L 112 165 M 125 115 L 138 165" />
      <circle cx={208} cy={66} r={15} /><path d="M 210 81 Q 220 100 212 125 M 214 92 L 236 108 M 212 125 L 202 165 M 212 125 L 222 165 M 238 104 L 240 165" />
    </g>
  </svg>
);

/** A seed, then its fruit. */
const SeedFruit: React.FC = () => (
  <svg width={260} height={110} viewBox="0 0 260 110" style={{ overflow: "visible", filter: `drop-shadow(0 0 6px ${ROSE})` }}>
    <ellipse cx={40} cy={60} rx={18} ry={26} fill="rgba(160,130,90,0.4)" stroke={WARM} strokeWidth={3} />
    <path d="M 80 60 L 160 60 M 148 50 L 160 60 L 148 70" stroke={DIM} strokeWidth={3} fill="none" />
    <circle cx={210} cy={62} r={34} fill="rgba(255,143,163,0.25)" stroke={ROSE} strokeWidth={3} />
    <path d="M 210 28 q 8 -14 22 -16" stroke={GREEN} strokeWidth={3} fill="none" />
  </svg>
);

/** Five fingers closing into a fist (p 0..1); each finger keeps its own colour. */
const Fist: React.FC<{ p: number }> = ({ p }) => {
  const cols = [GOLD, TEAL, VIOLET, ROSE];
  return (
    <svg width={340} height={320} viewBox="-170 -180 340 320" style={{ overflow: "visible" }}>
      <rect x={-110} y={-20} width={220} height={140} rx={40} fill="rgba(241,236,224,0.08)" stroke={CHALK} strokeWidth={3} />
      {cols.map((col, i) => {
        const x = lerp(-105 + i * 56, -104 + i * 54, p), y = lerp(-170, -60, p), hgt = lerp(150, 70, p);
        return <rect key={i} x={x} y={y} width={46} height={hgt} rx={22} fill={`${col}33`} stroke={col} strokeWidth={3.5}
          transform={`rotate(${lerp((i - 1.5) * 8, 0, p)} ${x + 23} ${y + hgt})`} style={{ filter: `drop-shadow(0 0 6px ${col})` }} />;
      })}
      <rect x={lerp(-170, -100, p)} y={lerp(-10, 20, p)} width={lerp(46, 150, p)} height={46} rx={22} fill={`${ICE}33`} stroke={ICE} strokeWidth={3.5}
        transform={`rotate(${lerp(-35, 0, p)} ${lerp(-147, -100, p)} 40)`} />
    </svg>
  );
};

/** Small everyday icons for the taste. */
const Steps: React.FC = () => (
  <svg width={220} height={140} viewBox="0 0 220 140" style={{ filter: `drop-shadow(0 0 6px ${GOLD})` }}>
    {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={30 + i * 55} cy={i % 2 ? 50 : 90} rx={14} ry={24} fill="rgba(228,194,122,0.25)" stroke={GOLD} strokeWidth={3} transform={`rotate(70 ${30 + i * 55} ${i % 2 ? 50 : 90})`} />)}
  </svg>
);
const Traffic: React.FC = () => {
  const { t } = useT();
  return (
    <svg width={240} height={140} viewBox="0 0 240 140" style={{ overflow: "visible", filter: `drop-shadow(0 0 6px ${ICE})` }}>
      <path d="M 20 90 L 30 62 L 60 50 L 110 50 L 140 70 L 160 72 L 160 90 Z" fill="rgba(169,221,242,0.15)" stroke={ICE} strokeWidth={3} />
      <circle cx={50} cy={92} r={12} fill="none" stroke={ICE} strokeWidth={3} /><circle cx={130} cy={92} r={12} fill="none" stroke={ICE} strokeWidth={3} />
      {[0, 1, 2].map((k) => <path key={k} d={`M ${180 + k * 18} 40 q 14 30 0 60`} fill="none" stroke={ICE} strokeWidth={2.5} opacity={0.3 + 0.7 * ((Math.sin(t * 3 - k) + 1) / 2)} />)}
    </svg>
  );
};
const Cup: React.FC = () => {
  const { t } = useT();
  return (
    <svg width={200} height={150} viewBox="0 0 200 150" style={{ overflow: "visible", filter: `drop-shadow(0 0 6px ${TEAL})` }}>
      {[0, 1, 2].map((k) => <line key={k} x1={80 + k * 14} y1={((t * 60 + k * 20) % 50)} x2={80 + k * 14} y2={((t * 60 + k * 20) % 50) + 16} stroke={TEAL} strokeWidth={3} strokeLinecap="round" />)}
      <path d="M 50 60 L 140 60 L 130 135 L 60 135 Z" fill="rgba(95,211,198,0.15)" stroke={CHALK} strokeWidth={3} />
      <path d="M 138 75 C 170 75 170 115 132 115" fill="none" stroke={CHALK} strokeWidth={3} />
    </svg>
  );
};

/** A flowing river band of width w, with an optional thin slice marked. */
const River: React.FC<{ w?: number; slice?: boolean; c?: string }> = ({ w = 1200, slice = true, c: col = ICE }) => {
  const { t } = useT();
  return (
    <svg width={w} height={110} style={{ overflow: "hidden" }}>
      {[0, 1, 2].map((k) => {
        const off = (t * 70 + k * 90) % 160;
        return <path key={k} d={`M ${-160 + off} ${30 + k * 25} ${Array.from({ length: Math.ceil(w / 80) + 3 }).map(() => "q 40 -12 80 0").join(" ")}`} fill="none" stroke={k % 2 ? TEAL : col} strokeWidth={3} opacity={0.6} />;
      })}
      {slice && <rect x={w / 2 - 10} y={4} width={20} height={102} fill="rgba(255,122,89,0.25)" stroke={WARM} strokeWidth={2} />}
    </svg>
  );
};

/** A green tick. */
const Tick: React.FC<{ s?: number; c?: string }> = ({ s = 40, c: col = GREEN }) => (
  <svg width={s} height={s} viewBox="0 0 40 40" style={{ filter: `drop-shadow(0 0 6px ${col})` }}>
    <path d="M 6 21 L 16 31 L 34 9" fill="none" stroke={col} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Anything with a strike line sweeping across it at `at` (a cue). */
const Struck: React.FC<{ at: string; d?: number; children: React.ReactNode }> = ({ at, d = 0, children }) => {
  const c = useCue();
  return <div style={{ position: "relative", display: "inline-block" }}>{children}<Strike at={c(at) + d} /></div>;
};

/** A standing figure. */
const Person: React.FC<{ c?: string; s?: number }> = ({ c: col = CHALK, s = 1 }) => (
  <svg width={70 * s} height={140 * s} viewBox="0 0 70 140" style={{ overflow: "visible", filter: `drop-shadow(0 0 6px ${col})` }}>
    <g stroke={col} strokeWidth={4} fill="none" strokeLinecap="round">
      <circle cx={35} cy={18} r={14} />
      <path d="M 35 32 L 35 88 M 35 48 L 14 72 M 35 48 L 56 72 M 35 88 L 22 134 M 35 88 L 48 134" />
    </g>
  </svg>
);

/** A figure on a chair, glancing at a door. */
const Waiter: React.FC = () => {
  const { t } = useT();
  const glance = Math.sin(t * 1.3) > 0.6 ? 10 : 0;
  const shift = Math.sin(t * 0.9) * 3;
  return (
    <svg width={420} height={240} viewBox="0 0 420 240" style={{ overflow: "visible", filter: `drop-shadow(0 0 6px ${VIOLET})` }}>
      <g stroke={DIM} strokeWidth={4} fill="none"><path d="M 60 120 L 60 220 M 60 150 L 140 150 L 140 220" /></g>
      <g stroke={VIOLET} strokeWidth={4} fill="none" strokeLinecap="round" transform={`translate(${shift} 0)`}>
        <circle cx={80 + glance} cy={62} r={16} />
        <path d="M 80 78 L 84 145 L 140 148 L 146 218 M 82 100 L 118 126" />
      </g>
      <rect x={300} y={30} width={100} height={190} rx={4} fill="rgba(228,194,122,0.08)" stroke={GOLD} strokeWidth={3} />
      <circle cx={318} cy={130} r={5} fill={GOLD} />
    </svg>
  );
};

/** A running figure with motion lines. */
const Runner: React.FC = () => {
  const { t } = useT();
  const k = Math.sin(t * 9) * 14;
  return (
    <svg width={260} height={200} viewBox="0 0 260 200" style={{ overflow: "visible", filter: `drop-shadow(0 0 6px ${TEAL})` }}>
      <g stroke={TEAL} strokeWidth={4} fill="none" strokeLinecap="round">
        <circle cx={150} cy={36} r={15} />
        <path d={`M 146 51 L 130 112 M 140 70 L ${170 + k / 2} ${92 - k / 3} M 140 70 L ${110 - k / 2} 90 M 130 112 L ${150 + k} 180 M 130 112 L ${106 - k} 172`} />
      </g>
      {[0, 1, 2].map((i) => <line key={i} x1={20} y1={60 + i * 30} x2={80} y2={60 + i * 30} stroke={TEAL} strokeWidth={3} opacity={0.3 + 0.2 * i} strokeLinecap="round" />)}
    </svg>
  );
};

/** A temple bell; swing (degrees) rocks it from the top. */
const Bell: React.FC<{ size?: number; swing?: number; color?: string }> = ({ size = 220, swing = 0, color = GOLD }) => (
  <svg width={size} height={size * 1.1} viewBox="0 0 200 220" style={{ overflow: "visible", transform: `rotate(${swing}deg)`, transformOrigin: "50% 5%",
    filter: `drop-shadow(0 0 12px ${color}99)` }}>
    <path d="M90 8 Q100 0 110 8 L110 22 L90 22 Z" fill={`${color}55`} stroke={color} strokeWidth={4} />
    <path d="M100 22 Q52 24 48 90 L42 160 Q30 172 22 180 L178 180 Q170 172 158 160 L152 90 Q148 24 100 22 Z" fill={`${color}33`} stroke={color} strokeWidth={5} strokeLinejoin="round" />
    <path d="M52 140 L148 140" stroke={color} strokeWidth={3} opacity={0.7} />
    <circle cx={100} cy={196} r={14} fill={`${color}66`} stroke={color} strokeWidth={4} />
  </svg>
);

/** A small box holding one link of the chain. */
const LinkBox: React.FC<{ c: string; children: React.ReactNode }> = ({ c: col, children }) => (
  <div style={{ width: 240, height: 180, borderRadius: 22, border: `3px solid ${col}`, background: "rgba(10,12,30,0.6)", boxShadow: `0 0 26px ${col}55`,
    display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>{children}</div>
);

/** Firewood: three logs. */
const Logs: React.FC = () => (
  <svg width={240} height={150} viewBox="0 0 240 150" style={{ overflow: "visible", filter: `drop-shadow(0 0 6px ${WARM})` }}>
    {[[30, 90], [110, 90], [70, 40]].map(([x, y], i) => (
      <g key={i}>
        <rect x={x} y={y} width={100} height={46} rx={10} fill="rgba(160,110,60,0.35)" stroke={WARM} strokeWidth={3} />
        <ellipse cx={x + 100} cy={y + 23} rx={12} ry={23} fill="rgba(228,194,122,0.3)" stroke={GOLD} strokeWidth={3} />
      </g>
    ))}
  </svg>
);
/** Ash: a low grey mound. */
const Ash: React.FC = () => (
  <svg width={240} height={150} viewBox="0 0 240 150" style={{ overflow: "visible", filter: `drop-shadow(0 0 6px ${DIM})` }}>
    <path d="M 20 130 Q 120 50 220 130 Z" fill="rgba(164,158,144,0.3)" stroke={DIM} strokeWidth={3} />
    {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={70 + i * 20} cy={110 - (i % 3) * 10} r={3} fill={CHALK} opacity={0.6} />)}
  </svg>
);

/** Rainbow: colour bands that blend, with no line between them. */
const RCOL = ["#FF5A5A", "#FF9F43", "#FFE066", "#8FD49A", "#5DADE2", "#9B7BFF"];
const Rainbow: React.FC<{ r?: number; band?: number; p?: number }> = ({ r = 360, band = 22, p = 1 }) => (
  <svg width={2 * r + 40} height={r + 30} viewBox={`${-r - 20} ${-r - 20} ${2 * r + 40} ${r + 30}`} style={{ overflow: "visible", opacity: 0.85 }}>
    <g style={{ filter: `blur(${band * 0.22}px)` }}>
      {RCOL.map((col, i) => {
        const rr = r - i * band;
        const len = Math.PI * rr;
        return <path key={i} d={`M ${-rr} 0 A ${rr} ${rr} 0 0 1 ${rr} 0`} fill="none" stroke={col} strokeWidth={band + 2}
          strokeDasharray={len} strokeDashoffset={len * (1 - p)} />;
      })}
    </g>
  </svg>
);

// ---------------------------------------------------------------- scenes
// 50: the six links
const LX = [210, 510, 810, 1110, 1410, 1710];
const LCUE = [
  "The solid clock cracks",
  "Time is a working name, like a chariot",
  "named on its parts and found nowhere among them",
  "There is no watcher here and no solid world there",
  "Nothing is left outside",
  "And the last link is one complete stroke",
];
const LCOL = [ICE, GOLD, TEAL, VIOLET, ROSE, GOLD];
// link 3 comes in after the chariot sentence ends ("Dependent arising is spontaneous presence" occurs twice in the script)
const LD = [0, 0, 2.6, 0, 0, 0];
export const DChainScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const crack = ramp(t, c(LCUE[0]) + 0.6, 0.8);
  const parts = ramp(t, c(LCUE[1]) + 1, 1.2);
  const spont = c(LCUE[2]) + LD[2] + 0.4;
  const stroke = ramp(t, c(LCUE[5]) + 0.5, 1.4);
  const inner: React.ReactNode[] = [
    <div style={{ position: "relative", width: 130, height: 130 }}>
      <Clock size={130} c={ICE} />
      <svg width={130} height={130} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <DrawPath d="M 30 10 L 52 46 L 40 64 L 70 96 L 62 122" p={crack} color={WARM} width={4} len={160} />
      </svg>
    </div>,
    <svg width={200} height={130} viewBox="0 0 200 130" style={{ overflow: "visible", filter: `drop-shadow(0 0 6px ${GOLD})` }}>
      <g stroke={GOLD} strokeWidth={3.5} fill="rgba(228,194,122,0.15)">
        <path d="M 40 40 L 130 40 L 140 80 L 40 80 Z" transform={`translate(0 ${-parts * 18})`} />
        <circle cx={70 - parts * 30} cy={95} r={26} fill="none" />
        <circle cx={120 + parts * 30} cy={95} r={26} fill="none" />
        <line x1={140} y1={70} x2={196} y2={50} transform={`translate(${parts * 10} ${-parts * 30})`} />
      </g>
    </svg>,
    <svg width={200} height={140} viewBox="-100 -70 200 140" style={{ overflow: "visible" }}>
      {[[-60, -30, TEAL], [10, -40, GOLD], [60, 20, ROSE], [-20, 30, ICE], [-70, 40, VIOLET], [50, -10, GREEN]].map(([x, y, col], i) => {
        const a = spont + i * 0.35;
        const p = ramp(t, a, 0.4);
        return <circle key={i} cx={x as number} cy={y as number} r={10 * p} fill={col as string} style={{ filter: `drop-shadow(0 0 8px ${col})` }} />;
      })}
    </svg>,
    <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "center" }}>
      <SK c={VIOLET} s={20} at={LCUE[3]} d={1}>a watcher here</SK>
      <SK c={ICE} s={20} at={LCUE[3]} d={1.6}>a solid world there</SK>
    </div>,
    <div style={{ width: 120, height: 120, borderRadius: 60, border: `4px solid ${ROSE}`, boxShadow: `0 0 40px ${ROSE}, inset 0 0 30px ${ROSE}66`,
      display: "flex", alignItems: "center", justifyContent: "center" }}><Wd c={CHALK} s={20}>this moment</Wd></div>,
    <svg width={220} height={140} viewBox="0 0 220 140" style={{ overflow: "visible" }}>
      <DrawPath d="M 20 100 C 60 30 140 30 170 70 S 200 100 205 50" p={stroke} color={GOLD} width={18} len={360} />
    </svg>,
  ];
  const labels = [
    "the solid clock cracks: slower time is the shared rate of everything in one place",
    "time: a working name, like a chariot, found nowhere among its parts",
    "dependent arising is spontaneous presence",
    "so gravity slows clock and thoughts together",
    "nothing left outside: each moment fully exerted",
    "the last link: one complete stroke",
  ];
  return (
    <AbsoluteFill>
      {LX.slice(1).map((x, i) => (
        <Flow key={i} x1={LX[i] + 122} y1={360} x2={x - 122} y2={360} color={GOLD} p={ramp(t, c(LCUE[i + 1]) + LD[i + 1] - 0.2, 0.6)} width={3} />
      ))}
      <Items items={[
        ["So the whole path links up as one chain", 960, 130, <Wd c={CHALK} s={44} serif>The whole path: one chain</Wd>],
        ...LCUE.map((cue, i): [string, number, number, React.ReactNode, { d: number; pop: boolean }] =>
          [cue, LX[i], 360, <LinkBox c={LCOL[i]}>{inner[i]}</LinkBox>, { d: LD[i], pop: true }]),
        ...LCUE.map((cue, i): [string, number, number, React.ReactNode, { d: number }] =>
          [cue, LX[i], 540, <Note c={LCOL[i]} s={22} w={250}>{labels[i]}</Note>, { d: LD[i] + 0.4 }]),
        ["There is no watcher here and no solid world there", 960, 720, <Wd c={CHALK} s={28}>the physical and the mental no longer divide</Wd>, { d: 3, until: "Nothing is left outside" }],
        ["And the last link is one complete stroke", 960, 720, <Wd c={GOLD} s={34} serif>six links, one chain</Wd>, { d: 2 }],
      ]} />
    </AbsoluteFill>
  );
};

// 51: the taste in ordinary moments
export const DTasteScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const whole = c("The whole universe appears completely occupied with this one event");
  return (
    <AbsoluteFill>
      <Phase to="This moment is not a thin slice of a long river">
        <Items items={[
          ["the taste came in ordinary moments", 960, 120, <Wd c={CHALK} s={40} serif>After anatta: ordinary moments</Wd>],
          ["walking, hearing traffic in the distance, washing a cup", 520, 330, <Steps />, { pop: true }],
          ["walking, hearing traffic in the distance, washing a cup", 960, 330, <Traffic />, { d: 0.8, pop: true }],
          ["walking, hearing traffic in the distance, washing a cup", 1400, 330, <Cup />, { d: 1.8, pop: true }],
          ["walking, hearing traffic in the distance, washing a cup", 520, 460, <Wd c={GOLD} s={26}>walking</Wd>, { d: 0.2 }],
          ["walking, hearing traffic in the distance, washing a cup", 960, 460, <Wd c={ICE} s={26}>traffic, far off</Wd>, { d: 1 }],
          ["walking, hearing traffic in the distance, washing a cup", 1400, 460, <Wd c={TEAL} s={26}>washing a cup</Wd>, { d: 2 }],
          ["The whole universe appears completely occupied with this one event", 960, 640, <Wd c={GOLD} s={34} serif>the whole universe occupied with this one event</Wd>],
        ]} />
        <Ring x={1400} y={330} p={t > whole ? ((t - whole) / 2.5) % 1 : 0} r0={80} r1={360} color={GOLD} />
      </Phase>
      <Phase from="This moment is not a thin slice of a long river">
        <Items items={[
          ["This moment is not a thin slice of a long river", 960, 160, <River w={1200} />],
          ["This moment is not a thin slice of a long river", 960, 290, <SK c={DIM} s={28} at="This moment is not a thin slice of a long river" d={2.2}>a thin slice of a long river</SK>, { d: 0.6 }],
          ["This moment is not a thin slice of a long river", 960, 480, (
            <div style={{ width: 170, height: 170, borderRadius: 85, border: `4px solid ${GOLD}`, boxShadow: `0 0 50px ${GOLD}, inset 0 0 40px ${GOLD}66`,
              display: "flex", alignItems: "center", justifyContent: "center" }}><Wd c={CHALK} s={28}>this moment</Wd></div>
          ), { d: 2.8, pop: true }],
          ["Nothing is left over, standing outside it", 1400, 480, <SK c={DIM} s={26} at="Nothing is left over, standing outside it" d={1.4}>something left over, outside</SK>, { pop: true }],
          ["Nothing is left over, standing outside it", 960, 700, <Wd c={GOLD} s={36} serif>nothing left over</Wd>, { d: 1.8 }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

// 52: the ten times, the guard, five fingers
const TIMES = ["past", "present", "future"];
const TCOL = [VIOLET, GOLD, TEAL];
const cell = (r: number, k: number) => ({ x: 960 + (k - 1) * 230, y: 400 + (r - 1) * 84 });
const TENTH = { x: 960, y: 650 };
export const DTenTimesScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const tenth = c("The tenth is the one");
  const enter = c("The times enter one another");
  const cellNode = (r: number, k: number) => (
    <div style={{ width: 206, height: 64, borderRadius: 10, border: `2px solid ${TCOL[r]}`, background: `${TCOL[r]}1f`, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Wd c={CHALK} s={22}>{`${TIMES[k]} of ${TIMES[r]}`}</Wd>
    </div>
  );
  return (
    <AbsoluteFill>
      <Phase to="But the guard matters">
        {TIMES.flatMap((_, r) => TIMES.map((__, k) => {
          const { x, y } = cell(r, k);
          return <Flow key={`${r}${k}`} x1={TENTH.x} y1={TENTH.y} x2={x} y2={y} color={GOLD} p={ramp(t, tenth + 0.4 + (r * 3 + k) * 0.12, 0.6)} width={2} pulses={false} />;
        }))}
        <Items items={[
          ["gathered this into one formula, the ten times", 960, 100, <Wd c={GOLD} s={42} serif>Huayan: the ten times</Wd>],
          ["Past, present and future are defined only through one another", 960, 210, (
            <div style={{ display: "flex", gap: 18, alignItems: "center" }}>
              <K c={VIOLET} s={26}>past</K><Wd c={CHALK} s={30}>⇄</Wd><K c={GOLD} s={26}>present</K><Wd c={CHALK} s={30}>⇄</Wd><K c={TEAL} s={26}>future</K>
            </div>
          ), { pop: true }],
          ["Past, present and future are defined only through one another", 960, 278, <Wd c={DIM} s={24}>each defined only through the others</Wd>, { d: 0.8 }],
          ...[0, 1, 2].map((k): [string, number, number, React.ReactNode, { d: number; pop: boolean }] =>
            ["a memory or a plan, appearing now", cell(1, k).x, cell(1, k).y, cellNode(1, k), { d: k * 0.3, pop: true }]),
          ["a memory or a plan, appearing now", 450, cell(1, 0).y, <Note c={VIOLET} s={22} w={200}>a memory, appearing now</Note>, { d: 0.5 }],
          ["a memory or a plan, appearing now", 1470, cell(1, 2).y, <Note c={TEAL} s={22} w={200}>a plan, appearing now</Note>, { d: 1 }],
          ...[0, 2].flatMap((r) => [0, 1, 2].map((k): [string, number, number, React.ReactNode, { d: number; pop: boolean }] =>
            ["Three times three make nine", cell(r, k).x, cell(r, k).y, cellNode(r, k), { d: (r ? 0.9 : 0) + k * 0.2, pop: true }])),
          ["Three times three make nine", 1520, 316, <K c={GOLD} s={32}>nine</K>, { d: 1.8, pop: true }],
          ["The tenth is the one", TENTH.x, TENTH.y, <K c={GOLD} s={30}>the tenth</K>, { pop: true }],
          ["The tenth is the one", 960, 750, <Wd c={GOLD} s={28}>one thought-moment holds all nine, lacking nothing</Wd>, { d: 1.4 }],
        ]} />
      </Phase>
      <Phase from="But the guard matters" to="The times enter one another">
        <Items items={[
          ["But the guard matters", 960, 120, <Wd c={WARM} s={44} serif>The guard</Wd>],
          ["But the guard matters", 960, 330, (
            <Struck at="That would be the eternal now" d={1.6}>
              <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                <div style={{ width: 170, height: 140, border: `3px solid ${DIM}`, borderRadius: 8, background: "rgba(164,158,144,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Clock size={100} c={DIM} />
                </div>
                <Wd c={DIM} s={28}>all of history packed into a moment</Wd>
              </div>
            </Struck>
          ), { d: 1, pop: true }],
          ["as in a box", 960, 460, <Wd c={DIM} s={28}>as in a box</Wd>],
          ["That would be the eternal now", 960, 590, <SK c={WARM} s={28} at="That would be the eternal now" d={2.4}>the eternal now: the container moved inside</SK>, { pop: true }],
        ]} />
      </Phase>
      <Phase from="The times enter one another">
        {[[0, 1], [1, 2], [0, 2]].map(([a, b], i) => (
          <Flow key={i} x1={300 + a * 180} y1={a === 0 && b === 2 ? 300 : 360} x2={300 + b * 180} y2={a === 0 && b === 2 ? 300 : 360}
            color={TEAL} p={ramp(t, enter + 0.5 + i * 0.3, 0.7)} width={3} />
        ))}
        <Items items={[
          ["The times enter one another", 960, 120, <Wd c={TEAL} s={40} serif>The times enter one another</Wd>],
          ...TIMES.map((w, i): [string, number, number, React.ReactNode, { pop: boolean }] =>
            ["The times enter one another", 300 + i * 180, 410, <K c={TCOL[i]} s={26}>{w}</K>, { pop: true }]),
          ["The times enter one another", 480, 530, <Note c={CHALK} s={24} w={460}>before and after, short and long: not lost</Note>, { d: 2.5 }],
          ["As five fingers make a fist", 1360, 400, <Fist p={ramp(t, c("As five fingers make a fist") + 0.6, 1.8)} />, { pop: true }],
          ["As five fingers make a fist", 1360, 640, <Wd c={GOLD} s={34} serif>five fingers, one fist</Wd>, { d: 0.5 }],
          ["and do not lose the fingers", 1360, 730, <Wd c={CHALK} s={28}>each finger kept</Wd>, { pop: true }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

// 53: one complete stroke; firewood and ash
const smallStroke = (x: number, y: number) => `M ${x - 70} ${y + 15} C ${x - 30} ${y - 25} ${x + 30} ${y - 20} ${x + 70} ${y + 5}`;
export const DStrokeScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const big = ramp(t, c("Without the time framework, what is here is one complete stroke") + 0.8, 1.6);
  const lined = c("Lined up in time");
  const back = c("Ash does not turn back into firewood");
  const xs = [480, 720, 960, 1200, 1440];
  return (
    <AbsoluteFill>
      <Phase to="Lined up in time">
        <Svg><DrawPath d="M 680 340 C 780 230 1000 250 1080 320 S 1220 390 1260 290" p={big} color={GOLD} width={28} len={900} /></Svg>
        <Items items={[
          ["Without the time framework, what is here is one complete stroke", 960, 130, <Wd c={CHALK} s={40} serif>Without the time framework</Wd>],
          ["Without the time framework, what is here is one complete stroke", 960, 480, <Wd c={GOLD} s={36} serif>one complete stroke</Wd>, { d: 1.6 }],
          ["This sound, wholly sound", 620, 620, <K c={ICE} s={30}>this sound, wholly sound</K>, { pop: true }],
          ["This seeing, wholly seeing", 1300, 620, <K c={TEAL} s={30}>this seeing, wholly seeing</K>, { pop: true }],
        ]} />
      </Phase>
      <Phase from="Lined up in time" to="Firewood dwells in its own place as firewood">
        <Svg>
          <DrawPath d="M 340 400 L 1580 400" p={ramp(t, lined, 1.2)} color={DIM} width={3} len={1240} glow={false} />
          {xs.map((x, i) => <DrawPath key={i} d={smallStroke(x, 330)} p={ramp(t, lined + 0.4 + i * 0.35, 0.8)} color={[GOLD, ICE, TEAL, ROSE, VIOLET][i]} width={14} len={200} />)}
          {xs.slice(0, 4).map((x, i) => (
            <path key={i} d={`M ${x + 40} 300 Q ${x + 120} 250 ${x + 200} 300`} fill="none" stroke={CHALK} strokeWidth={2} strokeDasharray="6 7"
              opacity={ramp(t, c("neither the same as before, nor cut off from it") + 1.2, 1)} />
          ))}
        </Svg>
        <Items items={[
          ["Lined up in time", 960, 150, <Wd c={CHALK} s={34}>lined up in time, to keep appointments</Wd>],
          ["neither the same as before, nor cut off from it", 640, 520, <K c={ROSE} s={28}>not the same as before</K>, { pop: true }],
          ["neither the same as before, nor cut off from it", 1280, 520, <K c={TEAL} s={28}>not cut off from it</K>, { d: 1, pop: true }],
        ]} />
      </Phase>
      <Phase from="Firewood dwells in its own place as firewood">
        <Svg>
          <path d="M 1180 250 Q 960 170 760 250" fill="none" stroke={DIM} strokeWidth={3} strokeDasharray="10 8" opacity={ramp(t, back, 0.6)} />
          <path d="M 778 232 L 756 252 L 784 262" fill="none" stroke={DIM} strokeWidth={3} opacity={ramp(t, back, 0.6)} />
          <DrawPath d="M 900 170 L 1040 260 M 1040 170 L 900 260" p={ramp(t, back + 1.4, 0.6)} color={WARM} width={6} len={340} />
        </Svg>
        <Items items={[
          ["Firewood dwells in its own place as firewood", 960, 100, <Wd c={GOLD} s={40} serif>Dōgen: firewood and ash</Wd>],
          ["Firewood dwells in its own place as firewood", 600, 330, <Logs />, { pop: true }],
          ["Firewood dwells in its own place as firewood", 600, 460, (
            <div style={{ display: "flex", gap: 14, alignItems: "center" }}><Wd c={DIM} s={22}>before</Wd><K c={WARM} s={24}>firewood</K><Wd c={DIM} s={22}>after</Wd></div>
          ), { d: 1 }],
          ["Ash does not turn back into firewood", 1320, 330, <Ash />, { pop: true }],
          ["Ash does not turn back into firewood", 1320, 460, (
            <div style={{ display: "flex", gap: 14, alignItems: "center" }}><Wd c={DIM} s={22}>before</Wd><K c={DIM} s={24}>ash</K><Wd c={DIM} s={22}>after</Wd></div>
          ), { d: 0.5 }],
          ["Not two worlds", 960, 600, <Wd c={GOLD} s={40} serif>not two worlds</Wd>, { pop: true }],
          ["One appearing, seen without the framework", 960, 710, <Wd c={CHALK} s={28}>one appearing: without the framework, and with it</Wd>],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

// 54: the ticking clock
export const DTickScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const a = c("Each tick is wholly a tick");
  const bright = ramp(t, c("And the ticks are not dark"), 0.8);
  const n = Math.max(0, Math.min(8, Math.floor(t - a) + 1));
  return (
    <AbsoluteFill>
      {Array.from({ length: n }).map((_, k) => {
        const x = 900 + k * 100, s = a + k;
        const p = ramp(t, s, 0.25);
        return (
          <React.Fragment key={k}>
            <At x={x} y={280} o={p}>
              <div style={{ width: 34, height: 34, borderRadius: 17, background: GOLD, opacity: 0.55 + 0.45 * bright,
                boxShadow: `0 0 ${16 + bright * 30}px ${GOLD}` }} />
            </At>
            <Ring x={x} y={280} p={(t - s) / 0.9} r0={18} r1={60} color={GOLD} />
          </React.Fragment>
        );
      })}
      <Items items={[
        ["Listen to a clock", 960, 110, <Wd c={CHALK} s={42} serif>Listen to a clock</Wd>],
        ["Listen to a clock", 480, 360, <Clock size={280} c={CHALK} />, { pop: true }],
        ["Each tick is wholly a tick", 1250, 370, <Wd c={GOLD} s={28}>each tick: sharp, clear, complete</Wd>, { d: 0.5 }],
        ["Look for the time behind the ticks", 1250, 450, <Wd c={DIM} s={26}>time behind them, passing: none found</Wd>],
        ["No river under them", 1250, 560, <Struck at="No river under them" d={1.4}><River w={700} slice={false} c={DIM} /></Struck>, { o: 0.7 }],
        ["No river under them", 1250, 650, <SK c={DIM} s={24} at="No river under them" d={1.8}>a river carrying tick to tick</SK>, { d: 0.4 }],
        ["And the ticks are not dark", 960, 740, <Wd c={CHALK} s={28}>clear and vivid · no one behind them, knowing</Wd>, { until: "That is the subjective become objective, tasted" }],
        ["That is the subjective become objective, tasted", 960, 740, <Wd c={GOLD} s={34} serif>the subjective become objective, tasted</Wd>, { d: 0.4 }],
      ]} />
    </AbsoluteFill>
  );
};

// 55: the bell at noon
export const DBellScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const ring = c("The bell rings at noon") + 0.6;
  const dt = t - ring;
  const swing = dt > 0 ? Math.sin(dt * 5) * 14 * Math.exp(-dt * 0.6) : 0;
  const said = c("You can say correctly that it began at noon");
  return (
    <AbsoluteFill>
      {[0, 1, 2].map((k) => {
        const s = ring + k * 0.55;
        const on = t > s && t < ring + 4.5;
        return <Ring key={k} x={520} y={360} p={on ? ((t - s) / 1.6) % 1 : 0} r0={110} r1={380} color={GOLD} />;
      })}
      <Svg>
        <DrawPath d="M 1000 330 L 1700 330" p={ramp(t, said, 1)} color={DIM} width={3} len={700} glow={false} />
        <circle cx={1060} cy={330} r={10} fill={GOLD} opacity={ramp(t, said + 0.4, 0.4)} />
        <circle cx={1300} cy={330} r={10} fill={DIM} opacity={ramp(t, said + 1, 0.4)} />
      </Svg>
      <Items items={[
        ["The bell rings at noon", 520, 120, <K c={GOLD} s={30}>noon</K>, { pop: true }],
        ["The bell rings at noon", 520, 340, <Bell size={200} swing={swing} />, { pop: true }],
        ["The sound is vivid, and then gone", 520, 590, <Wd c={GOLD} s={30}>vivid, then gone</Wd>],
        ["You can say correctly that it began at noon", 1060, 270, <Wd c={GOLD} s={24}>began at noon</Wd>, { d: 0.4 }],
        ["You can say correctly that it began at noon", 1300, 270, <Wd c={DIM} s={24}>faded seconds later</Wd>, { d: 1 }],
        ["You can say correctly that it began at noon", 1520, 400, <div style={{ display: "flex", gap: 10, alignItems: "center" }}><Wd c={CHALK} s={26}>said correctly</Wd><Tick s={34} /></div>, { d: 1.6 }],
        ["What falls away is only a thing that does the arising", 1300, 510, <SK c={DIM} s={26} at="What falls away is only a thing that does the arising" d={1.8}>a thing that does the arising and the ceasing</SK>, { pop: true }],
        ["Change is not denied", 960, 660, <K c={TEAL} s={30}>change: not denied</K>, { pop: true }],
        ["It is met without a thing that changes", 960, 760, <Wd c={GOLD} s={32} serif>met without a thing that changes</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

// 56: the mountain
export const DMountainScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const m = ramp(t, c("On the mountain, nothing feels faster") + 0.2, 1.4);
  const items = [["ageing", ROSE, 380, 340], ["thoughts", VIOLET, 380, 470], ["motion", TEAL, 1540, 340], ["the tick", GOLD, 1540, 470]] as const;
  return (
    <AbsoluteFill>
      <Svg>
        <DrawPath d="M 560 560 L 780 400 L 860 450 L 960 320 L 1080 430 L 1160 390 L 1360 560 Z" p={m} color={ICE} width={4} len={1500} fill={`rgba(169,221,242,${0.08 * m})`} />
      </Svg>
      <Items items={[
        ["On the mountain, nothing feels faster", 960, 110, <Wd c={CHALK} s={40} serif>On the mountain, nothing feels faster</Wd>],
        ["On the mountain, nothing feels faster", 960, 260, <Person c={CHALK} s={0.7} />, { d: 1 }],
        ["On the mountain, nothing feels faster", 1070, 250, <Clock size={80} c={ICE} />, { d: 1.3, pop: true }],
        ...items.map(([w, col, x, y], i): [string, number, number, React.ReactNode, { d: number; pop: boolean }] =>
          ["The ageing, the thoughts, the motion and the tick", x, y, <K c={col} s={28}>{w}</K>, { d: i * 0.6, pop: true }]),
        ["The ageing, the thoughts, the motion and the tick", 960, 620, <Wd c={GOLD} s={30}>all the time there is</Wd>, { d: 2.8 }],
        ["There is no further time behind them", 960, 700, <SK c={DIM} s={26} at="There is no further time behind them" d={1.6}>a further time behind them, felt passing</SK>, { pop: true }],
        ["Intimate, and light", 960, 790, <Wd c={GOLD} s={40} serif>intimate, and light</Wd>, { pop: true }],
      ]} />
    </AbsoluteFill>
  );
};

// 57: production seen through
export const DProductionScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const flat = c("Mutual dependence has no hierarchy and no sequence");
  const nodes = [["brain", ROSE], ["mind", VIOLET], ["awareness", GOLD], ["world", TEAL]] as const;
  const nx = (i: number) => 480 + i * 320;
  const up = (x: number, a: number) => <Flow x1={x} y1={640} x2={x} y2={500} color={DIM} p={ramp(t, a, 0.6)} width={3} pulses />;
  return (
    <AbsoluteFill>
      <Phase to="Mutual dependence has no hierarchy and no sequence">
        {up(560, c("does the brain produce the mind") + 0.5)}
        {up(1360, c("or does awareness produce the world") + 0.5)}
        <Svg>
          <DrawPath d="M 820 270 L 1080 340" p={ramp(t, c("To say this produces that") + 0.5, 0.6)} color={DIM} width={3} len={300} glow={false} />
        </Svg>
        <Items items={[
          ["And the seamless taste opens the next insight", 960, 110, <Wd c={CHALK} s={40} serif>The next insight: production</Wd>],
          ["To say this produces that", 760, 260, <K c={GOLD} s={28}>this</K>, { pop: true }],
          ["To say this produces that", 1160, 350, <K c={CHALK} s={26}>that</K>, { d: 0.6, pop: true }],
          ["To say this produces that", 1450, 270, <Note c={DIM} s={22} w={280}>one side first, more basic</Note>, { d: 1.2 }],
          ["does the brain produce the mind", 560, 690, <SK c={ROSE} s={28} at="finds no producer" d={0.8}>brain</SK>, { pop: true }],
          ["does the brain produce the mind", 560, 460, <SK c={VIOLET} s={28} at="finds no producer" d={0.8}>mind</SK>, { d: 0.8, pop: true }],
          ["or does awareness produce the world", 1360, 690, <SK c={GOLD} s={28} at="finds no producer" d={1.2}>awareness</SK>, { pop: true }],
          ["or does awareness produce the world", 1360, 460, <SK c={TEAL} s={28} at="finds no producer" d={1.2}>world</SK>, { d: 0.8, pop: true }],
          ["finds no producer", 960, 570, <Wd c={GOLD} s={32} serif>Nāgārjuna: no producer</Wd>, { pop: true }],
        ]} />
      </Phase>
      <Phase from="Mutual dependence has no hierarchy and no sequence">
        {nodes.slice(1).map((_, i) => (
          <Flow key={i} x1={nx(i) + 80} y1={250} x2={nx(i + 1) - 80} y2={250} color={TEAL} p={ramp(t, flat + 0.6 + i * 0.3, 0.6)} width={3} dash />
        ))}
        <Items items={[
          ["Mutual dependence has no hierarchy and no sequence", 960, 110, <Wd c={TEAL} s={38} serif>Mutual dependence: no hierarchy, no sequence</Wd>],
          ...nodes.map(([w, col], i): [string, number, number, React.ReactNode, { d: number; pop: boolean }] =>
            ["Mutual dependence has no hierarchy and no sequence", nx(i), 250, <K c={col} s={26}>{w}</K>, { d: 0.3 + i * 0.15, pop: true }]),
          ["Mutual dependence has no hierarchy and no sequence", 960, 320, <Wd c={DIM} s={24}>nothing comes first</Wd>, { d: 2 }],
          ["Time does not produce change", 760, 420, <SK c={ICE} s={26} at="Time does not produce change" d={1}>time → change</SK>, { pop: true }],
          ["Time does not produce change", 1160, 420, <SK c={ICE} s={26} at="Time does not produce change" d={2.4}>change → time</SK>, { d: 1.6, pop: true }],
          ["no subject given here and no object given there", 760, 530, <SK c={VIOLET} s={24} at="no subject given here and no object given there" d={0.8}>a subject given here</SK>, { pop: true }],
          ["no subject given here and no object given there", 1160, 530, <SK c={TEAL} s={24} at="no subject given here and no object given there" d={1.4}>an object given there</SK>, { d: 0.6, pop: true }],
          ["no subject given here and no object given there", 960, 600, <Wd c={WARM} s={24}>substantialism falls away</Wd>, { d: 2.4 }],
          ["The feeling that everything must come from something", 960, 690, <Wd c={CHALK} s={26}>"everything comes from something": a habit of analysis, inside one framework</Wd>],
          ["It is not how things are", 960, 780, <Wd c={GOLD} s={32} serif>conventional · it works · not how things are</Wd>, { pop: true }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

// 58: the rainbow
export const DRainbowScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const draw = ramp(t, c("Think of a rainbow") + 0.3, 1.6);
  const walk = ramp(t, c("Walk on, and it moves with you") + 0.3, 2.2) * 160;
  const angle = ramp(t, c("You can predict it from the angle of the sun") + 0.6, 0.8);
  return (
    <AbsoluteFill>
      <Phase to="Two people a few metres apart">
        <At x={960 + walk} y={560}><Rainbow r={340} band={22} p={draw} /></At>
        <Svg>
          <line x1={200} y1={200} x2={960 + walk} y2={700} stroke={GOLD} strokeWidth={2} strokeDasharray="8 8" opacity={angle * 0.8} />
        </Svg>
        <Items items={[
          ["Think of a rainbow", 960, 110, <Wd c={CHALK} s={42} serif>Think of a rainbow</Wd>],
          ["Red and orange are clearly distinct", 330, 430, <div style={{ display: "flex", gap: 10 }}><K c={RCOL[0]} s={24}>red</K><K c={RCOL[1]} s={24}>orange</K></div>, { pop: true }],
          ["Red and orange are clearly distinct", 330, 510, <Note c={CHALK} s={22} w={280}>clearly distinct, and no line found between</Note>, { d: 1 }],
          ["You can predict it from the angle of the sun", 200, 200, <Sun size={110} rot={t * 10} />, { pop: true }],
          ["You can predict it from the angle of the sun", 1600, 300, <Note c={GOLD} s={22} w={300}>predictable: the sun's angle, where you stand</Note>, { d: 1 }],
          ["Think of a rainbow", 960, 700, <div style={{ transform: `translateX(${walk}px)` }}><Person c={CHALK} s={0.8} /></div>, { d: 1 }],
          ["Walk on, and it moves with you", 1600, 420, <Wd c={TEAL} s={26}>walk on: it moves with you</Wd>, { d: 0.6 }],
        ]} />
      </Phase>
      <Phase from="Two people a few metres apart" to="Nothing produces it">
        <Items items={[
          ["Two people a few metres apart", 960, 110, <Wd c={CHALK} s={38} serif>Two people, two rainbows</Wd>],
          ["Two people a few metres apart", 640, 350, <Rainbow r={170} band={12} />, { d: 0.4 }],
          ["Two people a few metres apart", 640, 430, <Person c={ROSE} s={0.6} />],
          ["Two people a few metres apart", 1280, 350, <Rainbow r={170} band={12} />, { d: 0.8 }],
          ["Two people a few metres apart", 1280, 430, <Person c={TEAL} s={0.6} />, { d: 0.4 }],
          ["Two people a few metres apart", 960, 560, <Wd c={DIM} s={26}>each their own, as two watches keep their own time</Wd>, { d: 1.6 }],
          ["There is no master rainbow", 760, 680, <SK c={GOLD} s={26} at="There is no master rainbow" d={1.2}>a master rainbow</SK>, { pop: true }],
          ["There is no master rainbow", 1160, 680, <SK c={ICE} s={26} at="There is no master rainbow" d={2.6}>a master clock</SK>, { d: 1.4, pop: true }],
        ]} />
      </Phase>
      <Phase from="Nothing produces it">
        <Items items={[
          ["Nothing produces it", 960, 400, <Rainbow r={260} band={18} />],
          ["Nothing produces it", 560, 480, <SK c={GOLD} s={24} at="Nothing produces it" d={2}>the sun makes it</SK>, { d: 0.4, pop: true }],
          ["Nothing produces it", 960, 480, <SK c={ICE} s={24} at="Nothing produces it" d={2.4}>the drops make it</SK>, { d: 0.8, pop: true }],
          ["Nothing produces it", 1360, 480, <SK c={TEAL} s={24} at="Nothing produces it" d={2.8}>the eye makes it</SK>, { d: 1.2, pop: true }],
          ["And it is not unreal", 960, 620, <Wd c={CHALK} s={28}>its angle exact · its colours in the same order every time</Wd>],
          ["Empty, and working", 960, 740, <Wd c={GOLD} s={46} serif>empty, and working</Wd>, { pop: true }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

// 59: waiting, hurrying, the train at nine
export const DWaitingScene: React.FC = () => {
  const c = useCue();
  return (
    <AbsoluteFill>
      <Phase to="None of this stops a clock">
        <Items items={[
          ["Waiting is just waiting", 560, 380, <Waiter />, { pop: true }],
          ["Waiting is just waiting", 560, 560, <Wd c={VIOLET} s={30}>waiting: just waiting</Wd>, { d: 0.4 }],
          ["Waiting is just waiting", 560, 630, <Wd c={DIM} s={22}>the shifting in the chair, the glance at the door</Wd>, { d: 1.4 }],
          ["Hurrying is just hurrying", 1360, 380, <Runner />, { pop: true }],
          ["Hurrying is just hurrying", 1360, 560, <Wd c={TEAL} s={30}>hurrying: just hurrying</Wd>, { d: 0.4 }],
        ]} />
      </Phase>
      <Phase from="None of this stops a clock">
        <Items items={[
          ["None of this stops a clock", 960, 120, <Wd c={CHALK} s={40} serif>None of this stops a clock</Wd>],
          ["None of this stops a clock", 300, 350, <Clock size={170} c={CHALK} />, { pop: true }],
          ["None of this stops a clock", 300, 510, <Wd c={CHALK} s={26}>ticking</Wd>, { d: 0.4 }],
          ["The train leaves at nine, and you can miss it", 740, 340, <Departure leave={c("The train leaves at nine, and you can miss it") + 1.6} />, { pop: true }],
          ["The train leaves at nine, and you can miss it", 740, 510, <Wd c={TEAL} s={26}>leaves at nine · you can miss it</Wd>, { d: 1 }],
          ["Bodies age", 1200, 350, <Ages />, { pop: true }],
          ["Bodies age", 1200, 510, <Wd c={ROSE} s={26}>bodies age</Wd>, { d: 0.3 }],
          ["actions done now ripen later", 1610, 350, <SeedFruit />, { pop: true }],
          ["actions done now ripen later", 1610, 510, <Wd c={ROSE} s={26}>actions ripen later</Wd>, { d: 0.3 }],
          ["What goes is only the extra picture", 960, 640, <Wd c={GOLD} s={30}>what goes: only the extra picture</Wd>],
          ["What goes is only the extra picture", 960, 750, <SK c={DIM} s={28} at="What goes is only the extra picture" d={2.6}>a time before and apart from anything happening</SK>, { d: 0.8 }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

// 60: the clock on the wall
export const DCloseScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const end = c("Time, fully working, and nowhere found");
  const ghost = c("no time is found behind it, ticking by itself");
  return (
    <AbsoluteFill style={{ opacity: 1 - ramp(t, end + 8, 1.5) }}>
      <Phase to="Time, fully working, and nowhere found">
        <At x={640} y={330} o={ramp(t, ghost, 0.6) * (1 - ramp(t, ghost + 2.2, 1.2))}><Clock size={260} c={DIM} dashed tick={false} /></At>
        <Items items={[
          ["So look at the clock on the wall", 580, 340, <Clock size={260} c={CHALK} />, { pop: true }],
          ["It is right", 580, 540, <div style={{ display: "flex", alignItems: "center", gap: 10 }}><Wd c={CHALK} s={30}>it is right</Wd><Tick s={36} /></div>],
          ["It agrees with the others", 1000, 300, <div style={{ display: "flex", gap: 16 }}><Clock size={90} c={ICE} /><Clock size={90} c={ICE} /></div>, { pop: true }],
          ["It agrees with the others", 1000, 400, <Wd c={ICE} s={24}>agrees with the others</Wd>, { d: 0.4 }],
          ["It agrees with the others", 1460, 330, <Departure leave={c("It agrees with the others") + 2.4} />, { d: 1.2, pop: true }],
          ["no time is found behind it, ticking by itself", 960, 660, <Wd c={DIM} s={28}>looked for: no time behind it, ticking by itself</Wd>],
          ["Nothing is missing", 960, 760, <Wd c={GOLD} s={34} serif>nothing is missing</Wd>, { pop: true }],
        ]} />
      </Phase>
      <Phase from="Time, fully working, and nowhere found">
        <Items items={[
          ["Time, fully working, and nowhere found", 960, 270, <Clock size={160} c={CHALK} />, { pop: true }],
          ["Time, fully working, and nowhere found", 960, 470, <Wd c={GOLD} s={60} serif>Time, fully working, and nowhere found</Wd>, { d: 0.3 }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

type MoodKey = "open" | "newton" | "einstein" | "mind" | "enquiry" | "hurdle" | "truths" | "huayan" | "night";
export const ORDER_D: [string, MoodKey, React.ReactNode][] = [
  ["So the whole path links up as one chain", "truths", <DChainScene />],
  ["the taste came in ordinary moments", "huayan", <DTasteScene />],
  ["gathered this into one formula, the ten times", "huayan", <DTenTimesScene />],
  ["Without the time framework, what is here is one complete stroke", "huayan", <DStrokeScene />],
  ["Listen to a clock", "mind", <DTickScene />],
  ["The bell rings at noon", "enquiry", <DBellScene />],
  ["On the mountain, nothing feels faster", "einstein", <DMountainScene />],
  ["And the seamless taste opens the next insight", "hurdle", <DProductionScene />],
  ["Think of a rainbow", "open", <DRainbowScene />],
  ["Waiting is just waiting", "newton", <DWaitingScene />],
  ["So look at the clock on the wall", "night", <DCloseScene />],
];
