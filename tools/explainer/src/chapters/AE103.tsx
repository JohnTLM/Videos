// Anatta to Emptiness, Bonus: Is Energy or Possibility the Substrate? Part 1. Episode 103 (replaces 101).
// AE101 with one added scene (AmpScene: amplitudes and superposition), 12 Dec 2026.
// (EBooks Bonus Articles/isnt-energy-the-substrate, 2 Dec 2026, with "Beyond negation".)
// Arc: energy pictured as a flowing stuff -> conserved, the heir of substance? -> Feynman's blocks -> a balance sheet
// -> three facts (frame, symmetry, expanding universe) -> the match: not a passenger -> science moving to relations
// -> the Middle Way's question -> not nothing -> wave and Hilbert space defined -> the lack made into a store ->
// a potential is not backstage -> the passing car -> the eight extremes return with the store -> causality ->
// two cautions -> relentless negation -> the ground as convention, the two truths -> three checks -> formation ->
// solidity explained -> end. (2 Dec 2026: causality reworded to the canon, Heisenberg wording, the gap line.)
// Stance: nothing is drawn as a ground; a store or substance is drawn only to be struck.
// Cue phrases avoid respelled names (Nagarjuna, svabhava, Dzogchen, Tsongkhapa, Samkhya, Noether, Kochen, Specker)
// and hyphenated, quoted or numeric words.
import React from "react";
import { AbsoluteFill } from "remotion";
import {
  At, Background, Bokeh, Chip, CHALK, DIM, DrawPath, GOLD, GREEN, Glow, ICE, Mood, Reveal,
  Scene, Strike, TEAL, VIOLET, WARM, pop, ramp, useCue, useT,
} from "../lib";

// Copied verbatim from the script, in narration order. No respelled words inside.
export const PHRASES = [
  // picture
  "Close your eyes and picture energy", "It runs through wires", "It sits in batteries",
  "It pours out of the sun and fills the whole universe", "Some say it even makes up matter itself",
  "That picture tells us something", "About the mind", "It shows how deeply we think in terms of substance",
  "we look at once for a finer stuff to put in their place",
  // conserved
  "If you know some physics, the feeling is even stronger", "Energy is conserved", "from chemical into heat",
  "from heat into motion", "from mass into light", "The total stays the same", "The modern heir of substance",
  // blocks
  "Physics itself does not treat it so", "Richard Feynman told a story about this", "A child has",
  "Some are hidden in a closed box", "Some lie under the bathwater",
  "Still, by weighing the box and measuring the height of the water", "She never sees a substance called",
  "She computes a number that stays the same",
  // Feynman's words
  "Then Feynman says it plainly", "we have no knowledge of what energy is",
  "We have no picture of it as little blobs of anything", "Always the same number", "It is an abstract thing",
  "So energy is more like a balance sheet than a stuff", "Not a dough out of which electrons and apples are baked",
  // three facts
  "Three more facts point the same way", "the amount of energy depends on where you measure from",
  "A moving ball has energy relative to the ground", "Relative to a runner keeping pace beside it, it has none",
  "energy is conserved because the laws of physics do not change over time", "Conservation comes from a symmetry",
  "in an expanding universe, light is stretched and loses energy", "no total is conserved at all",
  "A true substance could not simply fail to add up",
  // match
  "Light a match", "Chemical energy becomes heat and light", "The sentence is correct",
  "Nothing is found leaving the match head and travelling into the flame", "It is not a passenger",
  // relations
  "Energy is not alone", "In relativity, length, duration", "all depend on the frame from which they are measured",
  "In quantum physics, a theorem by", "measurement results cannot all be fixed in advance",
  "A property is not sitting in the object, waiting to be read off", "And experiments on Bell's theorem",
  "each particle carries its own fixed answers with it",
  "No characteristic is found to belong to a bearer from its own side",
  "What can be said is said in relation, by convention, within a frame",
  // middle way
  "This is very close to the Middle Way", "asked the same question two thousand years ago",
  "Can a characteristic be found in its bearer, apart from it, or both", "He found that it cannot",
  // not nothing
  "Then is there nothing at all", "rules that out just as firmly", "To say", "is to grasp at permanence",
  "is the view of annihilation", "The wise take their stand on neither", "Emptiness means the absence of",
  "It does not mean the absence of appearance, or of function", "The cup still holds tea", "turned upside down",
  "The same mistake, with its sign reversed",
  // wave and Hilbert space
  "Here science and the Middle Way part", "The first is the probability wave",
  "It tells you how likely each possible result of a measurement is", "Between measurements it changes smoothly",
  "At a measurement, one result appears", "The second is Hilbert space",
  "each possible state of a system is a direction, like an arrow",
  "Hilbert space is a map of all the ways a system could turn out",
  "Both are valid, testable and astonishingly precise", "The same theory runs the chips in your phone",
  // amplitudes (added in ep103)
  "Two finer points will matter later", "The wave is really a wave of amplitudes", "Amplitudes can cancel each other out",
  "That is why interference appears", "Max Born found the rule that turns them into the chances of each result",
  "And a superposition is not all possibilities at once", "It is one definite state",
  "is simply", "Whether it looks undecided depends on the question you ask",
  "Even the indefiniteness is defined together with the asking",
  // store
  "Physics looked for the essence and found it lacking", "Then it modelled that lack, as a set of possibilities",
  "something deeper must hold all the ways they might appear",
  "A cloud of possibilities, waiting behind the detector's click", "Heisenberg gave it a name", "Potentia",
  "This is the old substrate in its most refined form", "A substance made of possibilities",
  // backstage
  "The Middle Way sees the same openness", "But it does not lift the lack out into a ground",
  "A potential is not a thing waiting backstage", "Salt is", "only in relation to water",
  "A seed is a seed only in relation to the sprout", "said that for whom emptiness fits, everything fits",
  "Their openness is not drawn from a reservoir", "Nothing blocks the display, and there is no store behind it",
  // car
  "Try this", "A car passes, and you hear it", "was the sound already there somewhere, waiting", "In the car",
  "In the air", "In your ear", "In a space of possible sounds", "Nothing is found waiting",
  "When engine, air, ear and attention come together, the sound is simply there",
  "is added afterwards, when we ask what was there before",
  // eight extremes
  "This matters more than it seems", "every one of", "eight extremes comes back", "Arising and ceasing come back",
  "Coming and going come back", "like an actor stepping from backstage onto the stage",
  "Permanence and annihilation come back", "Identity and difference come back",
  "Without the store, these questions lose their grip", "The thing they ask about was never found",
  // causality
  "The deepest point is about cause and effect",
  "taught that every effect already exists inside its cause, hidden, and only comes out", "does exactly the same job",
  "very first verse refuses this", "Nothing arises from itself", "Nor from another", "Nor from both",
  "Nor without a cause", "The opposite move", "makes the observer the maker",
  "What is left is the Buddha's plain formula", "When this is, that is", "This arising, that arises",
  "Causality is not a power handed from a", "It is a reliable pattern of dependence",
  "And that is exactly why it works",
  // cautions
  "Two cautions belong here", "Physicists do not all agree", "Some hold that the wavefunction is real",
  "Others read it as wholly relational", "I report it as open", "And the answer is not",
  "The equations run the phone in your hand", "The Middle Way does not deny energy, the wave or causality",
  // relentless negation
  "Which brings me to the last step", "To keep saying no to every ground, again and again",
  "I call it the disease of relentless negation",
  "The mistake is to assume that nothing remains to be understood once nothing remains to be negated",
  "Negation is a tool, not the goal", "It removes one thing", "it starts removing the working world too",
  // two truths
  "So what does the Middle Way add", "First, the ground becomes a convention",
  "It is a working convention, a scaffold", "The ether gave way to fields", "Fields gave way to quantum fields",
  "Today's models will give way too", "Either the model shows what is really there",
  "Or it is just a model, with a real world hidden behind it", "gave this a home", "The two truths",
  "The conventional is not a poor copy of a reality behind it", "Nothing is behind it", "And it is not arbitrary",
  // checks
  "gave three checks for a sound convention", "It is known to ordinary experience",
  "It is not overturned by another sound experience",
  "And it is not overturned by analysis of how things ultimately are",
  "Energy and the wave pass the first two with the highest marks",
  "They fail the third only when we make them into things that stand on their own",
  "Kept as conventions, they pass all three",
  // formation
  "Second, we look again at what arising, causes and conditions really are", "Arising is not a thing switching on",
  "It is conditions coming together",
  "The click of a detector is named together with the setup, the apparatus and the record",
  "It truly arises, as a convention", "A seed is a cause only in relation to the sprout",
  "A cause is a cause in the meeting", "And causality works, and what works is found empty",
  "A cause with a fixed nature of its own could never become anything else", "Nor is it a power that makes causality work",
  "The working and the emptiness are one fact, seen from two sides",
  // solidity
  "Third, the solidity is explained, not fought", "A chair feels solid because it is reliable", "because it is shared",
  "and because habit reads that reliability back into a chair standing by itself",
  "Once we see how the reliability forms", "The same is true of energy, and of the wave", "Nothing has to be fought",
  "Nothing is left to negate", "Not because everything was negated", "Because nothing was ever set up apart",
  "There was never a gap for a foundation to fill",
  // end
  "Science has found that no essence can be pinned down", "do not make that finding into a new essence",
  "And do not stop at the finding either", "Energy, possibility and causality are not lost", "They are vivid",
  "They work", "And they are empty", "Not three facts, but one",
];

const M = {
  night: { a: "rgba(14,14,46,0.75)", b: "rgba(40,30,90,0.5)", c: "rgba(12,22,48,0.5)" },
  indigo: { a: "rgba(40,36,120,0.55)", b: "rgba(170,125,50,0.36)", c: "rgba(30,60,120,0.32)" },
  gold: { a: "rgba(190,140,55,0.48)", b: "rgba(70,50,150,0.44)", c: "rgba(40,90,130,0.3)" },
  deep: { a: "rgba(28,30,100,0.58)", b: "rgba(100,60,150,0.42)", c: "rgba(30,80,110,0.3)" },
  ember: { a: "rgba(120,60,50,0.42)", b: "rgba(55,40,120,0.5)", c: "rgba(160,110,45,0.3)" },
  jade: { a: "rgba(40,105,95,0.44)", b: "rgba(160,120,50,0.36)", c: "rgba(45,50,125,0.36)" },
};

// ---------------------------------------------------------------- helpers (as in AE100)
type Opt = { d?: number; until?: string; ud?: number; pop?: boolean; o?: number };
type It = [string, number, number, React.ReactNode, Opt?];
/** Drawings and words on the board: [cue, x, y, node, options]. Each appears at its cue (+d) and leaves at `until`. */
const Items: React.FC<{ items: It[] }> = ({ items }) => {
  const { t, fps } = useT();
  const c = useCue();
  return (
    <>
      {items.map(([cue, x, y, node, opt = {} as Opt], i) => {
        const a = c(cue) + (opt.d ?? 0);
        const out = opt.until ? 1 - ramp(t, c(opt.until) + (opt.ud ?? 0), 0.4) : 1;
        return (
          <At key={i} x={x} y={y} o={ramp(t, a, 0.5) * out * (opt.o ?? 1)} s={opt.pop ? pop(t, fps, a) : undefined}>
            {node}
          </At>
        );
      })}
    </>
  );
};
const Wd: React.FC<{ c?: string; s?: number; serif?: boolean; children: React.ReactNode }> = ({ c = CHALK, s = 34, serif, children }) =>
  <Glow color={c} size={s} serif={serif}>{children}</Glow>;
const K: React.FC<{ c?: string; s?: number; children: React.ReactNode }> = ({ c = GOLD, s = 30, children }) =>
  <Chip color={c} size={s}>{children}</Chip>;
/** A chip struck through at `strikeAt`: only for what is never found or does not hold. */
const SK: React.FC<{ c?: string; s?: number; strikeAt: number; children: React.ReactNode }> = ({ c = DIM, s = 30, strikeAt, children }) => (
  <div style={{ position: "relative" }}><Chip color={c} size={s}>{children}</Chip><Strike at={strikeAt} /></div>
);
const Box: React.FC<{ c: string; w?: number; title: string; sub?: string; dashed?: boolean; ts?: number }> =
  ({ c, w = 460, title, sub, dashed, ts = 36 }) => (
    <div style={{ width: w, padding: "20px 18px", borderRadius: 18, border: `3px ${dashed ? "dashed" : "solid"} ${c}`, background: "rgba(10,12,30,0.72)",
      boxShadow: `0 0 30px ${c}44`, textAlign: "center" }}>
      <Wd c={c} s={ts} serif>{title}</Wd>
      {sub ? <div style={{ marginTop: 10 }}><Wd c={CHALK} s={24}>{sub}</Wd></div> : null}
    </div>
  );
const Arrow: React.FC<{ w?: number; c?: string; p?: number; rot?: number }> = ({ w = 300, c = CHALK, p = 1, rot = 0 }) => (
  <svg width={w} height={40} viewBox={`0 0 ${w} 40`} style={{ overflow: "visible", transform: `rotate(${rot}deg)` }}>
    <DrawPath d={`M10 20 L${w - 10} 20`} p={p} color={c} width={4} len={w} />
    <path d={`M${w - 26} 8 L${w - 8} 20 L${w - 26} 32`} fill="none" stroke={c} strokeWidth={4} opacity={p} />
  </svg>
);

// ---------------------------------------------------------------- drawings
/** Glowing streams of "energy" flowing across the screen, as the mind pictures it. */
const Streams: React.FC<{ p: number; t: number; c?: string }> = ({ p, t, c = TEAL }) => (
  <svg width={1600} height={520} viewBox="0 0 1600 520" style={{ overflow: "visible" }}>
    {[0, 1, 2, 3, 4].map((i) => {
      const y = 80 + i * 90;
      const ph = t * 1.6 + i;
      const d = `M0 ${y} C300 ${y - 60 + 30 * Math.sin(ph)} 500 ${y + 60} 800 ${y + 20 * Math.cos(ph)} S1300 ${y - 50} 1600 ${y}`;
      return <path key={i} d={d} fill="none" stroke={i % 2 ? GOLD : c} strokeWidth={4} opacity={p * (0.35 + 0.12 * i)}
        style={{ filter: `drop-shadow(0 0 10px ${i % 2 ? GOLD : c})` }} />;
    })}
    {Array.from({ length: 18 }).map((_, i) => {
      const x = ((t * 140 + i * 97) % 1600);
      const y = 80 + (i % 5) * 90 + 18 * Math.sin(t * 2 + i);
      return <circle key={i} cx={x} cy={y} r={5} fill={CHALK} opacity={p * 0.8} />;
    })}
  </svg>
);
/** Feynman's blocks: `n` of 28 shown loose; `boxed` go into a box, `wet` under water. */
const Blocks: React.FC<{ p: number; boxed: number; wet: number }> = ({ p, boxed, wet }) => (
  <svg width={1200} height={420} viewBox="0 0 1200 420" style={{ overflow: "visible" }}>
    {Array.from({ length: 28 }).map((_, i) => {
      const col = i % 7, row = Math.floor(i / 7);
      let x = 420 + col * 52, y = 60 + row * 52;
      if (i >= 20) { x = x + (80 + (i - 20) * 18 - x) * boxed; y = y + (300 - y) * boxed; }
      else if (i >= 14) { x = x + (980 + (i - 14) * 22 - x) * wet; y = y + (320 - y) * wet; }
      return <rect key={i} x={x} y={y} width={40} height={40} rx={6} fill="none" stroke={i % 3 ? GOLD : WARM} strokeWidth={4} opacity={p} />;
    })}
    {/* the closed box */}
    <g opacity={ramp(boxed, 0.2, 0.5)}>
      <rect x={40} y={250} width={240} height={130} rx={10} fill="rgba(20,20,40,0.92)" stroke={CHALK} strokeWidth={5} />
      <DrawPath d="M30 250 L290 250" p={1} color={CHALK} width={7} len={260} />
    </g>
    {/* the bath */}
    <g opacity={ramp(wet, 0.2, 0.5)}>
      <path d="M930 260 L930 380 Q930 400 950 400 L1170 400 Q1190 400 1190 380 L1190 260" fill="none" stroke={ICE} strokeWidth={5} />
      <rect x={934} y={300} width={252} height={96} fill={ICE} opacity={0.35} />
      <DrawPath d="M934 300 C990 290 1040 310 1090 300 S1160 292 1186 300" p={1} color={ICE} width={3} len={300} />
    </g>
  </svg>
);
/** A balance sheet: lines that add to 28. */
const Ledger: React.FC<{ p: number }> = ({ p }) => {
  const rows = [["seen on the floor", "8"], ["from the weight of the box", "8"], ["from the height of the water", "6"], ["…", "6"]];
  return (
    <div style={{ width: 640, padding: "22px 30px", borderRadius: 16, border: `3px solid ${GOLD}`, background: "rgba(10,12,30,0.78)", opacity: p }}>
      {rows.map(([a, b], i) => (
        <div key={i} style={{ display: "flex", justifyContent: "space-between", opacity: ramp(p, 0.15 * i, 0.3) }}>
          <Wd c={CHALK} s={28}>{a}</Wd><Wd c={GOLD} s={28}>{b}</Wd>
        </div>
      ))}
      <div style={{ borderTop: `2px solid ${GOLD}`, marginTop: 10, paddingTop: 8, display: "flex", justifyContent: "space-between" }}>
        <Wd c={GOLD} s={32} serif>always</Wd><Wd c={GOLD} s={40} serif>28</Wd>
      </div>
    </div>
  );
};
/** A ball rolling, with a runner keeping pace. */
const BallRunner: React.FC<{ p: number; t: number; runner: number }> = ({ p, t, runner }) => {
  const x = 120 + ((t * 120) % 600);
  return (
    <svg width={900} height={260} viewBox="0 0 900 260" style={{ overflow: "visible" }}>
      <DrawPath d="M20 220 L880 220" p={p} color={DIM} width={3} len={860} />
      <circle cx={x} cy={190} r={30} fill="none" stroke={GOLD} strokeWidth={6} opacity={p} />
      <g opacity={runner} transform={`translate(${x - 10} 0)`}>
        <circle cx={0} cy={60} r={18} fill="none" stroke={TEAL} strokeWidth={5} />
        <path d={`M0 78 L0 140 M0 95 L${-24 + 10 * Math.sin(t * 8)} 120 M0 95 L${24 - 10 * Math.sin(t * 8)} 118 M0 140 L${-20 + 14 * Math.sin(t * 8)} 186 M0 140 L${20 - 14 * Math.sin(t * 8)} 186`}
          fill="none" stroke={TEAL} strokeWidth={5} strokeLinecap="round" />
      </g>
    </svg>
  );
};
/** A wave stretched as space expands. */
const Stretch: React.FC<{ p: number; s: number }> = ({ p, s }) => {
  const k = 1 + s * 1.4;
  const pts = Array.from({ length: 121 }).map((_, i) => {
    const x = i * 5 * (0.75 + s * 0.25);
    return `${i ? "L" : "M"}${x} ${60 + 40 * Math.sin((i / 8) / k)}`;
  }).join(" ");
  return (
    <svg width={760} height={140} viewBox="0 0 760 140" style={{ overflow: "visible" }}>
      <path d={pts} fill="none" stroke={s > 0.5 ? WARM : ICE} strokeWidth={5} opacity={p} style={{ filter: `drop-shadow(0 0 8px ${ICE})` }} />
    </svg>
  );
};
/** A match with a flame of strength `flame`. */
const Match: React.FC<{ p: number; flame: number }> = ({ p, flame }) => (
  <svg width={220} height={360} viewBox="0 0 220 360" style={{ overflow: "visible" }}>
    <DrawPath d="M110 340 L110 120" p={p} color={GOLD} width={12} len={230} />
    <ellipse cx={110} cy={110} rx={16} ry={22} fill={WARM} opacity={p} />
    <path d="M110 96 C82 70 96 30 110 0 C124 30 138 70 110 96 Z" fill={WARM} opacity={0.85 * flame}
      style={{ filter: `drop-shadow(0 0 ${22 * flame}px ${WARM})` }} />
    <path d="M110 86 C98 70 104 50 110 34 C116 50 122 70 110 86 Z" fill={GOLD} opacity={flame} />
  </svg>
);
/** A cup with tea. */
const Cup: React.FC<{ p: number; t: number }> = ({ p, t }) => (
  <svg width={260} height={240} viewBox="0 0 260 240" style={{ overflow: "visible" }}>
    <DrawPath d="M40 70 L60 200 Q64 220 84 220 L176 220 Q196 220 200 200 L220 70 Z" p={p} color={CHALK} width={5} len={620} />
    <DrawPath d="M216 100 C270 100 270 170 206 170" p={p} color={CHALK} width={5} len={180} />
    <path d="M48 100 L212 100 L200 196 Q196 210 180 210 L80 210 Q64 210 60 196 Z" fill={WARM} opacity={0.45 * p} />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${100 + i * 30} 60 C${90 + i * 30 + 8 * Math.sin(t * 2 + i)} 40 ${110 + i * 30} 20 ${100 + i * 30} 0`}
        fill="none" stroke={CHALK} strokeWidth={3} opacity={p * 0.5} />
    ))}
  </svg>
);
/** A probability wave: a smooth curve over possible results; at `click` one result lights up. */
const WaveCurve: React.FC<{ p: number; t: number; click: number }> = ({ p, t, click }) => {
  const pts = Array.from({ length: 141 }).map((_, i) => {
    const x = i * 5;
    const env = Math.exp(-Math.pow((x - 350) / 170, 2));
    const y = 200 - 150 * env * (0.75 + 0.25 * Math.cos(x / 22 - t * 2.2));
    return `${i ? "L" : "M"}${x} ${y}`;
  }).join(" ");
  return (
    <svg width={700} height={240} viewBox="0 0 700 240" style={{ overflow: "visible" }}>
      <DrawPath d="M0 200 L700 200" p={p} color={DIM} width={3} len={700} />
      <path d={pts} fill="none" stroke={TEAL} strokeWidth={5} opacity={p * (1 - 0.6 * click)} style={{ filter: `drop-shadow(0 0 10px ${TEAL})` }} />
      <g opacity={click}>
        <line x1={420} y1={200} x2={420} y2={40} stroke={GOLD} strokeWidth={8} style={{ filter: `drop-shadow(0 0 14px ${GOLD})` }} />
        <circle cx={420} cy={40} r={12} fill={GOLD} />
      </g>
    </svg>
  );
};
/** Hilbert space sketched as arrows from one point: each a possible state. */
const Vectors: React.FC<{ p: number; hi: number }> = ({ p, hi }) => (
  <svg width={520} height={420} viewBox="-260 -260 520 420" style={{ overflow: "visible" }}>
    <DrawPath d="M-240 120 L240 120 M0 140 L0 -250 M-170 220 L170 -40" p={p} color={DIM} width={2} len={500} />
    {[-80, -50, -20, 15, 45, 75, 110, 140].map((a, i) => {
      const r = (a * Math.PI) / 180;
      const x = 200 * Math.cos(r), y = 120 - 200 * Math.sin(r) - 120;
      const on = i === 3 ? hi : 0;
      return <line key={i} x1={0} y1={0} x2={x * ramp(p, 0.08 * i, 0.4)} y2={y * ramp(p, 0.08 * i, 0.4)}
        stroke={on ? GOLD : VIOLET} strokeWidth={on ? 7 : 4} opacity={0.9} strokeLinecap="round" />;
    })}
  </svg>
);
/** A cloud of dots (possibilities) gathered behind a detector. */
const PossCloud: React.FC<{ p: number; t: number }> = ({ p, t }) => (
  <svg width={620} height={360} viewBox="0 0 620 360" style={{ overflow: "visible" }}>
    {Array.from({ length: 60 }).map((_, i) => {
      const a = i * 2.39996, r = 20 + 9 * Math.sqrt(i * 7);
      const x = 220 + r * Math.cos(a) + 6 * Math.sin(t * 1.5 + i);
      const y = 180 + 0.7 * r * Math.sin(a) + 6 * Math.cos(t * 1.3 + i);
      return <circle key={i} cx={x} cy={y} r={5} fill={i % 3 ? VIOLET : TEAL} opacity={p * (0.4 + 0.5 * ((i * 37) % 10) / 10)} />;
    })}
    <rect x={480} y={110} width={90} height={140} rx={12} fill="rgba(20,20,40,0.85)" stroke={CHALK} strokeWidth={5} opacity={p} />
    <circle cx={525} cy={180} r={18} fill="none" stroke={GOLD} strokeWidth={4} opacity={p} />
  </svg>
);
/** Salt dissolving in water. */
const SaltWater: React.FC<{ p: number; mix: number }> = ({ p, mix }) => (
  <svg width={280} height={260} viewBox="0 0 280 260" style={{ overflow: "visible" }}>
    <DrawPath d="M50 40 L60 230 L220 230 L230 40" p={p} color={ICE} width={5} len={600} />
    <rect x={58} y={90} width={164} height={136} fill={ICE} opacity={0.25 * p} />
    {Array.from({ length: 14 }).map((_, i) => (
      <rect key={i} x={110 + (i % 5) * 12 + mix * ((i * 23) % 70 - 35)} y={70 + Math.floor(i / 5) * 10 + mix * (60 + (i * 13) % 80)} width={8} height={8}
        fill={CHALK} opacity={p * (1 - 0.7 * mix)} />
    ))}
  </svg>
);
/** A seed and its sprout. */
const SeedSprout: React.FC<{ p: number; sprout: number }> = ({ p, sprout }) => (
  <svg width={240} height={260} viewBox="0 0 240 260" style={{ overflow: "visible" }}>
    <DrawPath d="M20 220 L220 220" p={p} color={DIM} width={3} len={200} />
    <ellipse cx={120} cy={226} rx={22} ry={14} fill={GOLD} opacity={p} />
    <g opacity={sprout}>
      <DrawPath d="M120 216 C120 170 120 140 120 100" p={sprout} color={GREEN} width={6} len={120} />
      <path d="M120 140 C90 130 78 108 82 90 C102 96 118 116 120 140 Z" fill={GREEN} opacity={0.85} />
      <path d="M120 126 C148 116 162 96 158 78 C138 84 122 102 120 126 Z" fill={GREEN} opacity={0.85} />
    </g>
  </svg>
);
/** A car passing, with sound rings at `ring`. */
const Car: React.FC<{ p: number; x: number; ring: number }> = ({ p, x, ring }) => (
  <svg width={1400} height={300} viewBox="0 0 1400 300" style={{ overflow: "visible" }}>
    <DrawPath d="M0 250 L1400 250" p={p} color={DIM} width={3} len={1400} />
    <g transform={`translate(${x} 0)`} opacity={p}>
      <path d="M0 220 L0 180 Q10 160 40 160 L80 120 Q90 110 110 110 L210 110 Q230 110 245 130 L270 160 L310 165 Q330 170 330 190 L330 220 Z"
        fill="rgba(20,20,40,0.8)" stroke={ICE} strokeWidth={5} />
      <circle cx={70} cy={225} r={26} fill="none" stroke={CHALK} strokeWidth={6} />
      <circle cx={260} cy={225} r={26} fill="none" stroke={CHALK} strokeWidth={6} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={165} cy={170} r={120 + i * 60 + ring * 50} fill="none" stroke={TEAL} strokeWidth={3} opacity={ring * (0.55 - i * 0.15)} />
      ))}
    </g>
  </svg>
);
/** A scaffold of models: ether, fields, quantum fields, and more to come. */
const Scaffold: React.FC<{ p: number; n: number }> = ({ p, n }) => {
  const steps = ["ether", "fields", "quantum fields", "…"];
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 20 }}>
      {steps.map((s, i) => (
        <div key={i} style={{ opacity: p * ramp(n, i, 0.6), transform: `translateY(${-i * 40}px)`, textAlign: "center" }}>
          <div style={{ width: 230, height: 14, background: i === 0 ? DIM : TEAL, borderRadius: 7, marginBottom: 10, opacity: i < Math.floor(n) ? 0.45 : 1 }} />
          <Wd c={i < Math.floor(n) ? DIM : TEAL} s={28}>{s}</Wd>
        </div>
      ))}
    </div>
  );
};
/** A ticked check box. */
const Tick: React.FC<{ p: number; c?: string; partial?: number }> = ({ p, c = GREEN, partial = 0 }) => (
  <svg width={60} height={60} viewBox="0 0 60 60" style={{ overflow: "visible" }}>
    <rect x={4} y={4} width={52} height={52} rx={10} fill="none" stroke={CHALK} strokeWidth={4} opacity={Math.min(1, p * 3)} />
    <DrawPath d="M14 31 L26 43 L47 17" p={p} color={partial ? WARM : c} width={6} len={60} />
  </svg>
);
/** A chair. */
const Chair: React.FC<{ p: number; glow: number }> = ({ p, glow }) => (
  <svg width={260} height={320} viewBox="0 0 260 320" style={{ overflow: "visible" }}>
    <g style={{ filter: `drop-shadow(0 0 ${16 * glow}px ${GOLD})` }}>
      <DrawPath d="M70 20 L70 180 L200 180 L200 300 M70 180 L70 300 M70 180 L40 300 M200 180 L230 300" p={p} color={GOLD} width={7} len={760} />
      <DrawPath d="M70 60 L120 60 M70 110 L120 110" p={p} color={GOLD} width={5} len={120} />
    </g>
  </svg>
);

// ---------------------------------------------------------------- scenes
const PictureScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <At x={960} y={420}><Streams p={ramp(t, c("Close your eyes and picture energy"), 2) * (1 - 0.6 * ramp(t, c("That picture tells us something"), 1))} t={t} /></At>
      <Items items={[
        ["It runs through wires", 420, 200, <K c={TEAL} s={30}>wires</K>, { pop: true }],
        ["It sits in batteries", 960, 170, <K c={TEAL} s={30}>batteries</K>, { pop: true }],
        ["It pours out of the sun and fills the whole universe", 1500, 200, <K c={GOLD} s={30}>the sun · the universe</K>, { pop: true }],
        ["Some say it even makes up matter itself", 960, 700, <Wd c={CHALK} s={30}>…even matter itself?</Wd>],
        ["About the mind", 960, 420, <Wd c={GOLD} s={64} serif>a picture of the mind</Wd>, { pop: true }],
        ["It shows how deeply we think in terms of substance", 960, 540, <Wd c={WARM} s={34}>thinking in terms of substance</Wd>],
        ["we look at once for a finer stuff to put in their place", 960, 640, <div style={{ display: "flex", gap: 30, alignItems: "center" }}>
          <SK c={DIM} s={28} strikeAt={c("we look at once for a finer stuff to put in their place")}>solid atoms</SK><Arrow w={120} c={DIM} /><K c={WARM} s={28}>a finer stuff?</K></div>],
      ]} />
    </AbsoluteFill>
  );
};

const ConservedScene: React.FC = () => {
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["Energy is conserved", 960, 200, <Wd c={GOLD} s={54} serif>Energy is conserved</Wd>, { pop: true }],
        ["from chemical into heat", 330, 400, <K c={WARM}>chemical</K>, { pop: true }],
        ["from chemical into heat", 560, 400, <Arrow w={120} />, { d: 0.3 }],
        ["from chemical into heat", 760, 400, <K c={WARM}>heat</K>, { d: 0.6, pop: true }],
        ["from heat into motion", 960, 400, <Arrow w={120} />],
        ["from heat into motion", 1160, 400, <K c={TEAL}>motion</K>, { d: 0.3, pop: true }],
        ["from mass into light", 1360, 400, <Arrow w={120} />],
        ["from mass into light", 1580, 400, <K c={GOLD}>light</K>, { d: 0.3, pop: true }],
        ["The total stays the same", 960, 540, <Wd c={CHALK} s={40} serif>the total stays the same</Wd>],
        ["The modern heir of substance", 960, 690, <Box c={WARM} w={620} title="the heir of substance?" sub="the something that lasts through every change" dashed />],
      ]} />
    </AbsoluteFill>
  );
};

const BlocksScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["Physics itself does not treat it so", 960, 110, <Wd c={CHALK} s={40} serif>Physics does not treat it so</Wd>, { until: "A child has" }],
        ["Richard Feynman told a story about this", 960, 180, <Wd c={GOLD} s={36} serif>Feynman’s blocks</Wd>],
        ["A child has", 1530, 300, <Wd c={GOLD} s={72} serif>28</Wd>, { pop: true }],
        ["Some are hidden in a closed box", 260, 760, <Wd c={CHALK} s={26}>in a closed box: weigh it</Wd>],
        ["Some lie under the bathwater", 1550, 760, <Wd c={ICE} s={26}>under the bathwater: measure it</Wd>],
        ["She never sees a substance called", 960, 820, <SK c={DIM} s={30} strikeAt={c("She never sees a substance called", -0.2) + 1.6}>block-ness</SK>],
        ["She computes a number that stays the same", 1530, 420, <Wd c={GOLD} s={30}>always the same number</Wd>],
      ]} />
      <At x={960} y={470}><Blocks p={ramp(t, c("A child has"), 1)} boxed={ramp(t, c("Some are hidden in a closed box"), 1.4)} wet={ramp(t, c("Some lie under the bathwater"), 1.4)} /></At>
    </AbsoluteFill>
  );
};

const WordsScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["Then Feynman says it plainly", 960, 110, <Wd c={DIM} s={30}>Richard Feynman, Lectures on Physics</Wd>],
        ["we have no knowledge of what energy is", 960, 210, <Wd c={CHALK} s={40} serif>“we have no knowledge of what energy is”</Wd>, { until: "So energy is more like a balance sheet than a stuff" }],
        ["We have no picture of it as little blobs of anything", 960, 290, <Wd c={CHALK} s={32} serif>no picture of it as little blobs</Wd>, { until: "So energy is more like a balance sheet than a stuff" }],
        ["Always the same number", 960, 370, <Wd c={GOLD} s={36} serif>always the same number</Wd>, { until: "So energy is more like a balance sheet than a stuff" }],
        ["It is an abstract thing", 960, 450, <Wd c={TEAL} s={34} serif>an abstract thing</Wd>, { until: "So energy is more like a balance sheet than a stuff" }],
        ["So energy is more like a balance sheet than a stuff", 960, 200, <Wd c={GOLD} s={50} serif>a balance sheet, not a stuff</Wd>, { pop: true }],
        ["Not a dough out of which electrons and apples are baked", 960, 740, <SK c={DIM} s={28} strikeAt={c("Not a dough out of which electrons and apples are baked") + 1.4}>a dough that electrons and apples are baked from</SK>],
      ]} />
      <At x={960} y={460} o={ramp(t, c("So energy is more like a balance sheet than a stuff"), 0.6)}><Ledger p={ramp(t, c("So energy is more like a balance sheet than a stuff"), 1.6)} /></At>
    </AbsoluteFill>
  );
};

const FactsScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const f2 = "energy is conserved because the laws of physics do not change over time";
  const f3 = "in an expanding universe, light is stretched and loses energy";
  return (
    <AbsoluteFill>
      <Items items={[
        ["Three more facts point the same way", 960, 100, <Wd c={CHALK} s={40} serif>Three more facts</Wd>],
        ["the amount of energy depends on where you measure from", 400, 200, <K c={TEAL} s={28}>1 · it depends on the frame</K>, { pop: true }],
        ["A moving ball has energy relative to the ground", 600, 520, <Wd c={GOLD} s={26}>to the ground: energy</Wd>, { until: f2 }],
        ["Relative to a runner keeping pace beside it, it has none", 1200, 520, <Wd c={TEAL} s={26}>to the runner: none</Wd>, { until: f2 }],
        [f2, 960, 200, <K c={VIOLET} s={28}>2 · conservation comes from a symmetry</K>, { pop: true, until: f3 }],
        ["Conservation comes from a symmetry", 960, 420, <Wd c={VIOLET} s={36} serif>the laws do not change over time</Wd>, { until: f3 }],
        [f3, 1520, 200, <K c={WARM} s={28}>3 · an expanding universe</K>, { pop: true }],
        ["no total is conserved at all", 960, 560, <Wd c={WARM} s={32}>no total conserved at all</Wd>],
        ["A true substance could not simply fail to add up", 960, 700, <Wd c={CHALK} s={34} serif>a true substance could not fail to add up</Wd>],
      ]} />
      <At x={960} y={400} o={1 - ramp(t, c(f2), 0.5)}><BallRunner p={ramp(t, c("A moving ball has energy relative to the ground"), 0.8)} t={t} runner={ramp(t, c("Relative to a runner keeping pace beside it, it has none"), 0.6)} /></At>
      <At x={960} y={420} o={ramp(t, c(f3), 0.6)}><Stretch p={1} s={ramp(t, c(f3) + 1, 3)} /></At>
    </AbsoluteFill>
  );
};

const MatchScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <At x={760} y={430}><Match p={ramp(t, 0, 1)} flame={ramp(t, c("Light a match", -0.1), 0.6)} /></At>
      <Items items={[
        ["Chemical energy becomes heat and light", 1250, 300, <Wd c={WARM} s={34} serif>chemical → heat and light</Wd>],
        ["The sentence is correct", 1250, 380, <K c={GREEN} s={28}>correct, and reliable</K>, { pop: true }],
        ["Nothing is found leaving the match head and travelling into the flame", 1250, 520, <SK c={DIM} s={28} strikeAt={c("Nothing is found leaving the match head and travelling into the flame") + 1.2}>something travels into the flame</SK>],
        ["It is not a passenger", 960, 760, <Wd c={GOLD} s={48} serif>a regularity, not a passenger</Wd>, { pop: true }],
      ]} />
    </AbsoluteFill>
  );
};

const RelationsScene: React.FC = () => {
  const c = useCue();
  const bell = "And experiments on Bell's theorem";
  return (
    <AbsoluteFill>
      <Items items={[
        ["Energy is not alone", 960, 100, <Wd c={CHALK} s={40} serif>Energy is not alone</Wd>],
        ["In relativity, length, duration", 400, 260, <Box c={TEAL} w={460} title="Relativity" sub="length, duration, “at the same time”" ts={34} />, { pop: true }],
        ["all depend on the frame from which they are measured", 400, 400, <Wd c={TEAL} s={26}>depend on the frame</Wd>],
        ["In quantum physics, a theorem by", 960, 260, <Box c={VIOLET} w={460} title="Contextuality" sub="Kochen and Specker" ts={34} />, { pop: true }],
        ["A property is not sitting in the object, waiting to be read off", 960, 400, <SK c={DIM} s={24} strikeAt={c("A property is not sitting in the object, waiting to be read off") + 1.2}>a property waiting to be read off</SK>],
        [bell, 1520, 260, <Box c={GOLD} w={460} title="Bell’s theorem" sub="Nobel Prize 2022" ts={34} />, { pop: true }],
        ["each particle carries its own fixed answers with it", 1520, 400, <SK c={DIM} s={24} strikeAt={c("each particle carries its own fixed answers with it") + 1.2}>its own fixed answers</SK>],
        ["No characteristic is found to belong to a bearer from its own side", 960, 580, <Wd c={GOLD} s={36} serif>no characteristic from the bearer’s own side</Wd>],
        ["What can be said is said in relation, by convention, within a frame", 960, 680, <div style={{ display: "flex", gap: 18 }}>
          {["in relation", "by convention", "within a frame"].map((w, i) => <K key={i} c={TEAL} s={28}>{w}</K>)}</div>, { pop: true }],
      ]} />
    </AbsoluteFill>
  );
};

const MiddleScene: React.FC = () => {
  const c = useCue();
  const q = "Can a characteristic be found in its bearer, apart from it, or both";
  return (
    <AbsoluteFill>
      <Items items={[
        ["This is very close to the Middle Way", 960, 180, <Wd c={GOLD} s={52} serif>very close to the Middle Way</Wd>, { pop: true }],
        ["asked the same question two thousand years ago", 960, 290, <Wd c={DIM} s={30}>Nāgārjuna, two thousand years ago</Wd>],
        [q, 520, 480, <SK c={CHALK} s={30} strikeAt={c("He found that it cannot")}>in the bearer</SK>, { pop: true }],
        [q, 960, 480, <SK c={CHALK} s={30} strikeAt={c("He found that it cannot") + 0.3}>apart from it</SK>, { d: 0.8, pop: true }],
        [q, 1400, 480, <SK c={CHALK} s={30} strikeAt={c("He found that it cannot") + 0.6}>both</SK>, { d: 1.6, pop: true }],
        ["He found that it cannot", 960, 640, <Wd c={TEAL} s={36} serif>not found</Wd>, { d: 0.9 }],
      ]} />
    </AbsoluteFill>
  );
};

const NothingScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["Then is there nothing at all", 960, 120, <Wd c={WARM} s={52} serif>Then is there nothing at all?</Wd>, { pop: true }],
        ["is to grasp at permanence", 500, 280, <SK c={CHALK} s={30} strikeAt={c("The wise take their stand on neither")}>“it is”: permanence</SK>, { pop: true }],
        ["is the view of annihilation", 1420, 280, <SK c={CHALK} s={30} strikeAt={c("The wise take their stand on neither") + 0.3}>“it is not”: annihilation</SK>, { pop: true }],
        ["The wise take their stand on neither", 960, 380, <Wd c={TEAL} s={34} serif>neither</Wd>],
        ["Emptiness means the absence of", 960, 470, <Wd c={GOLD} s={32}>emptiness: no own-nature</Wd>],
        ["It does not mean the absence of appearance, or of function", 960, 530, <Wd c={CHALK} s={28}>not: no appearance, no function</Wd>],
        ["turned upside down", 1420, 680, <Wd c={WARM} s={28}>“nothing at all” = “something solid”, upside down</Wd>],
      ]} />
      <At x={460} y={690} o={ramp(t, c("The cup still holds tea"), 0.6)}><Cup p={ramp(t, c("The cup still holds tea"), 1.2)} t={t} /></At>
    </AbsoluteFill>
  );
};

const WaveScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const h = "The second is Hilbert space";
  return (
    <AbsoluteFill>
      <Items items={[
        ["Here science and the Middle Way part", 960, 100, <Wd c={CHALK} s={40} serif>Two words</Wd>],
        ["The first is the probability wave", 500, 200, <K c={TEAL} s={32}>the probability wave</K>, { pop: true }],
        ["It tells you how likely each possible result of a measurement is", 500, 640, <Wd c={CHALK} s={26}>how likely each result is</Wd>],
        ["At a measurement, one result appears", 500, 700, <Wd c={GOLD} s={26}>at a measurement: one result</Wd>],
        [h, 1420, 200, <K c={VIOLET} s={32}>Hilbert space</K>, { pop: true }],
        ["Hilbert space is a map of all the ways a system could turn out", 1420, 700, <Wd c={CHALK} s={26}>a map of the ways it could turn out</Wd>],
        ["Both are valid, testable and astonishingly precise", 960, 790, <div style={{ display: "flex", gap: 16 }}>
          {["valid", "testable", "astonishingly precise"].map((w, i) => <K key={i} c={GREEN} s={26}>{w}</K>)}</div>, { pop: true }],
      ]} />
      <At x={500} y={420}><WaveCurve p={ramp(t, c("The first is the probability wave"), 1.4)} t={t} click={ramp(t, c("At a measurement, one result appears"), 0.5)} /></At>
      <At x={1420} y={460}><Vectors p={ramp(t, c("each possible state of a system is a direction, like an arrow"), 2)} hi={ramp(t, c("each possible state of a system is a direction, like an arrow") + 2, 0.6)} /></At>
    </AbsoluteFill>
  );
};

/** Two waves: added in step, they grow; out of step, they cancel. */
const TwoWaves: React.FC<{ p: number; t: number; cancel: number }> = ({ p, t, cancel }) => {
  const pts = (ph: number, amp: number) => Array.from({ length: 61 }, (_, i) => {
    const x = i * 10; return `${i ? "L" : "M"}${x} ${60 + amp * Math.sin(x / 38 + ph + t * 1.2)}`; }).join(" ");
  const sum = Array.from({ length: 61 }, (_, i) => {
    const x = i * 10; const y = 40 * Math.sin(x / 38 + t * 1.2) + 40 * Math.sin(x / 38 + Math.PI * cancel + t * 1.2);
    return `${i ? "L" : "M"}${x} ${200 + y}`; }).join(" ");
  return (
    <svg width={600} height={280} viewBox="0 0 600 280" style={{ overflow: "visible", opacity: p }}>
      <path d={pts(0, 40)} fill="none" stroke={TEAL} strokeWidth={4} />
      <path d={pts(Math.PI * cancel, 40)} fill="none" stroke={VIOLET} strokeWidth={4} opacity={0.85} />
      <path d={sum} fill="none" stroke={GOLD} strokeWidth={5} />
      <text x={-20} y={205} fill={DIM} fontSize={26} textAnchor="end">sum</text>
    </svg>
  );
};
/** One arrow; the axes turn around it, so the same arrow is a mix along one axis and simply "up" along another. */
const OneState: React.FC<{ p: number; turn: number }> = ({ p, turn }) => {
  const rot = -45 * turn;
  return (
    <svg width={420} height={420} viewBox="-210 -210 420 420" style={{ overflow: "visible", opacity: p }}>
      <g transform={`rotate(${rot})`}>
        <line x1={-170} y1={0} x2={170} y2={0} stroke={DIM} strokeWidth={2} strokeDasharray="8 8" />
        <line x1={0} y1={-170} x2={0} y2={170} stroke={DIM} strokeWidth={2} strokeDasharray="8 8" />
        <text x={0} y={-182} fill={CHALK} fontSize={26} textAnchor="middle">up</text>
        <text x={182} y={8} fill={CHALK} fontSize={26}>down</text>
      </g>
      <line x1={0} y1={0} x2={106} y2={-106} stroke={GOLD} strokeWidth={7} />
      <path d="M86 -112 L106 -106 L100 -86" fill="none" stroke={GOLD} strokeWidth={6} />
    </svg>
  );
};

const AmpScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const sup = "And a superposition is not all possibilities at once";
  return (
    <AbsoluteFill>
      <Items items={[
        ["Two finer points will matter later", 960, 100, <Wd c={CHALK} s={40} serif>Two finer points</Wd>],
        ["The wave is really a wave of amplitudes", 500, 200, <K c={TEAL} s={30}>amplitudes</K>, { pop: true }],
        ["Amplitudes can cancel each other out", 500, 640, <Wd c={CHALK} s={26}>they can cancel each other out</Wd>],
        ["That is why interference appears", 500, 700, <Wd c={GOLD} s={26}>so interference appears</Wd>],
        ["Max Born found the rule that turns them into the chances of each result", 500, 770, <Wd c={ICE} s={26}>Born’s rule: amplitudes → chances</Wd>],
        [sup, 1420, 200, <SK c={DIM} s={28} strikeAt={c(sup) + 2.2}>all possibilities at once</SK>, { pop: true }],
        ["It is one definite state", 1420, 270, <K c={GOLD} s={30}>one definite state</K>, { pop: true }],
        ["Whether it looks undecided depends on the question you ask", 1420, 700, <Wd c={CHALK} s={26}>undecided? it depends on the question</Wd>],
        ["Even the indefiniteness is defined together with the asking", 1420, 770, <Wd c={VIOLET} s={28} serif>defined together with the asking</Wd>],
      ]} />
      <At x={500} y={420}><TwoWaves p={ramp(t, c("The wave is really a wave of amplitudes"), 1)} t={t} cancel={ramp(t, c("Amplitudes can cancel each other out"), 2)} /></At>
      <At x={1420} y={480}><OneState p={ramp(t, c("It is one definite state"), 1)} turn={ramp(t, c("is simply"), 1.6)} /></At>
    </AbsoluteFill>
  );
};

const StoreScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["Physics looked for the essence and found it lacking", 960, 110, <Wd c={CHALK} s={36} serif>looked for the essence: found it lacking</Wd>],
        ["Then it modelled that lack, as a set of possibilities", 960, 180, <Wd c={TEAL} s={30}>then modelled the lack as possibilities</Wd>],
        ["something deeper must hold all the ways they might appear", 960, 250, <Wd c={WARM} s={30}>“something deeper must hold them”</Wd>],
        ["Heisenberg gave it a name", 520, 720, <Wd c={DIM} s={28}>Heisenberg:</Wd>],
        ["Potentia", 760, 720, <Wd c={VIOLET} s={44} serif>potentia</Wd>, { pop: true }],
        ["This is the old substrate in its most refined form", 1380, 700, <Box c={WARM} w={560} title="the old substrate, refined" sub="a substance made of possibilities, of not-yet" dashed ts={32} />],
      ]} />
      <At x={900} y={460} o={ramp(t, c("A cloud of possibilities, waiting behind the detector's click"), 0.8)}><PossCloud p={1} t={t} /></At>
    </AbsoluteFill>
  );
};

const BackstageScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["The Middle Way sees the same openness", 960, 110, <Wd c={GOLD} s={40} serif>the same openness</Wd>],
        ["But it does not lift the lack out into a ground", 960, 200, <SK c={DIM} s={30} strikeAt={c("But it does not lift the lack out into a ground") + 1.2}>a store of possibilities behind things</SK>],
        ["A potential is not a thing waiting backstage", 960, 290, <Wd c={CHALK} s={32} serif>a potential is not waiting backstage</Wd>],
        ["only in relation to water", 420, 690, <Wd c={ICE} s={26}>“soluble”: only with water</Wd>],
        ["A seed is a seed only in relation to the sprout", 960, 690, <Wd c={GREEN} s={26}>a seed: only with the sprout</Wd>],
        ["said that for whom emptiness fits, everything fits", 1500, 420, <Wd c={GOLD} s={30} serif>for whom emptiness fits,</Wd>],
        ["said that for whom emptiness fits, everything fits", 1500, 470, <Wd c={GOLD} s={30} serif>everything fits</Wd>, { d: 1.2 }],
        ["Their openness is not drawn from a reservoir", 1500, 570, <SK c={DIM} s={24} strikeAt={c("Their openness is not drawn from a reservoir") + 1.2}>a reservoir</SK>],
        ["Nothing blocks the display, and there is no store behind it", 1500, 690, <K c={TEAL} s={28}>unobstructed</K>, { pop: true }],
      ]} />
      <At x={420} y={500} o={ramp(t, c("Salt is"), 0.5)}><SaltWater p={ramp(t, c("Salt is"), 1)} mix={ramp(t, c("only in relation to water"), 2)} /></At>
      <At x={960} y={500} o={ramp(t, c("A seed is a seed only in relation to the sprout"), 0.5)}><SeedSprout p={1} sprout={ramp(t, c("A seed is a seed only in relation to the sprout") + 1.2, 1.4)} /></At>
    </AbsoluteFill>
  );
};

const CarScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const pass = c("A car passes, and you hear it");
  const now = "When engine, air, ear and attention come together, the sound is simply there";
  return (
    <AbsoluteFill>
      <At x={960} y={330}><Car p={ramp(t, pass - 0.4, 0.6)} x={-200 + Math.min(1, Math.max(0, (t - pass) / 5)) * 1100} ring={ramp(t, c(now), 0.6)} /></At>
      <Items items={[
        ["Try this", 960, 100, <Wd c={CHALK} s={40} serif>Try this</Wd>],
        ["was the sound already there somewhere, waiting", 960, 560, <Wd c={WARM} s={32}>was the sound already waiting somewhere?</Wd>],
        ["In the car", 360, 650, <SK c={DIM} s={26} strikeAt={c("Nothing is found waiting")}>in the car</SK>, { pop: true }],
        ["In the air", 760, 650, <SK c={DIM} s={26} strikeAt={c("Nothing is found waiting") + 0.2}>in the air</SK>, { pop: true }],
        ["In your ear", 1160, 650, <SK c={DIM} s={26} strikeAt={c("Nothing is found waiting") + 0.4}>in your ear</SK>, { pop: true }],
        ["In a space of possible sounds", 1580, 650, <SK c={DIM} s={26} strikeAt={c("Nothing is found waiting") + 0.6}>in a space of possible sounds</SK>, { pop: true }],
        [now, 960, 760, <Wd c={TEAL} s={34} serif>engine, air, ear, attention: the sound is simply there</Wd>],
        ["is added afterwards, when we ask what was there before", 960, 820, <Wd c={DIM} s={26}>the “before” is added afterwards</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const ExtremesScene: React.FC = () => {
  const { t, fps } = useT();
  const c = useCue();
  const lose = "Without the store, these questions lose their grip";
  const store = c("eight extremes comes back");
  return (
    <AbsoluteFill>
      <Items items={[
        ["This matters more than it seems", 960, 100, <Wd c={CHALK} s={40} serif>The eight extremes come back</Wd>],
        ["Arising and ceasing come back", 480, 280, <K c={WARM} s={30}>arising · ceasing</K>, { pop: true, until: lose, ud: 1 }],
        ["Coming and going come back", 1440, 280, <K c={WARM} s={30}>coming · going</K>, { pop: true, until: lose, ud: 1.2 }],
        ["Permanence and annihilation come back", 480, 640, <K c={WARM} s={30}>permanence · annihilation</K>, { pop: true, until: lose, ud: 1.4 }],
        ["Identity and difference come back", 1440, 640, <K c={WARM} s={30}>identity · difference</K>, { pop: true, until: lose, ud: 1.6 }],
        ["like an actor stepping from backstage onto the stage", 1440, 360, <Wd c={DIM} s={24}>like an actor from backstage</Wd>, { until: lose }],
        ["The thing they ask about was never found", 960, 760, <Wd c={TEAL} s={34} serif>the thing they ask about was never found</Wd>],
      ]} />
      <At x={960} y={460} o={ramp(t, store, 0.6)} s={pop(t, fps, store)}>
        <SK c={VIOLET} s={36} strikeAt={c(lose) + 0.4}>a store of possibilities</SK>
      </At>
    </AbsoluteFill>
  );
};

const CauseScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const corners = c("Nor without a cause") + 1.4;
  const formula = "What is left is the Buddha's plain formula";
  return (
    <AbsoluteFill>
      <Items items={[
        ["The deepest point is about cause and effect", 960, 100, <Wd c={CHALK} s={40} serif>Cause and effect</Wd>],
        ["taught that every effect already exists inside its cause, hidden, and only comes out", 960, 200,
          <SK c={WARM} s={30} strikeAt={c("very first verse refuses this")}>the effect hidden in its cause (Sāṃkhya)</SK>, { until: formula }],
        ["does exactly the same job", 960, 270, <Wd c={DIM} s={26}>= a store of possibilities taken as real</Wd>, { until: formula }],
        ["Nothing arises from itself", 420, 400, <SK c={CHALK} s={28} strikeAt={corners}>from itself</SK>, { pop: true, until: formula }],
        ["Nor from another", 800, 400, <SK c={CHALK} s={28} strikeAt={corners + 0.2}>from another</SK>, { pop: true, until: formula }],
        ["Nor from both", 1140, 400, <SK c={CHALK} s={28} strikeAt={corners + 0.4}>from both</SK>, { pop: true, until: formula }],
        ["Nor without a cause", 1520, 400, <SK c={CHALK} s={28} strikeAt={corners + 0.6}>without a cause</SK>, { pop: true, until: formula }],
        ["makes the observer the maker", 960, 520, <SK c={DIM} s={28} strikeAt={c("makes the observer the maker") + 1.2}>“nothing is real until observed”</SK>, { until: formula }],
        ["Causality is not a power handed from a", 960, 640, <SK c={DIM} s={26} strikeAt={c("It is a reliable pattern of dependence")}>a power handed from cause to effect</SK>],
        ["It is a reliable pattern of dependence", 960, 720, <K c={TEAL} s={32}>a reliable pattern of dependence</K>, { pop: true }],
      ]} />
      <At x={960} y={330}><Reveal text="When this is, that is." at={c("When this is, that is")} size={58} color={GOLD} speed={0.05} /></At>
      <At x={960} y={430}><Reveal text="This arising, that arises." at={c("This arising, that arises")} size={58} color={GOLD} speed={0.05} /></At>
    </AbsoluteFill>
  );
};

const CautionScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["Two cautions belong here", 960, 110, <Wd c={CHALK} s={44} serif>Two cautions</Wd>],
        ["Physicists do not all agree", 520, 260, <Box c={VIOLET} w={640} title="Physicists do not all agree" ts={32} />, { pop: true }],
        ["Some hold that the wavefunction is real", 520, 380, <Wd c={CHALK} s={26}>some: the wavefunction is real</Wd>],
        ["Others read it as wholly relational", 520, 440, <Wd c={CHALK} s={26}>others: wholly relational</Wd>],
        ["I report it as open", 520, 520, <K c={GOLD} s={28}>an open question</K>, { pop: true }],
        ["And the answer is not", 1400, 260, <Box c={WARM} w={640} title="Not “only a number, so nothing is there”" ts={30} />, { pop: true }],
        ["The Middle Way does not deny energy, the wave or causality", 1400, 520, <div style={{ display: "flex", gap: 14 }}>
          {["energy", "the wave", "causality"].map((w, i) => <K key={i} c={GREEN} s={26}>{w}</K>)}</div>, { pop: true }],
      ]} />
      <At x={1400} y={400} o={ramp(t, c("The equations run the phone in your hand"), 0.6)}><Wd c={TEAL} s={28}>the equations run your phone</Wd></At>
    </AbsoluteFill>
  );
};

const NegationScene: React.FC = () => {
  const { t, fps } = useT();
  const c = useCue();
  const again = c("To keep saying no to every ground, again and again");
  return (
    <AbsoluteFill>
      <Items items={[["Which brings me to the last step", 960, 100, <Wd c={CHALK} s={40} serif>The last step</Wd>]]} />
      {[0, 1, 2, 3, 4].map((i) => (
        <At key={i} x={360 + i * 300} y={250 + (i % 2) * 40} o={ramp(t, again + i * 0.35, 0.3) * (1 - ramp(t, c("I call it the disease of relentless negation") + 1, 0.6))} s={pop(t, fps, again + i * 0.35)} r={-8 + i * 4}>
          <Wd c={WARM} s={48} serif>no</Wd>
        </At>
      ))}
      <Items items={[
        ["I call it the disease of relentless negation", 960, 250, <Wd c={WARM} s={44} serif>the disease of relentless negation</Wd>, { pop: true, d: 0.8 }],
        ["Negation is a tool, not the goal", 960, 620, <K c={GOLD} s={34}>a tool, not the goal</K>, { pop: true }],
        ["it starts removing the working world too", 960, 730, <SK c={DIM} s={26} strikeAt={c("it starts removing the working world too") + 1}>the working world</SK>],
      ]} />
      <At x={960} y={400}><Reveal text="Nothing remains to be understood" at={c("The mistake is to assume that nothing remains to be understood once nothing remains to be negated") + 1.2} size={44} color={CHALK} speed={0.04} /></At>
      <At x={960} y={470}><Reveal text="once nothing remains to be negated?" at={c("The mistake is to assume that nothing remains to be understood once nothing remains to be negated") + 3} size={44} color={CHALK} speed={0.04} /></At>
    </AbsoluteFill>
  );
};

const TruthsScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const home = "gave this a home";
  return (
    <AbsoluteFill>
      <Items items={[
        ["So what does the Middle Way add", 960, 100, <Wd c={GOLD} s={44} serif>What the Middle Way adds</Wd>],
        ["First, the ground becomes a convention", 960, 180, <K c={TEAL} s={32}>1 · the ground becomes a convention</K>, { pop: true }],
        ["Either the model shows what is really there", 520, 640, <Wd c={WARM} s={26}>“the model is what is really there”</Wd>, { until: home }],
        ["Or it is just a model, with a real world hidden behind it", 1400, 640, <Wd c={WARM} s={26}>“just a model, the real world behind it”</Wd>, { until: home }],
        ["The two truths", 600, 600, <Box c={TEAL} w={560} title="conventional truth" sub="the world as it works" ts={34} />, { pop: true }],
        ["The two truths", 1320, 600, <Box c={VIOLET} w={560} title="ultimate truth" sub="found empty under analysis" ts={34} />, { d: 0.5, pop: true }],
        ["Nothing is behind it", 960, 760, <SK c={DIM} s={26} strikeAt={c("Nothing is behind it") + 0.8}>a reality behind it</SK>],
        ["And it is not arbitrary", 960, 820, <Wd c={GOLD} s={28}>and not arbitrary</Wd>],
      ]} />
      <At x={960} y={420} o={1 - ramp(t, c(home), 0.5)}><Scaffold p={ramp(t, c("It is a working convention, a scaffold"), 0.6)}
        n={ramp(t, c("The ether gave way to fields") - 0.5, 0.5) + ramp(t, c("The ether gave way to fields") + 0.8, 0.5) + ramp(t, c("Fields gave way to quantum fields") + 0.8, 0.5) + ramp(t, c("Today's models will give way too") + 0.5, 0.5)} /></At>
    </AbsoluteFill>
  );
};

const ChecksScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const rows: [string, string][] = [
    ["It is known to ordinary experience", "known to ordinary experience"],
    ["It is not overturned by another sound experience", "not overturned by another sound experience"],
    ["And it is not overturned by analysis of how things ultimately are", "not overturned by analysis of how things ultimately are"],
  ];
  const marks = c("Energy and the wave pass the first two with the highest marks");
  const fail = c("They fail the third only when we make them into things that stand on their own");
  const all = c("Kept as conventions, they pass all three");
  return (
    <AbsoluteFill>
      <Items items={[["gave three checks for a sound convention", 960, 130, <Wd c={GOLD} s={42} serif>Tsongkhapa’s three checks</Wd>]]} />
      {rows.map(([cue, text], i) => (
        <At key={i} x={960} y={300 + i * 120} o={ramp(t, c(cue), 0.5)}>
          <div style={{ display: "flex", alignItems: "center", gap: 24, width: 1300 }}>
            <Tick p={i < 2 ? ramp(t, marks + i * 0.4, 0.5) : ramp(t, all, 0.5)} partial={i === 2 && t < all ? 1 : 0} />
            <Wd c={CHALK} s={32}>{text}</Wd>
          </div>
        </At>
      ))}
      <Items items={[
        ["They fail the third only when we make them into things that stand on their own", 960, 680, <Wd c={WARM} s={28}>fails only when made into things standing on their own</Wd>, { until: "Kept as conventions, they pass all three" }],
        ["Kept as conventions, they pass all three", 960, 680, <K c={GREEN} s={32}>kept as conventions: all three pass</K>, { pop: true }],
      ]} />
      <At x={960} y={560} o={ramp(t, fail, 0.4) * (1 - ramp(t, all, 0.4))}><Wd c={WARM} s={26}>?</Wd></At>
    </AbsoluteFill>
  );
};

const FormationScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["Second, we look again at what arising, causes and conditions really are", 960, 110, <K c={TEAL} s={32}>2 · what arising and causes really are</K>, { pop: true }],
        ["Arising is not a thing switching on", 960, 220, <SK c={DIM} s={28} strikeAt={c("It is conditions coming together")}>a thing switching on</SK>],
        ["It is conditions coming together", 960, 300, <Wd c={TEAL} s={34} serif>conditions coming together, named “begun”</Wd>],
        ["The click of a detector is named together with the setup, the apparatus and the record", 960, 400, <div style={{ display: "flex", gap: 14 }}>
          {["setup", "apparatus", "record", "click"].map((w, i) => <K key={i} c={i === 3 ? GOLD : ICE} s={26}>{w}</K>)}</div>, { pop: true }],
        ["It truly arises, as a convention", 960, 470, <Wd c={GREEN} s={28}>it truly arises, as a convention</Wd>],
        ["A cause is a cause in the meeting", 1350, 600, <Wd c={GOLD} s={34} serif>a cause is a cause in the meeting</Wd>],
        ["And causality works, and what works is found empty", 960, 740, <Wd c={GOLD} s={36} serif>causality works, and what works is found empty</Wd>, { pop: true, until: "The working and the emptiness are one fact, seen from two sides" }],
        ["The working and the emptiness are one fact, seen from two sides", 960, 740, <Wd c={GOLD} s={36} serif>the working and the emptiness: one fact</Wd>, { pop: true }],
        ["A cause with a fixed nature of its own could never become anything else", 960, 810, <Wd c={DIM} s={24}>a fixed cause could never become anything else</Wd>],
      ]} />
      <At x={700} y={600} o={ramp(t, c("A seed is a cause only in relation to the sprout"), 0.5) * (1 - ramp(t, c("And causality works, and what works is found empty"), 0.4))}>
        <SeedSprout p={1} sprout={ramp(t, c("A seed is a cause only in relation to the sprout") + 1, 1.4)} />
      </At>
    </AbsoluteFill>
  );
};

const SolidScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["Third, the solidity is explained, not fought", 960, 110, <K c={TEAL} s={32}>3 · solidity explained, not fought</K>, { pop: true }],
        ["A chair feels solid because it is reliable", 1250, 280, <K c={GOLD} s={28}>reliable</K>, { pop: true }],
        ["because it is shared", 1250, 360, <K c={GOLD} s={28}>shared</K>, { pop: true }],
        ["and because habit reads that reliability back into a chair standing by itself", 1250, 440, <SK c={DIM} s={26} strikeAt={c("Once we see how the reliability forms") + 0.6}>a chair standing by itself</SK>],
        ["The same is true of energy, and of the wave", 1250, 540, <Wd c={CHALK} s={28}>so too energy, and the wave</Wd>],
        ["Nothing is left to negate", 960, 660, <Wd c={GOLD} s={40} serif>Nothing is left to negate</Wd>, { pop: true }],
        ["Because nothing was ever set up apart", 960, 740, <Wd c={TEAL} s={32}>nothing was ever set up apart</Wd>],
        ["There was never a gap for a foundation to fill", 960, 810, <Wd c={GOLD} s={30} serif>never a gap for a foundation to fill</Wd>],
      ]} />
      <At x={600} y={380}><Chair p={ramp(t, c("A chair feels solid because it is reliable"), 1.2)} glow={ramp(t, c("A chair feels solid because it is reliable"), 1) * (1 - ramp(t, c("Once we see how the reliability forms"), 1.2) * 0.8)} /></At>
    </AbsoluteFill>
  );
};

const EndScene: React.FC = () => {
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["Science has found that no essence can be pinned down", 960, 170, <Wd c={CHALK} s={34} serif>no essence can be pinned down</Wd>],
        ["do not make that finding into a new essence", 960, 240, <Wd c={WARM} s={30}>do not make the finding a new essence</Wd>],
        ["And do not stop at the finding either", 960, 300, <Wd c={TEAL} s={30}>and do not stop at the finding</Wd>],
        ["Energy, possibility and causality are not lost", 960, 400, <Wd c={GOLD} s={40} serif>energy · possibility · causality</Wd>],
        ["They are vivid", 600, 530, <K c={GOLD} s={36}>vivid</K>, { pop: true }],
        ["They work", 960, 530, <K c={GREEN} s={36}>they work</K>, { pop: true }],
        ["And they are empty", 1320, 530, <K c={VIOLET} s={36}>empty</K>, { pop: true }],
      ]} />
      <At x={960} y={670}><Reveal text="Not three facts, but one." at={c("Not three facts, but one")} size={60} color={CHALK} speed={0.05} /></At>
    </AbsoluteFill>
  );
};

export const Body: React.FC = () => {
  const c = useCue();
  const order: [string, keyof typeof M, React.ReactNode][] = [
    ["Close your eyes and picture energy", "ember", <PictureScene />],
    ["If you know some physics, the feeling is even stronger", "indigo", <ConservedScene />],
    ["Physics itself does not treat it so", "gold", <BlocksScene />],
    ["Then Feynman says it plainly", "deep", <WordsScene />],
    ["Three more facts point the same way", "jade", <FactsScene />],
    ["Light a match", "ember", <MatchScene />],
    ["Energy is not alone", "indigo", <RelationsScene />],
    ["This is very close to the Middle Way", "deep", <MiddleScene />],
    ["Then is there nothing at all", "night", <NothingScene />],
    ["Here science and the Middle Way part", "jade", <WaveScene />],
    ["Two finer points will matter later", "indigo", <AmpScene />],
    ["Physics looked for the essence and found it lacking", "gold", <StoreScene />],
    ["The Middle Way sees the same openness", "deep", <BackstageScene />],
    ["Try this", "night", <CarScene />],
    ["This matters more than it seems", "indigo", <ExtremesScene />],
    ["The deepest point is about cause and effect", "gold", <CauseScene />],
    ["Two cautions belong here", "jade", <CautionScene />],
    ["Which brings me to the last step", "ember", <NegationScene />],
    ["So what does the Middle Way add", "indigo", <TruthsScene />],
    ["gave three checks for a sound convention", "gold", <ChecksScene />],
    ["Second, we look again at what arising, causes and conditions really are", "jade", <FormationScene />],
    ["Third, the solidity is explained, not fought", "ember", <SolidScene />],
    ["Science has found that no essence can be pinned down", "night", <EndScene />],
  ];
  const moods: Mood[] = [];
  order.forEach(([cue, k], i) => {
    const s = i ? c(cue, 0.6) : 0;
    const next = i + 1 < order.length ? c(order[i + 1][0], 0.6) : s + 9999;
    moods.push({ t: s + (i ? 1.2 : 0), ...M[k] }, { t: next - 0.3, ...M[k] });
  });
  return (
    <AbsoluteFill>
      <Background moods={moods} />
      <Bokeh />
      {order.map(([cue, , node], i) => {
        const from = i ? c(cue, 0.5) : 0;
        const to = i + 1 < order.length ? c(order[i + 1][0], 0.9) : 1e9;
        return <Scene key={i} from={Math.max(0, from)} to={to}>{node}</Scene>;
      })}
    </AbsoluteFill>
  );
};
