// Bonus video: Yogācāra and Buddha Nature: Is Mind-Only a Substance View? (AA71).
// (Script: tools/series/after-anatta/aa71-yogacara-and-buddha-nature/aa71-script.md, rebuilt from the approved
// article EBooks Bonus Articles/yogacara-and-buddha-nature on the owner's request, 8 Dec 2026: "After all the above
// updating, merge and publish and create the video".)
// Arc: two claims -> the order, on a timeline -> the two strands meet, then China, Tibet, the 1990s critics ->
// two strands, neither dropped -> eight consciousnesses -> the dependent nature: sem -> the turning of the basis ->
// Dzogchen: recognised, not produced -> where I stand: one appearing -> two readings of Vasubandhu -> two passages ->
// where the substance comes in -> later systems made it firm -> potential, and the seeds of hearing ->
// the Laṅkāvatāra -> the Chan mirror verses -> Mazu -> why teach it -> Tibet: one verse -> Gelug and Mipham ->
// each side's risk -> China, Dōgen, Matsumoto -> the seven phases -> the mapping -> the test for every word ->
// substance as habit -> Buddha nature: my position -> uncovering or recognising -> in practice -> a buddha's
// qualities -> negation and clarity -> close.
// Stance: mind, awareness and clarity are never drawn as a light, a container, a field or a knower behind things;
// a ground or a Witness is drawn only to be struck out; a hidden thing to uncover is drawn only to be set aside.
// Cue phrases avoid names, respelled and hyphenated words, and numbers.
import React from "react";
import { AbsoluteFill } from "remotion";
import {
  At, Background, Bokeh, Chip, CHALK, DIM, DrawPath, Flow, GOLD, Glow, GREEN, Hand, ICE, Mood, ROSE,
  Scene, Strike, Svg, TEAL, VIOLET, WARM, pop, rand, ramp, useCue, useT,
} from "../lib";

// Copied verbatim from the narration, in order. No names, respelled or hyphenated words inside.
export const PHRASES = [
  // open
  "makes mind the one thing that is there", "and that later readers put it in", "And what does it mean for Buddha nature",
  "I am John Tan, known as Thusness",
  // the order
  "Start with the order", "The early canon already says", "some time between", "The weight falls on emptiness",
  "Around the same centuries", "every being can wake", "the Unravelling of the Intent",
  "It calls the teaching on emptiness the second turning", "began as a reading of emptiness",
  "in the fourth and fifth centuries", "how experience is built",
  // the strands meet, and after
  "joins the two strands", "China makes them one mind", "Tibet argues over how to hold", "Japanese critics ask whether",
  // two strands
  "Two strands run through all of it", "No period drops either one", "is not luminosity against emptiness",
  "It is over how to hold the two together",
  // eight
  "mean by mind", "It counts eight consciousnesses", "Five for the senses", "A mental consciousness that thinks",
  "An afflicted mind", "And the storehouse consciousness", "takes the storehouse for a self", "But the storehouse is a stream",
  // dependent
  "All eight are the dependent nature", "conditioned, moment by moment", "mind with its habits",
  "It is not a pure awareness waiting underneath",
  // turning
  "Its line between ordinary and awakened mind", "comes the turning of the basis", "become four wisdoms",
  "and the storehouse becomes mirror wisdom", "That is the nearest",
  // part
  "But the two part here", "wisdom is the result of a long transformation", "is not produced. It is recognised",
  "draws the line himself", "and the difference is vast",
  // stance
  "Where do I stand", "I do not deny luminous clarity", "Sem is appearing held by the habit of fixing",
  "is the knowing that does not move into fixing", "Not a lower mind and a higher mind", "One appearing, fixed or not fixed",
  "So are the four wisdoms",
  // readings
  "Scholars read him in two ways", "One says he was an idealist", "The other says he was not describing",
  "He was showing how the mind builds a world",
  // passages
  "Two passages settle it for me", "In the Twenty Verses", "itself is a construction, without a self", "is not exempt",
  "And in the Thirty Verses", "set up even something small", "you are not abiding in",
  "That is a warning against exactly the substance reading",
  // substance
  "So where does the substance come in", "one early verse says the imagining", "Read with a substance habit",
  // firm
  "Then later systems made it firm", "as holding the dependent nature truly established",
  "a ninth, pure consciousness was read in", "is right in large part",
  // potential
  "What about Buddha nature in", "It spoke of potential", "separates a potential naturally present", "school went further",
  "And what turns the storehouse", "the impressions left by hearing the teaching", "Waking comes from conditions met",
  "own version is modest", "came largely with the merger",
  // ocean
  "is where the two meet", "as an ocean, stirred into waves", "It calls Buddha nature the storehouse", "And it corrects itself",
  "is not the self of the philosophers", "It means emptiness", "a stage to pass through", "passes on to imagelessness",
  // mirror
  "Chan took up this", "is said to have handed it to", "Then the mirror became the test", "the mind is a bright mirror's stand",
  "keep rubbing it, let no dust gather", "the bright mirror has no stand", "In the oldest copy", "is always clear and pure",
  "fundamentally there is not a single thing", "Even the verse against the mirror was rewritten",
  // this very mind
  "taught: this very mind is Buddha", "to those who held on to it", "not mind, not Buddha",
  // why
  "Why teach Buddha nature at all", "empty like clouds and dreams", "The Jewel Lineage asks this itself", "Its answer: to remove",
  "contempt for others", "A teaching for a purpose, pointing past itself",
  // tibet
  "In Tibet the debate turned on one verse", "the element is empty of the stains", "but not empty of the qualities",
  "For one line, Buddha nature is emptiness", "For another, it is luminosity", "said the ultimate is empty of other",
  // qualities: two schools
  "And are a buddha's qualities already there", "part most clearly", "the mind's emptiness has always been there",
  "the qualities grow on the path", "the qualities are there from the beginning", "like a knife in a sheath",
  "they appear as if newly arisen", "And he guards it",
  // risk
  "Each side has its risk", "keeps the negation clean", "can become a produced result", "a mirror in a box",
  "into something hidden, waiting to be uncovered",
  // china, japan
  "In China, one great text made Buddha nature", "one mind with two aspects", "turned it: not all beings have Buddha nature",
  "but the whole of beings is Buddha nature", "named the danger: a source from which all things come",
  "I think he named the danger exactly", "It can hide in any word",
  // seven phases
  "through my seven phases", "does not belong to one phase", "The same luminous mind, the same mirror",
  "can be held through the logic of substance", "or the logic of dependency",
  // mapping
  "Held as a thing", "is the oneness of phase two", "the mirror of phase four", "at his best",
  "phase five, no mirror reflecting", "phase six, presence is empty", "emptiness and clarity together: phase seven",
  "It was always so", "already works at phase five", "Its risk lies at phase four", "a debate over phases six and seven",
  // test
  "So here is where I stand", "The test is the same for every word",
  "Mind, consciousness, awareness, luminosity, Presence, Buddha nature",
  "Is it found standing on its own, apart from the appearing", "If it is, the ground has come back",
  "If it is not, the word can be used freely",
  // habit
  "And substance is first a habit, not a doctrine", "I added it myself",
  "a pure Witness on one side and a passing world on the other", "No one taught me that. The mind supplies it",
  // position
  "On Buddha nature, my position is short", "It is not a hidden", "It is the empty, knowing clarity of appearing",
  "recognised rather than uncovered",
  // uncovering or recognising
  "What is the difference", "Uncovering pictures something already there", "like gold under dirt",
  "The path removes the covering", "Recognising pictures nothing hidden", "Think of a friend's face in a crowd",
  "Nothing was covering it", "What changed was the seeing", "the very appearing that was here before",
  "no longer taken as fixed",
  // practice
  "This matters in practice", "If awakening is uncovering", "That search is the Witness again",
  "If awakening is recognising, there is nothing to look behind", "One looks at what is already appearing",
  // a buddha's qualities
  "And the qualities of a buddha", "but I drop the picture of a hidden object", "are neither stored up inside",
  "nor newly produced from their own side", "They are how unfixed appearing functions", "Practice does not manufacture them",
  "It ends the fixing",
  // negation, clarity
  "On the negation, I am with those", "On clarity, I am closer to", "But clarity is not a second thing paired with emptiness",
  "It is the appearing itself, known as it appears",
  // close
  "What is left, when nothing stands underneath", "The sound of the bell", "The colour of the sky", "The warmth of a hand",
  "Vivid, known as they appear, dependent all the way", "can both be pointers",
  "Kept as a floor, both are the oldest habit in new clothes",
];

const M = {
  open: { a: "rgba(80,50,120,0.5)", b: "rgba(170,125,50,0.34)", c: "rgba(30,70,120,0.3)" },
  history: { a: "rgba(150,110,50,0.44)", b: "rgba(60,45,130,0.46)", c: "rgba(40,60,100,0.36)" },
  read: { a: "rgba(60,45,130,0.52)", b: "rgba(40,110,120,0.38)", c: "rgba(30,70,120,0.32)" },
  stream: { a: "rgba(40,100,130,0.46)", b: "rgba(60,50,120,0.4)", c: "rgba(40,90,110,0.32)" },
  firm: { a: "rgba(150,70,60,0.42)", b: "rgba(60,50,120,0.44)", c: "rgba(150,110,60,0.3)" },
  nature: { a: "rgba(170,120,50,0.46)", b: "rgba(90,60,40,0.42)", c: "rgba(60,110,90,0.3)" },
  debate: { a: "rgba(130,60,80,0.44)", b: "rgba(50,60,120,0.44)", c: "rgba(120,80,40,0.3)" },
  test: { a: "rgba(60,110,80,0.46)", b: "rgba(150,120,60,0.34)", c: "rgba(40,80,100,0.32)" },
  night: { a: "rgba(12,14,40,0.75)", b: "rgba(30,25,70,0.5)", c: "rgba(10,20,40,0.5)" },
};

// ---------------------------------------------------------------- helpers
type Opt = { d?: number; until?: string; ud?: number; pop?: boolean; o?: number };
type It = [string, number, number, React.ReactNode, Opt?];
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
const SK: React.FC<{ c?: string; s?: number; at: string; d?: number; children: React.ReactNode }> = ({ c = DIM, s = 30, at, d = 0, children }) => {
  const cue = useCue();
  return <div style={{ position: "relative" }}><Chip color={c} size={s}>{children}</Chip><Strike at={cue(at) + d} /></div>;
};
const Box: React.FC<{ c: string; w?: number; title: string; sub?: string }> = ({ c, w = 460, title, sub }) => (
  <div style={{ width: w, padding: "18px 16px", borderRadius: 18, border: `3px solid ${c}`, background: "rgba(10,12,30,0.72)",
    boxShadow: `0 0 30px ${c}44`, textAlign: "center", whiteSpace: "normal" }}>
    <Wd c={c} s={32} serif>{title}</Wd>
    {sub ? <div style={{ marginTop: 8 }}><Wd c={CHALK} s={22}>{sub}</Wd></div> : null}
  </div>
);
const Phase: React.FC<{ from?: string; to?: string; children: React.ReactNode }> = ({ from, to, children }) => {
  const { t } = useT();
  const c = useCue();
  const a = from ? ramp(t, c(from), 0.5) : 1;
  const b = to ? 1 - ramp(t, c(to), 0.5) : 1;
  if (a * b <= 0.001) return null;
  return <AbsoluteFill style={{ opacity: a * b }}>{children}</AbsoluteFill>;
};

// ---------------------------------------------------------------- drawings
/** A timeline from 100 to 500 CE that draws itself; marks are placed by the scene. */
const TimeLine: React.FC<{ at: string }> = ({ at }) => {
  const { t } = useT();
  const c = useCue();
  const p = ramp(t, c(at) + 0.3, 2);
  const x = (yr: number) => 360 + ((yr - 100) / 400) * 1200;
  return (
    <Svg>
      <DrawPath d={`M ${x(100)} 470 L ${x(500)} 470`} p={p} color={CHALK} width={4} len={1200} />
      {[100, 200, 300, 400, 500].map((yr) => (
        <g key={yr} opacity={p}>
          <line x1={x(yr)} y1={458} x2={x(yr)} y2={482} stroke={DIM} strokeWidth={3} />
          <text x={x(yr)} y={520} textAnchor="middle" fill={DIM} fontSize={24} fontFamily="SourceSans">{yr} CE</text>
        </g>
      ))}
    </Svg>
  );
};
/** A span bar on the timeline. */
const Span: React.FC<{ at: string; d?: number; from: number; to: number; y: number; c: string }> = ({ at, d = 0, from, to, y, c: col }) => {
  const { t } = useT();
  const c = useCue();
  const p = ramp(t, c(at) + d, 1.2);
  const x = (yr: number) => 360 + ((yr - 100) / 400) * 1200;
  return (
    <Svg>
      <DrawPath d={`M ${x(from)} ${y} L ${x(to)} ${y}`} p={p} color={col} width={14} len={x(to) - x(from)} />
    </Svg>
  );
};

/** A plain wheel with eight spokes, turning slowly. */
const Wheel: React.FC<{ c: string; size?: number; dim?: boolean }> = ({ c: col, size = 150, dim }) => {
  const { t } = useT();
  const r = size / 2 - 6;
  return (
    <svg width={size} height={size} viewBox={`${-size / 2} ${-size / 2} ${size} ${size}`} style={{ overflow: "visible", opacity: dim ? 0.55 : 1 }}>
      <g transform={`rotate(${t * 12})`} stroke={col} strokeWidth={4} fill="none" style={{ filter: `drop-shadow(0 0 8px ${col})` }}>
        <circle r={r} />
        <circle r={r * 0.22} />
        {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} y1={-r * 0.22} x2={0} y2={-r} transform={`rotate(${i * 45})`} />)}
      </g>
    </svg>
  );
};

/** Water lines flowing left to right: the storehouse as a stream, nothing that stays. */
const Stream: React.FC = () => {
  const { t } = useT();
  return (
    <svg width={1100} height={200} style={{ overflow: "hidden" }}>
      {[0, 1, 2, 3].map((k) => {
        const off = ((t * 90 + k * 160) % 260);
        return (
          <path key={k} d={`M ${-260 + off} ${40 + k * 40} q 40 -18 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0`}
            fill="none" stroke={k % 2 ? TEAL : ICE} strokeWidth={3} opacity={0.75} />
        );
      })}
    </svg>
  );
};

/** Three small icons for the nine images: a closed lotus, gold in filth, a seed in its husk. */
const Lotus: React.FC = () => (
  <svg width={200} height={170} viewBox="-100 -100 200 170" style={{ overflow: "visible", filter: `drop-shadow(0 0 10px ${ROSE})` }}>
    <path d="M 0 -80 C 40 -40 40 20 0 50 C -40 20 -40 -40 0 -80 Z" fill="rgba(255,143,163,0.2)" stroke={ROSE} strokeWidth={4} />
    <path d="M -10 40 C -70 20 -80 -30 -60 -50 C -40 -10 -20 20 -10 40 Z" fill="rgba(255,143,163,0.12)" stroke={ROSE} strokeWidth={3} />
    <path d="M 10 40 C 70 20 80 -30 60 -50 C 40 -10 20 20 10 40 Z" fill="rgba(255,143,163,0.12)" stroke={ROSE} strokeWidth={3} />
    <circle cx={0} cy={-15} r={10} fill="none" stroke={GOLD} strokeWidth={3} />
    <path d="M -14 15 Q 0 -6 14 15 Z" fill="none" stroke={GOLD} strokeWidth={3} />
  </svg>
);
const GoldInFilth: React.FC = () => (
  <svg width={220} height={170} viewBox="-110 -100 220 170" style={{ overflow: "visible" }}>
    <path d="M -100 40 C -80 -10 -40 -20 -10 -10 C 20 -30 70 -20 100 40 Z" fill="rgba(110,85,60,0.55)" stroke={DIM} strokeWidth={3} />
    <path d="M -20 0 L 0 -16 L 26 -6 L 18 14 L -10 16 Z" fill="rgba(228,194,122,0.6)" stroke={GOLD} strokeWidth={3}
      style={{ filter: `drop-shadow(0 0 8px ${GOLD})` }} />
  </svg>
);
const SeedInHusk: React.FC = () => (
  <svg width={200} height={170} viewBox="-100 -100 200 170" style={{ overflow: "visible" }}>
    <ellipse cx={0} cy={-15} rx={60} ry={80} fill="rgba(160,130,90,0.3)" stroke={WARM} strokeWidth={4} />
    <path d="M 0 -95 L 0 65" stroke={WARM} strokeWidth={2} opacity={0.6} />
    <ellipse cx={0} cy={-10} rx={22} ry={34} fill="rgba(143,212,154,0.35)" stroke={GREEN} strokeWidth={3} />
  </svg>
);

/** A spectrum from "negation" to "full of qualities"; a dot per school. */
const Spectrum: React.FC<{ at: string }> = ({ at }) => {
  const { t } = useT();
  const c = useCue();
  const p = ramp(t, c(at) + 0.3, 1.5);
  return (
    <Svg>
      <defs>
        <linearGradient id="aa71spec" gradientUnits="userSpaceOnUse" x1="300" x2="1620" y1="0" y2="0">
          <stop offset="0%" stopColor={ICE} /><stop offset="100%" stopColor={GOLD} />
        </linearGradient>
      </defs>
      <DrawPath d="M 300 420 L 1620 420" p={p} color="url(#aa71spec)" width={6} len={1320} glow={false} />
    </Svg>
  );
};
const Dot: React.FC<{ c: string }> = ({ c: col }) => (
  <div style={{ width: 22, height: 22, borderRadius: 11, background: col, boxShadow: `0 0 16px ${col}` }} />
);

/** A bell outline that rings (small swing). */
const Bell: React.FC<{ at: number }> = ({ at }) => {
  const { t } = useT();
  const sw = t > at ? Math.sin((t - at) * 9) * 10 * Math.exp(-(t - at) * 0.8) : 0;
  return (
    <svg width={180} height={180} viewBox="-90 -90 180 180" style={{ overflow: "visible", filter: `drop-shadow(0 0 10px ${GOLD})` }}>
      <g transform={`rotate(${sw} 0 -70)`} stroke={GOLD} strokeWidth={4} fill="rgba(228,194,122,0.15)">
        <path d="M 0 -70 C -40 -70 -45 -30 -48 10 C -50 35 -62 45 -70 55 L 70 55 C 62 45 50 35 48 10 C 45 -30 40 -70 0 -70 Z" />
        <circle cx={0} cy={68} r={10} />
      </g>
    </svg>
  );
};
/** A strip of sky: a soft gradient band with a cloud line. */
const Sky: React.FC = () => (
  <div style={{ width: 240, height: 150, borderRadius: 20, border: `3px solid ${ICE}`, overflow: "hidden",
    background: "linear-gradient(180deg, #4F8FC0, #A9DDF2)", boxShadow: `0 0 24px ${ICE}66` }}>
    <svg width={240} height={150}><path d="M 40 100 q 20 -30 50 -10 q 20 -25 50 0 q 30 -5 40 20 Z" fill="rgba(255,255,255,0.75)" /></svg>
  </div>
);

/** Short text that wraps inside a fixed width (for the phase columns). */
const Note: React.FC<{ c?: string; s?: number; w?: number; children: React.ReactNode }> = ({ c = CHALK, s = 22, w = 220, children }) =>
  <Glow color={c} size={s} style={{ whiteSpace: "normal", width: w, lineHeight: 1.25 }}>{children}</Glow>;

/** Moments: a row of small circles, each brightening in turn and passing. */
const Moments: React.FC = () => {
  const { t } = useT();
  return (
    <svg width={1000} height={120} style={{ overflow: "visible" }}>
      {Array.from({ length: 9 }).map((_, i) => {
        const ph = (((t * 1.4 - i * 0.33) % 3) + 3) % 3;
        const o = ph < 1 ? 1 - ph : 0;
        return <circle key={i} cx={60 + i * 110} cy={60} r={22} fill="none" stroke={ICE} strokeWidth={3} opacity={0.18 + 0.82 * o} />;
      })}
    </svg>
  );
};

/** A plain hand mirror (Shenxiu's image), with or without its stand, and dust settling. */
const Mirror: React.FC<{ stand?: number; dust?: number; c?: string }> = ({ stand = 1, dust = 0, c: col = ICE }) => (
  <svg width={240} height={280} viewBox="-120 -120 240 280" style={{ overflow: "visible" }}>
    <ellipse cx={0} cy={-30} rx={70} ry={82} fill="rgba(169,221,242,0.06)" stroke={col} strokeWidth={4} />
    <g opacity={stand} stroke={DIM} strokeWidth={5} fill="none" strokeLinecap="round">
      <path d="M 0 52 L 0 130 M -55 140 L 55 140 M -34 140 L 0 108 L 34 140" />
    </g>
    {Array.from({ length: 14 }).map((_, i) => (
      <circle key={i} cx={(rand(i + 7) - 0.5) * 110} cy={-30 + (rand(i + 19) - 0.5) * 130} r={2 + rand(i + 3) * 3}
        fill={DIM} opacity={dust * 0.9} />
    ))}
  </svg>
);

/** A crowd of simple heads; one, the friend's, is ringed once the seeing changes. Nothing covers any face. */
const Crowd: React.FC<{ p: number }> = ({ p }) => {
  const heads = Array.from({ length: 22 }).map((_, i) => ({
    x: 50 + (i % 11) * 90 + (rand(i + 20) - 0.5) * 30, y: 70 + Math.floor(i / 11) * 140 + (rand(i + 40) - 0.5) * 24,
  }));
  const f = heads[15];
  return (
    <svg width={1000} height={300} style={{ overflow: "visible" }}>
      {heads.map(({ x, y }, i) => (
        <g key={i} stroke={i === 15 ? CHALK : DIM} strokeWidth={3} fill="rgba(241,236,224,0.06)">
          <circle cx={x} cy={y} r={26} />
          <path d={`M ${x - 40} ${y + 66} Q ${x} ${y + 26} ${x + 40} ${y + 66}`} fill="none" />
        </g>
      ))}
      <circle cx={f.x} cy={f.y + 12} r={50 + (1 - p) * 30} fill="none" stroke={GOLD} strokeWidth={4} opacity={p} />
    </svg>
  );
};

// ---------------------------------------------------------------- scenes
const OpenScene: React.FC = () => (
  <AbsoluteFill>
    <Phase to="I am John Tan, known as Thusness">
      <Items items={[
        ["makes mind the one thing that is there", 960, 180, <Wd c={GOLD} s={40} serif>Mind-Only: one thing there?</Wd>],
        ["makes mind the one thing that is there", 560, 380, <K c={ROSE} s={30}>"mind is the one thing there"</K>, { d: 0.8, pop: true }],
        ["and that later readers put it in", 1360, 380, <K c={TEAL} s={30}>"later readers put that in"</K>, { pop: true }],
        ["and that later readers put it in", 960, 520, <Wd c={DIM} s={30}>who is right?</Wd>, { d: 1.5 }],
        ["And what does it mean for Buddha nature", 960, 640, <Wd c={CHALK} s={32} serif>and what does it mean for Buddha nature?</Wd>],
      ]} />
    </Phase>
    <Phase from="I am John Tan, known as Thusness">
      <Items items={[
        ["I am John Tan, known as Thusness", 960, 360, <Wd c={GOLD} s={60} serif>Yogācāra and Buddha Nature</Wd>, { d: 0.2 }],
        ["I am John Tan, known as Thusness", 960, 460, <Wd c={CHALK} s={32} serif>Is Mind-Only a substance view?</Wd>, { d: 0.5 }],
        ["I am John Tan, known as Thusness", 960, 580, <Wd c={DIM} s={28}>John Tan (Thusness) · my own notes</Wd>, { d: 0.8 }],
      ]} />
    </Phase>
  </AbsoluteFill>
);

const OrderScene: React.FC = () => (
  <AbsoluteFill>
    <TimeLine at="Start with the order" />
    <Span at="some time between" from={150} to={250} y={430} c={TEAL} />
    <Span at="Around the same centuries" from={200} to={350} y={400} c={GOLD} />
    <Span at="the Unravelling of the Intent" from={250} to={400} y={370} c={VIOLET} />
    <Span at="in the fourth and fifth centuries" from={300} to={500} y={340} c={ROSE} />
    <Items items={[
      ["Start with the order", 960, 120, <Wd c={WARM} s={40} serif>The order shows the weight</Wd>],
      ["The early canon already says", 200, 470, <K c={DIM} s={24}>early canon</K>, { pop: true }],
      ["The early canon already says", 960, 230, <Wd c={CHALK} s={28}>luminous is the mind · stained from outside</Wd>, { until: "some time between" }],
      ["some time between", 660, 590, <K c={TEAL} s={24}>Nāgārjuna · c. 150–250</K>, { pop: true }],
      ["The weight falls on emptiness", 960, 230, <Wd c={TEAL} s={28}>the weight: emptiness, mind included</Wd>, { until: "Around the same centuries" }],
      ["Around the same centuries", 920, 650, <K c={GOLD} s={24}>Buddha nature sūtras</K>, { pop: true }],
      ["every being can wake", 960, 230, <Wd c={GOLD} s={28}>the weight: every being can wake</Wd>, { until: "the Unravelling of the Intent" }],
      ["the Unravelling of the Intent", 1140, 710, <K c={VIOLET} s={24}>the Unravelling of the Intent · 3rd–4th c.</K>, { pop: true }],
      ["It calls the teaching on emptiness the second turning", 960, 230,
        <Wd c={VIOLET} s={26}>emptiness: the second turning, provisional · its own: the third</Wd>, { until: "began as a reading of emptiness" }],
      ["began as a reading of emptiness", 960, 230, <Wd c={VIOLET} s={28}>Yogācāra began as a reading of emptiness</Wd>, { until: "in the fourth and fifth centuries" }],
      ["It calls the teaching on emptiness the second turning", 1600, 300, <Wheel c={DIM} size={70} dim />, { pop: true, until: "in the fourth and fifth centuries" }],
      ["It calls the teaching on emptiness the second turning", 1700, 300, <Wheel c={TEAL} size={70} />, { d: 0.5, pop: true, until: "in the fourth and fifth centuries" }],
      ["It calls the teaching on emptiness the second turning", 1800, 300, <Wheel c={GOLD} size={70} />, { d: 1, pop: true, until: "in the fourth and fifth centuries" }],
      ["in the fourth and fifth centuries", 1400, 590, <K c={ROSE} s={24}>Asaṅga, Vasubandhu · 4th–5th c.</K>, { pop: true }],
      ["how experience is built", 960, 230, <Wd c={ROSE} s={28}>the weight: how experience is built, and turned</Wd>],
    ]} />
  </AbsoluteFill>
);

const LaterScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const p = ramp(t, c("joins the two strands") + 0.4, 1.6);
  return (
    <AbsoluteFill>
      <Svg>
        <DrawPath d="M 160 250 C 400 250 520 340 700 340" p={p} color={GOLD} width={5} len={600} />
        <DrawPath d="M 160 430 C 400 430 520 340 700 340" p={p} color={ICE} width={5} len={600} />
        <DrawPath d="M 700 340 L 780 340" p={ramp(t, c("joins the two strands") + 1.8, 0.6)} color={CHALK} width={6} len={80} />
      </Svg>
      <Items items={[
        ["joins the two strands", 960, 110, <Wd c={GOLD} s={38} serif>The Laṅkāvatāra Sūtra, before 443</Wd>],
        ["joins the two strands", 260, 210, <Wd c={GOLD} s={24}>luminous</Wd>, { d: 0.4 }],
        ["joins the two strands", 260, 470, <Wd c={ICE} s={24}>empty</Wd>, { d: 0.4 }],
        ["joins the two strands", 520, 560, <Wd c={CHALK} s={26}>the two strands joined</Wd>, { d: 1.6 }],
        ["China makes them one mind", 960, 300, <K c={VIOLET} s={28}>China</K>, { pop: true }],
        ["China makes them one mind", 960, 370, <Wd c={CHALK} s={24}>one mind · sudden, direct seeing</Wd>, { d: 0.6 }],
        ["Tibet argues over how to hold", 1280, 480, <K c={TEAL} s={28}>Tibet</K>, { pop: true }],
        ["Tibet argues over how to hold", 1280, 550, <Wd c={CHALK} s={24}>how to hold emptiness and clarity together</Wd>, { d: 0.6 }],
        ["Japanese critics ask whether", 1560, 660, <K c={ROSE} s={28}>Japan, 1990s</K>, { pop: true }],
        ["Japanese critics ask whether", 1560, 730, <Wd c={CHALK} s={24}>has a ground been let back in?</Wd>, { d: 0.6 }],
      ]} />
    </AbsoluteFill>
  );
};

const StrandsScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const p = ramp(t, c("Two strands run through all of it") + 0.5, 1.8);
  return (
    <AbsoluteFill>
      <Svg>
        <DrawPath d="M 360 300 L 1560 300" p={p} color={GOLD} width={5} len={1200} />
        <DrawPath d="M 360 420 L 1560 420" p={p} color={ICE} width={5} len={1200} />
      </Svg>
      <Items items={[
        ["Two strands run through all of it", 960, 130, <Wd c={CHALK} s={40} serif>Two strands, all the way through</Wd>],
        ["Two strands run through all of it", 960, 262, <Wd c={GOLD} s={26}>the mind is luminous</Wd>, { d: 1 }],
        ["Two strands run through all of it", 960, 382, <Wd c={ICE} s={26}>nothing has a nature of its own</Wd>, { d: 1.6 }],
        ["No period drops either one", 960, 510, <K c={CHALK} s={28}>no period drops either · each tilts toward one</K>, { pop: true }],
        ["is not luminosity against emptiness", 960, 610, <SK c={DIM} s={28} at="It is over how to hold the two together">luminosity against emptiness</SK>],
        ["It is over how to hold the two together", 960, 710, <Wd c={TEAL} s={32} serif>how to hold the two · neither made a ground</Wd>, { d: 0.6 }],
      ]} />
    </AbsoluteFill>
  );
};

const EightScene: React.FC = () => {
  const senses = ["eye", "ear", "nose", "tongue", "body"];
  return (
    <AbsoluteFill>
      <Items items={[
        ["mean by mind", 960, 120, <Wd c={CHALK} s={40} serif>What does Yogācāra mean by mind?</Wd>],
        ["It counts eight consciousnesses", 960, 215, <Wd c={DIM} s={28}>eight consciousnesses</Wd>],
        ...senses.map((s, i) => ["Five for the senses", 200 + i * 140, 340, <K c={DIM} s={24}>{s}</K>, { d: i * 0.25, pop: true }] as It),
        ["A mental consciousness that thinks", 1010, 340, <K c={ICE} s={24}>mental: thinks, recognises</K>, { pop: true }],
        ["An afflicted mind", 1390, 340, <K c={ROSE} s={24}>afflicted mind</K>, { pop: true }],
        ["And the storehouse consciousness", 1700, 340, <K c={GOLD} s={24}>storehouse</K>, { pop: true }],
        ["And the storehouse consciousness", 960, 450, <Wd c={CHALK} s={26}>actions leave seeds · they ripen as a world and a self</Wd>, { d: 1.5 }],
        ["takes the storehouse for a self", 1440, 545, <SK c={ROSE} s={24} at="But the storehouse is a stream" d={0.4}>afflicted mind: "the storehouse is me"</SK>],
        ["But the storehouse is a stream", 960, 710, <Stream />],
        ["But the storehouse is a stream", 480, 545, <Wd c={TEAL} s={28}>a stream, not a fixed thing</Wd>, { d: 0.6 }],
      ]} />
    </AbsoluteFill>
  );
};

const DependentScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["All eight are the dependent nature", 960, 140, <Wd c={ICE} s={40} serif>All eight: the dependent nature</Wd>],
      ["conditioned, moment by moment", 960, 290, <Moments />],
      ["conditioned, moment by moment", 960, 400, <Wd c={CHALK} s={28}>conditioned, moment by moment</Wd>, { d: 0.5 }],
      ["mind with its habits", 960, 540, <Box c={GOLD} w={640} title="what Dzogchen calls sem" sub="mind with its habits" />, { pop: true }],
      ["It is not a pure awareness waiting underneath", 960, 700,
        <SK c={ROSE} s={28} at="It is not a pure awareness waiting underneath" d={1.6}>a pure awareness waiting underneath</SK>],
    ]} />
  </AbsoluteFill>
);

const TurnScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Flow x1={790} y1={380} x2={1130} y2={380} color={GOLD} p={ramp(t, c("become four wisdoms"), 1)} />
      <Flow x1={700} y1={520} x2={1180} y2={520} color={ICE} p={ramp(t, c("and the storehouse becomes mirror wisdom") + 0.5, 1)} />
      <Items items={[
        ["Its line between ordinary and awakened mind", 960, 120, <Wd c={CHALK} s={38} serif>consciousness | wisdom</Wd>],
        ["comes the turning of the basis", 960, 230, <K c={GOLD} s={30}>the turning of the basis</K>, { pop: true }],
        ["become four wisdoms", 560, 380, <K c={DIM} s={28}>eight consciousnesses</K>, { pop: true }],
        ["become four wisdoms", 1360, 380, <K c={GOLD} s={28}>four wisdoms</K>, { d: 0.9, pop: true }],
        ["and the storehouse becomes mirror wisdom", 560, 520, <K c={DIM} s={26}>storehouse</K>, { pop: true }],
        ["and the storehouse becomes mirror wisdom", 1360, 520, <K c={ICE} s={26}>mirror wisdom</K>, { d: 1.3, pop: true }],
        ["That is the nearest", 960, 680, <Wd c={DIM} s={28}>the nearest to Dzogchen's line: sem and rigpa</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const PartScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["But the two part here", 960, 120, <Wd c={WARM} s={40} serif>Where the two part</Wd>],
      ["wisdom is the result of a long transformation", 540, 330, <Box c={VIOLET} w={640} title="Yogācāra" sub="wisdom: the result of a long transformation" />, { pop: true }],
      ["is not produced. It is recognised", 1380, 330, <Box c={TEAL} w={640} title="Dzogchen" sub="rigpa: not produced · recognised" />, { pop: true }],
      ["draws the line himself", 960, 510, <Wd c={CHALK} s={28}>Longchenpa: Mind-Only says the eight turn into wisdom</Wd>],
      ["draws the line himself", 960, 570, <Wd c={CHALK} s={28}>here, wisdom is only made manifest</Wd>, { d: 2.5 }],
      ["and the difference is vast", 960, 690, <K c={GOLD} s={32}>"the difference is vast"</K>, { pop: true }],
    ]} />
  </AbsoluteFill>
);

const StanceScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["Where do I stand", 960, 110, <Wd c={GOLD} s={40} serif>Where I stand</Wd>],
      ["I do not deny luminous clarity", 960, 200, <Wd c={CHALK} s={28}>luminous clarity: not denied · read without substance</Wd>],
      ["Sem is appearing held by the habit of fixing", 540, 360, <Box c={ROSE} w={640} title="sem" sub="appearing held by the habit of fixing" />, { pop: true }],
      ["is the knowing that does not move into fixing", 1380, 360, <Box c={TEAL} w={640} title="rigpa" sub="knowing that does not move into fixing" />, { pop: true }],
      ["Not a lower mind and a higher mind", 960, 520, <SK c={DIM} s={28} at="One appearing, fixed or not fixed">a lower mind · a higher mind</SK>],
      ["One appearing, fixed or not fixed", 960, 620, <Wd c={GOLD} s={38} serif>one appearing: fixed, or not fixed</Wd>, { d: 0.4 }],
      ["So are the four wisdoms", 960, 730, <K c={ICE} s={26}>the eight consciousnesses: empty · the four wisdoms: empty too</K>, { d: -1.5, pop: true }],
    ]} />
  </AbsoluteFill>
);

const ReadingsScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["Scholars read him in two ways", 960, 130, <Wd c={CHALK} s={38} serif>Two readings of Vasubandhu</Wd>],
      ["One says he was an idealist", 540, 380, <Box c={ROSE} w={640} title="an idealist" sub="only mind is there" />, { pop: true }],
      ["The other says he was not describing", 1380, 380,
        <Box c={TEAL} w={640} title="not what the world is made of" sub="how the mind builds a world" />, { pop: true }],
      ["He was showing how the mind builds a world", 1380, 560, <Wd c={CHALK} s={26}>and then gets caught in it</Wd>, { d: 1.5 }],
    ]} />
  </AbsoluteFill>
);

const PassagesScene: React.FC = () => (
  <AbsoluteFill>
    <Phase to="And in the Thirty Verses">
      <Items items={[
        ["Two passages settle it for me", 960, 150, <Wd c={CHALK} s={38} serif>Two passages</Wd>],
        ["In the Twenty Verses", 960, 280, <K c={VIOLET} s={30}>Twenty Verses</K>, { pop: true }],
        ["itself is a construction, without a self", 960, 420, <Wd c={GOLD} s={36} serif>mind-only itself: a construction, without a self</Wd>],
        ["is not exempt", 960, 560, <K c={TEAL} s={30}>mind-only is not exempt</K>, { pop: true }],
      ]} />
    </Phase>
    <Phase from="And in the Thirty Verses">
      <Items items={[
        ["And in the Thirty Verses", 960, 140, <K c={VIOLET} s={30}>Thirty Verses</K>, { pop: true }],
        ["set up even something small", 960, 280, <K c={ROSE} s={26}>set up even something small: "this is mind-only"</K>],
        ["you are not abiding in", 960, 400, <Wd c={CHALK} s={30}>something grasped → not abiding in mind-only</Wd>],
        ["That is a warning against exactly the substance reading", 960, 540, <Wd c={GOLD} s={34} serif>a warning against the substance reading</Wd>],
      ]} />
    </Phase>
  </AbsoluteFill>
);

const ExistsScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["So where does the substance come in", 960, 120, <Wd c={WARM} s={38} serif>Where does the substance come in?</Wd>],
      ["one early verse says the imagining", 960, 260, <Wd c={CHALK} s={32} serif>one early verse: "the imagining … exists"</Wd>],
      ["Read with a substance habit", 640, 420, <SK c={DIM} s={28} at="Read with a substance habit" d={1.5}>subject</SK>],
      ["Read with a substance habit", 1280, 420, <SK c={DIM} s={28} at="Read with a substance habit" d={1.8}>object</SK>],
      ["Read with a substance habit", 960, 420, <Wd c={ROSE} s={26}>+ a substance habit</Wd>, { d: 0.5 }],
      ["Read with a substance habit", 960, 570, <K c={ROSE} s={30}>a mind-stuff left over?</K>, { d: 2.4, pop: true }],
    ]} />
  </AbsoluteFill>
);

const FirmScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["Then later systems made it firm", 960, 120, <Wd c={WARM} s={38} serif>Later systems made it firm</Wd>],
      ["as holding the dependent nature truly established", 960, 270, <K c={ROSE} s={26}>Tibetan school-books: the dependent nature "truly established"</K>, { pop: true }],
      ["a ninth, pure consciousness was read in", 960, 390, <K c={ROSE} s={26}>China: a ninth, pure consciousness read in</K>, { pop: true }],
      ["is right in large part", 960, 540, <Wd c={CHALK} s={32} serif>later readers added the substance:</Wd>],
      ["is right in large part", 960, 620, <Wd c={GOLD} s={30}>in large part · not wholly</Wd>, { d: 1 }],
    ]} />
  </AbsoluteFill>
);

const PotentialScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Phase to="And what turns the storehouse">
        <Items items={[
          ["What about Buddha nature in", 960, 120, <Wd c={GOLD} s={38} serif>Buddha nature in Yogācāra itself?</Wd>],
          ["What about Buddha nature in", 960, 210, <Wd c={DIM} s={26}>classical Yogācāra said little about it</Wd>, { d: 2 }],
          ["It spoke of potential", 960, 300, <K c={GOLD} s={30}>potential: a disposition for waking up</K>, { pop: true }],
          ["separates a potential naturally present", 560, 450, <Box c={TEAL} w={560} title="naturally present" sub="Asaṅga: one kind" />, { pop: true }],
          ["separates a potential naturally present", 1360, 450, <Box c={ICE} w={560} title="acquired by practice" sub="the other kind" />, { d: 1.6, pop: true }],
          ["school went further", 960, 640, <K c={ROSE} s={26}>Xuanzang's school: only some beings can become buddhas</K>, { pop: true }],
        ]} />
      </Phase>
      <Phase from="And what turns the storehouse">
        <Flow x1={620} y1={300} x2={820} y2={300} color={GOLD} p={ramp(t, c("the impressions left by hearing the teaching") + 0.6, 0.8)} />
        <Flow x1={1100} y1={300} x2={1300} y2={300} color={GOLD} p={ramp(t, c("the impressions left by hearing the teaching") + 1.4, 0.8)} />
        <Items items={[
          ["And what turns the storehouse", 960, 120, <Wd c={CHALK} s={38} serif>What turns the storehouse?</Wd>],
          ["the impressions left by hearing the teaching", 450, 300, <K c={TEAL} s={26}>hearing the teaching</K>, { pop: true }],
          ["the impressions left by hearing the teaching", 960, 300, <K c={GOLD} s={26}>impressions</K>, { d: 0.9, pop: true }],
          ["the impressions left by hearing the teaching", 1480, 300, <K c={ICE} s={26}>the storehouse turns</K>, { d: 1.7, pop: true }],
          ["Waking comes from conditions met", 960, 430, <Wd c={TEAL} s={32} serif>waking: from conditions met</Wd>],
          ["Waking comes from conditions met", 960, 520, <SK c={DIM} s={26} at="Waking comes from conditions met" d={2.6}>a buddha already sitting inside</SK>, { d: 1.6 }],
          ["own version is modest", 960, 630, <Wd c={CHALK} s={28}>Yogācāra's own version: modest</Wd>],
          ["came largely with the merger", 960, 720, <K c={ROSE} s={26}>"a pure mind already inside" came largely with the merger</K>, { pop: true }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

const LankaScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Phase to="And it corrects itself">
        <Items items={[
          ["is where the two meet", 960, 120, <Wd c={GOLD} s={38} serif>The Laṅkāvatāra: where the two meet</Wd>],
          ["as an ocean, stirred into waves", 960, 330, <Stream />],
          ["as an ocean, stirred into waves", 960, 480, <Wd c={ICE} s={28}>the storehouse: an ocean, stirred into waves</Wd>, { d: 0.6 }],
          ["It calls Buddha nature the storehouse", 960, 600, <K c={GOLD} s={30}>Buddha nature = the storehouse</K>, { pop: true }],
        ]} />
      </Phase>
      <Phase from="And it corrects itself">
        <Flow x1={1180} y1={600} x2={1380} y2={600} color={TEAL} p={ramp(t, c("passes on to imagelessness"), 0.8)} />
        <Items items={[
          ["And it corrects itself", 960, 120, <Wd c={WARM} s={38} serif>And it corrects itself</Wd>],
          ["is not the self of the philosophers", 960, 260, <SK c={ROSE} s={28} at="is not the self of the philosophers" d={1.2}>Buddha nature: the self of the philosophers</SK>],
          ["It means emptiness", 960, 410, <Box c={ICE} w={820} title="it means emptiness" sub="taught to draw in those who fear selflessness" />, { pop: true }],
          ["a stage to pass through", 900, 600, <K c={CHALK} s={28}>mind-only: a stage to pass through</K>, { pop: true }],
          ["passes on to imagelessness", 1560, 600, <K c={TEAL} s={28}>imagelessness</K>, { d: 0.7, pop: true }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

const MirrorScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const dust = ramp(t, c("the mind is a bright mirror's stand") + 1, 1.5) * (1 - ramp(t, c("keep rubbing it, let no dust gather") + 1, 1.5));
  const stand = 1 - ramp(t, c("the bright mirror has no stand") + 1, 1);
  return (
    <AbsoluteFill>
      <Phase to="In the oldest copy">
        <Items items={[
          ["Chan took up this", 960, 110, <Wd c={CHALK} s={38} serif>Chan took up the sūtra</Wd>],
          ["is said to have handed it to", 960, 190, <Wd c={DIM} s={26}>Bodhidharma to Huike, it is said</Wd>],
          ["Then the mirror became the test", 960, 260, <K c={GOLD} s={28}>the mirror becomes the test</K>, { pop: true }],
          ["the mind is a bright mirror's stand", 540, 460, <Mirror dust={dust} />, { pop: true }],
          ["the mind is a bright mirror's stand", 540, 640, <Wd c={ICE} s={26}>Shenxiu: the mind is a bright mirror's stand</Wd>],
          ["keep rubbing it, let no dust gather", 540, 700, <Wd c={DIM} s={24}>keep rubbing it, let no dust gather</Wd>],
          ["the bright mirror has no stand", 1380, 460, <Mirror stand={stand} c={TEAL} />, { pop: true }],
          ["the bright mirror has no stand", 1380, 640, <Wd c={TEAL} s={26}>Huineng: the bright mirror has no stand</Wd>],
        ]} />
      </Phase>
      <Phase from="In the oldest copy">
        <Items items={[
          ["In the oldest copy", 960, 130, <Wd c={CHALK} s={38} serif>Huineng's verse, two copies</Wd>],
          ["is always clear and pure", 540, 350, <Box c={ICE} w={660} title="the oldest copy" sub="Buddha nature is always clear and pure" />, { pop: true }],
          ["fundamentally there is not a single thing", 1380, 350, <Box c={GOLD} w={660} title="a later edition" sub="fundamentally there is not a single thing" />, { pop: true }],
          ["Even the verse against the mirror was rewritten", 960, 560, <K c={WARM} s={28}>even the verse against the mirror was rewritten</K>, { pop: true }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

const MazuScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["taught: this very mind is Buddha", 960, 150, <Wd c={CHALK} s={38} serif>Mazu</Wd>],
      ["taught: this very mind is Buddha", 960, 330, <SK c={GOLD} s={36} at="not mind, not Buddha" d={0.8}>this very mind is Buddha</SK>, { pop: true }],
      ["to those who held on to it", 960, 450, <Wd c={DIM} s={26}>to those who held on to it:</Wd>],
      ["not mind, not Buddha", 960, 590, <Wd c={TEAL} s={52} serif>not mind, not Buddha</Wd>, { d: 0.3 }],
    ]} />
  </AbsoluteFill>
);

const WhyScene: React.FC = () => {
  const faults = ["faint-heartedness", "contempt for others", "cherishing oneself above all"];
  return (
    <AbsoluteFill>
      <Items items={[
        ["Why teach Buddha nature at all", 960, 120, <Wd c={WARM} s={38} serif>Why teach Buddha nature at all?</Wd>],
        ["empty like clouds and dreams", 960, 210, <Wd c={DIM} s={26}>if everything is empty, like clouds and dreams</Wd>],
        ["The Jewel Lineage asks this itself", 960, 300, <Wd c={CHALK} s={28}>the Jewel Lineage asks this itself</Wd>],
        ...faults.map((f, i) => ["Its answer: to remove", 480 + i * 480, 430,
          <SK c={ROSE} s={26} at="A teaching for a purpose, pointing past itself" d={-1.6 + i * 0.4}>{f}</SK>, { d: 0.8 + i * 1.2 }] as It),
        ["A teaching for a purpose, pointing past itself", 960, 620, <Wd c={GOLD} s={34} serif>a teaching for a purpose, pointing past itself</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const TibetScene: React.FC = () => (
  <AbsoluteFill>
    <Phase to="For one line, Buddha nature is emptiness">
      <Items items={[
        ["In Tibet the debate turned on one verse", 960, 160, <Wd c={CHALK} s={38} serif>Tibet: one verse</Wd>],
        ["the element is empty of the stains", 960, 330, <K c={ICE} s={32}>empty of the stains</K>, { pop: true }],
        ["but not empty of the qualities", 960, 460, <K c={GOLD} s={32}>not empty of the qualities</K>, { pop: true }],
      ]} />
    </Phase>
    <Phase from="For one line, Buddha nature is emptiness">
      <Spectrum at="For one line, Buddha nature is emptiness" />
      <Items items={[
        ["For one line, Buddha nature is emptiness", 960, 140, <Wd c={CHALK} s={34} serif>One verse, read two ways</Wd>],
        ["For one line, Buddha nature is emptiness", 300, 420, <Dot c={ICE} />, { d: 0.6, pop: true }],
        ["For one line, Buddha nature is emptiness", 520, 320, <Wd c={ICE} s={24}>emptiness: a negation, nothing in its place</Wd>, { d: 0.8 }],
        ["For another, it is luminosity", 1620, 420, <Dot c={GOLD} />, { pop: true }],
        ["For another, it is luminosity", 1420, 320, <Wd c={GOLD} s={24}>luminosity, full of qualities</Wd>, { d: 0.2 }],
        ["said the ultimate is empty of other", 1420, 540, <K c={GOLD} s={24}>Jonang: empty of other, not of itself</K>, { pop: true }],
      ]} />
    </Phase>
  </AbsoluteFill>
);

const SchoolsScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["And are a buddha's qualities already there", 960, 120, <Wd c={CHALK} s={38} serif>A buddha's qualities: already there?</Wd>],
      ["part most clearly", 960, 200, <Wd c={DIM} s={26}>Tsongkhapa's school and Mipham part most clearly</Wd>],
      ["the mind's emptiness has always been there", 520, 340, <Box c={ICE} w={660} title="Gelug" sub="the mind's emptiness: always there" />, { pop: true }],
      ["the qualities grow on the path", 520, 480, <K c={ICE} s={26}>the qualities grow on the path</K>, { pop: true }],
      ["the qualities are there from the beginning", 1400, 340, <Box c={GOLD} w={660} title="Mipham" sub="the qualities: there from the beginning, not newly produced" />, { pop: true }],
      ["like a knife in a sheath", 1400, 480, <K c={GOLD} s={24}>a knife in a sheath · a gem covered with mud</K>, { pop: true }],
      ["they appear as if newly arisen", 1400, 570, <Wd c={CHALK} s={24}>cleared: they appear as if newly arisen</Wd>],
      ["And he guards it", 1400, 660, <K c={TEAL} s={24}>Buddha nature: empty of its own essence</K>, { pop: true }],
    ]} />
  </AbsoluteFill>
);

const RiskScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["Each side has its risk", 960, 120, <Wd c={WARM} s={40} serif>Each side has its risk</Wd>],
      ["keeps the negation clean", 520, 320, <Box c={ICE} w={640} title="Gelug" sub="keeps the negation clean" />, { pop: true }],
      ["can become a produced result", 520, 490, <K c={ROSE} s={26}>buddhahood: a produced result?</K>, { pop: true }],
      ["a mirror in a box", 1400, 320, <Box c={GOLD} w={640} title="Mipham's images" sub="a knife in a sheath · a mirror in a box" />, { pop: true }],
      ["into something hidden, waiting to be uncovered", 1400, 490, <K c={ROSE} s={26}>something hidden, waiting to be uncovered?</K>, { pop: true }],
    ]} />
  </AbsoluteFill>
);

const EastScene: React.FC = () => (
  <AbsoluteFill>
    <Phase to="turned it: not all beings have Buddha nature">
      <Items items={[
        ["In China, one great text made Buddha nature", 960, 150, <Wd c={CHALK} s={38} serif>China: one great text</Wd>],
        ["In China, one great text made Buddha nature", 640, 320, <K c={GOLD} s={28}>Buddha nature</K>, { d: 1, pop: true }],
        ["In China, one great text made Buddha nature", 1280, 320, <K c={ICE} s={28}>the storehouse</K>, { d: 1.6, pop: true }],
        ["one mind with two aspects", 960, 460, <Wd c={VIOLET} s={36} serif>one mind, two aspects</Wd>],
      ]} />
    </Phase>
    <Phase from="turned it: not all beings have Buddha nature" to="named the danger: a source from which all things come">
      <Items items={[
        ["turned it: not all beings have Buddha nature", 960, 140, <Wd c={CHALK} s={38} serif>Dōgen turned it</Wd>],
        ["turned it: not all beings have Buddha nature", 960, 280, <K c={GOLD} s={40}>悉有佛性</K>, { pop: true }],
        ["turned it: not all beings have Buddha nature", 960, 410, <SK c={DIM} s={28} at="but the whole of beings is Buddha nature" d={0.3}>all beings have Buddha nature</SK>, { d: 0.6 }],
        ["but the whole of beings is Buddha nature", 960, 540, <K c={TEAL} s={30}>the whole of beings is Buddha nature</K>, { d: 0.6, pop: true }],
      ]} />
    </Phase>
    <Phase from="named the danger: a source from which all things come">
      <Items items={[
        ["named the danger: a source from which all things come", 960, 140, <Wd c={WARM} s={38} serif>Japan: Matsumoto</Wd>],
        ["named the danger: a source from which all things come", 960, 330,
          <Box c={ROSE} w={900} title="the danger" sub="a source from which all things come, outside dependent origination" />, { pop: true }],
        ["I think he named the danger exactly", 960, 520, <Wd c={GOLD} s={30}>named exactly</Wd>],
        ["It can hide in any word", 960, 640, <K c={TEAL} s={30}>not in one word: it can hide in any word</K>, { pop: true }],
      ]} />
    </Phase>
  </AbsoluteFill>
);

const SevenScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Flow x1={860} y1={380} x2={600} y2={540} color={ROSE} p={ramp(t, c("can be held through the logic of substance"), 0.8)} />
      <Flow x1={1060} y1={380} x2={1320} y2={540} color={TEAL} p={ramp(t, c("or the logic of dependency"), 0.8)} />
      <Items items={[
        ["through my seven phases", 960, 120, <Wd c={GOLD} s={40} serif>Read through the seven phases</Wd>],
        ["does not belong to one phase", 960, 210, <Wd c={DIM} s={28}>a key idea does not belong to one phase</Wd>],
        ["The same luminous mind, the same mirror", 960, 340, <K c={CHALK} s={30}>the same luminous mind · the same mirror</K>, { pop: true }],
        ["can be held through the logic of substance", 520, 590, <K c={ROSE} s={30}>the logic of substance</K>, { d: 0.6, pop: true }],
        ["or the logic of dependency", 1400, 590, <K c={TEAL} s={30}>the logic of dependency</K>, { d: 0.6, pop: true }],
      ]} />
    </AbsoluteFill>
  );
};

const MapScene: React.FC = () => {
  const { t, fps } = useT();
  const c = useCue();
  const x = (n: number) => 240 + (n - 1) * 240;
  const col = (n: number) => (n === 3 ? DIM : n <= 4 ? ROSE : TEAL);
  const on = (n: number) => {
    const at: Record<number, string> = { 1: "Held as a thing", 2: "is the oneness of phase two", 3: "Held as a thing", 4: "the mirror of phase four",
      5: "at his best", 6: "phase six, presence is empty", 7: "emptiness and clarity together: phase seven" };
    return at[n];
  };
  return (
    <AbsoluteFill>
      {[1, 2, 3, 4, 5, 6, 7].map((n) => {
        const a = c(on(n)) + (n === 3 ? 0.6 : 0);
        return (
          <At key={n} x={x(n)} y={240} o={ramp(t, a, 0.5) * (n === 3 ? 0.5 : 1)} s={pop(t, fps, a)}>
            <div style={{ width: 62, height: 62, borderRadius: 31, border: `3px solid ${col(n)}`, display: "flex", alignItems: "center",
              justifyContent: "center", boxShadow: `0 0 18px ${col(n)}66` }}><Wd c={col(n)} s={30}>{n}</Wd></div>
          </At>
        );
      })}
      <Items items={[
        ["Held as a thing", 960, 80, <Wd c={CHALK} s={34} serif>The history, phase by phase</Wd>],
        ["Held as a thing", 720, 160, <Wd c={ROSE} s={24}>held as substance</Wd>, { d: 0.6 }],
        ["at his best", 1440, 160, <Wd c={TEAL} s={24}>without a ground</Wd>, { d: 0.6 }],
        ["Held as a thing", x(1), 400, <Note c={ROSE}>the luminous mind held as a thing: the Witness, a buddha within</Note>, { d: 0.4 }],
        ["is the oneness of phase two", x(2), 400, <Note c={ROSE}>one mind, two aspects: oneness</Note>],
        ["the mirror of phase four", x(4), 400, <Note c={ROSE}>mirror wisdom · the ocean under the waves · qualities waiting</Note>],
        ["at his best", x(5), 400, <Note c={TEAL}>Vasubandhu at his best · the mirror with no stand</Note>],
        ["phase five, no mirror reflecting", x(5), 510, <Note c={DIM} s={20}>no mirror reflecting</Note>],
        ["phase six, presence is empty", x(6), 400, <Note c={TEAL}>Nāgārjuna · Buddha nature as emptiness</Note>],
        ["phase six, presence is empty", x(6), 510, <Note c={DIM} s={20}>presence is empty</Note>, { d: 0.6 }],
        ["emptiness and clarity together: phase seven", x(7), 400, <Note c={TEAL}>not mind, not Buddha · emptiness and clarity together</Note>],
        ["It was always so", x(7), 510, <Note c={DIM} s={20}>it was always so</Note>],
        ["already works at phase five", 560, 640, <K c={TEAL} s={24}>Yogācāra at its best: phase five</K>, { pop: true }],
        ["Its risk lies at phase four", 1360, 640, <K c={ROSE} s={24}>its risk: phase four, settling as a mirror</K>, { pop: true }],
        ["a debate over phases six and seven", 960, 730, <K c={GOLD} s={24}>the Tibetan debate: phases six and seven</K>, { pop: true }],
      ]} />
    </AbsoluteFill>
  );
};

const TestScene: React.FC = () => {
  const words: [string, string][] = [["mind", CHALK], ["consciousness", ICE], ["awareness", TEAL], ["luminosity", GOLD], ["Presence", VIOLET], ["Buddha nature", GREEN]];
  return (
    <AbsoluteFill>
      <Items items={[
        ["So here is where I stand", 960, 120, <Wd c={GOLD} s={40} serif>Where I stand</Wd>],
        ["The test is the same for every word", 960, 210, <Wd c={DIM} s={28}>one test for every word</Wd>],
        ...words.map(([w, col], i) => ["Mind, consciousness, awareness, luminosity, Presence, Buddha nature", 260 + i * 280, 320,
          <K c={col} s={26}>{w}</K>, { d: i * 0.5, pop: true }] as It),
        ["Is it found standing on its own, apart from the appearing", 960, 450, <Wd c={CHALK} s={34} serif>found standing on its own, apart from the appearing?</Wd>],
        ["If it is, the ground has come back", 560, 600, <Box c={ROSE} w={560} title="yes" sub="the ground has come back" />, { pop: true }],
        ["If it is not, the word can be used freely", 1360, 600, <Box c={TEAL} w={560} title="no" sub="the word can be used freely" />, { pop: true }],
      ]} />
    </AbsoluteFill>
  );
};

const HabitScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const flow = ramp(t, c("a pure Witness on one side and a passing world on the other") + 1, 1);
  return (
    <AbsoluteFill>
      <Svg>
        {[0, 1, 2].map((k) => {
          const x = 1100 + ((t * 70 + k * 150) % 450);
          return <circle key={k} cx={x} cy={470} r={16} fill="none" stroke={ICE} strokeWidth={3} opacity={flow * 0.8} />;
        })}
        <line x1={960} y1={380} x2={960} y2={560} stroke={DIM} strokeWidth={3} strokeDasharray="8 8" opacity={flow} />
      </Svg>
      <Items items={[
        ["And substance is first a habit, not a doctrine", 960, 130, <Wd c={WARM} s={38} serif>Substance is first a habit, not a doctrine</Wd>],
        ["I added it myself", 960, 230, <Wd c={DIM} s={28}>I added it myself · before 1997</Wd>],
        ["a pure Witness on one side and a passing world on the other", 620, 470,
          <SK c={ROSE} s={28} at="No one taught me that. The mind supplies it" d={2}>a pure Witness</SK>, { pop: true }],
        ["a pure Witness on one side and a passing world on the other", 1320, 400, <Wd c={ICE} s={24}>a passing world</Wd>, { d: 1 }],
        ["No one taught me that. The mind supplies it", 960, 640, <Wd c={CHALK} s={30}>no one taught me that: the mind supplies it</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const PositionScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["On Buddha nature, my position is short", 960, 150, <Wd c={GOLD} s={40} serif>Buddha nature: my position</Wd>],
      ["It is not a hidden", 960, 300, <SK c={ROSE} s={28} at="It is the empty, knowing clarity of appearing">a hidden, already-perfect awareness</SK>],
      ["It is the empty, knowing clarity of appearing", 960, 440, <Wd c={TEAL} s={36} serif>the empty, knowing clarity of appearing</Wd>, { d: 0.4 }],
      ["recognised rather than uncovered", 960, 570, <K c={GOLD} s={28}>recognised, not uncovered · empty like everything else</K>, { pop: true }],
    ]} />
  </AbsoluteFill>
);

const UncoverScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const aside = ramp(t, c("Recognising pictures nothing hidden") + 0.6, 1);
  return (
    <AbsoluteFill>
      <Phase to="Think of a friend's face in a crowd">
        <Items items={[
          ["What is the difference", 960, 110, <Wd c={CHALK} s={38} serif>Uncovering, or recognising?</Wd>],
        ]} />
        <AbsoluteFill style={{ opacity: 1 - 0.55 * aside }}>
          <Items items={[
            ["Uncovering pictures something already there", 520, 240, <SK c={WARM} s={30} at="Recognising pictures nothing hidden" d={0.3}>uncovering</SK>, { pop: true }],
            ["Uncovering pictures something already there", 520, 330, <Wd c={CHALK} s={24}>something complete, hidden</Wd>, { d: 1 }],
            ["like gold under dirt", 520, 470, <GoldInFilth />, { pop: true }],
            ["The path removes the covering", 520, 620, <Wd c={DIM} s={24}>remove the covering, find the thing</Wd>],
          ]} />
        </AbsoluteFill>
        <Items items={[
          ["Recognising pictures nothing hidden", 1400, 240, <K c={TEAL} s={30}>recognising</K>, { pop: true }],
          ["Recognising pictures nothing hidden", 1400, 330, <Wd c={CHALK} s={24}>nothing hidden</Wd>, { d: 0.8 }],
        ]} />
      </Phase>
      <Phase from="Think of a friend's face in a crowd" to="the very appearing that was here before">
        <At x={960} y={400}><Crowd p={ramp(t, c("What changed was the seeing"), 1)} /></At>
        <Items items={[
          ["Think of a friend's face in a crowd", 960, 110, <Wd c={CHALK} s={38} serif>A friend's face in a crowd</Wd>],
          ["Nothing was covering it", 960, 620, <Wd c={DIM} s={26}>nothing covering it · in plain view all along</Wd>],
          ["What changed was the seeing", 960, 710, <K c={GOLD} s={28}>what changed: the seeing</K>, { pop: true }],
        ]} />
      </Phase>
      <Phase from="the very appearing that was here before">
        <Items items={[
          ["the very appearing that was here before", 960, 200, <Wd c={TEAL} s={34} serif>recognised: the very appearing, here before</Wd>],
          ["the very appearing that was here before", 600, 380, <K c={GOLD} s={28}>the sound</K>, { d: 1.6, pop: true }],
          ["the very appearing that was here before", 960, 380, <K c={ICE} s={28}>the colour</K>, { d: 2.1, pop: true }],
          ["the very appearing that was here before", 1320, 380, <K c={VIOLET} s={28}>the thought</K>, { d: 2.6, pop: true }],
          ["no longer taken as fixed", 960, 540, <Wd c={CHALK} s={32} serif>no longer taken as fixed</Wd>],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

const PracticeScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["This matters in practice", 960, 120, <Wd c={CHALK} s={40} serif>In practice</Wd>],
      ["If awakening is uncovering", 520, 330, <Box c={WARM} w={680} title="if uncovering" sub="look for the hidden thing: a pure awareness behind the mind, a buddha inside" />, { pop: true }],
      ["That search is the Witness again", 520, 520, <K c={ROSE} s={26}>that search: the Witness again</K>, { pop: true }],
      ["If awakening is recognising, there is nothing to look behind", 1400, 330, <Box c={TEAL} w={640} title="if recognising" sub="nothing to look behind" />, { pop: true }],
      ["One looks at what is already appearing", 1400, 520, <Wd c={CHALK} s={26}>look at what is already appearing</Wd>],
      ["One looks at what is already appearing", 1400, 580, <Wd c={CHALK} s={26}>and see how it was held</Wd>, { d: 2 }],
    ]} />
  </AbsoluteFill>
);

const BuddhaQualitiesScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["And the qualities of a buddha", 960, 120, <Wd c={GOLD} s={38} serif>A buddha's qualities</Wd>],
      ["And the qualities of a buddha", 960, 205, <Wd c={DIM} s={26}>close to Mipham's way things are</Wd>, { d: 1.6 }],
      ["but I drop the picture of a hidden object", 960, 290, <SK c={ROSE} s={26} at="but I drop the picture of a hidden object" d={1}>a hidden object</SK>],
      ["are neither stored up inside", 560, 410, <SK c={DIM} s={26} at="They are how unfixed appearing functions">stored up inside</SK>],
      ["nor newly produced from their own side", 1360, 410, <SK c={DIM} s={26} at="They are how unfixed appearing functions" d={0.3}>newly produced from their own side</SK>],
      ["They are how unfixed appearing functions", 960, 530, <Wd c={TEAL} s={34} serif>how unfixed appearing functions, dependent all the way</Wd>, { d: 0.4 }],
      ["Practice does not manufacture them", 960, 640, <Wd c={CHALK} s={26}>practice: not manufacturing, not digging out</Wd>],
      ["It ends the fixing", 960, 730, <K c={GOLD} s={28}>it ends the fixing · appearing met as it is</K>, { pop: true }],
    ]} />
  </AbsoluteFill>
);

const NegationScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["On the negation, I am with those", 500, 260, <Box c={ICE} w={760} title="on the negation" sub="everything empty of its own nature · nothing in its place" />, { pop: true }],
      ["On clarity, I am closer to", 1380, 260, <Box c={GOLD} w={620} title="on clarity" sub="closer to Gorampa and Mipham" />, { pop: true }],
      ["But clarity is not a second thing paired with emptiness", 960, 480, <SK c={DIM} s={28} at="It is the appearing itself, known as it appears">clarity + emptiness: two things paired</SK>],
      ["It is the appearing itself, known as it appears", 960, 620, <Wd c={TEAL} s={38} serif>the appearing itself, known as it appears</Wd>, { d: 0.4 }],
    ]} />
  </AbsoluteFill>
);

const CloseScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const end = c("Kept as a floor, both are the oldest habit in new clothes");
  return (
    <AbsoluteFill style={{ opacity: 1 - ramp(t, end + 8, 1.5) }}>
      <Phase to="can both be pointers">
        <Items items={[
          ["What is left, when nothing stands underneath", 960, 130, <Wd c={CHALK} s={38} serif>Nothing underneath: not less</Wd>],
          ["The sound of the bell", 520, 360, <Bell at={c("The sound of the bell") + 0.5} />, { pop: true }],
          ["The colour of the sky", 960, 360, <Sky />, { pop: true }],
          ["The warmth of a hand", 1400, 360, <Hand size={170} />, { pop: true }],
          ["The sound of the bell", 520, 500, <Wd c={GOLD} s={26}>the bell</Wd>],
          ["The colour of the sky", 960, 500, <Wd c={ICE} s={26}>the sky</Wd>],
          ["The warmth of a hand", 1400, 500, <Wd c={ROSE} s={26}>a hand</Wd>],
          ["Vivid, known as they appear, dependent all the way", 960, 640, <Wd c={TEAL} s={30}>vivid · known as they appear · dependent all the way · not found apart</Wd>],
        ]} />
      </Phase>
      <Phase from="can both be pointers">
        <Items items={[
          ["can both be pointers", 960, 300, <Wd c={GOLD} s={56} serif>pointers, not a floor</Wd>],
          ["can both be pointers", 960, 410, <Wd c={DIM} s={28}>mind-only · Buddha nature</Wd>, { d: 1 }],
          ["Kept as a floor, both are the oldest habit in new clothes", 960, 540, <Wd c={CHALK} s={32} serif>kept as a floor: the oldest habit in new clothes</Wd>],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- the body
export const Body: React.FC = () => {
  const c = useCue();
  const order: [string, keyof typeof M, React.ReactNode][] = [
    ["makes mind the one thing that is there", "open", <OpenScene />],
    ["Start with the order", "history", <OrderScene />],
    ["joins the two strands", "history", <LaterScene />],
    ["Two strands run through all of it", "read", <StrandsScene />],
    ["mean by mind", "stream", <EightScene />],
    ["All eight are the dependent nature", "stream", <DependentScene />],
    ["Its line between ordinary and awakened mind", "nature", <TurnScene />],
    ["But the two part here", "read", <PartScene />],
    ["Where do I stand", "test", <StanceScene />],
    ["Scholars read him in two ways", "read", <ReadingsScene />],
    ["Two passages settle it for me", "read", <PassagesScene />],
    ["So where does the substance come in", "firm", <ExistsScene />],
    ["Then later systems made it firm", "firm", <FirmScene />],
    ["What about Buddha nature in", "nature", <PotentialScene />],
    ["is where the two meet", "stream", <LankaScene />],
    ["Chan took up this", "history", <MirrorScene />],
    ["taught: this very mind is Buddha", "debate", <MazuScene />],
    ["Why teach Buddha nature at all", "read", <WhyScene />],
    ["In Tibet the debate turned on one verse", "debate", <TibetScene />],
    ["And are a buddha's qualities already there", "nature", <SchoolsScene />],
    ["Each side has its risk", "firm", <RiskScene />],
    ["In China, one great text made Buddha nature", "history", <EastScene />],
    ["through my seven phases", "debate", <SevenScene />],
    ["Held as a thing", "test", <MapScene />],
    ["So here is where I stand", "test", <TestScene />],
    ["And substance is first a habit, not a doctrine", "debate", <HabitScene />],
    ["On Buddha nature, my position is short", "test", <PositionScene />],
    ["What is the difference", "nature", <UncoverScene />],
    ["This matters in practice", "read", <PracticeScene />],
    ["And the qualities of a buddha", "stream", <BuddhaQualitiesScene />],
    ["On the negation, I am with those", "test", <NegationScene />],
    ["What is left, when nothing stands underneath", "night", <CloseScene />],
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
