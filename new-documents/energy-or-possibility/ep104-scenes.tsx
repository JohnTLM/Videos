// Anatta to Emptiness, Bonus: Is Energy or Possibility the Substrate? Part 2: Limitless, Before, and the Pool. Episode 104.
// (EBooks Bonus Articles/isnt-energy-the-substrate, expanded 12 Dec 2026.)
// Arc: is emptiness limitless potential? -> the AI's answer, a cap -> the owner's answer: nothing capped, nothing held
// -> two things apart: no restriction from a nature / specificity is not a limit -> why not "potential"
// -> what is before measurement: Bohr, Barad (the cut, the pen), Rovelli -> the same shape -> named together
// -> is the pool necessary: what Hilbert space counts, three habits, done without -> emptiness the same way
// -> the multiverse, the store filled -> realms -> a sound -> end.
// Stance: nothing is drawn as a ground; a store, cap or something-there-first is drawn only to be struck.
// Cue phrases avoid respelled names (Nagarjuna, svabhava, Dzogchen, Aage) and hyphenated, quoted or numeric words.
import React from "react";
import { AbsoluteFill } from "remotion";
import {
  At, Background, Bokeh, Chip, CHALK, DIM, DrawPath, GOLD, GREEN, Glow, ICE, Mood, Reveal,
  Scene, Strike, TEAL, VIOLET, WARM, pop, ramp, useCue, useT,
} from "../lib";

// Copied verbatim from the script, in narration order. No respelled words inside.
export const PHRASES = [
  // open
  "If nothing has a fixed nature, is emptiness a limitless potential", "It is a natural thought",
  "An electron is not a particle or a wave by itself", "A sound is not loud or soft by itself",
  "A person is not good or bad by itself", "Change the meeting, and something else appears",
  "what appears seems to have no limit", "And physics seems to agree", "spread through an abstract space",
  "One reading even says that all of them happen, in many worlds",
  // the AI
  "I once asked an AI about this", "It answered that the openness is not unlimited",
  "are exactly as open as their conditions allow, and no more", "That sounds careful", "But it is loose",
  "It pictures openness as an amount, and conditions as a cap on it", "My answer is simple",
  "If any restriction were placed, even in the smallest sense, it would be inherent", "It could not be otherwise",
  "And then appearing would be impossible", "Nothing is capped, because nothing is held",
  // two things
  "Two quite different things are hiding in the word", "We have to keep them apart",
  "The first is restriction from the side of a nature", "There is none", "Not even the smallest",
  "A restriction would have to belong to the thing itself", "This, and only this", "If anything had it, it would be fixed",
  "And a fixed thing could not arise, change, or meet anything", "the world would be frozen",
  "Open with no exception at all", "And a thing with its own nature could not appear at all",
  "The second is the specificity of what appears", "This sound, here, from these conditions, and not some other",
  "Salt dissolves in water and not in oil", "A seed becomes this sprout, and not an oak",
  "This is not a restriction placed on that openness", "It is dependent arising itself",
  "No fence stands around the salt, or the seed", "are empty too", "They are not walls",
  // potential
  "So why not call it", "Because the word quietly turns an absence into a presence", "is an absence",
  "It says only that no", "sounds like a presence", "Something vast, full of possibilities, out of which things come",
  "That something would have its own contents and its own edges", "The very thing the looking removed",
  "That is why the Middle Way does not lift the lack out into a ground", "unobstructed, is the better word",
  "It says only that nothing stands in the way",
  // before: question
  "Now the physicist's question", "What is the system before it is measured",
  "something must be holding all the outcomes beforehand", "Three thinkers come closest to the Middle Way here",
  "still keeps one thing there first",
  // Bohr
  "Niels Bohr refused the question", "For him, a result is not a property of the electron alone",
  "It belongs to the whole arrangement", "The source, the slits, the screen, the clock",
  "Change the arrangement, and a different result appears", "remembered him saying", "there is no quantum world",
  "There is only an abstract quantum physical description", "Before measurement, then, nothing can be described",
  "That is very close to the refusal of", "But I part from him in two places",
  "First, Bohr kept the instruments", "outside the questioning", "The Middle Way questions them too",
  "The apparatus, the concepts and the physicist are named and singled out",
  "Second, in Bohr's sentences", "It is the thing that meets the instrument", "He will not say what it is",
  "Yet it is there first", "Undescribed, beyond knowing, waiting behind the result", "in its quietest form",
  // Barad
  "Karen Barad, a physicist turned philosopher, goes further", "She says things do not exist first and then relate",
  "relata do not preexist relations", "Within an experiment, a cut is made", "This is the object", "That is the instrument",
  "The cut is not found in nature beforehand", "It is enacted",
  "Move the cut, and a different object and a different instrument appear",
  // pen
  "You can feel this yourself", "Hold a pen and write", "Where do you feel the paper", "Not in your fingers",
  "At the tip of the pen", "The pen has become part of the hand", "Now stop, and look at the pen", "It is an object again",
  "Nothing was added or taken away", "The cut moved", "This is very close to how the Middle Way sees naming",
  "Object and instrument are picked out together",
  // before the cut
  "So what is there before the cut", "For Barad, nothing determinate at all", "And there I part",
  "An indeterminate something, waiting to be made definite, is still a something",
  "A thing without its characteristics, waiting to receive them, is never found",
  "And Barad makes the relating itself what the world most basically is", "Then the relating becomes the new ground",
  // Rovelli
  "Carlo Rovelli goes furthest of the three", "a property has a value only relative to another system",
  "there is simply no fact about it, relative to me", "Not hidden", "Not waiting", "Just no fact, yet",
  "and he says that emptiness itself is empty", "That is the right step",
  "whether the net of relations is let go as well", "the net becomes the new fabric",
  // answer
  "So what is there before", "Not a hidden something", "And not a blank either", "The words differ",
  "An atomic object beyond description", "An indeterminate something", "A net of relations", "But the shape is the same",
  "Something is there before the relating, and the relating then makes it definite",
  "would restrict appearing from its own side", "It would be one more",
  "asked about someone who is there first, before seeing and hearing", "is that one known and named",
  "The system before measurement is known only through measurements", "Apart from them, by what is it named",
  "and the measurement are named together", "System, apparatus, wave, observer and outcome are singled out together",
  "None of them comes first", "Think of the passing car again", "Nothing was found waiting",
  // pool: what
  "Then why does the pool of possibilities seem necessary at all", "And what is it",
  "Hilbert space keeps count of how the answers to different questions fit together",
  "You can ask a system many questions", "Some cannot be asked together",
  "So physics needs a way to say how often each answer comes up", "That is what Hilbert space does",
  "It is a summary of relations between arrangements and their results", "Not a container of outcomes",
  // habits
  "Three habits turn this bookkeeping into a pool", "The first habit says it must come from somewhere",
  "That is arising from itself", "The second habit takes the symbol for a thing",
  "So it looks like something that exists before the measurement", "The third habit turns",
  "it becomes a store of coulds, kept somewhere", "None of these is required by the physics",
  "They are the mind that looks for substance, adding a floor",
  // done without
  "In fact physics has shown it can do without the pool", "used only what can be observed", "No wave behind it at all",
  "several physicists rebuilt the whole of quantum theory", "The mathematics came out of the relations",
  "Nothing had to be put underneath", "Rovelli keeps no state of the world at all",
  "Others read the wave as an agent's tool for betting well", "or start from processes and how they join",
  "Each keeps the same predictions", "None needs a pool", "What is dropped is not the mathematics",
  "It is the ground reading of it", "Hilbert space is still used every day", "It just needs nothing beneath it",
  // emptiness same way
  "Emptiness works the same way", "It is the nature of appearances, not a pool behind them",
  "It is a description, not a source", "A formula could even be written for how things depend",
  "it would be precise and reliable", "And in this case, there is no more ground",
  "The line not to cross is the same in both", "the wave is what is really there, and the clicks are its surface",
  "emptiness is what is really there, and appearances come out of it",
  "Both turn a description of how things work into a thing behind them", "Emptiness is not a producer, and not a ground",
  // multiverse
  "Last, the multiverse", "says the wave never collapses", "Every outcome that is allowed happens, each in its own branch",
  "If emptiness were a limitless potential, this would seem to make it actual", "It is the opposite",
  "is one of the most fixed pictures in physics", "One universal state, one law, every branch settled in advance",
  "That is a ground", "The old school held that every effect lies hidden in its cause",
  "makes every effect actual, each in its branch", "Either way, the possibilities are housed somewhere, all at once",
  "It is the store, filled", "And it is not even everything",
  "An outcome it gives no weight to happens in no branch at all",
  "Emptiness says something else", "Simply, nothing is fixed", "There is no stock of worlds, actual or waiting",
  "There is this appearing, from these conditions, and nothing behind it",
  "Buddhism speaks of many realms too", "with nothing given, is not a multiverse", "A multiverse starts from a given",
  "The realms do not split off from anything", "No world is given first for them to branch from",
  "They arise together with the beings whose senses enact them", "Nothing more basic lies beneath them",
  "the closer friend is not many worlds", "one world of relative facts",
  // end
  "Listen to a sound", "It is just this sound, vivid and exact", "No limit is found in it", "No store is found behind it",
  "Its being exactly this is not a cage", "And its openness is not a reservoir", "It works", "And what works is found empty",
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

/** Visible between a and b (fade in and out). */
const between2 = (t: number, a: number, b: number) => Math.min(ramp(t, a, 0.6), 1 - ramp(t, b, 0.6));

/** A jar of "openness" with a lid clamped on: the AI's picture of a capped amount. Struck later. */
const CappedJar: React.FC<{ p: number; fill: number }> = ({ p, fill }) => (
  <svg width={260} height={300} viewBox="0 0 260 300" style={{ overflow: "visible" }}>
    <DrawPath d="M50 60 L50 280 L210 280 L210 60" p={p} color={ICE} width={5} len={600} />
    <rect x={54} y={280 - 210 * fill} width={152} height={210 * fill} fill={TEAL} opacity={0.35 * p} />
    <rect x={36} y={38} width={188} height={22} rx={6} fill={WARM} opacity={p} />
    <text x={130} y={24} fill={WARM} fontSize={24} textAnchor="middle" opacity={p}>conditions = cap</text>
  </svg>
);
/** Bohr's arrangement: source, slits, screen, clock, drawn as one whole. */
const Arrangement: React.FC<{ p: number; n: number; hidden: number }> = ({ p, n, hidden }) => (
  <svg width={1000} height={300} viewBox="0 0 1000 300" style={{ overflow: "visible" }}>
    <g opacity={p * ramp(n, 0, 0.5)}><rect x={20} y={110} width={110} height={80} rx={12} fill="none" stroke={TEAL} strokeWidth={5} /><text x={75} y={230} fill={CHALK} fontSize={24} textAnchor="middle">source</text></g>
    <g opacity={p * ramp(n, 1, 0.5)}><DrawPath d="M360 20 L360 120 M360 140 L360 160 M360 180 L360 280" p={1} color={CHALK} width={8} len={300} /><text x={360} y={310} fill={CHALK} fontSize={24} textAnchor="middle">slits</text></g>
    <g opacity={p * ramp(n, 2, 0.5)}><DrawPath d="M640 10 L640 290" p={1} color={ICE} width={12} len={280} /><text x={640} y={322} fill={CHALK} fontSize={24} textAnchor="middle">screen</text></g>
    <g opacity={p * ramp(n, 3, 0.5)}><circle cx={880} cy={150} r={56} fill="none" stroke={GOLD} strokeWidth={5} /><line x1={880} y1={150} x2={880} y2={110} stroke={GOLD} strokeWidth={5} /><line x1={880} y1={150} x2={910} y2={160} stroke={GOLD} strokeWidth={5} /><text x={880} y={240} fill={CHALK} fontSize={24} textAnchor="middle">clock</text></g>
    <rect x={0} y={0} width={1000} height={300} rx={26} fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="12 10" opacity={p * ramp(n, 4, 0.6)} />
    <g opacity={hidden}><circle cx={200} cy={150} r={28} fill="none" stroke={DIM} strokeWidth={4} strokeDasharray="6 6" /><text x={200} y={100} fill={DIM} fontSize={26} textAnchor="middle">?</text></g>
  </svg>
);
/** A hand holding a pen; `cut` 0 = felt at the pen tip (the pen is part of the hand), 1 = the pen looked at as an object. */
const PenCut: React.FC<{ p: number; cut: number; t: number }> = ({ p, cut, t }) => {
  const cx = 300 + 170 * (1 - cut);
  return (
    <svg width={760} height={360} viewBox="0 0 760 360" style={{ overflow: "visible", opacity: p }}>
      <DrawPath d="M20 320 L740 320" p={1} color={DIM} width={3} len={720} />
      <path d="M60 140 Q120 90 220 120 L300 160 Q320 180 300 196 L200 210 Q110 220 60 190 Z" fill="rgba(20,20,40,0.85)" stroke={CHALK} strokeWidth={5} />
      <line x1={250} y1={160} x2={470 + 4 * Math.sin(t * 6) * (1 - cut)} y2={314} stroke={GOLD} strokeWidth={10} strokeLinecap="round" />
      <line x1={cx} y1={30} x2={cx} y2={340} stroke={VIOLET} strokeWidth={4} strokeDasharray="14 10" />
      <text x={cx} y={20} fill={VIOLET} fontSize={26} textAnchor="middle">the cut</text>
      <circle cx={470} cy={316} r={14 * (1 - cut)} fill={TEAL} opacity={0.8} />
    </svg>
  );
};
/** A net of relations: nodes and links. `solid` thickens it into a fabric (to be questioned). */
const Net: React.FC<{ p: number; solid: number }> = ({ p, solid }) => {
  const nodes = Array.from({ length: 12 }, (_, i) => [80 + (i % 4) * 150 + (i % 2) * 30, 60 + Math.floor(i / 4) * 110]);
  const links: [number, number][] = [];
  nodes.forEach((_, i) => { if (i % 4 < 3) links.push([i, i + 1]); if (i < 8) links.push([i, i + 4]); if (i % 4 < 3 && i < 8) links.push([i, i + 5]); });
  return (
    <svg width={640} height={320} viewBox="0 0 640 320" style={{ overflow: "visible", opacity: p }}>
      <rect x={40} y={20} width={600} height={290} rx={20} fill={WARM} opacity={0.18 * solid} />
      {links.map(([a, b], i) => <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke={TEAL} strokeWidth={3 + 5 * solid} opacity={0.7} />)}
      {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={10} fill={GOLD} />)}
    </svg>
  );
};
/** A table of questions: rows of ways of asking, columns of answers, filled with how often each comes up. */
const Ledger2: React.FC<{ p: number; n: number }> = ({ p, n }) => {
  const rows = ["position", "momentum", "spin, this way", "spin, that way"];
  return (
    <div style={{ opacity: p, display: "flex", flexDirection: "column", gap: 12 }}>
      {rows.map((r, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 18, opacity: ramp(n, i * 0.5, 0.4) }}>
          <div style={{ width: 260, textAlign: "right" }}><Wd c={CHALK} s={26}>{r}</Wd></div>
          {[0.2, 0.5, 0.3].map((v, k) => {
            const w = 30 + 140 * (((i * 7 + k * 3) % 10) / 10);
            return <div key={k} style={{ width: 170, height: 22, borderRadius: 11, background: "rgba(255,255,255,0.08)" }}>
              <div style={{ width: w, height: 22, borderRadius: 11, background: k === 1 ? GOLD : VIOLET, opacity: 0.8 }} /></div>;
          })}
        </div>
      ))}
    </div>
  );
};
/** Branching tree of worlds, all grown from one trunk (the universal state). */
const Branches: React.FC<{ p: number; t: number }> = ({ p, t }) => {
  const segs: string[] = [];
  const grow = (x: number, y: number, a: number, len: number, d: number) => {
    if (d > 4) return;
    const x2 = x + len * Math.sin(a), y2 = y - len * Math.cos(a);
    segs.push(`M${x} ${y} L${x2} ${y2}`);
    grow(x2, y2, a - 0.45, len * 0.72, d + 1); grow(x2, y2, a + 0.45, len * 0.72, d + 1);
  };
  grow(320, 360, 0, 110, 0);
  return (
    <svg width={640} height={380} viewBox="0 0 640 380" style={{ overflow: "visible" }}>
      {segs.map((d, i) => <DrawPath key={i} d={d} p={ramp(p * 5, Math.log2(i + 1), 1)} color={i === 0 ? GOLD : VIOLET} width={i === 0 ? 9 : 4} len={120} />)}
      <circle cx={320} cy={360} r={16} fill={GOLD} opacity={p} style={{ filter: `drop-shadow(0 0 ${10 + 4 * Math.sin(t * 2)}px ${GOLD})` }} />
    </svg>
  );
};
/** Sound rings from one point: just this sound. */
const SoundRings: React.FC<{ p: number; t: number }> = ({ p, t }) => (
  <svg width={600} height={360} viewBox="-300 -180 600 360" style={{ overflow: "visible" }}>
    {[0, 1, 2, 3].map((i) => {
      const r = 30 + ((t * 60 + i * 60) % 240);
      return <circle key={i} cx={0} cy={0} r={r} fill="none" stroke={TEAL} strokeWidth={4} opacity={p * Math.max(0, 1 - r / 260)} />;
    })}
    <circle cx={0} cy={0} r={12} fill={GOLD} opacity={p} />
  </svg>
);

// ---------------------------------------------------------------- scenes
const OpenScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["If nothing has a fixed nature, is emptiness a limitless potential", 960, 130, <Wd c={GOLD} s={46} serif>Is emptiness a limitless potential?</Wd>, { pop: true }],
        ["An electron is not a particle or a wave by itself", 400, 300, <K c={TEAL} s={28}>electron: particle? wave?</K>, { pop: true, until: "And physics seems to agree" }],
        ["A sound is not loud or soft by itself", 960, 300, <K c={ICE} s={28}>sound: loud? soft?</K>, { pop: true, until: "And physics seems to agree" }],
        ["A person is not good or bad by itself", 1520, 300, <K c={WARM} s={28}>person: good? bad?</K>, { pop: true, until: "And physics seems to agree" }],
        ["Change the meeting, and something else appears", 960, 440, <Wd c={CHALK} s={36} serif>change the meeting: something else appears</Wd>, { until: "And physics seems to agree" }],
        ["what appears seems to have no limit", 960, 540, <Wd c={GOLD} s={32}>…no limit?</Wd>, { until: "And physics seems to agree" }],
        ["And physics seems to agree", 960, 240, <Wd c={CHALK} s={34}>physics seems to agree</Wd>],
        ["spread through an abstract space", 640, 700, <Wd c={VIOLET} s={28}>a wave of possibilities</Wd>],
        ["One reading even says that all of them happen, in many worlds", 1380, 700, <K c={VIOLET} s={28}>all of them happen, in many worlds</K>, { pop: true }],
      ]} />
      <At x={760} y={480} o={ramp(t, c("And physics seems to agree"), 0.8)}><PossCloud p={1} t={t} /></At>
    </AbsoluteFill>
  );
};

const AIScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const cap = "It pictures openness as an amount, and conditions as a cap on it";
  return (
    <AbsoluteFill>
      <Items items={[
        ["I once asked an AI about this", 960, 110, <Wd c={DIM} s={32}>I once asked an AI</Wd>, { until: "My answer is simple" }],
        ["It answered that the openness is not unlimited", 960, 190, <Box c={DIM} w={820} title="“the openness is not unlimited”" sub="as open as conditions allow, and no more" ts={32} />, { until: "My answer is simple" }],
        ["That sounds careful", 600, 330, <K c={CHALK} s={28}>sounds careful</K>, { pop: true, until: "My answer is simple" }],
        ["But it is loose", 1320, 330, <K c={WARM} s={28}>but loose</K>, { pop: true, until: "My answer is simple" }],
        [cap, 1300, 580, <Wd c={WARM} s={28}>openness as an amount, conditions as a cap</Wd>, { until: "My answer is simple" }],
        ["My answer is simple", 960, 150, <Wd c={GOLD} s={44} serif>My answer</Wd>, { pop: true }],
        ["If any restriction were placed, even in the smallest sense, it would be inherent", 960, 300, <Wd c={CHALK} s={32}>any restriction, even the smallest → inherent</Wd>],
        ["It could not be otherwise", 960, 380, <Wd c={WARM} s={30}>it could not be otherwise</Wd>],
        ["And then appearing would be impossible", 960, 460, <Wd c={WARM} s={30}>and nothing could appear</Wd>],
      ]} />
      <At x={620} y={600} o={between2(t, c(cap), c("My answer is simple"))}><CappedJar p={1} fill={0.6} /></At>
      <At x={960} y={660}><Reveal text="Nothing is capped, because nothing is held." at={c("Nothing is capped, because nothing is held")} size={52} color={GOLD} speed={0.05} /></At>
    </AbsoluteFill>
  );
};

const TwoScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["Two quite different things are hiding in the word", 960, 90, <Wd c={CHALK} s={38} serif>Two things in the word “limitless”</Wd>],
        ["The first is restriction from the side of a nature", 500, 190, <Box c={TEAL} w={640} title="restriction from a nature" ts={32} />],
        ["There is none", 500, 300, <K c={GREEN} s={30}>none, not even the smallest</K>, { pop: true }],
        ["This, and only this", 500, 390, <SK c={DIM} s={28} strikeAt={c("This, and only this") + 1.6}>this, and only this</SK>],
        ["And a fixed thing could not arise, change, or meet anything", 500, 480, <Wd c={WARM} s={26}>a fixed thing could not arise, change or meet</Wd>],
        ["the world would be frozen", 500, 550, <Wd c={ICE} s={28}>the world would be frozen</Wd>],
        ["Open with no exception at all", 500, 650, <Wd c={GOLD} s={32} serif>open, with no exception at all</Wd>],
        ["The second is the specificity of what appears", 1420, 190, <Box c={GOLD} w={640} title="the specificity of what appears" ts={32} />],
        ["This sound, here, from these conditions, and not some other", 1420, 290, <Wd c={CHALK} s={26}>this sound, here, from these conditions</Wd>],
        ["This is not a restriction placed on that openness", 1420, 600, <SK c={DIM} s={26} strikeAt={c("This is not a restriction placed on that openness") + 1.8}>a restriction on the openness</SK>],
        ["It is dependent arising itself", 1420, 660, <K c={GREEN} s={28}>dependent arising itself</K>, { pop: true }],
        ["No fence stands around the salt, or the seed", 1420, 730, <Wd c={CHALK} s={26}>no fence around the salt or the seed</Wd>],
        ["They are not walls", 1420, 790, <Wd c={TEAL} s={28} serif>conditions are empty too: not walls</Wd>],
      ]} />
      <At x={1290} y={450} o={ramp(t, c("Salt dissolves in water and not in oil"), 0.6)}><SaltWater p={1} mix={ramp(t, c("Salt dissolves in water and not in oil") + 0.6, 2)} /></At>
      <At x={1560} y={450} o={ramp(t, c("A seed becomes this sprout, and not an oak"), 0.6)}><SeedSprout p={1} sprout={ramp(t, c("A seed becomes this sprout, and not an oak") + 0.5, 1.5)} /></At>
    </AbsoluteFill>
  );
};

const PotentialScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const vast = "Something vast, full of possibilities, out of which things come";
  return (
    <AbsoluteFill>
      <Items items={[
        ["So why not call it", 960, 100, <Wd c={CHALK} s={40} serif>Why not “potential”?</Wd>],
        ["Because the word quietly turns an absence into a presence", 960, 180, <Wd c={WARM} s={30}>it turns an absence into a presence</Wd>],
        ["is an absence", 500, 300, <K c={TEAL} s={30}>nothing is fixed: an absence</K>, { pop: true }],
        ["sounds like a presence", 1420, 300, <K c={WARM} s={30}>limitless potential: a presence</K>, { pop: true }],
        ["That something would have its own contents and its own edges", 1420, 700, <Wd c={WARM} s={26}>its own contents, its own edges</Wd>],
        ["The very thing the looking removed", 1420, 770, <SK c={DIM} s={28} strikeAt={c("The very thing the looking removed") + 1.4}>one more own-nature</SK>],
        ["That is why the Middle Way does not lift the lack out into a ground", 500, 520, <Wd c={CHALK} s={26}>the lack is not lifted into a ground</Wd>],
        ["unobstructed, is the better word", 500, 620, <Wd c={GOLD} s={48} serif>unobstructed</Wd>, { pop: true }],
        ["It says only that nothing stands in the way", 500, 720, <Wd c={TEAL} s={28}>nothing stands in the way</Wd>],
      ]} />
      <At x={1420} y={500} o={ramp(t, c(vast), 0.8) * 0.9}><div style={{ width: 380, height: 260, borderRadius: "50%", border: `3px dashed ${WARM}`, background: "rgba(160,110,45,0.15)" }} /></At>
      <At x={1420} y={500} o={ramp(t, c(vast), 0.8)}><Wd c={WARM} s={26}>a vast store?</Wd></At>
    </AbsoluteFill>
  );
};

const QuestionScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["Now the physicist's question", 960, 140, <Wd c={CHALK} s={36}>the physicist’s question</Wd>],
        ["What is the system before it is measured", 960, 230, <Wd c={GOLD} s={50} serif>What is there before measurement?</Wd>, { pop: true }],
        ["something must be holding all the outcomes beforehand", 960, 560, <Wd c={WARM} s={30}>“something must hold the outcomes beforehand”</Wd>],
        ["Three thinkers come closest to the Middle Way here", 960, 680, <div style={{ display: "flex", gap: 30 }}>
          {["Bohr", "Barad", "Rovelli"].map((w, i) => <K key={i} c={[TEAL, VIOLET, GOLD][i]} s={32}>{w}</K>)}</div>, { pop: true }],
        ["still keeps one thing there first", 960, 780, <Wd c={DIM} s={28}>each still keeps one thing there first</Wd>],
      ]} />
      <At x={760} y={400} o={ramp(t, c("What is the system before it is measured"), 0.8) * 0.8}><PossCloud p={1} t={t} /></At>
    </AbsoluteFill>
  );
};

const BohrScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const two = "But I part from him in two places";
  return (
    <AbsoluteFill>
      <Items items={[
        ["Niels Bohr refused the question", 960, 90, <Wd c={TEAL} s={42} serif>Niels Bohr</Wd>, { pop: true }],
        ["For him, a result is not a property of the electron alone", 960, 160, <Wd c={CHALK} s={28}>not a property of the electron alone</Wd>, { until: two }],
        ["It belongs to the whole arrangement", 960, 220, <Wd c={GOLD} s={30}>it belongs to the whole arrangement</Wd>, { until: two }],
        ["there is no quantum world", 960, 640, <Wd c={CHALK} s={30} serif>“There is no quantum world.</Wd>, { until: two }],
        ["There is only an abstract quantum physical description", 960, 700, <Wd c={CHALK} s={30} serif>There is only an abstract quantum physical description.”</Wd>, { until: two }],
        ["Before measurement, then, nothing can be described", 960, 790, <K c={GREEN} s={30}>before measurement: nothing described</K>, { pop: true, until: two }],
        [two, 960, 160, <Wd c={WARM} s={32}>where I part: two places</Wd>],
        ["First, Bohr kept the instruments", 500, 640, <Wd c={CHALK} s={26}>1 · instruments and concepts kept outside</Wd>],
        ["The Middle Way questions them too", 500, 700, <Wd c={TEAL} s={26}>the Middle Way questions them too</Wd>],
        ["Second, in Bohr's sentences", 1420, 640, <Wd c={CHALK} s={26}>2 · “the atomic object” stays</Wd>],
        ["Yet it is there first", 1420, 700, <SK c={DIM} s={26} strikeAt={c("in its quietest form") + 0.4}>something there first</SK>],
        ["Undescribed, beyond knowing, waiting behind the result", 1420, 770, <Wd c={WARM} s={24}>undescribed, beyond knowing, waiting</Wd>],
      ]} />
      <At x={960} y={420}><Arrangement p={ramp(t, c("It belongs to the whole arrangement"), 0.6)}
        n={ramp(t, c("The source, the slits, the screen, the clock"), 3.2) * 4 + ramp(t, c("Change the arrangement, and a different result appears"), 0.8)}
        hidden={ramp(t, c("Second, in Bohr's sentences"), 0.8)} /></At>
    </AbsoluteFill>
  );
};

const BaradScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const move = "Move the cut, and a different object and a different instrument appear";
  const pen = "You can feel this yourself";
  const cut = ramp(t, c("Now stop, and look at the pen"), 1.2) * (1 - ramp(t, c(move), 0.6) * 0) ;
  return (
    <AbsoluteFill>
      <Items items={[
        ["Karen Barad, a physicist turned philosopher, goes further", 960, 90, <Wd c={VIOLET} s={42} serif>Karen Barad</Wd>, { pop: true }],
        ["She says things do not exist first and then relate", 960, 160, <Wd c={CHALK} s={28}>things do not exist first, then relate</Wd>, { until: pen }],
        ["relata do not preexist relations", 960, 220, <Wd c={GOLD} s={30} serif>“relata do not preexist relations”</Wd>, { until: pen }],
        ["Within an experiment, a cut is made", 960, 340, <K c={VIOLET} s={30}>a cut is made</K>, { pop: true, until: pen }],
        ["This is the object", 640, 460, <K c={TEAL} s={28}>object</K>, { pop: true, until: pen }],
        ["That is the instrument", 1280, 460, <K c={GOLD} s={28}>instrument</K>, { pop: true, until: pen }],
        ["The cut is not found in nature beforehand", 960, 580, <Wd c={CHALK} s={28}>not found beforehand</Wd>, { until: pen }],
        ["It is enacted", 960, 650, <Wd c={VIOLET} s={34} serif>enacted</Wd>, { until: pen }],
        [move, 960, 740, <Wd c={TEAL} s={26}>move the cut: a different object, a different instrument</Wd>, { until: pen }],
        [pen, 960, 160, <Wd c={CHALK} s={32}>feel it yourself</Wd>],
        ["Where do you feel the paper", 1500, 300, <Wd c={CHALK} s={28}>where is the paper felt?</Wd>],
        ["At the tip of the pen", 1500, 360, <K c={TEAL} s={28}>at the tip of the pen</K>, { pop: true }],
        ["The pen has become part of the hand", 1500, 430, <Wd c={GOLD} s={26}>the pen is part of the hand</Wd>, { until: "Now stop, and look at the pen" }],
        ["It is an object again", 1500, 430, <Wd c={GOLD} s={26}>the pen is an object again</Wd>],
        ["The cut moved", 1500, 520, <Wd c={VIOLET} s={40} serif>The cut moved.</Wd>, { pop: true }],
        ["Object and instrument are picked out together", 960, 790, <Wd c={TEAL} s={30} serif>object and instrument: picked out together</Wd>],
      ]} />
      <At x={700} y={480} o={ramp(t, c("Hold a pen and write"), 0.8)}><PenCut p={1} cut={cut} t={t} /></At>
    </AbsoluteFill>
  );
};

const BeforeCutScene: React.FC = () => {
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["So what is there before the cut", 960, 130, <Wd c={CHALK} s={42} serif>Before the cut?</Wd>],
        ["For Barad, nothing determinate at all", 960, 230, <K c={VIOLET} s={30}>Barad: nothing determinate</K>, { pop: true }],
        ["And there I part", 960, 330, <Wd c={WARM} s={32}>and there I part</Wd>],
        ["An indeterminate something, waiting to be made definite, is still a something", 960, 430, <SK c={DIM} s={28} strikeAt={c("An indeterminate something, waiting to be made definite, is still a something") + 3.6}>an indeterminate something, waiting</SK>],
        ["A thing without its characteristics, waiting to receive them, is never found", 960, 520, <Wd c={TEAL} s={28}>a thing without its characteristics is never found</Wd>],
        ["And Barad makes the relating itself what the world most basically is", 960, 630, <K c={WARM} s={28}>relating, made what the world basically is</K>],
        ["Then the relating becomes the new ground", 960, 720, <SK c={DIM} s={28} strikeAt={c("Then the relating becomes the new ground") + 1.6}>the new ground</SK>],
      ]} />
    </AbsoluteFill>
  );
};

const RovelliScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const fab = "the net becomes the new fabric";
  return (
    <AbsoluteFill>
      <Items items={[
        ["Carlo Rovelli goes furthest of the three", 960, 90, <Wd c={GOLD} s={42} serif>Carlo Rovelli</Wd>, { pop: true }],
        ["a property has a value only relative to another system", 960, 160, <Wd c={CHALK} s={28}>a value only relative to another system</Wd>],
        ["there is simply no fact about it, relative to me", 500, 300, <Wd c={TEAL} s={30}>before we meet: no fact, relative to me</Wd>],
        ["Not hidden", 340, 400, <SK c={DIM} s={28} strikeAt={c("Not hidden") + 0.6}>hidden</SK>],
        ["Not waiting", 620, 400, <SK c={DIM} s={28} strikeAt={c("Not waiting") + 0.6}>waiting</SK>],
        ["Just no fact, yet", 500, 490, <K c={GREEN} s={30}>just no fact, yet</K>, { pop: true }],
        ["and he says that emptiness itself is empty", 500, 620, <Wd c={VIOLET} s={30} serif>emptiness itself is empty</Wd>],
        ["That is the right step", 500, 700, <K c={GREEN} s={28}>the right step</K>, { pop: true }],
        ["whether the net of relations is let go as well", 1420, 660, <Wd c={CHALK} s={28}>is the net let go as well?</Wd>],
        [fab, 1420, 740, <SK c={DIM} s={28} strikeAt={c(fab) + 1.4}>the net as the new fabric</SK>],
      ]} />
      <At x={1420} y={420} o={ramp(t, c("a property has a value only relative to another system"), 0.8)}><Net p={1} solid={ramp(t, c(fab), 1.2)} /></At>
    </AbsoluteFill>
  );
};

const AnswerScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const nag = "asked about someone who is there first, before seeing and hearing";
  return (
    <AbsoluteFill>
      <Items items={[
        ["So what is there before", 960, 90, <Wd c={GOLD} s={44} serif>So what is there before?</Wd>],
        ["Not a hidden something", 640, 170, <SK c={DIM} s={28} strikeAt={c("Not a hidden something") + 1}>a hidden something</SK>],
        ["And not a blank either", 1280, 170, <SK c={DIM} s={28} strikeAt={c("And not a blank either") + 1}>a blank</SK>],
        ["An atomic object beyond description", 420, 290, <K c={TEAL} s={26}>an atomic object</K>, { pop: true, until: nag }],
        ["An indeterminate something", 960, 290, <K c={VIOLET} s={26}>an indeterminate something</K>, { pop: true, until: nag }],
        ["A net of relations", 1500, 290, <K c={GOLD} s={26}>a net of relations</K>, { pop: true, until: nag }],
        ["But the shape is the same", 960, 400, <Wd c={CHALK} s={34} serif>the same shape</Wd>, { until: nag }],
        ["Something is there before the relating, and the relating then makes it definite", 960, 480, <Wd c={WARM} s={28}>something first, then made definite</Wd>, { until: nag }],
        ["It would be one more", 960, 570, <SK c={DIM} s={28} strikeAt={c("It would be one more") + 1.2}>one more own-nature</SK>, { until: nag }],
        [nag, 960, 300, <Wd c={CHALK} s={28}>someone there first, before seeing and hearing</Wd>],
        ["is that one known and named", 960, 370, <Wd c={TEAL} s={32} serif>by what is that one known and named?</Wd>],
        ["The system before measurement is known only through measurements", 960, 460, <Wd c={CHALK} s={28}>the system: known only through measurements</Wd>],
        ["and the measurement are named together", 960, 560, <Wd c={GOLD} s={32} serif>the “before” and the measurement: named together</Wd>],
        ["System, apparatus, wave, observer and outcome are singled out together", 960, 640, <div style={{ display: "flex", gap: 14 }}>
          {["system", "apparatus", "wave", "observer", "outcome"].map((w, i) => <K key={i} c={GREEN} s={24}>{w}</K>)}</div>, { pop: true }],
        ["Nothing was found waiting", 960, 760, <Wd c={TEAL} s={30}>nothing was found waiting</Wd>],
      ]} />
      <At x={960} y={720} o={between2(t, c("Think of the passing car again"), c("Nothing was found waiting") + 3) * 0.6} s={0.5}><Car p={1} x={200 + 120 * (t - c("Think of the passing car again"))} ring={0.7} /></At>
    </AbsoluteFill>
  );
};

const PoolScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["Then why does the pool of possibilities seem necessary at all", 960, 100, <Wd c={CHALK} s={40} serif>Is the pool necessary?</Wd>],
        ["And what is it", 960, 170, <Wd c={GOLD} s={30}>and what is it?</Wd>],
        ["Hilbert space keeps count of how the answers to different questions fit together", 960, 250, <K c={VIOLET} s={28}>Hilbert space keeps count</K>, { pop: true }],
        ["Some cannot be asked together", 1530, 420, <Wd c={WARM} s={24}>some cannot be asked together</Wd>],
        ["So physics needs a way to say how often each answer comes up", 1530, 480, <Wd c={CHALK} s={24}>how often each answer comes up</Wd>],
        ["It is a summary of relations between arrangements and their results", 960, 680, <Wd c={TEAL} s={30} serif>a summary of relations</Wd>],
        ["Not a container of outcomes", 960, 760, <SK c={DIM} s={28} strikeAt={c("Not a container of outcomes") + 1.2}>a container of outcomes</SK>],
      ]} />
      <At x={820} y={460}><Ledger2 p={ramp(t, c("You can ask a system many questions"), 0.6)} n={ramp(t, c("You can ask a system many questions"), 3) * 2} /></At>
    </AbsoluteFill>
  );
};

const HabitsScene: React.FC = () => {
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["Three habits turn this bookkeeping into a pool", 960, 110, <Wd c={CHALK} s={40} serif>Three habits</Wd>],
        ["The first habit says it must come from somewhere", 960, 240, <Box c={WARM} w={900} title="it must come from somewhere" sub="arising from itself" ts={30} dashed />],
        ["The second habit takes the symbol for a thing", 960, 400, <Box c={WARM} w={900} title="the symbol taken for a thing" sub="written before, so it seems to exist before" ts={30} dashed />],
        ["The third habit turns", 960, 560, <Box c={WARM} w={900} title="“could” made into a thing" sub="a store of coulds, kept somewhere" ts={30} dashed />],
        ["None of these is required by the physics", 960, 700, <K c={GREEN} s={30}>none is required by the physics</K>, { pop: true }],
        ["They are the mind that looks for substance, adding a floor", 960, 780, <Wd c={WARM} s={28}>the mind that looks for substance, adding a floor</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const WithoutScene: React.FC = () => {
  const c = useCue();
  const ways: [string, string][] = [
    ["used only what can be observed", "Heisenberg: only what is observed"],
    ["several physicists rebuilt the whole of quantum theory", "rebuilt from how preparations and measurements relate"],
    ["Rovelli keeps no state of the world at all", "Rovelli: no state of the world"],
    ["Others read the wave as an agent's tool for betting well", "the wave as a tool for betting well"],
    ["or start from processes and how they join", "processes and how they join"],
  ];
  return (
    <AbsoluteFill>
      <Items items={[
        ["In fact physics has shown it can do without the pool", 960, 100, <Wd c={CHALK} s={38} serif>Physics can do without the pool</Wd>],
        ...ways.map(([cue, w], i) => [cue, 960, 200 + i * 80, <K c={[TEAL, VIOLET, GOLD, ICE, GREEN][i]} s={26}>{w}</K>, { pop: true }] as It),
        ["The mathematics came out of the relations", 1560, 280, <Wd c={TEAL} s={24}>the mathematics comes out of the relations</Wd>, { until: "Each keeps the same predictions" }],
        ["Each keeps the same predictions", 960, 640, <Wd c={CHALK} s={28}>the same predictions · no pool</Wd>],
        ["What is dropped is not the mathematics", 640, 720, <K c={GREEN} s={26}>the mathematics stays</K>, { pop: true }],
        ["It is the ground reading of it", 1280, 720, <SK c={DIM} s={26} strikeAt={c("It is the ground reading of it") + 1}>the ground reading</SK>],
        ["It just needs nothing beneath it", 960, 800, <Wd c={GOLD} s={30} serif>valid and precise, with nothing beneath it</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const SameScene: React.FC = () => {
  const c = useCue();
  const line = "The line not to cross is the same in both";
  return (
    <AbsoluteFill>
      <Items items={[
        ["Emptiness works the same way", 960, 100, <Wd c={GOLD} s={42} serif>Emptiness, the same way</Wd>],
        ["It is the nature of appearances, not a pool behind them", 960, 190, <Wd c={CHALK} s={30}>the nature of appearances, not a pool behind them</Wd>, { until: line }],
        ["It is a description, not a source", 960, 270, <K c={TEAL} s={30}>a description, not a source</K>, { pop: true, until: line }],
        ["A formula could even be written for how things depend", 960, 370, <Wd c={CHALK} s={28}>a formula for how things depend</Wd>, { until: line }],
        ["it would be precise and reliable", 960, 440, <K c={GREEN} s={28}>precise and reliable</K>, { pop: true, until: line }],
        [line, 960, 190, <Wd c={WARM} s={32}>the line not to cross</Wd>],
        ["the wave is what is really there, and the clicks are its surface", 500, 360, <div style={{ position: "relative" }}><Box c={DIM} w={680} title="the wave is what is there" sub="the clicks, its surface" ts={28} dashed /><Strike at={c("Both turn a description of how things work into a thing behind them") + 1.5} /></div>],
        ["emptiness is what is really there, and appearances come out of it", 1420, 360, <div style={{ position: "relative" }}><Box c={DIM} w={680} title="emptiness is what is there" sub="appearances come out of it" ts={28} dashed /><Strike at={c("Both turn a description of how things work into a thing behind them") + 1.8} /></div>],
        ["Emptiness is not a producer, and not a ground", 960, 640, <Wd c={GOLD} s={34} serif>not a producer · not a ground</Wd>],
      ]} />
      <At x={960} y={760}><Reveal text="And in this case, there is no more ground." at={c("And in this case, there is no more ground")} size={40} color={TEAL} speed={0.05} /></At>
    </AbsoluteFill>
  );
};

const MultiScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["Last, the multiverse", 960, 90, <Wd c={CHALK} s={42} serif>The multiverse</Wd>],
        ["Every outcome that is allowed happens, each in its own branch", 1440, 220, <Wd c={VIOLET} s={28}>every allowed outcome, in its own branch</Wd>],
        ["It is the opposite", 1440, 300, <Wd c={WARM} s={34} serif>It is the opposite.</Wd>, { pop: true }],
        ["One universal state, one law, every branch settled in advance", 1440, 390, <K c={WARM} s={26}>one state · one law · settled in advance</K>],
        ["That is a ground", 1440, 470, <SK c={DIM} s={28} strikeAt={c("That is a ground") + 1}>a ground</SK>],
        ["The old school held that every effect lies hidden in its cause", 1440, 560, <Wd c={CHALK} s={24}>old: every effect hidden in its cause</Wd>],
        ["makes every effect actual, each in its branch", 1440, 620, <Wd c={CHALK} s={24}>now: every effect actual, in its branch</Wd>],
        ["It is the store, filled", 1440, 700, <SK c={DIM} s={30} strikeAt={c("It is the store, filled") + 1.2}>the store, filled</SK>],
        ["An outcome it gives no weight to happens in no branch at all", 1440, 790, <Wd c={DIM} s={24}>and not even everything</Wd>],
      ]} />
      <At x={600} y={500}><Branches p={ramp(t, c("says the wave never collapses"), 5)} t={t} /></At>
    </AbsoluteFill>
  );
};

const RealmsScene: React.FC = () => {
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["Emptiness says something else", 960, 110, <Wd c={CHALK} s={40} serif>Emptiness says something else</Wd>],
        ["Simply, nothing is fixed", 960, 200, <K c={GOLD} s={34}>nothing is fixed</K>, { pop: true }],
        ["There is no stock of worlds, actual or waiting", 960, 300, <SK c={DIM} s={28} strikeAt={c("There is no stock of worlds, actual or waiting") + 1.4}>a stock of worlds</SK>],
        ["There is this appearing, from these conditions, and nothing behind it", 960, 380, <Wd c={TEAL} s={30}>this appearing, from these conditions</Wd>],
        ["Buddhism speaks of many realms too", 960, 470, <Wd c={VIOLET} s={34} serif>many realms</Wd>, { until: "They arise together with the beings whose senses enact them" }],
        ["with nothing given, is not a multiverse", 960, 540, <K c={GOLD} s={28}>many dimensions, nothing given: not a multiverse</K>, { pop: true, until: "They arise together with the beings whose senses enact them" }],
        ["A multiverse starts from a given", 960, 620, <SK c={DIM} s={26} strikeAt={c("A multiverse starts from a given") + 2.6}>one given state, branching</SK>, { until: "They arise together with the beings whose senses enact them" }],
        ["No world is given first for them to branch from", 960, 700, <Wd c={TEAL} s={26}>no world given first</Wd>, { until: "They arise together with the beings whose senses enact them" }],
        ["They arise together with the beings whose senses enact them", 960, 580, <Wd c={CHALK} s={28}>arising together with the beings who sense them</Wd>, { d: 0.5 }],
        ["Nothing more basic lies beneath them", 960, 650, <Wd c={TEAL} s={28}>nothing beneath them</Wd>],
        ["one world of relative facts", 960, 760, <K c={GOLD} s={28}>Rovelli: one world of relative facts</K>, { pop: true }],
      ]} />
    </AbsoluteFill>
  );
};

const EndScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <At x={960} y={330}><SoundRings p={ramp(t, c("Listen to a sound"), 1)} t={t} /></At>
      <Items items={[
        ["It is just this sound, vivid and exact", 960, 110, <Wd c={GOLD} s={36} serif>just this sound, vivid and exact</Wd>],
        ["No limit is found in it", 520, 560, <K c={TEAL} s={28}>no limit in it</K>, { pop: true }],
        ["No store is found behind it", 1400, 560, <K c={TEAL} s={28}>no store behind it</K>, { pop: true }],
        ["Its being exactly this is not a cage", 520, 640, <Wd c={CHALK} s={26}>exactly this: not a cage</Wd>],
        ["And its openness is not a reservoir", 1400, 640, <Wd c={CHALK} s={26}>open: not a reservoir</Wd>],
      ]} />
      <At x={960} y={760}><Reveal text="It works. And what works is found empty." at={c("It works")} size={52} color={CHALK} speed={0.05} /></At>
    </AbsoluteFill>
  );
};

export const Body: React.FC = () => {
  const c = useCue();
  const order: [string, keyof typeof M, React.ReactNode][] = [
    ["If nothing has a fixed nature, is emptiness a limitless potential", "indigo", <OpenScene />],
    ["I once asked an AI about this", "night", <AIScene />],
    ["Two quite different things are hiding in the word", "jade", <TwoScene />],
    ["So why not call it", "gold", <PotentialScene />],
    ["Now the physicist's question", "deep", <QuestionScene />],
    ["Niels Bohr refused the question", "indigo", <BohrScene />],
    ["Karen Barad, a physicist turned philosopher, goes further", "ember", <BaradScene />],
    ["So what is there before the cut", "night", <BeforeCutScene />],
    ["Carlo Rovelli goes furthest of the three", "gold", <RovelliScene />],
    ["So what is there before", "deep", <AnswerScene />],
    ["Then why does the pool of possibilities seem necessary at all", "jade", <PoolScene />],
    ["Three habits turn this bookkeeping into a pool", "ember", <HabitsScene />],
    ["In fact physics has shown it can do without the pool", "indigo", <WithoutScene />],
    ["Emptiness works the same way", "gold", <SameScene />],
    ["Last, the multiverse", "deep", <MultiScene />],
    ["Emptiness says something else", "jade", <RealmsScene />],
    ["Listen to a sound", "night", <EndScene />],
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
