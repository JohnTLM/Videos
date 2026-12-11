// AA72 v2, part C (script paragraphs 35-49): the owner's hurdle of the given, how the sense of objective forms,
// relentless negation, the two truths, the decoding (Bāhiya and Nāgārjuna), nothing installed in place, the subjective
// becoming objective, the world side, the formula read both ways, empty conditions, view and taste joined.
// Stance: the given, a seer, a witness, an eternal now, a producer or a maker are drawn only to be struck or dissolved;
// the web of conditions is drawn as links between things, never as a floor; clocks keep working throughout.
import React from "react";
import { AbsoluteFill } from "remotion";
import { At, CHALK, DIM, Flow, GOLD, GREEN, ICE, Orb, ROSE, Ring, Svg, TEAL, VIOLET, WARM, pop, ramp, rand, useCue, useT } from "../../lib";
import { Box, Items, K, Note, Phase, SK, Wd } from "./common";

export const PHRASES_C: string[] = [
  // 35
  "I want to be honest about how this went for me",
  "The verses are easy to understand, and hard to digest",
  "I followed every step",
  "But somewhere in me the conclusion stayed small",
  "but that is only the names",
  "Underneath the labels, surely, something indisputable",
  "That is what I call the given",
  // 36
  "This was the most difficult hurdle for me",
  "to see that the given is an assumption",
  "It was never found, only taken for granted",
  "And it is never needed",
  "The clocks do not need a given time behind them",
  // 37
  "That was a big breakthrough",
  "But it was not complete",
  "how the sense of objective forms",
  "The clocks do agree",
  "The satellites do need their correction",
  // 38
  "Take it step by step",
  "One clock is regular because its conditions meet",
  "Change the conditions, and the rate changes with them",
  "Clocks in one place agree because they share the conditions",
  "Clocks far apart agree because they are compared",
  "a signal is sent, a convention is applied",
  "the difference is computed",
  "and the correction is made and checked again",
  "So what feels objectively real is patterns meeting",
  "other patterns reliably",
  "Reliability and regularity are themselves formed",
  "Nothing was lost",
  "the given behind the regularity, fell away",
  // 39
  "Without that second half, negation becomes a habit",
  "Each time the clock agrees, the solid world comes back",
  "the mind reaches again for not inherent",
  "It can go on for years",
  "That is the disease of relentless negation",
  "What is missing is not more negation",
  "but insight into the how",
  "there is nothing left to push against",
  "and negation can rest",
  // 40
  "Put the two halves together",
  "and that is the two truths",
  "this was the aha moment",
  "Conventional truth is not a lower",
  "It is the regularities themselves",
  "Ultimate truth is not a deeper given behind them",
  "none of this is found standing on its own",
  "One appearing, met two ways",
  "Your watch is right",
  "correction is right too",
  "Looked for, no single time is found",
  // 41
  "Now the path ends in just seeing",
  "just hearing a clock tick",
  "that sounds like a leap from logic into experience",
  "It is not a leap",
  // 42
  "The Buddha told",
  "in the seen, there will be just the seen",
  "without a seer, there is no seen",
  "The first seems to take the seer away",
  "The second seems to put it back",
  "There is no clash",
  "Look at the shape of",
  "it is the same: apart from these",
  "Apart from the going, there is no goer",
  "Apart from the blowing, there is no wind",
  "Apart from the ticking, the ageing and the changing",
  "there is no seer behind it",
  "no seen standing across from it",
  // 43
  "Each one removes something that seemed to stand behind",
  "and puts nothing in its place",
  "install a cosmic witness or an eternal now",
  "what is left is not a blank",
  "It is the appearing itself, vivid and complete",
  "just the seen. That is spontaneous presence",
  // 44
  "What matters most in this is one phase",
  "the subjective becomes objective",
  "and awareness and phenomena blend",
  "The awareness that seemed to stand here, looking on",
  "this colour, this sound, this tick",
  "It does not vanish",
  "The clarity is the appearing's own",
  "They were never split",
  // 45
  "But that is not the end",
  "the observer has disappeared, but the world has not",
  "Conditions, space, time and matter can stand solid",
  "turns to the world",
  "Apart from its conditions, no tick",
  "Apart from the events, no time",
  "And the events, too, are not found on their own",
  "Then nothing stands as a subject here",
  "The totality is the presence",
  // 46
  "Read it the other way",
  "Start from the taste, seen is just seen",
  "It cannot say there is only the seen",
  "It cannot say there is only seeing",
  "there is only one honest way to say it",
  "is spontaneous presence, expressed conventionally",
  // 47
  "And this is the Buddha's own formula",
  "When this is, that is",
  "Read forwards, it is the side of arising and working",
  "that appears, reliably",
  "Read from its second half, it is the side of searching",
  "it would stay when this goes",
  "already says, apart from these",
  // 48
  "And the conditions are empty too",
  "If gravity, motion and the atoms were solid",
  "the producer would be back, one level down",
  "A condition with a nature of its own could not arise",
  "Each condition is itself a that, with its own these",
  "for whom emptiness is possible, everything is possible",
  // 49
  "Without this decoding, the view and the taste drift apart",
  "It happened to me",
  "Anatta dawned around",
  "because its logic was always substantial",
  "The decoding gives the conceptual mind the one form of words",
  "Then thinking no longer pulls against the taste",
  "And one caution",
  "Spontaneous does not mean uncaused",
  "The clocks slow exactly as physics says",
  "What is gone is the maker behind it, not the order",
];

// ---------------------------------------------------------------- drawings
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

/** A clock; minute hand angle `ang` (degrees) if given, else turning at `rate` (1 = a turn every 12 s). */
const Clock: React.FC<{ size?: number; c?: string; rate?: number; off?: number; ang?: number; dashed?: boolean }> =
  ({ size = 120, c: col = ICE, rate = 1, off = 0, ang, dashed }) => {
    const { t } = useT();
    const m = ang ?? t * rate * 30 + off;
    const r = size / 2 - 6;
    return (
      <svg width={size} height={size} viewBox={`${-size / 2} ${-size / 2} ${size} ${size}`} style={{ overflow: "visible", filter: `drop-shadow(0 0 8px ${col}99)` }}>
        <circle r={r} fill={`${col}18`} stroke={col} strokeWidth={4} strokeDasharray={dashed ? "10 8" : undefined} />
        {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={0} y1={-r} x2={0} y2={-r * (i % 3 ? 0.9 : 0.8)} stroke={col} strokeWidth={3} transform={`rotate(${i * 30})`} />)}
        {!dashed && <>
          <line x1={0} y1={0} x2={0} y2={-r * 0.5} stroke={GOLD} strokeWidth={5} strokeLinecap="round" transform={`rotate(${m / 12})`} />
          <line x1={0} y1={0} x2={0} y2={-r * 0.78} stroke={CHALK} strokeWidth={3.5} strokeLinecap="round" transform={`rotate(${m})`} />
        </>}
        <circle r={5} fill={dashed ? col : CHALK} />
      </svg>
    );
  };

/** The solid slab some take to lie under the names; drawn only to be dissolved. */
const Slab: React.FC<{ o?: number; gone?: number; label: React.ReactNode; w?: number; dashed?: boolean }> = ({ o = 1, gone = 0, label, w = 720, dashed }) => (
  <div style={{ position: "relative", width: w, height: 110 }}>
    <div style={{ position: "absolute", inset: 0, borderRadius: 10, opacity: o * (1 - gone), filter: gone > 0.02 ? `blur(${gone * 14}px)` : undefined,
      background: "linear-gradient(180deg, rgba(150,140,120,0.75), rgba(80,74,64,0.85))", border: `3px ${dashed ? "dashed" : "solid"} ${DIM}`, boxShadow: `0 0 30px ${DIM}66` }} />
    {Array.from({ length: 36 }).map((_, i) => {
      const dx = (rand(i) - 0.5) * 500 * gone, dy = -(rand(i + 50) * 260) * gone;
      return <div key={i} style={{ position: "absolute", left: (i % 12) * (w / 12) + 20 + dx, top: Math.floor(i / 12) * 34 + 14 + dy, width: 14, height: 14,
        background: DIM, opacity: gone > 0 && gone < 1 ? (1 - gone) * 0.8 : 0, borderRadius: 3 }} />;
    })}
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", opacity: o * (1 - gone) }}>{label}</div>
  </div>
);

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

/** A seed, then its fruit. */
const SeedFruit: React.FC = () => (
  <svg width={260} height={110} viewBox="0 0 260 110" style={{ overflow: "visible", filter: `drop-shadow(0 0 6px ${ROSE})` }}>
    <ellipse cx={40} cy={60} rx={18} ry={26} fill="rgba(160,130,90,0.4)" stroke={WARM} strokeWidth={3} />
    <path d="M 80 60 L 160 60 M 148 50 L 160 60 L 148 70" stroke={DIM} strokeWidth={3} fill="none" />
    <circle cx={210} cy={62} r={34} fill="rgba(255,143,163,0.25)" stroke={ROSE} strokeWidth={3} />
    <path d="M 210 28 q 8 -14 22 -16" stroke={GREEN} strokeWidth={3} fill="none" />
  </svg>
);

/** A wristwatch: a small clock on a strap. */
const Watch: React.FC = () => (
  <div style={{ position: "relative", width: 150, height: 240 }}>
    <div style={{ position: "absolute", left: 45, top: 0, width: 60, height: 240, borderRadius: 14, border: `3px solid ${DIM}`, background: "rgba(164,158,144,0.12)" }} />
    <div style={{ position: "absolute", left: 0, top: 45 }}><Clock size={150} c={GOLD} rate={1.5} /></div>
  </div>
);

const Tick: React.FC<{ s?: number; c?: string }> = ({ s = 40, c: col = GREEN }) => (
  <svg width={s} height={s} viewBox="0 0 40 40" style={{ filter: `drop-shadow(0 0 6px ${col})` }}>
    <path d="M 6 21 L 16 31 L 34 9" fill="none" stroke={col} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Row: React.FC<{ gap?: number; children: React.ReactNode }> = ({ gap = 12, children }) =>
  <div style={{ display: "flex", alignItems: "center", gap }}>{children}</div>;

/** A circle in two halves, `gap` apart. */
const Split: React.FC<{ gap: number; c?: string }> = ({ gap, c: col = VIOLET }) => (
  <svg width={200} height={140} viewBox="-100 -70 200 140" style={{ overflow: "visible", filter: `drop-shadow(0 0 8px ${col})` }}>
    <path d="M 0 -55 A 55 55 0 0 0 0 55 Z" transform={`translate(${-gap} 0)`} fill={`${col}33`} stroke={col} strokeWidth={3} />
    <path d="M 0 -55 A 55 55 0 0 1 0 55 Z" transform={`translate(${gap} 0)`} fill={`${col}33`} stroke={col} strokeWidth={3} />
  </svg>
);

/** A sound wave. */
const Wave: React.FC<{ c?: string }> = ({ c: col = TEAL }) => {
  const { t } = useT();
  const d = Array.from({ length: 41 }).map((_, i) => {
    const x = i * 4, y = Math.sin(i * 0.55 - t * 5) * 30 * Math.sin((i / 40) * Math.PI);
    return `${i ? "L" : "M"} ${x} ${50 + y}`;
  }).join(" ");
  return <svg width={160} height={100} style={{ overflow: "visible", filter: `drop-shadow(0 0 8px ${col})` }}><path d={d} fill="none" stroke={col} strokeWidth={4} strokeLinecap="round" /></svg>;
};

/** A solid-looking block with a label (a condition taken as standing on its own). */
const Block: React.FC<{ label: string; solid?: number; c?: string }> = ({ label, solid = 1, c: col = ICE }) => (
  <div style={{ padding: "16px 26px", borderRadius: 10, border: `3px solid ${solid > 0.5 ? DIM : col}`,
    background: `linear-gradient(180deg, rgba(150,140,120,${0.7 * solid}), rgba(80,74,64,${0.8 * solid}))`,
    boxShadow: `0 0 24px ${solid > 0.5 ? DIM : col}66` }}>
    <Wd c={CHALK} s={30}>{label}</Wd>
  </div>
);

// ---------------------------------------------------------------- 35: the given
export const CHonest: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const small = 1 - 0.5 * ramp(t, c("But somewhere in me the conclusion stayed small"), 1.4);
  const under = ramp(t, c("Underneath the labels, surely, something indisputable"), 1.2);
  const given = ramp(t, c("That is what I call the given"), 0.8);
  const names = c("but that is only the names");
  return (
    <AbsoluteFill>
      <Items items={[
        ["I want to be honest about how this went for me", 960, 110, <Wd c={GOLD} s={50} serif>how it went for me</Wd>],
        ["The verses are easy to understand, and hard to digest", 700, 210, <K c={TEAL} s={32}>easy to understand</K>, { pop: true }],
        ["The verses are easy to understand, and hard to digest", 1220, 210, <K c={WARM} s={32}>hard to digest</K>, { pop: true, d: 1.4 }],
        ["I followed every step", 760, 310, <Row><Wd c={CHALK} s={30}>every step followed</Wd><Tick s={32} /></Row>],
      ]} />
      <At x={1220} y={310} s={small} o={ramp(t, c("But somewhere in me the conclusion stayed small"), 0.5)}><K c={GOLD} s={30}>the conclusion</K></At>
      <Items items={[
        ["but that is only the names", 640, 440, <K c={ICE} s={32}>clock</K>, { pop: true }],
        ["but that is only the names", 960, 440, <K c={ICE} s={32}>tick</K>, { pop: true, d: 0.3 }],
        ["but that is only the names", 1280, 440, <K c={ICE} s={32}>time</K>, { pop: true, d: 0.6 }],
        ["but that is only the names", 1600, 440, <Wd c={DIM} s={28}>only names?</Wd>, { d: 1 }],
      ]} />
      <At x={960} y={590} o={under * 0.8} blur={(1 - under) * 8}>
        <Slab dashed w={880} label={
          <div style={{ position: "relative", width: 700, height: 50 }}>
            <At x={350} y={25} o={1 - given}><Wd c={CHALK} s={30} serif>something indisputable, underneath?</Wd></At>
            <At x={350} y={25} o={given}><Wd c={CHALK} s={34} serif>"the given"</Wd></At>
          </div>
        } />
      </At>
      {t > names ? <Svg>{[640, 960, 1280].map((x) => <line key={x} x1={x} y1={475} x2={x} y2={535} stroke={DIM} strokeWidth={2} strokeDasharray="6 6" opacity={under} />)}</Svg> : null}
      <Items items={[
        ["That is what I call the given", 960, 740, <Note c={DIM} s={28} w={900}>a solid, ready-made world under our descriptions, there before anyone names it</Note>, { d: 1 }],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 36: the hurdle
export const CHurdle: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const dash = ramp(t, c("to see that the given is an assumption"), 1);
  const gone = ramp(t, c("It was never found, only taken for granted") + 0.5, 3.5);
  const inStep = ramp(t, c("The clocks do not need a given time behind them") + 0.6, 0.6);
  return (
    <AbsoluteFill>
      <At x={960} y={540} o={1 - 0.3 * dash}><Slab label={<Wd c={CHALK} s={32} serif>"the given"</Wd>} gone={gone} o={1 - 0.4 * dash} dashed={dash > 0.5} /></At>
      <Items items={[
        ["This was the most difficult hurdle for me", 960, 110, <Wd c={WARM} s={46} serif>the hardest hurdle</Wd>],
        ["This was the most difficult hurdle for me", 660, 320, <Clock size={110} rate={2} />, { pop: true, d: 0.4 }],
        ["This was the most difficult hurdle for me", 960, 320, <Clock size={110} rate={2} />, { pop: true, d: 0.6 }],
        ["This was the most difficult hurdle for me", 1260, 320, <Clock size={110} rate={2} />, { pop: true, d: 0.8 }],
        ["to see that the given is an assumption", 960, 710, <Wd c={WARM} s={36}>an assumption</Wd>, { until: "It was never found, only taken for granted" }],
        ["It was never found, only taken for granted", 960, 710, <Wd c={WARM} s={32}>never found · only taken for granted</Wd>, { until: "And it is never needed" }],
        ["And it is never needed", 960, 710, <Wd c={CHALK} s={36}>never needed</Wd>, { until: "The clocks do not need a given time behind them" }],
        ["The clocks do not need a given time behind them", 960, 710, <Wd c={ICE} s={32}>the clocks tick in step, no given time behind them</Wd>, { d: 0.3 }],
      ]} />
      {[660, 960, 1260].map((x, i) => <At key={x} x={x} y={410} o={inStep} s={inStep}><Tick s={34} /></At>)}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 37: the other half
export const CHalf: React.FC = () => {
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
        ["how the sense of objective forms", 520, 620, <Note c={TEAL} s={30} w={520}>the other half: how does the sense of objective form?</Note>],
        ["The clocks do agree", 1140, 250, <Clock size={100} rate={1.5} />, { pop: true }],
        ["The clocks do agree", 1340, 250, <Clock size={100} rate={1.5} />, { pop: true, d: 0.2 }],
        ["The clocks do agree", 1540, 250, <Clock size={100} rate={1.5} />, { pop: true, d: 0.4 }],
        ["The clocks do agree", 1340, 350, <Wd c={ICE} s={26}>the clocks agree</Wd>, { d: 0.6 }],
        ["The satellites do need their correction", 1340, 520, <Satellite />, { pop: true }],
        ["The satellites do need their correction", 1340, 640, <Wd c={TEAL} s={26}>corrected every day, without fail</Wd>, { d: 0.6 }],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 38: step by step
export const CSteps: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const T1 = c("Change the conditions, and the rate changes with them") + 0.6;
  const ang1 = t < T1 ? t * 30 : T1 * 30 + (t - T1) * 75;
  const changed = ramp(t, T1, 0.6);
  const sig = ramp(t, c("a signal is sent, a convention is applied"), 1.2);
  const fix = ramp(t, c("and the correction is made and checked again") + 0.5, 1.5);
  return (
    <AbsoluteFill>
      <Items items={[
        ["Take it step by step", 960, 100, <Wd c={GOLD} s={44} serif>step by step</Wd>],
        // one clock
        ["One clock is regular because its conditions meet", 360, 200, <Wd c={CHALK} s={30}>one clock</Wd>],
        ["One clock is regular because its conditions meet", 360, 340, <Clock size={140} c={changed > 0.5 ? WARM : ICE} ang={ang1} />, { pop: true }],
        ["One clock is regular because its conditions meet", 360, 500, <Note c={ICE} s={24} w={380}>the same kind of atom, the same surroundings, again and again</Note>, { d: 1.2 }],
        ["Change the conditions, and the rate changes with them", 360, 640, <K c={WARM} s={26}>conditions changed: rate changed</K>, { pop: true, d: 0.6 }],
        // clocks in one place
        ["Clocks in one place agree because they share the conditions", 960, 200, <Wd c={CHALK} s={30}>clocks in one place</Wd>],
        ["Clocks in one place agree because they share the conditions", 960, 340, (
          <div style={{ width: 380, height: 200, borderRadius: 24, border: `3px dashed ${TEAL}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 40 }}>
            <Clock size={110} rate={2} /><Clock size={110} rate={2} />
          </div>
        ), { pop: true }],
        ["Clocks in one place agree because they share the conditions", 960, 500, <Note c={TEAL} s={24} w={380}>shared conditions, shared rate</Note>, { d: 1 }],
        // clocks far apart
        ["Clocks far apart agree because they are compared", 1560, 200, <Wd c={CHALK} s={30}>clocks far apart</Wd>],
        ["Clocks far apart agree because they are compared", 1410, 340, <Clock size={100} rate={2} />, { pop: true }],
        ["Clocks far apart agree because they are compared", 1720, 340, <Clock size={100} c={fix > 0.5 ? ICE : WARM} rate={2} off={lerp(160, 0, fix)} />, { pop: true, d: 0.3 }],
        ["a signal is sent, a convention is applied", 1560, 460, <Wd c={TEAL} s={24}>a signal sent</Wd>],
        ["a signal is sent, a convention is applied", 1560, 510, <Wd c={TEAL} s={24}>a convention applied</Wd>, { d: 1.3 }],
        ["the difference is computed", 1560, 560, <Wd c={TEAL} s={24}>the difference computed</Wd>],
        ["and the correction is made and checked again", 1560, 610, <Wd c={TEAL} s={24}>corrected, checked again</Wd>],
        ["and the correction is made and checked again", 1720, 420, <Tick s={30} />, { pop: true, d: 2 }],
      ]} />
      {sig > 0 ? <Flow x1={1465} y1={340} x2={1665} y2={340} color={GOLD} p={sig} /> : null}
    </AbsoluteFill>
  );
};

const PAT: [number, number][] = [[520, 330], [800, 250], [1120, 250], [1400, 330], [960, 420]];
const PAT_LINKS: [number, number][] = [[0, 1], [1, 2], [2, 3], [0, 4], [4, 3], [1, 4], [2, 4]];
export const CFormed: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const meet = ramp(t, c("So what feels objectively real is patterns meeting") + 0.8, 1.2);
  const cross = ramp(t, c("other patterns reliably") + 1.2, 0.8);
  const slab = ramp(t, c("Reliability and regularity are themselves formed") + 0.6, 0.8);
  const fall = ramp(t, c("the given behind the regularity, fell away"), 2);
  return (
    <AbsoluteFill>
      {PAT_LINKS.map(([a, b], i) => (
        <Flow key={i} x1={PAT[a][0]} y1={PAT[a][1]} x2={PAT[b][0]} y2={PAT[b][1]} color={TEAL} p={meet} dash={cross < 0.5} pulses={cross > 0} />
      ))}
      {PAT.map(([x, y], i) => <At key={i} x={x} y={y} o={ramp(t, c("So what feels objectively real is patterns meeting") + i * 0.2, 0.5)}><Clock size={80} rate={1.6} c={i === 4 ? GOLD : ICE} /></At>)}
      <At x={960} y={790 + 120 * fall} o={slab * 0.55 * (1 - fall)}><Slab label={<Wd c={CHALK} s={28} serif>a given underneath?</Wd>} w={900} /></At>
      <Items items={[
        ["So what feels objectively real is patterns meeting", 960, 100, <Wd c={CHALK} s={40} serif>what feels "objectively real"</Wd>],
        ["So what feels objectively real is patterns meeting", 960, 530, <Wd c={TEAL} s={30}>patterns meeting other patterns, reliably</Wd>, { d: 1.2, until: "Reliability and regularity are themselves formed" }],
        ["other patterns reliably", 960, 580, <Wd c={ICE} s={26}>cross-checked again and again</Wd>, { d: 1.4, until: "Reliability and regularity are themselves formed" }],
        ["Reliability and regularity are themselves formed", 960, 560, <Wd c={GOLD} s={32}>reliability, regularity: formed, in dependence</Wd>, { until: "Nothing was lost" }],
        ["Nothing was lost", 960, 560, <K c={GREEN} s={34}>nothing lost</K>, { pop: true }],
        ["the given behind the regularity, fell away", 960, 650, <Wd c={DIM} s={28}>only the extra layer fell away</Wd>, { d: 0.8 }],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 39: relentless negation
export const CNegation: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const s = c("but insight into the how"), e = c("and negation can rest");
  const ang = t < s ? t * 70 : t < e ? s * 70 + 70 * (t - s) - 35 * (t - s) ** 2 / (e - s) : s * 70 + 35 * (e - s);
  const loop = ramp(t, c("Without that second half, negation becomes a habit"), 0.8) * (1 - 0.6 * ramp(t, e, 1));
  const back = ramp(t, c("Each time the clock agrees, the solid world comes back"), 0.6);
  const how = ramp(t, s + 0.6, 1.2);
  const solid = back * (0.45 + 0.55 * Math.abs(Math.sin(t * 1.4))) * (1 - how);
  const cx = 720, cy = 430, R = 170;
  return (
    <AbsoluteFill>
      <Svg>
        <g opacity={loop}>
          <circle cx={cx} cy={cy} r={R} fill="none" stroke={WARM} strokeWidth={4} strokeDasharray="20 12" transform={`rotate(${ang} ${cx} ${cy})`} />
          <path d={`M ${cx + R} ${cy - 14} L ${cx + R + 14} ${cy + 8} L ${cx + R - 14} ${cy + 8} Z`} fill={WARM} transform={`rotate(${ang} ${cx} ${cy})`} />
        </g>
        <g opacity={how}>
          {[[1400, 380], [1560, 380], [1480, 510]].map(([x, y], i, a) => <g key={i}>
            <line x1={x} y1={y} x2={a[(i + 1) % 3][0]} y2={a[(i + 1) % 3][1]} stroke={TEAL} strokeWidth={3} strokeDasharray="8 8" />
            <circle cx={x} cy={y} r={20} fill={[ICE, GOLD, TEAL][i]} style={{ filter: `drop-shadow(0 0 8px ${TEAL})` }} /></g>)}
        </g>
      </Svg>
      {[0, 1, 2].map((i) => {
        const a = ((ang + i * 120) * Math.PI) / 180;
        return <At key={i} x={cx + R * Math.cos(a)} y={cy + R * Math.sin(a)} o={ramp(t, c("the mind reaches again for not inherent") + i * 0.4, 0.5) * loop}>
          <K c={WARM} s={22}>not inherent</K></At>;
      })}
      <At x={1480} y={230} o={back}><Clock size={100} rate={1.4} /></At>
      <At x={1480} y={440} o={solid}><div style={{ width: 240, height: 160, borderRadius: 12, background: "linear-gradient(180deg, rgba(150,140,120,0.8), rgba(80,74,64,0.9))",
        border: `3px solid ${DIM}`, display: "flex", alignItems: "center", justifyContent: "center" }}><Wd s={28}>solid world</Wd></div></At>
      <Items items={[
        ["Without that second half, negation becomes a habit", 960, 100, <Wd c={WARM} s={42} serif>negation becomes a habit</Wd>, { until: "That is the disease of relentless negation" }],
        ["That is the disease of relentless negation", 960, 100, <Wd c={WARM} s={42} serif>the disease of relentless negation</Wd>],
        ["Without that second half, negation becomes a habit", cx, cy, <Wd c={CHALK} s={30}>a habit</Wd>, { d: 0.6, until: "and negation can rest" }],
        ["Each time the clock agrees, the solid world comes back", 1480, 600, <Wd c={DIM} s={24}>each time the clock agrees, it comes back</Wd>, { d: 0.6, until: "but insight into the how" }],
        ["It can go on for years", 260, 220, <Note c={DIM} s={28} w={240}>for years</Note>],
        ["What is missing is not more negation", 960, 700, <SK c={WARM} s={28} at="but insight into the how">more negation</SK>, { until: "and negation can rest" }],
        ["but insight into the how", 960, 700, <Wd c={GOLD} s={34}>insight into the how</Wd>, { d: 0.6 }],
        ["but insight into the how", 1480, 600, <Wd c={TEAL} s={24}>how it forms</Wd>, { d: 1.2 }],
        ["there is nothing left to push against", 960, 780, <Wd c={TEAL} s={28}>nothing left to push against</Wd>],
        ["and negation can rest", cx, cy, <Wd c={GOLD} s={40} serif>negation can rest</Wd>, { d: 0.3 }],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 40: the two truths
export const CHalves: React.FC = () => {
  const { t, fps } = useT();
  const c = useCue();
  const j = ramp(t, c("and that is the two truths") - 0.6, 1.4);
  const aha = c("this was the aha moment");
  return (
    <AbsoluteFill>
      <Items items={[["Put the two halves together", 960, 120, <Wd c={CHALK} s={40} serif>the two halves together</Wd>]]} />
      <At x={lerp(500, 740, j)} y={360} o={ramp(t, c("Put the two halves together"), 0.5)}>
        <Box c={ICE} w={440} title="no given" sub="never found, never needed" />
      </At>
      <At x={lerp(1420, 1180, j)} y={360} o={ramp(t, c("Put the two halves together") + 0.6, 0.5)}>
        <Box c={TEAL} w={440} title="objective: formed" sub="patterns meeting, cross-checked" />
      </At>
      <Ring x={960} y={360} p={ramp(t, aha, 2.2)} r0={60} r1={620} color={GOLD} width={4} />
      <At x={960} y={560} o={ramp(t, c("and that is the two truths"), 0.6)} s={pop(t, fps, c("and that is the two truths"))}>
        <Wd c={GOLD} s={56} serif>the two truths</Wd>
      </At>
      <Items items={[
        ["this was the aha moment", 960, 700, <K c={GOLD} s={34}>aha · everything clear</K>, { pop: true }],
      ]} />
    </AbsoluteFill>
  );
};

export const CTruths: React.FC = () => {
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
                <text x={280} y={38} textAnchor="middle" fill={DIM} fontSize={24} fontFamily="SourceSans">a lower, half-true layer</text>
                <rect x={10} y={60} width={540} height={80} rx={8} fill="rgba(164,158,144,0.25)" stroke={DIM} strokeWidth={3} />
                <text x={280} y={108} textAnchor="middle" fill={DIM} fontSize={26} fontFamily="SourceSans">laid over a given world</text>
              </svg>
              <Strike2 at={c("It is the regularities themselves") - 0.3} />
            </div>
          ), { until: "It is the regularities themselves", ud: 1.2 }],
          ["It is the regularities themselves", 960, 270, <Wd c={TEAL} s={36} serif>the regularities themselves</Wd>, { d: 1.6 }],
          ["It is the regularities themselves", 440, 480, <Row gap={16}><Clock size={110} rate={1.5} /><Clock size={110} rate={1.5} /></Row>, { d: 2.2, pop: true }],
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
          ["none of this is found standing on its own", 960, 380, <Wd c={GOLD} s={34}>looked for: none of this found standing on its own</Wd>, { d: 0.8 }],
          ...(["clocks agreeing", "the daily drift", "actions ripening"] as const).map((w, i): [string, number, number, React.ReactNode, { d: number; pop?: boolean }] =>
            ["none of this is found standing on its own", 520 + i * 440, 520, <K c={i === 2 ? ROSE : ICE} s={28}>{w}</K>, { d: 1.6 + i * 0.6, pop: true }]),
          ...[0, 1, 2].map((i): [string, number, number, React.ReactNode, { d: number }] =>
            ["none of this is found standing on its own", 520 + i * 440, 600, <Wd c={DIM} s={24}>not found on its own</Wd>, { d: 2.1 + i * 0.6 }]),
          ["none of this is found standing on its own", 960, 720, <Wd c={TEAL} s={28}>and all of it keeps working</Wd>, { d: 4 }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

/** Strike-through at a time in seconds (the common SK takes a cue). */
const Strike2: React.FC<{ at: number }> = ({ at }) => {
  const { t } = useT();
  const p = ramp(t, at, 0.5);
  return <div style={{ position: "absolute", left: -10, top: "52%", height: 5, width: `calc(${p * 100}% + ${p * 20}px)`,
    background: WARM, borderRadius: 3, boxShadow: `0 0 12px ${WARM}` }} />;
};

export const CWatch: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["One appearing, met two ways", 960, 110, <Wd c={GOLD} s={42} serif>one appearing, met two ways</Wd>],
      ["Your watch is right", 560, 340, <Watch />, { pop: true }],
      ["Your watch is right", 560, 520, <Row><Wd c={CHALK} s={28}>your watch: right</Wd><Tick s={34} /></Row>, { d: 0.5 }],
      ["correction is right too", 1360, 330, <Satellite />, { pop: true }],
      ["correction is right too", 1360, 520, <Row><Wd c={ICE} s={28}>the engineers' correction: right</Wd><Tick s={34} /></Row>, { d: 0.5 }],
      ["Looked for, no single time is found", 960, 660, <Clock size={120} c={DIM} dashed />, { pop: true }],
      ["Looked for, no single time is found", 960, 790, <Wd c={DIM} s={30}>looked for: no single time found</Wd>, { d: 0.5 }],
    ]} />
  </AbsoluteFill>
);

// ---------------------------------------------------------------- 41-42: not a leap; the decoding
export const CLeap: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const close = ramp(t, c("It is not a leap") + 0.3, 1.6);
  const arc = ramp(t, c("that sounds like a leap from logic into experience") + 1, 1.2);
  const lx = lerp(560, 810, close), rx = lerp(1360, 1110, close);
  return (
    <AbsoluteFill>
      <Items items={[
        ["Now the path ends in just seeing", 520, 190, <K c={GOLD} s={32}>just seeing</K>, { pop: true }],
        ["Now the path ends in just seeing", 900, 190, <K c={GOLD} s={32}>just walking</K>, { pop: true, d: 0.9 }],
        ["just hearing a clock tick", 1340, 190, <Row><K c={GOLD} s={32}>just hearing a clock tick</K><Clock size={60} rate={3} /></Row>, { pop: true }],
      ]} />
      <At x={lx} y={480} o={ramp(t, c("that sounds like a leap from logic into experience"), 0.5)}><Box c={VIOLET} w={300} title="logic" /></At>
      <At x={rx} y={480} o={ramp(t, c("that sounds like a leap from logic into experience") + 0.4, 0.5)}><Box c={TEAL} w={300} title="experience" /></At>
      <Svg>
        <path d={`M ${lx + 120} 430 Q 960 ${260 + 140 * close} ${rx - 120} 430`} fill="none" stroke={WARM} strokeWidth={4} strokeDasharray="14 10"
          opacity={arc * (1 - close)} />
      </Svg>
      <Items items={[
        ["that sounds like a leap from logic into experience", 960, 330, <Wd c={WARM} s={28}>a leap?</Wd>, { d: 1.4, until: "It is not a leap" }],
        ["It is not a leap", 960, 680, <Wd c={GOLD} s={44} serif>not a leap</Wd>, { d: 0.8 }],
      ]} />
    </AbsoluteFill>
  );
};

export const CBahiya: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const away = ramp(t, c("The first seems to take the seer away"), 1.6);
  const backIn = ramp(t, c("The second seems to put it back"), 1);
  const clash = ramp(t, c("There is no clash") + 0.5, 1.5);
  return (
    <AbsoluteFill>
      <Items items={[
        ["The Buddha told", 540, 250, <Box c={GOLD} w={620} title="The Buddha, to Bāhiya" />, { pop: true }],
        ["in the seen, there will be just the seen", 540, 340, <Wd c={CHALK} s={28}>in the seen, there will be just the seen</Wd>],
        ["without a seer, there is no seen", 1380, 250, <Box c={VIOLET} w={620} title="Nāgārjuna" sub="without a seer, no seen; without the seen, no seer" />, { pop: true }],
      ]} />
      <At x={540} y={460 - 120 * away} o={ramp(t, c("The first seems to take the seer away") - 0.3, 0.4) * (1 - away)}><Orb size={44} color={VIOLET} /></At>
      <At x={1380} y={lerp(340, 460, backIn)} o={backIn * (1 - clash)} blur={clash * 8}><Orb size={44} color={VIOLET} /></At>
      <Items items={[
        ["The first seems to take the seer away", 540, 560, <Wd c={DIM} s={28}>takes the seer away?</Wd>, { d: 0.6, until: "There is no clash" }],
        ["The second seems to put it back", 1380, 560, <Wd c={DIM} s={28}>puts it back?</Wd>, { d: 0.6, until: "There is no clash" }],
        ["There is no clash", 960, 560, <K c={GREEN} s={36}>no clash</K>, { pop: true }],
      ]} />
    </AbsoluteFill>
  );
};

const APART: [string, string, string, string][] = [
  ["Apart from the going, there is no goer", "apart from the going", "a goer", ICE],
  ["Apart from the blowing, there is no wind", "apart from the blowing", "a wind", TEAL],
  ["Apart from the ticking, the ageing and the changing", "apart from the ticking, the ageing, the changing", "a time", GOLD],
  ["there is no seer behind it", "apart from the seeing", "a seer behind it", VIOLET],
];
export const CApart: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["Look at the shape of", 960, 100, <Wd c={CHALK} s={40} serif>the shape of Nāgārjuna's conclusion</Wd>],
      ["it is the same: apart from these", 960, 200, <K c={GOLD} s={34}>apart from these, there is no that</K>, { pop: true }],
      ...APART.flatMap(([cue, left, right, col], i): [string, number, number, React.ReactNode, { d?: number; pop?: boolean }][] => [
        [cue, 760, 320 + i * 100, <div style={{ width: 760, textAlign: "right" }}><Wd c={col} s={30}>{left}</Wd></div>],
        [cue, 1400, 320 + i * 100, <SK c={DIM} s={28} at={cue} d={1.6}>{right}</SK>, { d: 0.6, pop: true }],
      ]),
      ["no seen standing across from it", 1400, 720, <SK c={DIM} s={28} at="no seen standing across from it" d={1.2}>a seen across from it</SK>, { pop: true }],
    ]} />
  </AbsoluteFill>
);

// ---------------------------------------------------------------- 43: nothing installed in place
const BLOOM = Array.from({ length: 22 }).map((_, i) => ({ a: rand(i) * Math.PI * 2, r: 20 + rand(i + 7) * 120, s: 14 + rand(i + 3) * 30, col: [GOLD, TEAL, ROSE, ICE, VIOLET][i % 5] }));
export const CNothing: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const removed = ramp(t, c("Each one removes something that seemed to stand behind") + 1.2, 1.6);
  const vivid = ramp(t, c("It is the appearing itself, vivid and complete"), 1.6);
  return (
    <AbsoluteFill>
      <At x={960} y={330} o={ramp(t, c("Each one removes something that seemed to stand behind"), 0.5) * (1 - removed) * 0.8} blur={removed * 10}>
        <div style={{ width: 460, height: 260, borderRadius: 14, background: "rgba(150,140,120,0.45)", border: `3px solid ${DIM}`,
          display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: 10, boxSizing: "border-box" }}><Wd c={CHALK} s={24}>something behind?</Wd></div>
      </At>
      {BLOOM.map((b, i) => (
        <div key={i} style={{ position: "absolute", left: 960 + Math.cos(b.a + t * 0.1) * b.r * (0.6 + 0.4 * vivid), top: 340 + Math.sin(b.a + t * 0.1) * b.r * 0.6 * (0.6 + 0.4 * vivid),
          width: b.s, height: b.s, borderRadius: "50%", background: b.col, transform: "translate(-50%,-50%)",
          opacity: (0.25 + 0.6 * vivid) * ramp(t, c("Each one removes something that seemed to stand behind"), 0.6), boxShadow: `0 0 ${10 + 20 * vivid}px ${b.col}` }} />
      ))}
      <Items items={[
        ["Each one removes something that seemed to stand behind", 960, 100, <Wd c={CHALK} s={38} serif>removed: what seemed to stand behind</Wd>],
        ["and puts nothing in its place", 960, 520, <Wd c={DIM} s={28}>nothing put in its place</Wd>, { until: "It is the appearing itself, vivid and complete" }],
        ["install a cosmic witness or an eternal now", 600, 600, <SK c={VIOLET} s={28} at="install a cosmic witness or an eternal now" d={1.6}>a cosmic witness</SK>, { pop: true }],
        ["install a cosmic witness or an eternal now", 1320, 600, <SK c={GOLD} s={28} at="install a cosmic witness or an eternal now" d={2.2}>an eternal now</SK>, { pop: true, d: 0.6 }],
        ["what is left is not a blank", 960, 680, <SK c={DIM} s={28} at="what is left is not a blank" d={1}>a blank</SK>, { pop: true }],
        ["It is the appearing itself, vivid and complete", 960, 520, <Wd c={GOLD} s={32}>the appearing itself, vivid and complete</Wd>],
        ["just the seen. That is spontaneous presence", 960, 780, <Wd c={GOLD} s={36} serif>in the seen, just the seen: spontaneous presence</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 44: the subjective becomes objective
export const CBlend: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const dot = ramp(t, c("The awareness that seemed to stand here, looking on"), 0.6);
  const go = ramp(t, c("this colour, this sound, this tick"), 2.2);
  const clear = ramp(t, c("It does not vanish"), 1.2);
  const items: [number, React.ReactNode][] = [
    [1060, <div style={{ width: 110, height: 110, borderRadius: 18, background: `linear-gradient(135deg, ${ROSE}, ${GOLD})`, boxShadow: `0 0 ${20 + 30 * clear}px ${ROSE}` }} />],
    [1320, <Wave />],
    [1580, <Clock size={120} rate={2} c={ICE} />],
  ];
  return (
    <AbsoluteFill>
      {dot > 0 ? <Flow x1={480} y1={400} x2={980} y2={400} color={VIOLET} p={dot * (1 - go)} dash /> : null}
      <At x={lerp(420, 1320, go)} y={400} o={dot * (1 - go)} blur={go * 10} s={1 + go}><Orb size={60} color={VIOLET} /></At>
      {items.map(([x, node], i) => (
        <React.Fragment key={i}>
          <At x={x} y={400} o={ramp(t, c("The awareness that seemed to stand here, looking on") + i * 0.3, 0.5)} style={{ filter: `brightness(${1 + 0.4 * clear})` }}>{node}</At>
          <Ring x={x} y={400} p={((t - c("this colour, this sound, this tick") - i * 0.6) % 3) / 1.6} r0={50} r1={120} color={GOLD} width={2} />
        </React.Fragment>
      ))}
      <Items items={[
        ["What matters most in this is one phase", 960, 100, <Wd c={CHALK} s={30}>what matters most: one phase</Wd>],
        ["the subjective becomes objective", 960, 170, <Wd c={GOLD} s={42} serif>the subjective becomes objective</Wd>],
        ["and awareness and phenomena blend", 960, 240, <Wd c={VIOLET} s={30}>awareness and phenomena blend</Wd>],
        ["The awareness that seemed to stand here, looking on", 420, 500, <Note c={DIM} s={24} w={300}>seemed to stand here, looking on</Note>, { d: 0.5, until: "this colour, this sound, this tick" }],
        ["this colour, this sound, this tick", 1060, 520, <Wd c={ROSE} s={26}>this colour</Wd>, { d: 0.3 }],
        ["this colour, this sound, this tick", 1320, 520, <Wd c={TEAL} s={26}>this sound</Wd>, { d: 0.8 }],
        ["this colour, this sound, this tick", 1580, 520, <Wd c={ICE} s={26}>this tick</Wd>, { d: 1.3 }],
        ["It does not vanish", 960, 620, <Wd c={CHALK} s={30}>it does not vanish</Wd>, { until: "The clarity is the appearing's own" }],
        ["The clarity is the appearing's own", 960, 620, <Wd c={GOLD} s={32}>the clarity is the appearing's own</Wd>],
        ["They were never split", 900, 750, <Split gap={lerp(30, 0, ramp(t, c("They were never split") + 0.4, 1))} />, { pop: true }],
        ["They were never split", 1120, 750, <Wd c={VIOLET} s={28}>never split</Wd>, { d: 0.8 }],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 45: the world side
const WEB = Array.from({ length: 18 }).map((_, i) => ({ x: 520 + rand(i + 40) * 880, y: 250 + rand(i + 60) * 300 }));
const WEB_LINKS = WEB.flatMap((p, i) => WEB.map((q, k) => [i, k] as [number, number]).filter(([, k]) => k > i && Math.hypot(WEB[k].x - p.x, WEB[k].y - p.y) < 260));
const WORLD: [string, number][] = [["conditions", 640], ["space", 880], ["time", 1100], ["matter", 1320]];
export const CWorld: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const turn = ramp(t, c("turns to the world"), 1);
  const melt = ramp(t, c("And the events, too, are not found on their own"), 2);
  const tot = ramp(t, c("The totality is the presence"), 1.5);
  return (
    <AbsoluteFill>
      <Items items={[
        ["But that is not the end", 960, 100, <Wd c={CHALK} s={38} serif>not the end</Wd>],
        ["the observer has disappeared, but the world has not", 260, 300, <SK c={VIOLET} s={26} at="the observer has disappeared, but the world has not" d={1}>the observer</SK>, { pop: true, until: "And the events, too, are not found on their own" }],
      ]} />
      <Phase to="And the events, too, are not found on their own">
        {WORLD.map(([w, x], i) => (
          <At key={w} x={x} y={300} o={ramp(t, c("Conditions, space, time and matter can stand solid") + i * 0.4, 0.5)}><Block label={w} solid={1 - 0.6 * turn} /></At>
        ))}
        <Items items={[
          ["Conditions, space, time and matter can stand solid", 980, 410, <Wd c={DIM} s={26}>standing solid, on their own side?</Wd>, { d: 1.6, until: "turns to the world" }],
          ["turns to the world", 980, 410, <Wd c={GOLD} s={28}>the same "apart from", turned to the world</Wd>],
          ["Apart from its conditions, no tick", 700, 560, <Clock size={100} rate={2} />, { pop: true }],
          ["Apart from its conditions, no tick", 700, 660, <Wd c={ICE} s={26}>apart from its conditions, no tick</Wd>, { d: 0.4 }],
          ["Apart from the events, no time", 1260, 560, <Row gap={18}>{[ICE, TEAL, GOLD].map((col) => <Orb key={col} size={36} color={col} />)}</Row>, { pop: true }],
          ["Apart from the events, no time", 1260, 660, <Wd c={GOLD} s={26}>apart from the events, no time</Wd>, { d: 0.4 }],
        ]} />
      </Phase>
      <Phase from="And the events, too, are not found on their own">
        <Svg>
          {WEB_LINKS.map(([a, b], i) => <line key={i} x1={WEB[a].x} y1={WEB[a].y} x2={WEB[b].x} y2={WEB[b].y} stroke={TEAL}
            strokeWidth={2} strokeDasharray="6 8" strokeDashoffset={-t * 20} opacity={melt * (0.5 + 0.4 * tot)} />)}
          {WEB.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={9 + 4 * tot} fill={[GOLD, TEAL, ICE, ROSE][i % 4]} opacity={melt}
            style={{ filter: `drop-shadow(0 0 ${6 + 12 * tot}px ${GOLD})` }} />)}
        </Svg>
        <Items items={[
          ["And the events, too, are not found on their own", 960, 190, <Wd c={ICE} s={28}>the events, too: not found on their own</Wd>, { d: 0.6 }],
          ["Then nothing stands as a subject here", 560, 650, <SK c={VIOLET} s={28} at="Then nothing stands as a subject here" d={1.4}>a subject here</SK>, { pop: true }],
          ["Then nothing stands as a subject here", 1360, 650, <SK c={ICE} s={28} at="Then nothing stands as a subject here" d={2.4}>an object there</SK>, { pop: true, d: 1 }],
          ["The totality is the presence", 960, 770, <Wd c={GOLD} s={42} serif>the totality is the presence</Wd>],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 46: read the other way
export const COther: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const arrow = ramp(t, c("Start from the taste, seen is just seen") + 1, 1);
  return (
    <AbsoluteFill>
      {arrow > 0 ? <Flow x1={560} y1={400} x2={780} y2={400} color={GOLD} p={arrow} /> : null}
      <Items items={[
        ["Read it the other way", 960, 100, <Wd c={CHALK} s={40} serif>read it the other way</Wd>],
        ["Start from the taste, seen is just seen", 380, 400, <Orb size={150} color={GOLD} />, { pop: true }],
        ["Start from the taste, seen is just seen", 380, 540, <Wd c={GOLD} s={28}>the taste: seen is just seen</Wd>, { d: 0.5 }],
        ["Start from the taste, seen is just seen", 1200, 200, <Wd c={VIOLET} s={28}>the conceptual mind tries to say it</Wd>, { d: 1.6 }],
        ["It cannot say there is only the seen", 1060, 310, <SK c={DIM} s={28} at="It cannot say there is only the seen" d={1.4}>only the seen</SK>, { pop: true }],
        ["It cannot say there is only the seen", 1460, 310, <Wd c={DIM} s={24}>leaves an object out there</Wd>, { d: 1.8 }],
        ["It cannot say there is only seeing", 1060, 420, <SK c={DIM} s={28} at="It cannot say there is only seeing" d={1.4}>only seeing</SK>, { pop: true }],
        ["It cannot say there is only seeing", 1460, 420, <Wd c={DIM} s={24}>makes a thing of the verb</Wd>, { d: 1.8 }],
        ["there is only one honest way to say it", 1200, 550, <Row><K c={TEAL} s={30}>apart from the seeing, no seer and no seen</K><Tick s={34} /></Row>, { pop: true, d: 0.8 }],
        ["is spontaneous presence, expressed conventionally", 960, 740, <Wd c={GOLD} s={36} serif>dependent arising: spontaneous presence, said conventionally</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 47: the formula, both ways
export const CFormula: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const fwd = ramp(t, c("Read forwards, it is the side of arising and working"), 0.6);
  const beat = (t * 0.8) % 1;
  const back = ramp(t, c("Read from its second half, it is the side of searching"), 0.6);
  const goes = ramp(t, c("it would stay when this goes") + 0.4, 1.6);
  const these = (x: number, y: number, o: number, col: string) => [-60, 0, 60].map((dx, i) => (
    <At key={i} x={x + dx} y={y + (i === 1 ? -30 : 0)} o={o}><Orb size={30} color={col} /></At>
  ));
  return (
    <AbsoluteFill>
      <Items items={[
        ["And this is the Buddha's own formula", 960, 100, <Wd c={CHALK} s={36} serif>the Buddha's own formula</Wd>],
        ["When this is, that is", 960, 190, <Wd c={GOLD} s={40} serif>When this is, that is.</Wd>],
        ["When this is, that is", 960, 260, <Wd c={TEAL} s={40} serif>When this is not, that is not.</Wd>, { d: 1.4 }],
      ]} />
      {/* forwards: arising and working */}
      {these(500, 440, fwd, ICE)}
      {fwd > 0 ? <Flow x1={580} y1={430} x2={720} y2={430} color={GOLD} p={fwd} /> : null}
      <At x={780} y={430} o={ramp(t, c("that appears, reliably"), 0.4)} s={1 + 0.15 * Math.sin(beat * Math.PI)}><Orb size={60} color={GOLD} core={1} /></At>
      {/* backwards: searching */}
      {these(1260, 440, back * (1 - goes), ICE)}
      {back > 0 ? <Flow x1={1340} y1={430} x2={1480} y2={430} color={TEAL} p={back * (1 - goes)} dash /> : null}
      <At x={1540} y={430} o={back * (1 - goes)} blur={goes * 8}><Orb size={60} color={GOLD} /></At>
      <Items items={[
        ["Read forwards, it is the side of arising and working", 640, 560, <Wd c={GOLD} s={28}>read forwards: arising and working</Wd>],
        ["that appears, reliably", 640, 610, <Wd c={ICE} s={24}>conditions there: that appears, reliably</Wd>],
        ["Read from its second half, it is the side of searching", 1400, 560, <Wd c={TEAL} s={28}>read from the second half: searching</Wd>],
        ["it would stay when this goes", 1400, 620, <SK c={DIM} s={24} at="it would stay when this goes" d={2}>that, staying on its own?</SK>, { pop: true }],
        ["already says, apart from these", 960, 750, <K c={GOLD} s={34}>apart from these, there is no that</K>, { pop: true }],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 48: the conditions are empty too
const CONDS: [string, number][] = [["gravity", 600], ["motion", 960], ["atoms", 1320]];
export const CEmpty: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const solid = ramp(t, c("If gravity, motion and the atoms were solid"), 0.8) * (1 - ramp(t, c("Each condition is itself a that, with its own these"), 1));
  const own = ramp(t, c("Each condition is itself a that, with its own these") + 0.4, 1.2);
  return (
    <AbsoluteFill>
      <Svg>
        {CONDS.map(([, x]) => [-80, 0, 80].map((dx, k) => (
          <g key={`${x}${k}`} opacity={own}>
            <line x1={x + dx} y1={k === 1 ? 160 : 180} x2={x} y2={270} stroke={TEAL} strokeWidth={2} strokeDasharray="6 6" />
            <circle cx={x + dx} cy={k === 1 ? 160 : 180} r={12} fill={[ICE, GOLD, ROSE][k]} style={{ filter: `drop-shadow(0 0 6px ${TEAL})` }} />
          </g>
        )))}
      </Svg>
      {CONDS.map(([w, x], i) => (
        <At key={w} x={x} y={310} o={ramp(t, c("And the conditions are empty too") + i * 0.3, 0.5)}><Block label={w} solid={solid} c={TEAL} /></At>
      ))}
      <Items items={[
        ["And the conditions are empty too", 960, 90, <Wd c={CHALK} s={38} serif>the conditions are empty too</Wd>],
        ["the producer would be back, one level down", 960, 470, <SK c={WARM} s={30} at="A condition with a nature of its own could not arise" d={1.6}>a producer, one level down</SK>, { pop: true }],
        ["A condition with a nature of its own could not arise", 960, 560, <Wd c={DIM} s={26}>a nature of its own: no arising, meeting or changing</Wd>, { until: "Each condition is itself a that, with its own these" }],
        ["Each condition is itself a that, with its own these", 960, 560, <Wd c={TEAL} s={28}>each condition: a that, with its own these</Wd>, { d: 0.6 }],
        ["for whom emptiness is possible, everything is possible", 960, 720, <Wd c={GOLD} s={38} serif>for whom emptiness is possible, everything is possible</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 49: view and taste joined; one caution
export const CDrift: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const apart = ramp(t, c("Without this decoding, the view and the taste drift apart"), 2.5) * (1 - ramp(t, c("Then thinking no longer pulls against the taste"), 1.6));
  const T1 = c("The clocks slow exactly as physics says") + 0.6;
  const ang = t < T1 ? t * 60 : T1 * 60 + (t - T1) * 30;
  return (
    <AbsoluteFill>
      <Phase to="And one caution">
        <At x={960 - 120 - 260 * apart} y={360}><Orb size={200} color={VIOLET} /></At>
        <At x={960 + 120 + 260 * apart} y={360}><Orb size={200} color={GOLD} /></At>
        <Items items={[
          ["Without this decoding, the view and the taste drift apart", 960, 100, <Wd c={CHALK} s={38} serif>the view and the taste drift apart</Wd>],
          ["Without this decoding, the view and the taste drift apart", 960 - 120 - 260, 520, <Wd c={VIOLET} s={30}>the view</Wd>, { d: 0.3 }],
          ["Without this decoding, the view and the taste drift apart", 960 + 120 + 260, 520, <Wd c={GOLD} s={30}>the taste</Wd>, { d: 0.3 }],
          ["It happened to me", 960, 190, <Wd c={DIM} s={28}>it happened to me</Wd>, { until: "Anatta dawned around" }],
          ["Anatta dawned around", 960, 190, <Wd c={DIM} s={26}>anatta dawned; for years, the taste free of substance, the view not</Wd>],
          ["because its logic was always substantial", 960 - 120 - 260, 580, <Wd c={DIM} s={24}>its logic: substantial</Wd>, { until: "Then thinking no longer pulls against the taste" }],
          ["The decoding gives the conceptual mind the one form of words", 960, 680, <K c={TEAL} s={28}>apart from the seeing, no seer and no seen</K>, { pop: true }],
          ["Then thinking no longer pulls against the taste", 960, 780, <Wd c={GOLD} s={32}>thinking no longer pulls against the taste</Wd>, { d: 0.8 }],
        ]} />
      </Phase>
      <Phase from="And one caution">
        <Items items={[
          ["And one caution", 960, 100, <Wd c={WARM} s={34}>one caution</Wd>],
          ["Spontaneous does not mean uncaused", 960, 190, <Wd c={GOLD} s={42} serif>spontaneous does not mean uncaused</Wd>],
          ["The clocks slow exactly as physics says", 760, 400, <Clock size={150} rate={2} ang={ang} />, { pop: true }],
          ["The clocks slow exactly as physics says", 1160, 400, <Note c={ICE} s={28} w={360}>slower, exactly as physics says</Note>, { d: 1 }],
          ["What is gone is the maker behind it, not the order", 620, 640, <SK c={DIM} s={30} at="What is gone is the maker behind it, not the order" d={1}>a maker behind it</SK>, { pop: true }],
          ["What is gone is the maker behind it, not the order", 1300, 640, <Row><K c={GREEN} s={30}>the order: kept</K><Tick s={34} /></Row>, { pop: true, d: 1.8 }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- order
export const ORDER_C: [string, "open" | "newton" | "einstein" | "mind" | "enquiry" | "hurdle" | "truths" | "huayan" | "night", React.ReactNode][] = [
  ["I want to be honest about how this went for me", "hurdle", <CHonest />],
  ["This was the most difficult hurdle for me", "hurdle", <CHurdle />],
  ["That was a big breakthrough", "hurdle", <CHalf />],
  ["Take it step by step", "einstein", <CSteps />],
  ["So what feels objectively real is patterns meeting", "einstein", <CFormed />],
  ["Without that second half, negation becomes a habit", "hurdle", <CNegation />],
  ["Put the two halves together", "truths", <CHalves />],
  ["Conventional truth is not a lower", "truths", <CTruths />],
  ["One appearing, met two ways", "truths", <CWatch />],
  ["Now the path ends in just seeing", "enquiry", <CLeap />],
  ["The Buddha told", "enquiry", <CBahiya />],
  ["Look at the shape of", "enquiry", <CApart />],
  ["Each one removes something that seemed to stand behind", "enquiry", <CNothing />],
  ["What matters most in this is one phase", "mind", <CBlend />],
  ["But that is not the end", "huayan", <CWorld />],
  ["Read it the other way", "enquiry", <COther />],
  ["And this is the Buddha's own formula", "enquiry", <CFormula />],
  ["And the conditions are empty too", "huayan", <CEmpty />],
  ["Without this decoding, the view and the taste drift apart", "truths", <CDrift />],
];
