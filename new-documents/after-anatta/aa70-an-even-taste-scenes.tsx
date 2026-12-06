// Bonus video: An Even Taste (AA70).
// (Script: new-documents/after-anatta/aa70-an-even-taste-script.md, from EBooks Bonus Articles/an-even-taste;
// the owner asked for the video and its publishing on 6 Dec 2026: "Ok do a video for it. Then merge and published".)
// Arc: no bang -> the bang tastes and what each leaves -> not easy: the marrow -> the view is not secondary ->
// view and experience arise together -> honest: slow -> erosion -> the old reflex and analysis -> the view replaces
// the reflex -> neither mind nor matter -> no eight extremes -> the taste -> the energies balance -> the view is tasted.
// Stance: no bearer is ever drawn as standing; clarity is never drawn as a ground or a source; no stages.
// Cue phrases avoid names, respelled and hyphenated words.
import React from "react";
import { AbsoluteFill } from "remotion";
import {
  At, Background, Bokeh, Chip, CHALK, DIM, DrawPath, GOLD, Glow, GREEN, ICE, Mood, ROSE,
  Scene, Strike, Svg, TEAL, VIOLET, WARM, pop, ramp, useCue, useT,
} from "../lib";

// Copied verbatim from the script, in narration order. No names, respelled or hyphenated words inside.
export const PHRASES = [
  // open
  "Some insights arrive like a bang", "This one came differently", "I am John Tan, known as Thusness",
  // bangs
  "Most of the tastes I have written about came suddenly", "Each was genuine",
  "But each could leave something to lean on", "It is the view reading the taste", "What this video describes is not another bang",
  "openness, effortlessness, and a thoroughgoing evenness",
  // marrow
  "Openness and effortlessness sound easy", "if the practice leaves the view untouched",
  "Attachment does not stay in the mind", "It is in how the shoulders sit", "It feels like having a body",
  // knot
  "So we can sit diligently", "Letting go cannot be done by the one who holds", "What ties the knots is the view",
  "seen through and embraced deeply over time",
  // secondary
  "This is why I do not treat the view as secondary", "It is a dependent arising like any other",
  "Some teachers present awakening as an experience free from views", "But an inherent view that is set aside",
  // together
  "The relationship between view and experience is not obvious", "Look at how the world appears",
  "That is not raw experience", "It is the substantialist view", "Seeing this, I knew that view and experience arise together",
  "The old one lives in perception, posture and breath", "The new one, at first, lives only in understanding",
  // honest
  "To be honest, this can be frustrating", "In the beginning, the deconstruction seemed to bring no result at all",
  "That can be discouraging",
  // erosion
  "Analysis still has its place", "But the old view was never learned from an argument", "day after day", "That is erosion",
  "Insight is sudden. Erosion is not", "takes years",
  // practice
  "Along the way, I went on with my somatic and meditative practices", "And it simply came, balanced and even", "Not a boom",
  // reflex
  "So how does the view lead to the taste", "Red must belong to an apple", "Thoughts to a mind", "Hardness to matter",
  "Clarity to awareness", "something is there to be held", "Then analysis", "And nothing stands behind it",
  // replace
  "Done once, this is an argument", "Done again and again", "It is how experience is met",
  "At first, the absence of a bearer is seen in one place", "that absence turns to everything", "No luminosity behind appearances",
  // lean
  "For a long time the view leans", "Or towards matter", "I no longer agreed with either side",
  "Both are singled out from the same appearing", "Nothing is ultimate", "The table still holds the cup",
  // eight
  "praises dependent arising as free of eight extremes", "Each of them needs a bearer", "They do not get started",
  "What is left is not a blank", "That is the taste",
  // taste
  "It is very difficult to express", "Luminous. Whatever appears is vivid and clear", "Transparent and light",
  "Open. There is no centre", "Balanced. No appearing weighs more than another", "This is not a rule",
  "Effortless. Nothing needs holding up",
  // space
  "Together, it feels like the perfection", "And the luminosity is like space", "Like space in that way only", "It is not sameness", "It is not indifference",
  // energy
  "The view is felt in the body, too", "Leaning towards physicality makes the body dense",
  "When the view leans neither way", "The head cools", "Warmth spreads to the hands and feet",
  "water rises and fire descends", "I did not arrange this", "And the energy is not the bearer either", "These are signs, not benchmarks",
  // close
  "That is what I most wanted to say", "It can be authenticated, and tasted", "turned out to be something tasted", "The view was never secondary to the experience",
  "How deeply it was embraced decided how much could let go",
];

const M = {
  open: { a: "rgba(80,50,120,0.5)", b: "rgba(170,125,50,0.34)", c: "rgba(30,70,120,0.3)" },
  bangs: { a: "rgba(150,90,70,0.44)", b: "rgba(60,50,120,0.42)", c: "rgba(170,125,50,0.3)" },
  marrow: { a: "rgba(130,60,80,0.44)", b: "rgba(50,60,120,0.44)", c: "rgba(120,80,40,0.3)" },
  view: { a: "rgba(60,45,130,0.52)", b: "rgba(40,110,120,0.38)", c: "rgba(30,70,120,0.32)" },
  slow: { a: "rgba(40,100,130,0.46)", b: "rgba(60,50,120,0.4)", c: "rgba(40,90,110,0.32)" },
  reflex: { a: "rgba(150,70,60,0.42)", b: "rgba(60,50,120,0.44)", c: "rgba(150,110,60,0.3)" },
  even: { a: "rgba(60,110,80,0.46)", b: "rgba(150,120,60,0.34)", c: "rgba(40,80,100,0.32)" },
  taste: { a: "rgba(40,110,130,0.42)", b: "rgba(150,130,80,0.34)", c: "rgba(60,60,130,0.34)" },
  body: { a: "rgba(150,90,60,0.4)", b: "rgba(40,90,120,0.42)", c: "rgba(60,110,80,0.3)" },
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
/** A burst that flashes and fades, then an even line drawing itself across. */
const BangThenEven: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const b0 = c("Some insights arrive like a bang") + 0.3;
  const burst = ramp(t, b0, 0.4) * (1 - ramp(t, c("This one came differently"), 1.2));
  const line = ramp(t, c("This one came differently") + 0.8, 3.5);
  return (
    <Svg>
      {[0, 1, 2].map((k) => {
        const r = 40 + 160 * ramp(t, b0 + k * 0.25, 1.4);
        return <circle key={k} cx={960} cy={360} r={r} fill="none" stroke={GOLD} strokeWidth={4 - k} opacity={burst * (1 - k * 0.25)}
          style={{ filter: `drop-shadow(0 0 14px ${GOLD})` }} />;
      })}
      <circle cx={960} cy={360} r={34} fill={GOLD} opacity={burst * 0.8} style={{ filter: `drop-shadow(0 0 30px ${GOLD})` }} />
      <DrawPath d="M 360 600 L 1560 600" p={line} color={TEAL} width={4} len={1200} />
    </Svg>
  );
};

/** A simple standing figure; head glow (up), density (heavy), or an even warmth. */
const Figure: React.FC<{ up?: number; dense?: number; even?: number; knots?: number }> = ({ up = 0, dense = 0, even = 0, knots = 0 }) => {
  const stroke = CHALK;
  return (
    <div style={{ position: "relative", width: 300, height: 520 }}>
      <svg width={300} height={520} style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id="aa70head"><stop offset="0%" stopColor={WARM} stopOpacity={0.9} /><stop offset="100%" stopColor={WARM} stopOpacity={0} /></radialGradient>
          <radialGradient id="aa70belly"><stop offset="0%" stopColor={TEAL} stopOpacity={0.7} /><stop offset="100%" stopColor={TEAL} stopOpacity={0} /></radialGradient>
        </defs>
        <circle cx={150} cy={70} r={110} fill="url(#aa70head)" opacity={up} />
        <ellipse cx={150} cy={270} rx={150} ry={230} fill="url(#aa70belly)" opacity={even * 0.8} />
        <circle cx={150} cy={70} r={46} fill={`rgba(20,22,40,${0.4 + dense * 0.5})`} stroke={stroke} strokeWidth={3} />
        <path d="M 150 118 C 70 130 60 160 62 300 L 90 300 L 100 470 L 200 470 L 210 300 L 238 300 C 240 160 230 130 150 118 Z"
          fill={`rgba(${60 + dense * 40},${50 + dense * 20},${50},${0.25 + dense * 0.6})`} stroke={stroke} strokeWidth={3} />
        {[[150, 190], [110, 160], [190, 160], [150, 290]].map(([x, y], i) => (
          <g key={i} opacity={knots}>
            <circle cx={x} cy={y} r={14} fill="none" stroke={ROSE} strokeWidth={3} />
            <path d={`M ${x - 10} ${y - 6} Q ${x} ${y + 12} ${x + 10} ${y - 6}`} fill="none" stroke={ROSE} strokeWidth={3} />
          </g>
        ))}
      </svg>
    </div>
  );
};

/** A rough stone that wears smooth while water lines pass over it. */
const Stone: React.FC<{ at: string; dur?: number }> = ({ at, dur = 8 }) => {
  const { t } = useT();
  const c = useCue();
  const p = ramp(t, c(at), dur);
  const pts = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2;
    const rough = 1 + (1 - p) * (i % 2 ? 0.28 : -0.18) * (i % 3 ? 1 : 0.6);
    return [200 + Math.cos(a) * 150 * rough, 130 + Math.sin(a) * 95 * rough];
  });
  const d = "M " + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L ") + " Z";
  return (
    <svg width={400} height={260} style={{ overflow: "visible" }}>
      {[0, 1, 2].map((k) => {
        const off = ((t * 60 + k * 140) % 420) - 10;
        return <path key={k} d={`M ${off - 120} ${40 + k * 80} q 30 -14 60 0 t 60 0`} fill="none" stroke={ICE} strokeWidth={3} opacity={0.6} />;
      })}
      <path d={d} fill="rgba(140,132,117,0.55)" stroke={CHALK} strokeWidth={3} strokeLinejoin="round" />
    </svg>
  );
};

/** Two curves: a sudden step (insight) and a slow rise (erosion). */
const TwoCurves: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const a = ramp(t, c("Insight is sudden. Erosion is not"), 0.8);
  const b = ramp(t, c("Insight is sudden. Erosion is not") + 1.6, 6);
  return (
    <Svg>
      <DrawPath d="M 360 560 L 760 560 L 760 360 L 900 360" p={a} color={GOLD} width={4} len={800} />
      <DrawPath d="M 1020 560 C 1200 560 1300 520 1400 450 S 1520 370 1580 360" p={b} color={TEAL} width={4} len={700} />
    </Svg>
  );
};

/** A beam that tilts towards mind, then towards matter, then levels. */
const Beam: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const l = ramp(t, c("For a long time the view leans"), 1);
  const r = ramp(t, c("Or towards matter"), 1);
  const lvl = ramp(t, c("Both are singled out from the same appearing"), 1.5);
  const angle = (l * -9 + r * 18) * (1 - lvl);
  return (
    <div style={{ position: "relative", width: 900, height: 300 }}>
      <div style={{ position: "absolute", left: 430, top: 150, width: 0, height: 0, borderLeft: "40px solid transparent",
        borderRight: "40px solid transparent", borderBottom: `70px solid ${DIM}`, transform: "translateX(-30px)" }} />
      <div style={{ position: "absolute", left: 0, top: 140, width: 900, height: 8, background: CHALK, borderRadius: 4,
        transform: `rotate(${angle}deg)`, transformOrigin: "450px 4px", boxShadow: `0 0 14px ${CHALK}66` }}>
        <div style={{ position: "absolute", left: 0, top: -70 }}><K c={VIOLET} s={28}>mind · luminosity</K></div>
        <div style={{ position: "absolute", right: 0, top: -70 }}><K c={WARM} s={28}>matter · body</K></div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- scenes
const OpenScene: React.FC = () => (
  <AbsoluteFill>
    <Phase to="I am John Tan, known as Thusness">
      <BangThenEven />
      <Items items={[
        ["Some insights arrive like a bang", 960, 180, <Wd c={GOLD} s={34} serif>a before, and an after</Wd>, { d: 1.5 }],
        ["This one came differently", 960, 680, <Wd c={TEAL} s={32} serif>maturing with the view: taste and view, hand in hand</Wd>, { d: 2.5 }],
      ]} />
    </Phase>
    <Phase from="I am John Tan, known as Thusness">
      <Items items={[
        ["I am John Tan, known as Thusness", 960, 380, <Wd c={GOLD} s={64} serif>An Even Taste</Wd>, { d: 0.2 }],
        ["I am John Tan, known as Thusness", 960, 560, <Wd c={DIM} s={28}>John Tan (Thusness) · my own notes</Wd>, { d: 0.3 }],
      ]} />
    </Phase>
  </AbsoluteFill>
);

const BangsScene: React.FC = () => {
  const tastes: [string, number, number][] = [
    ["I AM", 360, 260], ["non-dual", 760, 260], ["no seer behind seeing", 1260, 260],
    ["mind and body dropping", 480, 380], ["total exertion", 960, 380], ["vivid, nothing solid", 1440, 380],
  ];
  const lean: [string, number][] = [["a presence", 420], ["a oneness", 780], ["a field", 1140], ["the thinness of things", 1500]];
  return (
    <AbsoluteFill>
      <Phase to="What this video describes is not another bang">
        <Items items={[
          ["Most of the tastes I have written about came suddenly", 960, 120, <Wd c={WARM} s={38} serif>Tastes that came with a bang</Wd>],
          ...tastes.map(([w, x, y], i) => ["Most of the tastes I have written about came suddenly", x, y,
            <K c={GOLD} s={28}>{w}</K>, { d: 1.2 + i * 1.1, pop: true }] as It),
          ["Each was genuine", 960, 500, <Wd c={GREEN} s={28}>each genuine</Wd>],
          ["But each could leave something to lean on", 960, 600, <Wd c={DIM} s={24}>but each could leave something to lean on</Wd>],
          ...lean.map(([w, x], i) => ["But each could leave something to lean on", x, 690, <K c={ROSE} s={22}>{w}</K>, { d: 2 + i * 0.6 }] as It),
          ["It is the view reading the taste", 960, 780, <Wd c={GOLD} s={24}>not the fault of the taste: the view still leans</Wd>],
        ]} />
      </Phase>
      <Phase from="What this video describes is not another bang">
        <Items items={[
          ["What this video describes is not another bang", 960, 160, <Wd c={TEAL} s={40} serif>The same taste, more stable, more mature</Wd>],
          ["What this video describes is not another bang", 960, 290, <Wd c={DIM} s={26}>the work is on the view</Wd>, { d: 4 }],
          ["openness, effortlessness, and a thoroughgoing evenness", 480, 470, <K c={ICE} s={32}>openness</K>, { pop: true }],
          ["openness, effortlessness, and a thoroughgoing evenness", 960, 470, <K c={GREEN} s={32}>effortlessness</K>, { d: 0.8, pop: true }],
          ["openness, effortlessness, and a thoroughgoing evenness", 1440, 470, <K c={GOLD} s={32}>thoroughgoing evenness</K>, { d: 1.8, pop: true }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

const MarrowScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const k = ramp(t, c("It is in how the shoulders sit"), 1.5);
  return (
    <AbsoluteFill>
      <Phase to="Attachment does not stay in the mind">
        <Items items={[
          ["Openness and effortlessness sound easy", 960, 260, <Wd c={CHALK} s={44} serif>relax · let go · do not hold</Wd>],
          ["if the practice leaves the view untouched", 960, 460, <Wd c={ROSE} s={30}>even aeons of practice, if the view is untouched</Wd>],
        ]} />
      </Phase>
      <Phase from="Attachment does not stay in the mind">
        <Items items={[
          ["Attachment does not stay in the mind", 620, 420, <Figure knots={k} />],
          ["Attachment does not stay in the mind", 1300, 250, <Wd c={ROSE} s={34} serif>into the body, the bones, the marrow</Wd>, { d: 2 }],
          ["It is in how the shoulders sit", 1300, 380, <Wd c={CHALK} s={26}>the shoulders · the breath · the belly</Wd>],
          ["It feels like having a body", 1300, 520, <K c={DIM} s={28}>"just having a body"</K>, { pop: true }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

const KnotScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["So we can sit diligently", 960, 150, <Wd c={DIM} s={30}>sitting diligently, for years</Wd>],
      ["Letting go cannot be done by the one who holds", 960, 280, <Wd c={CHALK} s={32} serif>letting go cannot be done by the one who holds</Wd>],
      ["What ties the knots is the view", 960, 450, <Box c={ROSE} w={820} title="what ties the knots: the view" sub="something there to hold · someone there to hold it" />, { pop: true }],
      ["seen through and embraced deeply over time", 960, 650, <K c={TEAL} s={30}>that view, seen through and embraced over time, opened things up</K>, { pop: true }],
    ]} />
  </AbsoluteFill>
);

const SecondaryScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["This is why I do not treat the view as secondary", 960, 130, <Wd c={GOLD} s={40} serif>The view is not secondary</Wd>],
      ["This is why I do not treat the view as secondary", 960, 290, <Wd c={CHALK} s={30}>the view we harbour → what is held · what is released</Wd>, { d: 3 }],
      ["It is a dependent arising like any other", 960, 400, <K c={TEAL} s={28}>a dependent arising, often overlooked</K>, { pop: true }],
      ["Some teachers present awakening as an experience free from views", 960, 540, <Wd c={DIM} s={28}>"an experience free from views"</Wd>],
      ["But an inherent view that is set aside", 960, 650, <K c={ROSE} s={28}>set aside is not seen through: it goes on shaping what is held</K>, { pop: true }],
    ]} />
  </AbsoluteFill>
);

const TogetherScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const arrows = ramp(t, c("The relationship between view and experience is not obvious") + 2.5, 1.2);
  return (
    <AbsoluteFill>
      <Phase to="Look at how the world appears">
        <Svg>
          <DrawPath d="M 760 330 C 880 260 1040 260 1160 330" p={arrows} color={GOLD} width={4} len={500} />
          <DrawPath d="M 1160 470 C 1040 540 880 540 760 470" p={arrows} color={GOLD} width={4} len={500} />
        </Svg>
        <Items items={[
          ["The relationship between view and experience is not obvious", 600, 400, <Box c={VIOLET} w={300} title="view" />, { pop: true }],
          ["The relationship between view and experience is not obvious", 1320, 400, <Box c={TEAL} w={300} title="experience" />, { d: 0.6, pop: true }],
          ["The relationship between view and experience is not obvious", 960, 650, <Wd c={CHALK} s={30} serif>extremely intimate, and dependent on each other</Wd>, { d: 3 }],
        ]} />
      </Phase>
      <Phase from="Look at how the world appears" to="Seeing this, I knew that view and experience arise together">
        <Items items={[
          ["Look at how the world appears", 960, 150, <Wd c={CHALK} s={36} serif>How the world appears</Wd>],
          ["Look at how the world appears", 960, 270, <Wd c={WARM} s={28}>out there · external to the seer · each thing standing by itself</Wd>, { d: 1.5 }],
          ["That is not raw experience", 960, 400, <SK at="It is the substantialist view" s={28}>raw experience, interpreted later</SK>],
          ["It is the substantialist view", 960, 540, <K c={ROSE} s={30}>the substantialist view, soaked into the whole body and mind</K>, { pop: true }],
        ]} />
      </Phase>
      <Phase from="Seeing this, I knew that view and experience arise together">
        <Items items={[
          ["Seeing this, I knew that view and experience arise together", 960, 140, <Wd c={GOLD} s={40} serif>View and experience arise together</Wd>],
          ["The old one lives in perception, posture and breath", 560, 400, <Box c={ROSE} w={560} title="the old view" sub="perception · posture · breath" />, { pop: true }],
          ["The new one, at first, lives only in understanding", 1360, 400, <Box c={TEAL} w={560} title="the new view, at first" sub="understanding" />, { pop: true }],
          ["The new one, at first, lives only in understanding", 960, 620, <Wd c={DIM} s={26}>so it does not come as a bang</Wd>, { d: 2.5 }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

const HonestScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["To be honest, this can be frustrating", 960, 160, <Wd c={WARM} s={40} serif>To be honest</Wd>],
      ["To be honest, this can be frustrating", 960, 320, <Wd c={CHALK} s={28}>the inherent view comes back in one place after another</Wd>, { d: 2 }],
      ["In the beginning, the deconstruction seemed to bring no result at all", 960, 450, <Wd c={DIM} s={28}>the analysis clear · nothing seemed to change</Wd>],
      ["That can be discouraging", 960, 590, <K c={ROSE} s={28}>frustrating · discouraging</K>, { pop: true }],
    ]} />
  </AbsoluteFill>
);

const ErosionScene: React.FC = () => (
  <AbsoluteFill>
    <Phase to="Insight is sudden. Erosion is not">
      <Items items={[
        ["Analysis still has its place", 960, 140, <Wd c={TEAL} s={32}>analysis: no bearer is found · the new view begins</Wd>],
        ["But the old view was never learned from an argument", 960, 250, <Wd c={DIM} s={28}>not learned from an argument · it runs before words</Wd>],
        ["day after day", 960, 350, <K c={GOLD} s={28}>embraced as deeply as the old one, day after day</K>, { pop: true }],
        ["That is erosion", 960, 560, <Stone at="That is erosion" />],
        ["That is erosion", 960, 740, <Wd c={ICE} s={28} serif>not a wall broken down: a stone worn smooth by water</Wd>, { d: 1 }],
      ]} />
    </Phase>
    <Phase from="Insight is sudden. Erosion is not">
      <TwoCurves />
      <Items items={[
        ["Insight is sudden. Erosion is not", 630, 260, <K c={GOLD} s={28}>insight: a moment</K>],
        ["takes years", 1300, 260, <K c={TEAL} s={28}>no longer reaching: years</K>, { pop: true }],
        ["takes years", 960, 680, <Wd c={DIM} s={24}>under stress · in the body · in dreams</Wd>, { d: 0.5 }],
      ]} />
    </Phase>
  </AbsoluteFill>
);

const PracticeScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["Along the way, I went on with my somatic and meditative practices", 960, 200, <Wd c={CHALK} s={32}>somatic and meditative practice · resting in openness</Wd>],
      ["And it simply came, balanced and even", 960, 380, <Wd c={GREEN} s={44} serif>it simply came, balanced and even</Wd>],
      ["Not a boom", 960, 540, <K c={TEAL} s={30}>not a boom · a natural transparency, a natural openness</K>, { pop: true }],
    ]} />
  </AbsoluteFill>
);

const ReflexScene: React.FC = () => {
  const pairs: [string, string, string, number][] = [
    ["Red must belong to an apple", "red", "an apple", 240],
    ["Thoughts to a mind", "thoughts", "a mind", 340],
    ["Hardness to matter", "hardness", "matter", 440],
    ["Clarity to awareness", "clarity", "awareness", 540],
  ];
  return (
    <AbsoluteFill>
      <Items items={[
        ["So how does the view lead to the taste", 960, 110, <Wd c={WARM} s={38} serif>The old reflex: what is underneath?</Wd>],
        ...pairs.flatMap(([cue, a, b, y]) => [
          [cue, 700, y, <K c={TEAL} s={28}>{a}</K>] as It,
          [cue, 960, y, <Wd c={DIM} s={28}>→</Wd>, { d: 0.3 }] as It,
          [cue, 1220, y, <SK c={ROSE} s={28} at="Then analysis" d={0.3 + pairs.findIndex((p) => p[0] === cue) * 0.5}>{b}</SK>, { d: 0.5 }] as It,
        ]),
        ["something is there to be held", 960, 650, <Wd c={ROSE} s={26}>a bearer found · something to hold</Wd>, { until: "Then analysis" }],
        ["And nothing stands behind it", 960, 660, <K c={GOLD} s={30}>vivid · it works · nothing stands behind it</K>, { pop: true }],
      ]} />
    </AbsoluteFill>
  );
};

const ReplaceScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["Done once, this is an argument", 560, 220, <K c={DIM} s={30}>once: an argument</K>],
      ["Done again and again", 1360, 220, <K c={GOLD} s={30}>again and again: how the mind moves</K>, { pop: true }],
      ["It is how experience is met", 960, 360, <Wd c={TEAL} s={36} serif>the view is how experience is met</Wd>],
      ["At first, the absence of a bearer is seen in one place", 960, 500, <Wd c={CHALK} s={28}>first, in one place: no one behind the seeing</Wd>],
      ["that absence turns to everything", "No luminosity behind appearances", 960, 620, <Wd c={GOLD} s={28}>then everywhere: no mind behind thoughts · no matter behind hardness · no energy behind movement</Wd>],
    ]} />
  </AbsoluteFill>
);

const LeanScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["For a long time the view leans", 960, 330, <Beam />],
      ["I no longer agreed with either side", 960, 110, <Wd c={CHALK} s={34} serif>neither side</Wd>],
      ["Both are singled out from the same appearing", 960, 560, <Wd c={TEAL} s={28}>both singled out from the same appearing · both light and weightless</Wd>],
      ["Nothing is ultimate", 960, 650, <K c={GOLD} s={28}>nothing is ultimate</K>, { pop: true }],
      ["The table still holds the cup", 960, 750, <Wd c={DIM} s={24}>each works because its conditions meet</Wd>, { d: 1.5 }],
    ]} />
  </AbsoluteFill>
);

const EightScene: React.FC = () => {
  const pairs = [["arising", "ceasing"], ["permanence", "annihilation"], ["coming", "going"], ["identity", "difference"]];
  const { t } = useT();
  const c = useCue();
  const fade = 1 - 0.75 * ramp(t, c("They do not get started"), 1.5);
  return (
    <AbsoluteFill>
      <Phase to="What is left is not a blank">
        <Items items={[
          ["praises dependent arising as free of eight extremes", 960, 120, <Wd c={VIOLET} s={38} serif>Free of eight extremes</Wd>],
          ...pairs.map(([a, b], i) => ["praises dependent arising as free of eight extremes", 960, 260 + i * 95,
            <div style={{ opacity: fade }}><K c={DIM} s={26}>{`no ${a} · no ${b}`}</K></div>, { d: 1.5 + i * 1.6 }] as It),
          ["Each of them needs a bearer", 960, 680, <Wd c={ROSE} s={28}>each needs a bearer</Wd>],
          ["They do not get started", 960, 760, <Wd c={TEAL} s={28}>no bearer put: they do not get started</Wd>],
        ]} />
      </Phase>
      <Phase from="What is left is not a blank">
        <Items items={[
          ["What is left is not a blank", 960, 280, <Wd c={DIM} s={30}>not a blank · not a new ground</Wd>],
          ["What is left is not a blank", 960, 420, <Wd c={CHALK} s={36} serif>the appearing itself, as its conditions meet</Wd>, { d: 2.5 }],
          ["That is the taste", 960, 570, <K c={GOLD} s={34}>that is the taste</K>, { pop: true }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

const TasteScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["It is very difficult to express", 960, 110, <Wd c={DIM} s={30}>very difficult to express · one taste, from several sides</Wd>],
      ["Luminous. Whatever appears is vivid and clear", 960, 220, <Wd c={GOLD} s={36} serif>luminous: vivid, clear, with no source</Wd>],
      ["Transparent and light", 960, 320, <Wd c={ICE} s={36} serif>transparent and light: no thickness behind</Wd>],
      ["Open. There is no centre", 960, 420, <Wd c={TEAL} s={36} serif>open: no centre, no guarding, no edges to defend</Wd>],
      ["Balanced. No appearing weighs more than another", 960, 520, <Wd c={GREEN} s={36} serif>balanced: nothing weighs more</Wd>],
      ["This is not a rule", 960, 600, <Wd c={DIM} s={22}>not a rule: openness, balance, lightness pervading empty, luminous appearances</Wd>],
      ["Effortless. Nothing needs holding up", 960, 690, <Wd c={VIOLET} s={36} serif>effortless: nothing to hold up</Wd>],
    ]} />
  </AbsoluteFill>
);

const SpaceScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["Together, it feels like the perfection", 960, 160, <Wd c={GOLD} s={36} serif>the insight of no self, complete in everything</Wd>],
      ["And the luminosity is like space", 960, 320, <Wd c={ICE} s={40} serif>luminous like space</Wd>],
      ["And the luminosity is like space", 960, 430, <Wd c={CHALK} s={30}>unobstructed · free · equal</Wd>, { d: 2 }],
      ["Like space in that way only", 960, 500, <Wd c={DIM} s={24}>like space in that way only: not a container, not a ground; singled out too</Wd>],
      ["It is not sameness", 700, 590, <K c={DIM} s={26}>not sameness: red is still red</K>],
      ["It is not indifference", 1240, 590, <K c={DIM} s={26}>not indifference: the kind word</K>],
    ]} />
  </AbsoluteFill>
);

const EnergyScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const up = ramp(t, c("The view is felt in the body, too") + 1.5, 1) * (1 - ramp(t, c("Leaning towards physicality makes the body dense"), 0.8));
  const dense = ramp(t, c("Leaning towards physicality makes the body dense"), 1) * (1 - ramp(t, c("When the view leans neither way"), 1));
  const even = ramp(t, c("The head cools"), 2);
  return (
    <AbsoluteFill>
      <Items items={[
        ["The view is felt in the body, too", 520, 430, <Figure up={up} dense={dense} even={even} />],
        ["The view is felt in the body, too", 1250, 200, <Wd c={WARM} s={28}>leaning to luminosity: energy up · forehead · held chest</Wd>, { d: 1.5, until: "When the view leans neither way" }],
        ["Leaning towards physicality makes the body dense", 1250, 300, <Wd c={ROSE} s={28}>leaning to physicality: dense · shoulders held · belly guarded</Wd>, { until: "When the view leans neither way" }],
        ["When the view leans neither way", 1250, 200, <Wd c={GREEN} s={32} serif>leaning neither way</Wd>, { d: 0.6 }],
        ["The head cools", 1250, 300, <Wd c={CHALK} s={26}>head cool · breath low · shoulders drop</Wd>],
        ["Warmth spreads to the hands and feet", 1250, 380, <Wd c={CHALK} s={26}>warmth to the hands and feet</Wd>],
        ["water rises and fire descends", 1250, 490, <K c={GOLD} s={34}>水升火降 · water rises, fire descends</K>, { pop: true }],
        ["I did not arrange this", 1250, 600, <Wd c={TEAL} s={26}>one evenness, in the view and in the body</Wd>, { d: 1 }],
        ["And the energy is not the bearer either", 1250, 650, <Wd c={DIM} s={22}>energy singled out too · no keeper</Wd>],
        ["These are signs, not benchmarks", 1250, 730, <K c={DIM} s={26}>signs, not benchmarks</K>, { pop: true }],
      ]} />
    </AbsoluteFill>
  );
};

const CloseScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const end = c("How deeply it was embraced decided how much could let go");
  return (
    <AbsoluteFill style={{ opacity: 1 - ramp(t, end + 8, 1.5) }}>
      <Items items={[
        ["That is what I most wanted to say", 960, 150, <Wd c={GOLD} s={40} serif>The view is tasted</Wd>],
        ["That is what I most wanted to say", 960, 270, <Wd c={DIM} s={26}>not a hypothesis kept apart from practice</Wd>, { d: 2 }],
        ["It can be authenticated, and tasted", 960, 320, <Wd c={CHALK} s={24}>authenticated, and tasted as first-person experience</Wd>],
        ["turned out to be something tasted", 960, 380, <Wd c={CHALK} s={28}>no bearer found anywhere → the openness · the lightness · a body that no longer braces</Wd>],
        ["The view was never secondary to the experience", 960, 520, <Wd c={TEAL} s={38} serif>the view was never secondary to the experience</Wd>],
        ["How deeply it was embraced decided how much could let go", 960, 640, <Wd c={GOLD} s={34} serif>how deeply it was embraced decided how much could let go</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- the body
export const Body: React.FC = () => {
  const c = useCue();
  const order: [string, keyof typeof M, React.ReactNode][] = [
    ["Some insights arrive like a bang", "open", <OpenScene />],
    ["Most of the tastes I have written about came suddenly", "bangs", <BangsScene />],
    ["Openness and effortlessness sound easy", "marrow", <MarrowScene />],
    ["So we can sit diligently", "marrow", <KnotScene />],
    ["This is why I do not treat the view as secondary", "view", <SecondaryScene />],
    ["The relationship between view and experience is not obvious", "view", <TogetherScene />],
    ["To be honest, this can be frustrating", "slow", <HonestScene />],
    ["Analysis still has its place", "slow", <ErosionScene />],
    ["Along the way, I went on with my somatic and meditative practices", "even", <PracticeScene />],
    ["So how does the view lead to the taste", "reflex", <ReflexScene />],
    ["Done once, this is an argument", "reflex", <ReplaceScene />],
    ["For a long time the view leans", "even", <LeanScene />],
    ["praises dependent arising as free of eight extremes", "view", <EightScene />],
    ["It is very difficult to express", "taste", <TasteScene />],
    ["Together, it feels like the perfection", "taste", <SpaceScene />],
    ["The view is felt in the body, too", "body", <EnergyScene />],
    ["That is what I most wanted to say", "night", <CloseScene />],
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
