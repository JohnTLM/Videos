// After Anatta video: Dōgen's Total Exertion: The Taste of One Step (AA86). `style: cinema`.
// (Script: new-documents/after-anatta/aa86-dogen-total-exertion-taste-script.md; approved by the owner 2026-12-26:
// "Approved, build the video".)
// Stance: nothing is drawn as a ground. A cosmos packed inside, a pipe of lineage, a self behind the act, a spirit
// writing through, one great Mind and a sealed present are each drawn dashed only to be struck. Conditions are loose
// dots that meet as the event, never a base layer. Time arrows run both ways and nobody travels along them.
// Cue phrases avoid respelled names (Dōgen, anatta, Rujing, Nāgārjuna, Kōshō, Mahākāśyapa), numbers and hyphens.
import React from "react";
import { AbsoluteFill } from "remotion";
import {
  ANTIQUE_GOLD as GOLD, CELADON, CinemaBackdrop, CinemaScene, DiagramNode, DustMotes, EditorialHeader, EditorialReveal,
  GOLD_BRIGHT, InkArrow, PARCHMENT, SANS, SERIF, STONE, SingleStrokeRing, TERRA, between, ramp, useCue, useT,
} from "../lib";

export const PHRASES = [
  "Sometimes, when I walk", "every step ever walked", "The Buddha walking for alms", "tuned to the same frequency",
  "I am John Tan", "This taste has a name", "called it total exertion", "Very few can say",
  "It came back strongly", "It felt taken over", "The pen flowed by itself",
  "First, how it found me", "the insight that there is no self", "Never before, in all my years",
  "the absence of self is key", "the inter-penetration of dependent arising", "Each thing arising only",
  "Not a whole packed into each part", "Short of any single condition",
  "The taste became strong again", "Everything is Connected", "in a different flavour", "It is non-dual",
  "not by negation",
  "Take the breath", "it is not the nose", "Not the lungs", "But the heart", "the air and the sun",
  "the universe is doing the breathing", "This is not an exaggeration", "Take away the air", "No one condition is enough",
  "a cosmos packed inside one breath", "nothing is held back from it",
  "Then something surprised me", "as if lineage being transmitted", "the whole lineage is suddenly fully exerted",
  "Only later did I find", "He has whole chapters on it", "an encounter of profound intimacy",
  "Was it a coincidence", "would be one thing", "Tasting it cold", "recognition across time",
  "So what does total exertion mean", "Each event spends itself completely", "Nothing is held back behind it",
  "Nothing outside is needed", "Nothing is carried over", "And no cosmos is packed", "The event is complete as its conditions",
  "The English word can mislead", "It sounds like willpower", "it is almost the opposite", "to penetrate to the bottom",
  "Usually there is a small gap", "the gap closes", "Nothing is strained",
  "one of his clearest pictures", "Life, he says, is like sailing", "I work the sail", "I take the rudder", "I push the pole",
  "the boat is carrying me", "There is no I beyond the boat", "The sky, the water and the shore",
  "The sailing is not something", "Nothing stands outside the act", "That is the step", "That is the pen",
  "But why should one step", "a whole chapter on exactly this", "the whole earth and the whole sky", "Others do not know it",
  "Through the practice of the buddhas", "And through our practice",
  "Notice that line", "is not describing a feeling", "whether or not it is felt",
  "And time", "Doesn't the past lie behind me", "Moment of time does not hinder", "from today to tomorrow",
  "and also from today to yesterday", "A moment that stood on its own", "A moment with no core",
  "of course you do not literally go back", "It is the felt sense", "That line is a guard, not a limit",
  "It refutes a self travelling back", "But past, present and future are all empty", "None of them is sealed off",
  "depends on the right conditions",
  "goes further", "holding up a flower", "simply is that event", "Not like it", "Not a link in a chain",
  "are not present side by side", "But it is face to face transmission",
  "So the lineage is not a pipe", "Teacher and student make each other", "pecking at the eggshell", "neither is found standing first",
  "Now the pen", "the usual effort", "the effort fell away", "It was not that I was thinking", "was in the doing",
  "So what is taken over, really", "the writing is not done by nobody", "It is done by everything that is writing",
  "The hand, the pen, the page", "The thought arriving", "The language I learned", "eight centuries of people",
  "All of them are spent completely as this sentence", "Not that someone else has taken the seat", "There was never a seat to take",
  "Why is the taste so hard to say", "Nothing stands outside to report it", "when one side is lit",
  "The words always come afterwards", "It also comes before the view", "Understanding comes later",
  "the words to hand are the wrong shape", "Our words are nouns", "the ready-made words are words of oneness",
  "Everything is one", "They sound right", "a great Whole behind the cup", "That only moves the floor", "It still keeps a floor",
  "as a vast field", "they are not describing the taste", "what their view made of it",
  "That is why I keep a guard", "It is not channelling", "That would be a self again", "What fell away was the writer",
  "It is not one great", "I am writing here", "Intimate without merging", "Distinct without walls",
  "And it is not something to chase", "Some days the pen flies", "Other days the writing is clumsy", "Both are one dharma",
  "Nor is it a rule", "The tradition speaks of higher knowledges", "for whom emptiness is possible", "Whatever is met",
  "Not found standing on its own",
  "So why can it happen at all", "Because the event is complete", "The step is the ground", "the habit of walking",
  "and the walking taught by everyone", "All of them are spent completely as this step",
  "here and now, is not a man", "He is designated", "His words on the page", "This posture", "This way of seeing",
  "When those are fully spent", "Not as a ghost or a signal", "As its conditions, coming through as this",
  "That is why the taste is not a fantasy", "And also not a mystery", "felt from the inside",
  "You can look for yourself", "Wash one cup", "Listen to a car go by", "Walk ten steps",
  "Nothing held back does not mean", "It means nothing is kept behind", "No self watching it", "No ground underneath it",
  "No condition left out of it",
  "This washing", "This walking", "This sound of a car going by", "Each thing is more itself", "nothing stands alone",
  "The crudeness belongs to the words",
  "And when it deepens, the company comes", "and the Buddha's walking is walking here", "One stroke of the pen",
  "That is what I tasted", "Nothing held back", "And nothing missing",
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

/** A line that draws itself (p 0..1). */
const Ln: React.FC<{ x1: number; y1: number; x2: number; y2: number; p?: number; color?: string; w?: number; dash?: string; o?: number }> =
  ({ x1, y1, x2, y2, p = 1, color = STONE, w = 2, dash, o = 1 }) => p <= 0.002 ? null : (
    <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * p} y2={y1 + (y2 - y1) * p} stroke={color} strokeWidth={w} strokeDasharray={dash}
      strokeLinecap="round" opacity={o} />
  );

/** A terracotta strike across a box (p 0..1). */
const Strike: React.FC<{ x: number; y: number; w: number; p: number }> = ({ x, y, w, p }) => p <= 0.002 ? null : (
  <line x1={x - w / 2} y1={y + 30} x2={x - w / 2 + w * p} y2={y + 30 - 60 * p} stroke={TERRA} strokeWidth={4} strokeLinecap="round" />
);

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

/** Footprints along a path; past steps behind, the present one bright. */
const Footsteps: React.FC<{ y: number; p: number; glow: number; o?: number }> = ({ y, p, glow, o = 1 }) => {
  const { t } = useT();
  const n = 9;
  return (
    <g opacity={o}>
      <path d={`M 160 ${y + 40} C 600 ${y - 30}, 1300 ${y + 90}, 1760 ${y}`} fill="none" stroke="rgba(239,233,220,0.12)" strokeWidth={2} />
      {[...Array(n)].map((_, i) => {
        const x = 220 + i * 185, yy = y + 30 * Math.sin(i * 0.9) + (i % 2 ? 18 : -18);
        const last = i === n - 1;
        const op = ramp(p * n, i, 0.9);
        const col = last ? GOLD_BRIGHT : STONE;
        return (
          <g key={i} transform={`translate(${x} ${yy}) rotate(${i % 2 ? 8 : -8})`} opacity={op * (last ? 1 : 0.45 + 0.4 * glow)}>
            <ellipse rx={14} ry={24} fill="none" stroke={col} strokeWidth={2.4} />
            {last && <circle r={44 + 4 * Math.sin(t * 2)} fill="none" stroke={GOLD} strokeWidth={1.5} opacity={0.5 * glow} />}
          </g>
        );
      })}
    </g>
  );
};

/** Conditions as loose dots that meet as one event in the middle (no base layer). */
const Converge: React.FC<{ labels: string[]; on: number[]; meet: number; centre: string; cy?: number; r?: number; cut?: number }> =
  ({ labels, on, meet, centre, cy = 505, r = 300, cut = -1 }) => {
    const { t } = useT();
    const n = labels.length;
    return (
      <>
        <Stage>
          {labels.map((_, i) => {
            const a = (-90 + (360 / n) * i) * Math.PI / 180;
            const x = 960 + r * Math.cos(a), y = cy + r * 0.6 * Math.sin(a);
            const gone = cut === i ? 1 : 0;
            return (
              <g key={i} opacity={on[i] * (1 - 0.75 * gone)}>
                <Ln x1={x} y1={y} x2={960} y2={cy} p={meet} color={GOLD} w={1.4} o={0.55} dash={gone ? "4 8" : undefined} />
                <circle cx={x} cy={y} r={7 + 1.5 * Math.sin(t * 2 + i)} fill={gone ? STONE : CELADON} />
              </g>
            );
          })}
          <circle cx={960} cy={cy} r={62 + 3 * Math.sin(t * 1.6)} fill="rgba(15,17,23,0.85)" stroke={GOLD_BRIGHT} strokeWidth={2} opacity={meet} />
        </Stage>
        {labels.map((l, i) => {
          const a = (-90 + (360 / n) * i) * Math.PI / 180;
          const x = 960 + (r + 80) * Math.cos(a), y = cy + (r + 50) * 0.6 * Math.sin(a);
          return <T key={i} x={x} y={y} w={260} size={20} caps color={STONE} o={on[i] * (cut === i ? 0.35 : 1)}>{l}</T>;
        })}
        <T y={cy} size={34} italic color={GOLD_BRIGHT} o={meet}>{centre}</T>
      </>
    );
  };

// ---------------------------------------------------------------- scenes
const S01: React.FC = () => {
  const { r, bt } = useS();
  const p = r("Sometimes, when I walk", 3.0);
  const glow = r("every step ever walked", 1.2);
  return (
    <>
      <Stage><Footsteps y={560} p={p} glow={glow} /></Stage>
      <T y={330} size={26} caps color={STONE} o={bt("The Buddha walking for alms", "tuned to the same frequency")}>the Buddha walking for alms · a hall at Kōshō-ji</T>
      <T y={330} size={50} italic color={GOLD_BRIGHT} o={r("tuned to the same frequency")}>tuned to the same frequency</T>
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
  const { c, r, t } = useS();
  return (
    <>
      <T y={380} size={24} caps color={GOLD} o={ramp(t, a + 0.3, 0.7)}>Dōgen · 1200–1253</T>
      <div style={{ position: "absolute", top: 450, width: "100%", display: "flex", justifyContent: "center" }}>
        <EditorialReveal text="Total exertion" at={c("called it total exertion")} size={104} />
      </div>
      <T y={640} size={36} italic color={STONE} o={r("Very few can say")}>many taste it · very few can say it</T>
    </>
  );
};

const S04: React.FC = () => {
  const { t, r } = useS();
  const p = r("It came back strongly", 3.5);
  const flow = r("The pen flowed by itself", 1.2);
  const path = "M 520 600 C 640 540, 700 640, 820 580 S 1000 520, 1120 590 S 1300 640, 1420 560";
  return (
    <>
      <Stage>
        <path d={path} fill="none" stroke={PARCHMENT} strokeWidth={3} strokeLinecap="round" strokeDasharray="1400" strokeDashoffset={1400 * (1 - Math.min(1, p * 0.5 + flow * 0.5))} />
        <g transform={`translate(${520 + 900 * Math.min(1, p * 0.5 + flow * 0.5)} ${575 + 20 * Math.sin(t * 3)}) rotate(-35)`} opacity={0.9}>
          <path d="M 0 0 L 14 -10 L 120 -10 L 120 10 L 14 10 Z" fill="none" stroke={GOLD} strokeWidth={2.4} />
        </g>
      </Stage>
      <T y={380} size={54} italic o={r("It felt taken over")}>“taken over”</T>
      <T y={760} size={26} caps color={GOLD} o={flow}>the pen flowed by itself</T>
    </>
  );
};

const S05: React.FC<{ a: number }> = ({ a }) => {
  const { r, bt, t } = useS();
  return (
    <>
      <EditorialHeader eyebrow="how it found me" title="Shortly after anatta" at={a + 0.2} />
      <DiagramNode x={560} y={470} title="Awareness and non-dual practices" sub="never met it there" opacity={r("Never before, in all my years")} dimmed w={480} />
      <DiagramNode x={1360} y={470} title="No self behind experience" sub="then it found me" opacity={r("the insight that there is no self")} accent={GOLD} w={480} />
      <T y={680} size={46} italic color={GOLD_BRIGHT} o={bt("the absence of self is key", "the inter-penetration of dependent arising")}>the absence of self is key</T>
      <T y={680} size={44} italic o={r("the inter-penetration of dependent arising")}>+ the inter-penetration of dependent arising</T>
      <T y={760} size={22} caps color={STONE} o={r("Not a whole packed into each part")}>each thing with all its conditions · not a whole packed into each part</T>
      <Stage o={ramp(t, a, 0.5)}><Ln x1={820} y1={470} x2={1100} y2={470} p={r("the insight that there is no self", 0.9)} color={GOLD} w={1.5} /></Stage>
    </>
  );
};

const S06: React.FC = () => {
  const { r } = useS();
  const on = [0, 1, 2, 3, 4, 5].map((i) => r("Short of any single condition", 0.4 + i * 0.25));
  return (
    <>
      <Converge labels={["light", "eye", "attention", "air", "body", "habit"]} on={on} meet={r("Short of any single condition", 1.6)} centre="appearing" cut={3} />
      <T y={880 - 60} size={26} caps color={GOLD} o={r("Short of any single condition", 1.4)}>short of any single condition, nothing appears</T>
    </>
  );
};

const S07: React.FC<{ a: number }> = ({ a }) => {
  const { r, t, bt } = useS();
  const dots = 26;
  const gather = r("not by negation", 2.0);
  return (
    <>
      <EditorialHeader eyebrow="a talk by Tom Chi" title="Everything is Connected" at={a + 0.2} accent={CELADON} />
      <Stage>
        {[...Array(dots)].map((_, i) => {
          const a1 = i * 2.39996, rr = 60 + 9 * i;
          const x = 960 + rr * Math.cos(a1 + t * 0.05), y = 560 + rr * 0.55 * Math.sin(a1 + t * 0.05);
          const nx = 960 + 260 * Math.cos(a1), ny = 560 + 150 * Math.sin(a1);
          return (
            <g key={i}>
              <Ln x1={x} y1={y} x2={nx} y2={ny} p={gather} color={GOLD} w={1} o={0.35} />
              <circle cx={x} cy={y} r={4} fill={CELADON} opacity={0.75} />
            </g>
          );
        })}
        <circle cx={960} cy={560} r={46} fill="none" stroke={STONE} strokeWidth={2} strokeDasharray="6 8" opacity={(1 - r("in a different flavour", 2.0)) * ramp(t, a + 1, 0.6)} />
      </Stage>
      <T y={560} size={30} caps color={STONE} o={(1 - r("in a different flavour", 2.0)) * ramp(t, a + 1, 0.6)}>“I”</T>
      <T y={800} size={44} italic o={bt("in a different flavour", "It is non-dual")}>another dimension of anatta</T>
      <T y={800} size={44} italic color={GOLD_BRIGHT} o={r("It is non-dual")}>not by negation · by formation and inter-penetration</T>
    </>
  );
};

const S08: React.FC = () => {
  const { r } = useS();
  const L = ["nose", "lungs", "heart", "hair", "skin", "air", "sun"];
  const at = ["it is not the nose", "Not the lungs", "But the heart", "But the heart", "But the heart", "the air and the sun", "the air and the sun"];
  const on = L.map((_, i) => r(at[i], 0.6 + 0.2 * (i % 3)));
  return (
    <>
      <Converge labels={L} on={on} meet={r("the universe is doing the breathing", 1.4)} centre="the breath" r={320} />
      <T y={140} size={24} caps color={GOLD} o={r("Take the breath")}>take the breath</T>
      <T y={880 - 60} size={40} italic color={GOLD_BRIGHT} o={r("the universe is doing the breathing")}>the universe doing the breathing</T>
    </>
  );
};

const S09: React.FC = () => {
  const { r, bt } = useS();
  const L = ["air", "sun", "blood", "body", "lungs", "heart", "skin"];
  const cut = r("Take away the air") > 0.5 && r("No one condition is enough") < 0.5 ? 0 : -1;
  return (
    <>
      <Converge labels={L} on={L.map(() => 1)} meet={1 - 0.8 * bt("Take away the air", "No one condition is enough")} centre="no breath without them" cut={cut} r={320} />
      <T y={140} size={40} italic o={r("This is not an exaggeration")}>not an exaggeration · the actual taste</T>
      <T y={880 - 60} size={30} caps color={GOLD} o={bt("No one condition is enough", "a cosmos packed inside one breath")}>no one condition is enough · no set of them is enough</T>
      <T y={880 - 60} size={40} italic color={GOLD_BRIGHT} o={r("nothing is held back from it")}>not a cosmos packed inside · nothing held back</T>
    </>
  );
};

const S10: React.FC<{ a: number }> = ({ a }) => {
  const { r, bt } = useS();
  return (
    <>
      <EditorialHeader eyebrow="before I had read him" title="A phrase came by itself" at={a + 0.2} />
      <T y={470} size={58} italic o={bt("as if lineage being transmitted", "the whole lineage is suddenly fully exerted")}>“as if lineage being transmitted”</T>
      <T y={470} size={42} italic o={r("the whole lineage is suddenly fully exerted")}>“the whole lineage is suddenly fully exerted into you,<br />from the time of the Buddha”</T>
      <T y={640} size={22} caps color={STONE} o={r("the whole lineage is suddenly fully exerted")}>a chat with Soh Wei Yu · 2017</T>
    </>
  );
};

const S11: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  const books = ["Continuous practice", "Face to face", "Certificate of succession", "Transmitting the robe"];
  return (
    <>
      <EditorialHeader eyebrow="only later" title="Whole chapters on it" at={a + 0.2} />
      {books.map((b, i) => <DiagramNode key={i} x={420 + i * 360} y={480} w={300} title={b} opacity={r("He has whole chapters on it", 0.5 + i * 0.3)} />)}
      <T y={700} size={46} italic color={GOLD_BRIGHT} o={r("an encounter of profound intimacy")}>an encounter of profound intimacy</T>
    </>
  );
};

const S12: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <EditorialHeader eyebrow="was it a coincidence?" title="Not a coincidence, and not a mystery" at={a + 0.2} />
      <DiagramNode x={560} y={500} title="Read first, then map" sub="one thing" opacity={r("would be one thing")} dimmed w={440} />
      <DiagramNode x={1360} y={500} title="Tasted cold, then found" sub="its exact texture, described" opacity={r("Tasting it cold")} w={440} />
      <T y={720} size={46} italic color={GOLD_BRIGHT} o={r("recognition across time")}>recognition across time</T>
      <Stage o={ramp(t, a, 0.5)}><Ln x1={800} y1={500} x2={1120} y2={500} p={r("Tasting it cold", 1.0)} color={GOLD} w={1.4} dash="5 8" /></Stage>
    </>
  );
};

const S13: React.FC<{ a: number }> = ({ a }) => {
  const { c, r } = useS();
  return (
    <>
      <EditorialHeader eyebrow="how I use the word" title="Each event spends itself completely" at={a + 0.2} />
      <Lines y={520} size={52} end={c("The English word can mislead") - 0.3} items={[
        { at: c("Nothing is held back behind it"), text: "Nothing held back behind it" },
        { at: c("Nothing outside is needed"), text: "Nothing outside needed to complete it" },
        { at: c("Nothing is carried over"), text: "Nothing carried over into the next" },
        { at: c("And no cosmos is packed"), text: "No cosmos packed inside it" },
        { at: c("The event is complete as its conditions"), text: "Complete as its conditions", color: GOLD_BRIGHT, italic: true },
      ]} />
      <T y={640} size={22} caps color={STONE} o={r("Nothing is held back behind it")}>the definition used throughout</T>
    </>
  );
};

const S14: React.FC<{ a: number }> = ({ a }) => {
  const { r, bt, t } = useS();
  const close = r("the gap closes", 1.4);
  const gap = 180 * (1 - close);
  return (
    <>
      <EditorialHeader eyebrow="gūjin · to exhaust completely" title="Not willpower" at={a + 0.2} />
      <T y={380} size={42} italic color={STONE} o={bt("It sounds like willpower", "it is almost the opposite")}>trying harder · clenching · a hundred and ten per cent</T>
      <T y={380} size={42} italic o={r("it is almost the opposite")}>almost the opposite</T>
      <DiagramNode x={960 - 140 - gap / 2} y={560} w={250} title="me" opacity={r("Usually there is a small gap")} dimmed={close > 0.5} />
      <DiagramNode x={960 + 140 + gap / 2} y={560} w={250} title="what I am doing" opacity={r("Usually there is a small gap")} />
      <T y={740} size={26} caps color={GOLD} o={r("Nothing is strained")}>nothing strained · no one beside the act, pushing it</T>
      <Stage o={(1 - close) * r("Usually there is a small gap")}><Ln x1={960} y1={500} x2={960} y2={620} color={TERRA} w={2} dash="4 6" o={0.4 + 0.2 * Math.sin(t * 3)} /></Stage>
    </>
  );
};

const Boat: React.FC<{ x: number; y: number; o: number }> = ({ x, y, o }) => {
  const { t } = useT();
  const b = 6 * Math.sin(t * 1.1);
  return (
    <g transform={`translate(${x} ${y + b}) rotate(${1.5 * Math.sin(t * 0.9)})`} opacity={o}>
      <path d="M -180 0 L 180 0 L 130 60 L -130 60 Z" fill="rgba(15,17,23,0.8)" stroke={PARCHMENT} strokeWidth={2.6} />
      <line x1={0} y1={0} x2={0} y2={-210} stroke={PARCHMENT} strokeWidth={2.4} />
      <path d="M 6 -200 Q 120 -120 6 -20 Z" fill="none" stroke={GOLD} strokeWidth={2.4} />
      <line x1={-150} y1={10} x2={-230} y2={120} stroke={STONE} strokeWidth={2.4} />
    </g>
  );
};

const S15: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  const ring = r("The sky, the water and the shore", 1.4);
  return (
    <>
      <EditorialHeader eyebrow="Zenki · the total function" title="The moment of the boat" at={a + 0.2} />
      <Stage>
        <path d={`M 300 640 Q 960 ${620 + 6 * Math.sin(t)} 1620 640`} fill="none" stroke={CELADON} strokeWidth={2} opacity={0.6} />
        <Boat x={960} y={580} o={r("Life, he says, is like sailing", 1.0)} />
        <ellipse cx={960} cy={520} rx={560} ry={300} fill="none" stroke={GOLD} strokeWidth={1.5} strokeDasharray="3500" strokeDashoffset={3500 * (1 - ring)} opacity={0.7} />
      </Stage>
      <T x={560} y={300} w={300} size={20} caps color={STONE} o={r("I work the sail")}>I work the sail</T>
      <T x={1360} y={300} w={300} size={20} caps color={STONE} o={r("I take the rudder")}>I take the rudder</T>
      <T x={560} y={740} w={300} size={20} caps color={STONE} o={r("I push the pole")}>I push the pole</T>
      <T x={1360} y={740} w={360} size={20} caps color={STONE} o={r("the boat is carrying me")}>the boat carries me</T>
      <T y={830} size={42} italic color={GOLD_BRIGHT} o={r("There is no I beyond the boat")}>no I beyond the boat</T>
    </>
  );
};

const S16: React.FC<{ a: number }> = ({ a }) => {
  const { c } = useS();
  return (
    <>
      <Lines y={500} size={60} end={c("But why should one step") - 0.3} items={[
        { at: a + 0.2, text: "Not done to the boat from outside it" },
        { at: c("Nothing stands outside the act"), text: "Nothing outside the act · and the act is not small" },
        { at: c("That is the step"), text: "That is the step.", italic: true, color: GOLD_BRIGHT },
        { at: c("That is the pen"), text: "That is the pen.", italic: true, color: GOLD_BRIGHT },
      ]} />
    </>
  );
};

const S17: React.FC<{ a: number }> = ({ a }) => {
  const { r, bt } = useS();
  const f = r("Through the practice of the buddhas", 1.0), b = r("And through our practice", 1.0);
  return (
    <>
      <EditorialHeader eyebrow="Gyōji · continuous practice" title="Why does one step feel walked with the Buddha?" at={a + 0.2} />
      <DiagramNode x={520} y={520} w={380} title="the buddhas' practice" opacity={r("a whole chapter on exactly this")} />
      <DiagramNode x={1400} y={520} w={380} title="our practice" opacity={r("a whole chapter on exactly this")} />
      <InkArrow x1={730} x2={1190} y={490} p={f} label="realises" />
      <InkArrow x1={1190} x2={730} y={560} p={b} color={CELADON} label="realises" />
      <T y={360} size={30} caps color={STONE} o={bt("the whole earth and the whole sky", "Others do not know it")}>the whole earth and the whole sky are covered</T>
      <T y={760} size={44} italic color={GOLD_BRIGHT} o={r("Others do not know it")}>“Others do not know it, and I do not know it, but it is so.”</T>
    </>
  );
};

const S18: React.FC<{ a: number }> = ({ a }) => {
  const { r, bt } = useS();
  return (
    <>
      <T y={430} size={56} italic o={ramp(useT().t, a + 0.2, 0.7)}>“…but it is so.”</T>
      <T y={560} size={36} color={STONE} o={bt("is not describing a feeling", "whether or not it is felt")}>not a feeling about practice</T>
      <T y={560} size={40} italic color={GOLD_BRIGHT} o={r("whether or not it is felt")}>practice is like this, whether or not it is felt</T>
    </>
  );
};

const S19: React.FC<{ a: number }> = ({ a }) => {
  const { r, bt, t } = useS();
  const fwd = r("from today to tomorrow", 1.0), back = r("and also from today to yesterday", 1.0);
  const sealed = bt("A moment that stood on its own", "A moment with no core");
  const open = r("A moment with no core", 1.0);
  return (
    <>
      <EditorialHeader eyebrow="Uji · being-time" title="Doesn't the past lie behind me?" at={a + 0.2} />
      <Stage>
        <line x1={260} y1={560} x2={1660} y2={560} stroke="rgba(239,233,220,0.16)" strokeWidth={2} />
        {[-2, -1, 1, 2].map((k) => <circle key={k} cx={960 + k * 300} cy={560} r={14} fill="none" stroke={STONE} strokeWidth={2} opacity={r("Moment of time does not hinder")} />)}
        <circle cx={960} cy={560} r={24} fill="none" stroke={GOLD_BRIGHT} strokeWidth={2.4} strokeDasharray={open > 0.5 ? "6 8" : undefined} opacity={r("Moment of time does not hinder")} />
        <rect x={900} y={500} width={120} height={120} fill="none" stroke={TERRA} strokeWidth={2.5} opacity={sealed} />
      </Stage>
      <InkArrow x1={990} x2={1560} y={500} p={fwd} label="today to tomorrow" />
      <InkArrow x1={930} x2={360} y={620} p={back} color={CELADON} label="today to yesterday" />
      <T y={400} size={36} italic o={bt("Moment of time does not hinder", "from today to tomorrow")}>moment does not hinder moment</T>
      <T y={760} size={30} caps color={TERRA} o={sealed}>sealed in itself: no past in it</T>
      <T y={760} size={36} italic color={GOLD_BRIGHT} o={open}>no core of its own: open to every other</T>
    </>
  );
};

const S20: React.FC<{ a: number }> = ({ a }) => {
  const { r, bt } = useS();
  return (
    <>
      <T y={330} size={40} italic color={STONE} o={ramp(useT().t, a + 0.2, 0.7)}>“of course you do not literally go back ten thousand years”</T>
      <T y={430} size={50} italic o={r("It is the felt sense")}>“It is the felt sense.”</T>
      <T y={560} size={30} caps color={GOLD} o={r("That line is a guard, not a limit")}>a guard, not a limit</T>
      <DiagramNode x={960} y={680} w={720} title="a self travelling back to a past still standing" opacity={bt("It refutes a self travelling back", "But past, present and future are all empty")} strikeP={r("It refutes a self travelling back", 1.2)} dimmed />
      <T y={680} size={42} italic color={GOLD_BRIGHT} o={bt("But past, present and future are all empty", "depends on the right conditions")}>past, present and future: all empty · none sealed off</T>
      <T y={680} size={42} italic color={GOLD_BRIGHT} o={r("depends on the right conditions")}>meeting the past depends on the right conditions</T>
    </>
  );
};

const S21: React.FC<{ a: number }> = ({ a }) => {
  const { r, bt, t } = useS();
  const chain = r("Not a link in a chain", 0.8);
  return (
    <>
      <EditorialHeader eyebrow="Menju · face to face transmission" title="A flower held up, a smile" at={a + 0.2} />
      <Stage>
        <g transform="translate(960 470)" opacity={r("holding up a flower", 1.0)}>
          <line x1={0} y1={90} x2={0} y2={-10} stroke={CELADON} strokeWidth={2.4} />
          {[0, 72, 144, 216, 288].map((d) => <ellipse key={d} cx={0} cy={-34} rx={12} ry={26} transform={`translate(0 -10) rotate(${d + 4 * Math.sin(t)}) translate(0 0)`} fill="none" stroke={GOLD_BRIGHT} strokeWidth={2.2} />)}
        </g>
        <g opacity={bt("Not a link in a chain", "But it is face to face transmission")}>
          {[...Array(7)].map((_, i) => <circle key={i} cx={380 + i * 190} cy={720} r={22} fill="none" stroke={STONE} strokeWidth={2} strokeDasharray="5 6" />)}
          <line x1={380} y1={720} x2={1520} y2={720} stroke={STONE} strokeWidth={1.4} strokeDasharray="5 6" />
          <line x1={360} y1={760} x2={360 + 1180 * chain} y2={680} stroke={TERRA} strokeWidth={4} strokeLinecap="round" opacity={r("are not present side by side", 0.6)} />
        </g>
      </Stage>
      <T y={640} size={44} italic o={bt("simply is that event", "Not like it")}>his meeting with Rujing simply is that event</T>
      <T y={640} size={30} caps color={STONE} o={bt("Not like it", "Not a link in a chain")}>not like it</T>
      <T y={820} size={26} caps color={STONE} o={bt("are not present side by side", "But it is face to face transmission")}>not side by side · not in one line</T>
      <T y={720} size={50} italic color={GOLD_BRIGHT} o={r("But it is face to face transmission")}>face to face</T>
    </>
  );
};

const S22: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  const peck = r("pecking at the eggshell", 1.0);
  return (
    <>
      <DiagramNode x={960} y={330} w={760} title="a pipe: something flowing down the centuries into me" opacity={ramp(t, a + 0.2, 0.6)} strikeP={r("Teacher and student make each other", 1.0)} dimmed />
      <Stage>
        <ellipse cx={960} cy={600} rx={110} ry={140} fill="none" stroke={PARCHMENT} strokeWidth={2.6} opacity={peck} />
        <path d={`M 870 ${600 + 10 * Math.sin(t * 6)} l -30 -8 l 30 -6`} fill="none" stroke={CELADON} strokeWidth={2.6} opacity={peck} />
        <path d={`M 1050 ${600 + 10 * Math.sin(t * 6 + 1)} l 30 -8 l -30 -6`} fill="none" stroke={GOLD} strokeWidth={2.6} opacity={peck} />
      </Stage>
      <T x={700} y={600} w={260} size={20} caps color={CELADON} o={peck}>from inside</T>
      <T x={1220} y={600} w={260} size={20} caps color={GOLD} o={peck}>from outside</T>
      <T y={820} size={40} italic color={GOLD_BRIGHT} o={r("neither is found standing first")}>teacher and student make each other · neither first</T>
    </>
  );
};

const S23: React.FC<{ a: number }> = ({ a }) => {
  const { c, r } = useS();
  return (
    <>
      <EditorialHeader eyebrow="now the pen" title="The effort fell away" at={a + 0.2} />
      <Lines y={520} size={52} end={c("So what is taken over, really") - 0.3} items={[
        { at: c("the usual effort"), text: "someone trying to find words", color: STONE, italic: true },
        { at: c("the effort fell away"), text: "then the effort fell away" },
        { at: c("It was not that I was thinking"), text: "not thinking about Dōgen" },
        { at: c("was in the doing"), text: "the writing being done, and Dōgen in the doing", italic: true, color: GOLD_BRIGHT },
      ]} />
    </>
  );
};

const S24: React.FC = () => {
  const { r } = useS();
  const L = ["the hand", "the pen", "the page", "morning light", "the thought arriving", "the language I learned", "texts I have read", "eight centuries of people"];
  const at = ["The hand, the pen, the page", "The hand, the pen, the page", "The hand, the pen, the page", "The hand, the pen, the page", "The thought arriving", "The language I learned", "The language I learned", "eight centuries of people"];
  const on = L.map((_, i) => r(at[i], 0.5 + 0.25 * (i % 4)));
  return (
    <>
      <Converge labels={L} on={on} meet={r("All of them are spent completely as this sentence", 1.4)} centre="this sentence" r={330} />
      <T y={140} size={36} italic o={r("the writing is not done by nobody")}>not done by nobody · done by everything that is writing</T>
      <T y={880 - 60} size={38} italic color={GOLD_BRIGHT} o={r("There was never a seat to take")}>no one took the seat · there was never a seat to take</T>
    </>
  );
};

const S25: React.FC<{ a: number }> = ({ a }) => {
  const { c } = useS();
  return (
    <>
      <EditorialHeader eyebrow="why the taste is hard to say" title="Reasons that can be named" at={a + 0.2} />
      <Lines y={520} size={54} end={c("as a vast field") - 0.3} items={[
        { at: c("Nothing stands outside to report it"), text: "Nothing stands outside to report it" },
        { at: c("when one side is lit"), text: "When one side is lit, the other is dark", italic: true, color: STONE },
        { at: c("The words always come afterwards"), text: "The words always come afterwards" },
        { at: c("It also comes before the view"), text: "It comes before the view" },
        { at: c("the words to hand are the wrong shape"), text: "The words to hand are the wrong shape" },
        { at: c("Our words are nouns"), text: "Words are nouns, made for things" },
        { at: c("the ready-made words are words of oneness"), text: "Ready-made words of oneness" },
        { at: c("a great Whole behind the cup"), text: "A great Whole behind the cup?", color: TERRA },
        { at: c("That only moves the floor"), text: "It only moves the floor · it keeps a floor", italic: true, color: GOLD_BRIGHT },
      ]} />
    </>
  );
};

const S26: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <DiagramNode x={960} y={430} w={720} title="“a vast field in which everything happens”" opacity={ramp(t, a + 0.2, 0.6)} strikeP={r("they are not describing the taste", 1.0)} dimmed />
      <T y={640} size={44} italic color={GOLD_BRIGHT} o={r("what their view made of it")}>what the view made of the taste</T>
    </>
  );
};

const Guard: React.FC<{ title: string; sub?: string; strikeAt: number; ok?: string; okAt?: number }> = ({ title, sub, strikeAt, ok, okAt }) => {
  const { t } = useT();
  return (
    <>
      <DiagramNode x={960} y={430} w={760} title={title} sub={sub} strikeP={ramp(t, strikeAt, 1.0)} dimmed />
      {ok && okAt !== undefined && <T y={640} size={44} italic color={GOLD_BRIGHT} o={ramp(t, okAt, 0.7)}>{ok}</T>}
    </>
  );
};

const S27: React.FC<{ a: number }> = ({ a }) => {
  const { c } = useS();
  return (
    <>
      <EditorialHeader eyebrow="a guard around it" title="Precious, and so guarded" at={a + 0.2} />
      <T y={540} size={48} italic o={ramp(useT().t, a + 0.6, 0.7)}>intimacy, never blurring</T>
      <T y={640} size={22} caps color={STONE} o={between(useT().t, a + 1.2, c("It is not channelling") - 0.3)}>each misreading brings back a floor</T>
    </>
  );
};

const S28: React.FC = () => {
  const { c } = useS();
  return <Guard title="a spirit or a master writing through me" sub="a self again, only someone else's" strikeAt={c("That would be a self again")} ok="what fell away was the writer" okAt={c("What fell away was the writer")} />;
};
const S29: React.FC = () => {
  const { c, r, bt } = useS();
  return (
    <>
      <Guard title="one great Mind, each of us a window" strikeAt={c("I am writing here")} />
      <T y={640} size={44} italic color={GOLD_BRIGHT} o={bt("Intimate without merging", "Distinct without walls")}>intimate without merging</T>
      <T y={640} size={44} italic color={GOLD_BRIGHT} o={r("Distinct without walls")}>distinct without walls</T>
    </>
  );
};
const S30: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  return (
    <>
      <EditorialHeader eyebrow="not something to chase" title="It comes and goes" at={a + 0.2} />
      <DiagramNode x={600} y={480} w={420} title="the pen flies" sub="the lineage in the room" opacity={r("Some days the pen flies")} />
      <DiagramNode x={1320} y={480} w={420} title="clumsy and dry" sub="ordinary days" opacity={r("Other days the writing is clumsy")} dimmed />
      <T y={700} size={44} italic color={GOLD_BRIGHT} o={r("Both are one dharma")}>both: one dharma, fully spent</T>
    </>
  );
};
const S31: React.FC<{ a: number }> = ({ a }) => {
  const { c, r, bt } = useS();
  return (
    <>
      <EditorialHeader eyebrow="not a rule about what can never happen" title="The higher knowledges" at={a + 0.2} />
      <T y={460} size={34} caps color={STONE} o={bt("The tradition speaks of higher knowledges", "for whom emptiness is possible")}>such as recollecting past lives</T>
      <SingleStrokeRing at={c("for whom emptiness is possible")} eyebrow="Nāgārjuna" centerTitle="everything is possible" caption="for whom emptiness is possible" cy={520} radius={170} />
      <T y={800} size={30} caps color={GOLD} o={r("Whatever is met")}>whatever is met is designated too · not found on its own</T>
    </>
  );
};

const S32: React.FC = () => {
  const { r } = useS();
  const L = ["the ground", "the leg", "the breath", "the habit of walking", "everyone who walked before"];
  const at = ["The step is the ground", "The step is the ground", "The step is the ground", "the habit of walking", "and the walking taught by everyone"];
  const on = L.map((_, i) => r(at[i], 0.5 + 0.3 * i));
  return (
    <>
      <Converge labels={L} on={on} meet={r("All of them are spent completely as this step", 1.4)} centre="this step" r={320} />
      <T y={140} size={34} italic o={r("Because the event is complete")}>why can it happen at all? · complete as its conditions</T>
    </>
  );
};

const S33: React.FC<{ a: number }> = ({ a }) => {
  const { c, r, bt, t } = useS();
  const L = ["his words on the page", "this posture", "this way of seeing", "the practice and its fruit"];
  const at = ["His words on the page", "This posture", "This way of seeing", "This way of seeing"];
  const on = L.map((_, i) => r(at[i], 0.6 + 0.2 * i));
  return (
    <>
      <Converge labels={L} on={on} meet={r("When those are fully spent", 1.4)} centre="Dōgen, here" r={300} />
      <T y={140} size={34} italic o={between(t, a + 0.2, c("He is designated") - 0.3)}>not a man found eight hundred years away</T>
      <T y={140} size={30} caps color={GOLD} o={r("He is designated")}>designated on what appears</T>
      <T y={880 - 60} size={30} caps color={TERRA} o={bt("Not as a ghost or a signal", "As its conditions, coming through as this")}>not a ghost · not a signal</T>
      <T y={880 - 60} size={40} italic color={GOLD_BRIGHT} o={r("As its conditions, coming through as this")}>as its conditions, coming through as this</T>
    </>
  );
};

const S34: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={430} size={48} italic o={ramp(t, a + 0.2, 0.7)}>not a fantasy</T>
      <T y={510} size={48} italic o={r("And also not a mystery")}>not a mystery</T>
      <T y={640} size={46} italic color={GOLD_BRIGHT} o={r("felt from the inside")}>dependent arising, felt from the inside</T>
    </>
  );
};

const S35: React.FC<{ a: number }> = ({ a }) => {
  const { c } = useS();
  return (
    <>
      <EditorialHeader eyebrow="try it" title="None of it needs Dōgen" at={a + 0.2} />
      <Lines y={520} size={50} end={c("Nothing held back does not mean") - 0.3} items={[
        { at: c("Wash one cup"), text: "Wash one cup · a washer behind the washing, or only the washing?" },
        { at: c("Listen to a car go by"), text: "A car goes by · is the hearing the sounding?" },
        { at: c("Walk ten steps"), text: "Ten steps · is each step the whole walk?" },
      ]} />
    </>
  );
};

const S36: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  return (
    <>
      <EditorialHeader eyebrow="nothing held back" title="Not giving everything, not trying your hardest" at={a + 0.2} />
      <T y={470} size={42} italic o={r("It means nothing is kept behind")}>nothing kept behind or apart from the act</T>
      <T y={580} size={30} caps color={STONE} o={r("No self watching it")}>no self watching it</T>
      <T y={640} size={30} caps color={STONE} o={r("No ground underneath it")}>no ground underneath it</T>
      <T y={700} size={30} caps color={STONE} o={r("No condition left out of it")}>no condition left out of it</T>
    </>
  );
};

const S37: React.FC<{ a: number }> = ({ a }) => {
  const { c, r } = useS();
  return (
    <>
      <Lines y={460} size={58} end={c("And when it deepens, the company comes") - 0.3} items={[
        { at: c("This washing"), text: "This washing." },
        { at: c("This walking"), text: "This walking." },
        { at: c("This sound of a car going by"), text: "This sound of a car going by." },
        { at: c("Each thing is more itself"), text: "Each thing more itself", italic: true },
        { at: c("nothing stands alone"), text: "and nothing stands alone", italic: true, color: GOLD_BRIGHT },
        { at: c("The crudeness belongs to the words"), text: "The crudeness belongs to the words, not to the taste.", italic: true },
      ]} />
      <T y={620} size={22} caps color={STONE} o={r("This washing") * (1 - r("Each thing is more itself"))}>complete · nothing behind · nothing outside · nothing carried over</T>
    </>
  );
};

const S38: React.FC = () => {
  const { r, bt } = useS();
  const p = r("And when it deepens, the company comes", 3.0);
  return (
    <>
      <Stage><Footsteps y={600} p={p} glow={r("and the Buddha's walking is walking here", 1.0)} /></Stage>
      <T y={360} size={44} italic o={bt("and the Buddha's walking is walking here", "One stroke of the pen")}>one step: the Buddha's walking is walking here</T>
      <T y={360} size={44} italic o={r("One stroke of the pen")}>one stroke of the pen: Dōgen is writing too</T>
    </>
  );
};

const S39: React.FC<{ a: number }> = ({ a }) => {
  const { c, t } = useS();
  return (
    <>
      <T y={380} size={30} caps color={STONE} o={ramp(t, a + 0.3, 0.8)}>tasted before I had read a line of him · recognised later in his chapters</T>
      <div style={{ position: "absolute", top: 470, width: "100%", display: "flex", justifyContent: "center" }}>
        <EditorialReveal text="Nothing held back." at={c("Nothing held back")} size={88} />
      </div>
      <div style={{ position: "absolute", top: 590, width: "100%", display: "flex", justifyContent: "center" }}>
        <EditorialReveal text="And nothing missing." at={c("And nothing missing")} size={88} italic color={GOLD_BRIGHT} />
      </div>
    </>
  );
};

type SceneDef = { ph: string; lead?: number; C: React.FC<{ a: number }>; tr?: "dissolve" | "rack" | "dip" };
const SCENES: SceneDef[] = [
  { ph: "Sometimes, when I walk", lead: 0.4, C: S01 },
  { ph: "I am John Tan", C: S02, tr: "dip" },
  { ph: "This taste has a name", C: S03 },
  { ph: "It came back strongly", C: S04, tr: "rack" },
  { ph: "First, how it found me", C: S05, tr: "dip" },
  { ph: "Short of any single condition", C: S06 },
  { ph: "The taste became strong again", C: S07, tr: "rack" },
  { ph: "Take the breath", C: S08, tr: "dip" },
  { ph: "This is not an exaggeration", C: S09 },
  { ph: "Then something surprised me", C: S10, tr: "dip" },
  { ph: "Only later did I find", C: S11 },
  { ph: "Was it a coincidence", C: S12, tr: "rack" },
  { ph: "So what does total exertion mean", C: S13, tr: "dip" },
  { ph: "The English word can mislead", C: S14 },
  { ph: "one of his clearest pictures", C: S15, tr: "dip" },
  { ph: "The sailing is not something", C: S16 },
  { ph: "But why should one step", C: S17, tr: "dip" },
  { ph: "Notice that line", C: S18 },
  { ph: "And time", C: S19, tr: "dip" },
  { ph: "of course you do not literally go back", C: S20, tr: "rack" },
  { ph: "goes further", C: S21, tr: "dip" },
  { ph: "So the lineage is not a pipe", C: S22 },
  { ph: "Now the pen", C: S23, tr: "dip" },
  { ph: "So what is taken over, really", C: S24, tr: "rack" },
  { ph: "Why is the taste so hard to say", C: S25, tr: "dip" },
  { ph: "as a vast field", C: S26 },
  { ph: "That is why I keep a guard", C: S27, tr: "dip" },
  { ph: "It is not channelling", C: S28 },
  { ph: "It is not one great", C: S29 },
  { ph: "And it is not something to chase", C: S30 },
  { ph: "Nor is it a rule", C: S31, tr: "rack" },
  { ph: "So why can it happen at all", C: S32, tr: "dip" },
  { ph: "here and now, is not a man", C: S33 },
  { ph: "That is why the taste is not a fantasy", C: S34, tr: "rack" },
  { ph: "You can look for yourself", C: S35, tr: "dip" },
  { ph: "Nothing held back does not mean", C: S36 },
  { ph: "This washing", C: S37, tr: "rack" },
  { ph: "And when it deepens, the company comes", C: S38, tr: "dip" },
  { ph: "That is what I tasted", C: S39, tr: "rack" },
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
