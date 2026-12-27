// After Anatta video: Appearances, Exhaustion, and Suchness (AA87). `style: cinema`.
// (Script: new-documents/after-anatta/aa87-appearances-exhaustion-suchness-script.md; approved by the owner
// 2026-12-27: "Approved the video script".)
// Stance: nothing is drawn as a thing behind or a floor beneath. The bird-thing, the thing in itself, the raw data,
// the mind-source, the blank and the "emptiness" kept as a thing are each drawn dashed only to be struck. Appearing is
// drawn as sound rings that go on; conditions as loose dots meeting, never a base layer.
// Cue phrases avoid respelled names (Nāgārjuna, Dzogchen, Abhidharma, Candrakīrti, Tsongkhapa, Mipham, Longchenpa,
// Dōgen, Huayan, Bāhiya, anatta), numbers and hyphens.
import React from "react";
import { AbsoluteFill } from "remotion";
import {
  ANTIQUE_GOLD as GOLD, CELADON, CinemaBackdrop, CinemaScene, DiagramNode, DustMotes, EditorialHeader, EditorialReveal,
  GOLD_BRIGHT, PARCHMENT, SANS, SERIF, STONE, TERRA, between, ramp, useCue, useT,
} from "../lib";

export const PHRASES = [
  "A bird calls outside the window", "this sound and not the traffic",
  "Then a second thought comes", "There is a bird out there", "The sound becomes a surface", "becomes what stands behind it",
  "That second thought is what",
  "I am John Tan",
  "I put my answer in four words", "Appearances are not phenomena", "Here is why I said it",
  "First, the two words", "By appearance, I mean what is met", "This colour", "This ache", "This thought",
  "An appearance is not yet a claim",
  "The word phenomenon is harder", "two senses that point in opposite directions",
  "the early systems of analysis", "is what bears its own mark", "were taken as what is finally there",
  "In the Middle Way, a phenomenon is simply whatever can be known", "And every one of them is empty", "nothing is not empty",
  "In one of my books I wrote", "They do not contradict each other", "The word does a different job in each",
  "In the Middle Way sense, a phenomenon and an appearance are the same", "They come apart only", "Appearances are never that",
  "So the real question is a third one", "the appearance of something standing behind it",
  "The usual picture gets some things right", "Appearances can mislead", "We agree with one another",
  "What appears is not up to us", "And appearings have causes and effects", "whether any of this needs a thing",
  "The science is interesting here", "Predictive processing says", "There is no raw picture first",
  "The famous photograph of a dress", "The colour was not sitting in the image", "A gorilla can walk through",
  "for the physicist Niels Bohr",
  "Each finding fits", "But each one also keeps something on its own side", "A brain doing the guessing",
  "The pixels as the true colour", "The gorilla really there", "The apparatus outside", "They appear too",
  "Now the five ways the relation is misread", "Each one starts from something true", "Each one adds something that is not found",
  "And each one changes the path",
  "The first is the surface of a hidden thing", "Look for it", "The old example is one bowl of liquid", "Water to a human",
  "Pus and blood to a hungry ghost", "A home to a fish",
  "Even the edge of an object is not given", "Imagine a fly", "the sharp edge where one person ends", "Imagine a creature",
  "the solid object we take as undeniably there",
  "And if the thing behind has no features at all", "A neutral stuff beneath appearances", "are designated together",
  "practice becomes a search for a truer layer", "That search never ends",
  "The second is the opposite picture", "Raw data under the thing", "First come bare colours and sounds",
  "But it keeps a floor", "There is no bare appearance underneath", "The appearing itself is the designation",
  "Designation, as I use the word, is not naming", "It is singling out", "A baby does it", "A bird does it",
  "So nothing appears undesignated",
  "Here two things must be kept apart", "Singling out is how anything appears", "Innate grasping is the habit",
  "When words go quiet", "Insight exhausts the grasping", "It does not erase the singling out",
  "If bare appearance is the floor", "rest in pure perception", "moved from the world into the senses",
  "The third is that appearances are mind", "This is a serious view", "it makes mind the last substance",
  "The dreamed mountain and the dreaming mind", "equally unfound on waking",
  "For a while my own view leaned this way", "It was a stage", "That was the I AM", "A witness behind a passing world",
  "The fourth is the one my", "speaks of a fourth vision", "So the goal must be the end of appearing", "A blank",
  "Light with nothing in it",
  "As I understand it, what is exhausted", "all inherent tendencies", "even the visionary lights", "Not even the lights",
  "But appearing goes on",
  "In that same chat I said", "I had no sense of objects and physicality", "So there is no seer", "And the bird still calls",
  "Only when entities and innate grasping", "Then even the ideas", "even emptiness is used up",
  "What remains is simply suchness", "Just such as it is", "That is buddhahood",
  "You might ask", "why call the ultimate an absence", "Because the absence is not a void", "It only stops us turning",
  "Think of medicine", "the medicine is stopped", "No one looks for a", "emptiness drops with what it cured",
  "nothing hides behind suchness",
  "If freedom were the end of appearing", "deep sleep would be nearer", "a buddha walking from village to village",
  "The appearances do not cease", "The elaboration does",
  "The fifth is that empty means flimsy", "But empty appearances can be as vivid", "A car is empty",
  "the injury is fully valid and functioning", "It is the way appearance is",
  "If empty means flimsy", "Calling a hurt only an appearance", "A hurt that appears is a hurt",
  "So, what is an appearance", "Whatever is met, directly", "Singled out with this hearing", "Looked for, not found",
  "Not in the bird",
  "Is that direct perception", "But not a perceiver meeting an object", "Not the senses only", "And not a bare perception",
  "Direct is not infallible either",
  "So how do we tell them apart", "gives three checks", "Is it known to ordinary seeing", "Is it overturned by a sounder seeing",
  "Is it undermined when you search", "In dim light the snake passes", "Turn on a torch", "The rope passes all three",
  "Agreement comes from shared conditions", "And empty things act on empty things", "Nothing that worked is lost",
  "The great masters say this too", "two natures of one thing", "things still appear and work like reflections",
  "He calls it mere convention",
  "says that as long as appearing", "says only what is dependent can appear", "I am closest to him in final view",
  "The Buddha told", "there will be merely the seen", "And the seen is not taken away",
  "says that from the very moment", "says that to carry the self forward", "That the myriad things come forth",
  "speaks of principle and things without obstruction", "I read its principle as emptiness", "Not water beneath the waves",
  "Not gold beneath the lion",
  "Two cautions", "Do not turn the line into a slogan", "A loss is only an appearance", "and the person you hurt is hurt",
  "And do not make appearing itself the new floor", "Pure presence", "Bare sensation", "The vivid now",
  "Appearing too is singled out",
  "The bird calls again", "Nothing has changed in the sound", "What is gone is the second thought",
  "Nothing was ever needed there",
  "That is what I meant", "Not that appearing stops", "Only that nothing that appears was ever a thing",
  "And when even that is no longer held", "nothing new takes its place", "There is the sound",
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

// ---------------------------------------------------------------- scenes
const S01: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <Rings y={480} o={ramp(t, a + 0.3, 1.2)} />
      <T y={790} size={26} caps color={STONE} o={r("this sound and not the traffic")}>this sound · not the traffic</T>
    </>
  );
};

const S02: React.FC = () => {
  const { r } = useS();
  const behind = r("becomes what stands behind it", 0.9);
  return (
    <>
      <Rings x={700} y={500} n={4} o={1} />
      <T x={700} y={790} size={24} caps color={GOLD} o={r("The sound becomes a surface")}>the surface</T>
      <Ghost x={1300} y={500} w={360} h={200} label="the bird · the waves · the phenomenon" o={r("There is a bird out there")} />
      <T x={1300} y={660} size={24} caps color={STONE} o={behind}>what stands behind</T>
      <Stage><Ln x1={900} y1={500} x2={1110} y2={500} p={behind} color={STONE} dash="6 8" /></Stage>
    </>
  );
};

const S03: React.FC<{ a: number }> = ({ a }) => {
  const { t } = useS();
  return (
    <>
      <T y={470} size={58} italic o={ramp(t, a + 0.2, 0.8)}>“There is a bird out there …”</T>
      <T y={580} size={26} caps color={GOLD} o={ramp(t, a + 1.2, 0.8)}>the second thought</T>
    </>
  );
};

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
  const { c, r, t } = useS();
  return (
    <>
      <T y={380} size={24} caps color={GOLD} o={ramp(t, a + 0.3, 0.7)}>a chat with Soh Wei Yu · 2020</T>
      <Big text="Appearances are not phenomena." at={c("Appearances are not phenomena")} top={455} size={84} />
      <T y={650} size={30} caps color={STONE} o={r("Here is why I said it")}>why · and what follows</T>
    </>
  );
};

const S06: React.FC<{ a: number }> = ({ a }) => {
  const { c, r } = useS();
  return (
    <>
      <EditorialHeader eyebrow="the two words" title="Appearance" at={a + 0.2} />
      <Lines y={480} size={64} end={c("An appearance is not yet a claim") - 0.3} items={[
        { at: c("By appearance, I mean what is met"), text: "what is met", italic: true, color: GOLD_BRIGHT },
        { at: c("This colour"), text: "this sound · this colour" },
        { at: c("This ache"), text: "this ache" },
        { at: c("This thought"), text: "this thought" },
      ]} />
      <T y={560} size={44} italic o={r("An appearance is not yet a claim")}>not yet a claim about anything</T>
    </>
  );
};

const S07: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  const left = r("the early systems of analysis"), right = r("In the Middle Way, a phenomenon is simply whatever can be known");
  return (
    <>
      <EditorialHeader eyebrow="phenomenon · dharma" title="Two senses, opposite directions" at={a + 0.2} />
      <DiagramNode x={600} y={470} w={560} title="Abhidharma" sub="what bears its own mark" opacity={left} />
      <T x={600} y={640} w={560} size={30} italic color={STONE} o={r("were taken as what is finally there")}>taken as what is finally there</T>
      <DiagramNode x={1320} y={470} w={560} title="Middle Way" sub="whatever can be known" opacity={right} accent={CELADON} />
      <T x={1320} y={640} w={560} size={30} italic color={GOLD_BRIGHT} o={r("And every one of them is empty")}>and every one of them empty</T>
      <T y={760} size={24} caps color={STONE} o={r("nothing is not empty")}>nothing arisen except in dependence · nothing not empty</T>
    </>
  );
};

const S08: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T x={600} y={420} w={680} size={38} italic o={ramp(t, a + 0.2, 0.7)}>“phenomena are vivid appearances, completely unfindable”</T>
      <T x={600} y={540} w={680} size={22} caps color={STONE} o={ramp(t, a + 0.8, 0.7)}>the book · Middle Way sense</T>
      <T x={1320} y={420} w={680} size={38} italic o={ramp(t, a + 1.4, 0.7)}>“Appearances are not phenomena”</T>
      <T x={1320} y={540} w={680} size={22} caps color={STONE} o={ramp(t, a + 1.8, 0.7)}>2020 · Abhidharma sense</T>
      <T y={700} size={44} italic color={GOLD_BRIGHT} o={r("The word does a different job in each")}>no contradiction: one word, two jobs</T>
    </>
  );
};

const S09: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  const apart = r("They come apart only", 1.2);
  return (
    <>
      <DiagramNode x={960 - 230 * apart} y={460} w={380} title="appearance" sub="what is met" opacity={ramp(t, a + 0.2, 0.7)} />
      <DiagramNode x={960 + 230 * apart} y={460} w={380} title="phenomenon" sub={apart > 0.5 ? "an entity with its own mark" : "whatever can be known"}
        opacity={ramp(t, a + 0.2, 0.7) * (1 - 0.5 * apart)} dimmed={apart > 0.5} strikeP={r("Appearances are never that", 1)} />
      <T y={300} size={40} italic o={1 - apart}>the same: vivid, singled out in dependence, not found</T>
      <T y={650} size={26} caps color={STONE} o={apart}>only in the Abhidharma sense do they come apart</T>
    </>
  );
};

const S10: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <Rings x={700} y={500} n={4} o={ramp(t, a + 0.2, 0.8)} />
      <Ghost x={1300} y={500} w={340} h={180} label="something behind?" o={r("the appearance of something standing behind it")} />
      <T y={240} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.7)}>the real question</T>
    </>
  );
};

const S11: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  return (
    <>
      <EditorialHeader eyebrow="what the usual picture gets right" title="Four true points" at={a + 0.2} />
      <T y={400} size={38} o={r("Appearances can mislead")}>appearances can mislead · a rope seen as a snake</T>
      <T y={480} size={38} o={r("We agree with one another")}>we agree · two people see one river</T>
      <T y={560} size={38} o={r("What appears is not up to us")}>what appears is not up to us</T>
      <T y={640} size={38} o={r("And appearings have causes and effects")}>appearings have causes and effects</T>
      <T y={760} size={30} italic color={GOLD_BRIGHT} o={r("whether any of this needs a thing")}>do they need a thing behind?</T>
    </>
  );
};

const S12: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  const cards = [
    { ph: "Predictive processing says", t: "Predictive processing", s: "no raw picture first" },
    { ph: "The famous photograph of a dress", t: "The dress", s: "no colour sitting in the image" },
    { ph: "A gorilla can walk through", t: "The gorilla", s: "unattended, unseen" },
    { ph: "for the physicist Niels Bohr", t: "Bohr's phenomenon", s: "the whole arrangement" },
  ];
  return (
    <>
      <EditorialHeader eyebrow="the science" title="Support and contrast, not proof" at={a + 0.2} />
      {cards.map((k, i) => <DiagramNode key={i} x={330 + i * 420} y={500} w={370} title={k.t} sub={k.s} opacity={r(k.ph)} />)}
    </>
  );
};

const S13: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  const kept = [
    { ph: "A brain doing the guessing", t: "a brain behind" },
    { ph: "The pixels as the true colour", t: "the true pixels" },
    { ph: "The gorilla really there", t: "the gorilla really there" },
    { ph: "The apparatus outside", t: "the apparatus outside" },
  ];
  const s = r("They appear too", 1.0);
  return (
    <>
      <T y={260} size={40} italic o={ramp(t, a + 0.2, 0.7)}>each fits · each keeps something on its own side</T>
      {kept.map((k, i) => <Ghost key={i} x={330 + i * 420} y={500} w={360} h={150} label={k.t} o={r(k.ph)} strike={s} />)}
      <T y={700} size={36} italic color={GOLD_BRIGHT} o={s}>they appear too, singled out in dependence</T>
    </>
  );
};

const MYTHS = ["the surface of a hidden thing", "raw data underneath", "appearances are mind", "the end of appearing", "empty means flimsy"];
const S14: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  return (
    <>
      <EditorialHeader eyebrow="five misreadings" title="Each starts true, adds what is not found, and changes the path" at={a + 0.2} />
      {MYTHS.map((m, i) => <Ghost key={i} x={290 + i * 335} y={500} w={300} h={150} label={`${i + 1} · ${m}`} o={r("Now the five ways the relation is misread", 0.6 + i * 0.35)} size={21} />)}
      <T y={700} size={28} caps color={STONE} o={r("And each one changes the path")}>and each one changes the path</T>
    </>
  );
};

const S15: React.FC<{ a: number }> = ({ a }) => {
  const { r, bt } = useS();
  return (
    <>
      <EditorialHeader eyebrow="misreading one" title="The surface of a hidden thing" at={a + 0.2} />
      <Ghost x={960} y={410} w={380} h={130} label="the thing in itself" o={bt("Look for it", "The old example is one bowl of liquid") + r("The old example is one bowl of liquid") * 0.5} />
      <Stage o={r("The old example is one bowl of liquid")}>
        <path d="M 860 560 Q 960 660 1060 560 Z" fill="rgba(143,175,184,0.18)" stroke={CELADON} strokeWidth={2.5} />
      </Stage>
      <T x={520} y={700} w={460} size={34} italic o={r("Water to a human")}>water, to a human</T>
      <T x={960} y={760} w={460} size={34} italic o={r("Pus and blood to a hungry ghost")}>pus and blood, to a hungry ghost</T>
      <T x={1400} y={700} w={460} size={34} italic o={r("A home to a fish")}>a home, to a fish</T>
    </>
  );
};

const S16: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  const wide = r("Imagine a fly", 1.4), none = r("Imagine a creature", 1.4);
  return (
    <>
      <EditorialHeader eyebrow="even the edge" title="Not a given fact" at={a + 0.2} />
      <Stage>
        {[760, 1160].map((x, i) => (
          <g key={i} opacity={1 - none}>
            <circle cx={x} cy={420} r={34} fill="none" stroke={PARCHMENT} strokeWidth={2.4} />
            <path d={`M ${x - 60} 620 Q ${x} 440 ${x + 60} 620 Z`} fill="none" stroke={PARCHMENT} strokeWidth={2.4} />
            <ellipse cx={x} cy={520} rx={110 + 120 * wide} ry={150 + 60 * wide} fill="none" stroke={GOLD} strokeWidth={1.5} strokeDasharray="5 7" opacity={wide} />
          </g>
        ))}
        <ellipse cx={960} cy={520} rx={600} ry={260} fill="rgba(201,169,110,0.06)" stroke={GOLD} strokeWidth={1.2} opacity={none * (0.6 + 0.2 * Math.sin(t))} />
      </Stage>
      <T y={760} size={30} caps color={STONE} o={between(t, 0, 1e6) * wide * (1 - none)}>for the fly: the edge between two people is not there</T>
      <T y={760} size={30} caps color={STONE} o={r("the solid object we take as undeniably there")}>for another creature: no solid object at all</T>
    </>
  );
};

const S17: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <Ghost x={960} y={330} w={460} h={120} label="neutral stuff beneath" o={ramp(t, a + 0.2, 0.7)} strike={r("A neutral stuff beneath appearances", 1)} />
      <T y={470} size={36} italic o={r("A neutral stuff beneath appearances")}>the old belief, in disguise</T>
      <DiagramNode x={520} y={620} w={320} title="the object seen" opacity={r("are designated together")} />
      <DiagramNode x={960} y={620} w={320} title="the one looking" opacity={r("are designated together", 0.9)} />
      <DiagramNode x={1400} y={620} w={320} title="the channel" opacity={r("are designated together", 1.2)} />
      <T y={770} size={26} caps color={GOLD} o={r("are designated together", 1.4)}>designated together</T>
    </>
  );
};

const S18: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  const p = r("practice becomes a search for a truer layer", 3);
  return (
    <>
      <T y={260} size={26} caps color={GOLD} o={ramp(t, a + 0.2, 0.7)}>what it does to the path</T>
      <Stage>
        {[0, 1, 2, 3, 4].map((i) => <Ln key={i} x1={560} y1={380 + i * 80} x2={1360} y2={380 + i * 80} p={ramp(p * 5, i, 1)} color={STONE} dash="8 10" o={0.7 - i * 0.1} />)}
      </Stage>
      <T y={540} size={46} italic o={r("practice becomes a search for a truer layer")}>a search for a truer layer</T>
      <T y={780} size={36} italic color={GOLD_BRIGHT} o={r("That search never ends")}>that search never ends</T>
    </>
  );
};

const S19: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  return (
    <>
      <EditorialHeader eyebrow="misreading two" title="Raw data under the thing" at={a + 0.2} />
      <DiagramNode x={960} y={400} w={460} title="the thing" sub="built on top" opacity={r("First come bare colours and sounds")} dimmed />
      <Ghost x={960} y={590} w={560} h={120} label="bare colours and sounds · the floor" o={r("First come bare colours and sounds", 1)} strike={r("There is no bare appearance underneath", 1)} />
      <T y={760} size={42} italic color={GOLD_BRIGHT} o={r("The appearing itself is the designation")}>the appearing itself is the designation</T>
    </>
  );
};

const S20: React.FC<{ a: number }> = ({ a }) => {
  const { r, c } = useS();
  return (
    <>
      <EditorialHeader eyebrow="designation" title="Not naming: singling out" at={a + 0.2} />
      <Lines y={500} size={56} end={c("Here two things must be kept apart") - 0.3} items={[
        { at: c("It is singling out"), text: "this, picked out as “this”", italic: true },
        { at: c("A baby does it"), text: "a baby does it" },
        { at: c("A bird does it"), text: "a bird does it" },
        { at: c("So nothing appears undesignated"), text: "nothing appears undesignated", italic: true, color: GOLD_BRIGHT },
      ]} />
      <T y={700} size={24} caps color={STONE} o={r("A baby does it")}>long before any word</T>
    </>
  );
};

const S21: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  return (
    <>
      <EditorialHeader eyebrow="keep these apart" title="Singling out · innate grasping" at={a + 0.2} />
      <DiagramNode x={600} y={460} w={520} title="Singling out" sub="how anything appears · stays at buddhahood" opacity={r("Singling out is how anything appears")} accent={CELADON} />
      <DiagramNode x={1320} y={460} w={520} title="Innate grasping" sub="taking it as standing on its own" opacity={r("Innate grasping is the habit")}
        strikeP={r("Insight exhausts the grasping", 1)} />
      <T y={640} size={34} italic color={STONE} o={r("When words go quiet") * (1 - r("Insight exhausts the grasping"))}>silence is not freedom: the grasping runs before any word</T>
      <T y={700} size={40} italic color={GOLD_BRIGHT} o={r("It does not erase the singling out")}>insight exhausts the grasping, not the singling out</T>
    </>
  );
};

const S22: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={300} size={26} caps color={GOLD} o={ramp(t, a + 0.2, 0.7)}>what it does to the path</T>
      <Ghost x={960} y={500} w={520} h={140} label="pure perception, finally there" o={r("rest in pure perception")} strike={r("moved from the world into the senses", 1)} />
      <T y={700} size={38} italic o={r("moved from the world into the senses")}>the old dharma, moved into the senses</T>
    </>
  );
};

const S23: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  return (
    <>
      <EditorialHeader eyebrow="misreading three" title="Appearances are mind" at={a + 0.2} />
      <T y={330} size={30} caps color={STONE} o={r("This is a serious view")}>a serious view · a pointer for practice</T>
      <Ghost x={960} y={470} w={440} h={120} label="mind, the last substance" o={r("it makes mind the last substance")} strike={r("equally unfound on waking", 1)} />
      <T x={620} y={660} w={500} size={38} italic o={r("The dreamed mountain and the dreaming mind")}>the dreamed mountain</T>
      <T x={1300} y={660} w={500} size={38} italic o={r("The dreamed mountain and the dreaming mind", 1)}>the dreaming mind</T>
      <T y={760} size={28} caps color={GOLD} o={r("equally unfound on waking")}>equally unfound on waking</T>
    </>
  );
};

const S24: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={330} size={44} italic o={ramp(t, a + 0.2, 0.7)}>my own view leaned this way</T>
      <T y={410} size={30} caps color={STONE} o={r("It was a stage")}>a stage, not where I came to rest</T>
      <Ghost x={960} y={590} w={460} h={140} label="I AM · a witness behind" o={r("That was the I AM")} strike={r("A witness behind a passing world", 1.6)} />
    </>
  );
};

const S25: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  return (
    <>
      <EditorialHeader eyebrow="misreading four" title="The exhaustion of phenomena" at={a + 0.2} />
      <T y={360} size={30} caps color={STONE} o={r("speaks of a fourth vision")}>the fourth vision</T>
      <Ghost x={960} y={530} w={460} h={170} label="a blank · light with nothing in it" o={r("A blank")} strike={r("As I understand it, what is exhausted", 1)} />
    </>
  );
};

const S26: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  const gone = r("Not even the lights", 1.4);
  return (
    <>
      <T y={260} size={26} caps color={GOLD} o={ramp(t, a + 0.2, 0.7)}>what is exhausted</T>
      <T y={360} size={36} o={(1 - gone) * ramp(t, a + 0.4, 0.7)}>phenomena as entities</T>
      <T y={430} size={36} o={(1 - gone) * r("all inherent tendencies")}>all inherent tendencies</T>
      <T y={500} size={36} o={(1 - gone) * r("even the visionary lights")}>even the visionary lights</T>
      <Rings y={560} n={4} o={r("But appearing goes on")} />
      <T y={790} size={40} italic color={GOLD_BRIGHT} o={r("But appearing goes on")}>and appearing goes on</T>
    </>
  );
};

const S27: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={330} size={38} italic o={ramp(t, a + 0.2, 0.7)}>“a few years after anatta …”</T>
      <T y={430} size={34} italic color={STONE} o={r("I had no sense of objects and physicality")}>no sense of objects and physicality</T>
      <T y={530} size={44} italic o={r("So there is no seer")}>no seer · no seeing · nothing seen</T>
      <Rings y={660} n={3} o={r("And the bird still calls")} />
      <T y={800} size={30} caps color={GOLD} o={r("And the bird still calls")}>and the bird still calls</T>
    </>
  );
};

const S28: React.FC<{ a: number }> = ({ a }) => {
  const { c, r } = useS();
  return (
    <>
      <EditorialHeader eyebrow="exhaustion and suchness" title="Even emptiness is used up" at={a + 0.2} until={c("What remains is simply suchness") - 0.2} />
      <Ghost x={960} y={430} w={420} h={120} label="“emptiness” as one more thing" o={r("Then even the ideas")} strike={r("even emptiness is used up", 1)} />
      <Big text="Suchness." at={c("What remains is simply suchness")} top={470} size={110} color={GOLD_BRIGHT} />
      <T y={680} size={44} italic o={r("Just such as it is")}>just such as it is</T>
      <T y={760} size={28} caps color={STONE} o={r("That is buddhahood")}>that is buddhahood</T>
    </>
  );
};

const S29: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={360} size={42} italic o={ramp(t, a + 0.2, 0.7)}>then why call the ultimate an absence?</T>
      <Ghost x={960} y={520} w={380} h={120} label="a void left behind" o={r("Because the absence is not a void")} strike={r("Because the absence is not a void", 1.4)} />
      <T y={700} size={36} italic color={GOLD_BRIGHT} o={r("It only stops us turning")}>it only stops “such as it is” being made a given</T>
    </>
  );
};

const S30: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  const stop = r("the medicine is stopped", 1);
  return (
    <>
      <T y={260} size={26} caps color={GOLD} o={ramp(t, a + 0.2, 0.7)}>think of medicine</T>
      <Stage>
        <g transform="translate(960 450)" opacity={1 - 0.6 * stop}>
          <rect x={-120} y={-40} width={240} height={80} rx={40} fill="none" stroke={CELADON} strokeWidth={3} />
          <line x1={0} y1={-40} x2={0} y2={40} stroke={CELADON} strokeWidth={2} />
        </g>
      </Stage>
      <T y={580} size={36} italic o={stop}>the illness gone, the medicine stopped</T>
      <T y={660} size={30} caps color={STONE} o={r("No one looks for a")}>no “no-illness” left over</T>
      <T y={760} size={38} italic color={GOLD_BRIGHT} o={r("emptiness drops with what it cured")}>emptiness drops with what it cured</T>
    </>
  );
};

const S31: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T x={600} y={430} w={600} size={36} italic color={STONE} o={r("deep sleep would be nearer")}>deep sleep, nearer to freedom?</T>
      <T x={1320} y={430} w={640} size={36} italic o={r("a buddha walking from village to village")}>a buddha walking, village to village</T>
      <T y={600} size={46} italic o={r("The appearances do not cease")}>the appearances do not cease</T>
      <T y={690} size={46} italic color={GOLD_BRIGHT} o={r("The elaboration does")}>the elaboration does</T>
      <T y={300} size={26} caps color={GOLD} o={ramp(t, a + 0.2, 0.7)}>if freedom were the end of appearing</T>
    </>
  );
};

const S32: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  return (
    <>
      <EditorialHeader eyebrow="misreading five" title="Empty means flimsy" at={a + 0.2} />
      <T y={420} size={40} italic o={r("But empty appearances can be as vivid")}>as vivid and solid in their working as anything</T>
      <T y={520} size={36} o={r("A car is empty")}>a car is empty · the injury is fully valid and functioning</T>
      <T y={660} size={44} italic color={GOLD_BRIGHT} o={r("It is the way appearance is")}>emptiness is the way appearance is</T>
    </>
  );
};

const S33: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={300} size={26} caps color={GOLD} o={ramp(t, a + 0.2, 0.7)}>what it does to the path</T>
      <Ghost x={960} y={470} w={460} h={130} label="“only an appearance”" o={r("Calling a hurt only an appearance")} strike={r("A hurt that appears is a hurt", 1)} />
      <T y={660} size={50} italic o={r("A hurt that appears is a hurt")}>A hurt that appears is a hurt.</T>
    </>
  );
};

const S34: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <EditorialHeader eyebrow="appearing, singled out and not found" title="What an appearance is" at={a + 0.2} />
      <Rings y={500} n={4} o={r("Whatever is met, directly")} />
      <T x={500} y={420} w={420} size={26} caps color={CELADON} o={r("Singled out with this hearing")}>this hearing</T>
      <T x={1420} y={420} w={420} size={26} caps color={CELADON} o={r("Singled out with this hearing", 0.9)}>this air</T>
      <T x={960} y={780} w={420} size={26} caps color={CELADON} o={r("Singled out with this hearing", 1.2)}>this attention</T>
      <T y={300} size={40} italic color={GOLD_BRIGHT} o={r("Looked for, not found")}>vivid · singled out in dependence · not found</T>
    </>
  );
};

const S35: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={280} size={44} italic o={ramp(t, a + 0.2, 0.7)}>direct perception? partly</T>
      <Ghost x={480} y={500} w={400} h={130} label="a perceiver meeting an object" o={r("But not a perceiver meeting an object")} strike={r("Not the senses only", 0.8)} />
      <Ghost x={960} y={500} w={400} h={130} label="the senses only" o={r("Not the senses only")} strike={r("And not a bare perception", 0.8)} />
      <Ghost x={1440} y={500} w={400} h={130} label="a bare perception under concepts" o={r("And not a bare perception")} strike={r("Direct is not infallible either", 0.8)} />
      <T y={700} size={40} italic color={GOLD_BRIGHT} o={r("Direct is not infallible either")}>direct is not infallible</T>
    </>
  );
};

const S36: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  const torch = r("Turn on a torch", 1);
  return (
    <>
      <EditorialHeader eyebrow="three checks" title="Telling them apart, with nothing behind" at={a + 0.2} />
      <T y={330} size={30} o={r("Is it known to ordinary seeing")}>1 · known to ordinary seeing</T>
      <T y={390} size={30} o={r("Is it overturned by a sounder seeing")}>2 · not overturned by a sounder seeing</T>
      <T y={450} size={30} o={r("Is it undermined when you search")}>3 · not undermined when you search for its own nature</T>
      <Stage o={r("In dim light the snake passes")}>
        <path d="M 640 640 C 720 580, 800 700, 880 640 S 1040 580, 1120 640 S 1240 700, 1290 640" fill="none" stroke={torch > 0.5 ? STONE : TERRA} strokeWidth={6} strokeLinecap="round" />
        <circle cx={1300} cy={640} r={120 * torch} fill="rgba(234,216,177,0.10)" />
      </Stage>
      <T y={740} size={30} caps color={STONE} o={between(t, 0, 1e6) * r("In dim light the snake passes") * (1 - torch)}>a snake · passes the first check</T>
      <T y={740} size={30} caps color={GOLD} o={torch * (1 - r("The rope passes all three"))}>a torch · it fails the second</T>
      <T y={740} size={30} caps color={GOLD_BRIGHT} o={r("The rope passes all three")}>the rope passes all three</T>
    </>
  );
};

const S37: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={400} size={40} italic o={ramp(t, a + 0.2, 0.7)}>agreement from shared conditions, not a bedrock</T>
      <T y={500} size={40} italic o={r("And empty things act on empty things")}>empty things act on empty things</T>
      <T y={640} size={46} italic color={GOLD_BRIGHT} o={r("Nothing that worked is lost")}>Nothing that worked is lost.</T>
    </>
  );
};

const S38: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  return (
    <>
      <EditorialHeader eyebrow="the masters" title="Candrakīrti" at={a + 0.2} />
      <T y={400} size={42} italic o={r("two natures of one thing")}>two natures of one thing, by two ways of seeing</T>
      <T y={480} size={30} caps color={STONE} o={r("two natures of one thing", 1.2)}>not a surface and a thing behind</T>
      <T y={600} size={38} italic o={r("things still appear and work like reflections")}>free of ignorance, things still appear and work, like reflections</T>
      <T y={700} size={40} italic color={GOLD_BRIGHT} o={r("He calls it mere convention")}>mere convention</T>
    </>
  );
};

const S39: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={300} size={26} caps color={GOLD} o={ramp(t, a + 0.1, 0.7)}>Tsongkhapa</T>
      <T y={370} size={36} italic o={ramp(t, a + 0.3, 0.7)}>while dependence and emptiness seem separate, no realisation</T>
      <T y={500} size={26} caps color={GOLD} o={r("says only what is dependent can appear")}>Mipham</T>
      <T y={570} size={36} italic o={r("says only what is dependent can appear")}>only what is dependent can appear · appearance and emptiness inseparable</T>
      <T y={690} size={28} caps color={STONE} o={r("I am closest to him in final view")}>closest in final view · I part on his logic texts</T>
    </>
  );
};

const S40: React.FC<{ a: number }> = ({ a }) => {
  const { c, r, t } = useS();
  return (
    <>
      <T y={330} size={26} caps color={GOLD} o={ramp(t, a + 0.2, 0.7)}>the Buddha, to Bāhiya</T>
      <Big text="In the seen, merely the seen." at={c("there will be merely the seen")} top={430} size={78} />
      <T y={640} size={30} caps color={STONE} o={r("And the seen is not taken away")}>nothing behind · no seer before · the seen not taken away</T>
    </>
  );
};

const S41: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={280} size={24} caps color={GOLD} o={ramp(t, a + 0.1, 0.7)}>Longchenpa</T>
      <T y={340} size={36} italic o={ramp(t, a + 0.3, 0.7)}>from the very moment things appear, they lack support</T>
      <T y={440} size={24} caps color={GOLD} o={r("says that to carry the self forward")}>Dōgen</T>
      <T y={500} size={34} italic o={r("That the myriad things come forth")}>the myriad things come forth and illuminate the self</T>
      <T y={600} size={24} caps color={GOLD} o={r("speaks of principle and things without obstruction")}>Huayan</T>
      <T y={660} size={34} italic o={r("I read its principle as emptiness")}>principle read as emptiness</T>
      <T y={740} size={28} caps color={STONE} o={r("Not water beneath the waves")}>not water beneath the waves · not gold beneath the lion</T>
    </>
  );
};

const S42: React.FC<{ a: number }> = ({ a }) => {
  const { r, c } = useS();
  return (
    <>
      <EditorialHeader eyebrow="two cautions" title="From experience" at={a + 0.2} />
      <Ghost x={600} y={470} w={480} h={140} label="a slogan to stay above things" o={r("Do not turn the line into a slogan")} strike={r("and the person you hurt is hurt", 1)} />
      <T x={600} y={620} w={520} size={30} italic o={r("and the person you hurt is hurt")}>the person you hurt is hurt</T>
      <Ghost x={1320} y={470} w={480} h={140} label="appearing as the new floor" o={r("And do not make appearing itself the new floor")} strike={r("Appearing too is singled out", 1)} />
      <Lines y={720} size={30} end={c("Appearing too is singled out") - 0.2} items={[
        { at: c("Pure presence"), text: "pure presence" }, { at: c("Bare sensation"), text: "bare sensation" }, { at: c("The vivid now"), text: "the vivid now" },
            ]} />
      <T x={1320} y={620} w={520} size={30} italic o={r("Appearing too is singled out")}>appearing too: singled out, not found</T>
    </>
  );
};

const S43: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <Rings y={460} o={ramp(t, a + 0.2, 1)} />
      <T y={760} size={30} caps color={STONE} o={r("Nothing has changed in the sound")}>nothing has changed in the sound</T>
      <T y={230} size={34} italic color={GOLD_BRIGHT} o={r("What is gone is the second thought")}>what is gone is the second thought</T>
    </>
  );
};

const S44: React.FC<{ a: number }> = ({ a }) => {
  const { c, r, t } = useS();
  return (
    <>
      <T y={330} size={40} italic o={ramp(t, a + 0.2, 0.7)}>not that appearing stops</T>
      <Big text="Nothing that appears was ever a thing." at={c("Only that nothing that appears was ever a thing")} top={420} size={62} />
      <Rings y={650} n={3} o={r("There is the sound")} />
      <T y={800} size={34} italic color={GOLD_BRIGHT} o={r("There is the sound")}>the sound, just such as it is</T>
    </>
  );
};

type SceneDef = { ph: string; lead?: number; C: React.FC<{ a: number }>; tr?: "dissolve" | "rack" | "dip" };
const SCENES: SceneDef[] = [
  { ph: "A bird calls outside the window", lead: 0.4, C: S01 },
  { ph: "Then a second thought comes", C: S02 as React.FC<{ a: number }> },
  { ph: "That second thought is what", C: S03, tr: "rack" },
  { ph: "I am John Tan", C: S04, tr: "dip" },
  { ph: "I put my answer in four words", C: S05 },
  { ph: "First, the two words", C: S06, tr: "dip" },
  { ph: "The word phenomenon is harder", C: S07 },
  { ph: "In one of my books I wrote", C: S08, tr: "rack" },
  { ph: "In the Middle Way sense, a phenomenon and an appearance are the same", C: S09 },
  { ph: "So the real question is a third one", C: S10, tr: "rack" },
  { ph: "The usual picture gets some things right", C: S11, tr: "dip" },
  { ph: "The science is interesting here", C: S12, tr: "dip" },
  { ph: "Each finding fits", C: S13 },
  { ph: "Now the five ways the relation is misread", C: S14, tr: "dip" },
  { ph: "The first is the surface of a hidden thing", C: S15 },
  { ph: "Even the edge of an object is not given", C: S16, tr: "rack" },
  { ph: "And if the thing behind has no features at all", C: S17 },
  { ph: "practice becomes a search for a truer layer", C: S18, tr: "rack" },
  { ph: "The second is the opposite picture", C: S19, tr: "dip" },
  { ph: "Designation, as I use the word, is not naming", C: S20 },
  { ph: "Here two things must be kept apart", C: S21, tr: "rack" },
  { ph: "If bare appearance is the floor", C: S22 },
  { ph: "The third is that appearances are mind", C: S23, tr: "dip" },
  { ph: "For a while my own view leaned this way", C: S24, tr: "rack" },
  { ph: "The fourth is the one my", C: S25, tr: "dip" },
  { ph: "As I understand it, what is exhausted", C: S26 },
  { ph: "In that same chat I said", C: S27, tr: "rack" },
  { ph: "Only when entities and innate grasping", C: S28, tr: "dip" },
  { ph: "You might ask", C: S29 },
  { ph: "Think of medicine", C: S30, tr: "rack" },
  { ph: "If freedom were the end of appearing", C: S31 },
  { ph: "The fifth is that empty means flimsy", C: S32, tr: "dip" },
  { ph: "If empty means flimsy", C: S33, tr: "rack" },
  { ph: "So, what is an appearance", C: S34, tr: "dip" },
  { ph: "Is that direct perception", C: S35 },
  { ph: "So how do we tell them apart", C: S36, tr: "rack" },
  { ph: "Agreement comes from shared conditions", C: S37 },
  { ph: "The great masters say this too", C: S38, tr: "dip" },
  { ph: "says that as long as appearing", C: S39 },
  { ph: "The Buddha told", C: S40, tr: "rack" },
  { ph: "says that from the very moment", C: S41 },
  { ph: "Two cautions", C: S42, tr: "dip" },
  { ph: "The bird calls again", C: S43, tr: "dip" },
  { ph: "That is what I meant", C: S44, tr: "rack" },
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
