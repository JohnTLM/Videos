// After Anatta video: Ten Fetters, Ten Grounds (AA90). `style: cinema`.
// (Script: new-documents/after-anatta/aa90-ten-fetters-ten-grounds-script.md; approved by the owner 2026-12-29:
// "Approved the script".)
// Stance: the two charts are drawn as charts, with dashed edges (maps, designations), and are never crossed. What is
// crossed has a solid edge: a stage as an experience, a higher chart, a fixed conversion table, a stage owned as a
// badge, a prize at the top, two ladders. Nothing is drawn as a ground under the stages; no rung is left standing.
// Cue phrases avoid the respelled names, hyphenated words and numbers.
import React from "react";
import { AbsoluteFill } from "remotion";
import {
  ANTIQUE_GOLD as GOLD, CELADON, CinemaBackdrop, CinemaScene, DustMotes, EditorialHeader, EditorialReveal,
  GOLD_BRIGHT, PARCHMENT, SANS, SERIF, STONE, TERRA, between, ramp, useCue, useT,
} from "../lib";

export const PHRASES = [
  "Sooner or later someone asks you",
  "which stage are you at",
  "Or you ask it of yourself",
  "One chart has four rows",
  "It comes from the early discourses",
  "A fetter is something that ties",
  "The other chart has ten rows",
  "These are the ten grounds",
  "They run from Perfect Joy",
  "with buddhahood beyond",
  "Then the questions start",
  "Is an arahant only",
  "Which chart is higher",
  "And where does my own experience go",
  "I am John Tan",
  "Soh had asked me about this",
  "I am a practitioner",
  "Four overclaims travel with these charts",
  "That a stage is an experience you have",
  "That one chart is plainly higher",
  "That the two convert by a fixed table",
  "And that a stage is something a person owns",
  "I think all four mislead",
  "because the path we walk",
  "Start with the fetters",
  "The first is the view",
  "Then doubt",
  "Then clinging to rules",
  "Then sensual desire",
  "Then the wish for refined states",
  "Then conceit",
  "Then restlessness",
  "And last, ignorance",
  "has ended the first three",
  "the first five",
  "all ten",
  "Notice what kind of list this is",
  "Every row is a subtraction",
  "Now the grounds",
  "a path of seeing",
  "The first ground begins there",
  "The nine grounds after it",
  "making familiar what was seen",
  "Each ground is paired with a quality",
  "Generosity",
  "Ethics",
  "Patience",
  "Effort",
  "Concentration",
  "Wisdom",
  "So this map counts two things at once",
  "It counts what is abandoned",
  "And it counts what ripens",
  "The two maps are not built alike",
  "One is a list of what has stopped",
  "The other is a list of what has stopped",
  "Here is something that surprised me",
  "A classical commentary on the first ground",
  "The view of a self in the aggregates",
  "Clinging to discipline as supreme",
  "And doubt",
  "Those are the same three",
  "The commentary says the two steps correspond",
  "It says they are alike",
  "So the maps are not rivals",
  "They share their first step",
  "not a state of calm",
  "It is the end of a view",
  "That matches my own path",
  "The vividness was never what was missing",
  "What was missing was seeing what it is",
  "when the seer behind the seeing",
  "Now the first overclaim",
  "The commonest slide",
  "A flash",
  "A blackout",
  "A wave of bliss",
  "Then practice becomes waiting",
  "But an ending is not an episode",
  "It shows in what no longer arises",
  "I am not saying nothing happens",
  "Mine came as a sudden bang",
  "But the opening is not what the map counts",
  "The map counts what the opening undid",
  "That is why I say",
  "It was always so",
  "The little research there is",
  "is not one thing that can be measured",
  "One study recorded",
  "But it measures an event",
  "Another study interviewed",
  "The experience does not carry its own label",
  "If a stage is not an experience, what is it",
  "It is a measure of unbinding",
  "Here is how I understand the knot",
  "things show up as standing",
  "the mind tightens around them",
  "Wanting, pushing away and fear",
  "Now look at the ten fetters again",
  "The list begins with a view",
  "and it ends with ignorance",
  "In between are the passions",
  "Both are tracking one knot",
  "And both hold together",
  "The early discourses tell of a monk",
  "He is asked whether he is an arahant",
  "He answers that he no longer regards",
  "And yet he is not finished",
  "He compares it to a cloth",
  "It is clean and bright",
  "a faint scent of the washing",
  "The view is gone",
  "This is my experience exactly",
  "The self had dissolved",
  "The universe had not",
  "came slowly",
  "Seeing once is not enough",
  "the old logic quietly comes back",
  "The second and third overclaims go together",
  "You will meet conversion tables",
  "But each is one tradition's answer",
  "Take the hardest question",
  "or only the absence of a personal self",
  "says: all things, fully",
  "What differs is how completely",
  "yes, but in a limited way",
  "Careful masters, different tables",
  "I do not decide between them",
  "And so I do not rank the charts",
  "The first answers one question",
  "The second answers that",
  "A chart with more rows",
  "It is a chart of more things",
  "Some years ago I put my own reading",
  "are levels of maturing",
  "One insight",
  "The last overclaim is the most human",
  "The eighth fetter is conceit",
  "wearing a robe",
  "I am not saying a stage can never be said",
  "In ordinary speech it can",
  "What is never found",
  "was asked the sharpest version",
  "if everything is empty",
  "turned it round",
  "It is the one who holds",
  "I could never become otherwise",
  "So the stages work because they are empty",
  "They are said of a mind",
  "presses the same point",
  "If practice and realization were two things",
  "Realization is not a prize",
  "And powers are no proof either",
  "five of the six",
  "Only the sixth counts",
  "So when I hold the two charts",
  "I do not see two ladders",
  "There is one knot",
  "The first and coarsest case",
  "There is one solvent",
  "One map calls that",
  "The other calls it",
  "Then the same seeing has to reach everywhere",
  "One map counts that as",
  "The other counts it as",
  "does not mean no difference",
  "The differences are valid",
  "They are not rungs",
  "A caution, from experience",
  "people force their practice",
  "So I read the maps",
  "Is doubt gone",
  "Does ill will still arise",
  "Is there still a felt",
  "Then I put them down",
];

// ---------------------------------------------------------------- small parts
const Stage: React.FC<{ children: React.ReactNode; o?: number }> = ({ children, o = 1 }) => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: o }}>{children}</svg>
);

/** Centred text. `caps` = small sans capitals (labels); otherwise Cormorant. */
const T: React.FC<{ x?: number; y: number; o?: number; size?: number; color?: string; italic?: boolean; caps?: boolean; w?: number; children: React.ReactNode }> =
  ({ x = 960, y, o = 1, size = 44, color = PARCHMENT, italic, caps, w = 1500, children }) => o <= 0.002 ? null : (
    <div style={{ position: "absolute", left: x, top: y, width: w, transform: "translate(-50%,-50%)", textAlign: "center", opacity: o,
      fontFamily: caps ? SANS : SERIF, fontSize: caps ? size * 1.22 : size, fontStyle: italic ? "italic" : "normal", fontWeight: caps ? 400 : 500,
      letterSpacing: caps ? "0.24em" : "0.02em", textTransform: caps ? "uppercase" : "none", color, lineHeight: 1.22 }}>{children}</div>
  );

const Ln: React.FC<{ x1: number; y1: number; x2: number; y2: number; p?: number; color?: string; w?: number; dash?: string; o?: number }> =
  ({ x1, y1, x2, y2, p = 1, color = STONE, w = 2, dash, o = 1 }) => p <= 0.002 ? null : (
    <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * p} y2={y1 + (y2 - y1) * p} stroke={color} strokeWidth={w} strokeDasharray={dash}
      strokeLinecap="round" opacity={o} />
  );

/** A terracotta strike through a word centred at (x, y), width w (p 0..1). */
const Strike: React.FC<{ x: number; y: number; w: number; p: number }> = ({ x, y, w, p }) => p <= 0.002 ? null : (
  <line x1={x - w / 2} y1={y + 6} x2={x - w / 2 + w * p} y2={y + 6 - 8 * p} stroke={TERRA} strokeWidth={4} strokeLinecap="round" />
);

const Cross: React.FC<{ x: number; y: number; s?: number; p: number }> = ({ x, y, s = 34, p }) => p <= 0.002 ? null : (
  <>
    <line x1={x - s} y1={y - s} x2={x - s + 2 * s * Math.min(1, p * 2)} y2={y - s + 2 * s * Math.min(1, p * 2)} stroke={TERRA} strokeWidth={4} strokeLinecap="round" />
    {p > 0.5 && <line x1={x + s} y1={y - s} x2={x + s - 2 * s * (p * 2 - 1)} y2={y - s + 2 * s * (p * 2 - 1)} stroke={TERRA} strokeWidth={4} strokeLinecap="round" />}
  </>
);

/** A box. `dash` = a designation (dashed edge, never crossed). Solid = something reified; `cross` crosses it. */
const Box: React.FC<{ x: number; y: number; w: number; h?: number; o?: number; label: string; sub?: string; dash?: boolean; color?: string; cross?: number; size?: number }> =
  ({ x, y, w, h = 130, o = 1, label, sub, dash, color = dash ? GOLD : STONE, cross = 0, size = 34 }) => o <= 0.002 ? null : (
    <>
      <Stage o={o * (1 - 0.45 * cross)}>
        <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={6} fill="rgba(12,13,18,0.55)" stroke={color} strokeWidth={2} strokeDasharray={dash ? "10 9" : undefined} />
      </Stage>
      <T x={x} y={sub ? y - 20 : y} w={w - 28} size={size} o={o * (1 - 0.45 * cross)}>{label}</T>
      {sub && <T x={x} y={y + 30} w={w - 28} size={24} italic color={STONE} o={o * (1 - 0.45 * cross)}>{sub}</T>}
      <Stage o={o}><Cross x={x} y={y} s={Math.min(h * 0.34, 46)} p={cross} /></Stage>
    </>
  );

/** One idea at a time: each line shows from its cue until the next one. */
const Lines: React.FC<{ items: { at: number; text: string; color?: string; italic?: boolean }[]; end?: number; y?: number; size?: number; w?: number }> =
  ({ items, end = 1e6, y = 500, size = 62, w = 1500 }) => {
    const { t } = useT();
    return (
      <>
        {items.map((it, i) => {
          const b = i + 1 < items.length ? items[i + 1].at - 0.3 : end;
          const o = between(t, it.at, b, 0.45);
          return <T key={i} y={y + (1 - ramp(t, it.at, 0.7)) * 12} size={size} w={w} italic={it.italic} color={it.color ?? PARCHMENT} o={o}>{it.text}</T>;
        })}
      </>
    );
  };

const useS = () => {
  const c = useCue();
  const { t } = useT();
  return {
    c, t, r: (ph: string, d = 0.6) => ramp(t, c(ph), d),
    rd: (ph: string, delay: number, d = 0.8) => ramp(t, c(ph) + delay, d),
    bt: (a: string, b: string, d = 0.5) => between(t, c(a), c(b) - 0.3, d),
  };
};

const Big: React.FC<{ text: string; at: number; top: number; size?: number; italic?: boolean; color?: string }> = ({ text, at, top, size = 84, italic, color }) => (
  <div style={{ position: "absolute", top, width: "100%", display: "flex", justifyContent: "center" }}>
    <EditorialReveal text={text} at={at} size={size} italic={italic} color={color} />
  </div>
);

// ---------------------------------------------------------------- the two charts
const FOUR = ["Stream-enterer", "Once-returner", "Non-returner", "Arahant"];
const TEN = ["Perfect Joy", "Stainless", "Luminous", "Radiant", "Hard to Conquer", "Manifest", "Gone Afar", "Immovable", "Good Intelligence", "Cloud of Dharma"];

/** A chart: a dashed column of rows (a map). `ro` = opacity of each row; `hi` = gold highlight of each row. `up` = first row at the bottom. */
const Chart: React.FC<{ x: number; top: number; w: number; rowH: number; rows: string[]; ro?: number[]; hi?: number[]; o?: number; title?: string; size?: number; up?: boolean; blank?: boolean }> =
  ({ x, top, w, rowH, rows, ro, hi, o = 1, title, size = 30, up, blank }) => o <= 0.002 ? null : (
    <>
      {title && <T x={x} y={top - 34} w={w + 200} size={16} caps color={GOLD} o={o}>{title}</T>}
      <Stage o={o}>
        <rect x={x - w / 2} y={top} width={w} height={rowH * rows.length} rx={6} fill="rgba(12,13,18,0.5)" stroke={GOLD} strokeWidth={2} strokeDasharray="10 9" />
        {rows.map((_, i) => i === 0 ? null : <Ln key={i} x1={x - w / 2 + 12} y1={top + i * rowH} x2={x + w / 2 - 12} y2={top + i * rowH} color={STONE} w={1} o={0.5} />)}
        {rows.map((_, i) => {
          const k = up ? rows.length - 1 - i : i;
          const h = hi ? hi[i] ?? 0 : 0;
          return h <= 0.002 ? null : <rect key={"h" + i} x={x - w / 2 + 6} y={top + k * rowH + 5} width={w - 12} height={rowH - 10} rx={4} fill="rgba(201,169,110,0.16)" stroke={GOLD_BRIGHT} strokeWidth={1.5} opacity={h} />;
        })}
      </Stage>
      {!blank && rows.map((rw, i) => {
        const k = up ? rows.length - 1 - i : i;
        return <T key={i} x={x} y={top + k * rowH + rowH / 2} w={w - 20} size={size} o={o * (ro ? ro[i] ?? 0 : 1)}>{rw}</T>;
      })}
    </>
  );

const FETTERS = ["Self-view", "Doubt", "Rules and observances", "Sensual desire", "Ill will", "Desire for form", "Desire for the formless", "Conceit: “I am”", "Restlessness", "Ignorance"];
const FW = [200, 130, 400, 270, 130, 280, 400, 300, 240, 190];
const fx = (i: number) => (i < 5 ? 560 : 1360);
const fy = (i: number) => 300 + (i % 5) * 96;

/** The ten fetters as a plain list in two columns. `o` = opacity, `x` = strike, `tint` = colour of each. */
const FetterList: React.FC<{ o: number[]; x?: number[]; tint?: (string | undefined)[]; all?: number }> = ({ o, x = [], tint = [], all = 1 }) => (
  <>
    {FETTERS.map((f, i) => (
      <React.Fragment key={i}>
        <T x={fx(i) - 290} y={fy(i)} w={80} size={17} caps color={STONE} o={o[i] * all}>{String(i + 1)}</T>
        <T x={fx(i)} y={fy(i)} w={520} size={42} color={tint[i] ?? PARCHMENT} o={o[i] * all * (1 - 0.5 * (x[i] ?? 0))}>{f}</T>
      </React.Fragment>
    ))}
    <Stage o={all}>{FETTERS.map((_, i) => <Strike key={i} x={fx(i)} y={fy(i)} w={FW[i] + 40} p={x[i] ?? 0} />)}</Stage>
  </>
);

/** A ladder (drawn only to be crossed). */
const Ladder: React.FC<{ x: number; top: number; bottom: number; n: number; o?: number }> = ({ x, top, bottom, n, o = 1 }) => o <= 0.002 ? null : (
  <g opacity={o}>
    <line x1={x - 60} y1={bottom} x2={x - 44} y2={top} stroke={STONE} strokeWidth={3} strokeLinecap="round" />
    <line x1={x + 60} y1={bottom} x2={x + 44} y2={top} stroke={STONE} strokeWidth={3} strokeLinecap="round" />
    {[...Array(n)].map((_, i) => {
      const k = (i + 0.5) / n, y = bottom + (top - bottom) * k, hw = 60 - 16 * k;
      return <line key={i} x1={x - hw} y1={y} x2={x + hw} y2={y} stroke={STONE} strokeWidth={3} strokeLinecap="round" />;
    })}
  </g>
);

/** The knot: something taken to stand from its own side (solid block), and the grip around it. `grip` 0..1 tightens; `loose` 0..1 undoes it. */
const Knot: React.FC<{ x: number; y: number; o?: number; grip?: number; loose?: number; s?: number }> = ({ x, y, o = 1, grip = 0, loose = 0, s = 1 }) => {
  const R = (150 - 62 * grip + 120 * loose) * s;
  return o <= 0.002 ? null : (
    <g opacity={o}>
      <rect x={x - 44 * s} y={y - 44 * s} width={88 * s} height={88 * s} rx={4} fill="rgba(239,233,220,0.08)" stroke={PARCHMENT} strokeWidth={2.5}
        strokeDasharray={loose > 0.5 ? "9 9" : undefined} opacity={1 - 0.4 * loose} />
      {[0, 1, 2].map((i) => (
        <ellipse key={i} cx={x} cy={y} rx={R} ry={R * 0.46} fill="none" stroke={TERRA} strokeWidth={2.5} opacity={grip * (1 - 0.7 * loose) * 0.85}
          transform={`rotate(${i * 60} ${x} ${y})`} />
      ))}
    </g>
  );
};

// ---------------------------------------------------------------- scenes
type SC = React.FC<{ a: number }>;

const S01: SC = ({ a }) => {
  const { r, t, c } = useS();
  const two = r("Or you ask it of yourself", 0.8);
  return (
    <>
      <div style={{ opacity: 1 - two }}><Big text="Which stage are you at?" at={c("which stage are you at") - 0.2} top={450} size={96} italic /></div>
      <T y={330} size={18} caps color={STONE} o={ramp(t, a + 0.4, 0.8) * (1 - two)}>sooner or later, someone asks</T>
      <Chart x={620} top={300} w={420} rowH={100} rows={FOUR} blank o={two} />
      <Chart x={1300} top={250} w={420} rowH={50} rows={TEN} blank o={ramp(t, c("Or you ask it of yourself") + 1.2, 0.9)} />
      <T y={800} size={34} italic color={STONE} o={ramp(t, c("Or you ask it of yourself") + 1.6, 0.8)}>two charts, side by side</T>
    </>
  );
};

const S02: SC = ({ a }) => {
  const { r, t, c } = useS();
  const d = c("It comes from the early discourses");
  return (
    <>
      <Chart x={960} top={250} w={560} rowH={104} rows={FOUR} title="the early discourses · four stages" o={ramp(t, a + 0.2, 0.8)}
        ro={FOUR.map((_, i) => ramp(t, d + 1.6 + i * 1.0, 0.6))} size={44} />
      <T y={760} size={36} italic color={GOLD_BRIGHT} o={r("A fetter is something that ties")}>a fetter: what ties a mind to suffering</T>
    </>
  );
};

const S03: SC = ({ a }) => {
  const { r, t, c } = useS();
  const run = c("They run from Perfect Joy");
  return (
    <>
      <Chart x={960} top={300} w={560} rowH={52} rows={TEN} up title="the great vehicle · ten grounds" o={ramp(t, a + 0.2, 0.8)}
        ro={TEN.map((_, i) => (i === 0 ? ramp(t, run, 0.6) : i === 9 ? ramp(t, run + 1.3, 0.6) : ramp(t, run + 0.4 + i * 0.08, 0.6) * 0.45))} size={30} />
      <T y={200} size={34} italic color={GOLD_BRIGHT} o={r("with buddhahood beyond")}>buddhahood, beyond</T>
      <T x={470} y={560} w={360} size={34} italic color={STONE} o={r("These are the ten grounds")}>the grounds of a bodhisattva</T>
    </>
  );
};

const S04: SC = ({ a }) => {
  const { c } = useS();
  return (
    <>
      <EditorialHeader eyebrow="the questions" title="Two charts, side by side" at={a + 0.2} />
      <Lines y={520} size={64} italic items={[
        { at: a + 1.7, text: "Stream-enterer = first ground?" },
        { at: c("Is an arahant only"), text: "An arahant, “only” at the eighth?" },
        { at: c("Which chart is higher"), text: "Which chart is higher?" },
        { at: c("And where does my own experience go"), text: "Where does my own experience go?" },
      ]} />
    </>
  );
};

const S05: SC = ({ a }) => {
  const { t } = useS();
  return (
    <>
      <Big text="John Tan (Thusness)" at={a + 0.2} top={400} size={88} />
      <T y={560} size={36} italic color={STONE} o={ramp(t, a + 2.6, 0.8)}>my own notes, from my own practice and contemplation</T>
      <T y={640} size={18} caps color={GOLD} o={ramp(t, a + 6.0, 0.8)}>no tradition · no school · no teacher</T>
    </>
  );
};

const S06: SC = ({ a }) => {
  const { r, t, bt } = useS();
  const p = r("I am a practitioner", 0.7);
  return (
    <>
      <T y={430} size={60} o={ramp(t, a + 0.2, 0.8) * (1 - p)}>Soh asked, many times.</T>
      <T y={540} size={44} italic color={STONE} o={ramp(t, a + 2.6, 0.8) * (1 - p)}>Readers asked it too.</T>
      <T y={440} size={62} o={p}>A practitioner,</T>
      <T y={540} size={62} color={STONE} o={p}>not a scholar of the stages.</T>
      <T y={680} size={34} italic color={GOLD_BRIGHT} o={bt("I am a practitioner", "Four overclaims travel with these charts") * ramp(t, a + 12, 1)}>the two maps, set side by side</T>
    </>
  );
};

const OVER = [
  { ph: "That a stage is an experience you have", l: "A stage is an experience" },
  { ph: "That one chart is plainly higher", l: "One chart is higher" },
  { ph: "That the two convert by a fixed table", l: "They convert by a fixed table" },
  { ph: "And that a stage is something a person owns", l: "A stage is owned" },
];
const S07: SC = ({ a }) => {
  const { r, rd } = useS();
  return (
    <>
      <EditorialHeader eyebrow="what this clears away" title="Four overclaims" at={a + 0.2} />
      {OVER.map((k, i) => (
        <Box key={i} x={i % 2 ? 1300 : 620} y={i < 2 ? 400 : 580} w={580} h={130} label={k.l} size={38} o={r(k.ph)} cross={rd("I think all four mislead", i * 0.25, 0.7)} />
      ))}
      <T y={760} size={38} italic color={GOLD_BRIGHT} o={r("because the path we walk")}>the path we walk depends on the view we hold</T>
    </>
  );
};

const F_CUES = ["The first is the view", "Then doubt", "Then clinging to rules", "Then sensual desire", "Then sensual desire", "Then the wish for refined states",
  "Then the wish for refined states", "Then conceit", "Then restlessness", "And last, ignorance"];
const F_DELAY = [0, 0, 0, 0, 1.3, 0.6, 2.2, 0, 0, 0];
const S08: SC = ({ a }) => {
  const { rd } = useS();
  return (
    <>
      <EditorialHeader eyebrow="the first map" title="Ten fetters" at={a + 0.2} top={150} />
      <FetterList o={F_CUES.map((ph, i) => rd(ph, F_DELAY[i], 0.6))} />
    </>
  );
};

const S09: SC = ({ a }) => {
  const { r, rd, t, c } = useS();
  const three = c("has ended the first three"), five = c("the first five"), ten = c("all ten");
  const x = FETTERS.map((_, i) => ramp(t, (i < 3 ? three : i < 5 ? five : ten) + (i % 5) * 0.12, 0.6));
  const note = r("Notice what kind of list this is", 0.8);
  const who = [{ at: three - 1.4, l: "stream-enterer" }, { at: five - 1.4, l: "non-returner" }, { at: ten - 1.2, l: "arahant" }];
  return (
    <>
      <EditorialHeader eyebrow="the first map" title="Ten fetters" at={a - 5} top={150} />
      <FetterList o={FETTERS.map(() => 1)} x={x} />
      {who.map((k, i) => <T key={i} y={800} size={20} caps color={GOLD} o={between(t, k.at, i + 1 < who.length ? who[i + 1].at - 0.3 : c("Notice what kind of list this is") - 0.3, 0.4)}>{k.l}</T>)}
      <T y={800} size={40} italic color={GOLD_BRIGHT} o={rd("Every row is a subtraction", 0, 0.7) * note}>Every row is a subtraction.</T>
    </>
  );
};

const S10: SC = ({ a }) => {
  const { r, rd, t } = useS();
  const see = r("a path of seeing", 0.7), first = r("The first ground begins there"), nine = r("The nine grounds after it", 1.4);
  return (
    <>
      <EditorialHeader eyebrow="the second map" title="Ten grounds" at={a + 0.2} />
      <Stage>
        <Ln x1={300} y1={540} x2={560} y2={540} p={ramp(t, a + 0.8, 0.8)} color={STONE} dash="6 8" />
        <circle cx={600} cy={540} r={16} fill="none" stroke={GOLD_BRIGHT} strokeWidth={3} opacity={see} />
        <circle cx={600} cy={540} r={6} fill={GOLD_BRIGHT} opacity={first} />
        <Ln x1={640} y1={540} x2={1640} y2={540} p={nine} color={CELADON} w={2.5} />
        {[...Array(9)].map((_, i) => <circle key={i} cx={740 + i * 110} cy={540} r={7} fill="#0d0f14" stroke={CELADON} strokeWidth={2} opacity={rd("The nine grounds after it", 0.3 + i * 0.12, 0.4)} />)}
      </Stage>
      <T x={600} y={450} w={420} size={38} color={GOLD_BRIGHT} o={see}>the path of seeing</T>
      <T x={600} y={620} w={420} size={18} caps color={GOLD} o={first}>first ground</T>
      <T x={1180} y={450} w={700} size={38} color={CELADON} o={nine}>the path of meditation</T>
      <T x={1180} y={640} w={800} size={34} italic color={STONE} o={r("making familiar what was seen")}>making familiar what was seen</T>
    </>
  );
};

const QUAL = ["Generosity", "Ethics", "Patience", "Effort", "Concentration", "Wisdom"];
const S11: SC = ({ a }) => {
  const { r, rd, c, t } = useS();
  return (
    <>
      <EditorialHeader eyebrow="each ground" title="A quality brought to completion" at={a + 0.2} />
      {QUAL.map((q, i) => (
        <React.Fragment key={i}>
          <T x={420 + (i % 3) * 540} y={i < 3 ? 420 : 590} w={500} size={17} caps color={STONE} o={r(q)}>{`ground ${i + 1}`}</T>
          <T x={420 + (i % 3) * 540} y={(i < 3 ? 420 : 590) + 54} w={500} size={52} o={r(q)}>{q}</T>
        </React.Fragment>
      ))}
      <T y={770} size={34} italic color={STONE} o={ramp(t, c("Wisdom") + 1.0, 0.7)}>and onward</T>
    </>
  );
};

const S12: SC = ({ a }) => {
  const { r, t } = useS();
  const alike = r("The two maps are not built alike", 0.8);
  return (
    <>
      <EditorialHeader eyebrow="the second map" title="It counts two things at once" at={a + 0.2} until={a + 1e5} />
      <div style={{ opacity: 1 - alike }}>
        <Box x={620} y={500} w={560} h={170} dash label="what is abandoned" size={42} o={r("It counts what is abandoned")} />
        <Box x={1300} y={500} w={560} h={170} dash color={CELADON} label="what ripens" sub="compassion · the capacity to help others" size={42} o={r("And it counts what ripens")} />
      </div>
      <div style={{ opacity: alike }}>
        <T x={620} y={400} w={560} size={18} caps color={GOLD}>ten fetters</T>
        <Box x={620} y={520} w={560} h={150} dash label="what has stopped" size={40} o={r("One is a list of what has stopped")} />
        <T x={1300} y={400} w={560} size={18} caps color={GOLD}>ten grounds</T>
        <Box x={1300} y={520} w={560} h={150} dash label="what has stopped" sub="and what has matured" size={40} o={r("The other is a list of what has stopped")} />
        <T y={730} size={36} italic color={STONE} o={r("The other is a list of what has stopped")}>not built alike</T>
      </div>
    </>
  );
};

const THREE = [
  { ph: "The view of a self in the aggregates", l: "The view of a self in the aggregates" },
  { ph: "Clinging to discipline as supreme", l: "Clinging to discipline as supreme" },
  { ph: "And doubt", l: "Doubt" },
];
const S13: SC = ({ a }) => {
  const { r, rd } = useS();
  const same = r("Those are the same three", 0.8);
  return (
    <>
      <EditorialHeader eyebrow="a classical commentary" title="At the first ground" at={a + 0.2} />
      <T y={330} size={34} italic color={STONE} o={r("A classical commentary on the first ground")}>directly sees the absence of a self, and so abandons three fetters</T>
      {THREE.map((k, i) => <T key={i} y={440 + i * 90} size={50} o={r(k.ph)}>{k.l}</T>)}
      <Stage>{THREE.map((_, i) => <Strike key={i} x={960} y={440 + i * 90} w={[760, 700, 160][i]} p={rd(THREE[i].ph, 1.2, 0.7)} />)}</Stage>
      <T y={760} size={40} italic color={GOLD_BRIGHT} o={same}>the same three that end at stream-entry</T>
    </>
  );
};

const S14: SC = ({ a }) => {
  const { r, c } = useS();
  return (
    <>
      <Big text="by analogy" at={a + 1.6} top={390} size={110} italic color={GOLD_BRIGHT} />
      <T y={600} size={44} o={r("It says they are alike")}>alike in what they end</T>
      <T y={680} size={32} italic color={STONE} o={r("It says they are alike")}>not: a stream-enterer is a first-ground bodhisattva</T>
    </>
  );
};

const S15: SC = ({ a }) => {
  const { r, rd, t } = useS();
  const share = r("They share their first step", 0.8), not = r("not a state of calm", 0.7), end = r("It is the end of a view", 0.8);
  const W = ["calm", "bliss", "oneness"];
  return (
    <>
      <div style={{ opacity: 1 - not }}>
        <Chart x={600} top={330} w={440} rowH={90} rows={FOUR} o={ramp(t, a + 0.2, 0.8)} hi={[share, 0, 0, 0]} size={34} title="four stages" />
        <Chart x={1320} top={250} w={440} rowH={50} rows={TEN} up o={ramp(t, a + 0.5, 0.8)} hi={[share, 0, 0, 0, 0, 0, 0, 0, 0, 0]} size={26} title="ten grounds" />
        <Stage o={share}><path d="M 820 375 C 960 375, 960 725, 1100 725" fill="none" stroke={GOLD_BRIGHT} strokeWidth={2.5} strokeDasharray="8 8" /></Stage>
        <T y={800} size={36} italic color={GOLD_BRIGHT} o={share}>they share their first step</T>
      </div>
      <div style={{ opacity: not }}>
        {W.map((w, i) => <T key={i} x={480 + i * 480} y={420} w={420} size={60} color={STONE} o={rd("not a state of calm", i * 0.9, 0.5)}>{w}</T>)}
        <Stage>{W.map((_, i) => <Strike key={i} x={480 + i * 480} y={420} w={[150, 140, 230][i]} p={rd("not a state of calm", 0.6 + i * 0.9, 0.5)} />)}</Stage>
        <T y={620} size={76} color={GOLD_BRIGHT} o={end}>the end of a view</T>
      </div>
    </>
  );
};

const S16: SC = ({ a }) => {
  const { r, t } = useS();
  const miss = r("What was missing was seeing what it is", 0.8);
  return (
    <>
      <T y={330} size={18} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>my own path</T>
      <T y={440} size={64} o={ramp(t, a + 1.8, 0.8)}>1982 · presence, vivid</T>
      <T y={540} size={36} italic color={STONE} o={r("The vividness was never what was missing")}>the vividness was never what was missing</T>
      <T y={670} size={50} color={GOLD_BRIGHT} o={miss}>seeing what it is</T>
      <T y={750} size={32} italic color={STONE} o={r("when the seer behind the seeing")}>anatta: the seer behind the seeing, seen through</T>
    </>
  );
};

const S17: SC = ({ a }) => {
  const { r, rd, t, c } = useS();
  const pics = r("A flash", 0.6), wait = r("Then practice becomes waiting", 0.7);
  const fl = c("A flash"), bl = c("A blackout"), wv = c("A wave of bliss");
  return (
    <>
      <EditorialHeader eyebrow="overclaim one" title="“A stage is an experience”" at={a + 0.2} />
      <Stage><Strike x={960} y={196} w={560} p={rd("Now the first overclaim", 2.2, 0.8)} /></Stage>
      <T y={500} size={44} italic color={STONE} o={r("The commonest slide") * (1 - pics)}>each row, turned into something that happens to you</T>
      <Stage o={pics}>
        {[0, 1, 2].map((i) => <rect key={i} x={300 + i * 480} y={360} width={360} height={260} rx={4} fill={i === 1 ? "#000" : "rgba(12,13,18,0.5)"} stroke={STONE} strokeWidth={2} opacity={ramp(t, [fl, bl, wv][i], 0.5)} />)}
        <g opacity={ramp(t, fl, 0.4)}>
          {[...Array(12)].map((_, i) => <line key={i} x1={480} y1={490} x2={480 + Math.cos(i * Math.PI / 6) * (60 + 40 * (i % 2))} y2={490 + Math.sin(i * Math.PI / 6) * (60 + 40 * (i % 2))} stroke={GOLD_BRIGHT} strokeWidth={2.5} strokeLinecap="round" />)}
          <circle cx={480} cy={490} r={14} fill={GOLD_BRIGHT} />
        </g>
        <path d="M 1290 510 C 1340 430, 1390 430, 1440 500 C 1490 570, 1540 560, 1590 480" fill="none" stroke={CELADON} strokeWidth={3} opacity={ramp(t, wv, 0.5)} />
        <path d="M 1290 550 C 1340 480, 1390 480, 1440 545 C 1490 600, 1540 595, 1590 530" fill="none" stroke={CELADON} strokeWidth={2} opacity={ramp(t, wv, 0.5) * 0.6} />
      </Stage>
      {["a flash", "a blackout", "a wave of bliss"].map((l, i) => <T key={i} x={480 + i * 480} y={670} w={400} size={18} caps color={STONE} o={ramp(t, [fl, bl, wv][i], 0.5)}>{l}</T>)}
      <T y={770} size={36} italic color={STONE} o={wait}>waiting for the event, then remembering it</T>
    </>
  );
};

const S18: SC = ({ a }) => {
  const { r } = useS();
  return (
    <>
      <Big text="An ending is not an episode." at={a + 0.2} top={420} size={84} />
      <T y={610} size={46} italic color={GOLD_BRIGHT} o={r("It shows in what no longer arises")}>It shows in what no longer arises.</T>
    </>
  );
};

const S19: SC = ({ a }) => {
  const { r, t, c } = useS();
  const bang = c("Mine came as a sudden bang") + 1.4;
  const k = ramp(t, bang, 0.9), not = r("But the opening is not what the map counts", 0.8), undid = r("The map counts what the opening undid", 0.8);
  return (
    <>
      <T y={300} size={40} italic color={STONE} o={ramp(t, a + 0.3, 0.8) * (1 - not)}>openings do happen, and they change a life</T>
      <Stage o={1 - 0.75 * not}>
        {[0, 1, 2].map((i) => <circle key={i} cx={960} cy={520} r={20 + k * (120 + i * 90)} fill="none" stroke={GOLD_BRIGHT} strokeWidth={3 - i * 0.7} opacity={k * (1 - 0.25 * i) * (1 - 0.6 * ramp(t, bang + 2.5, 2))} />)}
        <circle cx={960} cy={520} r={12} fill={GOLD_BRIGHT} opacity={k} />
      </Stage>
      <T y={720} size={18} caps color={GOLD} o={k * (1 - not)}>a sudden bang</T>
      <T y={300} size={44} o={not}>The opening is not what the map counts.</T>
      <T y={740} size={44} color={GOLD_BRIGHT} o={undid}>what it undid, and whether it stays undone</T>
    </>
  );
};

const S20: SC = ({ a }) => {
  const { r } = useS();
  return (
    <>
      <Big text="a seal, not a stage" at={a + 1.2} top={410} size={104} italic color={GOLD_BRIGHT} />
      <T y={620} size={42} color={STONE} o={r("It was always so")}>It was always so. Not a state reached and then kept.</T>
    </>
  );
};

const S21: SC = ({ a }) => {
  const { r, t, c } = useS();
  const one = c("One study recorded"), sixty = c("Another study interviewed"), last = r("The experience does not carry its own label", 0.7);
  const o1 = between(t, c("is not one thing that can be measured") - 0.8, one - 0.3, 0.5), o2 = between(t, one, sixty - 0.3, 0.5), o3 = between(t, sixty, 1e6, 0.5);
  return (
    <>
      <EditorialHeader eyebrow="the little research there is" title="It points the same way" at={a + 0.2} />
      <T y={480} size={54} o={o1}>“Enlightenment” is not one thing to measure.</T>
      <T y={570} size={32} italic color={STONE} o={o1}>the traditions do not mean the same by it</T>
      <T y={360} size={18} caps color={STONE} o={o2}>one meditator · brain recordings</T>
      <Stage o={o2}>
        <path d={"M 420 520 " + [...Array(27)].map((_, i) => { const x = 440 + i * 40, flat = i > 10 && i < 16; return `L ${x} ${520 + (flat ? 0 : (i % 2 ? -1 : 1) * (18 + 14 * ((i * 7) % 3)))}`; }).join(" ")} fill="none" stroke={CELADON} strokeWidth={2.5} />
        <line x1={880} y1={450} x2={880} y2={590} stroke={STONE} strokeWidth={1} strokeDasharray="5 7" /><line x1={1040} y1={450} x2={1040} y2={590} stroke={STONE} strokeWidth={1} strokeDasharray="5 7" />
      </Stage>
      <T y={620} size={18} caps color={STONE} o={o2}>a brief break in awareness</T>
      <T y={730} size={42} color={GOLD_BRIGHT} o={o2 * r("But it measures an event")}>an event, not the end of a fetter</T>
      <T y={360} size={18} caps color={STONE} o={o3}>sixty meditators · interviews</T>
      <T y={480} size={52} o={o3 * (1 - last)}>The same kind of experience, read very differently.</T>
      <T y={570} size={32} italic color={STONE} o={o3 * (1 - last)}>depending on the framework a person holds</T>
      <T y={500} size={56} color={GOLD_BRIGHT} o={last}>The experience does not carry its own label.</T>
    </>
  );
};

const S22: SC = ({ a }) => {
  const { c, t } = useS();
  return (
    <>
      <T y={360} size={40} italic color={STONE} o={ramp(t, a + 0.3, 0.8)}>If a stage is not an experience, what is it?</T>
      <Big text="a measure of unbinding" at={c("It is a measure of unbinding") + 0.4} top={470} size={104} color={GOLD_BRIGHT} />
    </>
  );
};

const S23: SC = ({ a }) => {
  const { r, t } = useS();
  const g = r("the mind tightens around them", 1.6);
  return (
    <>
      <EditorialHeader eyebrow="the knot" title="How I understand it" at={a + 0.2} />
      <Stage><Knot x={960} y={520} o={r("things show up as standing", 0.8)} grip={g} s={1.25} /></Stage>
      <T y={330} size={36} italic color={STONE} o={r("things show up as standing") * (1 - g)}>things show up as standing from their own side</T>
      <T y={330} size={36} italic color={TERRA} o={g}>and the mind tightens around them</T>
      <T y={770} size={22} caps color={STONE} o={r("Wanting, pushing away and fear")}>wanting · pushing away · fear</T>
    </>
  );
};

const S24: SC = ({ a }) => {
  const { r, t } = useS();
  const v = r("The list begins with a view"), ig = r("and it ends with ignorance"), p = r("In between are the passions");
  const mix = (k: number, col: string) => (k > 0.5 ? col : undefined);
  return (
    <>
      <EditorialHeader eyebrow="my own reading" title="The ten fetters again" at={a + 0.2} top={150} />
      <FetterList all={ramp(t, a + 0.3, 0.8)} o={FETTERS.map((_, i) => (i === 0 || i === 9 ? 1 : 0.45 + 0.55 * p))}
        tint={FETTERS.map((_, i) => (i === 0 ? mix(v, GOLD_BRIGHT) : i === 9 ? mix(ig, GOLD_BRIGHT) : mix(p, CELADON)))} />
      <T y={800} size={38} italic color={GOLD_BRIGHT} o={r("Both are tracking one knot")}>one knot, tracked from two ends</T>
    </>
  );
};

const S25: SC = ({ a }) => {
  const { t } = useS();
  return (
    <>
      <T x={600} y={480} w={700} size={66} o={ramp(t, a + 1.0, 0.7)}>a sudden seeing</T>
      <T x={960} y={480} w={200} size={40} italic color={STONE} o={ramp(t, a + 1.8, 0.7)}>and</T>
      <T x={1340} y={480} w={760} size={66} color={CELADON} o={ramp(t, a + 2.2, 0.7)}>a slow wearing away</T>
      <T y={640} size={20} caps color={STONE} o={ramp(t, a + 2.8, 0.7)}>both maps hold the two together</T>
    </>
  );
};

const S26: SC = ({ a }) => {
  const { r, t } = useS();
  const yet = r("And yet he is not finished", 0.7);
  return (
    <>
      <EditorialHeader eyebrow="the early discourses" title="A monk is asked" at={a + 0.2} />
      <T y={380} size={46} italic color={STONE} o={r("He is asked whether he is an arahant")}>“Are you an arahant?”</T>
      <T y={510} size={50} o={r("He answers that he no longer regards")}>Nothing in body or mind is regarded as a self.</T>
      <T y={650} size={50} color={GOLD_BRIGHT} o={yet}>And yet: the felt sense “I am” still lingers.</T>
      <T y={770} size={18} caps color={STONE} o={yet}>the view is gone · he is not finished</T>
    </>
  );
};

const S27: SC = ({ a }) => {
  const { r, t, c } = useS();
  const bright = r("It is clean and bright", 1.0), sc = c("a faint scent of the washing"), gone = r("The view is gone", 0.8);
  const air = 1 - 0.75 * ramp(t, sc + 4.0, 3.0);
  return (
    <>
      <Stage o={1 - gone}>
        <path d="M 700 420 C 800 400, 900 440, 1000 420 C 1100 400, 1160 430, 1220 420 L 1240 660 C 1140 680, 1060 650, 960 670 C 860 690, 780 660, 690 680 Z"
          fill={`rgba(239,233,220,${0.05 + 0.2 * bright})`} stroke={PARCHMENT} strokeWidth={2.5} opacity={ramp(t, a + 0.4, 0.9)} />
        <line x1={640} y1={418} x2={1290} y2={418} stroke={STONE} strokeWidth={2} opacity={ramp(t, a + 0.4, 0.9)} />
        {[0, 1, 2, 3].map((i) => {
          const x = 790 + i * 120, w = 14 * Math.sin(t * 0.9 + i);
          return <path key={i} d={`M ${x} 400 C ${x - 26 + w} 350, ${x + 26 + w} 310, ${x + w} 260 C ${x - 22} 220, ${x + 18} 190, ${x + 4} 160`} fill="none" stroke={CELADON} strokeWidth={2}
            strokeDasharray="5 9" opacity={ramp(t, sc + i * 0.3, 0.8) * air} />;
        })}
      </Stage>
      <T y={740} size={18} caps color={STONE} o={ramp(t, a + 1.2, 0.8) * (1 - gone)}>a washed cloth</T>
      <T y={790} size={32} italic color={CELADON} o={ramp(t, sc, 0.8) * (1 - gone)}>a faint scent still clings, and has to air away</T>
      <T y={480} size={72} o={gone}>The view is gone.</T>
      <T y={590} size={72} color={CELADON} o={ramp(t, c("The view is gone") + 1.5, 0.7)}>The scent lingers.</T>
    </>
  );
};

const S28: SC = ({ a }) => {
  const { r, t } = useS();
  const self = r("The self had dissolved", 1.2), uni = r("The universe had not", 0.8);
  return (
    <>
      <T y={300} size={18} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>my experience exactly</T>
      <Stage>
        <circle cx={640} cy={520} r={120} fill="none" stroke={PARCHMENT} strokeWidth={2.5} strokeDasharray={self > 0.4 ? "4 14" : undefined} opacity={ramp(t, a + 0.6, 0.8) * (1 - 0.7 * self)} />
        <rect x={1140} y={390} width={300} height={260} rx={4} fill="rgba(239,233,220,0.07)" stroke={PARCHMENT} strokeWidth={3} opacity={ramp(t, a + 0.9, 0.8)} />
      </Stage>
      <T x={640} y={520} w={300} size={44} color={STONE} o={ramp(t, a + 0.6, 0.8) * (1 - 0.6 * self)}>self</T>
      <T x={1290} y={520} w={300} size={44} o={ramp(t, a + 0.9, 0.8)}>universe</T>
      <T x={640} y={700} w={420} size={18} caps color={CELADON} o={self}>dissolved</T>
      <T x={1290} y={700} w={520} size={18} caps color={TERRA} o={uni}>still read as things, standing</T>
      <T y={800} size={36} italic color={STONE} o={r("came slowly")}>the taste as a whole came slowly, and gradually</T>
    </>
  );
};

const S29: SC = ({ a }) => {
  const { r } = useS();
  return (
    <>
      <Big text="Seeing once is not enough." at={a + 0.2} top={420} size={88} />
      <T y={610} size={44} italic color={STONE} o={r("the old logic quietly comes back")}>If we stop, the old logic quietly comes back.</T>
    </>
  );
};

const S30: SC = ({ a }) => {
  const { r, rd, c, t } = useS();
  const tb = c("You will meet conversion tables");
  const x = rd("But each is one tradition's answer", 0.4, 0.8);
  return (
    <>
      <EditorialHeader eyebrow="overclaims two and three" title="Which is higher? How do they convert?" at={a + 0.2} />
      <Stage o={ramp(t, tb, 0.7) * (1 - 0.45 * x)}>
        <rect x={480} y={360} width={960} height={260} rx={6} fill="rgba(12,13,18,0.55)" stroke={STONE} strokeWidth={2} />
        <line x1={480} y1={490} x2={1440} y2={490} stroke={STONE} strokeWidth={1} /><line x1={960} y1={360} x2={960} y2={620} stroke={STONE} strokeWidth={1} />
      </Stage>
      {[["Stream-entry", "First ground"], ["Arahantship", "Eighth ground"]].map((rw, i) => rw.map((cell, j) => (
        <T key={`${i}${j}`} x={720 + j * 480} y={425 + i * 130} w={440} size={46} o={ramp(t, tb + 1.6 + i * 1.6, 0.6) * (1 - 0.45 * x)}>{cell}</T>
      )))}
      <T x={960} y={425} w={80} size={40} color={STONE} o={ramp(t, tb + 1.6, 0.6) * (1 - x)}>=</T>
      <T x={960} y={555} w={80} size={40} color={STONE} o={ramp(t, tb + 3.2, 0.6) * (1 - x)}>=</T>
      <Stage><Cross x={960} y={490} s={70} p={x} /></Stage>
      <T y={700} size={18} caps color={STONE} o={x}>a fixed table</T>
      <T y={770} size={38} italic color={GOLD_BRIGHT} o={r("But each is one tradition's answer")}>each is one tradition’s answer, on its own definitions</T>
    </>
  );
};

const S31: SC = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={320} size={18} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>the hardest question</T>
      <T y={470} size={62} o={ramp(t, a + 1.6, 0.8)}>Does an arahant see the emptiness of all things?</T>
      <T y={600} size={44} italic color={STONE} o={r("or only the absence of a personal self")}>or only the absence of a personal self?</T>
    </>
  );
};

const S32: SC = ({ a }) => {
  const { r, t } = useS();
  const l = ramp(t, a + 0.3, 0.8), ri = r("yes, but in a limited way", 0.8);
  return (
    <>
      <T x={560} y={330} w={700} size={18} caps color={GOLD} o={l}>Tsongkhapa, reading Candrakīrti</T>
      <T x={560} y={450} w={700} size={62} o={r("says: all things, fully")}>All things, fully.</T>
      <T x={560} y={590} w={640} size={32} italic color={STONE} o={r("What differs is how completely")}>the same emptiness; what differs is how fully the leftover habits are cleared, and what is built up for others</T>
      <Stage><Ln x1={960} y1={300} x2={960} y2={700} color={STONE} w={1} dash="5 9" o={0.7 * ri} /></Stage>
      <T x={1360} y={330} w={700} size={18} caps color={CELADON} o={ri}>Mipham, following Longchenpa</T>
      <T x={1360} y={450} w={700} size={62} o={ri}>Yes, in a limited way.</T>
      <T x={1360} y={570} w={640} size={32} italic color={STONE} o={ri}>enough to be free, and not in full</T>
    </>
  );
};

const S33: SC = ({ a }) => {
  const { r } = useS();
  return (
    <>
      <Big text="Careful masters, different tables." at={a + 0.2} top={410} size={80} />
      <T y={600} size={44} italic color={GOLD_BRIGHT} o={r("I do not decide between them")}>I do not decide between them.</T>
      <T y={680} size={32} italic color={STONE} o={r("I do not decide between them")}>questions of how to define and sort what is worn away</T>
    </>
  );
};

const S34: SC = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <EditorialHeader eyebrow="not ranked" title="Two charts, two questions" at={a + 0.2} />
      <T x={600} y={380} w={600} size={18} caps color={GOLD} o={r("The first answers one question")}>ten fetters</T>
      <Box x={600} y={520} w={620} h={200} dash label="What has stopped binding this mind?" size={40} o={r("The first answers one question")} />
      <T x={1320} y={380} w={600} size={18} caps color={CELADON} o={r("The second answers that")}>ten grounds</T>
      <Box x={1320} y={520} w={620} h={200} dash color={CELADON} label="…and what has ripened for the sake of others?" size={40} o={r("The second answers that")} />
    </>
  );
};

const S35: SC = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={420} size={66} color={STONE} o={ramp(t, a + 0.3, 0.8)}>More rows: not a higher chart.</T>
      <T y={590} size={76} color={GOLD_BRIGHT} o={r("It is a chart of more things")}>a chart of more things</T>
    </>
  );
};

const S36: SC = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={300} size={18} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>my own reading, in one line</T>
      <T y={470} size={60} italic w={1400} o={r("are levels of maturing", 0.8)}>“the levels of maturing and living in the wisdom of this insight”</T>
      <T y={700} size={50} color={GOLD_BRIGHT} o={r("One insight")}>One insight. Levels of living in it.</T>
    </>
  );
};

const S37: SC = ({ a }) => {
  const { r, rd, t } = useS();
  const con = r("The eighth fetter is conceit", 0.8), x = rd("wearing a robe", 0.5, 0.8);
  return (
    <>
      <EditorialHeader eyebrow="overclaim four" title="A stage becomes a badge" at={a + 0.2} />
      <Stage o={ramp(t, a + 0.8, 0.8)}>
        <g opacity={1 - 0.45 * x}>
          <path d="M 915 590 L 890 720 L 940 690 L 960 730 L 980 690 L 1030 720 L 1005 590 Z" fill="rgba(196,106,82,0.25)" stroke={STONE} strokeWidth={2} />
          <circle cx={960} cy={500} r={112} fill="rgba(12,13,18,0.7)" stroke={PARCHMENT} strokeWidth={3} />
          <circle cx={960} cy={500} r={92} fill="none" stroke={STONE} strokeWidth={1.5} />
        </g>
        <Cross x={960} y={500} s={80} p={x} />
      </Stage>
      <T x={960} y={500} w={200} size={18} caps o={ramp(t, a + 0.8, 0.8) * (1 - 0.45 * x)}>my stage</T>
      <T x={1420} y={470} w={520} size={18} caps color={TERRA} o={con}>the eighth fetter</T>
      <T x={1420} y={540} w={520} size={46} o={con}>conceit: the felt “I am”</T>
      <T x={500} y={520} w={520} size={38} italic color={STONE} o={r("wearing a robe")}>that fetter, wearing a robe</T>
    </>
  );
};

const S38: SC = ({ a }) => {
  const { r, rd } = useS();
  return (
    <>
      <EditorialHeader eyebrow="the misreading to avoid" title="Can a stage be said of a person?" at={a + 0.2} />
      <Box x={600} y={520} w={600} h={190} dash label="In ordinary speech: yes" sub="he says plainly what he is, and what he is not" size={42} o={r("In ordinary speech it can")} />
      <Box x={1320} y={520} w={600} h={190} label="A stage possessed" sub="belonging to someone from its own side" size={42} o={r("What is never found")} cross={rd("What is never found", 1.6, 0.8)} />
      <T x={1320} y={690} w={600} size={18} caps color={TERRA} o={rd("What is never found", 1.6, 0.8)}>never found</T>
    </>
  );
};

const S39: SC = ({ a }) => {
  const { r, t, c } = useS();
  const turn = ramp(t, c("turned it round") - 0.9, 0.8);
  return (
    <>
      <T y={300} size={18} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>Nāgārjuna · root verses on the middle way</T>
      <T y={440} size={20} caps color={STONE} o={r("if everything is empty") * (1 - turn)}>the opponent</T>
      <T y={540} size={54} italic w={1400} o={r("if everything is empty") * (1 - turn)}>“If everything is empty, there are no fruits of the path, and no one who attains them.”</T>
      <T y={420} size={20} caps color={GOLD} o={turn}>turned round</T>
      <T y={510} size={56} w={1400} o={r("It is the one who holds")}>The one who holds to a fixed nature loses the fruits.</T>
      <T y={660} size={38} italic color={STONE} w={1400} o={r("I could never become otherwise")}>if “not yet awakened” were what I am from my own side, I could never become otherwise</T>
    </>
  );
};

const S40: SC = ({ a }) => {
  const { r } = useS();
  return (
    <>
      <Big text="The stages work because they are empty." at={a + 0.2} top={420} size={78} color={GOLD_BRIGHT} />
      <T y={610} size={42} italic color={STONE} o={r("They are said of a mind")}>said of a mind whose habits can change</T>
    </>
  );
};

const S41: SC = ({ a }) => {
  const { r, rd, t, c } = useS();
  const two = c("If practice and realization were two things");
  const m = ramp(t, two + 4.5, 2.0), prize = r("Realization is not a prize", 0.8);
  return (
    <>
      <T y={290} size={18} caps color={GOLD} o={ramp(t, a + 0.3, 0.8) * (1 - prize)}>Dōgen · from another side</T>
      <Stage o={(1 - prize) * ramp(t, two, 0.8)}>
        <circle cx={960 - 190 * (1 - m)} cy={520} r={130} fill="none" stroke={PARCHMENT} strokeWidth={2.5} strokeDasharray="10 9" />
        <circle cx={960 + 190 * (1 - m)} cy={520} r={130} fill="none" stroke={GOLD_BRIGHT} strokeWidth={2.5} strokeDasharray="10 9" />
      </Stage>
      <T x={960 - 190 * (1 - m) - 60 * m} y={520} w={260} size={36} o={(1 - prize) * ramp(t, two, 0.8)}>practice</T>
      <T x={960 + 190 * (1 - m) + 0 * m} y={520 + 50 * m} w={260} size={36} color={GOLD_BRIGHT} o={(1 - prize) * ramp(t, two + 0.8, 0.8)}>realization</T>
      <T y={730} size={34} italic color={STONE} o={(1 - prize) * ramp(t, two + 1.6, 0.8)}>if they were two, each could be recognized separately</T>
      <Stage o={prize}>
        <Ladder x={960} top={370} bottom={710} n={7} />
        <circle cx={960} cy={322} r={26} fill="rgba(201,169,110,0.25)" stroke={GOLD_BRIGHT} strokeWidth={2.5} />
        <Cross x={960} y={322} s={40} p={rd("Realization is not a prize", 1.4, 0.8)} />
      </Stage>
      <T y={780} size={38} italic color={STONE} o={prize}>not a prize waiting at the top, apart from the practising</T>
    </>
  );
};

const S42: SC = ({ a }) => {
  const { r, t } = useS();
  const five = r("five of the six", 0.8), six = r("Only the sixth counts", 0.8);
  return (
    <>
      <EditorialHeader eyebrow="and powers" title="No proof either" at={a + 0.2} />
      <Stage o={ramp(t, a + 0.8, 0.8)}>
        {[...Array(6)].map((_, i) => <circle key={i} cx={560 + i * 160} cy={500} r={i === 5 ? 34 + 8 * six : 30} fill={i === 5 ? `rgba(234,216,177,${0.15 + 0.6 * six})` : "rgba(12,13,18,0.6)"} stroke={i === 5 ? GOLD_BRIGHT : STONE} strokeWidth={2.5} opacity={i === 5 ? 1 : 1 - 0.5 * six} />)}
        <path d="M 530 570 L 530 596 L 1230 596 L 1230 570" fill="none" stroke={STONE} strokeWidth={1.5} opacity={five} />
      </Stage>
      <T x={880} y={640} w={1000} size={34} italic color={STONE} o={five}>five higher knowledges: shared with those who are not free</T>
      <T x={1360} y={400} w={600} size={44} color={GOLD_BRIGHT} o={six}>the end of what binds</T>
    </>
  );
};

const S43: SC = ({ a }) => {
  const { rd, t } = useS();
  const x = rd("I do not see two ladders", 0.8, 0.9);
  return (
    <>
      <Stage o={ramp(t, a + 0.3, 0.9)}>
        <g opacity={1 - 0.5 * x}><Ladder x={640} top={300} bottom={740} n={4} /><Ladder x={1280} top={260} bottom={740} n={10} /></g>
        <Cross x={640} y={520} s={90} p={x} /><Cross x={1280} y={500} s={90} p={x} />
      </Stage>
      <T y={810} size={40} italic color={STONE} o={x}>not two ladders</T>
    </>
  );
};

const S44: SC = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <EditorialHeader eyebrow="one unbinding, read on two maps" title="There is one knot" at={a + 0.2} />
      <Stage><Knot x={960} y={530} o={ramp(t, a + 0.6, 0.8)} grip={ramp(t, a + 2.4, 1.8)} s={1.2} /></Stage>
      <T x={960} y={530} w={120} size={38} italic o={r("The first and coarsest case")}>“me”</T>
      <T y={790} size={34} italic color={STONE} o={r("The first and coarsest case")}>the first and coarsest case</T>
    </>
  );
};

const S45: SC = ({ a }) => {
  const { r, t } = useS();
  const l = ramp(t, a + 4.0, 7.0);
  return (
    <>
      <EditorialHeader eyebrow="one unbinding, read on two maps" title="There is one solvent" at={a + 0.2} />
      <Stage><Knot x={960} y={450} grip={1} loose={l} s={0.8} /></Stage>
      <T y={640} size={38} italic color={GOLD_BRIGHT} o={ramp(t, a + 1.6, 0.8)}>seeing that what appears is dependently arisen, and is found in no other way</T>
      <T x={520} y={770} w={640} size={40} o={r("One map calls that")}>the end of self-view</T>
      <T x={520} y={720} w={640} size={16} caps color={GOLD} o={r("One map calls that")}>one map</T>
      <T x={1400} y={770} w={640} size={40} o={r("The other calls it")}>the path of seeing</T>
      <T x={1400} y={720} w={640} size={16} caps color={CELADON} o={r("The other calls it")}>the other</T>
    </>
  );
};

const S46: SC = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={300} size={40} italic color={STONE} o={ramp(t, a + 0.3, 0.8)}>the same seeing has to reach everywhere the habit works</T>
      <T x={600} y={420} w={600} size={18} caps color={GOLD} o={r("One map counts that as")}>one map</T>
      <Box x={600} y={550} w={620} h={190} dash label="the remaining fetters fall away" size={40} o={r("One map counts that as")} />
      <T x={1320} y={420} w={600} size={18} caps color={CELADON} o={r("The other counts it as")}>the other</T>
      <Box x={1320} y={550} w={620} h={190} dash color={CELADON} label="the long path of making familiar" sub="and what ripens as the tightness goes" size={40} o={r("The other counts it as")} />
    </>
  );
};

const S47: SC = ({ a }) => {
  const { r, rd, t } = useS();
  const rung = rd("They are not rungs", 0, 0.8);
  return (
    <>
      <EditorialHeader eyebrow="the misreading to avoid" title="“No ladder” is not “no difference”" at={a + 0.2} />
      <Stage o={ramp(t, a + 1.2, 0.9)}>
        <defs><linearGradient id="aa90g" x1="0" x2="1"><stop offset="0" stopColor={TERRA} stopOpacity="0.8" /><stop offset="1" stopColor={GOLD_BRIGHT} stopOpacity="0.9" /></linearGradient></defs>
        <rect x={420} y={506} width={1080} height={8} rx={4} fill="url(#aa90g)" />
        <circle cx={420} cy={510} r={10} fill={TERRA} /><circle cx={1500} cy={510} r={12} fill={GOLD_BRIGHT} />
      </Stage>
      <T x={420} y={570} w={300} size={18} caps color={STONE} o={ramp(t, a + 1.2, 0.9)}>a beginner</T>
      <T x={1500} y={570} w={300} size={18} caps color={STONE} o={ramp(t, a + 1.2, 0.9)}>a buddha</T>
      <T y={420} size={42} color={GOLD_BRIGHT} o={r("The differences are valid")}>The differences are valid, and they function.</T>
      <T y={680} size={36} italic color={STONE} o={r("The differences are valid")}>how thoroughly a habit has been undone</T>
      <T y={780} size={40} o={rung}>not rungs standing somewhere, waiting to be climbed</T>
    </>
  );
};

const S48: SC = ({ a }) => {
  const { r, t } = useS();
  const f = r("people force their practice", 0.8);
  return (
    <>
      <EditorialHeader eyebrow="a caution" title="From experience" at={a + 0.2} />
      <T y={460} size={54} w={1400} o={ramp(t, a + 1.6, 0.8)}>The wish to know my stage is usually the fetter asking.</T>
      <T y={640} size={40} italic color={TERRA} w={1400} o={f}>a stage believed to be an event → practice forced to produce it</T>
      <T y={740} size={18} caps color={STONE} o={f}>sleeplessness · imbalance</T>
    </>
  );
};

const S49: SC = ({ a }) => {
  const { c, t } = useS();
  return (
    <>
      <T y={320} size={18} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>the maps, used as mirrors</T>
      <Lines y={520} size={72} italic items={[
        { at: c("Is doubt gone"), text: "Is doubt gone?" },
        { at: c("Does ill will still arise"), text: "Does ill will still arise?" },
        { at: c("Is there still a felt"), text: "Is there still a felt “I am”?" },
      ]} />
    </>
  );
};

const S50: SC = ({ a }) => {
  const { t } = useS();
  const down = ramp(t, a + 0.3, 1.4);
  return (
    <>
      <div style={{ opacity: 1 - down, transform: `translateY(${down * 60}px)` }}>
        <Chart x={620} top={330} w={380} rowH={84} rows={FOUR} size={30} />
        <Chart x={1300} top={270} w={380} rowH={46} rows={TEN} up size={24} />
      </div>
      <T y={500} size={84} color={GOLD_BRIGHT} o={ramp(t, a + 1.5, 1.0)}>Look at what still binds.</T>
    </>
  );
};

const SCENES: { ph: string; C: SC; lead?: number; tr?: "dissolve" | "rack" | "dip" }[] = [
  { ph: "Sooner or later someone asks you", C: S01 },
  { ph: "One chart has four rows", C: S02 },
  { ph: "The other chart has ten rows", C: S03 },
  { ph: "Then the questions start", C: S04 },
  { ph: "I am John Tan", C: S05, tr: "dip" },
  { ph: "Soh had asked me about this", C: S06 },
  { ph: "Four overclaims travel with these charts", C: S07 },
  { ph: "Start with the fetters", C: S08, tr: "dip" },
  { ph: "has ended the first three", lead: 1.8, C: S09 },
  { ph: "Now the grounds", C: S10, tr: "rack" },
  { ph: "Each ground is paired with a quality", C: S11 },
  { ph: "So this map counts two things at once", C: S12 },
  { ph: "Here is something that surprised me", C: S13, tr: "dip" },
  { ph: "The commentary says the two steps correspond", C: S14 },
  { ph: "So the maps are not rivals", C: S15 },
  { ph: "That matches my own path", C: S16 },
  { ph: "Now the first overclaim", C: S17, tr: "dip" },
  { ph: "But an ending is not an episode", C: S18 },
  { ph: "I am not saying nothing happens", C: S19 },
  { ph: "That is why I say", C: S20 },
  { ph: "The little research there is", C: S21 },
  { ph: "If a stage is not an experience, what is it", C: S22, tr: "dip" },
  { ph: "Here is how I understand the knot", C: S23 },
  { ph: "Now look at the ten fetters again", C: S24 },
  { ph: "And both hold together", C: S25 },
  { ph: "The early discourses tell of a monk", C: S26 },
  { ph: "He compares it to a cloth", C: S27, tr: "rack" },
  { ph: "This is my experience exactly", C: S28 },
  { ph: "Seeing once is not enough", C: S29 },
  { ph: "The second and third overclaims go together", C: S30, tr: "dip" },
  { ph: "Take the hardest question", C: S31 },
  { ph: "says: all things, fully", lead: 2.6, C: S32 },
  { ph: "Careful masters, different tables", C: S33 },
  { ph: "And so I do not rank the charts", C: S34 },
  { ph: "A chart with more rows", C: S35 },
  { ph: "Some years ago I put my own reading", C: S36 },
  { ph: "The last overclaim is the most human", C: S37, tr: "dip" },
  { ph: "I am not saying a stage can never be said", C: S38 },
  { ph: "was asked the sharpest version", lead: 1.2, C: S39 },
  { ph: "So the stages work because they are empty", C: S40 },
  { ph: "presses the same point", lead: 1.0, C: S41 },
  { ph: "And powers are no proof either", C: S42 },
  { ph: "So when I hold the two charts", C: S43, tr: "dip" },
  { ph: "There is one knot", C: S44 },
  { ph: "There is one solvent", C: S45 },
  { ph: "Then the same seeing has to reach everywhere", C: S46 },
  { ph: "does not mean no difference", lead: 1.2, C: S47 },
  { ph: "A caution, from experience", C: S48 },
  { ph: "So I read the maps", C: S49 },
  { ph: "Then I put them down", C: S50, tr: "rack" },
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
