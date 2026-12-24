// After Anatta video: No Essence, No Lag (AA85). `style: cinema`.
// (Script: tools/series/after-anatta/aa85-no-essence-no-lag/aa85-script.md; built at the owner's request, 24 Dec 2026.)
// Stance: a "ground", a "clay", a fixed "me", a knower behind experience and a ceiling on emptiness are each drawn
// dashed or boxed only to be struck and removed. Luminosity is never drawn as a light behind things: the "focus on
// luminosity" is a thin ring of attention that fades; it is not struck. Conditions are loose dots, never a base layer.
// Cue phrases avoid respelled names (Mipham, Tsongkhapa, svabhāva, Nyingma).
import React from "react";
import { AbsoluteFill } from "remotion";
import {
  ANTIQUE_GOLD as GOLD, CELADON, CinemaBackdrop, CinemaScene, DiagramNode, DustMotes, EditorialHeader, EditorialReveal,
  GOLD_BRIGHT, InkArrow, PARCHMENT, SANS, SERIF, STONE, SingleStrokeRing, TERRA, TugOfWar, between, ramp, rand, useCue, useT,
} from "../lib";

export const PHRASES = [
  "Listen to a sound", "look at the scenery", "Smell a fragrance", "Touch a piece of ice", "heat of a flame",
  "Notice a thought", "how radically different", "how seamlessly they arrive", "No lag, no effort", "This is After",
  "Follow those two ordinary observations", "an entire view opens up", "One thing must be said plainly",
  "That is the contemplation", "puts his emphasis elsewhere", "meeting in the end", "I do not claim",
  "Look closely at the six senses", "Sound has no colour", "Scenery has no smell", "Fragrance has no temperature",
  "Freezing ice is nothing like", "Yet all of them appear", "Now ask a plain question", "means a nature a thing has",
  "Test the two places", "Suppose it sat in a ground", "How could one fixed nature", "A fixed nature can only stay",
  "Or suppose the speck sat", "it could never depend on causes", "It could never change", "never interact",
  "never give way", "With even a microscopic grain", "So the sheer variety", "There is not even the minutest",
  "Not in things", "And emptiness of essence is not", "It entails radical dynamism", "Two guards are needed",
  "a lump of clay", "There is no clay", "And I say emptiness entails", "I do not say emptiness is",
  "A flow or a process", "Now move from logic", "there would be a lag", "Think about why",
  "some solid stuff would have", "And if a separate knower", "a hair's-breadth delay", "Either way",
  "Now observe actual experience", "There is no lag", "There is no effort", "It is completely seamless",
  "That absence of lag tells", "Zero substance, zero inertia", "No intermediary and no doer", "No real edges",
  "And effort comes only", "Now look again at life", "We picture a fixed", "a solid wall waiting",
  "Was any fixed entity ever born", "Is any fixed entity destroyed", "Conditions assemble",
  "Conditions shift and dissolve", "Nothing fixed is ever lost", "A question follows straight away",
  "The answer has two halves", "inherent identity is impossible", "Second, conventional identity",
  "It works only because", "Look at a river", "carries a boat", "that is the river", "Or a candle flame",
  "It is neither the same flame", "works the same way", "Because there is no essence", "We single that out",
  "Here an objection comes up", "exactly as open as", "That turns on one clean distinction",
  "A limit that comes from a nature", "the specificity that comes from conditions", "A limit needs something",
  "That is exactly what own-nature means", "And an absence is not an amount", "Specificity is different",
  "Only because nothing is fixed", "is conditional, never essential", "A shadow cannot be walked", "Limited by what",
  "by conditions, it is specificity", "by what it is, an essence", "slips the same way", "both try to measure",
  "So I say unobstructed", "Now a famous line", "Appearances dispel the extreme", "Emptiness dispels the extreme",
  "Most people think the opposite", "Emptiness cancels existence", "appearances rescue us", "Turn it round",
  "To appear at all", "refutes inherent existence", "can conditions meet, settle", "So emptiness is what makes",
  "Neither has to limit", "already the entire", "All of this logic guards", "Yet logic alone",
  "Right inside the blazing vividness", "You taste it as unobstructed", "Total vividness", "zero weight", "zero edges",
  "zero resistance", "zero core", "Watch what happens as that taste", "Then, slowly", "The bird still calls",
  "The sand is still warm", "The ice is still cold", "But the absence of any fixed nature", "When even",
  "One releases into an immense", "Not even a jewel",
  "Let me put the whole", "is not anything at all", "Dependent arising is just", "In experience it is",
  "A substance, or a foundational", "So the path of such", "in all activities", "That is meditation", "since this negates",
  "When all activities are meditation", "Meditation is singled out", "When walking, working", "no meditator is found",
  "So all activities are it", "Two guards here", "Effortless is not careless", "is not a higher state",
  "This brings us to", "His signature teaching",
  "He rejects the old view", "If seed and sprout were one", "then fire and water", "He also refuses to treat",
  "What appears is empty", "On life and death he says", "A continuum is only a label", "And in a short manual",
  "is still conceptual", "When even that drops", "the all-pervading space", "He closes with a warning",
  "Only drinking does", "So we meet almost", "Not a speck of essence", "Emptiness and appearance inseparable",
  "Life, death and identity", "Logic that clears the ground", "And the last subtle focus", "Where do I gently part",
  "The doorway is different", "The emphasis is different", "He keeps a pure", "And he points to Secret Mantra",
  "Try it", "Could any single fixed stuff", "Let a sound arrive", "Watch water running",
  "Then, right inside the vividness", "And carry it into activity", "Every sound, every colour", "No essence", "Totally open",
];

// ---------------------------------------------------------------- small parts
const ICE_C = "#B9D3DA", THOUGHT_C = "#CFC8B6";
const Stage: React.FC<{ children: React.ReactNode; o?: number }> = ({ children, o = 1 }) => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: o }}>{children}</svg>
);

/** Centred text block. `caps` = small sans capitals (labels); otherwise Cormorant. */
const T: React.FC<{ x?: number; y: number; o?: number; size?: number; color?: string; italic?: boolean; caps?: boolean; w?: number; children: React.ReactNode }> =
  ({ x = 960, y, o = 1, size = 44, color = PARCHMENT, italic, caps, w = 1500, children }) => o <= 0.002 ? null : (
    <div style={{ position: "absolute", left: x, top: y, width: w, transform: "translate(-50%,-50%)", textAlign: "center", opacity: o,
      fontFamily: caps ? SANS : SERIF, fontSize: caps ? size * 1.22 : size, fontStyle: italic ? "italic" : "normal", fontWeight: caps ? 400 : 500,
      letterSpacing: caps ? "0.24em" : "0.02em", textTransform: caps ? "uppercase" : "none", color, lineHeight: 1.22 }}>{children}</div>
  );

/** A line that draws itself (p 0..1). */
const Ln: React.FC<{ x1: number; y1: number; x2: number; y2: number; p?: number; color?: string; w?: number; dash?: string; o?: number }> =
  ({ x1, y1, x2, y2, p = 1, color = STONE, w = 2, dash, o = 1 }) => p <= 0.002 ? null : (
    <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * p} y2={y1 + (y2 - y1) * p} stroke={color} strokeWidth={w} strokeDasharray={dash}
      strokeLinecap="round" opacity={o} />
  );

/** One idea at a time: each item shows from its cue until the next one. */
const Steps: React.FC<{ items: { at: number; title: string; sub?: string }[]; end: number; y?: number; size?: number; count?: boolean }> =
  ({ items, end, y = 540, size = 62, count = true }) => {
    const { t } = useT();
    return (
      <>
        {items.map((it, i) => {
          const b = i + 1 < items.length ? items[i + 1].at - 0.4 : end;
          const o = between(t, it.at, b, 0.45);
          if (o <= 0.002) return null;
          return (
            <div key={i} style={{ position: "absolute", left: 0, width: "100%", top: y, transform: `translateY(-50%) translateY(${(1 - ramp(t, it.at, 0.7)) * 14}px)`, textAlign: "center", opacity: o }}>
              {count && <div style={{ fontFamily: SANS, fontSize: 18, letterSpacing: "0.34em", color: GOLD }}>{`${i + 1} / ${items.length}`}</div>}
              <div style={{ marginTop: 18, fontFamily: SERIF, fontWeight: 500, fontSize: size, color: PARCHMENT, lineHeight: 1.15, padding: "0 240px" }}>{it.title}</div>
              {it.sub && <div style={{ marginTop: 20, fontFamily: SANS, fontSize: 27, letterSpacing: "0.05em", color: STONE, padding: "0 300px" }}>{it.sub}</div>}
            </div>
          );
        })}
      </>
    );
  };

// ---------------------------------------------------------------- the six appearances, drawn as themselves
type Kind = "sound" | "scenery" | "fragrance" | "ice" | "fire" | "thought" | "sand";
const KINDS: Kind[] = ["sound", "scenery", "fragrance", "ice", "fire", "thought"];
const KCOL: Record<Kind, string> = { sound: CELADON, scenery: PARCHMENT, fragrance: GOLD, ice: ICE_C, fire: GOLD_BRIGHT, thought: THOUGHT_C, sand: GOLD };
const XS = [335, 585, 835, 1085, 1335, 1585];
const arc = (r: number, a0: number, a1: number) => {
  const p = (a: number) => [r * Math.cos((a * Math.PI) / 180), r * Math.sin((a * Math.PI) / 180)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return `M ${x0} ${y0} A ${r} ${r} 0 0 1 ${x1} ${y1}`;
};

const Icon: React.FC<{ kind: Kind; x: number; y: number; s?: number; o?: number; frozen?: number }> = ({ kind, x, y, s = 1, o = 1, frozen = 0 }) => {
  const { t } = useT();
  if (o <= 0.002) return null;
  const live = 1 - frozen;
  const col = frozen > 0.5 ? STONE : KCOL[kind];
  const st = { fill: "none", stroke: col, strokeWidth: 2.6 / s + 1.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  let body: React.ReactNode = null;
  if (kind === "sound") {
    body = (
      <>
        <circle r={8} fill={col} />
        {[26, 44, 62].map((r, i) => {
          const a = 0.3 + 0.7 * (frozen > 0.5 ? 0.6 : 0.5 + 0.5 * Math.sin(t * 3 - i * 1.1));
          return <g key={i} opacity={a}><path d={arc(r, -48, 48)} {...st} /><path d={arc(r, 132, 228)} {...st} /></g>;
        })}
      </>
    );
  } else if (kind === "scenery") {
    body = (
      <>
        <path d="M -72 42 L -28 -18 L -4 12 L 30 -42 L 72 42" {...st} />
        <line x1={-80} y1={42} x2={80} y2={42} {...st} />
        <circle cx={-44} cy={-46 + 3 * Math.sin(t * 0.8) * live} r={11} {...st} />
      </>
    );
  } else if (kind === "fragrance") {
    const sway = 6 * Math.sin(t * 1.3) * live;
    body = (
      <>
        {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-18} rx={9} ry={18} transform={`translate(0 30) rotate(${a})`} {...st} />)}
        <circle cy={30} r={5} fill={col} />
        <path d={`M -12 -12 C ${-34 + sway} -32, ${8 + sway} -44, ${-10 + sway} -70`} {...st} opacity={0.75} />
        <path d={`M 14 -10 C ${36 - sway} -28, ${2 - sway} -46, ${20 - sway} -66`} {...st} opacity={0.5} />
      </>
    );
  } else if (kind === "ice") {
    body = (
      <>
        <path d="M 0 -60 L 52 -30 L 52 30 L 0 60 L -52 30 L -52 -30 Z" {...st} />
        <path d="M 0 0 L 0 60 M 0 0 L -52 -30 M 0 0 L 52 -30" {...st} opacity={0.7} />
      </>
    );
  } else if (kind === "fire") {
    const fl = 1 + 0.06 * Math.sin(t * 7) * live, lean = 4 * Math.sin(t * 3.1) * live;
    body = (
      <g transform={`translate(0 65) scale(1 ${fl}) translate(0 -65)`}>
        <path d={`M 0 65 C -52 40 -42 -10 -8 -36 C -10 -10 10 -4 ${5 + lean} -66 C 46 -24 56 30 0 65 Z`} {...st} />
        <path d={`M 0 56 C -20 40 -14 14 ${2 + lean * 0.5} -4 C 18 16 20 40 0 56 Z`} {...st} opacity={0.6} />
      </g>
    );
  } else if (kind === "thought") {
    const dr = 4 * Math.sin(t * 0.9) * live;
    body = (
      <g transform={`translate(${dr} 0)`}>
        <path d="M -48 18 a 25 25 0 0 1 6 -46 a 32 32 0 0 1 60 -8 a 26 26 0 0 1 28 50 Z" {...st} />
        <circle cx={-44} cy={42} r={7} {...st} /><circle cx={-60} cy={60} r={4} {...st} />
      </g>
    );
  } else {
    body = (
      <>
        <path d="M -78 30 Q -30 -6 10 18 T 78 8" {...st} />
        <line x1={-80} y1={48} x2={80} y2={48} {...st} opacity={0.5} />
        {[...Array(12)].map((_, i) => <circle key={i} cx={-66 + i * 12} cy={30 + (i * 7) % 14} r={1.8} fill={col} />)}
      </>
    );
  }
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>{body}</g>;
};

const Row: React.FC<{ y: number; on?: number[]; s?: number; frozen?: number; float?: number; o?: number }> = ({ y, on, s = 1, frozen = 0, float = 0, o = 1 }) => {
  const { t } = useT();
  return (
    <>
      {KINDS.map((k, i) => (
        <Icon key={k} kind={k} x={XS[i]} y={y + float * 12 * Math.sin(t * 0.9 + i * 1.3)} s={s} frozen={frozen} o={o * (on ? on[i] : 1)} />
      ))}
    </>
  );
};

/** A lump of clay bending into a vase and a bowl; `cut` strikes it. Drawn only to be removed. */
const Clay: React.FC<{ cx: number; cy: number; p: number; cut: number }> = ({ cx, cy, p, cut }) => (
  <g transform={`translate(${cx} ${cy})`} opacity={p * (1 - 0.72 * cut)}>
    <path d="M -230 10 C -240 -40 -180 -52 -150 -40 C -110 -50 -86 -14 -100 22 C -108 52 -200 56 -230 10 Z" fill="rgba(158,151,135,0.2)" stroke={PARCHMENT} strokeWidth={2.6} strokeDasharray="9 7" />
    <Ln x1={-70} y1={-20} x2={70} y2={-84} p={p} /><Ln x1={-70} y1={14} x2={70} y2={84} p={p} />
    <g transform="translate(150 -100)"><path d="M -18 -52 C -44 -22 -44 30 -20 50 L 20 50 C 44 30 44 -22 18 -52 Z M -22 -52 L 22 -52" fill="none" stroke={PARCHMENT} strokeWidth={2.6} /></g>
    <g transform="translate(150 96)"><path d="M -54 -16 C -42 36 42 36 54 -16 Z" fill="none" stroke={PARCHMENT} strokeWidth={2.6} /></g>
    {cut > 0.002 && <line x1={-260} y1={120} x2={-260 + 500 * cut} y2={120 - 250 * cut} stroke={TERRA} strokeWidth={4} strokeLinecap="round" />}
  </g>
);

const useS = () => {
  const c = useCue();
  const { t } = useT();
  return { c, t, r: (ph: string, d = 0.6) => ramp(t, c(ph), d), bt: (a: string, b: string, d = 0.5) => between(t, c(a), c(b) - 0.35, d) };
};

// ---------------------------------------------------------------- scenes
const S01: React.FC = () => {
  const { c, t, r, bt } = useS();
  const on = [r("Listen to a sound", 0.9), r("look at the scenery", 0.9), r("Smell a fragrance", 0.9), r("Touch a piece of ice", 0.9), r("heat of a flame", 0.9), r("Notice a thought", 0.9)];
  const diff = bt("how radically different", "how seamlessly they arrive");
  const flow = r("how seamlessly they arrive", 1.0);
  const hx = 260 + ((t * 420) % 1700);
  return (
    <>
      <Stage>
        <Row y={470} on={on} s={1.05} />
        {[460, 710, 960, 1210, 1460].map((x, i) => <Ln key={i} x1={x} y1={390} x2={x} y2={550} p={diff} o={0.5 * diff} dash="3 9" />)}
        <g opacity={flow}>
          <line x1={260} y1={610} x2={1660} y2={610} stroke="rgba(239,233,220,0.14)" strokeWidth={1.5} />
          <line x1={Math.max(260, hx - 220)} y1={610} x2={Math.min(1660, hx)} y2={610} stroke={GOLD_BRIGHT} strokeWidth={2.5} strokeLinecap="round" opacity={0.85} />
        </g>
      </Stage>
      <T y={720} size={50} italic o={diff}>radically different</T>
      <T y={720} size={50} italic color={GOLD_BRIGHT} o={between(t, c("how seamlessly they arrive"), c("No lag, no effort") - 0.3)}>seamlessly</T>
      <T y={720} size={22} caps color={GOLD} o={r("No lag, no effort")}>no lag · no effort · no seam</T>
    </>
  );
};

const S02: React.FC<{ a: number }> = ({ a }) => {
  const { t } = useS();
  return (
    <>
      <div style={{ position: "absolute", top: 440, width: "100%", display: "flex", justifyContent: "center" }}>
        <EditorialReveal text="After Anatta" at={a + 0.2} size={96} />
      </div>
      <Stage><Ln x1={900} y1={585} x2={1020} y2={585} p={ramp(t, a + 0.9, 0.9)} color={GOLD} w={1.5} /></Stage>
      <T y={630} size={22} caps color={STONE} o={ramp(t, a + 1.2, 0.8)}>notes by John Tan · Thusness</T>
    </>
  );
};

const S03: React.FC<{ a: number }> = ({ a }) => {
  const { c, t, r } = useS();
  const p = r("an entire view opens up", 1.0);
  return (
    <>
      <DiagramNode x={560} y={390} title="Radical difference" sub="sound · scenery · ice · fire · thought" opacity={ramp(t, a + 0.3, 0.7)} accent={CELADON} w={470} />
      <DiagramNode x={1360} y={390} title="Zero lag" sub="no effort · no seam" opacity={ramp(t, a + 1.2, 0.7)} w={470} />
      <Stage><Ln x1={560} y1={470} x2={900} y2={640} p={p} /><Ln x1={1360} y1={470} x2={1020} y2={640} p={p} /></Stage>
      <DiagramNode x={960} y={700} title="Zero essence" sub="something you can taste directly" opacity={ramp(t, c("an entire view opens up") + 0.6, 0.8)} accent={GOLD_BRIGHT} w={520} />
    </>
  );
};

const S04: React.FC<{ a: number }> = ({ a }) => {
  const { c, t, r, bt } = useS();
  const p = r("meeting in the end", 1.1);
  return (
    <>
      <EditorialHeader eyebrow="One thing first" title="Two insights, two emphases" at={a + 0.2} />
      <DiagramNode x={500} y={500} w={620} title="Emptiness of self-nature" sub="how could this appear, if there were essence?" opacity={r("That is the contemplation", 0.8)} />
      <DiagramNode x={1420} y={500} w={620} title="Freedom from all elaborations" sub="the emphasis of Mipham" accent={CELADON} opacity={r("puts his emphasis elsewhere", 0.8)} />
      <Stage><Ln x1={500} y1={580} x2={940} y2={740} p={p} color={GOLD} /><Ln x1={1420} y1={580} x2={980} y2={740} p={p} color={CELADON} /></Stage>
      <T y={800} size={42} italic color={GOLD_BRIGHT} o={bt("meeting in the end", "I do not claim")}>meeting in the end</T>
      <T y={800} size={40} italic o={r("I do not claim")}>set side by side — not claimed to be one</T>
    </>
  );
};

const S05: React.FC<{ a: number }> = ({ a }) => {
  const { c, t, r } = useS();
  const end = c("Yet all of them appear");
  const lab = (ph: string) => between(t, c(ph), end - 0.3, 0.5);
  return (
    <>
      <EditorialHeader eyebrow="The six senses" title="Radically different" at={a + 0.2} until={end - 0.4} />
      <Stage><Row y={470} s={1.05} /></Stage>
      <T x={XS[0]} y={610} size={20} caps color={STONE} w={260} o={lab("Sound has no colour")}>no colour</T>
      <T x={XS[1]} y={610} size={20} caps color={STONE} w={260} o={lab("Scenery has no smell")}>no smell</T>
      <T x={XS[2]} y={610} size={20} caps color={STONE} w={300} o={lab("Fragrance has no temperature")}>no temperature</T>
      <T x={(XS[3] + XS[4]) / 2} y={470} size={54} color={TERRA} w={120} o={lab("Freezing ice is nothing like")}>≠</T>
      <T y={700} size={56} italic color={GOLD_BRIGHT} o={r("Yet all of them appear", 0.9)}>Yet all of them appear</T>
    </>
  );
};

const S06: React.FC<{ a: number }> = ({ a }) => {
  const { c, t, r } = useS();
  const pulse = 1 + 0.25 * Math.sin(t * 2.4);
  return (
    <>
      <div style={{ position: "absolute", top: 330, left: 260, width: 1400, textAlign: "center" }}>
        <EditorialReveal text="What if there were even a speck of fixed essence?" at={a + 0.5} size={66} italic wrap />
      </div>
      <Stage o={ramp(t, a + 2.2, 0.8)}>
        <circle cx={960} cy={600} r={7} fill={TERRA} />
        <circle cx={960} cy={600} r={26 * pulse} fill="none" stroke={TERRA} strokeWidth={1.5} opacity={0.5} />
      </Stage>
      <T y={720} size={23} caps color={STONE} o={r("means a nature a thing has")}>svabhāva · a nature from its own side, whatever the conditions</T>
    </>
  );
};

const S07: React.FC<{ a: number }> = ({ a }) => {
  const { c, t, r } = useS();
  const slab = r("Suppose it sat in a ground", 0.9), q = r("How could one fixed nature", 1.2), cut = r("A fixed nature can only stay", 0.7);
  const dim = 1 - 0.8 * cut;
  return (
    <>
      <EditorialHeader eyebrow="Test one" title="A speck in a ground underneath?" at={a + 0.2} />
      <Stage>
        <Row y={400} s={0.85} />
        <g opacity={slab * dim}>
          <rect x={310} y={650} width={1300} height={90} fill="rgba(158,151,135,0.07)" stroke={STONE} strokeWidth={2} strokeDasharray="12 9" />
        </g>
        {XS.map((x, i) => <Ln key={i} x1={x} y1={650} x2={x} y2={490} p={q} o={0.6 * dim} dash="4 9" />)}
        {cut > 0.002 && <line x1={360} y1={750} x2={360 + 1200 * cut} y2={750 - 110 * cut} stroke={TERRA} strokeWidth={4} strokeLinecap="round" />}
      </Stage>
      <T y={695} size={22} caps color={STONE} o={slab * dim}>one unchanging stuff · one fixed nature</T>
      <T y={830} size={40} italic o={cut}>a fixed nature can only stay what it is</T>
    </>
  );
};

const S08: React.FC<{ a: number }> = ({ a }) => {
  const { t, r } = useS();
  const items: [string, string][] = [["it could never depend on causes", "never arise"], ["It could never change", "never change"], ["never interact", "never interact"], ["never give way", "never give way"]];
  return (
    <>
      <EditorialHeader eyebrow="Test two" title="A speck in an appearance itself?" at={a + 0.2} />
      <Stage o={ramp(t, a + 0.8, 0.8)}>
        <Icon kind="fire" x={640} y={560} s={2.1} frozen={1} />
        <circle cx={640} cy={610} r={9} fill={TERRA} />
        <rect x={470} y={380} width={340} height={360} fill="none" stroke="rgba(158,151,135,0.35)" strokeWidth={1.5} strokeDasharray="5 9" />
      </Stage>
      <T x={640} y={790} size={20} caps color={STONE} w={500} o={ramp(t, a + 1.4, 0.8)}>standing on its own side</T>
      {items.map(([ph, label], i) => {
        const o = r(ph, 0.6);
        return (
          <div key={i} style={{ position: "absolute", left: 1040, top: 400 + i * 88, opacity: o, transform: `translateX(${(1 - o) * 16}px)`, display: "flex", alignItems: "center", gap: 22 }}>
            <div style={{ width: 34, height: 2, background: TERRA }} />
            <div style={{ fontFamily: SERIF, fontSize: 52, color: PARCHMENT, letterSpacing: "0.02em" }}>{label}</div>
          </div>
        );
      })}
    </>
  );
};

const S09: React.FC<{ a: number }> = ({ a }) => {
  const { c, t, r, bt } = useS();
  const frozen = between(t, a + 0.6, c("So the sheer variety") - 0.2, 1.0);
  return (
    <>
      <Stage>
        <Row y={440} s={1.05} frozen={frozen} />
        <rect x={210} y={330} width={1500} height={230} fill="rgba(185,211,218,0.05)" stroke={ICE_C} strokeWidth={1.5} opacity={frozen * 0.7} />
      </Stage>
      <T y={680} size={46} italic color={STONE} o={bt("With even a microscopic grain", "So the sheer variety")}>the whole world would freeze solid</T>
      <T y={680} size={46} italic o={bt("So the sheer variety", "There is not even the minutest")}>the variety itself is the proof</T>
      <T y={680} size={52} color={GOLD_BRIGHT} o={r("There is not even the minutest", 0.9)}>Not even the minutest bit of essence</T>
      <T y={770} size={21} caps color={STONE} o={r("Not in things")}>not in things · not in mind · not in luminous clarity</T>
    </>
  );
};

const Waves: React.FC<{ o: number; y?: number; n?: number }> = ({ o, y = 540, n = 5 }) => {
  const { t } = useT();
  const cols = [CELADON, PARCHMENT, GOLD, ICE_C, GOLD_BRIGHT];
  return (
    <Stage o={o}>
      {[...Array(n)].map((_, k) => {
        let d = "";
        for (let x = 0; x <= 1920; x += 32) {
          const yy = y + (k - (n - 1) / 2) * 34 + 46 * Math.sin(x / (210 + k * 30) + t * (0.5 + k * 0.13) + k) * Math.sin(x / 700 + t * 0.2 + k * 0.7);
          d += `${x === 0 ? "M" : "L"} ${x} ${yy.toFixed(1)} `;
        }
        return <path key={k} d={d} fill="none" stroke={cols[k % cols.length]} strokeWidth={1.6} opacity={0.34} />;
      })}
    </Stage>
  );
};

const S10: React.FC<{ a: number }> = ({ a }) => {
  const { c, t } = useS();
  return (
    <>
      <Waves o={ramp(t, a + 0.3, 1.4)} y={640} />
      <T y={330} size={22} caps color={STONE} o={ramp(t, a + 0.3, 0.8)}>emptiness of essence · not a dead blank</T>
      <div style={{ position: "absolute", top: 400, width: "100%", display: "flex", justifyContent: "center" }}>
        <EditorialReveal text="Radical dynamism, radical plasticity" at={c("It entails radical dynamism")} size={78} color={GOLD_BRIGHT} />
      </div>
    </>
  );
};

const S11: React.FC<{ a: number }> = ({ a }) => {
  const { c, t, r } = useS();
  const cut = r("There is no clay", 0.7);
  return (
    <>
      <EditorialHeader eyebrow="Two guards" title="What plasticity does not mean" at={a + 0.2} />
      <Stage><Clay cx={560} cy={520} p={r("a lump of clay", 0.9)} cut={cut} /></Stage>
      <T x={520} y={730} size={21} caps color={TERRA} w={700} o={cut}>no clay underneath experience</T>
      <div style={{ position: "absolute", left: 1010, top: 400, width: 720, textAlign: "center", opacity: r("And I say emptiness entails", 0.7), fontFamily: SERIF, fontSize: 50, color: PARCHMENT }}>
        emptiness <span style={{ fontStyle: "italic", color: GOLD_BRIGHT }}>entails</span> dynamism
      </div>
      <div style={{ position: "absolute", left: 1010, top: 510, width: 720, textAlign: "center", opacity: r("I do not say emptiness is", 0.7) }}>
        <span style={{ position: "relative", display: "inline-block", fontFamily: SERIF, fontSize: 50, color: STONE }}>
          emptiness <span style={{ fontStyle: "italic" }}>is</span> dynamism
          <span style={{ position: "absolute", left: -12, top: "56%", height: 3, background: TERRA, width: `calc(${ramp(t, c("I do not say emptiness is") + 0.7, 0.6) * 100}% + 24px)`, opacity: ramp(t, c("I do not say emptiness is") + 0.7, 0.1) }} />
        </span>
      </div>
      <T x={1370} y={680} size={21} caps color={STONE} w={700} o={r("A flow or a process")}>a flow taken as what things really are: only a subtler substrate</T>
    </>
  );
};

const S12: React.FC<{ a: number }> = ({ a }) => {
  const { c, t, r } = useS();
  const blk = r("some solid stuff would have", 0.8), kn = r("And if a separate knower", 0.9), dl = r("a hair's-breadth delay", 0.8);
  return (
    <>
      <EditorialHeader eyebrow="Direct observation" title="With essence, there would be a lag" at={a + 0.2} />
      <Stage o={ramp(t, c("Think about why"), 0.9)}>
        <Icon kind="sound" x={470} y={520} s={1.25} />
        <Icon kind="scenery" x={1450} y={520} s={1.25} />
        <Ln x1={590} y1={520} x2={860} y2={520} p={ramp(t, c("Think about why") + 1.0, 1.0)} color={GOLD} dash="2 10" />
        <g opacity={blk * (1 - 0.6 * kn)}>
          <rect x={870} y={420} width={180} height={200} fill="rgba(196,106,82,0.08)" stroke={TERRA} strokeWidth={2.4} />
          {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={870 + i * 36} y1={620} x2={870 + i * 36 + 60 > 1050 ? 1050 : 870 + i * 36 + 60} y2={620 - (870 + i * 36 + 60 > 1050 ? (1050 - 870 - i * 36) : 60) * 3.33} stroke={TERRA} strokeWidth={1} opacity={0.35} />)}
        </g>
        <g opacity={kn}>
          <circle cx={960} cy={318} r={30} fill="none" stroke={STONE} strokeWidth={2.2} strokeDasharray="6 6" />
          {[...Array(8)].map((_, i) => { const an = (i / 8) * Math.PI * 2; return <line key={i} x1={960 + 40 * Math.cos(an)} y1={318 + 40 * Math.sin(an)} x2={960 + 54 * Math.cos(an)} y2={318 + 54 * Math.sin(an)} stroke={STONE} strokeWidth={2} strokeDasharray="3 4" />; })}
          <Ln x1={1016} y1={340} x2={1400} y2={450} p={dl} dash="5 9" />
        </g>
      </Stage>
      <T y={670} size={20} caps color={TERRA} o={blk * (1 - kn)}>solid stuff · resisted · dismantled · cleared</T>
      <T x={640} y={318} size={20} caps color={STONE} w={520} o={kn}>a knower that must switch on?</T>
      <T x={1300} y={352} size={20} caps color={STONE} w={300} o={dl}>delay</T>
      <T y={800} size={46} italic color={TERRA} o={r("Either way", 0.8)}>friction · effort · a seam · a lag</T>
    </>
  );
};

const S13: React.FC<{ a: number }> = ({ a }) => {
  const { c, t } = useS();
  const ph = (t * 380) % 1900;
  let d = "";
  for (let x = 160; x <= 1760; x += 20) d += `${x === 160 ? "M" : "L"} ${x} ${(430 + 34 * Math.sin((x - 335) / 250 * Math.PI)).toFixed(1)} `;
  return (
    <>
      <Stage o={ramp(t, a + 0.2, 0.9)}>
        <path d={d} fill="none" stroke="rgba(239,233,220,0.16)" strokeWidth={1.5} />
        <path d={d} fill="none" stroke={GOLD_BRIGHT} strokeWidth={2.6} strokeLinecap="round" strokeDasharray="260 1900" strokeDashoffset={-ph} opacity={0.9} />
        <Row y={430} s={0.95} />
      </Stage>
      <Steps count={false} y={700} size={70} end={1e6} items={[
        { at: c("There is no lag"), title: "There is no lag." },
        { at: c("There is no effort"), title: "There is no effort." },
        { at: c("It is completely seamless"), title: "Seamless and boundless." },
      ]} />
    </>
  );
};

const S14: React.FC<{ a: number }> = ({ a }) => {
  const { c } = useS();
  return (
    <>
      <EditorialHeader eyebrow="What zero lag tells us" title="Four things at once" at={a + 0.2} />
      <Steps end={1e6} items={[
        { at: c("Zero substance, zero inertia"), title: "Zero substance, zero inertia", sub: "emptiness of essence, felt right now as zero friction" },
        { at: c("No intermediary and no doer"), title: "No intermediary, no doer", sub: "nothing stands behind the scenes running the show" },
        { at: c("No real edges"), title: "No real edges or seams", sub: "nothing solid ever actually started or stopped" },
        { at: c("And effort comes only"), title: "Effort comes only from trying to freeze what has no lag", sub: "the freedom you seek is how every instant already unfolds" },
      ]} />
    </>
  );
};

const S15: React.FC<{ a: number }> = ({ a }) => {
  const { c, t, r, bt } = useS();
  const me = r("We picture a fixed", 0.8), wall = r("a solid wall waiting", 0.8), c1 = r("Was any fixed entity ever born", 0.7), c2 = r("Is any fixed entity destroyed", 0.7);
  return (
    <>
      <EditorialHeader eyebrow="Life and death" title="Where the heavy crisis comes from" at={a + 0.2} />
      <Stage>
        <Ln x1={360} y1={600} x2={1560} y2={600} p={ramp(t, a + 0.8, 1.2)} color="rgba(239,233,220,0.4)" w={1.5} />
        <g opacity={me * (1 - 0.75 * c1)}>
          <rect x={640} y={470} width={300} height={130} fill="rgba(239,233,220,0.05)" stroke={PARCHMENT} strokeWidth={2.4} />
        </g>
        {c1 > 0.002 && <line x1={620} y1={620} x2={620 + 340 * c1} y2={620 - 170 * c1} stroke={TERRA} strokeWidth={4} strokeLinecap="round" />}
        <g opacity={wall * (1 - 0.75 * c2)}>
          <rect x={1546} y={420} width={30} height={260} fill="rgba(158,151,135,0.2)" stroke={STONE} strokeWidth={2.4} />
        </g>
        {c2 > 0.002 && <line x1={1480} y1={690} x2={1480 + 160 * c2} y2={690 - 280 * c2} stroke={TERRA} strokeWidth={4} strokeLinecap="round" />}
      </Stage>
      <T x={360} y={650} size={20} caps color={STONE} w={300} o={ramp(t, a + 1.4, 0.7)}>birth</T>
      <T x={1560} y={730} size={20} caps color={STONE} w={300} o={ramp(t, a + 1.8, 0.7)}>death</T>
      <T x={790} y={535} size={40} w={300} o={me * (1 - 0.75 * c1)}>a fixed “me”</T>
      <T x={1560} y={385} size={20} caps color={STONE} w={400} o={wall * (1 - 0.75 * c2)}>a solid wall</T>
      <T y={830} size={42} italic o={bt("Was any fixed entity ever born", "Is any fixed entity destroyed")}>nothing fixed was ever born</T>
      <T y={830} size={42} italic o={c2}>nothing fixed is destroyed</T>
    </>
  );
};

const S16: React.FC<{ a: number }> = ({ a }) => {
  const { c, t, r, bt } = useS();
  const raw = ramp(t, a + 0.2, 2.2) - ramp(t, c("Conditions shift and dissolve"), 2.6);
  const g = raw * raw * (3 - 2 * raw);
  const cols = [CELADON, PARCHMENT, GOLD, ICE_C, GOLD_BRIGHT, STONE];
  return (
    <>
      <Stage>
        {[...Array(70)].map((_, i) => {
          const an = rand(i) * Math.PI * 2 + t * 0.25, rad = 40 + 130 * Math.sqrt(rand(i + 50));
          const gx = 960 + rad * Math.cos(an), gy = 460 + rad * Math.sin(an);
          const sx = 220 + rand(i + 7) * 1480 + 22 * Math.sin(t * 0.5 + i), sy = 190 + rand(i + 9) * 560 + 16 * Math.cos(t * 0.4 + i * 2);
          return <circle key={i} cx={sx + (gx - sx) * g} cy={sy + (gy - sy) * g} r={2.5 + rand(i + 3) * 3.5} fill={cols[i % cols.length]} opacity={0.35 + 0.5 * rand(i + 4)} />;
        })}
      </Stage>
      <T y={760} size={48} italic color={GOLD_BRIGHT} o={bt("Conditions assemble", "Conditions shift and dissolve")}>it appears as life</T>
      <T y={760} size={48} italic color={CELADON} o={bt("Conditions shift and dissolve", "Nothing fixed is ever lost")}>it appears as death</T>
      <T y={760} size={46} italic o={r("Nothing fixed is ever lost", 0.9)}>Nothing fixed is ever lost — nothing fixed was ever there</T>
    </>
  );
};

const S17: React.FC<{ a: number }> = ({ a }) => {
  const { c, t, r } = useS();
  const two = c("The answer has two halves");
  return (
    <>
      <div style={{ position: "absolute", top: 420, left: 260, width: 1400, textAlign: "center", opacity: 1 - ramp(t, two - 0.5, 0.5) }}>
        <EditorialReveal text="If there is zero essence, how can there be any identity?" at={a + 0.3} size={64} italic wrap />
      </div>
      <DiagramNode x={520} y={500} w={560} title="Inherent identity" sub="a fixed core underneath change" accent={CELADON} opacity={ramp(t, two + 0.6, 0.7)} strikeP={r("inherent identity is impossible", 0.6)} dimmed={t > c("Second, conventional identity")} />
      <DiagramNode x={1400} y={500} w={560} title="Conventional identity" sub="singled out and named" opacity={r("Second, conventional identity", 0.8)} accent={GOLD_BRIGHT} />
      <T y={730} size={48} italic color={GOLD_BRIGHT} o={r("It works only because", 0.9)}>it works only because of zero essence</T>
    </>
  );
};

const riverY = (x: number) => 540 + 52 * Math.sin(x / 250);
const riverPath = (off: number) => {
  let d = "";
  for (let x = 140; x <= 1780; x += 40) d += `${x === 140 ? "M" : "L"} ${x} ${(riverY(x) + off).toFixed(1)} `;
  return d;
};
const S18: React.FC<{ a: number }> = ({ a }) => {
  const { c, t, r } = useS();
  const bo = r("carries a boat", 0.9);
  const bx = 620 + (t - c("carries a boat")) * 26, by = riverY(bx);
  return (
    <>
      <EditorialHeader eyebrow="Continuity without an identical core" title="A river" at={a + 0.2} />
      <Stage o={ramp(t, a + 0.3, 1.0)}>
        <path d={riverPath(-112)} fill="none" stroke={STONE} strokeWidth={2.4} /><path d={riverPath(112)} fill="none" stroke={STONE} strokeWidth={2.4} />
        {[-72, -36, 0, 36, 72].map((off, i) => <path key={i} d={riverPath(off)} fill="none" stroke={CELADON} strokeWidth={1.8} strokeDasharray="46 70" strokeDashoffset={-t * (90 + i * 14) - i * 40} opacity={0.6} />)}
        <g transform={`translate(${bx} ${by})`} opacity={bo}>
          <path d="M -44 0 L 44 0 L 30 18 L -30 18 Z" fill="#0B0D13" stroke={PARCHMENT} strokeWidth={2.4} />
          <path d="M 0 0 L 0 -56 L 30 -8 Z" fill="none" stroke={PARCHMENT} strokeWidth={2.2} />
        </g>
      </Stage>
      <T y={320} size={20} caps color={STONE} o={between(t, a + 1.6, c("carries a boat") - 0.3)}>not a single drop the same · no river-substance beneath</T>
      <T y={800} size={54} italic color={GOLD_BRIGHT} o={r("that is the river", 0.8)}>“That is the river.”</T>
    </>
  );
};

const S19: React.FC<{ a: number }> = ({ a }) => {
  const { c, t, r } = useS();
  return (
    <>
      <Stage o={ramp(t, a + 0.2, 0.9)}>
        <rect x={630} y={520} width={70} height={250} fill="rgba(239,233,220,0.05)" stroke={PARCHMENT} strokeWidth={2.4} />
        <line x1={665} y1={520} x2={665} y2={498} stroke={STONE} strokeWidth={2.4} />
        <Icon kind="fire" x={665} y={420} s={1.15} />
        <ellipse cx={665} cy={430} rx={150 + 8 * Math.sin(t * 5)} ry={150 + 8 * Math.sin(t * 5)} fill="none" stroke="rgba(234,216,177,0.10)" strokeWidth={1.2} />
      </Stage>
      <T x={1230} y={420} size={21} caps color={STONE} w={760} o={ramp(t, a + 1.6, 0.8) * (1 - r("It is neither the same flame", 0.5))}>every instant · new wax · new heat · new light</T>
      <T x={1230} y={540} size={54} italic w={760} o={r("It is neither the same flame", 0.9)}>neither the same flame,<br />nor an unrelated flame</T>
    </>
  );
};

const S20: React.FC<{ a: number }> = ({ a }) => {
  const { c, t, r } = useS();
  const free = r("Because there is no essence", 0.9), name = r("We single that out", 0.9);
  const cols = [CELADON, PARCHMENT, GOLD, ICE_C, GOLD_BRIGHT];
  return (
    <>
      <Stage>
        {[...Array(54)].map((_, i) => {
          const x = ((rand(i) * 1700 + t * (40 + 30 * rand(i + 2)) * (0.15 + 0.85 * free)) % 1700) + 110;
          const y = 600 + 46 * Math.sin(x / 210 + rand(i + 5) * 1.4) + (rand(i + 8) - 0.5) * 60;
          return <circle key={i} cx={x} cy={y} r={2.5 + rand(i + 3) * 3} fill={free > 0.5 ? cols[i % cols.length] : STONE} opacity={(0.25 + 0.5 * rand(i + 4)) * ramp(t, a + 0.4, 0.8)} />;
        })}
        <g opacity={ramp(t, a + 1.2, 0.7) * (1 - 0.85 * free) * (1 - name)}>
          <rect x={800} y={330} width={320} height={150} fill="rgba(158,151,135,0.08)" stroke={STONE} strokeWidth={2.4} />
        </g>
        {free > 0.002 && <line x1={780} y1={500} x2={780 + 360 * free} y2={500 - 190 * free} stroke={TERRA} strokeWidth={4} strokeLinecap="round" opacity={1 - name} />}
        <g opacity={name}>
          <path d="M 700 500 L 700 480 L 1220 480 L 1220 500" fill="none" stroke={GOLD} strokeWidth={1.8} />
        </g>
      </Stage>
      <T y={405} size={40} w={320} color={STONE} o={ramp(t, a + 1.2, 0.7) * (1 - 0.85 * free) * (1 - name)}>a fixed “me”</T>
      <T y={250} size={20} caps color={STONE} o={ramp(t, a + 2.4, 0.7) * (1 - free)}>never grow · never learn · never wake</T>
      <T y={420} size={64} italic color={GOLD_BRIGHT} o={name}>“me”</T>
      <T y={320} size={20} caps color={STONE} o={between(t, c("Because there is no essence") + 0.6, c("We single that out") - 0.2)}>flow · remember · respond · cohere</T>
      <T y={790} size={21} caps color={STONE} o={ramp(t, c("We single that out") + 2.6, 0.8)}>nothing fixed to defend · nothing solid to lose</T>
    </>
  );
};

const S21: React.FC<{ a: number }> = ({ a }) => {
  const { c, t, r } = useS();
  const two = c("That turns on one clean distinction");
  return (
    <>
      <EditorialHeader eyebrow="An objection" title="Does anything go?" at={a + 0.2} />
      <T y={500} size={56} italic w={1200} o={between(t, c("exactly as open as") - 0.6, two - 0.3)}>“Exactly as open as their conditions allow, and no more”?</T>
      <DiagramNode x={520} y={520} w={560} title="A limit" sub="that comes from a nature" accent={TERRA} opacity={r("A limit that comes from a nature", 0.8)} />
      <DiagramNode x={1400} y={520} w={560} title="Specificity" sub="that comes from conditions" accent={GOLD_BRIGHT} opacity={r("the specificity that comes from conditions", 0.8)} />
      <T y={520} size={56} color={STONE} w={120} o={r("the specificity that comes from conditions", 0.8)}>≠</T>
    </>
  );
};

const S22: React.FC<{ a: number }> = ({ a }) => {
  const { c, t, r } = useS();
  const cut = r("That is exactly what own-nature means", 0.8), gone = r("And an absence is not an amount", 0.8);
  const up = 760 - 300 * Math.min(1, ramp(t, a + 1.0, 1.6)) + 6 * Math.sin(t * 4) * (1 - gone);
  return (
    <>
      <Stage o={1 - gone}>
        <g opacity={ramp(t, a + 0.3, 0.8) * (1 - 0.6 * cut)}>
          <line x1={520} y1={420} x2={1400} y2={420} stroke={PARCHMENT} strokeWidth={3} />
          {[...Array(22)].map((_, i) => <line key={i} x1={540 + i * 40} y1={420} x2={560 + i * 40} y2={398} stroke={STONE} strokeWidth={1.4} />)}
          <path d="M 1400 420 L 1470 420 L 1470 560" fill="none" stroke={STONE} strokeWidth={2} strokeDasharray="7 7" opacity={ramp(t, a + 2.6, 0.8)} />
        </g>
        <g opacity={ramp(t, a + 1.0, 0.6)}>
          <line x1={960} y1={780} x2={960} y2={up} stroke={GOLD} strokeWidth={2.5} />
          <polyline points={`949,${up + 18} 960,${up} 971,${up + 18}`} fill="none" stroke={GOLD} strokeWidth={2.5} />
        </g>
        {cut > 0.002 && <line x1={600} y1={520} x2={600 + 720 * cut} y2={520 - 200 * cut} stroke={TERRA} strokeWidth={4} strokeLinecap="round" />}
      </Stage>
      <T y={340} size={21} caps color={STONE} o={ramp(t, a + 0.5, 0.8) * (1 - cut)}>this far, and no further</T>
      <T x={1560} y={600} size={20} caps color={STONE} w={360} o={ramp(t, a + 2.8, 0.8) * (1 - gone)}>held by what?</T>
      <T y={860} size={38} italic color={TERRA} o={cut * (1 - gone)}>something that stays, whatever the conditions: own-nature</T>
      <T y={520} size={64} o={gone}>An absence is not an amount</T>
      <T y={620} size={22} caps color={STONE} o={ramp(t, c("And an absence is not an amount") + 1.6, 0.8)}>it has no size to cap</T>
    </>
  );
};

const S23: React.FC<{ a: number }> = ({ a }) => {
  const { c, t, r } = useS();
  const conds = ["air", "ear", "attention", "a bird", "this moment"];
  return (
    <>
      <EditorialHeader eyebrow="Specificity" title="Exactly this, from exactly these conditions" at={a + 0.2} />
      <Stage>
        {conds.map((_, i) => {
          const y = 360 + i * 90, p = ramp(t, a + 0.9 + i * 0.35, 0.9);
          return <g key={i}><circle cx={520} cy={y} r={7} fill={CELADON} opacity={p} /><Ln x1={540} y1={y} x2={1210} y2={540} p={p} color={CELADON} w={1.5} o={0.6} /></g>;
        })}
        <Icon kind="sound" x={1320} y={540} s={1.45} o={ramp(t, a + 2.6, 0.8)} />
      </Stage>
      {conds.map((w, i) => <T key={i} x={370} y={360 + i * 90} size={17} caps color={STONE} w={280} o={ramp(t, a + 0.9 + i * 0.35, 0.7)}>{w}</T>)}
      <T x={1320} y={700} size={38} italic color={GOLD_BRIGHT} w={500} o={ramp(t, a + 3.0, 0.8)}>this sound</T>
      <T y={850} size={36} italic o={r("Only because nothing is fixed", 0.8)}>nothing fixed from its own side — so conditions settle it, completely and exactly</T>
    </>
  );
};

const S24: React.FC<{ a: number }> = ({ a }) => {
  const { c, t, r } = useS();
  const sh = r("A shadow cannot be walked", 0.9), q = r("Limited by what", 0.8);
  return (
    <>
      <Stage o={1 - 0.88 * q}>
        <g opacity={ramp(t, a + 0.2, 0.9)}>
          <path d="M 240 860 L 240 560 L 720 560 L 720 860" fill="rgba(158,151,135,0.06)" stroke={STONE} strokeWidth={2.4} />
          <path d="M 1200 860 L 1200 560 L 1680 560 L 1680 860" fill="rgba(158,151,135,0.06)" stroke={STONE} strokeWidth={2.4} />
        </g>
        <path d="M 600 548 L 1300 548 L 1350 578 L 650 578 Z" fill="rgba(0,0,0,0.6)" stroke={STONE} strokeWidth={1.6} strokeDasharray="6 8" opacity={sh} />
      </Stage>
      <T y={300} size={54} o={ramp(t, a + 0.2, 0.8) * (1 - r("Limited by what", 0.3))}>Every “cannot” is conditional, never essential</T>
      <T y={460} size={21} caps color={STONE} o={sh * (1 - q)}>a shadow is not a bridge — given these conditions</T>
      <T y={330} size={72} italic color={GOLD_BRIGHT} o={ramp(t, c("Limited by what") + 0.3, 0.6)}>Limited by what?</T>
      <DiagramNode x={520} y={600} w={560} title="“By conditions”" sub="specificity" accent={GOLD_BRIGHT} opacity={r("by conditions, it is specificity", 0.8)} />
      <DiagramNode x={1400} y={600} w={560} title="“By what it is”" sub="an essence slipped back in" accent={TERRA} opacity={r("by what it is, an essence", 0.8)} />
    </>
  );
};

const S25: React.FC<{ a: number }> = ({ a }) => {
  const { c, t, r } = useS();
  const cut = r("both try to measure", 0.8), un = r("So I say unobstructed", 0.6);
  return (
    <>
      <Stage o={(1 - un) * ramp(t, a + 0.2, 0.8)}>
        <line x1={420} y1={520} x2={1500} y2={520} stroke={PARCHMENT} strokeWidth={2.4} />
        {[...Array(28)].map((_, i) => <line key={i} x1={420 + i * 40} y1={520} x2={420 + i * 40} y2={i % 5 === 0 ? 490 : 504} stroke={STONE} strokeWidth={1.5} />)}
        {cut > 0.002 && <line x1={380} y1={600} x2={380 + 1160 * cut} y2={600 - 170 * cut} stroke={TERRA} strokeWidth={4} strokeLinecap="round" />}
      </Stage>
      <T x={420} y={610} size={46} italic w={400} o={(1 - un) * ramp(t, a + 0.6, 0.8)}>“limited”</T>
      <T x={1500} y={610} size={46} italic w={400} o={(1 - un) * ramp(t, a + 1.0, 0.8)}>“infinite”</T>
      <T y={360} size={21} caps color={STONE} o={(1 - un) * cut}>both try to measure what has no measure</T>
      <div style={{ position: "absolute", top: 430, width: "100%", display: "flex", justifyContent: "center" }}>
        <EditorialReveal text="unobstructed" at={c("So I say unobstructed") + 0.5} size={124} color={GOLD_BRIGHT} italic />
      </div>
      <T y={640} size={22} caps color={STONE} o={ramp(t, c("So I say unobstructed") + 1.8, 0.8)}>nothing fixed in the way</T>
    </>
  );
};

const S26: React.FC<{ a: number }> = ({ a }) => {
  const { c, t, r } = useS();
  const p1 = r("Appearances dispel the extreme", 0.8), p2 = r("Emptiness dispels the extreme", 0.8);
  return (
    <>
      <EditorialHeader eyebrow="Tsongkhapa · The Three Principal Aspects of the Path" title="The reversal" at={a + 0.2} />
      <DiagramNode x={560} y={420} title="Appearances" accent={GOLD_BRIGHT} opacity={p1} />
      <InkArrow x1={790} x2={1130} y={420} p={ramp(t, c("Appearances dispel the extreme") + 0.5, 0.8)} label="dispel" />
      <DiagramNode x={1360} y={420} title="Existence" sub="the extreme of existence" accent={STONE} opacity={ramp(t, c("Appearances dispel the extreme") + 1.0, 0.8)} strikeP={ramp(t, c("Appearances dispel the extreme") + 2.0, 0.6)} />
      <DiagramNode x={560} y={690} title="Emptiness" accent={CELADON} opacity={p2} />
      <InkArrow x1={790} x2={1130} y={690} p={ramp(t, c("Emptiness dispels the extreme") + 0.5, 0.8)} color={CELADON} label="dispels" />
      <DiagramNode x={1360} y={690} title="Nothingness" sub="the extreme of nothingness" accent={STONE} opacity={ramp(t, c("Emptiness dispels the extreme") + 1.0, 0.8)} strikeP={ramp(t, c("Emptiness dispels the extreme") + 2.0, 0.6)} />
    </>
  );
};

const S27: React.FC<{ a: number }> = ({ a }) => {
  const { c } = useS();
  return (
    <>
      <EditorialHeader eyebrow="The usual reading" title="Two truths locked in a tug-of-war" at={a + 0.2} />
      <TugOfWar leftTitle="Emptiness" leftSub="cancels existence?" rightTitle="Appearances" rightSub="rescue us from nothingness?"
        leftAt={c("Emptiness cancels existence")} rightAt={c("appearances rescue us")} strikeAt={c("Turn it round")} footer="not two forces on one scale" y={530} />
    </>
  );
};

const S28: React.FC<{ a: number }> = ({ a }) => {
  const { c, t, r } = useS();
  const b = c("can conditions meet, settle") - 1.2;
  return (
    <>
      <EditorialHeader eyebrow="Turned round" title="Neither has to rescue the other" at={a + 0.1} />
      <DiagramNode x={560} y={420} w={430} title="To appear at all" accent={GOLD_BRIGHT} opacity={ramp(t, a + 0.2, 0.7)} />
      <InkArrow x1={810} x2={1130} y={420} p={ramp(t, a + 0.9, 0.8)} label="already lacks" />
      <DiagramNode x={1360} y={420} title="Own-nature" sub="inherent existence" accent={STONE} opacity={ramp(t, a + 1.4, 0.7)} strikeP={r("refutes inherent existence", 0.6)} />
      <DiagramNode x={560} y={690} w={430} title="Nothing is fixed" sub="so conditions meet and function" accent={CELADON} opacity={ramp(t, b, 0.7)} />
      <InkArrow x1={810} x2={1130} y={690} p={r("So emptiness is what makes", 0.8)} color={CELADON} label="rules out" />
      <DiagramNode x={1360} y={690} title="Nothingness" accent={STONE} opacity={r("So emptiness is what makes", 0.8)} strikeP={ramp(t, c("So emptiness is what makes") + 2.4, 0.6)} />
    </>
  );
};

const S30: React.FC<{ a: number }> = ({ a }) => {
  const { c, t, r } = useS();
  const p = ramp(t, a + 0.4, 2.4), taste = r("Yet logic alone", 0.9);
  return (
    <>
      <Stage o={1 - 0.6 * taste}>
        {[...Array(13)].map((_, i) => {
          const x = 480 + i * 80, q = Math.max(0, Math.min(1, p * 13 - i));
          return <g key={i} opacity={q}><path d={`M ${x - 12} 620 L ${x - 12} 440 L ${x} 420 L ${x + 12} 440 L ${x + 12} 620`} fill="none" stroke={STONE} strokeWidth={2.2} /></g>;
        })}
        <Ln x1={440} y1={490} x2={1480} y2={490} p={p} /><Ln x1={440} y1={570} x2={1480} y2={570} p={p} />
      </Stage>
      <T y={340} size={21} caps color={STONE} o={ramp(t, a + 0.6, 0.8) * (1 - taste)}>logic guards the view against every hidden substance</T>
      <T y={760} size={62} italic color={GOLD_BRIGHT} o={taste}>Yet logic alone is not the taste</T>
    </>
  );
};

const S31: React.FC<{ a: number }> = ({ a }) => {
  const { c, t, r } = useS();
  return (
    <>
      <EditorialHeader eyebrow="The taste" title="Unobstructed plasticity" at={c("You taste it as unobstructed")} />
      <Stage o={ramp(t, a + 0.3, 1.0)}><Row y={460} s={1.1} float={r("zero weight", 1.5)} /></Stage>
      <Steps count={false} y={720} size={66} end={1e6} items={[
        { at: c("Total vividness"), title: "total vividness" }, { at: c("zero weight"), title: "zero weight" },
        { at: c("zero edges"), title: "zero edges" }, { at: c("zero resistance"), title: "zero resistance" },
        { at: c("zero core"), title: "zero core" },
      ]} />
    </>
  );
};

const S32: React.FC<{ a: number }> = ({ a }) => {
  const { c, t, r } = useS();
  const focus = ramp(t, a + 1.6, 1.2) * (1 - ramp(t, c("Then, slowly"), 5.0));
  return (
    <>
      <Stage>
        <Icon kind="sound" x={620} y={500} s={1.3} /><Icon kind="sand" x={960} y={500} s={1.3} /><Icon kind="ice" x={1300} y={500} s={1.3} />
        <ellipse cx={960} cy={500} rx={560} ry={210} fill="none" stroke={GOLD_BRIGHT} strokeWidth={1.8} opacity={focus * 0.85} />
        <ellipse cx={960} cy={500} rx={590} ry={236} fill="none" stroke={GOLD_BRIGHT} strokeWidth={1} opacity={focus * 0.35} />
      </Stage>
      <T y={235} size={21} caps color={GOLD} o={focus}>a faint focus on “luminosity”</T>
      <T x={620} y={640} size={20} caps color={STONE} w={340} o={r("The bird still calls")}>still calls</T>
      <T x={960} y={640} size={20} caps color={STONE} w={340} o={r("The sand is still warm")}>still warm</T>
      <T x={1300} y={640} size={20} caps color={STONE} w={340} o={r("The ice is still cold")}>still cold</T>
      <T y={820} size={44} italic o={r("But the absence of any fixed nature", 0.9)}>no fixed nature · no centre · no border</T>
    </>
  );
};

const S33: React.FC<{ a: number }> = ({ a }) => {
  const { c, t, r } = useS();
  const drop = ramp(t, a + 1.6, 5.5), open = r("One releases into an immense", 1.6);
  return (
    <>
      <div style={{ position: "absolute", top: 440 - drop * 70, width: "100%", textAlign: "center", fontFamily: SERIF, fontStyle: "italic", fontSize: 104, color: GOLD_BRIGHT,
        letterSpacing: `${0.02 + drop * 0.32}em`, opacity: ramp(t, a + 0.2, 0.8) * (1 - drop), filter: `blur(${drop * 5}px)` }}>“luminous”</div>
      <T y={640} size={21} caps color={STONE} o={between(t, a + 2.4, c("One releases into an immense") - 0.4)}>not pushed away · just no longer held</T>
      <Stage o={open}>
        {[...Array(9)].map((_, i) => {
          const y = 520 + (i - 4) * 62, half = (260 + Math.abs(i - 4) * 90) * (0.2 + 0.8 * open) + open * 400;
          return <line key={i} x1={960 - half} y1={y} x2={960 + half} y2={y} stroke="rgba(239,233,220,0.10)" strokeWidth={1} />;
        })}
      </Stage>
      <div style={{ position: "absolute", top: 455, width: "100%", display: "flex", justifyContent: "center" }}>
        <EditorialReveal text="immense, boundless openness" at={c("One releases into an immense") + 0.6} size={84} />
      </div>
      <T y={640} size={21} caps color={STONE} o={r("Not even a jewel")}>nothing to hold · nothing to guard</T>
    </>
  );
};

const S44: React.FC<{ a: number }> = ({ a }) => {
  const { c } = useS();
  return (
    <>
      <EditorialHeader eyebrow="View, experience, path" title="Unobstructed plasticity and non-meditation" at={a + 0.2} />
      <Steps end={1e6} count={false} items={[
        { at: c("is not anything at all") - 1.6, title: "Appearance is not anything at all", sub: "luminous clarity is the appearing itself, not a thing" },
        { at: c("Dependent arising is just"), title: "Dependent arising: a valid description", sub: "of how it functions — and that too is empty" },
        { at: c("In experience it is"), title: "In experience: spontaneous presence", sub: "no substance is needed" },
        { at: c("A substance, or a foundational"), title: "A substrate only contradicts unobstructed plasticity", sub: "in experience and in analysis" },
      ]} />
    </>
  );
};

const S45: React.FC<{ a: number }> = ({ a }) => {
  const { c, r, t } = useS();
  return (
    <>
      <EditorialHeader eyebrow="The path" title="Only this is consistent with the view" at={a + 0.2} />
      <div style={{ position: "absolute", top: 400, width: "100%", display: "flex", justifyContent: "center" }}>
        <EditorialReveal text="openness and effortlessness" at={a + 1.4} size={84} />
      </div>
      <T y={560} size={21} caps color={STONE} o={r("in all activities")}>in all activities</T>
      <T y={680} size={46} color={GOLD_BRIGHT} o={r("That is meditation")}>that is meditation</T>
      <T y={770} size={46} color={PARCHMENT} o={ramp(t, c("That is meditation") + 1.8, 0.8)}>and it is non-meditation</T>
      <T y={850} size={19} caps color={STONE} o={r("since this negates")}>this negates even meditation</T>
    </>
  );
};

const S46: React.FC<{ a: number }> = ({ a }) => {
  const { c } = useS();
  return (
    <>
      <EditorialHeader eyebrow="A question" title="Then is there no meditation?" at={a + 0.2} />
      <Steps end={1e6} count={false} items={[
        { at: a + 0.8, title: "When all activities are meditation, is there no meditation?" },
        { at: c("Meditation is singled out"), title: "Singled out only by contrast", sub: "the session · the rest of the day — the one who practises · the practice" },
        { at: c("When walking, working"), title: "Walking, working, resting: equally open", sub: "nothing is left outside to mark it off" },
        { at: c("no meditator is found") - 1.0, title: "No meditator. No object. No special state.", sub: "it was never a thing, so it cannot be kept on a cushion" },
        { at: c("So all activities are it"), title: "All activities are it", sub: "and for the same reason, there is nothing to call it" },
      ]} />
    </>
  );
};

const S47: React.FC<{ a: number }> = ({ a }) => {
  const { c } = useS();
  return (
    <>
      <EditorialHeader eyebrow="Two guards" title="What this does not mean" at={a + 0.2} />
      <Steps end={1e6} items={[
        { at: c("Effortless is not careless"), title: "Effortless is not careless", sub: "sitting and looking still function, as the river is still called a river" },
        { at: c("is not a higher state") - 1.2, title: "Non-meditation is not a higher state to maintain", sub: "held that way, the substrate returns as “the one who rests”" },
      ]} />
    </>
  );
};

const S34: React.FC<{ a: number }> = ({ a }) => {
  const { c, t, r } = useS();
  const sig = c("His signature teaching");
  return (
    <>
      <T y={330} size={22} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>Jamgön Mipham · 1846–1912</T>
      <Stage><Ln x1={900} y1={372} x2={1020} y2={372} p={ramp(t, a + 0.7, 0.9)} color={GOLD} w={1.5} /></Stage>
      <T y={500} size={46} italic color={STONE} w={1300} o={between(t, a + 1.4, sig - 0.4)}>refusing to split emptiness from vivid, unceasing appearance</T>
      <div style={{ position: "absolute", top: 450, width: "100%", display: "flex", justifyContent: "center" }}>
        <EditorialReveal text="The union of appearance and emptiness" at={sig + 0.3} size={76} />
      </div>
      <T y={600} size={40} italic color={GOLD_BRIGHT} o={ramp(t, sig + 1.8, 0.9)}>snang stong zung ’jug</T>
    </>
  );
};

const S35: React.FC<{ a: number }> = ({ a }) => {
  const { c, t, r } = useS();
  const cut = ramp(t, c("then fire and water") + 2.6, 0.8);
  return (
    <>
      <EditorialHeader eyebrow="Four Great Logical Arguments of the Middle Way" title="Not one clay behind the many" at={a + 0.2} />
      <Stage><Clay cx={560} cy={540} p={ramp(t, a + 1.2, 0.9)} cut={cut} /></Stage>
      <T x={520} y={750} size={20} caps color={STONE} w={700} o={ramp(t, a + 1.8, 0.8)}>one primal substance, many forms?</T>
      <T x={1380} y={450} size={56} w={700} o={r("If seed and sprout were one", 0.8)}>seed = sprout ?</T>
      <T x={1380} y={570} size={56} w={700} o={r("then fire and water", 0.8)}>fire = water ?</T>
      <Stage>{cut > 0.002 && <line x1={1160} y1={640} x2={1160 + 440 * cut} y2={640 - 250 * cut} stroke={TERRA} strokeWidth={4} strokeLinecap="round" />}</Stage>
    </>
  );
};

const S36: React.FC<{ a: number }> = ({ a }) => {
  const { c, t, r } = useS();
  const one = r("What appears is empty", 1.0), cut = ramp(t, c("What appears is empty") - 1.6, 0.7);
  const lx = 580 + 380 * one, rx = 1340 - 380 * one;
  return (
    <>
      <Stage o={ramp(t, a + 1.6, 0.8) * (1 - one)}>
        <path d="M 580 400 L 580 330 L 1340 330 L 1340 400" fill="none" stroke={STONE} strokeWidth={2.2} strokeDasharray="8 7" />
        {cut > 0.002 && <line x1={820} y1={390} x2={820 + 280 * cut} y2={390 - 120 * cut} stroke={TERRA} strokeWidth={4} strokeLinecap="round" />}
      </Stage>
      <T y={280} size={20} caps color={STONE} o={ramp(t, a + 1.8, 0.8) * (1 - one)}>two opposed things, stapled together by the mind?</T>
      <DiagramNode x={lx} y={500} w={400} title="Emptiness" accent={CELADON} opacity={ramp(t, a + 0.4, 0.7) * (1 - one)} />
      <DiagramNode x={rx} y={500} w={400} title="Appearance" accent={GOLD} opacity={ramp(t, a + 0.9, 0.7) * (1 - one)} />
      <DiagramNode x={960} y={500} w={640} title="What appears is empty" sub="one reality · two conceptual aspects" accent={GOLD_BRIGHT} opacity={one} />
    </>
  );
};

const S37: React.FC<{ a: number }> = ({ a }) => {
  const { c, t, r } = useS();
  const cut = ramp(t, a + 3.6, 0.7), lab = r("A continuum is only a label", 0.9);
  return (
    <>
      <EditorialHeader eyebrow="No arising, no ceasing" title="On life and death" at={a + 0.2} />
      <DiagramNode x={560} y={410} w={360} title="existent" accent={STONE} opacity={ramp(t, a + 1.0, 0.7)} />
      <InkArrow x1={770} x2={1150} y={410} p={ramp(t, a + 1.6, 0.8)} color={STONE} label="turns into" />
      <DiagramNode x={1360} y={410} w={360} title="non-existent" accent={STONE} opacity={ramp(t, a + 2.2, 0.7)} />
      <Stage>
        {cut > 0.002 && <line x1={880} y1={470} x2={880 + 160 * cut} y2={470 - 120 * cut} stroke={TERRA} strokeWidth={4} strokeLinecap="round" />}
        <g opacity={lab}>
          {[...Array(15)].map((_, i) => <circle key={i} cx={540 + i * 60} cy={700} r={7} fill="none" stroke={CELADON} strokeWidth={2} opacity={0.45 + 0.55 * Math.max(0, Math.sin(t * 3 - i * 0.6))} />)}
          <path d="M 520 660 L 520 640 L 1400 640 L 1400 660" fill="none" stroke={GOLD} strokeWidth={1.8} />
        </g>
      </Stage>
      <T y={600} size={21} caps color={GOLD} o={lab}>“continuum” · only a label</T>
      <T y={770} size={20} caps color={STONE} o={ramp(t, c("A continuum is only a label") + 1.8, 0.8)}>the unbroken resemblance of moments</T>
    </>
  );
};

const S38: React.FC<{ a: number }> = ({ a }) => {
  const { c, t, r } = useS();
  return (
    <>
      <EditorialHeader eyebrow="Profound Instruction on the View of the Middle Way · 1892" title="He draws a line" at={a + 0.2} />
      <Stage><Ln x1={960} y1={340} x2={960} y2={760} p={ramp(t, a + 1.2, 1.0)} color={GOLD} w={1.5} /></Stage>
      <DiagramNode x={500} y={540} w={600} title="“Appearing yet empty”" sub="still conceptual · a subtle focus remains" accent={STONE} opacity={ramp(t, a + 2.4, 0.8)} dimmed={t > c("When even that drops") + 0.5} />
      <DiagramNode x={1420} y={540} w={600} title="The space of equality" sub="perceptions uninterrupted · nothing held" accent={CELADON} opacity={r("When even that drops", 0.9)} />
      <T x={1420} y={700} size={34} italic color={GOLD_BRIGHT} w={700} o={r("the all-pervading space", 0.9)}>“the all-pervading space of equality”</T>
    </>
  );
};

const S39: React.FC<{ a: number }> = ({ a }) => {
  const { c, t, r, bt } = useS();
  const lvl = r("Only drinking does", 2.0), top = 70 - 120 * lvl, xl = (y: number) => -60 + (15 * (y + 70)) / 140;
  return (
    <>
      <Stage o={ramp(t, a + 0.3, 0.9)}>
        <line x1={300} y1={700} x2={1620} y2={700} stroke={STONE} strokeWidth={2} />
        {["M 420 700 L 450 740 L 430 780 L 470 820", "M 700 700 L 680 750 L 720 790", "M 1180 700 L 1210 745 L 1190 800", "M 1440 700 L 1420 740 L 1460 790 L 1440 830", "M 560 700 L 590 760", "M 1320 700 L 1300 770"].map((d, i) => (
          <path key={i} d={d} fill="none" stroke={STONE} strokeWidth={1.8} opacity={0.7} />
        ))}
        <g transform="translate(960 560)">
          {lvl > 0.01 && <path d={`M ${xl(top)} ${top} L ${-xl(top)} ${top} L 45 70 L -45 70 Z`} fill="rgba(143,175,184,0.35)" stroke={CELADON} strokeWidth={1.5} />}
          <path d="M -60 -70 L -45 70 L 45 70 L 60 -70" fill="none" stroke={PARCHMENT} strokeWidth={2.6} strokeLinejoin="round" />
        </g>
      </Stage>
      <T y={330} size={21} caps color={STONE} o={between(t, a + 1.2, c("Only drinking does") - 0.3)}>in a drought, hearing that there is water…</T>
      <T y={330} size={54} italic color={GOLD_BRIGHT} o={ramp(t, c("Only drinking does") + 0.2, 0.9)}>only drinking quenches thirst</T>
    </>
  );
};

const S40: React.FC<{ a: number }> = ({ a }) => {
  const { c } = useS();
  return (
    <>
      <EditorialHeader eyebrow="Side by side" title="Where we meet" at={a + 0.2} />
      <Steps end={1e6} items={[
        { at: c("Not a speck of essence"), title: "Not even a minutest speck of essence" },
        { at: c("Emptiness and appearance inseparable"), title: "Emptiness and appearance, inseparable", sub: "not mentally glued together" },
        { at: c("Life, death and identity"), title: "Life, death and identity need no fixed core" },
        { at: c("Logic that clears the ground"), title: "Logic clears the ground; the taste must be drunk" },
        { at: c("And the last subtle focus"), title: "Even the subtle focus, released into openness" },
      ]} />
    </>
  );
};

const S41: React.FC<{ a: number }> = ({ a }) => {
  const { c, t } = useS();
  const rows = [
    { at: c("The doorway is different"), k: "the doorway in", l: "the classical arguments of the Middle Way", m: "the senses: radical difference, zero lag" },
    { at: c("The emphasis is different"), k: "the emphasis", l: "the conceptual step is left behind", m: "a thought is as empty as a sound" },
    { at: c("He keeps a pure"), k: "self-knowing awareness", l: "retained, pure", m: "not posited, even as a convention" },
    { at: c("And he points to Secret Mantra"), k: "the framing", l: "Secret Mantra · Buddha-nature", m: "plain, with no ground vocabulary" },
  ];
  return (
    <>
      <EditorialHeader eyebrow="Side by side" title="Where I gently part" at={a + 0.2} />
      <Stage o={ramp(t, rows[0].at, 0.8)}><Ln x1={960} y1={400} x2={960} y2={720} color="rgba(239,233,220,0.18)" w={1} /></Stage>
      <T x={520} y={370} size={20} caps color={CELADON} w={700} o={ramp(t, rows[0].at, 0.8)}>Mipham</T>
      <T x={1400} y={370} size={20} caps color={GOLD} w={700} o={ramp(t, rows[0].at, 0.8)}>this contemplation</T>
      {rows.map((row, i) => {
        const b = i + 1 < rows.length ? rows[i + 1].at - 0.4 : 1e6, o = between(t, row.at, b, 0.45);
        return (
          <React.Fragment key={i}>
            <T y={800} size={21} caps color={STONE} o={o}>{row.k}</T>
            <T x={520} y={560} size={48} w={700} o={o}>{row.l}</T>
            <T x={1400} y={560} size={48} w={700} color={GOLD_BRIGHT} o={o}>{row.m}</T>
          </React.Fragment>
        );
      })}
    </>
  );
};

const S42: React.FC<{ a: number }> = ({ a }) => {
  const { c } = useS();
  return (
    <>
      <EditorialHeader eyebrow="Try it" title="Five ways to look" at={a + 0.2} />
      <Steps end={1e6} items={[
        { at: a + 0.8, title: "Test radical difference", sub: "could any single fixed stuff be all five of these?" },
        { at: c("Let a sound arrive"), title: "Watch for a lag", sub: "any gap between appearing and knowing? any click, any friction?" },
        { at: c("Watch water running"), title: "Look at a flowing identity", sub: "does exactness limit emptiness — or show that nothing is fixed?" },
        { at: c("Then, right inside the vividness"), title: "Taste the malleability", sub: "let even the subtle spotlight on luminosity relax" },
        { at: c("And carry it into activity"), title: "Carry it into activity", sub: "look for meditation apart from the walking and the washing" },
      ]} />
    </>
  );
};

const S43: React.FC<{ a: number }> = ({ a }) => {
  const { c, t, r } = useS();
  return (
    <>
      <Waves o={ramp(t, a + 0.3, 1.6) * 0.8} y={780} n={4} />
      <Stage o={ramp(t, a + 0.2, 1.0) * (1 - 0.55 * r("No essence", 1.0))}><Row y={360} s={0.95} float={1} /></Stage>
      <div style={{ position: "absolute", top: 520, width: "100%", display: "flex", justifyContent: "center" }}>
        <EditorialReveal text="No essence. No lag." at={c("No essence")} size={104} />
      </div>
      <T y={690} size={46} italic color={GOLD_BRIGHT} o={r("Totally open", 1.2)}>totally open, totally free</T>
    </>
  );
};

// ---------------------------------------------------------------- body
type Sc = { ph: string; lead?: number; C: React.FC<{ a: number }>; tr?: "dissolve" | "rack" | "dip" };
const SCENES: Sc[] = [
  { ph: "Listen to a sound", lead: 1.0, C: S01 as React.FC<{ a: number }> },
  { ph: "This is After", C: S02, tr: "dip" },
  { ph: "Follow those two ordinary observations", C: S03 },
  { ph: "One thing must be said plainly", C: S04 },
  { ph: "Look closely at the six senses", C: S05, tr: "dip" },
  { ph: "Now ask a plain question", C: S06 },
  { ph: "Test the two places", C: S07 },
  { ph: "Or suppose the speck sat", C: S08 },
  { ph: "With even a microscopic grain", C: S09 },
  { ph: "And emptiness of essence is not", C: S10, tr: "rack" },
  { ph: "Two guards are needed", C: S11 },
  { ph: "Now move from logic", C: S12, tr: "dip" },
  { ph: "Now observe actual experience", C: S13, tr: "rack" },
  { ph: "That absence of lag tells", C: S14 },
  { ph: "Now look again at life", C: S15, tr: "dip" },
  { ph: "Conditions assemble", C: S16, tr: "rack" },
  { ph: "A question follows straight away", C: S17 },
  { ph: "Look at a river", C: S18, tr: "rack" },
  { ph: "Or a candle flame", C: S19 },
  { ph: "works the same way", lead: 0.9, C: S20 },
  { ph: "Here an objection comes up", C: S21, tr: "dip" },
  { ph: "A limit needs something", C: S22 },
  { ph: "Specificity is different", C: S23 },
  { ph: "is conditional, never essential", lead: 1.3, C: S24 },
  { ph: "slips the same way", lead: 1.3, C: S25 },
  { ph: "Now a famous line", C: S26, tr: "dip" },
  { ph: "Most people think the opposite", C: S27 },
  { ph: "To appear at all", lead: -0.5, C: S28 },
  { ph: "Neither has to limit", C: ({ a }) => <SingleStrokeRing at={a + 0.2} eyebrow="in one stroke" centerTitle="The Middle Way" caption="every ordinary, specific appearance" cy={450} />, tr: "rack" },
  { ph: "All of this logic guards", C: S30, tr: "dip" },
  { ph: "Right inside the blazing vividness", C: S31, tr: "rack" },
  { ph: "Watch what happens as that taste", C: S32 },
  { ph: "When even", C: S33, tr: "rack" },
  { ph: "Let me put the whole", C: S44, tr: "dip" },
  { ph: "So the path of such", C: S45, tr: "rack" },
  { ph: "When all activities are meditation", C: S46 },
  { ph: "Two guards here", C: S47 },
  { ph: "This brings us to", C: S34, tr: "dip" },
  { ph: "He rejects the old view", C: S35 },
  { ph: "He also refuses to treat", C: S36 },
  { ph: "On life and death he says", C: S37 },
  { ph: "And in a short manual", C: S38 },
  { ph: "He closes with a warning", C: S39, tr: "rack" },
  { ph: "So we meet almost", C: S40, tr: "dip" },
  { ph: "Where do I gently part", C: S41 },
  { ph: "Try it", C: S42, tr: "dip" },
  { ph: "Every sound, every colour", C: S43, tr: "rack" },
];

export const Body: React.FC = () => {
  const c = useCue();
  const { t } = useT();
  const starts = SCENES.map((s) => c(s.ph, s.lead ?? 0.25));
  const warm = 0.25 + 0.2 * Math.sin(t * 0.02);
  return (
    <AbsoluteFill>
      <CinemaBackdrop warm={warm} />
      <DustMotes n={12} opacity={0.55} />
      {SCENES.map((s, i) => {
        const from = starts[i], to = (i + 1 < SCENES.length ? starts[i + 1] : 1e6) - 0.6;
        if (t < from - 0.1 || t > to + 0.8) return null;
        return (
          <CinemaScene key={i} from={from} to={to} fade={0.55} zoom={0.02} transition={s.tr ?? "dissolve"}>
            <s.C a={from} />
          </CinemaScene>
        );
      })}
    </AbsoluteFill>
  );
};
