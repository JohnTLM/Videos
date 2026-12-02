// Anatta to Emptiness, Bonus: What Exactly Are Conditions? Episode 100.
// (EBooks Bonus Articles/what-are-conditions, approved 2 Dec 2026.)
// Arc: the match and its conditions -> the question -> the suttas: one link, many names; this-conditionality ->
// the Theravada's twenty-four; cause narrowed to the root; a condition assists; weather, food, absence -> the pieces
// stay -> the northern lists: causes by not obstructing, not by making -> the four ways refused; no producing activity
// -> the seed in a dry jar: named from the effect -> both sides closed -> the formula heard two ways -> mere
// conditionality -> reeds and rafter -> Tsongkhapa and Mipham, and where I part -> what I take a condition to be:
// a cause singled out; conditions are the appearing -> bell, wind, fist, key -> look for the condition apart -> end.
// Stance: nothing is drawn as a ground; pieces with their own nature are drawn only to be struck.
// Cue phrases avoid respelled names (Pali, hetu, paccaya, Patthana, Abhidhamma, Buddhaghosa, Sariputta, Fazang,
// Theravada, Nagarjuna, Candrakirti, Tsongkhapa, Mipham) and hyphenated or quoted words.
import React from "react";
import { AbsoluteFill } from "remotion";
import {
  At, Background, Bokeh, Chip, CHALK, DIM, DrawPath, GOLD, GREEN, Glow, ICE, Mood, Reveal,
  Scene, Strike, TEAL, VIOLET, WARM, pop, ramp, useCue, useT,
} from "../lib";

// Copied verbatim from the script, in narration order. No respelled words inside.
export const PHRASES = [
  // match
  "Strike a match, and a flame appears", "We say the match caused the fire", "But the match needed oxygen",
  "It needed to be dry", "It needed a hand to strike it", "a rough surface to catch on", "Those we call conditions",
  "The match does the work, we say", "The conditions stand by and allow it",
  // question
  "Conditions condition, and no causal power is ever found in them", "But what exactly is a condition",
  "If it is only a humbler kind of cause", "Just quieter", "So in this video I ask the question in a few places",
  "In the Buddha's own words", "great book of conditions", "and in those who read him",
  "Then I say what I take a condition to be",
  // suttas
  "Start with the Buddha", "He did not separate cause from condition", "Cause, source, origin, condition",
  "They stand side by side", "Nothing is ranked", "What the suttas give instead is a shape",
  "When this exists, that comes to be", "With the arising of this, that arises", "They even give the shape a name",
  "this regularity holds", "They call it", "So the first answer is plain", "a condition is what something goes with",
  "It does not yet say what stands at either end",
  // twenty-four
  "in what way", "lists twenty-four kinds of condition", "The root condition", "The object condition",
  "Support, decisive support, presence, absence, and many more",
  // three things
  "Three things stand out", "becomes one condition among many", "is narrowed to mean a root",
  "Greed, hatred and delusion, and their opposites", "Condition is now the master word", "Cause is one kind of it",
  "Second, a condition helps", "defines a condition as what assists a state to arise", "Not what makes it",
  "What assists", "Third, conditions include things no one would call a cause",
  "lists the weather and food, a person, a place to stay",
  "a moment of mind that has just ceased helps the next one arise", "A meal does not make a calm mind",
  "A vanished moment makes nothing at all", "Yet both are among what that mind goes with",
  // pieces
  "That is far from a producer", "And yet one thing remains", "each basic piece of experience",
  "Hardness is what is hard", "The conditions relate the pieces, but the pieces stay",
  // northern lists
  "met a different list", "cause and condition had become two separate lists",
  "Six kinds of cause, and four kinds of condition", "One line from that tradition is worth stopping at",
  "counts as that thing's cause, because it does not obstruct it", "Causes by way of not obstructing",
  "Not by way of making", "did not take its widest cause to be a maker",
  // the test
  "names its four conditions at the start of his Middle Way verses", "Then he tests them", "Not from itself",
  "Not from another", "Not from both", "Not without a cause", "is ever found to have arisen",
  "Then he looks for what would make a condition a condition", "There is no producing activity",
  "its handing over, is not found",
  // seed
  "Then comes the verse I take as the centre", "These are called conditions", "why are they not",
  "Picture a seed in a dry jar", "It is just a seed", "only with the sprout",
  "Being a condition is not something the seed carries around", "The way long and short are named together",
  // both sides
  "And he closes the way out on both sides", "for something that does not exist, nor for something that already does",
  "what is the condition a condition of", "what is the condition for",
  // formula
  "He even seems to turn against the Buddha's own sentence", "does not hold", "This is easy to misread",
  "He is not rejecting the Buddha's words", "the first making the second be",
  "As a description of how things go together, the sentence stands", "is dependent arising",
  "why nothing is found standing alone",
  // mere conditionality
  "gives the clearest statement I know", "By mere conditionality, he answers", "cause and effect depend on each other",
  "So nothing is established by its own nature", "adds one word", "and filled both ends with pieces",
  "and puts nothing at the ends", "That is the definition I was looking for",
  "nothing at either end standing by itself",
  // reeds and rafter
  "Two images make it plain", "pictures two sheaves of reeds", "Pull one away, and the other falls",
  "Pull the other away, and the first falls", "Neither is the ground", "Nothing comes first",
  "asks what a rafter is", "Lying in a yard, it is not a rafter at all", "It is a piece of wood",
  "It is a rafter only in the building", "It is named in the relation",
  // Tibetan masters
  "Two Tibetan masters say it in their own ways", "speaks of cause and effect that never fail",
  "how emptiness arises as cause and effect", "Not emptiness behind cause and effect", "Emptiness arising as them",
  "says a cause is never one thing", "It is a complete gathering", "what brings about arising cannot be found",
  "On one point I part from", "He lets conventional things keep characteristics of their own",
  "solidity, fluidity, warmth", "Hardness stands out only against softness",
  "It is not a mark the thing carries by itself",
  // my view
  "So what do I take a condition to be", "a cause is a condition that attention has singled out",
  "The match, rather than the oxygen", "It is not a difference in the world", "is the more honest word",
  "But even conditions can become the last layer",
  "Yet conditions are still pictured as small things lined up underneath", "I turn that round",
  "Conditions are the appearing", "Spark, fuel and air are not three things", "They are the one burning",
  "A cook, a chemist and a baker in a cold kitchen", "And each cut works",
  // four images
  "Four images help me", "A bell is struck", "The ringing is their meeting", "Crack the bell",
  "It is a different sound", "there is no wind, yet the blowing is felt", "is the name drawn from the blowing",
  "The blowing is the wind, all of it", "A fist can hit hard", "When the hand opens, where did the fist go",
  "names the hand, clenched", "A key opens this lock, and no other", "In the wrong lock it opens nothing",
  "So it was never inside the key",
  // check
  "In each case, look for the condition apart from what it conditions", "A lump of bronze",
  "Look for the working apart from the conditions", "And nothing is lost", "The door opens",
  "This does not make conditions only concepts", "the loaf is flat, in every kitchen",
  "Whole and parts are named together",
  // end
  "So here is the whole answer, in one line", "The working is the appearing itself, singled out in dependence",
];

const M = {
  night: { a: "rgba(14,14,46,0.75)", b: "rgba(40,30,90,0.5)", c: "rgba(12,22,48,0.5)" },
  indigo: { a: "rgba(40,36,120,0.55)", b: "rgba(170,125,50,0.36)", c: "rgba(30,60,120,0.32)" },
  gold: { a: "rgba(190,140,55,0.48)", b: "rgba(70,50,150,0.44)", c: "rgba(40,90,130,0.3)" },
  deep: { a: "rgba(28,30,100,0.58)", b: "rgba(100,60,150,0.42)", c: "rgba(30,80,110,0.3)" },
  ember: { a: "rgba(120,60,50,0.42)", b: "rgba(55,40,120,0.5)", c: "rgba(160,110,45,0.3)" },
  jade: { a: "rgba(40,105,95,0.44)", b: "rgba(160,120,50,0.36)", c: "rgba(45,50,125,0.36)" },
};

// ---------------------------------------------------------------- helpers (as in AE99)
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
/** A scene title at the top, held until `until`. */
const Title: React.FC<{ text: string; c?: string; until?: string; at?: number }> = ({ text, c = CHALK, until, at = 0.2 }) => {
  const { t } = useT();
  const cue = useCue();
  const out = until ? 1 - ramp(t, cue(until), 0.4) : 1;
  return <At x={960} y={100} o={ramp(t, at, 0.6) * out}><Wd c={c} s={44} serif>{text}</Wd></At>;
};
/** A drawing that draws itself from its cue. */
const Drawn: React.FC<{ cue: string; dur?: number; children: (p: number) => React.ReactNode }> = ({ cue, dur = 1.4, children }) => {
  const { t } = useT();
  const c = useCue();
  return <>{children(ramp(t, c(cue), dur))}</>;
};

// ---------------------------------------------------------------- drawings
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
/** A seed in a jar; a sprout grows at `sprout`. */
const SeedJar: React.FC<{ p: number; sprout: number }> = ({ p, sprout }) => (
  <svg width={300} height={340} viewBox="0 0 300 340" style={{ overflow: "visible" }}>
    <DrawPath d="M80 60 L80 300 Q80 320 100 320 L200 320 Q220 320 220 300 L220 60" p={p} color={ICE} width={5} len={680} />
    <DrawPath d="M70 60 L230 60" p={p} color={ICE} width={6} len={160} />
    <ellipse cx={150} cy={292} rx={22} ry={14} fill={GOLD} opacity={p} />
    <g opacity={sprout}>
      <DrawPath d="M150 282 C150 230 150 200 150 170" p={sprout} color={GREEN} width={6} len={120} />
      <path d="M150 200 C120 190 108 168 112 150 C132 156 148 176 150 200 Z" fill={GREEN} opacity={0.85} />
      <path d="M150 186 C178 176 192 156 188 138 C168 144 152 162 150 186 Z" fill={GREEN} opacity={0.85} />
    </g>
  </svg>
);
/** Two sheaves of reeds leaning on each other; `fall` 0..1 lets the right one go and the left one topple. */
const Reeds: React.FC<{ p: number; fall: number }> = ({ p, fall }) => {
  const sheaf = (k: number) => (
    <g>
      {[-14, -5, 4, 13].map((dx, i) => (
        <DrawPath key={i} d={`M${dx} 0 L${dx * 0.4} -240`} p={p} color={k ? GOLD : TEAL} width={5} len={250} />
      ))}
      <DrawPath d="M-18 -110 L18 -110" p={p} color={CHALK} width={4} len={40} />
    </g>
  );
  return (
    <svg width={460} height={340} viewBox="-230 -300 460 340" style={{ overflow: "visible" }}>
      <g transform={`translate(-70 20) rotate(${18 + fall * 50})`}>{sheaf(0)}</g>
      <g transform={`translate(${70 + fall * 160} 20) rotate(${-18})`} opacity={1 - fall}>{sheaf(1)}</g>
      <DrawPath d="M-220 22 L220 22" p={p} color={DIM} width={3} len={440} />
    </svg>
  );
};
/** A building of beams, tiles and walls; `lift` 0..1 takes one rafter out to lie in the yard. */
const Building: React.FC<{ p: number; lift: number; glow: number }> = ({ p, lift, glow }) => (
  <svg width={620} height={380} viewBox="0 0 620 380" style={{ overflow: "visible" }}>
    <DrawPath d="M110 360 L110 180 L510 180 L510 360" p={p} color={CHALK} width={5} len={760} />
    <DrawPath d="M80 190 L310 50 L540 190" p={p} color={WARM} width={6} len={560} />
    {[140, 200, 260, 360, 420].map((x, i) => (
      <DrawPath key={i} d={`M${x} ${180 - (x < 310 ? (x - 80) * 0.6 : (540 - x) * 0.6)} L${x} 180`} p={p} color={DIM} width={3} len={140} />
    ))}
    <g transform={`translate(${lift * 40} ${lift * 175}) rotate(${lift * -31} 310 50)`}>
      <line x1={310} y1={50} x2={460} y2={142} stroke={GOLD} strokeWidth={10} opacity={p}
        style={{ filter: `drop-shadow(0 0 ${12 * glow}px ${GOLD})` }} />
    </g>
  </svg>
);
/** A bell, struck; `crack` draws a crack. Sound rings spread at `ring`. */
const Bell: React.FC<{ p: number; ring: number; crack: number }> = ({ p, ring, crack }) => (
  <svg width={360} height={360} viewBox="-180 -180 360 360" style={{ overflow: "visible" }}>
    <DrawPath d="M-90 80 C-90 -40 -60 -120 0 -120 C60 -120 90 -40 90 80 L110 100 L-110 100 Z" p={p} color={GOLD} width={6} len={760} glow />
    <circle cx={0} cy={118} r={14} fill={GOLD} opacity={p} />
    <DrawPath d="M-20 -110 L-6 -60 L-24 -20 L-8 30" p={crack} color={WARM} width={5} len={160} />
    {[0, 1, 2].map((i) => {
      const r = 130 + i * 40 + ring * 30;
      return <circle key={i} cx={0} cy={0} r={r} fill="none" stroke={TEAL} strokeWidth={3} opacity={ring * (0.6 - i * 0.16)} />;
    })}
  </svg>
);
/** Wind: curling lines blowing across, leaves stirring. */
const Wind: React.FC<{ p: number; t: number }> = ({ p, t }) => (
  <svg width={620} height={300} viewBox="0 0 620 300" style={{ overflow: "visible" }}>
    {[60, 140, 220].map((y, i) => (
      <DrawPath key={i} d={`M20 ${y} C160 ${y - 40} 260 ${y + 40} 400 ${y} C480 ${y - 20} 540 ${y - 50} 520 ${y - 70}`}
        p={p} color={ICE} width={5} len={700} />
    ))}
    {[0, 1, 2, 3].map((i) => (
      <ellipse key={i} cx={460 + i * 30 + Math.sin(t * 3 + i) * 12} cy={80 + i * 50 + Math.cos(t * 2.5 + i) * 10} rx={16} ry={7}
        fill={GREEN} opacity={p * 0.85} transform={`rotate(${30 + Math.sin(t * 3 + i) * 30} ${460 + i * 30} ${80 + i * 50})`} />
    ))}
  </svg>
);
/** A hand: `close` 0 open, 1 clenched. */
const Fist: React.FC<{ p: number; close: number }> = ({ p, close }) => (
  <svg width={300} height={320} viewBox="0 0 300 320" style={{ overflow: "visible" }}>
    <rect x={80} y={150} width={140} height={130} rx={36} fill="none" stroke={CHALK} strokeWidth={6} opacity={p} />
    {[0, 1, 2, 3].map((i) => {
      const x = 98 + i * 34;
      const h = 110 * (1 - close) + 26;
      return <rect key={i} x={x} y={150 - h + close * 30} width={26} height={h} rx={13} fill="none" stroke={CHALK} strokeWidth={5} opacity={p} />;
    })}
    <rect x={30 + close * 40} y={190 - close * 10} width={70} height={26} rx={13} fill="none" stroke={CHALK} strokeWidth={5} opacity={p}
      transform={`rotate(${-30 + close * 30} 80 200)`} />
  </svg>
);
/** A key and a lock; `turn` 0..1 opens the shackle. */
const KeyLock: React.FC<{ p: number; turn: number; c?: string }> = ({ p, turn, c = GOLD }) => (
  <svg width={520} height={300} viewBox="0 0 520 300" style={{ overflow: "visible" }}>
    <DrawPath d="M330 140 L330 90 C330 40 430 40 430 90 L430 140" p={p} color={CHALK} width={10} len={330}
      />
    <rect x={310} y={140} width={140} height={130} rx={16} fill="rgba(20,20,40,0.6)" stroke={CHALK} strokeWidth={6} opacity={p} />
    <circle cx={380} cy={195} r={12} fill={DIM} opacity={p} />
    <g>
      <circle cx={90} cy={200} r={36} fill="none" stroke={c} strokeWidth={8} opacity={p} />
      <DrawPath d="M126 200 L360 200 M300 200 L300 228 M330 200 L330 222" p={p} color={c} width={8} len={330} />
    </g>
    <g opacity={turn}><path d="M330 90 C330 20 430 20 430 70" fill="none" stroke={GREEN} strokeWidth={10} /></g>
  </svg>
);
const Arrow: React.FC<{ w?: number; c?: string; p?: number; rot?: number }> = ({ w = 300, c = CHALK, p = 1, rot = 0 }) => (
  <svg width={w} height={40} viewBox={`0 0 ${w} 40`} style={{ overflow: "visible", transform: `rotate(${rot}deg)` }}>
    <DrawPath d={`M10 20 L${w - 10} 20`} p={p} color={c} width={4} len={w} />
    <path d={`M${w - 26} 8 L${w - 8} 20 L${w - 26} 32`} fill="none" stroke={c} strokeWidth={4} opacity={p} />
  </svg>
);

// ---------------------------------------------------------------- scenes
const MatchScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <At x={960} y={420}><Match p={ramp(t, 0, 1.2)} flame={ramp(t, c("Strike a match, and a flame appears", -0.1), 0.6)} /></At>
      <Items items={[
        ["We say the match caused the fire", 960, 140, <Wd c={WARM} s={40} serif>“the match caused the fire”</Wd>],
        ["But the match needed oxygen", 520, 300, <K c={ICE} s={30}>oxygen</K>, { pop: true }],
        ["It needed to be dry", 1400, 300, <K c={ICE} s={30}>dry</K>, { pop: true }],
        ["It needed a hand to strike it", 520, 520, <K c={ICE} s={30}>a hand to strike it</K>, { pop: true }],
        ["a rough surface to catch on", 1400, 520, <K c={ICE} s={30}>a rough surface</K>, { pop: true }],
        ["Those we call conditions", 960, 700, <Wd c={ICE} s={36} serif>“conditions”</Wd>],
        ["The match does the work, we say", 560, 790, <Wd c={WARM} s={28}>the match does the work</Wd>],
        ["The conditions stand by and allow it", 1360, 790, <Wd c={DIM} s={28}>the conditions stand by</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const QuestionScene: React.FC = () => {
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["Conditions condition, and no causal power is ever found in them", 960, 200, <Wd c={TEAL} s={34}>conditions condition · no causal power is found</Wd>],
        ["But what exactly is a condition", 960, 360, <Wd c={GOLD} s={60} serif>What exactly is a condition?</Wd>, { pop: true }],
        ["If it is only a humbler kind of cause", 960, 500, <Wd c={WARM} s={30}>only a humbler cause? then something still does the work…</Wd>],
        ["Just quieter", 960, 560, <Wd c={DIM} s={26}>just quieter</Wd>],
        ["In the Buddha's own words", 420, 700, <K c={ICE} s={26}>the suttas</K>, { pop: true }],
        ["great book of conditions", 820, 700, <K c={TEAL} s={26}>the twenty-four conditions</K>, { pop: true }],
        ["and in those who read him", 1260, 700, <K c={VIOLET} s={26}>the Middle Way and its readers</K>, { pop: true }],
        ["Then I say what I take a condition to be", 1620, 700, <K c={GOLD} s={26}>how I see it</K>, { pop: true }],
      ]} />
    </AbsoluteFill>
  );
};

const SuttaScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const plain = "So the first answer is plain";
  return (
    <AbsoluteFill>
      <Title text="in the suttas: one link, many names" c={ICE} />
      <Items items={[
        ["Cause, source, origin, condition", 960, 240, <div style={{ display: "flex", gap: 18 }}>
          {["cause", "source", "origin", "condition"].map((w, i) => <K key={i} c={[WARM, GOLD, TEAL, ICE][i]} s={30}>{w}</K>)}
        </div>, { pop: true, until: plain }],
        ["They stand side by side", 960, 330, <Wd c={DIM} s={26}>hetu · nidāna · samudaya · paccaya</Wd>, { until: plain }],
        ["Nothing is ranked", 960, 400, <Wd c={CHALK} s={30}>nothing is ranked</Wd>, { until: plain }],
        ["When this exists, that comes to be", 960, 520, <Wd c={TEAL} s={40} serif>When this exists, that comes to be.</Wd>],
        ["With the arising of this, that arises", 960, 590, <Wd c={TEAL} s={32} serif>With the arising of this, that arises.</Wd>],
        ["They call it", 960, 690, <K c={GOLD} s={34}>this-conditionality</K>, { pop: true }],
        ["a condition is what something goes with", 960, 300, <Wd c={GOLD} s={40} serif>a condition: what something goes with</Wd>],
        ["It does not yet say what stands at either end", 960, 790, <Wd c={DIM} s={26}>what stands at either end? not yet said</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const TwentyFourScene: React.FC = () => {
  const { t, fps } = useT();
  const c = useCue();
  const names = ["root", "object", "dominance", "proximity", "contiguity", "conascence", "mutuality", "support",
    "decisive support", "pre-nascence", "post-nascence", "repetition", "kamma", "result", "nutriment", "faculty",
    "jhāna", "path", "association", "dissociation", "presence", "absence", "disappearance", "non-disappearance"];
  const start = c("lists twenty-four kinds of condition");
  return (
    <AbsoluteFill>
      <Title text="the great book of conditions" c={TEAL} />
      <Items items={[["in what way", 960, 190, <Wd c={CHALK} s={34} serif>in what way?</Wd>]]} />
      {names.map((n, i) => {
        const col = i % 6, row = Math.floor(i / 6);
        const a = start + 0.25 * i;
        return (
          <At key={i} x={330 + col * 252} y={300 + row * 110} o={ramp(t, a, 0.4)} s={pop(t, fps, a)}>
            <K c={i === 0 ? WARM : i === 1 ? GOLD : [TEAL, ICE, VIOLET][i % 3]} s={22}>{n}</K>
          </At>
        );
      })}
    </AbsoluteFill>
  );
};

const ThreeScene: React.FC = () => {
  const c = useCue();
  return (
    <AbsoluteFill>
      <Title text="three things stand out" c={GOLD} />
      <Items items={[
        ["becomes one condition among many", 360, 260, <Box c={WARM} w={500} title="1 · cause is one condition" sub="the root" ts={30} />, { pop: true }],
        ["Greed, hatred and delusion, and their opposites", 360, 410, <Wd c={DIM} s={22}>greed, hatred, delusion · and their opposites</Wd>],
        ["Condition is now the master word", 360, 480, <K c={TEAL} s={26}>“condition” is the master word</K>],
        ["Second, a condition helps", 960, 260, <Box c={TEAL} w={500} title="2 · a condition assists" sub="helps a state arise, or stay" ts={30} />, { pop: true }],
        ["Not what makes it", 960, 420, <SK c={DIM} s={26} strikeAt={c("What assists", 0)}>makes</SK>],
        ["What assists", 960, 490, <K c={TEAL} s={30}>assists</K>, { pop: true }],
        ["Third, conditions include things no one would call a cause", 1560, 260, <Box c={ICE} w={500} title="3 · not causes at all" ts={30} />, { pop: true }],
        ["lists the weather and food, a person, a place to stay", 1560, 380, <Wd c={CHALK} s={24}>weather · food · a person · a place to stay</Wd>],
        ["a moment of mind that has just ceased helps the next one arise", 1560, 450, <Wd c={CHALK} s={24}>a moment that has just ceased</Wd>],
        ["A meal does not make a calm mind", 960, 640, <Wd c={WARM} s={30}>a meal does not make a calm mind</Wd>],
        ["A vanished moment makes nothing at all", 960, 700, <Wd c={WARM} s={30}>a vanished moment makes nothing</Wd>],
        ["Yet both are among what that mind goes with", 960, 790, <Wd c={GOLD} s={34} serif>yet both are what that mind goes with</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const PiecesScene: React.FC = () => {
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["That is far from a producer", 960, 180, <Wd c={TEAL} s={38} serif>far from a producer</Wd>],
        ["And yet one thing remains", 960, 280, <Wd c={CHALK} s={32}>and yet one thing remains: the pieces</Wd>],
        ["each basic piece of experience", 640, 470, <Box c={GOLD} w={300} title="hardness" sub="its own nature" ts={32} />, { pop: true }],
        ["Hardness is what is hard", 1280, 470, <Box c={GOLD} w={300} title="contact" sub="its own nature" ts={32} />, { pop: true }],
        ["The conditions relate the pieces, but the pieces stay", 960, 470, <Arrow w={300} c={TEAL} />],
        ["The conditions relate the pieces, but the pieces stay", 960, 660, <Wd c={DIM} s={28}>conditions relate the pieces; the pieces stay</Wd>, { d: 0.6 }],
      ]} />
    </AbsoluteFill>
  );
};

const NorthScene: React.FC = () => {
  const c = useCue();
  return (
    <AbsoluteFill>
      <Title text="the northern lists" c={VIOLET} />
      <Items items={[
        ["Six kinds of cause, and four kinds of condition", 600, 300, <Box c={WARM} w={420} title="six causes" ts={34} />, { pop: true }],
        ["Six kinds of cause, and four kinds of condition", 1320, 300, <Box c={TEAL} w={420} title="four conditions" ts={34} />, { pop: true, d: 0.8 }],
        ["counts as that thing's cause, because it does not obstruct it", 960, 470, <Wd c={CHALK} s={30}>everything else counts as a thing's cause…</Wd>],
        ["Causes by way of not obstructing", 960, 570, <K c={TEAL} s={34}>by way of not obstructing</K>, { pop: true }],
        ["Not by way of making", 960, 660, <SK c={WARM} s={30} strikeAt={c("Not by way of making", -1.2)}>by way of making</SK>],
        ["did not take its widest cause to be a maker", 960, 780, <Wd c={GOLD} s={32} serif>even here, the widest cause is not a maker</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const TestScene: React.FC = () => {
  const c = useCue();
  const four: [string, number, string][] = [
    ["Not from itself", 420, "from itself"], ["Not from another", 820, "from another"],
    ["Not from both", 1180, "from both"], ["Not without a cause", 1540, "without a cause"],
  ];
  return (
    <AbsoluteFill>
      <Title text="the four conditions, tested" c={VIOLET} />
      <Items items={[
        ...four.map(([cue, x, txt]) => [cue, x, 300, <SK c={DIM} s={30} strikeAt={c(cue, -1.0)}>{txt}</SK>, { pop: true }] as It),
        ["is ever found to have arisen", 960, 420, <Wd c={CHALK} s={30}>no thing is ever found to have arisen</Wd>],
        ["Then he looks for what would make a condition a condition", 960, 560, <Wd c={GOLD} s={32} serif>what makes a condition a condition?</Wd>],
        ["There is no producing activity", 960, 660, <SK c={WARM} s={30} strikeAt={c("its handing over, is not found", 0)}>a producing activity · a handing over</SK>, { pop: true }],
      ]} />
    </AbsoluteFill>
  );
};

const SeedScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["These are called conditions", 960, 150, <Wd c={CHALK} s={30} serif>“These are called conditions, because in dependence on them that arises…”</Wd>],
        ["why are they not", 960, 210, <Wd c={GOLD} s={30} serif>“…until that has arisen, why are they not non-conditions?”</Wd>],
      ]} />
      <At x={700} y={540} o={ramp(t, c("Picture a seed in a dry jar"), 0.6)}>
        <SeedJar p={ramp(t, c("Picture a seed in a dry jar"), 1.4)} sprout={ramp(t, c("only with the sprout"), 1.4)} />
      </At>
      <Items items={[
        ["It is just a seed", 1240, 420, <K c={DIM} s={30}>just a seed</K>, { pop: true, until: "only with the sprout" }],
        ["only with the sprout", 1240, 420, <K c={GREEN} s={30}>the condition of the sprout</K>, { pop: true }],
        ["Being a condition is not something the seed carries around", 1240, 540, <Wd c={CHALK} s={26}>not something the seed carries</Wd>],
        ["The way long and short are named together", 1240, 640, <Wd c={TEAL} s={30} serif>named together, like long and short</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const BothScene: React.FC = () => {
  const c = useCue();
  return (
    <AbsoluteFill>
      <Title text="both ways out, closed" c={VIOLET} />
      <Items items={[
        ["what is the condition a condition of", 600, 380, <Box c={DIM} w={480} title="not yet there?" sub="a condition of what?" dashed ts={34} />, { pop: true }],
        ["what is the condition for", 1320, 380, <Box c={DIM} w={480} title="already there?" sub="then what is it for?" ts={34} />, { pop: true }],
      ]} />
    </AbsoluteFill>
  );
};

const FormulaScene: React.FC = () => {
  const c = useCue();
  const plain = "As a description of how things go together, the sentence stands";
  return (
    <AbsoluteFill>
      <Items items={[
        ["He even seems to turn against the Buddha's own sentence", 960, 180, <Wd c={TEAL} s={40} serif>“When this exists, that comes to be.”</Wd>],
        ["does not hold", 960, 260, <Wd c={WARM} s={30}>…does not hold?</Wd>, { until: plain }],
        ["the first making the second be", 960, 420, <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <Box c={GOLD} w={240} title="this" ts={34} /><Arrow w={200} c={WARM} /><Box c={GOLD} w={240} title="that" ts={34} />
        </div>, { pop: true, until: plain }],
        ["the first making the second be", 960, 560, <SK c={WARM} s={28} strikeAt={c(plain, 0)}>two things standing alone, one making the other</SK>, { until: "is dependent arising", ud: -0.2 }],
        [plain, 960, 420, <K c={TEAL} s={34}>how things go together: the sentence stands</K>, { pop: true }],
        ["is dependent arising", 960, 580, <Wd c={GOLD} s={36} serif>that going-together is dependent arising</Wd>, { d: 0.3 }],
        ["why nothing is found standing alone", 960, 700, <Wd c={CHALK} s={30}>which is why nothing is found standing alone</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const MereScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Title text="mere conditionality" c={GOLD} />
      <Items items={[
        ["By mere conditionality, he answers", 960, 220, <Wd c={CHALK} s={30} serif>how is the world’s convention established? by mere conditionality</Wd>],
        ["cause and effect depend on each other", 960, 290, <Wd c={TEAL} s={28}>cause and effect depend on each other · nothing stands by its own nature</Wd>],
        ["and filled both ends with pieces", 520, 440, <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <K c={GOLD} s={26}>piece</K><Wd c={TEAL} s={30}>—</Wd><K c={GOLD} s={26}>piece</K></div>, { pop: true }],
        ["and filled both ends with pieces", 520, 520, <Wd c={DIM} s={24}>this-conditionality, with pieces at the ends</Wd>],
        ["and puts nothing at the ends", 1400, 440, <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Wd c={DIM} s={30}>·</Wd><Wd c={TEAL} s={30}>———</Wd><Wd c={DIM} s={30}>·</Wd></div>, { pop: true }],
        ["and puts nothing at the ends", 1400, 520, <Wd c={TEAL} s={24}>mere: nothing at the ends</Wd>],
        ["That is the definition I was looking for", 960, 660, <Wd c={GOLD} s={38} serif>a condition is this-conditionality, and nothing more</Wd>],
        ["nothing at either end standing by itself", 960, 760, <Wd c={CHALK} s={28}>no power between · nothing at either end standing by itself</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const ReedsScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const rafter = "asks what a rafter is";
  const reedsOut = 1 - ramp(t, c(rafter), 0.5);
  const fall = ramp(t, c("Pull one away, and the other falls"), 1.2);
  const lift = ramp(t, c("Lying in a yard, it is not a rafter at all"), 1.2) * (1 - ramp(t, c("It is a rafter only in the building"), 1.0));
  return (
    <AbsoluteFill>
      <At x={960} y={440} o={ramp(t, c("pictures two sheaves of reeds"), 0.6) * reedsOut}>
        <Reeds p={ramp(t, c("pictures two sheaves of reeds"), 1.4)} fall={fall} />
      </At>
      <Items items={[
        ["Neither is the ground", 960, 720, <Wd c={TEAL} s={34} serif>each a condition of the other · neither the ground</Wd>, { until: rafter }],
        ["Nothing comes first", 960, 790, <Wd c={DIM} s={28}>nothing comes first</Wd>, { until: rafter }],
      ]} />
      <At x={960} y={420} o={ramp(t, c(rafter), 0.6)}>
        <Building p={ramp(t, c(rafter), 1.6)} lift={lift} glow={ramp(t, c("It is a rafter only in the building"), 0.8)} />
      </At>
      <Items items={[
        ["It is a piece of wood", 1460, 640, <K c={DIM} s={28}>a piece of wood</K>, { pop: true, until: "It is a rafter only in the building" }],
        ["It is a rafter only in the building", 960, 680, <K c={GOLD} s={30}>a rafter only in the building</K>, { pop: true }],
        ["It is named in the relation", 960, 780, <Wd c={TEAL} s={32} serif>named in the relation, not carried by the thing</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const TibetScene: React.FC = () => {
  const c = useCue();
  return (
    <AbsoluteFill>
      <Title text="two Tibetan masters" c={ICE} />
      <Items items={[
        ["speaks of cause and effect that never fail", 520, 280, <Box c={TEAL} w={640} title="Tsongkhapa" sub="cause and effect that never fail" ts={36} />, { pop: true }],
        ["how emptiness arises as cause and effect", 520, 420, <Wd c={GOLD} s={30} serif>emptiness arises as cause and effect</Wd>],
        ["Not emptiness behind cause and effect", 520, 500, <SK c={DIM} s={24} strikeAt={c("Emptiness arising as them", -0.3)}>emptiness behind them</SK>],
        ["says a cause is never one thing", 1400, 280, <Box c={VIOLET} w={640} title="Mipham" sub="a complete gathering that functions" ts={36} />, { pop: true }],
        ["what brings about arising cannot be found", 1400, 420, <Wd c={CHALK} s={26}>examined: no producing found</Wd>],
        ["He lets conventional things keep characteristics of their own", 1400, 540, <Wd c={WARM} s={24}>keeps own characteristics, conventionally</Wd>],
        ["solidity, fluidity, warmth", 1400, 600, <SK c={DIM} s={24} strikeAt={c("Hardness stands out only against softness", 0)}>solidity · fluidity · warmth, of their own</SK>],
        ["Hardness stands out only against softness", 960, 740, <Wd c={TEAL} s={30} serif>hardness stands out only against softness</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const ViewScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const turn = "I turn that round";
  return (
    <AbsoluteFill>
      <Title text="what I take a condition to be" c={GOLD} until={turn} />
      <Items items={[
        ["a cause is a condition that attention has singled out", 960, 250, <Wd c={CHALK} s={32}>a cause = a condition singled out</Wd>, { until: turn }],
        ["The match, rather than the oxygen", 960, 340, <div style={{ display: "flex", gap: 20 }}><K c={WARM} s={28}>the match</K><K c={DIM} s={24}>oxygen</K><K c={DIM} s={24}>dry</K><K c={DIM} s={24}>a hand</K></div>, { pop: true, until: turn }],
        ["It is not a difference in the world", 960, 430, <Wd c={TEAL} s={28}>a choice of focus, not a difference in the world</Wd>, { until: turn }],
        ["is the more honest word", 960, 520, <K c={TEAL} s={30}>“condition”: no promise of production</K>, { pop: true, until: turn }],
        ["Yet conditions are still pictured as small things lined up underneath", 960, 650, <div style={{ display: "flex", gap: 14 }}>
          {["spark", "fuel", "air"].map((w, i) => <SK key={i} c={DIM} s={26} strikeAt={c(turn, 0)}>{w}</SK>)}</div>, { until: "They are the one burning" }],
      ]} />
      <Items items={[
        ["Conditions are the appearing", 960, 220, <Wd c={GOLD} s={56} serif>Conditions are the appearing.</Wd>, { pop: true }],
        ["They are the one burning", 960, 420, <Wd c={WARM} s={36} serif>one burning, cut into parts by a way of looking</Wd>],
        ["A cook, a chemist and a baker in a cold kitchen", 960, 560, <div style={{ display: "flex", gap: 20 }}>
          {["cook", "chemist", "baker"].map((w, i) => <K key={i} c={[GOLD, ICE, VIOLET][i]} s={28}>{w}</K>)}</div>, { pop: true }],
        ["And each cut works", 960, 660, <Wd c={TEAL} s={32}>each cut works</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const FourScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const span = (a: string, b: string) => ramp(t, c(a), 0.5) * (1 - ramp(t, c(b), 0.4));
  return (
    <AbsoluteFill>
      <Title text="four images" c={GOLD} />
      <At x={960} y={420} o={span("A bell is struck", "there is no wind, yet the blowing is felt")}>
        <Bell p={ramp(t, c("A bell is struck"), 1.2)} ring={ramp(t, c("The ringing is their meeting"), 0.8)} crack={ramp(t, c("Crack the bell"), 0.8)} />
      </At>
      <Items items={[
        ["The ringing is their meeting", 960, 720, <Wd c={TEAL} s={30} serif>bronze · strike · air · ear: the ringing is their meeting</Wd>, { until: "there is no wind, yet the blowing is felt" }],
        ["It is a different sound", 960, 790, <Wd c={WARM} s={28}>a different sound, not the same one altered</Wd>, { until: "there is no wind, yet the blowing is felt" }],
      ]} />
      <At x={960} y={440} o={span("there is no wind, yet the blowing is felt", "A fist can hit hard")}><Wind p={ramp(t, c("there is no wind, yet the blowing is felt"), 1.4)} t={t} /></At>
      <Items items={[
        ["is the name drawn from the blowing", 960, 700, <Wd c={ICE} s={30} serif>“wind”: the name drawn from the blowing</Wd>, { until: "A fist can hit hard" }],
        ["The blowing is the wind, all of it", 960, 780, <Wd c={TEAL} s={30}>the blowing is the wind, all of it</Wd>, { until: "A fist can hit hard" }],
      ]} />
      <At x={960} y={430} o={span("A fist can hit hard", "A key opens this lock, and no other")}>
        <div style={{ transform: "scale(1.6)" }}><Fist p={ramp(t, c("A fist can hit hard"), 0.8)} close={1 - ramp(t, c("When the hand opens, where did the fist go"), 1.0) + ramp(t, c("names the hand, clenched"), 0.8)} /></div>
      </At>
      <Items items={[
        ["names the hand, clenched", 960, 720, <Wd c={GOLD} s={32} serif>“fist” names the hand, clenched</Wd>, { until: "A key opens this lock, and no other" }],
      ]} />
      <At x={960} y={420} o={ramp(t, c("A key opens this lock, and no other"), 0.5)}>
        <KeyLock p={ramp(t, c("A key opens this lock, and no other"), 1.2)} turn={ramp(t, c("A key opens this lock, and no other", -1.5), 0.6) * (1 - ramp(t, c("In the wrong lock it opens nothing"), 0.4))} />
      </At>
      <Items items={[
        ["In the wrong lock it opens nothing", 960, 700, <Wd c={WARM} s={28}>the wrong lock: nothing opens</Wd>],
        ["So it was never inside the key", 960, 780, <Wd c={TEAL} s={30} serif>its power shows only with its partner</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const CheckScene: React.FC = () => {
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["In each case, look for the condition apart from what it conditions", 960, 160, <Wd c={CHALK} s={32} serif>look for the condition apart from what it conditions…</Wd>],
        ["A lump of bronze", 960, 260, <div style={{ display: "flex", gap: 16 }}>
          {["a lump of bronze", "still air", "a hand", "a piece of metal"].map((w, i) => <K key={i} c={DIM} s={24}>{w}</K>)}</div>, { pop: true }],
        ["Look for the working apart from the conditions", 960, 380, <Wd c={CHALK} s={32} serif>look for the working apart from the conditions: gone too</Wd>],
        ["And nothing is lost", 960, 480, <div style={{ display: "flex", gap: 16 }}>
          {["the bell rings", "the wind chills", "the door opens"].map((w, i) => <K key={i} c={TEAL} s={26}>{w}</K>)}</div>, { pop: true }],
        ["This does not make conditions only concepts", 560, 640, <Wd c={WARM} s={26}>not “only concepts”</Wd>],
        ["the loaf is flat, in every kitchen", 560, 700, <Wd c={CHALK} s={24}>no yeast: a flat loaf, in every kitchen</Wd>],
        ["Whole and parts are named together", 1360, 640, <Wd c={WARM} s={26}>not a whole beneath its parts</Wd>],
        ["Whole and parts are named together", 1360, 700, <Wd c={CHALK} s={24}>whole and parts, named together</Wd>, { d: 0.6 }],
      ]} />
    </AbsoluteFill>
  );
};

const EndScene: React.FC = () => {
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[["So here is the whole answer, in one line", 960, 260, <Wd c={DIM} s={34} serif>the whole answer, in one line</Wd>]]} />
      <At x={960} y={430}><Reveal text="The working is the appearing itself," at={c("The working is the appearing itself, singled out in dependence")} size={60} color={CHALK} speed={0.045} /></At>
      <At x={960} y={540}><Reveal text="singled out in dependence." at={c("The working is the appearing itself, singled out in dependence", -1.6)} size={56} color={GOLD} speed={0.045} /></At>
    </AbsoluteFill>
  );
};

export const Body: React.FC = () => {
  const c = useCue();
  const order: [string, keyof typeof M, React.ReactNode][] = [
    ["Strike a match, and a flame appears", "ember", <MatchScene />],
    ["Conditions condition, and no causal power is ever found in them", "night", <QuestionScene />],
    ["Start with the Buddha", "indigo", <SuttaScene />],
    ["in what way", "jade", <TwentyFourScene />],
    ["Three things stand out", "gold", <ThreeScene />],
    ["That is far from a producer", "deep", <PiecesScene />],
    ["met a different list", "indigo", <NorthScene />],
    ["names its four conditions at the start of his Middle Way verses", "night", <TestScene />],
    ["Then comes the verse I take as the centre", "jade", <SeedScene />],
    ["And he closes the way out on both sides", "deep", <BothScene />],
    ["He even seems to turn against the Buddha's own sentence", "indigo", <FormulaScene />],
    ["gives the clearest statement I know", "gold", <MereScene />],
    ["Two images make it plain", "jade", <ReedsScene />],
    ["Two Tibetan masters say it in their own ways", "deep", <TibetScene />],
    ["So what do I take a condition to be", "ember", <ViewScene />],
    ["Four images help me", "indigo", <FourScene />],
    ["In each case, look for the condition apart from what it conditions", "jade", <CheckScene />],
    ["So here is the whole answer, in one line", "night", <EndScene />],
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
