// AA72 part C: the two truths, the one truth, what decides, the three views seen through, nothing lost, one stroke,
// Huayan's ten times, the taste, the guard, the two traps, physics today, an ally not a proof, the clock on the wall.
// Stance: no ground, container, eternal now or network drawn as a base except to be struck out; regularity is never a
// layer underneath; clocks and trains keep working on screen.
import React from "react";
import { AbsoluteFill } from "remotion";
import {
  At, CHALK, DIM, DrawPath, Flow, GOLD, Glow, GREEN, ICE, IceCube, ROSE, Ring, SERIF, Strike, Sun, Svg, TEAL, VIOLET, WARM,
  pop, ramp, useCue, useT,
} from "../../lib";
import { Box, Items, K, Note, Phase, SK, Wd } from "./common";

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

/** A wristwatch: a small clock on a strap. */
const Watch: React.FC<{ c?: string }> = ({ c: col = GOLD }) => (
  <div style={{ position: "relative", width: 150, height: 240 }}>
    <div style={{ position: "absolute", left: 45, top: 0, width: 60, height: 240, borderRadius: 14, border: `3px solid ${DIM}`, background: "rgba(164,158,144,0.12)" }} />
    <div style={{ position: "absolute", left: 0, top: 45 }}><Clock size={150} c={col} h={10} m={10} /></div>
  </div>
);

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

const Satellite: React.FC = () => {
  const { t } = useT();
  return (
    <svg width={260} height={170} viewBox="-130 -85 260 170" style={{ overflow: "visible", filter: `drop-shadow(0 0 8px ${ICE})` }}>
      <circle r={34} fill="rgba(95,211,198,0.25)" stroke={TEAL} strokeWidth={3} />
      <ellipse rx={115} ry={62} fill="none" stroke={ICE} strokeWidth={2} strokeDasharray="8 8" opacity={0.6} />
      <g transform={`translate(${Math.cos(t * 0.8) * 115} ${Math.sin(t * 0.8) * 62})`} stroke={ICE} strokeWidth={2.5} fill="rgba(169,221,242,0.25)">
        <rect x={-9} y={-9} width={18} height={18} rx={3} />
        <rect x={-36} y={-6} width={24} height={12} /><rect x={12} y={-6} width={24} height={12} />
      </g>
    </svg>
  );
};

/** A seed, then its fruit; with `neq` the arrow becomes "not the same". */
const SeedFruit: React.FC<{ neq?: boolean }> = ({ neq }) => (
  <svg width={260} height={110} viewBox="0 0 260 110" style={{ overflow: "visible", filter: `drop-shadow(0 0 6px ${ROSE})` }}>
    <ellipse cx={40} cy={60} rx={18} ry={26} fill="rgba(160,130,90,0.4)" stroke={WARM} strokeWidth={3} />
    {neq ? <path d="M 100 50 L 150 50 M 100 70 L 150 70 M 140 36 L 110 84" stroke={CHALK} strokeWidth={4} fill="none" />
      : <path d="M 80 60 L 160 60 M 148 50 L 160 60 L 148 70" stroke={DIM} strokeWidth={3} fill="none" />}
    <circle cx={210} cy={62} r={34} fill="rgba(255,143,163,0.25)" stroke={ROSE} strokeWidth={3} />
    <path d="M 210 28 q 8 -14 22 -16" stroke={GREEN} strokeWidth={3} fill="none" />
  </svg>
);

/** A folded map with a path drawing itself home. */
const MapHome: React.FC<{ p: number }> = ({ p }) => (
  <svg width={380} height={220} viewBox="0 0 380 220" style={{ overflow: "visible" }}>
    <path d="M 10 20 L 130 6 L 250 20 L 370 6 L 370 200 L 250 214 L 130 200 L 10 214 Z" fill="rgba(228,194,122,0.1)" stroke={GOLD} strokeWidth={3} />
    <path d="M 130 6 L 130 200 M 250 20 L 250 214" stroke={GOLD} strokeWidth={1.5} opacity={0.5} />
    <circle cx={50} cy={170} r={9} fill={TEAL} />
    <DrawPath d="M 50 170 C 120 160 110 90 190 110 S 280 70 312 92" p={p} color={TEAL} width={4} len={360} />
    <path d="M 296 96 L 320 72 L 344 96 L 344 122 L 296 122 Z" fill="rgba(241,236,224,0.2)" stroke={CHALK} strokeWidth={3} opacity={ramp(p, 0.8, 0.2)} />
  </svg>
);

/** A green tick. */
const Tick: React.FC<{ s?: number; c?: string }> = ({ s = 40, c: col = GREEN }) => (
  <svg width={s} height={s} viewBox="0 0 40 40" style={{ filter: `drop-shadow(0 0 6px ${col})` }}>
    <path d="M 6 21 L 16 31 L 34 9" fill="none" stroke={col} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** A circle in two halves, `gap` apart. */
const Split: React.FC<{ gap: number; c?: string }> = ({ gap, c: col = VIOLET }) => (
  <svg width={200} height={140} viewBox="-100 -70 200 140" style={{ overflow: "visible", filter: `drop-shadow(0 0 8px ${col})` }}>
    <path d="M 0 -55 A 55 55 0 0 0 0 55 Z" transform={`translate(${-gap} 0)`} fill={`${col}33`} stroke={col} strokeWidth={3} />
    <path d="M 0 -55 A 55 55 0 0 1 0 55 Z" transform={`translate(${gap} 0)`} fill={`${col}33`} stroke={col} strokeWidth={3} />
  </svg>
);

/** A boundary line, a split, a wall: each dissolves (p 0..1). */
const Boundary: React.FC<{ p: number }> = ({ p }) => (
  <svg width={200} height={160} viewBox="-100 -80 200 160" style={{ overflow: "visible", opacity: 1 - p * 0.9, filter: `blur(${p * 6}px)` }}>
    <line x1={0} y1={-75} x2={0} y2={75} stroke={WARM} strokeWidth={5} strokeDasharray="14 10" />
    <circle cx={-50} cy={0} r={14} fill={TEAL} /><circle cx={50} cy={0} r={14} fill={TEAL} />
  </svg>
);
const Wall: React.FC<{ p: number }> = ({ p }) => (
  <svg width={210} height={160} viewBox="0 0 210 160" style={{ overflow: "visible" }}>
    {Array.from({ length: 12 }).map((_, i) => {
      const row = Math.floor(i / 3), col = i % 3;
      return <rect key={i} x={(row % 2 ? 35 : 0) + col * 60} y={row * 40} width={56} height={36} rx={3} fill="rgba(255,122,89,0.18)"
        stroke={WARM} strokeWidth={2.5} opacity={1 - ramp(p, (i % 5) * 0.12, 0.4)} />;
    })}
  </svg>
);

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

/** A long river band with one thin slice marked. */
const River: React.FC = () => {
  const { t } = useT();
  return (
    <svg width={1200} height={110} style={{ overflow: "hidden" }}>
      {[0, 1, 2].map((k) => {
        const off = (t * 70 + k * 90) % 160;
        return <path key={k} d={`M ${-160 + off} ${30 + k * 25} ${Array.from({ length: 18 }).map(() => "q 40 -12 80 0").join(" ")}`} fill="none" stroke={k % 2 ? TEAL : ICE} strokeWidth={3} opacity={0.6} />;
      })}
      <rect x={590} y={4} width={20} height={102} fill="rgba(255,122,89,0.25)" stroke={WARM} strokeWidth={2} />
    </svg>
  );
};

/** A finding in a dashed frame tagged "framework". */
const Framed: React.FC<{ children: React.ReactNode; c?: string }> = ({ children, c: col = TEAL }) => (
  <div style={{ position: "relative", padding: "30px 26px 18px", border: `3px dashed ${col}`, borderRadius: 12 }}>
    <div style={{ position: "absolute", left: 12, top: -16, background: "rgba(10,12,30,0.9)", padding: "0 8px" }}><Wd c={col} s={22}>framework</Wd></div>
    {children}
  </div>
);

// ---------------------------------------------------------------- scenes
export const HalvesScene: React.FC = () => {
  const { t, fps } = useT();
  const c = useCue();
  const j = ramp(t, c("is what the two truths are about") - 0.6, 1.4);
  const aha = c("this was the aha moment");
  return (
    <AbsoluteFill>
      <Items items={[["Put the two halves together", 960, 130, <Wd c={CHALK} s={40} serif>Put the two halves together</Wd>]]} />
      <At x={lerp(500, 740, j)} y={360} o={ramp(t, c("There is no given"), 0.5)}>
        <Box c={ICE} w={440} title="no given" sub="never found, never needed" />
      </At>
      <At x={lerp(1420, 1180, j)} y={360} o={ramp(t, c("And the sense of objective is formed"), 0.5)}>
        <Box c={TEAL} w={440} title="objective: formed" sub="regularity · workability · function" />
      </At>
      <Ring x={960} y={360} p={ramp(t, aha, 2.2)} r0={60} r1={620} color={GOLD} width={4} />
      <At x={960} y={560} o={ramp(t, c("is what the two truths are about"), 0.6)} s={pop(t, fps, c("is what the two truths are about"))}>
        <Wd c={GOLD} s={56} serif>the two truths</Wd>
      </At>
      <Items items={[
        ["is what the two truths are about", 960, 650, <Wd c={DIM} s={26}>both seen at once</Wd>, { d: 0.8 }],
        ["this was the aha moment", 960, 750, <K c={GOLD} s={34}>aha · everything clear</K>, { pop: true }],
      ]} />
    </AbsoluteFill>
  );
};

export const TruthsScene: React.FC = () => {
  const c = useCue();
  return (
    <AbsoluteFill>
      <Phase to="Ultimate truth is not a deeper given behind them">
        <Items items={[
          ["Conventional truth is not a lower", 960, 120, <Wd c={TEAL} s={40} serif>conventional truth</Wd>],
          ["Conventional truth is not a lower", 960, 270, (
            <div style={{ position: "relative" }}>
              <svg width={560} height={150} style={{ overflow: "visible" }}>
                <rect x={10} y={10} width={540} height={40} rx={6} fill="rgba(164,158,144,0.12)" stroke={DIM} strokeWidth={2} strokeDasharray="8 6" />
                <text x={280} y={38} textAnchor="middle" fill={DIM} fontSize={24} fontFamily="SourceSans">a half-true layer</text>
                <rect x={10} y={60} width={540} height={80} rx={8} fill="rgba(164,158,144,0.25)" stroke={DIM} strokeWidth={3} />
                <text x={280} y={108} textAnchor="middle" fill={DIM} fontSize={26} fontFamily="SourceSans">laid over a given world</text>
              </svg>
              <Strike at={c("It is the regularities themselves") - 0.3} />
            </div>
          ), { until: "It is the regularities themselves", ud: 1.2 }],
          ["It is the regularities themselves", 960, 270, <Wd c={TEAL} s={36} serif>the regularities themselves</Wd>, { d: 1.6 }],
          ["It is the regularities themselves", 440, 480, <div style={{ display: "flex", gap: 16 }}><Clock size={120} c={ICE} /><Clock size={120} c={ICE} /></div>, { d: 2.2, pop: true }],
          ["It is the regularities themselves", 960, 480, <Satellite />, { d: 3.2, pop: true }],
          ["It is the regularities themselves", 1480, 480, <SeedFruit />, { d: 4.2, pop: true }],
          ["It is the regularities themselves", 440, 620, <Wd c={ICE} s={26}>clocks agreeing</Wd>, { d: 2.4 }],
          ["It is the regularities themselves", 960, 620, <Wd c={ICE} s={26}>the same drift each day</Wd>, { d: 3.4 }],
          ["It is the regularities themselves", 1480, 620, <Wd c={ROSE} s={26}>actions ripening later</Wd>, { d: 4.4 }],
        ]} />
      </Phase>
      <Phase from="Ultimate truth is not a deeper given behind them">
        <Items items={[
          ["Ultimate truth is not a deeper given behind them", 960, 120, <Wd c={GOLD} s={40} serif>ultimate truth</Wd>],
          ["Ultimate truth is not a deeper given behind them", 960, 260, <SK c={DIM} s={30} at="none of this is found standing on its own">a deeper given behind them</SK>, { d: 0.6 }],
          ["none of this is found standing on its own", 960, 380, <Wd c={GOLD} s={34}>looked for: none found standing on its own</Wd>, { d: 0.8 }],
          ...(["time", "the clock", "the frame", "the mind"] as const).map((w, i): [string, number, number, React.ReactNode, { d: number; pop?: boolean }] =>
            ["Not the time, not the clock, not the frame, not the mind", 390 + i * 380, 540,
              <K c={i === 3 ? VIOLET : ICE} s={30}>{w}</K>, { d: i * 0.7, pop: true }]),
          ...[0, 1, 2, 3].map((i): [string, number, number, React.ReactNode, { d: number }] =>
            ["Not the time, not the clock, not the frame, not the mind", 390 + i * 380, 630, <Wd c={DIM} s={26}>not found</Wd>, { d: i * 0.7 + 0.5 }]),
          ["Not the time, not the clock, not the frame, not the mind", 960, 750, <Wd c={TEAL} s={28}>the clocks keep ticking</Wd>, { d: 3.4 }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

export const WatchScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["One appearing, met two ways", 960, 120, <Wd c={GOLD} s={42} serif>One appearing, met two ways</Wd>],
        ["Your watch is right", 560, 350, <Watch />, { pop: true }],
        ["Your watch is right", 560, 520, <div style={{ display: "flex", alignItems: "center", gap: 10 }}><Wd c={CHALK} s={28}>your watch: right</Wd><Tick s={34} /></div>, { d: 0.5 }],
        ["correction is right too", 1360, 330, <Satellite />, { pop: true }],
        ["correction is right too", 1360, 520, <div style={{ display: "flex", alignItems: "center", gap: 10 }}><Wd c={ICE} s={28}>the engineers' correction: right</Wd><Tick s={34} /></div>, { d: 0.5 }],
        ["Looked for, no single time is found", 960, 660, <Wd c={DIM} s={30}>looked for: no single time found</Wd>, { until: "and the map still gets you home" }],
      ]} />
      <At x={960} y={360} o={ramp(t, c("Looked for, no single time is found"), 0.5) * (1 - ramp(t, c("and the map still gets you home"), 0.4))}>
        <Clock size={140} c={DIM} dashed tick={false} />
      </At>
      <Items items={[
        ["and the map still gets you home", 960, 640, <MapHome p={ramp(t, c("and the map still gets you home") + 0.3, 2)} />, { pop: true }],
        ["and the map still gets you home", 960, 790, <Wd c={TEAL} s={28}>two truths: the map gets you home</Wd>, { d: 1 }],
      ]} />
    </AbsoluteFill>
  );
};

export const OneTruthScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[["why I do not take up the one truth", 960, 120, <Wd c={GOLD} s={40} serif>Dzogchen: the one truth</Wd>]]} />
      <Phase to="My concern is that without the two truths">
        <Items items={[
          ["I understand its rationale clearly", 540, 300, <Box c={ICE} w={640} title="its rationale" sub="at recognition, two truths would bring back dividing" />, { pop: true }],
          ["brings back the mind that divides and evaluates", 540, 500, <Split gap={10 + 30 * ramp(t, c("brings back the mind that divides and evaluates") + 0.5, 1.5)} />],
          ["brings back the mind that divides and evaluates", 540, 620, <Wd c={VIOLET} s={26}>the mind that divides and evaluates</Wd>, { d: 0.6 }],
          ["the one truth is valid, and it is crucial", 1390, 380, <Box c={GOLD} w={560} title="valid and crucial" sub="within its praxis" />, { pop: true }],
        ]} />
      </Phase>
      <Phase from="My concern is that without the two truths">
        <Items items={[
          ["My concern is that without the two truths", 960, 240, <Wd c={CHALK} s={32}>without the two truths: the how is skipped</Wd>],
          ["Back from the session", 640, 420, <Clock size={150} c={CHALK} />, { pop: true }],
          ["Back from the session", 1220, 430, <Train />, { d: 0.6, pop: true }],
          ["Back from the session", 960, 560, <Wd c={DIM} s={26}>among the clocks and the trains, only the old framework on hand</Wd>, { d: 1 }],
        ]} />
        <At x={960} y={700} o={ramp(t, c("and the given quietly returns"), 2.5) * 0.6}>
          <div style={{ width: 520, height: 100, borderRadius: 10, background: "rgba(164,158,144,0.35)", border: `3px solid ${WARM}88`,
            display: "flex", alignItems: "center", justifyContent: "center", filter: `blur(${(1 - ramp(t, c("and the given quietly returns"), 2.5)) * 8}px)` }}>
            <Wd c={CHALK} s={28}>the given, quietly back</Wd>
          </div>
        </At>
      </Phase>
    </AbsoluteFill>
  );
};

export const DecidesScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["So what decides is not the name of the teaching", 960, 120, <Wd c={CHALK} s={40} serif>What decides?</Wd>],
        ["So what decides is not the name of the teaching", 960, 220, <div style={{ position: "relative" }}><K c={DIM} s={26}>the name: one truth, two truths</K><Strike at={c("So what decides is not the name of the teaching") + 1.5} /></div>, { d: 0.6 }],
        ["It is whether the how is clearly seen", 960, 330, <Wd c={GOLD} s={46} serif>is the how clearly seen?</Wd>, { pop: true }],
      ]} />
      <Phase from="the unresolved habit will haunt the practice" to="If it is seen, then even known as two truths">
        <At x={960 + Math.sin(t * 1.3) * 40} y={560} o={0.7}>
          <div style={{ width: 380, height: 150, borderRadius: "50%", background: "rgba(40,20,60,0.9)", filter: "blur(22px)" }} />
        </At>
        <Items items={[
          ["the unresolved habit will haunt the practice", 820, 460, <Wd c={DIM} s={26}>not seen</Wd>],
          ["the unresolved habit will haunt the practice", 960, 560, <K c={ICE} s={32}>one truth</K>, { pop: true }],
          ["the unresolved habit will haunt the practice", 960, 700, <Wd c={WARM} s={28}>the unresolved habit haunts the practice</Wd>, { d: 0.8 }],
        ]} />
      </Phase>
      <Phase from="If it is seen, then even known as two truths">
        <Items items={[
          ["If it is seen, then even known as two truths", 960, 440, <div style={{ display: "flex", gap: 16, alignItems: "center" }}><Wd c={GREEN} s={26}>seen</Wd><K c={GOLD} s={30}>two truths</K></div>, { pop: true }],
          ["no sense of boundary", 520, 600, <Boundary p={ramp(t, c("no sense of boundary") + 0.6, 1.5)} />],
          ["no sense of duality", 960, 600, <Split gap={40 * (1 - ramp(t, c("no sense of duality") + 0.4, 1.5))} c={TEAL} />],
          ["no sense of obstruction", 1400, 600, <Wall p={ramp(t, c("no sense of obstruction") + 0.4, 1.8)} />],
          ["no sense of boundary", 520, 740, <Wd c={CHALK} s={28}>no boundary</Wd>, { d: 0.8 }],
          ["no sense of duality", 960, 740, <Wd c={CHALK} s={28}>no duality</Wd>, { d: 0.8 }],
          ["no sense of obstruction", 1400, 740, <Wd c={CHALK} s={28}>no obstruction</Wd>, { d: 0.8 }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

export const ViewsScene: React.FC = () => {
  const cards: [string, string, string, string][] = [
    ["Absolute time had a nature of its own", "Absolute", "a nature of its own", GOLD],
    ["Relative time kept the frames and the fields as given", "Relative", "frames and fields as given", ICE],
    ["Perceived time made the mind the container", "Perceived", "the mind as container", VIOLET],
  ];
  return (
    <AbsoluteFill>
      <Items items={[
        ["It is obvious now that all three earlier views", 960, 120, <Wd c={CHALK} s={40} serif>The three earlier views</Wd>],
        ...cards.map(([cue, title, sub, col], i): [string, number, number, React.ReactNode, { pop: boolean }] =>
          [cue, 480 + i * 480, 290, <Box c={col} w={420} title={title} sub={sub} />, { pop: true }]),
        ...cards.map(([cue], i): [string, number, number, React.ReactNode, { d: number }] =>
          [cue, 480 + i * 480, 420, <K c={WARM} s={24}>inherent view</K>, { d: 1.2 }]),
        ...cards.map((_, i): [string, number, number, React.ReactNode, { d: number }] =>
          ["Each worked within its domain", 480 + i * 480, 495, <div style={{ display: "flex", gap: 8, alignItems: "center" }}><Tick s={30} /><Wd c={GREEN} s={24}>worked in its domain</Wd></div>, { d: i * 0.4 }]),
        ["The error was only ever taking the framework", 960, 610, <Wd c={WARM} s={28}>the error: taking the framework as found, a place time is in</Wd>, { until: "does not offer a fourth place for time to be" }],
        ["does not offer a fourth place for time to be", 960, 610, <SK c={DIM} s={28} at="does not offer a fourth place for time to be" d={1.4}>a fourth place for time</SK>, { d: 0.4 }],
        ["does not offer a fourth place for time to be", 960, 740, <Wd c={DIM} s={56} serif>where?</Wd>, { d: 1, until: "It stops asking where" }],
        ["It stops asking where", 960, 740, <Wd c={GOLD} s={40} serif>it stops asking where</Wd>, { d: 0.5 }],
      ]} />
    </AbsoluteFill>
  );
};

export const LostScene: React.FC = () => {
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["None of this stops a clock", 960, 120, <Wd c={CHALK} s={40} serif>None of this stops a clock</Wd>],
        ["None of this stops a clock", 300, 350, <Clock size={170} c={CHALK} />, { pop: true }],
        ["None of this stops a clock", 300, 510, <Wd c={CHALK} s={26}>ticking</Wd>, { d: 0.4 }],
        ["None of this stops a clock", 740, 340, <Departure leave={c("and you can miss it") + 0.3} />, { d: 1.2 }],
        ["and you can miss it", 740, 510, <Wd c={TEAL} s={26}>leaves at nine · you can miss it</Wd>],
        ["Bodies age", 1200, 350, <Ages />, { pop: true }],
        ["Bodies age", 1200, 510, <Wd c={ROSE} s={26}>bodies age</Wd>, { d: 0.3 }],
        ["Actions done now ripen later", 1610, 350, <SeedFruit />, { pop: true }],
        ["Actions done now ripen later", 1610, 510, <Wd c={ROSE} s={26}>actions ripen later</Wd>, { d: 0.3 }],
        ["What goes is only the extra picture", 960, 640, <Wd c={GOLD} s={30}>what goes: only the extra picture</Wd>],
        ["What goes is only the extra picture", 960, 750, <SK c={DIM} s={28} at="What goes is only the extra picture" d={2.2}>a time before and apart from anything happening</SK>, { d: 0.8 }],
      ]} />
    </AbsoluteFill>
  );
};

const smallStroke = (x: number, y: number) => `M ${x - 70} ${y + 15} C ${x - 30} ${y - 25} ${x + 30} ${y - 20} ${x + 70} ${y + 5}`;
export const StrokeScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const big = ramp(t, c("what is here is one complete stroke") + 0.3, 1.6);
  const lined = c("Lined up in time");
  const xs = [480, 720, 960, 1200, 1440];
  return (
    <AbsoluteFill>
      <Phase to="Lined up in time">
        <Svg><DrawPath d="M 680 340 C 780 230 1000 250 1080 320 S 1220 390 1260 290" p={big} color={GOLD} width={28} len={900} /></Svg>
        <Items items={[
          ["what is here is one complete stroke", 960, 130, <Wd c={CHALK} s={40} serif>Without the time framework</Wd>],
          ["what is here is one complete stroke", 960, 470, <Wd c={GOLD} s={36} serif>one complete stroke</Wd>, { d: 1.2 }],
          ["This sound, wholly sound", 620, 610, <K c={ICE} s={30}>this sound, wholly sound</K>, { pop: true }],
          ["This seeing, wholly seeing", 1300, 610, <K c={TEAL} s={30}>this seeing, wholly seeing</K>, { pop: true }],
        ]} />
      </Phase>
      <Phase from="Lined up in time">
        <Svg>
          <DrawPath d="M 340 400 L 1580 400" p={ramp(t, lined, 1.2)} color={DIM} width={3} len={1240} glow={false} />
          {xs.map((x, i) => <DrawPath key={i} d={smallStroke(x, 330)} p={ramp(t, lined + 0.4 + i * 0.35, 0.8)} color={[GOLD, ICE, TEAL, ROSE, VIOLET][i]} width={14} len={200} />)}
          {xs.slice(0, 4).map((x, i) => (
            <path key={i} d={`M ${x + 40} 300 Q ${x + 120} 250 ${x + 200} 300`} fill="none" stroke={CHALK} strokeWidth={2} strokeDasharray="6 7"
              opacity={ramp(t, c("neither the same as before, nor cut off from it") + 1.2, 1)} />
          ))}
        </Svg>
        <Items items={[
          ["Lined up in time", 960, 150, <Wd c={CHALK} s={34}>lined up in time, as appointments need</Wd>],
          ["neither the same as before, nor cut off from it", 640, 520, <K c={ROSE} s={28}>not the same as before</K>, { pop: true }],
          ["neither the same as before, nor cut off from it", 1280, 520, <K c={TEAL} s={28}>not cut off from it</K>, { d: 1, pop: true }],
          ["Not two worlds", 960, 640, <Wd c={GOLD} s={40} serif>not two worlds</Wd>, { pop: true }],
          ["seen without the framework and with it", 960, 750, <Wd c={CHALK} s={28}>one appearing: without the framework, and with it</Wd>],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

const TIMES = ["past", "present", "future"];
const TCOL = [VIOLET, GOLD, TEAL];
const cell = (r: number, k: number) => ({ x: 960 + (k - 1) * 214, y: 400 + (r - 1) * 78 });
export const TenTimesScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const enter = c("they enter one another");
  const pairs: [number, number, number, number][] = [[0, 0, 2, 2], [0, 2, 2, 0], [1, 0, 1, 2], [0, 1, 2, 1]];
  return (
    <AbsoluteFill>
      <Phase to="As five fingers make a fist">
        <Items items={[
          ["says this most boldly, with its ten times", 960, 110, <Wd c={GOLD} s={42} serif>Huayan: the ten times</Wd>],
          ...TIMES.flatMap((row, r) => TIMES.map((col, k): [string, number, number, React.ReactNode, { d: number; pop: boolean }] => {
            const { x, y } = cell(r, k);
            return ["each have their own past, present and future", x, y,
              <div style={{ width: 196, height: 62, borderRadius: 10, border: `2px solid ${TCOL[r]}`, background: `${TCOL[r]}1f`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Wd c={CHALK} s={22}>{`${col} of ${row}`}</Wd>
              </div>, { d: r * 0.9 + k * 0.25, pop: true }];
          })),
          ["That makes nine", 1560, 400, <K c={GOLD} s={34}>nine</K>, { pop: true }],
          ["that holds them is the tenth", 960, 660, <Wd c={GOLD} s={30}>one thought-moment holds them: the tenth</Wd>, { d: 0.6 }],
          ["they enter one another", 960, 750, <Wd c={TEAL} s={28}>by dependent arising, they enter one another</Wd>, { until: "And they do not lose the marks of before and after" }],
          ["And they do not lose the marks of before and after", 960, 750, <Wd c={CHALK} s={28}>before and after, short and long: not lost</Wd>],
        ]} />
        <Svg>
          <DrawPath d="M 540 400 A 420 190 0 1 1 1380 400 A 420 190 0 1 1 540 400" p={ramp(t, c("that holds them is the tenth"), 1.8)} color={GOLD} width={4} len={2100} />
        </Svg>
        {pairs.map(([r1, k1, r2, k2], i) => {
          const a = cell(r1, k1), b = cell(r2, k2);
          return <Flow key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} color={TEAL} p={ramp(t, enter + i * 0.3, 0.8)} width={2} />;
        })}
      </Phase>
      <Phase from="As five fingers make a fist">
        <Items items={[
          ["As five fingers make a fist", 960, 120, <Wd c={GOLD} s={40} serif>five fingers, one fist</Wd>],
          ["As five fingers make a fist", 960, 430, <Fist p={ramp(t, c("As five fingers make a fist") + 0.6, 1.8)} />],
          ["and do not lose the fingers", 960, 720, <Wd c={CHALK} s={32}>each finger its own</Wd>, { pop: true }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

export const TasteScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const whole = c("The whole universe completely occupied with this one event");
  return (
    <AbsoluteFill>
      <Phase to="countless ages are one thought">
        <Items items={[
          ["this taste came in ordinary moments", 960, 120, <Wd c={CHALK} s={40} serif>After anatta: ordinary moments</Wd>],
          ["walking, hearing traffic in the distance, washing a cup", 520, 330, <Steps />, { pop: true }],
          ["walking, hearing traffic in the distance, washing a cup", 960, 330, <Traffic />, { d: 0.8, pop: true }],
          ["walking, hearing traffic in the distance, washing a cup", 1400, 330, <Cup />, { d: 1.8, pop: true }],
          ["walking, hearing traffic in the distance, washing a cup", 520, 460, <Wd c={GOLD} s={26}>walking</Wd>, { d: 0.2 }],
          ["walking, hearing traffic in the distance, washing a cup", 960, 460, <Wd c={ICE} s={26}>traffic, far off</Wd>, { d: 1 }],
          ["walking, hearing traffic in the distance, washing a cup", 1400, 460, <Wd c={TEAL} s={26}>washing a cup</Wd>, { d: 2 }],
          ["The whole universe completely occupied with this one event", 960, 640, <Wd c={GOLD} s={34} serif>the whole universe occupied with this one event</Wd>],
        ]} />
        <Ring x={1400} y={330} p={((t - whole) / 2.5) % 1 * (t > whole ? 1 : 0)} r0={80} r1={360} color={GOLD} />
      </Phase>
      <Phase from="countless ages are one thought">
        <Items items={[
          ["countless ages are one thought", 960, 130, <Wd c={GOLD} s={44} serif>countless ages are one thought</Wd>],
          ["This moment is not a thin slice of a long river", 960, 330, <River />],
          ["This moment is not a thin slice of a long river", 960, 450, <SK c={DIM} s={28} at="It is fully exerted">a thin slice of a long river</SK>, { d: 0.6 }],
          ["It is fully exerted", 960, 620, (
            <div style={{ width: 150, height: 150, borderRadius: 75, border: `4px solid ${GOLD}`, boxShadow: `0 0 50px ${GOLD}, inset 0 0 40px ${GOLD}66`,
              display: "flex", alignItems: "center", justifyContent: "center" }}><Wd c={CHALK} s={26}>this moment</Wd></div>
          ), { d: 0.5, pop: true }],
          ["It is fully exerted", 960, 760, <Wd c={GOLD} s={36} serif>fully exerted</Wd>, { d: 1 }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

export const GuardScene: React.FC = () => {
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["But the guard matters", 960, 110, <Wd c={WARM} s={42} serif>The guard</Wd>],
        ["all of time is packed inside a moment, as in a box", 960, 280, (
          <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 24 }}>
            <div style={{ width: 170, height: 140, border: `3px solid ${DIM}`, borderRadius: 8, background: "rgba(164,158,144,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Clock size={100} c={DIM} />
            </div>
            <Wd c={DIM} s={28}>all of time packed in a moment, as in a box</Wd>
            <Strike at={c("That would be the eternal now") + 1.2} />
          </div>
        ), { pop: true }],
        ["That would be the eternal now", 960, 420, <Wd c={WARM} s={26}>that is the eternal now: the container moved inside</Wd>],
        ["Yesterday is not today", 560, 540, <div style={{ display: "flex", gap: 18, alignItems: "center" }}><K c={VIOLET} s={28}>yesterday</K><Wd c={CHALK} s={40}>≠</Wd><K c={GOLD} s={28}>today</K></div>, { pop: true }],
        ["The seed is not the fruit", 1360, 540, <SeedFruit neq />, { pop: true }],
        ["because none is found on its own side", 960, 670, <Wd c={TEAL} s={30}>they enter one another: none found on its own side</Wd>],
        ["not because they share one hidden nature", 960, 775, <SK c={DIM} s={26} at="not because they share one hidden nature" d={1.4}>one hidden nature they share</SK>],
      ]} />
    </AbsoluteFill>
  );
};

export const TrapsScene: React.FC = () => {
  const { t } = useT();
  return (
    <AbsoluteFill>
      <Items items={[
        ["There are two traps", 960, 110, <Wd c={CHALK} s={42} serif>Two traps</Wd>],
        ["the block universe, or the eternal now made a ground", 540, 220, <Wd c={WARM} s={32}>too much</Wd>],
        ["the block universe, or the eternal now made a ground", 540, 350, <IceCube size={100} spin={t * 12} />, { pop: true }],
        ["the block universe, or the eternal now made a ground", 540, 480, <SK c={ICE} s={26} at="Too little">the block universe as a ground</SK>, { d: 0.3 }],
        ["the block universe, or the eternal now made a ground", 540, 560, <SK c={GOLD} s={26} at="Too little" d={0.3}>the eternal now as a ground</SK>, { d: 1.2 }],
        ["Too little", 1380, 220, <Wd c={WARM} s={32}>too little</Wd>],
        ["time is an illusion", 1380, 350, <SK c={VIOLET} s={30} at="Neither physics nor emptiness says that">time is an illusion</SK>, { pop: true }],
        ["time is an illusion", 1380, 450, <SK c={DIM} s={24} at="Neither physics nor emptiness says that" d={0.3}>so lateness does not matter</SK>, { d: 1.5 }],
        ["Neither physics nor emptiness says that", 1380, 550, <Wd c={GOLD} s={26}>neither physics nor emptiness says that</Wd>, { d: 0.8 }],
        ["Optical clocks agree to eighteen decimal places", 960, 680, (
          <div style={{ display: "flex", gap: 20, alignItems: "center" }}><Clock size={80} c={ICE} /><Clock size={80} c={ICE} />
            <Wd c={ICE} s={28}>optical clocks agree to 18 decimal places</Wd></div>
        ), { pop: true }],
        ["What is not found is a time standing on its own", 960, 790, <Wd c={GOLD} s={30}>not found: a time standing on its own</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

export const TodayScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const drop = ramp(t, c("time drops out of one") + 0.6, 1.6);
  return (
    <AbsoluteFill>
      <Items items={[
        ["Physics today goes further", 960, 110, <Wd c={CHALK} s={40} serif>Physics today</Wd>],
        ["Physics today goes further", 960, 190, <Wd c={DIM} s={26}>relativity joined with quantum theory</Wd>, { d: 0.8 }],
        ["time drops out of one", 960, 300, (
          <div style={{ fontFamily: SERIF, fontSize: 60, color: ICE, textShadow: `0 0 18px ${ICE}`, whiteSpace: "nowrap" }}>
            HΨ = <span style={{ position: "relative", display: "inline-block" }}>
              <span style={{ opacity: 1 - drop, filter: `blur(${drop * 8}px)` }}>iħ ∂Ψ/∂<span style={{ color: GOLD }}>t</span></span>
              <span style={{ position: "absolute", left: 0, top: 0, opacity: drop }}>0</span>
            </span>
          </div>
        ), { pop: true }],
        ["time drops out of one", 960, 390, <Wd c={DIM} s={24}>one well-known equation: no t</Wd>, { d: 1.8 }],
        ["Some propose that time appears from inside", 560, 520, (
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Clock size={110} c={ICE} />
            <svg width={150} height={20}><line x1={0} y1={10} x2={150} y2={10} stroke={TEAL} strokeWidth={3} strokeDasharray="8 8" opacity={ramp(t, c("as a correlation between a clock and the rest of the world"), 1)} /></svg>
            <Sun size={100} rot={t * 10} />
          </div>
        ), { pop: true }],
        ["as a correlation between a clock and the rest of the world", 560, 660, <Note c={TEAL} s={24} w={520}>time from inside: a clock correlated with the rest of the world</Note>],
        ["Others argue that time is fundamental", 1400, 540, <K c={ICE} s={28}>others: time is fundamental</K>, { pop: true }],
        ["It is not settled", 960, 780, <Wd c={GOLD} s={36} serif>not settled</Wd>, { pop: true }],
      ]} />
    </AbsoluteFill>
  );
};

export const AllyScene: React.FC = () => {
  const removed = ["the river", "the single clock", "the stage", "the built-in arrow"];
  return (
    <AbsoluteFill>
      <Phase to="And its own pictures can harden">
        <Items items={[
          ["Physics took away the river, the single clock", 960, 110, <Wd c={CHALK} s={38} serif>What physics took away</Wd>],
          ...removed.map((w, i): [string, number, number, React.ReactNode, { d: number; pop: boolean }] =>
            ["Physics took away the river, the single clock", 330 + i * 420, 240, <SK c={DIM} s={28} at="Physics took away the river, the single clock" d={i * 0.7 + 0.6}>{w}</SK>, { d: i * 0.7, pop: true }]),
          ...removed.map((_, i): [string, number, number, React.ReactNode, { d: number; pop: boolean }] =>
            ["I am grateful for every step", 330 + i * 420, 320, <Tick s={44} />, { d: i * 0.3, pop: true }]),
          ["every finding is made inside a framework", 520, 510, <Framed><Wd c={ICE} s={26}>clocks run at different rates</Wd></Framed>, { pop: true }],
          ["every finding is made inside a framework", 1400, 510, <Framed><Wd c={ICE} s={26}>no single now</Wd></Framed>, { d: 0.8, pop: true }],
          ["Physics cannot step outside all frameworks", 960, 690, <Wd c={CHALK} s={30}>no step outside all frameworks</Wd>],
        ]} />
      </Phase>
      <Phase from="And its own pictures can harden" to="So I take physics as a strong ally, not as proof">
        <Items items={[
          ["And its own pictures can harden", 960, 130, <Wd c={WARM} s={38} serif>Pictures can harden</Wd>],
          ["spacetime the new container", 960, 300, <SK c={ICE} s={30} at="spacetime the new container" d={1.3}>spacetime → the new container</SK>, { pop: true }],
          ["the block the new eternity", 960, 430, <SK c={ICE} s={30} at="the block the new eternity" d={1.3}>the block → the new eternity</SK>, { pop: true }],
          ["relations the new floor", 960, 560, <SK c={TEAL} s={30} at="relations the new floor" d={1.3}>relations → the new floor</SK>, { pop: true }],
        ]} />
      </Phase>
      <Phase from="So I take physics as a strong ally, not as proof">
        <Items items={[
          ["So I take physics as a strong ally, not as proof", 960, 220, <Wd c={GOLD} s={50} serif>a strong ally, not a proof</Wd>, { pop: true }],
          ["and finding them designated, not found", 560, 420, <Framed c={DIM}><Wd c={DIM} s={26}>frame</Wd></Framed>, { pop: true }],
          ["and finding them designated, not found", 960, 420, <Framed c={DIM}><Wd c={DIM} s={26}>field</Wd></Framed>, { d: 0.3, pop: true }],
          ["and finding them designated, not found", 1360, 420, <Framed c={DIM}><Wd c={DIM} s={26}>spacetime</Wd></Framed>, { d: 0.6, pop: true }],
          ["and finding them designated, not found", 960, 570, <Wd c={TEAL} s={32}>the frameworks themselves: designated, not found</Wd>, { d: 1 }],
          ["It is the step", 960, 700, <K c={GOLD} s={30}>the Dharma's step · Nāgārjuna</K>, { pop: true }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

export const CloseScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const end = c("Time, fully working, and nowhere found");
  const ghost = c("no time is found behind it, ticking by itself");
  return (
    <AbsoluteFill style={{ opacity: 1 - ramp(t, end + 8, 1.5) }}>
      <Phase to="Time, fully working, and nowhere found">
        <At x={760} y={330} o={ramp(t, ghost, 0.6) * (1 - ramp(t, ghost + 2.2, 1.2))}><Clock size={260} c={DIM} dashed tick={false} /></At>
        <Items items={[
          ["So look at the clock on the wall", 700, 360, <Clock size={260} c={CHALK} />, { pop: true }],
          ["It is right", 700, 560, <div style={{ display: "flex", alignItems: "center", gap: 10 }}><Wd c={CHALK} s={30}>it is right</Wd><Tick s={36} /></div>],
          ["and the train leaves at nine", 1300, 370, <Departure leave={c("and the train leaves at nine") + 1} />, { pop: true }],
          ["no time is found behind it, ticking by itself", 960, 670, <Wd c={DIM} s={28}>looked for: no time behind it, ticking by itself</Wd>],
          ["Nothing is missing", 960, 770, <Wd c={GOLD} s={34} serif>nothing is missing</Wd>, { pop: true }],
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
