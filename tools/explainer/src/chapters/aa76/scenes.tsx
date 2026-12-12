// AA76 (Time, Physics and the Dharma, Part 4): the scenes new to Part 4. The rest are AA72 v2 scenes.
// Stance: a seer, watcher, witness, ground, a time behind the events or a producer is drawn only to be struck out or
// dashed; clocks keep working. Cue phrases are word for word from the narration, without names, hyphens or digits.
import React from "react";
import { AbsoluteFill } from "remotion";
import { At, CHALK, DIM, Flow, GOLD, GREEN, ICE, ROSE, Svg, TEAL, VIOLET, WARM, pop, ramp, useCue, useT } from "../../lib";
import { Items, K, Phase, SK, Wd } from "../aa72/common";
import { Clock, Cross, Person } from "../aa72/v2b";

export const PHRASES_76: string[] = [
  // hook
  "Listen to the wind", "You hear it blowing", "Now look for the wind, apart from the blowing", "Nothing is found",
  "And yet the blowing is vivid",
  // intro
  "These are my own notes", "I do not represent any tradition", "of a series of five, one part a day",
  // recap
  "the given fell away", "the formation of the objective was seen", "and the two truths became one seeing",
  "Time is designated on change", "and no thing is found standing alone",
  // clocks: time designated on the events
  "Now go back to the clocks of", "time is a designation", "with all these events as its basis",
  "time and its basis are no longer two", "There is no time apart from the ageing", "and time is understood as empty",
  "Then the same look turns to the events themselves", "designated on their own parts and conditions",
  "with no final floor",
];
export const PHRASES_76_BOTH = [
  // both ways
  "And then it goes both ways", "and the objective becomes subjective", "The tick is no longer out there",
  "It is intimately known, its clarity its own", "And the knowing is no longer in here",
  "It is found as the tick, the waiting, the hour", "Each is found only as the other", "and neither is left as the base",
  // seamless, like a rainbow
  "This is not a claim that the world turns into mind", "or mind into matter", "It is the taste of seamless intimacy",
  "distinct, like the colours of a rainbow", "with no seam anywhere to be felt", "Sometimes it is not even noticed",
  "Only when we contemplate is it revealed", "When time runs slower, the thoughts run slower",
  "the heartbeat and the ageing", "and nothing stands apart to notice the difference",
];
export const PHRASES_76_END = [
  // try
  "Try this", "Say it slowly to yourself", "apart from the ticking, there is no time",
  "apart from the hearing, there is no hearer behind it", "and no heard standing across from it", "Notice what is left",
  "Not a blank, but the tick, vivid and complete", "with nothing behind it",
  // try, part two
  "does the clock produce the time", "or the time the ticking", "Look for the one that comes first",
  "Notice that each is named only with the other",
  // next
  "time met in real time", "One complete stroke",
];

// ---------------------------------------------------------------- drawings
/** Wind streaks blowing left to right. */
const Wind: React.FC<{ o?: number; x?: number; y?: number; w?: number; c?: string }> = ({ o = 1, x = 160, y = 250, w = 1000, c = ICE }) => {
  const { t } = useT();
  return (
    <Svg>
      {[0, 1, 2, 3, 4].map((k) => {
        const yy = y + k * 55;
        const off = (t * 260 + k * 170) % (w + 300) - 300;
        return <path key={k} d={`M ${x + off} ${yy} q 60 -22 120 0 t 120 0 q 30 10 50 -12`} fill="none" stroke={k % 2 ? TEAL : c}
          strokeWidth={4} strokeLinecap="round" opacity={o * 0.8} style={{ filter: `drop-shadow(0 0 6px ${c})` }} />;
      })}
    </Svg>
  );
};
/** Grass blades bending with the blowing. */
const Grass: React.FC<{ x: number; y: number; o?: number }> = ({ x, y, o = 1 }) => {
  const { t } = useT();
  return (
    <Svg>
      {Array.from({ length: 16 }).map((_, i) => {
        const bx = x + i * 34, bend = 30 + 16 * Math.sin(t * 2.4 + i * 0.5);
        return <path key={i} d={`M ${bx} ${y} q ${bend * 0.3} -50 ${bend} -${90 + (i % 3) * 15}`} fill="none" stroke={GREEN}
          strokeWidth={4} strokeLinecap="round" opacity={o} />;
      })}
    </Svg>
  );
};
/** A dashed empty frame: something looked for and not found. */
const Dashed: React.FC<{ w: number; h: number; c?: string; r?: number }> = ({ w, h, c = DIM, r = 22 }) =>
  <div style={{ width: w, height: h, borderRadius: r, border: `3px dashed ${c}` }} />;
/** A grey floor slab (drawn only to be struck out). */
const Floor: React.FC<{ w: number }> = ({ w }) => (
  <div style={{ width: w, height: 36, borderRadius: 8, border: `3px dashed ${DIM}`, background: "rgba(150,140,120,0.25)" }} />
);
/** A tick mark ring that flashes with each second. */
const TickRing: React.FC<{ c?: string; s?: number }> = ({ c = GOLD, s = 1 }) => {
  const { t } = useT();
  const f = t % 1;
  return (
    <svg width={220 * s} height={220 * s} viewBox="-110 -110 220 220" style={{ overflow: "visible" }}>
      <circle r={40 + f * 60} fill="none" stroke={c} strokeWidth={4} opacity={1 - f} style={{ filter: `drop-shadow(0 0 10px ${c})` }} />
      <circle r={30} fill={`${c}55`} stroke={c} strokeWidth={4} style={{ filter: `drop-shadow(0 0 14px ${c})` }} />
    </svg>
  );
};
/** A small rainbow; no seams between its bands. */
const RCOL = ["#FF5A5A", "#FF9F43", "#FFE066", "#8FD49A", "#5DADE2", "#9B7BFF"];
const Bow: React.FC<{ r?: number; band?: number; p?: number }> = ({ r = 300, band = 24, p = 1 }) => (
  <svg width={2 * r + 40} height={r + 30} viewBox={`${-r - 20} ${-r - 20} ${2 * r + 40} ${r + 30}`} style={{ overflow: "visible", opacity: 0.85 }}>
    <g style={{ filter: `blur(${band * 0.25}px)` }}>
      {RCOL.map((col, i) => {
        const rr = r - i * band, len = Math.PI * rr;
        return <path key={i} d={`M ${-rr} 0 A ${rr} ${rr} 0 0 1 ${rr} 0`} fill="none" stroke={col} strokeWidth={band + 2}
          strokeDasharray={len} strokeDashoffset={len * (1 - p)} />;
      })}
    </g>
  </svg>
);

// ---------------------------------------------------------------- hook: the wind
export const HookScene76: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const blow = ramp(t, c("You hear it blowing"), 0.8);
  const look = ramp(t, c("Now look for the wind, apart from the blowing"), 0.6);
  const x = ramp(t, c("Nothing is found") + 0.4, 0.8);
  return (
    <AbsoluteFill>
      <Items items={[
        ["Listen to the wind", 960, 120, <Wd c={CHALK} s={48} serif>Listen to the wind</Wd>],
        ["You hear it blowing", 560, 640, <Wd c={TEAL} s={30}>the blowing: heard</Wd>],
        ["Now look for the wind, apart from the blowing", 1440, 640, <Wd c={DIM} s={28}>the wind, apart from the blowing?</Wd>],
        ["Nothing is found", 1440, 710, <Wd c={WARM} s={28}>not found</Wd>],
        ["And yet the blowing is vivid", 960, 800, <K c={GREEN} s={32}>the blowing: vivid · nothing missing</K>, { pop: true }],
      ]} />
      <Wind o={ramp(t, c("Listen to the wind"), 0.8)} x={180} y={260} w={820} />
      <Grass x={300} y={560} o={blow} />
      <At x={1440} y={420} o={look}><Dashed w={360} h={240} /></At>
      <At x={1440} y={420} o={x}><Cross p={x} size={200} /></At>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- intro
export const IntroScene76: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["These are my own notes", 960, 330, <Wd c={GOLD} s={58} serif>Time, Physics and the Dharma</Wd>],
      ["These are my own notes", 960, 430, <Wd c={VIOLET} s={40} serif>Part 4 · Apart from These, There Is No That</Wd>, { d: 0.3 }],
      ["These are my own notes", 960, 560, <Wd c={DIM} s={26}>my own notes · practice and contemplation</Wd>, { d: 0.8 }],
      ["I do not represent any tradition", 960, 630, <Wd c={DIM} s={24}>not speaking for any tradition, school or teacher</Wd>],
      ["of a series of five, one part a day", 960, 740, <K c={GOLD} s={28}>Part 4 of 5 · one part a day</K>, { pop: true }],
    ]} />
  </AbsoluteFill>
);

// ---------------------------------------------------------------- recap of Part 3
const PAT: [number, number][] = [[1240, 300], [1400, 250], [1560, 300], [1320, 400], [1490, 400]];
const LINKS: [number, number][] = [[0, 1], [1, 2], [0, 3], [3, 4], [4, 2], [1, 3], [1, 4]];
export const RecapScene76: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const f = ramp(t, c("the formation of the objective was seen"), 1.2);
  const m = ramp(t, c("and the two truths became one seeing") + 0.6, 1.4);
  return (
    <AbsoluteFill>
      <Items items={[
        ["the given fell away", 960, 110, <Wd c={DIM} s={30}>Part 3, so far</Wd>],
        ["the given fell away", 480, 330, <SK c={DIM} s={32} at="the given fell away" d={0.8}>the given</SK>],
        ["the formation of the objective was seen", 1400, 470, <Wd c={TEAL} s={26}>the objective: seen forming</Wd>],
        ["and the two truths became one seeing", 960, 700, <Wd c={GOLD} s={28}>two truths · one seeing</Wd>, { d: 1.6 }],
        ["Time is designated on change", 560, 800, <K c={ICE} s={26}>time: designated on change</K>, { pop: true }],
        ["and no thing is found standing alone", 1360, 800, <K c={GREEN} s={26}>nothing found standing alone</K>, { pop: true }],
      ]} />
      <Svg>
        {LINKS.map(([a, b], i) => <line key={i} x1={PAT[a][0]} y1={PAT[a][1]} x2={PAT[b][0]} y2={PAT[b][1]} stroke={TEAL} strokeWidth={3}
          opacity={f * ramp(t, c("the formation of the objective was seen") + i * 0.2, 0.4)} />)}
        {PAT.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={12} fill={TEAL} opacity={f} />)}
        <circle cx={960 - 90 * (1 - m)} cy={590} r={60} fill="none" stroke={ICE} strokeWidth={4} opacity={ramp(t, c("and the two truths became one seeing"), 0.5)} />
        <circle cx={960 + 90 * (1 - m)} cy={590} r={60} fill="none" stroke={GOLD} strokeWidth={4} opacity={ramp(t, c("and the two truths became one seeing"), 0.5)} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- time designated on the events; the events on theirs
const EV: [string, string][] = [["ageing", ROSE], ["thoughts", VIOLET], ["motion", TEAL], ["ticking", ICE]];
const EX = [480, 800, 1120, 1440];
export const DesignationScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const des = ramp(t, c("time is a designation"), 1);
  const one = ramp(t, c("time and its basis are no longer two"), 1.2);
  const parts = ramp(t, c("designated on their own parts and conditions"), 1);
  const floorX = ramp(t, c("with no final floor") + 0.6, 0.6);
  const tyY = 200 + 160 * one;
  return (
    <AbsoluteFill>
      <Items items={[
        ["Now go back to the clocks of", 960, 90, <Wd c={CHALK} s={38} serif>Time, designated on the events</Wd>],
        ["There is no time apart from the ageing", 1720, 200, <SK c={DIM} s={24} at="There is no time apart from the ageing" d={1}>time apart</SK>],
        ["and time is understood as empty", 1720, 280, <K c={GOLD} s={24}>time: empty</K>, { pop: true }],
        ["Then the same look turns to the events themselves", 960, 540, <Wd c={CHALK} s={26}>and the events themselves?</Wd>],
        ["designated on their own parts and conditions", 960, 720, <Wd c={TEAL} s={26}>each named on its own parts and conditions</Wd>, { d: 0.8 }],
      ]} />
      {/* the basis: the events (ticking drawn as a working clock) */}
      {EV.map(([e, col], i) => (
        <At key={e} x={EX[i]} y={i === 3 ? 380 : 400} o={ramp(t, c("with all these events as its basis") + i * 0.3, 0.5)}>
          {i === 3 ? <Clock size={110} c={col} /> : <K c={col} s={28}>{e}</K>}
        </At>
      ))}
      {/* the designation: "time" named on the events, then no longer apart from them */}
      <At x={960} y={tyY} o={des * (1 - 0.35 * one)}><Wd c={GOLD} s={42} serif>time</Wd></At>
      {EX.map((x, i) => <Flow key={i} x1={960} y1={230} x2={x} y2={350} color={GOLD} p={des * (1 - one)} pulses={false} />)}
      <At x={960} y={400} o={one}><div style={{ width: 1180, height: 150, borderRadius: 24, border: `3px solid ${GOLD}66` }} /></At>
      {/* the events, in turn, named on parts and conditions */}
      <Svg>
        {EX.map((x, i) => [-50, 0, 50].map((dx, k) => (
          <g key={`${i}-${k}`} opacity={parts}>
            <line x1={x} y1={445} x2={x + dx} y2={610} stroke={TEAL} strokeWidth={2} opacity={0.6} />
            <circle cx={x + dx} cy={620} r={9} fill={TEAL} />
          </g>
        )))}
      </Svg>
      <At x={960} y={800} o={ramp(t, c("with no final floor"), 0.5) * (1 - 0.6 * floorX)}><Floor w={1100} /></At>
      <At x={960} y={800} o={floorX}><Wd c={WARM} s={28}>no final floor</Wd></At>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- it goes both ways
export const BothWaysScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const known = ramp(t, c("It is intimately known, its clarity its own"), 0.8);
  const kx = ramp(t, c("And the knowing is no longer in here") + 0.8, 0.8);
  const each = ramp(t, c("Each is found only as the other"), 1);
  const baseX = ramp(t, c("and neither is left as the base") + 0.8, 0.6);
  return (
    <AbsoluteFill>
      <Items items={[
        ["And then it goes both ways", 960, 100, <Wd c={CHALK} s={36} serif>subjective becomes objective</Wd>],
        ["and the objective becomes subjective", 960, 160, <Wd c={CHALK} s={36} serif>objective becomes subjective</Wd>],
        ["The tick is no longer out there", 1360, 300, <Clock size={150} c={ICE} />, { pop: true }],
        ["The tick is no longer out there", 1360, 450, <SK c={DIM} s={24} at="The tick is no longer out there" d={1}>out there, apart from a knower</SK>],
        ["It is intimately known, its clarity its own", 1360, 520, <Wd c={GOLD} s={26}>intimately known · its own clarity</Wd>],
        ["And the knowing is no longer in here", 560, 300, <Person c={VIOLET} size={160} dashed />],
        ["And the knowing is no longer in here", 560, 450, <Wd c={DIM} s={24}>a knower in here</Wd>],
        ["It is found as the tick, the waiting, the hour", 560, 520, <Wd c={VIOLET} s={26}>found as the tick, the waiting, the hour</Wd>],
        ["Each is found only as the other", 960, 640, <K c={TEAL} s={28}>each found only as the other</K>, { d: 0.6, pop: true }],
      ]} />
      <At x={1360} y={300} o={known * 0.8}><TickRing s={1.3} /></At>
      <At x={560} y={300} o={kx}><Cross p={kx} size={190} /></At>
      <Flow x1={760} y1={280} x2={1180} y2={280} color={TEAL} p={each} />
      <Flow x1={1180} y1={330} x2={760} y2={330} color={VIOLET} p={each} />
      <At x={960} y={760} o={ramp(t, c("and neither is left as the base"), 0.5) * (1 - 0.6 * baseX)}><Floor w={1000} /></At>
      <At x={960} y={760} o={baseX}><Wd c={WARM} s={28}>neither is the base</Wd></At>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- seamless, like a rainbow; everything slows together
const SLOW: [string, string][] = [["thoughts", VIOLET], ["the clock", ICE], ["the heartbeat", ROSE], ["ageing", GOLD]];
export const SeamlessScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const bow = ramp(t, c("distinct, like the colours of a rainbow"), 1.6);
  const s0 = c("When time runs slower, the thoughts run slower");
  const r = ramp(t, s0 + 1, 2.5);
  const ph = t < s0 + 1 ? t : s0 + 1 + (t - s0 - 1) * (1 - 0.6 * r);
  const wx = ramp(t, c("and nothing stands apart to notice the difference") + 1, 0.8);
  return (
    <AbsoluteFill>
      <Phase to="When time runs slower, the thoughts run slower">
        <Items items={[
          ["This is not a claim that the world turns into mind", 560, 120, <SK c={DIM} s={28} at="This is not a claim that the world turns into mind" d={1.2}>world into mind</SK>],
          ["or mind into matter", 1360, 120, <SK c={DIM} s={28} at="or mind into matter" d={0.6}>mind into matter</SK>],
          ["It is the taste of seamless intimacy", 960, 220, <Wd c={GOLD} s={40} serif>seamless intimacy</Wd>],
          ["with no seam anywhere to be felt", 960, 620, <Wd c={CHALK} s={28}>distinct colours · no seam</Wd>],
          ["Sometimes it is not even noticed", 960, 710, <Wd c={DIM} s={26}>often not even noticed</Wd>],
          ["Only when we contemplate is it revealed", 960, 780, <Wd c={TEAL} s={26}>contemplated: revealed</Wd>],
        ]} />
        <At x={960} y={480}><Bow p={bow} /></At>
      </Phase>
      <Phase from="When time runs slower, the thoughts run slower">
        <Items items={[
          ["When time runs slower, the thoughts run slower", 960, 120, <Wd c={CHALK} s={38} serif>When time runs slower</Wd>],
          ["the heartbeat and the ageing", 960, 620, <K c={GOLD} s={28}>all slower together</K>, { d: 1, pop: true }],
          ["and nothing stands apart to notice the difference", 960, 760, <Wd c={WARM} s={26}>no one apart, to notice</Wd>, { d: 1.2 }],
        ]} />
        {SLOW.map(([l, col], i) => {
          const x = 420 + i * 360, y = 380;
          const o = ramp(t, s0 + i * 0.4, 0.5);
          return (
            <React.Fragment key={l}>
              <At x={x} y={y} o={o}>
                {i === 0 ? (
                  <svg width={140} height={140} viewBox="-70 -70 140 140" style={{ overflow: "visible" }}>
                    {[0, 1, 2].map((k) => { const q = (ph * 0.5 + k / 3) % 1; return <circle key={k} cx={(k - 1) * 30} cy={50 - q * 110} r={10 + q * 10} fill="none" stroke={col} strokeWidth={3} opacity={1 - q} />; })}
                  </svg>
                ) : i === 1 ? <Clock size={140} c={col} ph={ph} /> : i === 2 ? (
                  <svg width={140} height={140} viewBox="-70 -70 140 140" style={{ overflow: "visible" }}>
                    <circle r={34 + 12 * Math.max(0, Math.sin(ph * 6))} fill={`${col}44`} stroke={col} strokeWidth={4} style={{ filter: `drop-shadow(0 0 10px ${col})` }} />
                  </svg>
                ) : (
                  <div style={{ width: 160, height: 22, borderRadius: 11, border: `2px solid ${col}` }}>
                    <div style={{ width: `${((ph * 0.06) % 1) * 100}%`, height: "100%", borderRadius: 11, background: col }} />
                  </div>
                )}
              </At>
              <At x={x} y={510} o={o}><Wd c={col} s={26}>{l}</Wd></At>
            </React.Fragment>
          );
        })}
        <At x={1760} y={700} o={ramp(t, c("and nothing stands apart to notice the difference"), 0.5)}><Person c={DIM} size={130} dashed /></At>
        <At x={1760} y={700} o={wx}><Cross p={wx} size={170} /></At>
      </Phase>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- try this
export const TryScene76: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const hx = ramp(t, c("apart from the hearing, there is no hearer behind it") + 1.4, 0.7);
  const dx = ramp(t, c("and no heard standing across from it") + 1, 0.7);
  const left = ramp(t, c("Notice what is left"), 0.6);
  return (
    <AbsoluteFill>
      <Items items={[
        ["Try this", 960, 110, <Wd c={GOLD} s={44} serif>Try this</Wd>],
        ["Try this", 960, 330, <Clock size={150} c={ICE} />, { d: 0.6, pop: true }],
        ["Say it slowly to yourself", 960, 190, <Wd c={DIM} s={24}>slowly, to yourself</Wd>],
        ["apart from the ticking, there is no time", 960, 480, <K c={ICE} s={28}>apart from the ticking: no time</K>, { pop: true }],
        ["apart from the hearing, there is no hearer behind it", 440, 330, <Person c={VIOLET} size={150} dashed />],
        ["apart from the hearing, there is no hearer behind it", 440, 450, <Wd c={DIM} s={24}>a hearer behind</Wd>],
        ["and no heard standing across from it", 1480, 330, <Dashed w={220} h={150} />],
        ["and no heard standing across from it", 1480, 450, <Wd c={DIM} s={24}>a heard, across from it</Wd>],
        ["Notice what is left", 960, 600, <Wd c={CHALK} s={28}>what is left?</Wd>],
        ["Not a blank, but the tick, vivid and complete", 960, 700, <K c={GOLD} s={30}>the tick · vivid and complete</K>, { pop: true }],
        ["with nothing behind it", 960, 790, <Wd c={TEAL} s={26}>nothing behind it</Wd>],
      ]} />
      <At x={440} y={330} o={hx}><Cross p={hx} size={180} /></At>
      <At x={1480} y={330} o={dx}><Cross p={dx} size={180} /></At>
      <At x={960} y={330} o={left * ramp(t, c("Not a blank, but the tick, vivid and complete"), 0.6)}><TickRing s={1.2} /></At>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- try: which comes first?
export const TryProduceScene: React.FC = () => {
  const { t, fps } = useT();
  const c = useCue();
  const a = ramp(t, c("does the clock produce the time"), 0.8);
  const b = ramp(t, c("or the time the ticking"), 0.8);
  const fx = ramp(t, c("Look for the one that comes first") + 1.2, 0.7);
  const n = c("Notice that each is named only with the other");
  const both = ramp(t, n, 1);
  return (
    <AbsoluteFill>
      <Items items={[
        ["does the clock produce the time", 960, 110, <Wd c={CHALK} s={40} serif>Which comes first?</Wd>],
        ["does the clock produce the time", 520, 340, <Clock size={170} c={ICE} />, { pop: true }],
        ["does the clock produce the time", 1400, 340, <Wd c={GOLD} s={52} serif>time</Wd>, { d: 0.4 }],
        ["does the clock produce the time", 960, 250, <Wd c={DIM} s={26}>clock makes time?</Wd>, { d: 0.6 }],
        ["or the time the ticking", 960, 450, <Wd c={DIM} s={26}>time makes the ticking?</Wd>, { d: 0.4 }],
        ["Look for the one that comes first", 960, 590, <SK c={DIM} s={28} at="Look for the one that comes first" d={1.2}>the one that comes first</SK>],
        ["Notice that each is named only with the other", 960, 720, <K c={GREEN} s={30}>each named only with the other</K>, { d: 0.6, pop: true }],
      ]} />
      <Flow x1={650} y1={300} x2={1300} y2={300} color={ICE} p={a * (1 - both)} pulses={false} dash />
      <Flow x1={1300} y1={390} x2={650} y2={390} color={GOLD} p={b * (1 - both)} pulses={false} dash />
      <At x={960} y={590} o={fx * 0.5}><Cross p={fx} size={120} /></At>
      <At x={960} y={345} o={both} s={pop(t, fps, n)}>
        <svg width={700} height={40} viewBox="0 0 700 40" style={{ overflow: "visible" }}>
          <line x1={0} y1={20} x2={700} y2={20} stroke={GREEN} strokeWidth={5} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 8px ${GREEN})` }} />
        </svg>
      </At>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- next
export const NextScene76: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["time met in real time", 960, 300, <Wd c={DIM} s={30}>Next · Part 5</Wd>],
        ["time met in real time", 960, 400, <Wd c={CHALK} s={34}>time, met in real time</Wd>, { d: 0.4 }],
        ["One complete stroke", 960, 520, <Wd c={GREEN} s={52} serif>One Complete Stroke</Wd>, { pop: true }],
      ]} />
      <At x={960} y={680} o={ramp(t, c("One complete stroke") + 0.8, 0.8)}><Wd c={DIM} s={24}>atr-passerby.com</Wd></At>
    </AbsoluteFill>
  );
};

