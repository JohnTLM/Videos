// After Anatta video: Not Built, Not Born: Dependent Arising as Non-Arising (AA88). `style: cinema`.
// (Script: new-documents/after-anatta/aa88-not-built-not-born-script.md; approved by the owner 2026-12-28:
// "Approved the video script".)
// Stance: by the article's own rule, "draw, then undo the drawing". The building picture, the web, the borrowed
// nature, the whole, the onlooker and the backstage are drawn only to be struck. Dependence is shown by change (the
// bell's rings), never as a web or a base layer. Nothing is drawn as a ground.
// Cue phrases avoid respelled names (Nāgārjuna, Candrakīrti, Tsongkhapa, Mipham, Dōgen, anatta, Thich Nhat Hanh),
// numbers and hyphens.
import React from "react";
import { AbsoluteFill } from "remotion";
import {
  ANTIQUE_GOLD as GOLD, CELADON, CinemaBackdrop, CinemaScene, DiagramNode, DustMotes, EditorialHeader, EditorialReveal,
  GOLD_BRIGHT, PARCHMENT, SANS, SERIF, STONE, TERRA, between, ramp, useCue, useT,
} from "../lib";

export const PHRASES = [
  "Hold a sheet of paper",
  "you will see a cloud in it",
  "Without rain",
  "Without the tree",
  "The logger is in it too",
  "This is a lovely thing to see",
  "because it is full of everything else",
  "This video asks one question",
  "I am John Tan",
  "As I see it, the cloud in the paper",
  "ends at a very large thing",
  "ends the search for any thing",
  "The words come from",
  "When this is, that is",
  "When this is not, that is not",
  "They are heard in three ways",
  "The first is production",
  "The second is interconnection",
  "The third is",
  "I mean no disrespect",
  "it has never been born",
  "What I look at here",
  "So picture two drawings",
  "In the first, the conditions are there first",
  "They come together",
  "In the second",
  "only the connections",
  "A drawing has only two kinds of mark",
  "Dots, which stand for things",
  "And lines, which stand for relations",
  "So I will draw",
  "First, what the reading gets right",
  "It ends the lonely thing",
  "The paper is not shut up in itself",
  "And it is a taste I know",
  "there came a taste I call total exertion",
  "Walking",
  "Hearing traffic in the distance",
  "Washing a cup",
  "There was only the washing",
  "The whole universe appeared",
  "So I do not speak against",
  "But the taste is not yet the view",
  "A world of things",
  "There are six places",
  "The things come first",
  "Listen to the image of the net",
  "is still a jewel in its own right",
  "how anything is picked out at all",
  "A thing is not first there",
  "Here is a simple test",
  "still a cup, only alone",
  "nothing that could be called a cup",
  "A borrowed nature",
  "The paper has no self of its own",
  "hands it to the cloud",
  "The paper is now paper by them",
  "has a name for each",
  "is what a thing would be by itself",
  "is a nature it gets from something else",
  "he refutes both in one verse",
  "how could there be",
  "To lend a nature",
  "But the cloud is in the same case",
  "nobody in the chain has anything to lend",
  "moved one step out",
  "A person can be quite free",
  "I am what the universe has made",
  "The grasping has changed its address",
  "A gathering that makes",
  "But flour, water, yeast and heat",
  "only because there is bread",
  "Before the loaf",
  "Being a condition is not something",
  "as long and short are named together",
  "The seed still comes before the sprout",
  "What is mutual is the defining",
  "I once gave this as something",
  "Where is that sound",
  "Not found in any of the conditions",
  "Not found even if all the conditions are added",
  "sound is heard",
  "If the sound were made by the gathering",
  "The web as the new floor",
  "The things cannot be found",
  "what is there is not things but relations",
  "But the line is as unfindable as the dot",
  "It is an instrument that shows emptiness",
  "It is not left standing",
  "The whole universe as the floor",
  "Now the totality is what is there",
  "But the whole is a concept",
  "nothing is left over",
  "So I am careful with my own phrase",
  "Nothing held back, nothing standing apart",
  "It does not say the universe holds",
  "like a floor",
  "The view from outside",
  "To see the whole web",
  "someone must look at it from nowhere",
  "But no one stands where",
  "That looking is itself",
  "Physics, too, has accounts",
  "I take them as support for that step",
  "Science does not prove this view",
  "Now the reading I hold",
  "What dependently originates",
  "If the sprout could be found arising",
  "it would have an arising of its own",
  "And then it would not need to depend",
  "The dependence is the unfindability",
  "Look for the edge",
  "Is it when the head touches the strip",
  "When the tip catches",
  "When the first glow appears",
  "At every frame something is going on",
  "At no frame",
  "There is no backstage",
  "There is simply the flame",
  "This is why I call dependent arising",
  "Sentient beings see production",
  "They see true production",
  "The building picture is exactly that",
  "So now undo the drawing",
  "Search a dot",
  "Search a line",
  "Search the frame around the whole",
  "Search for the one looking",
  "What remains is neither a blank nor a web",
  "It is the bell, ringing",
  "How, then, is dependence shown",
  "A bell is struck",
  "Bronze, the strike, the air, the ear",
  "The ringing is their meeting",
  "A cracked bell",
  "A gust of wind",
  "A different ear",
  "It is a different sound altogether",
  "That is the formula as it stands",
  "It names this and that together",
  "It never said that this builds that",
  "And nothing of ordinary life is taken away",
  "She lit the fire at eight",
  "I keep arising and ceasing",
  "Only the maker",
  "are let go",
  "Fiat money is empty",
  "The masters I follow say the same",
  "keeps what he calls mere conditionality",
  "holds that what reasoning removes",
  "the Tibetan master I am closest to",
  "Firewood becomes ash",
  "Yet we should not take the view",
  "Firewood abides in the place of firewood",
  "Ash abides in the place of ash",
  "nothing was handed over to it",
  "A caution, from experience",
  "Do not throw away the cloud in the paper",
  "The bell rings",
  "And it has to be tasted",
  "Unborn is not derived",
  "Then stop thinking about it",
  "A vast taste can hide a floor",
  "Presence was that floor for me",
  "The one reality behind everything",
  "The web of interdependence can do the same work",
  "It feels boundless and warm",
  "it can be held as what is finally there",
  "To see that many conditions make up a thing",
  "To see dependent arising is to see",
  "the conditions do not stand alone either",
  "Nor the links between them",
  "Nor the whole of them",
  "Nor the one who counts them",
  "When that is seen, nothing is missing",
  "It was never built out of other things",
  "And it was never born",
  "It is vivid",
  "It follows its conditions exactly",
  "And it is not found",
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

/** A terracotta strike across a box centred at (x, y), width w (p 0..1). */
const Strike: React.FC<{ x: number; y: number; w: number; p: number }> = ({ x, y, w, p }) => p <= 0.002 ? null : (
  <line x1={x - w / 2} y1={y + 30} x2={x - w / 2 + w * p} y2={y + 30 - 60 * p} stroke={TERRA} strokeWidth={4} strokeLinecap="round" />
);

/** A dashed box (something supposed, not found). */
const Ghost: React.FC<{ x: number; y: number; w: number; h: number; o?: number; label: string; strike?: number; size?: number }> =
  ({ x, y, w, h, o = 1, label, strike = 0, size = 24 }) => o <= 0.002 ? null : (
    <>
      <Stage o={o}>
        <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={6} fill="rgba(12,13,18,0.55)" stroke={STONE} strokeWidth={2} strokeDasharray="10 9" />
        <Strike x={x} y={y - 30} w={w * 0.9} p={strike} />
      </Stage>
      <T x={x} y={y} w={w - 20} size={size} caps color={STONE} o={o}>{label}</T>
    </>
  );

/** Sound rings going out from a point (appearing, which goes on). */
const Rings: React.FC<{ x?: number; y?: number; o?: number; n?: number; color?: string }> = ({ x = 960, y = 500, o = 1, n = 5, color = GOLD_BRIGHT }) => {
  const { t } = useT();
  return (
    <Stage o={o}>
      {[...Array(n)].map((_, i) => {
        const ph = ((t * 0.45 + i / n) % 1);
        return <circle key={i} cx={x} cy={y} r={30 + ph * 260} fill="none" stroke={color} strokeWidth={2} opacity={(1 - ph) * 0.7} />;
      })}
      <circle cx={x} cy={y} r={10} fill={color} />
    </Stage>
  );
};

/** One idea at a time: each line shows from its cue until the next one. */
const Lines: React.FC<{ items: { at: number; text: string; color?: string; italic?: boolean }[]; end: number; y?: number; size?: number }> =
  ({ items, end, y = 520, size = 62 }) => {
    const { t } = useT();
    return (
      <>
        {items.map((it, i) => {
          const b = i + 1 < items.length ? items[i + 1].at - 0.3 : end;
          const o = between(t, it.at, b, 0.45);
          return <T key={i} y={y + (1 - ramp(t, it.at, 0.7)) * 12} size={size} italic={it.italic} color={it.color ?? PARCHMENT} o={o}>{it.text}</T>;
        })}
      </>
    );
  };

const useS = () => {
  const c = useCue();
  const { t } = useT();
  return { c, t, r: (ph: string, d = 0.6) => ramp(t, c(ph), d), bt: (a: string, b: string, d = 0.5) => between(t, c(a), c(b) - 0.3, d) };
};

const Big: React.FC<{ text: string; at: number; top: number; size?: number; italic?: boolean; color?: string }> = ({ text, at, top, size = 88, italic, color }) => (
  <div style={{ position: "absolute", top, width: "100%", display: "flex", justifyContent: "center" }}>
    <EditorialReveal text={text} at={at} size={size} italic={italic} color={color} />
  </div>
);

// ---------------------------------------------------------------- more small parts
const Dot: React.FC<{ x: number; y: number; r?: number; o?: number; color?: string; dash?: boolean }> = ({ x, y, r = 16, o = 1, color = PARCHMENT, dash }) =>
  o <= 0.002 ? null : <circle cx={x} cy={y} r={r} fill={dash ? "none" : color} stroke={color} strokeWidth={2} strokeDasharray={dash ? "6 7" : undefined} opacity={o} />;

const Cross: React.FC<{ x: number; y: number; s?: number; p: number }> = ({ x, y, s = 34, p }) => p <= 0.002 ? null : (
  <>
    <line x1={x - s} y1={y - s} x2={x - s + 2 * s * Math.min(1, p * 2)} y2={y - s + 2 * s * Math.min(1, p * 2)} stroke={TERRA} strokeWidth={4} strokeLinecap="round" />
    {p > 0.5 && <line x1={x + s} y1={y - s} x2={x + s - 2 * s * (p * 2 - 1)} y2={y - s + 2 * s * (p * 2 - 1)} stroke={TERRA} strokeWidth={4} strokeLinecap="round" />}
  </>
);

/** A sheet of paper, drawn as an outline only. */
const Paper: React.FC<{ x?: number; y?: number; o?: number }> = ({ x = 960, y = 480, o = 1 }) => o <= 0.002 ? null : (
  <Stage o={o}>
    <rect x={x - 110} y={y - 150} width={220} height={300} rx={4} fill="rgba(239,233,220,0.06)" stroke={PARCHMENT} strokeWidth={2} />
    {[0, 1, 2, 3].map((i) => <line key={i} x1={x - 70} y1={y - 80 + i * 50} x2={x + 70} y2={y - 80 + i * 50} stroke={STONE} strokeWidth={1} opacity={0.5} />)}
  </Stage>
);

const WEB = [[620, 330], [960, 270], [1300, 340], [520, 560], [860, 520], [1160, 560], [1400, 600], [700, 740], [1040, 760]] as const;
const LINKS = [[0, 1], [1, 2], [0, 3], [0, 4], [1, 4], [1, 5], [2, 5], [2, 6], [3, 4], [4, 5], [5, 6], [3, 7], [4, 7], [4, 8], [5, 8], [7, 8]] as const;
/** The net: dots and lines. `dots` and `lines` fade them; `xl` strikes the lines, `xd` the dots. */
const Web: React.FC<{ o?: number; dots?: number; lines?: number; xl?: number; xd?: number; jewel?: boolean }> = ({ o = 1, dots = 1, lines = 1, xl = 0, xd = 0, jewel }) => o <= 0.002 ? null : (
  <Stage o={o}>
    {LINKS.map(([a, b], i) => <Ln key={i} x1={WEB[a][0]} y1={WEB[a][1]} x2={WEB[b][0]} y2={WEB[b][1]} p={lines} color={STONE} w={1.6} dash={xl > 0.5 ? "5 8" : undefined} o={1 - 0.6 * xl} />)}
    {WEB.map(([x, y], i) => <Dot key={i} x={x} y={y} r={jewel ? 20 : 13} o={dots * (1 - 0.6 * xd)} color={jewel ? GOLD_BRIGHT : PARCHMENT} dash={xd > 0.5} />)}
    <Cross x={910} y={395} s={22} p={xl} />
    <Cross x={860} y={520} s={30} p={xd} />
  </Stage>
);

const Num: React.FC<{ n: string; title: string; a: number }> = ({ n, title, a }) => <EditorialHeader eyebrow={`where it slides · ${n} of six`} title={title} at={a + 0.2} />;

// ---------------------------------------------------------------- scenes
const S01: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  const around = [
    { ph: "you will see a cloud in it", x: 520, y: 330, l: "cloud" }, { ph: "Without rain", x: 1400, y: 330, l: "rain" },
    { ph: "Without the tree", x: 480, y: 640, l: "tree" }, { ph: "The logger is in it too", x: 1440, y: 640, l: "logger · breakfast · sun" },
  ];
  return (
    <>
      <Paper o={ramp(t, a + 0.3, 1)} />
      <Stage>{around.map((k, i) => <Ln key={i} x1={k.x < 960 ? k.x + 110 : k.x - 150} y1={k.y} x2={k.x < 960 ? 840 : 1080} y2={480 + (k.y - 480) * 0.3} p={r(k.ph, 0.9)} dash="6 8" />)}</Stage>
      {around.map((k, i) => <T key={i} x={k.x} y={k.y} w={420} size={26} caps color={STONE} o={r(k.ph)}>{k.l}</T>)}
    </>
  );
};

const S02: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={430} size={30} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>true, as far as it goes</T>
      <T y={540} size={56} italic o={r("because it is full of everything else")}>empty of a separate self = full of everything else</T>
    </>
  );
};

const S03: React.FC<{ a: number }> = ({ a }) => <Big text="Is that what dependent arising means?" at={a + 0.4} top={470} size={80} italic />;

const S04: React.FC<{ a: number }> = ({ a }) => {
  const { t } = useS();
  return (
    <>
      <Big text="After Anatta" at={a + 0.2} top={440} size={96} />
      <Stage><Ln x1={900} y1={585} x2={1020} y2={585} p={ramp(t, a + 0.9, 0.9)} color={GOLD} w={1.5} /></Stage>
      <T y={630} size={22} caps color={STONE} o={ramp(t, a + 1.2, 0.8)}>notes by John Tan · Thusness</T>
    </>
  );
};

const S05: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={300} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>a good beginning · not yet the point</T>
      <T x={560} y={470} w={700} size={46} italic o={r("ends at a very large thing")}>“everything makes me”</T>
      <T x={560} y={580} w={700} size={26} caps color={STONE} o={r("ends at a very large thing")}>ends at a very large thing</T>
      <T x={1360} y={470} w={700} size={46} italic color={GOLD_BRIGHT} o={r("ends the search for any thing")}>not found to arise</T>
      <T x={1360} y={580} w={700} size={26} caps color={STONE} o={r("ends the search for any thing")}>ends the search for any thing</T>
    </>
  );
};

const S06: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={300} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>the Buddha's formula</T>
      <T y={450} size={72} italic o={r("When this is, that is")}>When this is, that is.</T>
      <T y={580} size={72} italic o={r("When this is not, that is not")}>When this is not, that is not.</T>
    </>
  );
};

const S07: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  return (
    <>
      <EditorialHeader eyebrow="dependent arising" title="Heard in three ways" at={a + 0.2} />
      <DiagramNode x={420} y={520} w={440} title="Production" sub="factors bring about the next" opacity={r("The first is production")} />
      <DiagramNode x={960} y={520} w={440} title="Interconnection" sub="to be is to be with all else" opacity={r("The second is interconnection")} accent={CELADON} />
      <DiagramNode x={1500} y={520} w={440} title="No arising found" sub="without ceasing, without arising" opacity={r("The third is")} accent={GOLD_BRIGHT} />
    </>
  );
};

const S08: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={300} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>no disrespect to any teacher</T>
      <T y={460} size={52} italic o={r("it has never been born")}>“never been born … will never die”</T>
      <T y={640} size={30} caps color={STONE} o={r("What I look at here")}>in question: only the summary that stops at “everything else makes this”</T>
    </>
  );
};

const S09: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  const L = r("In the first, the conditions are there first"), B = r("They come together", 1), R = r("In the second", 0.8), W = r("only the connections", 1);
  const cs = [[300, 340], [300, 520], [300, 700]];
  return (
    <>
      <T x={520} y={230} w={700} size={24} caps color={GOLD} o={L}>the building picture</T>
      <Stage o={L}>
        {cs.map(([x, y], i) => <Dot key={i} x={x} y={y} r={18} />)}
        {cs.map(([x, y], i) => <Ln key={"l" + i} x1={x + 30} y1={y} x2={600} y2={520 + (y - 520) * 0.25} p={B} color={GOLD} />)}
        <rect x={610} y={450} width={220} height={140} rx={6} fill="none" stroke={GOLD} strokeWidth={2} opacity={B} />
      </Stage>
      <T x={720} y={520} w={220} size={30} italic o={B}>the thing</T>
      <T x={300} y={800} w={400} size={22} caps color={STONE} o={L}>conditions, there first</T>
      <T x={1400} y={230} w={700} size={24} caps color={CELADON} o={R}>the web picture</T>
      <Stage o={R}>
        {[[1160, 380], [1420, 330], [1640, 440], [1240, 620], [1500, 560], [1620, 720], [1340, 760]].map(([x, y], i, arr) => (
          <React.Fragment key={i}>
            <Dot x={x} y={y} r={9} o={1 - 0.6 * W} color={STONE} />
            {arr.slice(i + 1).filter((_, j) => (i + j) % 2 === 0).map(([x2, y2], k) => <Ln key={k} x1={x} y1={y} x2={x2} y2={y2} p={W} color={CELADON} w={1.6} />)}
          </React.Fragment>
        ))}
      </Stage>
      <T x={1400} y={860} w={500} size={22} caps color={STONE} o={W}>no things · only links</T>
    </>
  );
};

const S10: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  const undo = r("So I will draw", 1);
  return (
    <>
      <T y={240} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>a drawing has two kinds of mark</T>
      <Stage o={1 - 0.5 * undo}>
        <Dot x={640} y={470} r={22} o={r("Dots, which stand for things")} />
        <Ln x1={1100} y1={470} x2={1460} y2={470} p={r("And lines, which stand for relations", 0.9)} color={PARCHMENT} />
      </Stage>
      <T x={640} y={570} w={400} size={30} italic o={r("Dots, which stand for things") * (1 - 0.5 * undo)}>a thing</T>
      <T x={1280} y={570} w={400} size={30} italic o={r("And lines, which stand for relations") * (1 - 0.5 * undo)}>a relation</T>
      <T y={760} size={50} italic color={GOLD_BRIGHT} o={undo}>draw, then undo the drawing</T>
    </>
  );
};

const S11: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  return (
    <>
      <EditorialHeader eyebrow="first" title="What the reading gets right" at={a + 0.2} />
      <Paper y={560} o={r("It ends the lonely thing") * 0.8} />
      <T y={830} size={34} italic o={r("The paper is not shut up in itself")}>not shut up in itself · neither am I</T>
    </>
  );
};

const S12: React.FC<{ a: number }> = ({ a }) => {
  const { c, r, t } = useS();
  return (
    <>
      <T y={260} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>a taste I know</T>
      <Big text="Total exertion" at={c("there came a taste I call total exertion")} top={330} size={84} />
      <Lines y={580} size={56} end={c("The whole universe appeared") - 0.3} items={[
        { at: c("Walking"), text: "walking" }, { at: c("Hearing traffic in the distance"), text: "traffic in the distance" },
        { at: c("Washing a cup"), text: "washing a cup" }, { at: c("There was only the washing"), text: "only the washing", italic: true, color: GOLD_BRIGHT },
      ]} />
      <T y={590} size={42} italic o={r("The whole universe appeared")}>the whole universe, occupied with this one event</T>
    </>
  );
};

const S13: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={380} size={64} italic o={r("But the taste is not yet the view")}>The taste is not yet the view.</T>
      <T y={520} size={30} caps color={STONE} o={r("A world of things")}>the old frame: a world of things, now very well connected</T>
      <T y={700} size={44} italic color={GOLD_BRIGHT} o={r("There are six places")}>six places where it slides</T>
      <T y={250} size={24} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>not spoken from outside it</T>
    </>
  );
};

const S14: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  const pick = r("how anything is picked out at all", 1);
  return (
    <>
      <Num n="1" title="The things come first" a={a} />
      <Web o={r("Listen to the image of the net") * (1 - 0.75 * pick)} jewel />
      <T y={860} size={24} caps color={STONE} o={r("is still a jewel in its own right") * (1 - pick)}>each jewel, still a jewel in its own right</T>
      <T y={520} size={54} italic color={GOLD_BRIGHT} o={pick}>picked out only in dependence</T>
      <T y={640} size={28} caps color={STONE} o={r("A thing is not first there")}>not first there, and then dependent</T>
    </>
  );
};

const S15: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  const alone = r("still a cup, only alone"), none = r("nothing that could be called a cup", 1);
  return (
    <>
      <T y={250} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>a simple test · the cup, connected to nothing</T>
      <DiagramNode x={600} y={500} w={460} title="still a cup" sub="only alone" opacity={alone} strikeP={none} dimmed={none > 0.5} />
      <T x={600} y={670} w={460} size={22} caps color={STONE} o={alone}>the connected-things view</T>
      <T x={1340} y={490} w={640} size={46} italic color={GOLD_BRIGHT} o={none}>nothing that could be called a cup, or anything else</T>
    </>
  );
};

const S16: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  const hand = r("hands it to the cloud", 1.2), by = r("The paper is now paper by them");
  return (
    <>
      <Num n="2" title="A borrowed nature" a={a} />
      <DiagramNode x={1300} y={520} w={340} title="paper" sub={by > 0.5 ? "paper by them" : "no self of its own"} opacity={r("The paper has no self of its own")} />
      {["cloud", "tree", "sun"].map((l, i) => <DiagramNode key={l} x={520} y={380 + i * 150} w={260} title={l} opacity={hand} accent={CELADON} />)}
      <Stage>{[0, 1, 2].map((i) => <Ln key={i} x1={670} y1={380 + i * 150} x2={1110} y2={520 + (i - 1) * 30} p={hand} color={GOLD} />)}</Stage>
      <T x={890} y={300} w={500} size={22} caps color={GOLD} o={hand}>the nature, handed over</T>
    </>
  );
};

const S17: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  const x = r("he refutes both in one verse", 1.1);
  return (
    <>
      <T y={250} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>a name for each</T>
      <DiagramNode x={600} y={480} w={520} title="own nature" sub="what a thing would be by itself" opacity={r("is what a thing would be by itself")} strikeP={x} />
      <DiagramNode x={1320} y={480} w={520} title="other nature" sub="a nature it gets from something else" opacity={r("is a nature it gets from something else")} strikeP={x} accent={CELADON} />
      <T y={720} size={46} italic o={r("how could there be")}>no own nature: how could there be other nature?</T>
    </>
  );
};

const S18: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  const names = ["paper", "cloud", "sea", "sun", "…"];
  const none = r("nobody in the chain has anything to lend", 1);
  return (
    <>
      <T y={250} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>to lend a nature, the lender must have one</T>
      {names.map((n, i) => <Ghost key={n} x={360 + i * 300} y={470} w={220} h={120} label={n} o={ramp(t, a + 0.5 + i * 0.5, 0.6)} strike={i > 0 ? none : 0} />)}
      <Stage>{[0, 1, 2, 3].map((i) => <Ln key={i} x1={360 + (i + 1) * 300 - 120} y1={470} x2={360 + i * 300 + 120} y2={470} p={r("But the cloud is in the same case", 0.9)} dash="6 8" />)}</Stage>
      <T y={640} size={26} caps color={STONE} o={none}>nobody in the chain has anything to lend</T>
      <T y={790} size={56} italic color={GOLD_BRIGHT} o={r("moved one step out")}>the same own nature, moved one step out</T>
    </>
  );
};

const S19: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T x={600} y={420} w={700} size={48} italic o={ramp(t, a + 0.4, 0.8)}>“I am a separate self”</T>
      <T x={600} y={520} w={700} size={22} caps color={STONE} o={ramp(t, a + 0.8, 0.8)}>own nature</T>
      <T x={1340} y={420} w={760} size={48} italic o={r("I am what the universe has made")}>“I am what the universe has made”</T>
      <T x={1340} y={520} w={700} size={22} caps color={STONE} o={r("I am what the universe has made")}>other nature</T>
      <T y={740} size={50} italic color={GOLD_BRIGHT} o={r("The grasping has changed its address")}>a new address, the same habit</T>
    </>
  );
};

const S20: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  const before = r("Before the loaf", 1);
  const ing = ["flour", "water", "yeast", "heat"];
  return (
    <>
      <Num n="3" title="A gathering that makes" a={a} />
      {ing.map((l, i) => <T key={l} x={420} y={400 + i * 100} w={300} size={34} italic o={r("But flour, water, yeast and heat")}>{l}</T>)}
      <Stage>{ing.map((_, i) => <Ln key={i} x1={540} y1={400 + i * 100} x2={1080} y2={550} p={r("only because there is bread", 0.9) * (1 - 0.7 * before)} color={GOLD} dash={before > 0.5 ? "6 8" : undefined} />)}</Stage>
      <DiagramNode x={1300} y={550} w={320} title="bread" opacity={r("only because there is bread") * (1 - 0.85 * before)} />
      <T x={1300} y={550} w={600} size={44} italic color={GOLD_BRIGHT} o={before}>a gathering … of what?</T>
    </>
  );
};

const S21: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={260} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>“condition” is named from the effect's side</T>
      <Stage o={r("as long and short are named together")}>
        <Ln x1={560} y1={460} x2={1360} y2={460} color={PARCHMENT} w={3} /><Ln x1={560} y1={540} x2={900} y2={540} color={PARCHMENT} w={3} />
      </Stage>
      <T x={1480} y={460} w={200} size={30} italic o={r("as long and short are named together")}>long</T>
      <T x={1020} y={540} w={200} size={30} italic o={r("as long and short are named together")}>short</T>
      <T y={700} size={30} caps color={STONE} o={r("The seed still comes before the sprout")}>the seed still comes before the sprout</T>
      <T y={800} size={50} italic color={GOLD_BRIGHT} o={r("What is mutual is the defining")}>mutual in the defining, not in the timing</T>
    </>
  );
};

const S22: React.FC<{ a: number }> = ({ a }) => {
  const { c, r, t } = useS();
  return (
    <>
      <Rings y={430} n={5} o={ramp(t, a + 0.4, 1)} />
      <Lines y={800} size={52} end={c("If the sound were made by the gathering") - 0.3} items={[
        { at: c("Where is that sound"), text: "Where is that sound?", italic: true },
        { at: c("Not found in any of the conditions"), text: "not found in any of the conditions" },
        { at: c("Not found even if all the conditions are added"), text: "not found even if all are added" },
        { at: c("sound is heard"), text: "yet sound is heard", color: GOLD_BRIGHT, italic: true },
      ]} />
      <T y={800} size={40} italic o={r("If the sound were made by the gathering")}>not found in the sum · and yet heard</T>
    </>
  );
};

const S23: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  const x = r("But the line is as unfindable as the dot", 1.2), ins = r("It is an instrument that shows emptiness");
  return (
    <>
      <Num n="4" title="The web as the new floor" a={a} />
      <Web o={r("The things cannot be found") * (1 - 0.7 * ins)} xd={r("The things cannot be found", 1.2)} xl={x} />
      <T y={860} size={26} caps color={STONE} o={r("what is there is not things but relations") * (1 - x)}>“not things, but relations”</T>
      <T y={860} size={26} caps color={STONE} o={x * (1 - ins)}>the line, as unfindable as the dot</T>
      <T y={520} size={54} italic color={GOLD_BRIGHT} o={ins}>an instrument that shows emptiness</T>
      <T y={640} size={28} caps color={STONE} o={r("It is not left standing")}>not a new account of what the world is made of</T>
    </>
  );
};

const S24: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  const x = r("But the whole is a concept", 1.2);
  return (
    <>
      <Num n="5" title="The whole universe as the floor" a={a} />
      <Stage o={r("Now the totality is what is there")}>
        <ellipse cx={960} cy={540} rx={520} ry={250} fill="none" stroke={STONE} strokeWidth={2} strokeDasharray="12 10" />
        <line x1={540} y1={640} x2={540 + 840 * x} y2={640 - 200 * x} stroke={TERRA} strokeWidth={4} strokeLinecap="round" />
      </Stage>
      <T y={540} size={34} caps color={STONE} o={r("Now the totality is what is there")}>the whole</T>
      <T y={870} size={34} italic o={r("nothing is left over")}>nothing left over, called “all of it”, that passed the search</T>
    </>
  );
};

const S25: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={280} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>my own phrase</T>
      <T y={400} size={48} italic o={ramp(t, a + 0.8, 0.8)}>“the whole universe exerted in this one event”</T>
      <T y={520} size={30} caps color={GOLD_BRIGHT} o={r("Nothing held back, nothing standing apart")}>a taste · nothing held back · nothing standing apart</T>
      <Ghost x={960} y={720} w={900} h={90} label="the universe as a floor" o={r("It does not say the universe holds")} strike={r("like a floor", 1)} />
    </>
  );
};

const S26: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  const x = r("But no one stands where", 1.1);
  return (
    <>
      <Num n="6" title="The view from outside" a={a} />
      <Stage o={r("To see the whole web")}>
        <g transform="translate(330 140) scale(0.6)">{LINKS.map(([p, q], i) => <Ln key={i} x1={WEB[p][0]} y1={WEB[p][1]} x2={WEB[q][0]} y2={WEB[q][1]} w={2} />)}</g>
        <circle cx={1500} cy={470} r={60} fill="none" stroke={STONE} strokeWidth={2} strokeDasharray="8 8" />
        <Ln x1={1430} y1={470} x2={1240} y2={470} p={r("someone must look at it from nowhere", 0.9)} dash="6 8" />
        <Cross x={1500} y={470} s={44} p={x} />
      </Stage>
      <T x={1500} y={580} w={400} size={22} caps color={STONE} o={r("someone must look at it from nowhere")}>the onlooker, put back</T>
      <T y={840} size={38} italic color={GOLD_BRIGHT} o={r("That looking is itself")}>the looking is one more dependent appearing</T>
    </>
  );
};

const S27: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={300} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>physics</T>
      <T y={440} size={60} italic o={ramp(t, a + 0.9, 0.8)}>“relations, not things”</T>
      <T y={580} size={30} caps color={STONE} o={r("I take them as support for that step")}>support for the first step · a contrast where relations become the floor</T>
      <T y={740} size={46} italic color={GOLD_BRIGHT} o={r("Science does not prove this view")}>science does not prove this view</T>
    </>
  );
};

const S28: React.FC<{ a: number }> = ({ a }) => {
  const { c } = useS();
  return (
    <>
      <EditorialHeader eyebrow="the reading I hold" title="What dependent arising means, followed through" at={a + 0.2} />
      <Big text="What dependently originates" at={c("What dependently originates")} top={450} size={80} italic />
      <Big text="is not arisen." at={c("What dependently originates") + 1.4} top={570} size={80} italic color={GOLD_BRIGHT} />
    </>
  );
};

const S29: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={260} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>why?</T>
      <DiagramNode x={600} y={470} w={300} title="seed" opacity={ramp(t, a + 0.6, 0.7)} accent={CELADON} />
      <DiagramNode x={1320} y={470} w={300} title="sprout" sub={r("it would have an arising of its own") > 0.5 ? "an arising of its own?" : undefined} opacity={ramp(t, a + 0.6, 0.7)} />
      <T y={640} size={30} caps color={STONE} o={r("And then it would not need to depend")}>then it would not need to depend</T>
      <T y={790} size={54} italic color={GOLD_BRIGHT} o={r("The dependence is the unfindability")}>the dependence is the unfindability</T>
    </>
  );
};

const S30: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  const fr = [
    { ph: "Is it when the head touches the strip", l: "touches the strip", g: 0 }, { ph: "When the tip catches", l: "the tip catches", g: 0.35 },
    { ph: "When the first glow appears", l: "the first glow", g: 0.7 }, { ph: "At every frame something is going on", l: "…", g: 1 },
  ];
  return (
    <>
      <T y={240} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>look for the edge · strike a match</T>
      <Stage>
        {fr.map((k, i) => {
          const o = r(k.ph), x = 420 + i * 360;
          return (
            <g key={i} opacity={o}>
              <rect x={x - 140} y={380} width={280} height={210} rx={4} fill="rgba(12,13,18,0.5)" stroke={STONE} strokeWidth={1.5} />
              <line x1={x - 60} y1={560} x2={x + 20} y2={470} stroke={PARCHMENT} strokeWidth={5} strokeLinecap="round" />
              <circle cx={x + 24} cy={464} r={9 + k.g * 22} fill={GOLD_BRIGHT} opacity={0.25 + 0.6 * k.g} />
              <circle cx={x + 24} cy={464} r={8} fill={k.g > 0.2 ? GOLD_BRIGHT : TERRA} />
            </g>
          );
        })}
      </Stage>
      {fr.map((k, i) => <T key={i} x={420 + i * 360} y={630} w={320} size={20} caps color={STONE} o={r(k.ph)}>{k.l}</T>)}
      <T y={800} size={44} italic color={GOLD_BRIGHT} o={r("At no frame")}>at no frame, a flame crossing over from nowhere</T>
    </>
  );
};

const S31: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  const here = r("There is simply the flame", 1);
  return (
    <>
      <Ghost x={600} y={480} w={520} h={220} label="backstage · where conditions assemble the flame" o={ramp(t, a + 0.3, 0.7) * (1 - 0.6 * here)} strike={ramp(t, a + 1.4, 1)} />
      <Stage o={here}>
        <circle cx={1340} cy={470} r={70 + 6 * Math.sin(t * 5)} fill={GOLD_BRIGHT} opacity={0.18} />
        <path d={`M1340 ${380 - 6 * Math.sin(t * 6)} C1390 440 1380 520 1340 540 C1300 520 1290 440 1340 ${380 - 6 * Math.sin(t * 6)} Z`} fill={GOLD_BRIGHT} />
      </Stage>
      <T x={1340} y={650} w={600} size={34} italic o={here}>simply the flame, present, as they are present</T>
    </>
  );
};

const S32: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  return (
    <>
      <EditorialHeader eyebrow="dependent arising" title="An enlightened view" at={a + 0.2} />
      <T y={440} size={44} italic o={r("Sentient beings see production")}>sentient beings see production from causes and conditions</T>
      <DiagramNode x={960} y={620} w={520} title="true production" sub="the building picture, however many the causes" opacity={r("They see true production")} strikeP={r("The building picture is exactly that", 1.2)} />
    </>
  );
};

const S33: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  const marks = [
    { ph: "Search a dot", l: "the dot", x: 380 }, { ph: "Search a line", l: "the line", x: 770 },
    { ph: "Search the frame around the whole", l: "the frame", x: 1160 }, { ph: "Search for the one looking", l: "the onlooker", x: 1550 },
  ];
  return (
    <>
      <T y={240} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>undo the drawing</T>
      <Stage o={ramp(t, a + 0.5, 0.8)}>
        <Dot x={380} y={480} r={26} />
        <Ln x1={670} y1={480} x2={870} y2={480} color={PARCHMENT} w={3} />
        <rect x={1070} y={400} width={180} height={160} rx={4} fill="none" stroke={PARCHMENT} strokeWidth={2} />
        <circle cx={1550} cy={480} r={56} fill="none" stroke={PARCHMENT} strokeWidth={2} strokeDasharray="8 8" />
        {marks.map((m, i) => <Cross key={i} x={m.x} y={480} s={i === 0 ? 40 : 60} p={r(m.ph, 1.2)} />)}
      </Stage>
      {marks.map((m, i) => <T key={i} x={m.x} y={640} w={340} size={24} caps color={STONE} o={ramp(t, a + 0.7, 0.8)}>{m.l}</T>)}
      {marks.map((m, i) => <T key={"n" + i} x={m.x} y={710} w={340} size={30} italic color={TERRA} o={r(m.ph, 1.6) > 0.9 ? 1 : 0}>not found</T>)}
    </>
  );
};

const S34: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={230} size={26} caps color={STONE} o={ramp(t, a + 0.3, 0.8)}>neither a blank nor a web</T>
      <Rings y={500} n={6} o={r("It is the bell, ringing", 1.2)} />
      <T y={850} size={56} italic color={GOLD_BRIGHT} o={r("It is the bell, ringing")}>the bell, ringing</T>
    </>
  );
};

const S35: React.FC<{ a: number }> = ({ a }) => {
  const { c, r, t } = useS();
  const ch1 = c("A cracked bell"), ch2 = c("A gust of wind"), ch3 = c("A different ear");
  const col = t > ch3 ? CELADON : t > ch2 ? PARCHMENT : t > ch1 ? TERRA : GOLD_BRIGHT;
  const n = t > ch3 ? 3 : t > ch2 ? 7 : t > ch1 ? 4 : 5;
  const labs = ["bronze", "the strike", "the air", "the ear"];
  return (
    <>
      <T y={220} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>dependence, shown by change · no map</T>
      <Rings y={500} n={n} color={col} o={r("A bell is struck", 0.8)} />
      {labs.map((l, i) => <T key={l} x={i < 2 ? 420 : 1500} y={i % 2 ? 620 : 380} w={360} size={24} caps color={STONE} o={r("Bronze, the strike, the air, the ear")}>{l}</T>)}
      <Lines y={860} size={46} end={1e6} items={[
        { at: c("The ringing is their meeting"), text: "the ringing is their meeting, vivid and complete", italic: true },
        { at: ch1, text: "a cracked bell" }, { at: ch2, text: "a gust of wind" }, { at: ch3, text: "a different ear" },
        { at: c("It is a different sound altogether"), text: "a different sound altogether", italic: true, color: GOLD_BRIGHT },
      ]} />
    </>
  );
};

const S36: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={300} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>the formula as it stands</T>
      <T x={640} y={480} w={600} size={84} italic o={ramp(t, a + 1, 0.8)}>With this …</T>
      <T x={1300} y={480} w={600} size={84} italic color={GOLD_BRIGHT} o={ramp(t, a + 1.8, 0.8)}>… this.</T>
      <T y={660} size={30} caps color={STONE} o={r("It names this and that together")}>named together · no arrow</T>
      <T y={780} size={44} italic o={r("It never said that this builds that")}>it never said that this builds that</T>
    </>
  );
};

const S37: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  const go = r("are let go", 1.1);
  return (
    <>
      <EditorialHeader eyebrow="what is kept" title="Nothing of ordinary life is taken away" at={a + 0.2} />
      <T y={400} size={46} italic o={r("She lit the fire at eight")}>“She lit the fire at eight.” · true</T>
      <T y={500} size={28} caps color={GOLD_BRIGHT} o={r("I keep arising and ceasing")}>arising and ceasing · ways of speaking that work</T>
      <DiagramNode x={640} y={680} w={420} title="the maker" opacity={r("Only the maker")} strikeP={go} />
      <DiagramNode x={1280} y={680} w={420} title="the thing born" opacity={r("Only the maker")} strikeP={go} />
      <T y={860} size={38} italic o={r("Fiat money is empty")}>like fiat money: empty, and it moves the world</T>
    </>
  );
};

const S38: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  return (
    <>
      <EditorialHeader eyebrow="the masters I follow" title="The same, each in their own way" at={a + 0.2} />
      <DiagramNode x={420} y={520} w={470} title="Candrakīrti" sub="mere conditionality · nothing at the ends" opacity={r("keeps what he calls mere conditionality")} />
      <DiagramNode x={960} y={520} w={470} title="Tsongkhapa" sub="negated: arising by own nature · kept: sprouts from seeds" opacity={r("holds that what reasoning removes")} accent={CELADON} />
      <DiagramNode x={1500} y={520} w={470} title="Mipham" sub="the gathering works · searched, no maker, nothing made" opacity={r("the Tibetan master I am closest to")} accent={GOLD_BRIGHT} />
    </>
  );
};

const S39: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  const no = r("Yet we should not take the view", 1.1);
  return (
    <>
      <T y={240} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>Dōgen · firewood and ash</T>
      <DiagramNode x={560} y={480} w={400} title="firewood" sub={r("Firewood abides in the place of firewood") > 0.5 ? "abides in its place" : undefined} opacity={ramp(t, a + 0.5, 0.7)} />
      <DiagramNode x={1360} y={480} w={400} title="ash" sub={r("Ash abides in the place of ash") > 0.5 ? "abides in its place" : undefined} opacity={ramp(t, a + 0.9, 0.7)} accent={STONE} />
      <Stage o={1 - 0.6 * r("Firewood abides in the place of firewood")}>
        <Ln x1={780} y1={480} x2={1140} y2={480} p={ramp(t, a + 1.3, 0.9)} dash="6 8" />
        <Cross x={960} y={480} s={28} p={no} />
      </Stage>
      <T y={390} size={20} caps color={STONE} o={ramp(t, a + 1.3, 0.8) * (1 - r("Firewood abides in the place of firewood"))}>its past → its future</T>
      <T y={760} size={44} italic color={GOLD_BRIGHT} o={r("nothing was handed over to it")}>everything is in the ash · nothing was handed over</T>
    </>
  );
};

const S40: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  return (
    <>
      <EditorialHeader eyebrow="a caution, from experience" title="Four ways this can go wrong" at={a + 0.2} />
      <T y={410} size={36} o={r("Do not throw away the cloud in the paper")}>keep the cloud in the paper · not false, not the end</T>
      <T y={500} size={36} o={r("The bell rings")}>not “nothing happens” · the bell rings, the hurt hurts</T>
      <T y={590} size={36} o={r("And it has to be tasted")}>tasted, not only concluded</T>
      <T y={720} size={50} italic color={GOLD_BRIGHT} o={r("Unborn is not derived")}>“Unborn is not derived.”</T>
      <T y={830} size={24} caps color={STONE} o={r("Then stop thinking about it")}>reason it through · then taste it in seeing, hearing, touching</T>
    </>
  );
};

const S41: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={250} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>a vast taste can hide a floor</T>
      <Ghost x={600} y={500} w={560} h={170} label="Presence · the one reality behind everything" o={r("Presence was that floor for me")} strike={r("The one reality behind everything", 1.2)} />
      <Ghost x={1340} y={500} w={560} h={170} label="the web of interdependence" o={r("The web of interdependence can do the same work")} strike={r("it can be held as what is finally there", 1.2)} />
      <T y={740} size={30} caps color={STONE} o={r("It feels boundless and warm")}>boundless and warm · and held as what is finally there</T>
    </>
  );
};

const S42: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  const rows = [
    { ph: "the conditions do not stand alone either", l: "the conditions" }, { ph: "Nor the links between them", l: "the links between them" },
    { ph: "Nor the whole of them", l: "the whole of them" }, { ph: "Nor the one who counts them", l: "the one who counts them" },
  ];
  return (
    <>
      <T y={260} size={40} italic o={ramp(t, a + 0.4, 0.8)}>the thing does not stand alone</T>
      <T y={350} size={24} caps color={GOLD} o={r("To see dependent arising is to see")}>and neither do</T>
      {rows.map((k, i) => <Ghost key={i} x={390 + i * 380} y={540} w={340} h={130} label={k.l} o={r(k.ph)} strike={r(k.ph, 2.2)} size={20} />)}
    </>
  );
};

const S43: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <Paper x={600} y={520} o={ramp(t, a + 0.4, 1)} />
      <T x={1280} y={330} w={800} size={26} caps color={GOLD} o={ramp(t, a + 0.5, 0.8)}>nothing is missing</T>
      <T x={1280} y={470} w={800} size={60} italic o={r("It was never built out of other things")}>never built</T>
      <T x={1280} y={590} w={800} size={60} italic o={r("And it was never born")}>never born</T>
    </>
  );
};

const S44: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={400} size={66} italic o={ramp(t, a + 0.3, 0.9)}>Vivid.</T>
      <T y={520} size={66} italic o={r("It follows its conditions exactly")}>Following its conditions exactly.</T>
      <T y={640} size={66} italic color={GOLD_BRIGHT} o={r("And it is not found")}>And not found.</T>
    </>
  );
};

type SceneDef = { ph: string; lead?: number; C: React.FC<{ a: number }>; tr?: "dissolve" | "rack" | "dip" };
const SCENES: SceneDef[] = [
  { ph: "Hold a sheet of paper", lead: 0.4, C: S01 },
  { ph: "This is a lovely thing to see", C: S02 },
  { ph: "This video asks one question", C: S03, tr: "rack" },
  { ph: "I am John Tan", C: S04, tr: "dip" },
  { ph: "As I see it, the cloud in the paper", C: S05 },
  { ph: "The words come from", C: S06, tr: "dip" },
  { ph: "They are heard in three ways", C: S07 },
  { ph: "I mean no disrespect", C: S08 },
  { ph: "So picture two drawings", C: S09, tr: "rack" },
  { ph: "A drawing has only two kinds of mark", C: S10 },
  { ph: "First, what the reading gets right", C: S11, tr: "dip" },
  { ph: "And it is a taste I know", C: S12 },
  { ph: "So I do not speak against", C: S13 },
  { ph: "The things come first", C: S14, tr: "dip" },
  { ph: "Here is a simple test", C: S15 },
  { ph: "A borrowed nature", C: S16, tr: "rack" },
  { ph: "has a name for each", C: S17 },
  { ph: "To lend a nature", C: S18 },
  { ph: "A person can be quite free", C: S19 },
  { ph: "A gathering that makes", C: S20, tr: "rack" },
  { ph: "Being a condition is not something", C: S21 },
  { ph: "I once gave this as something", C: S22 },
  { ph: "The web as the new floor", C: S23, tr: "rack" },
  { ph: "The whole universe as the floor", C: S24, tr: "rack" },
  { ph: "So I am careful with my own phrase", C: S25 },
  { ph: "The view from outside", C: S26, tr: "rack" },
  { ph: "Physics, too, has accounts", C: S27, tr: "dip" },
  { ph: "Now the reading I hold", C: S28, tr: "dip" },
  { ph: "If the sprout could be found arising", C: S29 },
  { ph: "Look for the edge", C: S30 },
  { ph: "There is no backstage", C: S31 },
  { ph: "This is why I call dependent arising", C: S32 },
  { ph: "So now undo the drawing", C: S33, tr: "rack" },
  { ph: "What remains is neither a blank nor a web", C: S34 },
  { ph: "How, then, is dependence shown", C: S35 },
  { ph: "That is the formula as it stands", C: S36 },
  { ph: "And nothing of ordinary life is taken away", C: S37, tr: "dip" },
  { ph: "The masters I follow say the same", C: S38 },
  { ph: "Firewood becomes ash", C: S39 },
  { ph: "A caution, from experience", C: S40, tr: "dip" },
  { ph: "A vast taste can hide a floor", C: S41 },
  { ph: "To see that many conditions make up a thing", C: S42, tr: "dip" },
  { ph: "When that is seen, nothing is missing", C: S43 },
  { ph: "It is vivid", C: S44, tr: "rack" },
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
