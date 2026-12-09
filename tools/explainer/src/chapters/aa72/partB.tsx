// AA72 part B: perceived time, Nāgārjuna's enquiry, the hurdle of the given, regularity, relentless negation.
// Stance: the mind, the brain, a network or "the given" are drawn as a ground only to be struck out or dissolved;
// clocks, the sun and the train keep working throughout; regularity is drawn as links between things, never a floor.
import React from "react";
import { AbsoluteFill } from "remotion";
import { At, CHALK, DIM, DrawPath, Flow, GOLD, GREEN, Hand, ICE, Orb, Ring, Sun, Svg, TEAL, VIOLET, WARM, between, ramp, rand, useCue, useT } from "../../lib";
import { Box, Items, K, Note, Phase, SK, Wd } from "./common";

// ---------------------------------------------------------------- drawings
/** A clock whose hands keep turning (rate 1 = a minute hand turn every 12 s). */
const Clock: React.FC<{ size?: number; c?: string; rate?: number; off?: number }> = ({ size = 140, c: col = ICE, rate = 1, off = 0 }) => {
  const { t } = useT();
  const m = t * rate * 30 + off;
  const r = size / 2 - 6;
  return (
    <svg width={size} height={size} viewBox={`${-size / 2} ${-size / 2} ${size} ${size}`} style={{ overflow: "visible", filter: `drop-shadow(0 0 8px ${col}99)` }}>
      <circle r={r} fill={`${col}18`} stroke={col} strokeWidth={4} />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={0} y1={-r} x2={0} y2={-r * (i % 3 ? 0.9 : 0.8)} stroke={col} strokeWidth={3} transform={`rotate(${i * 30})`} />)}
      <line x1={0} y1={0} x2={0} y2={-r * 0.5} stroke={GOLD} strokeWidth={5} strokeLinecap="round" transform={`rotate(${m / 12})`} />
      <line x1={0} y1={0} x2={0} y2={-r * 0.78} stroke={CHALK} strokeWidth={3.5} strokeLinecap="round" transform={`rotate(${m})`} />
      <circle r={5} fill={CHALK} />
    </svg>
  );
};

/** A head in profile, facing right, drawn as an outline (p 0..1); children sit inside it. */
const HEAD = "M 110 330 L 110 268 C 50 246 26 190 34 132 C 44 62 104 18 176 18 C 248 18 296 70 296 140 C 296 168 306 186 318 204 L 298 214 L 302 246 C 298 262 280 266 258 264 L 254 330";
const Head: React.FC<{ p: number; c?: string; s?: number; children?: React.ReactNode }> = ({ p, c: col = VIOLET, s = 1, children }) => (
  <div style={{ position: "relative", width: 340 * s, height: 340 * s }}>
    <svg width={340 * s} height={340 * s} viewBox="0 0 340 340" style={{ overflow: "visible" }}>
      <DrawPath d={HEAD} p={p} color={col} width={4} len={1200} />
    </svg>
    {children ? <div style={{ position: "absolute", left: 170 * s, top: 150 * s, transform: "translate(-50%,-50%)" }}>{children}</div> : null}
  </div>
);

/** A warm cross drawn over something (p 0..1). */
const Cross: React.FC<{ p: number; size?: number }> = ({ p, size = 160 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
    <DrawPath d="M 10 10 L 90 90" p={Math.min(1, p * 2)} color={WARM} width={7} len={115} />
    <DrawPath d="M 90 10 L 10 90" p={Math.max(0, p * 2 - 1)} color={WARM} width={7} len={115} />
  </svg>
);

/** Water lines flowing: the river picture. */
const River: React.FC<{ w?: number; c?: string }> = ({ w = 360, c: col = ICE }) => {
  const { t } = useT();
  return (
    <svg width={w} height={110} viewBox={`0 0 ${w} 110`} style={{ overflow: "visible" }}>
      {[25, 55, 85].map((y, k) => {
        let d = `M 0 ${y}`;
        for (let x = 0; x <= w; x += 12) d += ` L ${x} ${y + Math.sin(x / 30 + t * 2 + k) * 7}`;
        return <path key={k} d={d} fill="none" stroke={col} strokeWidth={3} opacity={0.8 - k * 0.15} style={{ filter: `drop-shadow(0 0 6px ${col})` }} />;
      })}
    </svg>
  );
};

/** The solid slab some take to lie under the names; drawn only to be dissolved. */
const Slab: React.FC<{ o?: number; gone?: number; label: string; w?: number }> = ({ o = 1, gone = 0, label, w = 720 }) => (
  <div style={{ position: "relative", width: w, height: 110 }}>
    <div style={{ position: "absolute", inset: 0, borderRadius: 10, opacity: o * (1 - gone), filter: gone > 0.02 ? `blur(${gone * 14}px)` : undefined,
      background: "linear-gradient(180deg, rgba(150,140,120,0.75), rgba(80,74,64,0.85))", border: `3px solid ${DIM}`, boxShadow: `0 0 30px ${DIM}66` }} />
    {Array.from({ length: 36 }).map((_, i) => {
      const dx = (rand(i) - 0.5) * 500 * gone, dy = -(rand(i + 50) * 260) * gone;
      return <div key={i} style={{ position: "absolute", left: (i % 12) * (w / 12) + 20 + dx, top: Math.floor(i / 12) * 34 + 14 + dy, width: 14, height: 14,
        background: DIM, opacity: gone > 0 && gone < 1 ? (1 - gone) * 0.8 : 0, borderRadius: 3 }} />;
    })}
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", opacity: o * (1 - gone) }}>
      <Wd c={CHALK} s={32} serif>{label}</Wd>
    </div>
  </div>
);

const Satellite: React.FC = () => (
  <svg width={240} height={110} viewBox="-120 -55 240 110" style={{ overflow: "visible", filter: `drop-shadow(0 0 8px ${ICE})` }}>
    <rect x={-30} y={-30} width={60} height={60} rx={6} fill={`${ICE}22`} stroke={ICE} strokeWidth={4} />
    {[-1, 1].map((s) => <g key={s}><line x1={30 * s} y1={0} x2={44 * s} y2={0} stroke={ICE} strokeWidth={4} />
      <rect x={s > 0 ? 44 : -110} y={-22} width={66} height={44} fill={`${TEAL}33`} stroke={TEAL} strokeWidth={3} />
      <line x1={s > 0 ? 66 : -88} y1={-22} x2={s > 0 ? 66 : -88} y2={22} stroke={TEAL} strokeWidth={2} />
      <line x1={s > 0 ? 88 : -66} y1={-22} x2={s > 0 ? 88 : -66} y2={22} stroke={TEAL} strokeWidth={2} /></g>)}
  </svg>
);

const Train: React.FC<{ dx: number }> = ({ dx }) => (
  <svg width={300} height={110} viewBox="0 0 300 110" style={{ overflow: "visible", filter: `drop-shadow(0 0 8px ${TEAL})` }}>
    <line x1={0} y1={100} x2={300} y2={100} stroke={DIM} strokeWidth={3} />
    <g transform={`translate(${dx} 0)`}>
      <path d="M 20 90 L 20 40 Q 20 30 30 30 L 200 30 Q 240 30 250 60 L 250 90 Z" fill={`${TEAL}22`} stroke={TEAL} strokeWidth={4} />
      {[40, 90, 140].map((x) => <rect key={x} x={x} y={42} width={36} height={22} rx={3} fill={`${GOLD}55`} stroke={GOLD} strokeWidth={2} />)}
      {[50, 110, 200].map((x) => <circle key={x} cx={x} cy={93} r={7} fill="none" stroke={TEAL} strokeWidth={3} />)}
    </g>
  </svg>
);

// ---------------------------------------------------------------- perceived time
export const LivedScene: React.FC = () => {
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
        ["An hour in a dentist's chair", 1320, 400, <Clock size={170} c={TEAL} />, { pop: true, d: 1.2 }],
        ["An hour in a dentist's chair", 1320, 520, <Wd s={28}>with an old friend</Wd>, { d: 1.5 }],
        ["An hour in a dentist's chair", 960, 400, <Wd c={ICE} s={30}>one hour = one hour</Wd>, { d: 2.4 }],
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

export const BuiltScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const s0 = c("Sound and sight reach the brain at different speeds") + 0.5;
  const fl = c("What we see at the moment of a flash");
  const br = ramp(t, fl + 1, 1.2);
  const w = c("And the present has width");
  return (
    <AbsoluteFill>
      <Items items={[["The brain sciences show that even the present moment", 960, 110, <Wd c={GOLD} s={46} serif>even the present is put together</Wd>]]} />
      <Phase to="What we see at the moment of a flash">
        <Flow x1={420} y1={330} x2={1100} y2={430} color={ICE} p={ramp(t, s0, 0.5)} />
        <Flow x1={420} y1={540} x2={1100} y2={430} color={GOLD} p={ramp(t, s0, 2.4)} />
        <Items items={[
          ["Sound and sight reach the brain at different speeds", 330, 330, <K c={ICE} s={30}>sight · fast</K>, { pop: true }],
          ["Sound and sight reach the brain at different speeds", 330, 540, <K c={GOLD} s={30}>sound · slower</K>, { pop: true, d: 0.3 }],
          ["Sound and sight reach the brain at different speeds", 1180, 430, <Orb size={110} color={VIOLET} core={1} />, { pop: true, d: 3 }],
          ["Sound and sight reach the brain at different speeds", 1180, 550, <Wd c={VIOLET} s={30}>bound into one event</Wd>, { d: 3.3 }],
        ]} />
      </Phase>
      <Phase from="What we see at the moment of a flash" to="And the present has width">
        <Svg>
          <DrawPath d="M 360 460 L 1560 460" p={ramp(t, fl, 1)} color={CHALK} width={4} len={1200} />
          <DrawPath d="M 560 420 L 560 400 L 1000 400 L 1000 420" p={br} color={GOLD} width={4} len={480} />
          <DrawPath d="M 1180 330 C 1120 330 1060 360 1010 395" p={ramp(t, c("The now we see is built slightly after the fact") + 0.6, 0.8)} color={VIOLET} width={4} len={220} />
        </Svg>
        <Ring x={560} y={460} p={((t - fl) % 1.6) / 1.6} r0={10} r1={90} color={GOLD} />
        <Items items={[
          ["What we see at the moment of a flash", 560, 460, <Orb size={60} color={GOLD} core={1} />, { pop: true }],
          ["What we see at the moment of a flash", 560, 530, <Wd s={28}>flash</Wd>],
          ["What we see at the moment of a flash", 780, 360, <Wd c={GOLD} s={28}>the next 80 ms</Wd>, { d: 1.4 }],
          ["The now we see is built slightly after the fact", 1300, 320, <K c={VIOLET} s={30}>the now we see</K>, { pop: true }],
          ["The now we see is built slightly after the fact", 960, 640, <Wd c={CHALK} s={36} serif>built slightly after the fact</Wd>, { d: 1 }],
        ]} />
      </Phase>
      <Phase from="And the present has width">
        <Svg>
          <DrawPath d="M 560 290 L 560 540" p={ramp(t, w, 0.8)} color={DIM} width={3} len={250} />
          <DrawPath d="M 1080 300 C 1120 480 1180 500 1320 500 C 1460 500 1520 480 1560 300" p={ramp(t, w + 0.8, 1.4)} color={GOLD} width={6} len={700} />
          <DrawPath d="M 1180 560 L 1460 560" p={ramp(t, w + 2, 0.8)} color={TEAL} width={4} len={280} />
        </Svg>
        <Items items={[
          ["And the present has width", 560, 620, <SK c={DIM} s={28} at="William James called it" d={1.5}>a knife-edge</SK>],
          ["And the present has width", 1320, 610, <Wd c={TEAL} s={28}>the present has width</Wd>, { d: 2.2 }],
          ["William James called it", 1320, 700, <K c={GOLD} s={30}>a saddle-back · William James</K>, { pop: true }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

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
const Bustle: React.FC<{ n: number; speed: number; x: number; c: string }> = ({ n, speed, x, c: col }) => {
  const { t } = useT();
  return (
    <Svg>
      <rect x={x - 250} y={270} width={500} height={250} rx={14} fill="rgba(10,12,30,0.5)" stroke={col} strokeWidth={3} />
      {Array.from({ length: n }).map((_, i) => {
        const px = x - 230 + ((rand(i) * 460 + t * speed * (rand(i + 9) + 0.5) * 60) % 460);
        const py = 290 + rand(i + 31) * 210;
        return <circle key={i} cx={px} cy={py} r={8} fill={col} opacity={0.85} />;
      })}
    </Svg>
  );
};

export const NoClockScene: React.FC = () => {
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
      <Phase from="Networks of neurons time intervals" to="A model that counts changes judges a walk">
        <Network />
        <Svg><DrawPath d="M 660 640 L 1260 640" p={((t - net) % 4) / 4} color={GOLD} width={10} len={600} /></Svg>
        <Items items={[
          ["Networks of neurons time intervals", 960, 140, <Wd c={VIOLET} s={38} serif>activity changing, state by state</Wd>],
          ["Networks of neurons time intervals", 960, 710, <Wd c={GOLD} s={28}>the change itself times the interval</Wd>, { d: 1.2 }],
        ]} />
      </Phase>
      <Phase from="A model that counts changes judges a walk" to="The brain does not read time off a hidden clock">
        <Bustle n={34} speed={3} x={560} c={WARM} />
        <Bustle n={3} speed={0.4} x={1360} c={TEAL} />
        <Items items={[
          ["A model that counts changes judges a walk", 960, 160, <Wd c={CHALK} s={36} serif>a model that counts changes</Wd>],
          ["A model that counts changes judges a walk", 560, 570, <Wd c={WARM} s={28}>busy city · judged longer</Wd>, { d: 0.8 }],
          ["A model that counts changes judges a walk", 1360, 570, <Wd c={TEAL} s={28}>quiet office · judged shorter</Wd>, { d: 1.6 }],
          ["A model that counts changes judges a walk", 960, 680, <Wd c={ICE} s={28}>same time on the clock · just as people judge</Wd>, { d: 2.6 }],
        ]} />
      </Phase>
      <Phase from="The brain does not read time off a hidden clock">
        <Items items={[
          ["The brain does not read time off a hidden clock", 960, 250, <SK c={DIM} s={32} at="It names duration on change">reading time off a hidden clock</SK>],
          ["It names duration on change", 960, 420, <Wd c={TEAL} s={46} serif>duration is named on change</Wd>, { d: 0.4 }],
          ["More change, more time", 960, 600, <K c={GOLD} s={40}>more change, more time</K>, { pop: true }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

export const AnaesthesiaScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const h = c("Three hours have passed on the clock, and none in experience");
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
        ["Three hours have passed on the clock, and none in experience", 1700, 470, <Clock size={110} c={TEAL} rate={10} />, { pop: true }],
        ["Three hours have passed on the clock, and none in experience", 930, 420, <Wd c={TEAL} s={28}>on the clock: three hours</Wd>, { d: 0.8 }],
        ["Three hours have passed on the clock, and none in experience", 1040, 650, <Wd c={VIOLET} s={28}>in experience: none</Wd>, { d: 2.2 }],
        ["If time were a river flowing by itself", 960, 750, <SK c={ICE} s={28} at="It did not">a river by itself would carry you through</SK>, { until: "Both are correct within their frame" }],
        ["and absent from experience", 190, 470, <K c={TEAL} s={22}>theatre</K>, { pop: true }],
        ["and absent from experience", 190, 600, <K c={VIOLET} s={22}>experience</K>, { pop: true, d: 0.5 }],
        ["Both are correct within their frame", 960, 750, <Wd c={GOLD} s={36} serif>both correct, each within its frame</Wd>, { d: 0.3 }],
      ]} />
    </AbsoluteFill>
  );
};

const Footprint: React.FC = () => (
  <svg width={120} height={150} viewBox="0 0 120 150" style={{ filter: `drop-shadow(0 0 8px ${GOLD})` }}>
    <ellipse cx={60} cy={95} rx={30} ry={46} fill={`${GOLD}22`} stroke={GOLD} strokeWidth={4} />
    {[[34, 38], [50, 28], [66, 26], [82, 32], [94, 44]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7 - i * 0.6} fill={`${GOLD}33`} stroke={GOLD} strokeWidth={3} />)}
  </svg>
);
const Photo: React.FC = () => (
  <svg width={170} height={130} viewBox="0 0 170 130" style={{ filter: `drop-shadow(0 0 8px ${ICE})` }}>
    <rect x={5} y={5} width={160} height={120} rx={6} fill={`${ICE}18`} stroke={ICE} strokeWidth={4} />
    <path d="M 15 110 L 60 55 L 90 85 L 115 60 L 155 110 Z" fill={`${ICE}33`} stroke={ICE} strokeWidth={3} />
    <circle cx={130} cy={32} r={10} fill={GOLD} />
  </svg>
);
const Cloud: React.FC = () => (
  <svg width={170} height={130} viewBox="0 0 160 120" style={{ filter: `drop-shadow(0 0 8px ${VIOLET})` }}>
    <path d="M40 70 Q15 70 18 50 Q20 28 45 32 Q55 10 82 16 Q105 4 120 26 Q148 28 142 54 Q146 78 118 78 Q100 92 78 80 Q58 90 40 70 Z" fill={`${VIOLET}22`} stroke={VIOLET} strokeWidth={4} />
    <circle cx={34} cy={96} r={8} fill="none" stroke={VIOLET} strokeWidth={3} />
  </svg>
);

export const PastScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const now = c("Each one is appearing now");
  return (
    <AbsoluteFill>
      {[360, 700, 1040].map((x, i) => <Ring key={x} x={x} y={360} p={((t - now - i * 0.4) % 2.4) / 2.4 * ramp(t, now, 0.1)} r0={60} r1={150} color={GOLD} />)}
      <Items items={[
        ["And the past is never visited", 960, 110, <SK c={DIM} s={34} at="We meet records">a trip back to the past</SK>],
        ["We meet records", 960, 200, <Wd c={CHALK} s={40} serif>we meet records</Wd>, { d: 0.3 }],
        ["We meet records", 360, 360, <Footprint />, { pop: true, d: 0.6 }],
        ["We meet records", 700, 360, <Photo />, { pop: true, d: 1.2 }],
        ["We meet records", 1040, 360, <Cloud />, { pop: true, d: 1.8 }],
        ["We meet records", 360, 490, <Wd s={26}>a footprint</Wd>, { d: 0.8 }],
        ["We meet records", 700, 490, <Wd s={26}>a photograph</Wd>, { d: 1.4 }],
        ["We meet records", 1040, 490, <Wd s={26}>a memory</Wd>, { d: 2 }],
        ["Each one is appearing now", 700, 580, <K c={GOLD} s={32}>each one appearing now</K>, { pop: true }],
        ["The future, too, is met now", 1540, 230, <Wd c={TEAL} s={34} serif>the future, met now</Wd>],
        ["The future, too, is met now", 1540, 340, <K c={TEAL} s={26}>a plan</K>, { pop: true, d: 1 }],
        ["The future, too, is met now", 1540, 440, <K c={WARM} s={26}>a fear</K>, { pop: true, d: 1.6 }],
        ["The future, too, is met now", 1540, 540, <K c={VIOLET} s={26}>a tightness in the chest</K>, { pop: true, d: 2.2 }],
      ]} />
    </AbsoluteFill>
  );
};

export const IndoorsScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const mv = ramp(t, c("The river had been moved indoors") - 0.4, 1.6);
  return (
    <AbsoluteFill>
      <Phase to="so the two views leaned on each other">
        <Items items={[
          ["This view saw that the lived now is built", 960, 110, <K c={VIOLET} s={32}>the lived now: built, not ready-made</K>, { pop: true }],
          ["But it kept a new container", 960, 200, <Wd c={WARM} s={32}>but a new container was kept</Wd>],
          ["Time moved from the world into the mind", 1300, 460, <Head p={ramp(t, c("Time moved from the world into the mind"), 1.4)} c={VIOLET} s={1.1} />],
          ["Time moved from the world into the mind", 500, 650, <Wd c={ICE} s={26}>the world</Wd>],
          ["Time moved from the world into the mind", 1300, 680, <Wd c={VIOLET} s={26}>the mind, the brain</Wd>, { d: 0.6 }],
          ["The river had been moved indoors", 960, 780, <Wd c={GOLD} s={34} serif>the river, moved indoors</Wd>, { d: 1 }],
        ]} />
        <At x={500 + 830 * mv} y={480 - 20 * mv} s={1 - 0.45 * mv} o={ramp(t, c("Time moved from the world into the mind"), 0.6)}><River w={360} /></At>
      </Phase>
      <Phase from="so the two views leaned on each other">
        <At x={830} y={420} r={14}><Box c={VIOLET} w={300} title="brain" sub="described by physics" /></At>
        <At x={1090} y={420} r={-14}><Box c={ICE} w={300} title="physics" sub="done by brains" /></At>
        <Items items={[
          ["so the two views leaned on each other", 960, 160, <Wd c={CHALK} s={40} serif>two views leaning on each other</Wd>],
          ["so the two views leaned on each other", 960, 640, <Wd c={DIM} s={28}>each taken in turn as the more basic</Wd>, { d: 1 }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- the enquiry
const SpaceGrid: React.FC = () => (
  <svg width={160} height={100} viewBox="0 0 160 100" style={{ filter: `drop-shadow(0 0 6px ${TEAL})` }}>
    {[0, 1, 2, 3, 4].map((i) => <path key={`h${i}`} d={`M 0 ${10 + i * 20} Q 80 ${30 + i * 20 + (i === 2 ? 20 : 0)} 160 ${10 + i * 20}`} fill="none" stroke={TEAL} strokeWidth={2} />)}
    {[0, 1, 2, 3, 4, 5].map((i) => <line key={`v${i}`} x1={8 + i * 29} y1={6} x2={8 + i * 29} y2={94} stroke={TEAL} strokeWidth={2} opacity={0.6} />)}
  </svg>
);

export const WhereScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const dim = 1 - 0.65 * ramp(t, c("asks something else"), 1);
  return (
    <AbsoluteFill>
      <Items items={[["The first three views each asked: where is time", 960, 120, <Wd c={CHALK} s={46} serif>where is time?</Wd>]]} />
      <div style={{ position: "absolute", inset: 0, opacity: dim }}>
        <Items items={[
          ["Out there, in a river", 420, 300, <River w={240} />, { pop: true }],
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
        ["Can time be found at all", 960, 740, <Wd c={CHALK} s={28}>as a thing in its own right, anywhere?</Wd>, { d: 1.2 }],
      ]} />
    </AbsoluteFill>
  );
};

export const ThreeTimesScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const a = c("If the present depended on the past"), b = c("If it is not there in the past");
  const d = c("And without that dependence, there is no present"), e = c("So the three times hold only as designations made together");
  const q = ramp(t, e, 1.4);
  const slide = between(t, a + 0.6, b, 0.9);
  const gone = ramp(t, d, 0.8) * (1 - q);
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
  return (
    <AbsoluteFill>
      <Svg>
        {circ(ax, ay, ICE, "past")}
        {circ(fx, fy, TEAL, "future")}
        {circ(px, py, GOLD, slide > 0.8 ? "= past" : "present", 1 - 0.6 * gone, gone > 0.3)}
        <line x1={690} y1={360} x2={850} y2={360} stroke={WARM} strokeWidth={4} strokeDasharray="10 12" opacity={between(t, b + 0.4, d + 0.4) * (1 - q)} />
      </Svg>
      <Items items={[
        ["What makes the present the present", 960, 110, <Wd c={CHALK} s={44} serif>what makes the present the present?</Wd>],
        ["Only that it comes after the past and before the future", 960, 560, <Wd c={CHALK} s={30}>after the past · before the future</Wd>, { d: 0.5, until: "If the present depended on the past" }],
        ["If the present depended on the past", 960, 560, <Wd c={WARM} s={30}>in the past? then it is past</Wd>, { d: 1, until: "If it is not there in the past" }],
        ["If it is not there in the past", 960, 560, <Wd c={WARM} s={30}>not in the past? then how could it depend on it?</Wd>, { d: 0.4, until: "And without that dependence, there is no present" }],
        ["And without that dependence, there is no present", 960, 560, <Wd c={WARM} s={30}>no dependence, no present</Wd>, { d: 0.3, until: "So the three times hold only as designations made together" }],
        ["So the three times hold only as designations made together", 960, 650, <Wd c={GOLD} s={38} serif>designated together, each through the others</Wd>, { d: 1.2 }],
        ["So the three times hold only as designations made together", 960, 740, <Wd c={CHALK} s={28}>none stands alone</Wd>, { d: 2 }],
      ]} />
    </AbsoluteFill>
  );
};

export const OpeningScene: React.FC = () => {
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
        ["This is where relativity left an opening", 960, 120, <Wd c={GOLD} s={44} serif>where relativity left an opening</Wd>],
        ["Relativity showed that now, across distance", 560, 330, <Wd c={TEAL} s={26}>"now", far apart</Wd>, { d: 0.6 }],
        ["Relativity showed that now, across distance", 560, 520, <K c={ICE} s={26}>relativity: now depends on the frame</K>, { d: 1.2 }],
        ["shows that now depends on before and after even here", 1140, 350, <Wd c={ICE} s={26}>before</Wd>, { d: 0.8 }],
        ["shows that now depends on before and after even here", 1640, 350, <Wd c={TEAL} s={26}>after</Wd>, { d: 1.4 }],
        ["shows that now depends on before and after even here", 1390, 450, <Wd c={GOLD} s={26}>now, here</Wd>, { d: 0.4 }],
        ["shows that now depends on before and after even here", 1390, 520, <K c={GOLD} s={26}>Nāgārjuna: depends on before and after</K>, { d: 1.8 }],
        ["The dependence is in the very meaning of the words", 960, 680, <Wd c={CHALK} s={36} serif>the dependence is in the meaning of the words</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

export const CaughtScene: React.FC = () => {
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
          ["A moment that lasted unchanged would not be passing", 1400, 610, <Note c={CHALK} s={24} w={420}>unchanged, it would not be passing</Note>],
        ]} />
      </Phase>
      <Phase from="So time is not an item we catch">
        <Svg>
          {Array.from({ length: 9 }).map((_, i) => {
            const k = Math.floor(t * 2 + i) % 3;
            return <circle key={i} cx={640 + i * 80} cy={540} r={14 + k * 5} fill={[TEAL, GOLD, VIOLET][k]} opacity={ramp(t, ch + 0.6 + i * 0.1, 0.4)} />;
          })}
        </Svg>
        <Items items={[
          ["So time is not an item we catch", 960, 260, <SK c={DIM} s={32} at="Time is designated on change">time: an item to catch</SK>],
          ["Time is designated on change", 960, 420, <Wd c={GOLD} s={50} serif>time is designated on change</Wd>, { d: 0.4 }],
          ["That is what the brain sciences found from the other side", 960, 680, <K c={VIOLET} s={28}>the brain sciences, from the other side</K>, { pop: true }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

const Actor: React.FC<{ c: string; dash?: boolean }> = ({ c: col, dash }) => (
  <svg width={70} height={130} viewBox="0 0 70 130" style={{ overflow: "visible", filter: `drop-shadow(0 0 6px ${col})` }}>
    <g fill="none" stroke={col} strokeWidth={4} strokeDasharray={dash ? "8 8" : undefined} strokeLinecap="round">
      <circle cx={35} cy={22} r={16} /><path d="M 35 38 L 35 85 M 12 58 L 58 58 M 35 85 L 18 125 M 35 85 L 52 125" />
    </g>
  </svg>
);

export const ThingsScene: React.FC = () => {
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

export const StepScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const w0 = c("Walk across a room"), inst = c("Look for the instant"), fb = c("Look for a first beginning, and none is found");
  const x = 300 + 1320 * Math.min(1, Math.max(0, (t - w0) / (inst - w0)));
  const bw = 140 * (1 - ramp(t, c("It has no width of its own"), 1.6)) * ramp(t, c("Look for the stretch being crossed now"), 0.6);
  const lvl = (k: number) => ramp(t, inst + 0.6 + k * 1.1, 0.9);
  const kids = (x0: number, y0: number, span: number, y1: number, depth: number, k: number, key: string): React.ReactNode[] => {
    if (depth === 0) return [];
    return [-1, 0, 1].flatMap((s) => {
      const x1 = x0 + s * span;
      return [<line key={`${key}${s}`} x1={x0} y1={y0} x2={x1} y2={y1} stroke={CHALK} strokeWidth={depth} opacity={0.7 * lvl(k)} />,
        <circle key={`${key}c${s}`} cx={x1} cy={y1} r={4 + depth * 3} fill={[ICE, GOLD, WARM][s + 1]} opacity={lvl(k)} />,
        ...kids(x1, y1, span / 3.2, y1 + 120, depth - 1, k + 1, `${key}${s}`)];
    });
  };
  return (
    <AbsoluteFill>
      <Phase to="Look for the instant">
        <Svg>
          <line x1={300} y1={440} x2={x} y2={440} stroke={TEAL} strokeWidth={8} />
          <line x1={x} y1={440} x2={1620} y2={440} stroke={DIM} strokeWidth={4} strokeDasharray="12 12" />
          <rect x={x - bw / 2} y={410} width={bw} height={60} fill={`${GOLD}33`} stroke={GOLD} strokeWidth={3} />
          <circle cx={x} cy={410} r={16} fill={CHALK} />
        </Svg>
        <At x={x} y={340} o={ramp(t, c("Look for the stretch being crossed now"), 0.5)}><Wd c={GOLD} s={28}>being crossed now?</Wd></At>
        <Items items={[
          ["Walk across a room", 960, 130, <Wd c={CHALK} s={44} serif>walk across a room</Wd>],
          ["Look for the stretch being crossed now", 420, 510, <Wd c={TEAL} s={26}>crossed</Wd>, { d: 0.5 }],
          ["Look for the stretch being crossed now", 1500, 510, <Wd c={DIM} s={26}>to be crossed</Wd>, { d: 0.5 }],
          ["It has no width of its own", 960, 610, <K c={GOLD} s={32}>no width of its own</K>, { pop: true, d: 1 }],
          ["window of a few seconds works well", 960, 720, <Wd c={VIOLET} s={28}>the brain's few-second window works well</Wd>],
        ]} />
      </Phase>
      <Phase from="Look for the instant" to="Look for a first beginning, and none is found">
        <Svg>
          <circle cx={960} cy={230} r={22} fill={CHALK} opacity={lvl(0)} />
          {kids(960, 230, 340, 350, 3, 0, "k")}
        </Svg>
        <Items items={[
          ["Look for the instant", 960, 140, <Wd c={CHALK} s={40} serif>the instant?</Wd>],
          ["Look for the instant", 620, 400, <Wd c={ICE} s={24}>arising</Wd>, { d: 1 }],
          ["Look for the instant", 1010, 400, <Wd c={GOLD} s={24}>abiding</Wd>, { d: 1 }],
          ["Look for the instant", 1300, 400, <Wd c={WARM} s={24}>ceasing</Wd>, { d: 1 }],
          ["Look for the instant", 960, 720, <Wd c={WARM} s={30}>each needs its own · without end</Wd>, { d: 3 }],
        ]} />
      </Phase>
      <Phase from="Look for a first beginning, and none is found">
        <Svg>
          <defs><linearGradient id="aa72bFade" x1="0" x2="1"><stop offset="0" stopColor={CHALK} stopOpacity={0} /><stop offset="1" stopColor={CHALK} stopOpacity={1} /></linearGradient></defs>
          <rect x={1600 - 1400 * ramp(t, fb, 2)} y={418} width={1400 * ramp(t, fb, 2)} height={5} fill="url(#aa72bFade)" />
          {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={1560 - i * 100} y1={404} x2={1560 - i * 100} y2={438} stroke={CHALK} strokeWidth={3}
            opacity={(1 - i / 14) * ramp(t, fb + i * 0.15, 0.4)} />)}
        </Svg>
        <Items items={[
          ["Look for a first beginning, and none is found", 1620, 360, <Wd c={TEAL} s={28}>now</Wd>],
          ["Look for a first beginning, and none is found", 260, 360, <Wd c={DIM} s={44}>?</Wd>, { d: 1.6 }],
          ["Look for a first beginning, and none is found", 960, 580, <Wd c={GOLD} s={42} serif>no first beginning is found</Wd>, { d: 1 }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- the owner's hurdle
export const HonestScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["I want to be honest about how this went for me", 960, 260, <Wd c={GOLD} s={52} serif>how it went for me</Wd>],
      ["The verses are easy to understand, and hard to digest", 640, 480, <K c={TEAL} s={34}>easy to understand</K>, { pop: true }],
      ["The verses are easy to understand, and hard to digest", 1280, 480, <K c={WARM} s={34}>hard to digest</K>, { pop: true, d: 1.4 }],
    ]} />
  </AbsoluteFill>
);

export const GivenScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const small = 1 - 0.45 * ramp(t, c("But somewhere in me the conclusion stayed small"), 1.2);
  return (
    <AbsoluteFill>
      <Items items={[
        ["I followed every step", 960, 110, <Wd c={CHALK} s={36}>every step followed ✓</Wd>],
      ]} />
      <At x={960} y={180} s={small} o={ramp(t, c("I followed every step") + 1, 0.5)}><K c={GOLD} s={30}>the three times are named together</K></At>
      <Items items={[
        ["But that is only the names", 600, 320, <Wd c={ICE} s={40} serif>past</Wd>, { pop: true }],
        ["But that is only the names", 960, 300, <Wd c={GOLD} s={40} serif>present</Wd>, { pop: true, d: 0.3 }],
        ["But that is only the names", 1320, 320, <Wd c={TEAL} s={40} serif>future</Wd>, { pop: true, d: 0.6 }],
        ["But that is only the names", 1640, 310, <Wd c={DIM} s={28}>only names?</Wd>, { d: 1 }],
        ["It is conceptual", 280, 310, <Wd c={DIM} s={28}>conceptual</Wd>],
        ["the objectively given", 960, 510, <Slab label={'"the objectively given"'} />, { pop: true }],
        ["The clocks tick and the atoms decay", 400, 510, <Clock size={110} />, { pop: true }],
        ["The clocks tick and the atoms decay", 1520, 510, <Orb size={60} color={TEAL} core={1} />, { pop: true, d: 0.6 }],
        ["The clocks tick and the atoms decay", 960, 640, <Wd c={ICE} s={26}>clocks tick · atoms decay · names or no names</Wd>, { d: 1 }],
        ["something indisputable must be there, waiting to be named", 960, 740, <Wd c={WARM} s={32} serif>underneath the labels, something indisputable?</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

export const HurdleScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const dash = ramp(t, c("The given is an assumption"), 1);
  const gone = ramp(t, c("It was never found, only taken for granted") + 0.5, 3.5);
  const links = ramp(t, c("What appears, appears in dependence"), 1);
  return (
    <AbsoluteFill>
      {links > 0 ? <><Flow x1={720} y1={330} x2={900} y2={330} color={GOLD} p={links} /><Flow x1={1020} y1={330} x2={1200} y2={330} color={GOLD} p={links} /></> : null}
      <At x={960} y={540} o={1 - 0.3 * dash}><Slab label={'"the objectively given"'} gone={gone} o={1 - 0.4 * dash} /></At>
      <Items items={[
        ["This was the most difficult hurdle for me", 960, 110, <Wd c={WARM} s={44} serif>the hardest hurdle</Wd>],
        ["This was the most difficult hurdle for me", 660, 330, <Clock size={110} rate={2} />, { pop: true }],
        ["This was the most difficult hurdle for me", 960, 330, <Clock size={110} rate={2} />, { pop: true, d: 0.2 }],
        ["This was the most difficult hurdle for me", 1260, 330, <Clock size={110} rate={2} />, { pop: true, d: 0.4 }],
        ["to see that the answer is no", 1560, 200, <K c={GOLD} s={36}>no</K>, { pop: true }],
        ["The given is an assumption", 960, 700, <Wd c={WARM} s={34}>an assumption</Wd>, { until: "It was never found, only taken for granted" }],
        ["It was never found, only taken for granted", 960, 700, <Wd c={WARM} s={32}>never found · only taken for granted</Wd>, { until: "And it is never actually needed" }],
        ["And it is never actually needed", 960, 700, <Wd c={CHALK} s={34}>never needed</Wd>, { until: "The clocks do not need a given time behind them" }],
        ["The clocks do not need a given time behind them", 960, 700, <Wd c={ICE} s={32}>the clocks tick in step, no given time behind them</Wd>, { until: "What appears, appears in dependence" }],
        ["What appears, appears in dependence", 960, 700, <Wd c={GOLD} s={42} serif>what appears, appears in dependence</Wd>, { d: 0.3 }],
      ]} />
    </AbsoluteFill>
  );
};

export const HalfScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const l = ramp(t, c("That was a big breakthrough"), 1);
  const r = ramp(t, c("But it was not complete"), 1);
  return (
    <AbsoluteFill>
      <Svg>
        <path d="M 520 230 A 150 150 0 0 0 520 530 Z" fill={`${GOLD}44`} stroke={GOLD} strokeWidth={4} opacity={l} style={{ filter: `drop-shadow(0 0 10px ${GOLD})` }} />
        <path d="M 520 230 A 150 150 0 0 1 520 530" fill="none" stroke={DIM} strokeWidth={4} strokeDasharray="12 12" opacity={r} />
      </Svg>
      <Items items={[
        ["That was a big breakthrough", 520, 120, <Wd c={GOLD} s={40} serif>a big breakthrough</Wd>],
        ["That was a big breakthrough", 450, 380, <Wd c={CHALK} s={26}>no given</Wd>, { d: 0.6 }],
        ["But it was not complete", 600, 380, <Wd c={DIM} s={44}>?</Wd>],
        ["The other half is how formation and function go on", 520, 610, <Note c={TEAL} s={30} w={520}>the other half: how do formation and function go on?</Note>],
        ["so that what we call objective feels so undeniable", 1340, 170, <Wd c={CHALK} s={30}>why does "objective" feel so undeniable?</Wd>],
        ["The clocks do agree", 1140, 330, <Clock size={100} rate={1.5} />, { pop: true }],
        ["The clocks do agree", 1340, 330, <Clock size={100} rate={1.5} />, { pop: true, d: 0.2 }],
        ["The clocks do agree", 1540, 330, <Clock size={100} rate={1.5} />, { pop: true, d: 0.4 }],
        ["The clocks do agree", 1340, 430, <Wd c={ICE} s={26}>the clocks agree</Wd>, { d: 0.6 }],
        ["The satellites do need their correction", 1340, 560, <Satellite />, { pop: true }],
        ["The satellites do need their correction", 1340, 670, <Wd c={TEAL} s={26}>corrected every day, without fail</Wd>, { d: 0.6 }],
      ]} />
    </AbsoluteFill>
  );
};

export const RegularityScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const sun = ramp(t, c("The sun that rises on time") + 0.2, 2.5);
  const tr = ramp(t, c("The train that leaves at nine") + 1.5, 3);
  const links = ramp(t, c("are themselves formed, in dependence"), 1.2);
  const fall = ramp(t, c("the given behind the regularity, fell away"), 2);
  return (
    <AbsoluteFill>
      <Svg>
        <line x1={1320} y1={440} x2={1680} y2={440} stroke={GOLD} strokeWidth={3} opacity={ramp(t, c("The sun that rises on time"), 0.5)} />
      </Svg>
      {links > 0 ? <><Flow x1={560} y1={380} x2={760} y2={380} color={TEAL} p={links} dash /><Flow x1={1160} y1={380} x2={1340} y2={380} color={TEAL} p={links} dash /></> : null}
      <At x={960} y={600 + 160 * fall} o={ramp(t, c("What settled it was seeing what the feeling") + 1, 0.8) * (1 - fall)}>
        <Slab label="a given underneath?" w={1000} o={0.55} />
      </At>
      <Items items={[
        ["What settled it was seeing what the feeling", 960, 110, <Wd c={CHALK} s={40} serif>the feeling of "objectively real"</Wd>],
        ["it turned out to be reliability and regularity", 960, 190, <Wd c={GOLD} s={36}>looked at closely: reliability, regularity</Wd>],
        ["The clock that agrees with every other clock", 360, 370, <Clock size={90} rate={1.5} />, { pop: true }],
        ["The clock that agrees with every other clock", 460, 370, <Clock size={90} rate={1.5} />, { pop: true, d: 0.2 }],
        ["The clock that agrees with every other clock", 410, 470, <Wd c={ICE} s={24}>clocks that agree</Wd>, { d: 0.4 }],
      ]} />
      <At x={1500} y={440 - 110 * sun} o={sun}><div style={{ clipPath: `inset(0 0 ${Math.max(0, 70 - 110 * sun)}px 0)` }}><Sun size={110} rot={t * 10} /></div></At>
      <Items items={[
        ["The sun that rises on time", 1500, 490, <Wd c={GOLD} s={24}>the sun, on time</Wd>, { d: 1 }],
        ["The train that leaves at nine", 960, 290, <K c={GOLD} s={24}>09:00</K>, { pop: true }],
        ["The train that leaves at nine", 960, 380, <Train dx={tr * 60} />, { pop: true }],
        ["The train that leaves at nine", 960, 470, <Wd c={TEAL} s={24}>the train, at nine</Wd>, { d: 0.6 }],
        ["Not a given", 960, 690, <Wd c={WARM} s={34} serif>not a given</Wd>, { until: "are themselves formed, in dependence" }],
        ["are themselves formed, in dependence", 960, 690, <Wd c={TEAL} s={30}>formed between things, in dependence</Wd>, { d: 0.5, until: "Nothing was lost" }],
        ["Nothing was lost", 960, 690, <K c={GREEN} s={32}>nothing lost</K>, { pop: true }],
        ["the given behind the regularity, fell away", 960, 780, <Wd c={DIM} s={28}>only the extra layer fell away</Wd>, { d: 0.8 }],
      ]} />
    </AbsoluteFill>
  );
};

export const NegationScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const s = c("It is insight into the how"), e = c("and negation can rest");
  const ang = t < s ? t * 70 : t < e ? s * 70 + 70 * (t - s) - 35 * (t - s) ** 2 / (e - s) : s * 70 + 35 * (e - s);
  const loop = ramp(t, c("the disease of relentless negation"), 0.8) * (1 - 0.6 * ramp(t, e, 1));
  const real = ramp(t, c("the world is still treated as objectively real"), 0.6);
  const how = ramp(t, c("from regularities, workability and functionalities"), 1.2);
  const solid = real * (0.45 + 0.55 * Math.abs(Math.sin(t * 1.4))) * (1 - how);
  const cx = 760, cy = 420, R = 170;
  return (
    <AbsoluteFill>
      <Svg>
        <g opacity={loop}>
          <circle cx={cx} cy={cy} r={R} fill="none" stroke={WARM} strokeWidth={4} strokeDasharray="20 12" transform={`rotate(${ang} ${cx} ${cy})`} />
          <path d={`M ${cx + R} ${cy - 14} L ${cx + R + 14} ${cy + 8} L ${cx + R - 14} ${cy + 8} Z`} fill={WARM} transform={`rotate(${ang} ${cx} ${cy})`} />
        </g>
        <g opacity={how}>
          {[[1400, 340], [1560, 340], [1480, 480]].map(([x, y], i, a) => <g key={i}>
            <line x1={x} y1={y} x2={a[(i + 1) % 3][0]} y2={a[(i + 1) % 3][1]} stroke={TEAL} strokeWidth={3} strokeDasharray="8 8" />
            <circle cx={x} cy={y} r={20} fill={[ICE, GOLD, TEAL][i]} style={{ filter: `drop-shadow(0 0 8px ${TEAL})` }} /></g>)}
        </g>
      </Svg>
      {[0, 1, 2].map((i) => {
        const a = ((ang + i * 120) * Math.PI) / 180;
        return <At key={i} x={cx + R * Math.cos(a)} y={cy + R * Math.sin(a)} o={ramp(t, c("the mind reaches for not inherent") + i * 0.4, 0.5) * loop}>
          <K c={WARM} s={22}>not inherent</K></At>;
      })}
      <At x={1480} y={410} o={solid}><div style={{ width: 240, height: 180, borderRadius: 12, background: "linear-gradient(180deg, rgba(150,140,120,0.8), rgba(80,74,64,0.9))",
        border: `3px solid ${DIM}`, display: "flex", alignItems: "center", justifyContent: "center" }}><Wd s={28}>solid world</Wd></div></At>
      <Items items={[
        ["the disease of relentless negation", 960, 110, <Wd c={WARM} s={44} serif>relentless negation</Wd>],
        ["Negation becomes a habit", cx, cy, <Wd c={CHALK} s={32}>a habit</Wd>, { until: "and negation can rest" }],
        ["negating for the sake of negating", 260, 250, <Note c={DIM} s={26} w={300}>negating for the sake of negating</Note>],
        ["And the habit keeps going for one reason", 1480, 200, <Wd c={CHALK} s={28}>why does it keep going?</Wd>, { until: "from regularities, workability and functionalities" }],
        ["the world is still treated as objectively real", 1480, 620, <Wd c={DIM} s={24}>treated as "objectively real"</Wd>, { d: 0.4, until: "from regularities, workability and functionalities" }],
        ["What is missing is not more negation", 960, 690, <SK c={WARM} s={28} at="It is insight into the how">more negation</SK>, { until: "and negation can rest" }],
        ["It is insight into the how", 960, 690, <Wd c={GOLD} s={34}>insight into the how</Wd>, { d: 0.6, until: "and negation can rest" }],
        ["from regularities, workability and functionalities", 960, 780, <Wd c={TEAL} s={28}>regularities · workability · functionalities</Wd>],
        ["from regularities, workability and functionalities", 1480, 580, <Wd c={TEAL} s={24}>how it forms</Wd>, { d: 1 }],
        ["and negation can rest", cx, cy, <Wd c={GOLD} s={40} serif>negation can rest</Wd>, { d: 0.3 }],
      ]} />
    </AbsoluteFill>
  );
};
