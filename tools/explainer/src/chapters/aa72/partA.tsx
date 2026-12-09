// AA72 part A: the two watches, the four views, absolute time (Newton, the room, Leibniz, the Sarvāstivāda) and
// relative but objective time (the train, the clocks, no stage, the arrow, the riverbed kept).
// Stance: time, spacetime and the frames are never drawn as a ground except to be struck out or questioned; clocks
// keep working on screen.
import React from "react";
import { AbsoluteFill } from "remotion";
import {
  At, CHALK, DIM, DrawPath, GOLD, GREEN, ICE, IceCube, Orb, ROSE, Svg, TEAL, VIOLET, WARM, pop, rand, ramp, useCue, useT,
} from "../../lib";
import { Box, Items, K, Note, Phase, SK, Wd } from "./common";

// ---------------------------------------------------------------- drawings
/** A watch face whose hands keep moving; rate changes the speed, off shifts the second hand (degrees). */
const Clock: React.FC<{ size?: number; c?: string; rate?: number; off?: number; strap?: boolean }> =
  ({ size = 160, c = ICE, rate = 1, off = 0, strap }) => {
    const { t } = useT();
    const s = t * 36 * rate + off;
    return (
      <svg width={size} height={size} viewBox="-100 -100 200 200" style={{ overflow: "visible", filter: `drop-shadow(0 0 8px ${c})` }}>
        {strap && <g fill="rgba(164,158,144,0.25)" stroke={DIM} strokeWidth={3}>
          <rect x={-38} y={-150} width={76} height={62} rx={10} /><rect x={-38} y={88} width={76} height={62} rx={10} />
        </g>}
        <circle r={86} fill="rgba(10,12,30,0.8)" stroke={c} strokeWidth={6} />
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

/** A river seen from above: banks, flowing water lines, an optional grey bed and a crack. */
const River: React.FC<{ w?: number; h?: number; water?: number; bed?: number; crack?: number }> =
  ({ w = 1300, h = 220, water = 1, bed = 0, crack = 0 }) => {
    const { t } = useT();
    return (
      <svg width={w} height={h + 40} viewBox={`0 -20 ${w} ${h + 40}`} style={{ overflow: "visible" }}>
        <rect x={0} y={0} width={w} height={h} rx={30} fill="rgba(120,116,108,0.35)" stroke={DIM} strokeWidth={4} opacity={bed} />
        <g stroke={DIM} strokeWidth={4} opacity={0.4 + 0.6 * bed}>
          <line x1={0} y1={0} x2={w} y2={0} /><line x1={0} y1={h} x2={w} y2={h} />
        </g>
        <defs><clipPath id="aa72a-river"><rect x={0} y={0} width={w} height={h} /></clipPath></defs>
        <g clipPath="url(#aa72a-river)" opacity={water}>
          {[0, 1, 2, 3].map((k) => {
            const off = (t * 110 + k * 70) % 160;
            let d = `M ${-160 + off} ${h * (0.2 + k * 0.2)}`;
            for (let i = 0; i < Math.ceil(w / 80) + 3; i++) d += " q 40 -14 80 0";
            return <path key={k} d={d} fill="none" stroke={k % 2 ? TEAL : ICE} strokeWidth={3} opacity={0.75} />;
          })}
        </g>
        {crack > 0 && <DrawPath d={`M ${w * 0.5} -20 L ${w * 0.47} ${h * 0.25} L ${w * 0.53} ${h * 0.45} L ${w * 0.46} ${h * 0.7} L ${w * 0.52} ${h + 20}`}
          p={crack} color={WARM} width={7} len={h * 1.6} />}
      </svg>
    );
  };

/** A train of three cars; the track sleepers slide left so it is moving. */
const Train: React.FC<{ w?: number }> = ({ w = 900 }) => {
  const { t } = useT();
  const car = (w - 40) / 3;
  return (
    <svg width={w} height={160} viewBox={`0 0 ${w} 160`} style={{ overflow: "visible" }}>
      {Array.from({ length: 30 }).map((_, i) => {
        const x = ((i * 48 - t * 160) % 1440 + 1440) % 1440 - 270;
        return <line key={i} x1={x} y1={140} x2={x + 20} y2={140} stroke={DIM} strokeWidth={6} />;
      })}
      <line x1={-270} y1={130} x2={w + 270} y2={130} stroke={DIM} strokeWidth={3} />
      {[0, 1, 2].map((k) => (
        <g key={k} transform={`translate(${k * (car + 20)},0)`}>
          <rect x={0} y={20} width={car} height={90} rx={14} fill="rgba(95,211,198,0.12)" stroke={TEAL} strokeWidth={4} />
          {[0, 1, 2, 3].map((j) => <rect key={j} x={20 + j * (car - 40) / 4} y={38} width={(car - 40) / 4 - 14} height={30} rx={5} fill="none" stroke={ICE} strokeWidth={2} />)}
          <circle cx={40} cy={118} r={12} fill="none" stroke={CHALK} strokeWidth={3} />
          <circle cx={car - 40} cy={118} r={12} fill="none" stroke={CHALK} strokeWidth={3} />
        </g>
      ))}
    </svg>
  );
};

/** A lightning bolt that flashes at time at. */
const Bolt: React.FC<{ at: number }> = ({ at }) => {
  const { t } = useT();
  const f = t < at ? 0 : Math.max(0.35, 1 - (t - at) * 0.6);
  return (
    <svg width={90} height={200} viewBox="0 0 90 200" style={{ opacity: f, filter: `drop-shadow(0 0 ${8 + f * 20}px ${GOLD})` }}>
      <path d="M 55 0 L 20 95 L 48 95 L 28 200 L 80 75 L 50 75 L 72 0 Z" fill="rgba(228,194,122,0.5)" stroke={GOLD} strokeWidth={4} strokeLinejoin="round" />
    </svg>
  );
};

/** A stick figure. */
const Person: React.FC<{ c?: string; size?: number }> = ({ c = VIOLET, size = 110 }) => (
  <svg width={size * 0.6} height={size} viewBox="-30 -10 60 100" style={{ overflow: "visible", filter: `drop-shadow(0 0 6px ${c})` }}>
    <g stroke={c} strokeWidth={4} fill="none" strokeLinecap="round">
      <circle cx={0} cy={6} r={10} /><path d="M 0 16 L 0 52 M -18 30 L 18 30 M 0 52 L -14 86 M 0 52 L 14 86" />
    </g>
  </svg>
);

/** The earth with a satellite going round it. */
const Orbit: React.FC = () => {
  const { t } = useT();
  const a = t * 0.5;
  const sx = Math.cos(a) * 300, sy = Math.sin(a) * 110;
  return (
    <svg width={760} height={420} viewBox="-380 -210 760 420" style={{ overflow: "visible" }}>
      <defs><radialGradient id="aa72a-earth" cx="35%" cy="30%"><stop offset="0" stopColor="#9fd6ff" /><stop offset="1" stopColor="#1f4f8a" /></radialGradient></defs>
      <ellipse rx={300} ry={110} fill="none" stroke={DIM} strokeWidth={2} strokeDasharray="10 10" />
      {sy < 0 && <Sat x={sx} y={sy} />}
      <circle r={120} fill="url(#aa72a-earth)" stroke={ICE} strokeWidth={3} style={{ filter: `drop-shadow(0 0 20px ${ICE})` }} />
      <path d="M -60 -40 q 30 -30 60 -10 q 20 30 -10 50 q -40 10 -50 -40 Z M 30 40 q 30 -10 50 10 q -10 30 -40 20 Z" fill="rgba(143,212,154,0.6)" />
      {sy >= 0 && <Sat x={sx} y={sy} />}
    </svg>
  );
};
const Sat: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x},${y})`} style={{ filter: `drop-shadow(0 0 8px ${GOLD})` }}>
    <rect x={-46} y={-8} width={30} height={16} fill="rgba(169,221,242,0.4)" stroke={ICE} strokeWidth={2} />
    <rect x={16} y={-8} width={30} height={16} fill="rgba(169,221,242,0.4)" stroke={ICE} strokeWidth={2} />
    <rect x={-14} y={-14} width={28} height={28} rx={4} fill="rgba(228,194,122,0.4)" stroke={GOLD} strokeWidth={3} />
  </g>
);

/** A grid seen in perspective; bend pulls it down towards a mass in the middle. */
const Grid: React.FC<{ bend?: number; c?: string }> = ({ bend = 0, c = ICE }) => {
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
      {bend > 0 && <circle cx={0} cy={bend * 120} r={46} fill="rgba(228,194,122,0.5)" stroke={GOLD} strokeWidth={3} opacity={bend}
        style={{ filter: `drop-shadow(0 0 20px ${GOLD})` }} />}
    </svg>
  );
};

/** Simple furniture: a table, a chair and a lamp. */
const Furniture: React.FC<{ kind: "table" | "chair" | "lamp" }> = ({ kind }) => (
  <svg width={150} height={150} viewBox="0 0 150 150" style={{ filter: `drop-shadow(0 0 8px ${GOLD})` }}>
    <g stroke={GOLD} strokeWidth={5} fill="none" strokeLinecap="round">
      {kind === "table" && <path d="M 10 60 L 140 60 M 25 60 L 25 140 M 125 60 L 125 140" />}
      {kind === "chair" && <path d="M 40 10 L 40 140 M 40 80 L 110 80 L 110 140 M 40 80 L 40 80" />}
      {kind === "lamp" && <path d="M 45 50 L 105 50 L 90 15 L 60 15 Z M 75 50 L 75 135 M 50 140 L 100 140" />}
    </g>
  </svg>
);

/** Small arrow. */
const Arr: React.FC<{ c?: string; w?: number }> = ({ c = DIM, w = 80 }) => <Wd c={c} s={w / 2}>→</Wd>;

// ---------------------------------------------------------------- scenes
export const OpenScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const up = ramp(t, c("Take the other up a mountain") + 0.6, 2.2);
  const back = ramp(t, c("and they no longer agree"), 1.6);
  const rx = 1280 + up * 100 * (1 - back) - back * 160, ry = 440 - up * 180 * (1 - back) - back * 20;
  const lx = 640 + back * 160, ly = 440 - back * 20;
  const mount = ramp(t, c("Take the other up a mountain"), 0.8) * (1 - back);
  return (
    <AbsoluteFill>
      <Svg>
        <g opacity={mount}>
          <path d="M 1080 760 L 1380 300 L 1700 760 Z" fill="rgba(164,158,144,0.12)" stroke={DIM} strokeWidth={4} />
          <path d="M 1330 377 L 1380 300 L 1430 377 L 1405 365 L 1380 385 L 1355 365 Z" fill="rgba(241,236,224,0.5)" />
        </g>
        <line x1={470} y1={570} x2={810} y2={570} stroke={DIM} strokeWidth={6} opacity={1 - back} />
      </Svg>
      <At x={lx} y={ly} o={ramp(t, c("Two identical watches"), 0.6)}><Clock size={190} strap /></At>
      <At x={rx} y={ry} o={ramp(t, c("Two identical watches") + 0.4, 0.6)}><Clock size={190} strap off={22 * back} /></At>
      <Items items={[
        ["Two identical watches", 960, 150, <Wd c={CHALK} s={44} serif>Two identical watches</Wd>, { until: "So which one shows the time" }],
        ["Two identical watches", 640, 630, <Wd c={DIM} s={26}>left on a table</Wd>, { d: 1.2, until: "and they no longer agree" }],
        ["Take the other up a mountain", 1600, 260, <Wd c={DIM} s={26}>up a mountain</Wd>, { until: "and they no longer agree" }],
        ["and they no longer agree", 960, 660, <K c={WARM} s={32}>brought back: they no longer agree</K>, { d: 1.4, pop: true }],
        ["and they no longer agree", 960, 760, <Wd c={TEAL} s={28}>neither is broken</Wd>, { d: 2.6 }],
        ["So which one shows the time", 960, 150, <Wd c={GOLD} s={48} serif>Which one shows the time?</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

export const IntroScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["I am John Tan, known as Thusness", 960, 360, <Wd c={GOLD} s={60} serif>Time, Physics and the Dharma</Wd>, { d: 0.2 }],
      ["I am John Tan, known as Thusness", 960, 470, <Wd c={CHALK} s={32} serif>four views of time, and the logic of dependency</Wd>, { d: 0.5 }],
      ["I am John Tan, known as Thusness", 960, 590, <Wd c={DIM} s={28}>John Tan (Thusness) · my own notes</Wd>, { d: 0.8 }],
    ]} />
  </AbsoluteFill>
);

export const FourScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["My view of time changed four times", 960, 150, <Wd c={CHALK} s={44} serif>Four views of time</Wd>],
      ["time was absolute, the way", 285, 420, <Box c={GOLD} w={400} title="1 · Absolute" sub="Newton · time there by itself" />, { pop: true }],
      ["and time became relative, but objective", 735, 420, <Box c={ICE} w={400} title="2 · Relative" sub="Einstein · relative, but objective" />, { pop: true }],
      ["Then came perceived time", 1185, 420, <Box c={VIOLET} w={400} title="3 · Perceived" sub="put together by mind and body" />, { pop: true }],
      ["let me look into the nature of time itself", 1635, 420, <Box c={GREEN} w={400} title="4 · Dependent" sub="Nāgārjuna · the nature of time itself" />, { pop: true }],
      ["with the logic of dependency", 1635, 600, <K c={GOLD} s={28}>the logic of dependency</K>, { pop: true }],
      ["time was absolute, the way", 285, 600, <Wd c={DIM} s={24}>when young</Wd>, { d: 1 }],
    ]} />
  </AbsoluteFill>
);

export const InherentScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["Looking back, it is obvious", 960, 140, <Wd c={WARM} s={42} serif>The first three: an inherent view</Wd>],
      ["Looking back, it is obvious", 420, 330, <Box c={GOLD} w={380} title="Absolute" />, { d: 0.6, pop: true }],
      ["Looking back, it is obvious", 960, 330, <Box c={ICE} w={380} title="Relative" />, { d: 0.9, pop: true }],
      ["Looking back, it is obvious", 1500, 330, <Box c={VIOLET} w={380} title="Perceived" />, { d: 1.2, pop: true }],
      ["Each took time, or the place time was put in", 960, 450, <Wd c={CHALK} s={30}>time, or its place, taken as there from its own side</Wd>],
      ["Each corrected the one before", 690, 330, <Arr c={TEAL} />, { pop: true }],
      ["Each corrected the one before", 1230, 330, <Arr c={TEAL} />, { d: 0.4, pop: true }],
      ["Each corrected the one before", 960, 540, <Wd c={TEAL} s={26}>each corrected the one before</Wd>, { d: 0.6 }],
      ["And each kept something it had not looked at", 420, 660, <Note c={DIM} s={24} w={340}>kept: a time with a nature of its own</Note>, { d: 0.4 }],
      ["And each kept something it had not looked at", 960, 660, <Note c={DIM} s={24} w={340}>kept: the frames and fields as given</Note>, { d: 0.9 }],
      ["And each kept something it had not looked at", 1500, 660, <Note c={DIM} s={24} w={340}>kept: the mind as the container</Note>, { d: 1.4 }],
    ]} />
  </AbsoluteFill>
);

export const RiverScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["Start with absolute time", 960, 140, <Wd c={GOLD} s={44} serif>1 · Absolute time</Wd>],
      ["Start with absolute time", 960, 210, <Wd c={DIM} s={26}>as I saw it when young</Wd>, { d: 0.8 }],
      ["The same for everyone, everywhere", 560, 360, <Clock size={120} c={GOLD} />, { pop: true }],
      ["The same for everyone, everywhere", 820, 360, <Clock size={120} c={GOLD} />, { d: 0.3, pop: true }],
      ["The same for everyone, everywhere", 1080, 360, <Clock size={120} c={GOLD} />, { d: 0.6, pop: true }],
      ["The same for everyone, everywhere", 1340, 360, <Clock size={120} c={GOLD} />, { d: 0.9, pop: true }],
      ["The same for everyone, everywhere", 1580, 360, <Wd c={CHALK} s={28}>the same everywhere</Wd>, { d: 1.2 }],
      ["an empty river with nothing in it", 960, 600, <River w={1300} h={180} />],
      ["an empty river with nothing in it", 960, 780, <Wd c={ICE} s={30} serif>the world stops · time flows on, an empty river</Wd>, { d: 0.8 }],
    ]} />
  </AbsoluteFill>
);

export const NewtonScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["I did not know it as a view", 960, 160, <Wd c={DIM} s={34}>not known as a view · so it was strong</Wd>, { until: "But it had an author" }],
      ["But it had an author", 960, 160, <Wd c={GOLD} s={44} serif>Isaac Newton, 1687</Wd>],
      ["absolute, true and mathematical time", 960, 330, <Wd c={CHALK} s={42} serif>“absolute, true and mathematical time,</Wd>],
      ["absolute, true and mathematical time", 960, 430, <Wd c={GOLD} s={42} serif>of itself, and from its own nature,</Wd>, { d: 2.2 }],
      ["flows equably without relation to anything external", 960, 530, <Wd c={CHALK} s={42} serif>flows equably without relation to anything external”</Wd>],
      ["flows equably without relation to anything external", 960, 680, <River w={900} h={110} />, { d: 1.2, o: 0.8 }],
    ]} />
  </AbsoluteFill>
);

export const RoomScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const glow = ramp(t, c("The room is there first"), 0.8);
  return (
    <AbsoluteFill>
      <Phase to="And it was a container">
        <Items items={[
          ["Of itself. From its own nature", 480, 220, <K c={GOLD} s={34}>of itself</K>, { pop: true }],
          ["Of itself. From its own nature", 960, 220, <K c={GOLD} s={34}>from its own nature</K>, { d: 0.8, pop: true }],
          ["Of itself. From its own nature", 1440, 220, <K c={GOLD} s={34}>without relation</K>, { d: 1.8, pop: true }],
          ["It is hard to find a cleaner statement", 960, 340, <Wd c={DIM} s={40}>↓</Wd>],
          ["It is hard to find a cleaner statement", 960, 450, <Wd c={GOLD} s={56} serif>own-nature (svabhāva)</Wd>, { d: 0.6 }],
          ["It is hard to find a cleaner statement", 960, 550, <Wd c={CHALK} s={30}>what Buddhists call own-nature</Wd>, { d: 1.4 }],
          ["depending on nothing", 960, 660, <Wd c={WARM} s={32}>what it is from its own side, depending on nothing</Wd>],
        ]} />
      </Phase>
      <Phase from="And it was a container">
        <Svg>
          <g fill="none" stroke={glow > 0 ? GOLD : CHALK} strokeWidth={4} opacity={0.6 + 0.4 * glow}
            style={{ filter: `drop-shadow(0 0 ${6 + glow * 16}px ${GOLD})` }}>
            <path d="M 560 260 L 1360 260 L 1360 700 L 560 700 Z M 680 340 L 1240 340 L 1240 620 L 680 620 Z
              M 560 260 L 680 340 M 1360 260 L 1240 340 M 1360 700 L 1240 620 M 560 700 L 680 620" />
          </g>
        </Svg>
        <Items items={[
          ["And it was a container", 960, 160, <Wd c={CHALK} s={40} serif>Time as a container</Wd>],
          ["like furniture in a room", 790, 590, <Furniture kind="chair" />, { pop: true }],
          ["like furniture in a room", 960, 590, <Furniture kind="table" />, { d: 0.4, pop: true }],
          ["like furniture in a room", 1130, 590, <Furniture kind="lamp" />, { d: 0.8, pop: true }],
          ["like furniture in a room", 960, 450, <Wd c={DIM} s={26}>events placed in time</Wd>, { d: 1.2 }],
          ["The room is there first", 960, 780, <K c={GOLD} s={32}>the room is there first</K>, { pop: true }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

export const LeibnizScene: React.FC = () => {
  const { t, fps } = useT();
  const c = useCue();
  const gone = 1 - ramp(t, c("Take away the things, and no time is left") + 1, 1.4);
  const xs = [520, 740, 960, 1180, 1400];
  const p = ramp(t, c("disagreed. For him, time is only the order") + 0.8, 2.4);
  return (
    <AbsoluteFill>
      <Svg>
        <line x1={xs[0]} y1={420} x2={xs[0] + (xs[4] - xs[0]) * p} y2={420} stroke={TEAL} strokeWidth={4} opacity={gone} />
        {xs.map((x, i) => {
          const a = c("disagreed. For him, time is only the order") + 0.8 + i * 0.5;
          return <circle key={i} cx={x} cy={420} r={28 * pop(t, fps, a)} fill="rgba(228,194,122,0.4)" stroke={GOLD} strokeWidth={4}
            opacity={ramp(t, a, 0.3) * gone} />;
        })}
      </Svg>
      <Items items={[
        ["disagreed. For him, time is only the order", 960, 160, <Wd c={TEAL} s={44} serif>Leibniz</Wd>],
        ["disagreed. For him, time is only the order", 960, 300, <Wd c={CHALK} s={30}>time is only the order in which things happen</Wd>, { d: 0.6 }],
        ["disagreed. For him, time is only the order", 960, 520, <Wd c={DIM} s={26}>before · after · before · after</Wd>, { d: 2.4, until: "Take away the things, and no time is left" }],
        ["Take away the things, and no time is left", 960, 520, <K c={WARM} s={30}>no things, no order · no time left</K>, { d: 2.2, pop: true }],
        ["He lost the argument for two hundred years", 960, 680, <Wd c={DIM} s={30}>lost the argument for two hundred years</Wd>],
        ["He lost the argument for two hundred years", 960, 760, <Wd c={GOLD} s={26}>Newton's physics worked superbly</Wd>, { d: 1.2 }],
      ]} />
    </AbsoluteFill>
  );
};

/** One element in a time box; lit when its activity is on. */
const TimeBox: React.FC<{ label: string; lit: number }> = ({ label, lit }) => (
  <div style={{ width: 300, height: 260, borderRadius: 18, border: `3px solid ${DIM}`, background: "rgba(10,12,30,0.6)", position: "relative" }}>
    <div style={{ position: "absolute", top: 14, width: "100%" }}><Wd c={CHALK} s={28}>{label}</Wd></div>
    <div style={{ position: "absolute", left: 100, top: 90, opacity: 0.3 + 0.7 * lit }}><Orb size={100} color={lit > 0.5 ? GOLD : DIM} core={lit} /></div>
  </div>
);

export const SarvaScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const act = t > c("Only their activity changes") ? ((t - c("Only their activity changes")) / 2.2) % 3 : 1;
  const lit = (k: number) => Math.max(0, 1 - Math.abs(act - (2 - k)) * 1.5);
  return (
    <AbsoluteFill>
      <Phase to="pressed them hard">
        <Items items={[
          ["Buddhists had their own version", 960, 150, <Wd c={GOLD} s={44} serif>Sarvāstivāda</Wd>],
          ["Buddhists had their own version", 960, 220, <Wd c={DIM} s={26}>a Buddhist version · an Abhidharma school</Wd>, { d: 0.6 }],
          ["taught that the elements of experience exist in all three times", 560, 470, <TimeBox label="past" lit={lit(0)} />, { pop: true }],
          ["taught that the elements of experience exist in all three times", 960, 470, <TimeBox label="present" lit={lit(1)} />, { d: 0.4, pop: true }],
          ["taught that the elements of experience exist in all three times", 1360, 470, <TimeBox label="future" lit={lit(2)} />, { d: 0.8, pop: true }],
          ["taught that the elements of experience exist in all three times", 960, 660, <Wd c={CHALK} s={28}>the same element exists in all three times</Wd>, { d: 1.4 }],
          ["Only their activity changes", 960, 750, <K c={GOLD} s={28}>only its activity switches on and off</K>, { pop: true }],
        ]} />
      </Phase>
      <Phase from="pressed them hard">
        <Items items={[
          ["pressed them hard", 960, 150, <Wd c={TEAL} s={44} serif>Vasubandhu: what is this activity?</Wd>],
          ["If it is something other than the element", 560, 360, <Box c={ICE} w={560} title="other than the element?" sub="then it needs its own time to arise in" />, { pop: true }],
          ["If it is the element itself", 1360, 360, <Box c={ICE} w={560} title="the element itself?" sub="then the element is always present" />, { pop: true }],
          ["A time made of things that keep their natures does not hold together", 960, 600,
            <SK c={DIM} s={32} at="A time made of things that keep their natures does not hold together" d={2}>a time made of things that keep their natures</SK>],
          ["A time made of things that keep their natures does not hold together", 960, 710, <Wd c={WARM} s={32}>does not hold together</Wd>, { d: 2.4 }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

export const TrainScene: React.FC = () => {
  const c = useCue();
  const strike = c("Lightning strikes both ends of a moving train") + 1;
  return (
    <AbsoluteFill>
      <Items items={[
        ["he showed that whether two distant events", 960, 120, <Wd c={ICE} s={42} serif>Einstein, 1905: at the same time?</Wd>],
        ["depends on the frame they are described from", 960, 190, <Wd c={CHALK} s={28}>it depends on the frame</Wd>],
        ["Lightning strikes both ends of a moving train", 960, 480, <Train w={860} />],
        ["Lightning strikes both ends of a moving train", 530, 330, <Bolt at={strike} />],
        ["Lightning strikes both ends of a moving train", 1390, 330, <Bolt at={strike} />],
        ["To someone by the track", 960, 640, <Person c={GOLD} />, { pop: true }],
        ["To someone by the track", 960, 730, <Wd c={GOLD} s={28}>by the track: both bolts together</Wd>, { d: 0.6 }],
        ["To a passenger, the bolt ahead strikes first", 1100, 300, <Wd c={VIOLET} s={28}>passenger: the bolt ahead first →</Wd>],
        ["Neither is mistaken", 520, 800, <K c={TEAL} s={28}>neither is mistaken</K>, { pop: true }],
        ["No universal moment stands behind both", 1380, 800, <SK c={DIM} s={28} at="No universal moment stands behind both" d={1}>one universal moment</SK>],
      ]} />
    </AbsoluteFill>
  );
};

export const CrackScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <At x={960} y={440} o={ramp(t, c("this was the first crack in the river") - 0.5, 0.6)}>
        <River w={1300} h={220} crack={ramp(t, c("this was the first crack in the river") + 0.6, 1)} />
      </At>
      <Items items={[
        ["this was the first crack in the river", 960, 170, <Wd c={WARM} s={44} serif>The first crack in the river</Wd>],
        ["There was no single now", 960, 700, <SK c={DIM} s={32} at="There was no single now" d={0.8}>a single now, sliding across the universe</SK>],
      ]} />
    </AbsoluteFill>
  );
};

export const GpsScene: React.FC = () => (
  <AbsoluteFill>
    <Phase to="A clock on a GPS satellite gains about">
      <Items items={[
        ["Relativity also says that clocks run at different rates", 960, 160, <Wd c={ICE} s={42} serif>Clocks run at different rates</Wd>],
        ["Relativity also says that clocks run at different rates", 700, 420, <Clock size={200} c={ICE} />, { d: 0.6, pop: true }],
        ["Relativity also says that clocks run at different rates", 1220, 420, <Clock size={200} c={TEAL} rate={1.3} />, { d: 1, pop: true }],
        ["Relativity also says that clocks run at different rates", 960, 600, <Wd c={CHALK} s={28}>with motion · with gravity</Wd>, { d: 1.6 }],
        ["measured at every scale", 960, 700, <K c={GOLD} s={30}>measured at every scale</K>, { pop: true }],
      ]} />
    </Phase>
    <Phase from="A clock on a GPS satellite gains about">
      <Items items={[
        ["A clock on a GPS satellite gains about", 640, 470, <Orbit />],
        ["A clock on a GPS satellite gains about", 1440, 230, <K c={GOLD} s={34}>+38 µs a day</K>, { d: 1.2, pop: true }],
        ["would put your position out by more than", 1440, 380, <Wd c={WARM} s={30}>uncorrected: 11 km out a day</Wd>],
        ["So every satellite clock is set to tick slightly slow", 1300, 560, <Clock size={140} c={GOLD} rate={0.85} />, { pop: true }],
        ["So every satellite clock is set to tick slightly slow", 1560, 560, <Note c={CHALK} s={28} w={260}>set to tick slow before launch</Note>, { d: 0.5 }],
      ]} />
    </Phase>
  </AbsoluteFill>
);

/** Icons for the scale ladder. */
const Plane: React.FC = () => (
  <svg width={140} height={80} viewBox="0 0 140 80" style={{ filter: `drop-shadow(0 0 6px ${ICE})` }}>
    <path d="M 10 40 L 120 36 Q 135 40 120 44 L 10 40 M 60 38 L 40 8 L 55 8 L 85 38 M 60 42 L 40 72 L 55 72 L 85 42 M 14 40 L 6 24 L 16 24 L 28 39"
      fill="none" stroke={ICE} strokeWidth={4} strokeLinejoin="round" />
  </svg>
);
const Tower: React.FC = () => (
  <svg width={80} height={110} viewBox="0 0 80 110" style={{ filter: `drop-shadow(0 0 6px ${ICE})` }}>
    <path d="M 40 4 L 18 106 M 40 4 L 62 106 M 26 70 L 54 70 M 32 40 L 48 40" fill="none" stroke={ICE} strokeWidth={4} />
    <circle cx={40} cy={10} r={6} fill={GOLD} />
  </svg>
);
const Bench: React.FC = () => (
  <svg width={140} height={90} viewBox="0 0 140 90" style={{ filter: `drop-shadow(0 0 6px ${ICE})` }}>
    <path d="M 4 84 L 136 84 M 74 84 L 74 54 L 136 54 L 136 84" fill="none" stroke={ICE} strokeWidth={4} />
    <circle cx={38} cy={70} r={12} fill="none" stroke={GOLD} strokeWidth={3} /><circle cx={104} cy={40} r={12} fill="none" stroke={GOLD} strokeWidth={3} />
  </svg>
);
const Atoms: React.FC = () => (
  <svg width={120} height={100} viewBox="0 0 120 100" style={{ filter: `drop-shadow(0 0 6px ${ICE})` }}>
    {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={20 + rand(i) * 80} cy={14 + rand(i + 50) * 72} r={3} fill={i % 2 ? ICE : TEAL} />)}
  </svg>
);

export const ScalesScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["Clocks flown around the world on airliners", 960, 120, <Wd c={ICE} s={40} serif>Measured at every scale</Wd>],
      ["Clocks flown around the world on airliners", 520, 260, <Plane />, { pop: true }],
      ["Clocks flown around the world on airliners", 1020, 260, <Wd c={CHALK} s={30}>1971 · flown round the world: came back disagreeing</Wd>, { d: 0.4 }],
      ["A clock high on a tower in Tokyo", 520, 410, <Tower />, { pop: true }],
      ["A clock high on a tower in Tokyo", 1020, 410, <Wd c={CHALK} s={30}>Tokyo tower · top runs faster than the foot</Wd>, { d: 0.4 }],
      ["a clock raised by a third of a metre", 520, 560, <Bench />, { pop: true }],
      ["a clock raised by a third of a metre", 1020, 560, <Wd c={CHALK} s={30}>2010 · raised 33 cm: ticks faster</Wd>, { d: 0.4 }],
      ["the difference was measured across a single cloud of atoms", 520, 710, <Atoms />, { pop: true }],
      ["the difference was measured across a single cloud of atoms", 1020, 710, <Wd c={CHALK} s={30}>2022 · across one cloud of atoms, 1 mm high</Wd>, { d: 0.4 }],
      ["the difference was measured across a single cloud of atoms", 260, 480, <Wd c={GOLD} s={80}>↓</Wd>, { d: 1.2 }],
    ]} />
  </AbsoluteFill>
);

export const MasterScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const n = Math.min(1, Math.max(0, (t - c("Even the second is defined through a process") - 1) / 4)) * 9192631770;
  return (
    <AbsoluteFill>
      <Phase to="Even the second is defined through a process">
        <Items items={[
          ["There is no master clock", 960, 140, <SK c={DIM} s={36} at="There is no master clock" d={1.6}>a master clock</SK>],
          ["There is no master clock", 960, 420, <Clock size={300} c={DIM} />, { o: 0.5 }],
          ["There is no master clock", 520, 640, <Clock size={120} rate={0.9} />, { d: 0.8, pop: true }],
          ["There is no master clock", 800, 680, <Clock size={120} c={TEAL} rate={1.1} />, { d: 1, pop: true }],
          ["There is no master clock", 1120, 680, <Clock size={120} rate={1.05} />, { d: 1.2, pop: true }],
          ["There is no master clock", 1400, 640, <Clock size={120} c={TEAL} rate={0.95} />, { d: 1.4, pop: true }],
          ["There is no master clock", 1500, 400, <Note c={CHALK} s={28} w={300}>none that the others fall short of</Note>, { d: 2 }],
        ]} />
        <Svg><line x1={820} y1={280} x2={1100} y2={560} stroke={WARM} strokeWidth={8} opacity={ramp(t, c("There is no master clock") + 1.6, 0.5)} /></Svg>
      </Phase>
      <Phase from="Even the second is defined through a process">
        <Svg>
          <path d={Array.from({ length: 121 }).map((_, i) => `${i ? "L" : "M"} ${460 + i * 8.3} ${430 + Math.sin(i * 0.5 - t * 8) * 50}`).join(" ")}
            fill="none" stroke={ICE} strokeWidth={4} style={{ filter: `drop-shadow(0 0 8px ${ICE})` }} />
        </Svg>
        <Items items={[
          ["Even the second is defined through a process", 960, 160, <Wd c={ICE} s={42} serif>The second: a count</Wd>],
          ["Even the second is defined through a process", 960, 260, <Wd c={CHALK} s={28}>cycles of light from one kind of atom (caesium)</Wd>, { d: 0.6 }],
          ["Even the second is defined through a process", 960, 600, <K c={GOLD} s={34}>{Math.floor(n).toLocaleString("en-GB")} cycles counted</K>, { d: 1 }],
          ["Even the second is defined through a process", 960, 700, <Wd c={DIM} s={26}>9,192,631,770 cycles = one second</Wd>, { d: 1.6 }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

export const StageScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const bend = ramp(t, c("Its shape is a field that matter bends") + 0.3, 2);
  return (
    <AbsoluteFill>
      <Phase to="Einstein was asked to sum it up">
        <At x={960} y={470} o={ramp(t, c("Then general relativity took away the stage"), 0.6)}><Grid bend={bend} c={bend > 0 ? TEAL : DIM} /></At>
        <Items items={[
          ["Then general relativity took away the stage", 960, 130, <Wd c={ICE} s={42} serif>General relativity: no stage</Wd>],
          ["Spacetime is not a container", 960, 210, <SK c={DIM} s={30} at="Spacetime is not a container" d={1}>spacetime as a fixed stage</SK>, { until: "Its shape is a field that matter bends" }],
          ["Its shape is a field that matter bends", 960, 210, <K c={TEAL} s={30}>a field that matter bends</K>, { d: 0.4, pop: true }],
        ]} />
      </Phase>
      <Phase from="Einstein was asked to sum it up" to="empty river was gone">
        <Items items={[
          ["Einstein was asked to sum it up", 960, 150, <Wd c={ICE} s={44} serif>Einstein, 1921</Wd>],
          ["space and time would continue in an empty world", 960, 330, <Box c={DIM} w={1100} title="before: all matter gone" sub="space and time continue in an empty world" />],
          ["there would no longer be any space or time", 960, 560, <Box c={TEAL} w={1100} title="relativity: matter and motion gone" sub="no longer any space or time" />],
        ]} />
      </Phase>
      <Phase from="empty river was gone">
        <Items items={[
          ["empty river was gone", 960, 330, <SK c={DIM} s={38} at="empty river was gone" d={0.6}>Newton's empty river</SK>, { pop: true }],
          ["So was Newton's room", 960, 500, <SK c={DIM} s={38} at="So was Newton's room" d={0.6}>Newton's room</SK>, { pop: true }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

/** Two billiard balls bouncing off each other: the film looks the same run either way. */
const Balls: React.FC = () => {
  const { t } = useT();
  const ph = Math.abs(((t * 0.5) % 2) - 1);
  const x = 60 + ph * 220;
  return (
    <svg width={760} height={140} viewBox="0 0 760 140" style={{ overflow: "visible" }}>
      <rect x={0} y={0} width={760} height={140} rx={20} fill="rgba(143,212,154,0.12)" stroke={GREEN} strokeWidth={3} />
      <circle cx={x} cy={70} r={34} fill="rgba(241,236,224,0.3)" stroke={CHALK} strokeWidth={4} />
      <circle cx={760 - x} cy={70} r={34} fill="rgba(255,143,163,0.3)" stroke={ROSE} strokeWidth={4} />
    </svg>
  );
};

/** A puddle of many molecules, jiggling: many arrangements. */
const Puddle: React.FC = () => {
  const { t } = useT();
  return (
    <svg width={340} height={180} viewBox="-170 -90 340 180" style={{ overflow: "visible", filter: `drop-shadow(0 0 8px ${ICE})` }}>
      <ellipse rx={160} ry={60} fill="rgba(169,221,242,0.15)" stroke={ICE} strokeWidth={3} />
      {Array.from({ length: 36 }).map((_, i) => (
        <circle key={i} cx={(rand(i) - 0.5) * 260 + Math.sin(t * 3 + i) * 8} cy={(rand(i + 9) - 0.5) * 80 + Math.cos(t * 2.6 + i) * 6} r={4} fill={ICE} />
      ))}
    </svg>
  );
};

export const ArrowScene: React.FC = () => {
  const { t } = useT();
  return (
    <AbsoluteFill>
      <Phase to="Ice melts because there are vastly more ways">
        <Items items={[
          ["Even the arrow of time is not a current inside time", 960, 160, <Wd c={ICE} s={42} serif>The arrow of time</Wd>],
          ["Even the arrow of time is not a current inside time", 960, 270,
            <SK c={DIM} s={32} at="Even the arrow of time is not a current inside time" d={1.8}>a current flowing inside time</SK>, { d: 0.6 }],
          ["The basic laws run as well backwards as forwards", 960, 470, <Balls />],
          ["The basic laws run as well backwards as forwards", 960, 620, <Wd c={CHALK} s={30}>forwards ⇄ backwards: the same laws</Wd>, { d: 0.8 }],
        ]} />
      </Phase>
      <Phase from="Ice melts because there are vastly more ways">
        <Items items={[
          ["Ice melts because there are vastly more ways", 960, 140, <Wd c={ICE} s={40} serif>Why ice melts</Wd>],
          ["Ice melts because there are vastly more ways", 560, 380, <IceCube size={140} spin={t * 10} />, { pop: true }],
          ["Ice melts because there are vastly more ways", 560, 560, <Wd c={CHALK} s={26}>a cube: few ways</Wd>, { d: 0.6 }],
          ["Ice melts because there are vastly more ways", 960, 390, <Arr c={DIM} w={100} />, { d: 1 }],
          ["Ice melts because there are vastly more ways", 1360, 390, <Puddle />, { d: 1.4, pop: true }],
          ["Ice melts because there are vastly more ways", 1360, 560, <Wd c={CHALK} s={26}>a puddle: vastly more ways</Wd>, { d: 2 }],
          ["and because the universe began in a very ordered state", 960, 670, <K c={TEAL} s={30}>an ordered start</K>, { pop: true }],
          ["The arrow is in the arrangement", 960, 780, <Wd c={GOLD} s={38} serif>the arrow is in the arrangement</Wd>],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

/** A frozen river: a row of ice blocks. */
const FrozenRiver: React.FC<{ p: number }> = ({ p }) => (
  <svg width={1300} height={200} viewBox="0 0 1300 200" style={{ overflow: "visible" }}>
    {Array.from({ length: 8 }).map((_, i) => (
      <rect key={i} x={i * 162 + 6} y={20} width={150} height={160} rx={14} opacity={Math.min(1, Math.max(0, p * 9 - i))}
        fill="rgba(200,235,255,0.22)" stroke={ICE} strokeWidth={3} style={{ filter: `drop-shadow(0 0 10px ${ICE})` }} />
    ))}
    {["past", "present", "future"].map((s, i) => (
      <text key={s} x={160 + i * 490} y={112} textAnchor="middle" fill={CHALK} fontSize={30} fontFamily="SourceSans" opacity={p}>{s}</text>
    ))}
  </svg>
);

export const ObjectiveScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Phase to="to the block universe">
        <Items items={[
          ["But for a long time, I held all this", 960, 140, <Wd c={CHALK} s={40} serif>How I held it</Wd>],
          ["Time was relative, but relative out there", 960, 220, <K c={ICE} s={32}>relative, but out there</K>, { pop: true }],
          ["Time was relative, but relative out there", 560, 410, <Clock size={140} c={ICE} rate={0.9} />, { d: 0.6, pop: true }],
          ["Time was relative, but relative out there", 960, 410, <Clock size={140} c={TEAL} rate={1.1} />, { d: 0.9, pop: true }],
          ["Time was relative, but relative out there", 1360, 410, <Clock size={140} c={ICE} rate={1.25} />, { d: 1.2, pop: true }],
          ["fixed by the equations", 960, 570, <Wd c={GOLD} s={34} serif>t′ = γ (t − vx / c²)</Wd>],
          ["fixed by the equations", 960, 630, <Wd c={DIM} s={24}>each frame's time, a fact of the world</Wd>, { d: 0.8 }],
          ["The observer in relativity is a frame, not a mind", 760, 750, <K c={ICE} s={28}>observer = a frame, a clock</K>, { pop: true }],
          ["The observer in relativity is a frame, not a mind", 1220, 750, <SK c={VIOLET} s={28} at="The observer in relativity is a frame, not a mind" d={1.6}>a mind</SK>, { d: 0.8 }],
        ]} />
      </Phase>
      <Phase from="to the block universe">
        <At x={960} y={440} o={ramp(t, c("to the block universe"), 0.6)}>
          <River w={1300} h={180} water={1 - ramp(t, c("It had frozen into ice"), 1)} />
        </At>
        <At x={960} y={440}><FrozenRiver p={ramp(t, c("It had frozen into ice"), 1.6)} /></At>
        <Items items={[
          ["to the block universe", 960, 160, <Wd c={ICE} s={42} serif>Some went further: the block universe</Wd>],
          ["to the block universe", 960, 240, <Wd c={CHALK} s={28}>past, present, future, all existing together</Wd>, { d: 0.8 }],
          ["It had frozen into ice", 960, 660, <Wd c={WARM} s={32}>read that way: Newton's river, frozen into ice</Wd>, { d: 1 }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

export const KeptScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const water = 1 - ramp(t, c("The river was taken away") + 0.4, 1.6);
  const bed = ramp(t, c("The riverbed was kept"), 1);
  return (
    <AbsoluteFill>
      <Items items={[
        ["So this view took away the single clock", 500, 150, <SK c={DIM} s={28} at="So this view took away the single clock" d={0.8}>the single clock</SK>, { pop: true }],
        ["So this view took away the single clock", 960, 150, <SK c={DIM} s={28} at="So this view took away the single clock" d={1.8}>the universal now</SK>, { d: 1, pop: true }],
        ["So this view took away the single clock", 1420, 150, <SK c={DIM} s={28} at="So this view took away the single clock" d={2.8}>the empty stage</SK>, { d: 2, pop: true }],
        ["What it kept was spacetime, the fields and the frames", 960, 260, <Wd c={CHALK} s={30}>kept, taken as there, independent of anyone looking</Wd>],
      ]} />
      <At x={960} y={480} o={ramp(t, c("What it kept was spacetime, the fields and the frames") + 0.6, 0.8)}>
        <River w={1300} h={200} water={water} bed={bed} />
      </At>
      <Items items={[
        ["The river was taken away", 960, 330, <Wd c={TEAL} s={28}>the river: taken away</Wd>, { d: 0.6, until: "The riverbed was kept" }],
        ["The riverbed was kept", 960, 480, <Wd c={CHALK} s={36} serif>spacetime · fields · frames</Wd>, { d: 0.8 }],
        ["The riverbed was kept", 960, 680, <K c={WARM} s={30}>what this view kept: the riverbed</K>, { d: 1.2, pop: true }],
      ]} />
    </AbsoluteFill>
  );
};
