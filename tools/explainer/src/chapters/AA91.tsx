// After Anatta video: Not Built, Not Born: Dependent Arising as Non-Arising, revised to match the article with Step 8, the taste (AA91).
// `style: cinema`. (Script: new-documents/after-anatta/aa91-not-built-not-born-script.md; approved by the owner
// 2026-12-30: "Approved the script".) Replaces AA89, which narrates the 37-page version of 29 Dec.
// Stance: by the article's own rule, "draw, then undo the drawing". What is designated (a snapshot, a name, a
// condition, the mere-I) is drawn with dashed edges and never crossed. What is reified (the self-standing tree, its
// absence, the crossing, the contact, the core, the thread, a block that was there first, pages above and below the
// glass, conditions as solid factors, a carrier, a hidden world, a law backstage, Presence or Awareness as a floor,
// something more solid behind convention) is drawn with solid edges only to be crossed. Nothing is drawn as a ground,
// and no web, flow, Awareness, luminous clarity or emptiness is left standing as what is finally there.
// Cue phrases avoid the respelled names (Nāgārjuna, Dōgen) and numbers.
import React from "react";
import { AbsoluteFill } from "remotion";
import {
  ANTIQUE_GOLD as GOLD, CELADON, CinemaBackdrop, CinemaScene, DiagramNode, DustMotes, EditorialHeader, EditorialReveal,
  GOLD_BRIGHT, PARCHMENT, SANS, SERIF, STONE, TERRA, between, ramp, rand, useCue, useT,
} from "../lib";

export const PHRASES = [
  "Plant an acorn",
  "Twenty years later",
  "The mind says at once",
  "there was no tree",
  "Now there is a tree",
  "One day there will be no tree",
  "It feels like a plain report",
  "A thing was non-existent",
  "Then it was born",
  "Then it ceased",
  "Where does that idea come from",
  "No one has ever seen a non-existence",
  "I am John Tan",
  "This is not a side question",
  "I was born",
  "I am the same person",
  "I will die",
  "The first sentence is a claim of production",
  "The second, of identity and continuity",
  "The third, of cessation",
  "If I have never examined",
  "Root Verses on the Middle Way",
  "Production, connection, identity, continuity",
  "But the verses do not stop to show",
  "So I begin there",
  "The idea is made in four moves",
  "Move one",
  "much appears in that field",
  "A coat splitting",
  "A root tip",
  "A pale shoot",
  "with soil, rain, air and light",
  "two are picked out",
  "Seed",
  "Tree",
  "It is like taking two snapshots",
  "A snapshot is still",
  "It has an edge",
  "It leaves out everything",
  "More importantly",
  "An eye built otherwise",
  "This is designation",
  "no one could plant an orchard",
  "Move two",
  "what I do not notice doing",
  "the snapshot is taken for the field",
  "there from its own side",
  "something over and above roots",
  "This is reifying",
  "It is how an existent is made",
  "Carved out from what",
  "From vivid appearing",
  "is not anything at all",
  "I do not mean that nothing appears",
  "Colour, sound and touch are plain and bright",
  "there is no block that was there first",
  "to what is carved out is a habit",
  "It is never necessary for any explanation",
  "Patterns, conditions, theories",
  "This is why the two truths are important",
  "if there is no thinghood",
  "Conventionally designated",
  "Ultimately empty",
  "the two truths are not recited",
  "They do the work that thinghood was asked to do",
  "Move three",
  "What was in the field twenty years ago",
  "Not a blank",
  "What will be there when the oak has fallen",
  "Not a blank either",
  "these are read as the tree's non-existence",
  "A tree-shaped hole",
  "thrown backward to before the planting",
  "and forward to after the fall",
  "Non-existence is not something found",
  "It is the existent, negated",
  "If an existing thing is not established",
  "Move four",
  "Its non-existence, and its existence",
  "The mind needs a passage",
  "So the tree came into existence",
  "In between, it stays",
  "Later it goes out of existence",
  "No one observed these crossings",
  "They are required by the two states",
  "Recall from move three",
  "Between no tree and tree there is no blank",
  "There are countless events",
  "The crossing is a short cut",
  "One line drawn from the first snapshot",
  "Lay the two snapshots side by side",
  "In the first there is an acorn",
  "In the second there is a tree",
  "A still picture cannot show growing",
  "not there, then there",
  "From nothing, something",
  "The mistake is one step earlier",
  "And what happened between the two snapshots",
  "Countless minute events and conditions",
  "At none of them does a tree step in",
  "A comparison helps here",
  "It is a small blue square",
  "It hides the circuits and the voltages",
  "A designation is like that icon",
  "Simple, stable, usable",
  "The mistake is to believe",
  "Here I part from Hoffman",
  "He keeps a hidden world behind the icons",
  "A non-substantialist does not need it",
  "It works by depending",
  "There is no last screen behind the screens",
  "Another example",
  "It seems there are many pages",
  "Something above, something below",
  "But is there",
  "No page lies above the glass",
  "What shows is drawn afresh each moment",
  "With the tree, what is not showing",
  "It is the same move",
  "We will not be used to this view",
  "there never was any thinghood",
  "I call this the turning point",
  "It is the release of the need",
  "The same pattern makes",
  "There is ice in my hand",
  "three are singled out",
  "Ice, hand, cold",
  "Then the singling out is forgotten",
  "So a gap opens between them",
  "So the mind repairs the gap it made",
  "The cold passes from the ice to the hand",
  "The two interact",
  "When there are many things",
  "The repair leaves the separate things",
  "That is why interconnection can feel profound",
  "and change nothing at the root",
  "Identity is made the same way",
  "A sprout, a sapling, an oak",
  "One name is used for all of them",
  "Then the naming is forgotten",
  "One name is taken to mark one thing",
  "So a core appears",
  "Said of me",
  "share a name",
  "So there seems to be one me behind both",
  "And continuity",
  "Seed, then sprout",
  "Yesterday, then today",
  "like the frames on a strip of film",
  "Now there is a break between them",
  "So the mind supplies a thread",
  "A stream, a substance, a traveller",
  "A crossing, a contact, a core, a thread",
  "And each join can be improved",
  "Many conditions in place of one cause",
  "A web in place of contact",
  "A stream in place of a soul",
  "These feel like progress",
  "Notice what the mind keeps doing",
  "something concrete in order to explain",
  "That something was never found",
  "it was never needed",
  "the dependent designation of vivid happening",
  "lacks any essence at all",
  "This proves sufficient again and again",
  "all knots will untie",
  "No concepts or symbols need to be dropped",
  "Is the fault, then, in concepts",
  "Singling out and naming is move one",
  "The confusion is the reifying",
  "And the reifying is not a thought",
  "It is how things show up before I think anything",
  "So a quiet, wordless mind does not end it",
  "What ends it is seeing",
  "The concepts stay, and work",
  "What ends is the reifying",
  "Now the verses can be read",
  "the logic we build on self-standing things",
  "He is not refuting the vivid happening",
  "Strike a match and there is a flame",
  "His way is to examine the flame",
  "We say that it was not there before",
  "But what exactly is this flame",
  "He examines every possible way",
  "From itself",
  "Then it was already there",
  "From another",
  "nothing in the match points to the flame",
  "So being other gives no reason",
  "From both",
  "Without a cause",
  "Then anything could come from anything",
  "Why examine every possibility",
  "if one is left open",
  "The explanation changes",
  "there is nowhere left for that assumption to retreat",
  "The problem was not an unexplained crossing",
  "It was the reification of what needed to cross",
  "What remains is not the denial of the flame",
  "was ever there to be produced",
  "And the conditions",
  "Strip, match head and air",
  "only with the flame",
  "a condition is a convention",
  "It is a name given to explain",
  "It is the same with hearing",
  "There is no hearer without hearing and sound",
  "and no sound heard without hearing",
  "The names still work",
  "This matters more than it looks",
  "to leave the conditions standing as solid factors",
  "That only moves the own-nature",
  "Everything is empty, except the conditions",
  "The verses close that retreat",
  "A wet match still does not light",
  "What is denied is that being a condition",
  "Then he asks the same of ceasing",
  "The match goes out",
  "Did a something step out of existence",
  "His line is the centre of it",
  "Annihilation needs a victim",
  "none is found that could be destroyed",
  "Non-arising does not mean that nothing appears",
  "a hidden Unborn behind appearances",
  "It removes the supposed self-standing thing",
  "and puts nothing in its place",
  "These verses can be cryptic",
  "If you feel puzzled by them",
  "I was too",
  "One has to return to the verses",
  "Gradually",
  "And what does this mean in direct experience",
  "Listen to one sound now",
  "Where exactly is it",
  "What is it made of",
  "Could it ring without the ear",
  "The sound stays bright",
  "Only hearing, vivid and complete",
  "Vivid, and not found",
  "When production gives way",
  "Contact needs two",
  "So where is the otherness",
  "Take a cup and a plate",
  "a fact sitting inside the cup",
  "Now take the plate away entirely",
  "Other than what",
  "The cup's otherness depends on the plate",
  "The two are already tied together",
  "And this does not make all things One",
  "is only said against",
  "sameness goes with it",
  "So one thing is not a meeting",
  "And two sealed things leave a gap",
  "The things, the connecting, and the one who connects",
  "none of the three is found",
  "Not even a web",
  "My hand does touch the table",
  "What is not found is the picture underneath",
  "Sealed units, with a bridge between them",
  "Strike a bell softly",
  "Strike it hard",
  "A cracked bell",
  "With this, that",
  "Nothing is handed across",
  "This and that are designated",
  "There are no two parts",
  "Each is one whole sounding",
  "Now the hardest case again",
  "A few grams of acorn",
  "and ten tons of oak",
  "How come a seed can become a tree",
  "opponents threw this at him",
  "If nothing is truly produced",
  "He turns it straight back",
  "If things had their own nature",
  "fixed like an anvil",
  "Take it slowly",
  "Suppose that were so of the acorn",
  "Then water could lie against it",
  "Warmth could surround it",
  "It would stay exactly that seed",
  "Now watch the acorn",
  "Dry, it is hard and closed",
  "In wet soil it takes in water and swells",
  "It was what the acorn is with dry air",
  "With water, it is something else",
  "With light and air, the leaf builds wood",
  "At every stage",
  "That is all",
  "Ice melts in the hand",
  "It is solid with cold",
  "So empty, and able to grow, are one fact",
  "Emptiness is not a force",
  "It is only that nothing in the seed stops",
  "And the same conditions give the same result",
  "and never a cat",
  "This is not about trees",
  "If suffering existed by its own nature",
  "is why suffering can end",
  "Then the mind falls back once more",
  "Just one unbroken flow",
  "And I am that flow",
  "presses the one join",
  "If the last moment has wholly ceased",
  "If it has not ceased",
  "A stream made of self-standing moments",
  "only thinner, and more of them",
  "says the same with one image",
  "Nevertheless, we should not take the view",
  "No hidden carrier travels",
  "So how does continuity come about",
  "It needs a designation",
  "Link sprout, sapling and canopy",
  "Link yesterday's promise",
  "that is how the mere-I comes about",
  "The person, designated on body and mind",
  "That sentence can be heard two ways",
  "One keeps solid moments",
  "It ends in no one at all",
  "The other puts a carrier underneath",
  "It ends in the one who never dies",
  "Neither is needed",
  "The events are designated",
  "And all of them function",
  "The mere-I remembers yesterday",
  "Then what is it that is reborn",
  "The question looks for a carrier",
  "needs no bridge",
  "A bridge is needed only when",
  "To ask what carries over",
  "When it is seen that essence was never needed",
  "Dependent designations",
  "Vivid appearances of regularities and patterns",
  "And emptiness",
  "The regularities are not softened",
  "Fire burns",
  "A dropped stone falls",
  "But no law is found standing backstage",
  "And Awareness is no exception",
  "Presence was that floor for me",
  "But an Awareness that is other than what it knows",
  "And one that is not other",
  "Not even emptiness is a floor",
  "What I refute is Awareness taken as a ground",
  "I do not refute luminous clarity",
  "It is the vivid appearing itself",
  "it is empty like everything else",
  "The taste is kept",
  "Only the floor is removed",
  "One more thing",
  "needs something more solid behind convention",
  "Look for that something",
  "So cause and effect",
  "all of it is there, and nowhere else",
  "Emptiness does not make convention weightless",
  "It leaves it everything",
  "So back to the three sentences",
  "The freedom of this view cannot be handed over",
  "one more picture to hold",
  "What can be shown is how our default view",
  "The first is cognitive",
  "It is how the world looks before I think anything",
  "The second is emotional",
  "there is something to get",
  "A me from its own side",
  "A core that stays the same",
  "Either that me is wiped out",
  "So there is terror",
  "Both need the same self-standing me",
  "That me is what is not found",
  "I do not want to make any of this cheap",
  "The body still fails",
  "People I love still die",
  "Non-arising takes away nothing that appears",
  "What is examined is only the entity",
  "and the entity that was supposed to survive",
  "The tradition states all this as twelve links",
  "With ignorance, formations",
  "That is how suffering comes about",
  "And the release runs the other way",
  "keeps every link",
  "What changes is how they are read",
  "Read with own-nature, the formula becomes a machine",
  "Twelve things in a row",
  "Release would mean breaking the machine",
  "I do not say the tradition teaches this",
  "Look again",
  "Contact is called the coming together of three",
  "But three self-standing things cannot meet",
  "Seeing is vivid, and no three are found",
  "Feeling is feeling only with contact",
  "The links are named with one another",
  "And ignorance is not a dark cause in the past",
  "It is the reifying, now",
  "So why can the chain be released at all",
  "if suffering existed by its own nature, it could not cease",
  "It can be released only because every link is empty",
  "When the reifying ends",
  "It has nothing to stand on",
  "Seeing and feeling go on",
  "What ends is the grasping, not the world",
  "One more step",
  "Hit a bell, and look for the sound",
  "It is vivid",
  "It is not in the bell",
  "arising and ceasing, coming and going",
  "They are not refuted one by one",
  "They do not get started",
  "The words stay",
  "a wet match does not light",
  "This is the two truths",
  "ultimately empty",
  "conventionally designated",
  "I see two modes of practice",
  "In the first, luminous clarity is in front",
  "In the second, the lack of essence is in front",
  "but it is secondary",
  "It is seen in how appearance can shift",
  "The difference matters for the path",
  "then concepts stand in the way",
  "the path becomes subtraction",
  "I thought so too at first",
  "If the lack of essence is in front",
  "nothing has to be removed",
  "A thing is picked out",
  "What ends is the reifying",
  "And a wordless perception is not a given either",
  "It depends on its conditions",
  "are not two layers",
  "They are finer than that",
  "There is no down",
  "Over time the taste evens out",
  "A thought is as essenceless as a sound",
  "Mind or matter",
  "Both are light",
  "there is a taste of unfathomable depth",
  "What has an essence has a bottom",
  "What has none has no bottom to reach",
  "Even this depth is a taste",
  "It is not a ground",
  "The acorn still grows",
  "The debt is still repaid",
  "The body still ages",
  "Not built",
  "Not born",
  "What, unborn, could cease",
];

// ---------------------------------------------------------------- small parts (as in AA88)
const INK = "#0d0f14";
const BLUE = "#3F6FC4";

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

/** A horizontal arrow (used only inside pictures that are later crossed). */
const Arrow: React.FC<{ x1: number; x2: number; y: number; p?: number; color?: string }> = ({ x1, x2, y, p = 1, color = STONE }) => p <= 0.002 ? null : (
  <>
    <Ln x1={x1} y1={y} x2={x2} y2={y} p={p} color={color} />
    {p > 0.9 && <polyline points={`${x2 - Math.sign(x2 - x1) * 16},${y - 10} ${x2},${y} ${x2 - Math.sign(x2 - x1) * 16},${y + 10}`} fill="none" stroke={color} strokeWidth={2} />}
  </>
);

/** A terracotta strike through a word centred at (x, y), width w (p 0..1). */
const Strike: React.FC<{ x: number; y: number; w: number; p: number }> = ({ x, y, w, p }) => p <= 0.002 ? null : (
  <line x1={x - w / 2} y1={y + 6} x2={x - w / 2 + w * p} y2={y + 6 - 10 * p} stroke={TERRA} strokeWidth={4} strokeLinecap="round" />
);

const Cross: React.FC<{ x: number; y: number; s?: number; p: number }> = ({ x, y, s = 34, p }) => p <= 0.002 ? null : (
  <>
    <line x1={x - s} y1={y - s} x2={x - s + 2 * s * Math.min(1, p * 2)} y2={y - s + 2 * s * Math.min(1, p * 2)} stroke={TERRA} strokeWidth={4} strokeLinecap="round" />
    {p > 0.5 && <line x1={x + s} y1={y - s} x2={x + s - 2 * s * (p * 2 - 1)} y2={y - s + 2 * s * (p * 2 - 1)} stroke={TERRA} strokeWidth={4} strokeLinecap="round" />}
  </>
);

/** A box. `dash` = something designated (dashed edge, never crossed). Solid = something reified; `cross` crosses it. */
const Box: React.FC<{ x: number; y: number; w: number; h?: number; o?: number; label: string; sub?: string; subO?: number; dash?: boolean; color?: string; cross?: number; size?: number; dim?: number }> =
  ({ x, y, w, h = 130, o = 1, label, sub, subO = 1, dash, color = dash ? GOLD : STONE, cross = 0, size = 34, dim = 0 }) => o <= 0.002 ? null : (
    <>
      <Stage o={o * (1 - 0.5 * dim)}>
        <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={6} fill="rgba(12,13,18,0.55)" stroke={color} strokeWidth={2} strokeDasharray={dash ? "10 9" : undefined} />
      </Stage>
      <T x={x} y={sub ? y - 20 : y} w={w - 24} size={size} o={o * (1 - 0.5 * dim)}>{label}</T>
      {sub && <T x={x} y={y + 28} w={w - 24} size={24} italic color={STONE} o={o * subO * (1 - 0.5 * dim)}>{sub}</T>}
      <Stage o={o}><Cross x={x} y={y} s={Math.min(h * 0.34, 46)} p={cross} /></Stage>
    </>
  );

/** A snapshot: a dashed frame (a designation). `solid` 0..1 turns the edge solid (the snapshot taken for the field). */
const Frame: React.FC<{ x: number; y: number; w: number; h: number; o?: number; solid?: number }> = ({ x, y, w, h, o = 1, solid = 0 }) => o <= 0.002 ? null : (
  <g opacity={o}>
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={4} fill="rgba(12,13,18,0.5)" stroke={GOLD} strokeWidth={2} strokeDasharray="10 9" opacity={1 - solid} />
    {solid > 0.002 && <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={4} fill="none" stroke={PARCHMENT} strokeWidth={3} opacity={solid} />}
  </g>
);

/** Sound rings going out (appearing, which goes on). `dot` = the supposed place of the sound. */
const Rings: React.FC<{ x?: number; y?: number; o?: number; n?: number; R?: number; dot?: number }> = ({ x = 960, y = 500, o = 1, n = 5, R = 170, dot = 1 }) => {
  const { t } = useT();
  return (
    <Stage o={o}>
      {[...Array(n)].map((_, i) => {
        const ph = ((t * 0.4 + i / n) % 1);
        return <circle key={i} cx={x} cy={y} r={24 + ph * R} fill="none" stroke={GOLD_BRIGHT} strokeWidth={2} opacity={(1 - ph) * 0.7} />;
      })}
      <circle cx={x} cy={y} r={9} fill={GOLD_BRIGHT} opacity={dot} />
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
  return {
    c, t, r: (ph: string, d = 0.6) => ramp(t, c(ph), d),
    rd: (ph: string, delay: number, d = 0.9) => ramp(t, c(ph) + delay, d),
    bt: (a: string, b: string, d = 0.5) => between(t, c(a), c(b) - 0.3, d),
  };
};

const Big: React.FC<{ text: string; at: number; top: number; size?: number; italic?: boolean; color?: string }> = ({ text, at, top, size = 88, italic, color }) => (
  <div style={{ position: "absolute", top, width: "100%", display: "flex", justifyContent: "center" }}>
    <EditorialReveal text={text} at={at} size={size} italic={italic} color={color} />
  </div>
);

// ---------------------------------------------------------------- drawings
type Shape = { x: number; y: number; s?: number; o?: number; color?: string; dash?: boolean };

/** An acorn, centred at (x, y). */
const Acorn: React.FC<Shape> = ({ x, y, s = 1, o = 1, color = PARCHMENT }) => o <= 0.002 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-24 -8 C-24 34 -8 52 0 58 C8 52 24 34 24 -8 Z" fill="rgba(201,169,110,0.18)" stroke={color} strokeWidth={2 / s} />
    <path d="M-30 -8 C-30 -34 30 -34 30 -8 Z" fill="rgba(201,169,110,0.4)" stroke={color} strokeWidth={2 / s} />
    <line x1={0} y1={-28} x2={5} y2={-42} stroke={color} strokeWidth={2 / s} strokeLinecap="round" />
  </g>
);

const CAN = [[-62, -150, 52], [0, -190, 62], [62, -150, 52], [-28, -118, 44], [30, -118, 44]] as const;
/** An oak, standing with its foot at (x, y); about 228 wide and 252 high at s = 1. `dash` = only its outline (the tree-shaped hole). */
const Oak: React.FC<Shape> = ({ x, y, s = 1, o = 1, color = PARCHMENT, dash }) => o <= 0.002 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-15 0 C-9 -36 -10 -70 -7 -104 L7 -104 C10 -70 9 -36 15 0 Z" fill={dash ? INK : "#231f18"} stroke={color} strokeWidth={2 / s} strokeDasharray={dash ? `${7 / s} ${7 / s}` : undefined} />
    {CAN.map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth={2 / s} strokeDasharray={dash ? `${7 / s} ${7 / s}` : undefined} />)}
    {CAN.map(([cx, cy, r], i) => <circle key={"f" + i} cx={cx} cy={cy} r={r - 1 / s} fill={dash ? INK : "#141a1a"} />)}
  </g>
);

/** A sprout with two leaves, its foot at (x, y). */
const Sprout: React.FC<Shape> = ({ x, y, s = 1, o = 1, color = PARCHMENT }) => o <= 0.002 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M0 0 C-3 -20 3 -38 0 -58" fill="none" stroke={color} strokeWidth={2.5 / s} strokeLinecap="round" />
    <path d="M0 -40 C-26 -62 -42 -46 -36 -36 C-24 -30 -8 -34 0 -40 Z" fill="rgba(143,175,184,0.3)" stroke={CELADON} strokeWidth={1.5 / s} />
    <path d="M0 -54 C22 -80 42 -64 38 -54 C26 -46 8 -48 0 -54 Z" fill="rgba(143,175,184,0.3)" stroke={CELADON} strokeWidth={1.5 / s} />
  </g>
);

const Flame: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => {
  const { t } = useT();
  const f = 6 * Math.sin(t * 6);
  return o <= 0.002 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <circle cx={0} cy={0} r={74 + 6 * Math.sin(t * 5)} fill={GOLD_BRIGHT} opacity={0.16} />
      <path d={`M0 ${-90 - f} C50 -30 40 50 0 70 C-40 50 -50 -30 0 ${-90 - f} Z`} fill={GOLD_BRIGHT} />
    </g>
  );
};

/** A match with its head at (x, y). `lit` 0..1 = flame; `smoke` 0..1 = gone out. */
const Match: React.FC<{ x: number; y: number; o?: number; lit?: number; smoke?: number }> = ({ x, y, o = 1, lit = 0, smoke = 0 }) => o <= 0.002 ? null : (
  <g opacity={o}>
    <line x1={x - 80} y1={y + 110} x2={x} y2={y + 6} stroke={PARCHMENT} strokeWidth={6} strokeLinecap="round" />
    <circle cx={x + 3} cy={y} r={10} fill={lit > 0.3 ? GOLD_BRIGHT : TERRA} />
    <Flame x={x + 6} y={y - 52} s={0.6} o={lit} />
    {smoke > 0.002 && <path d={`M${x + 4} ${y - 16} C${x - 22} ${y - 50} ${x + 30} ${y - 84} ${x + 2} ${y - 118} C${x - 20} ${y - 146} ${x + 24} ${y - 170} ${x + 8} ${y - 196}`} fill="none" stroke={STONE} strokeWidth={2} strokeDasharray="5 9" strokeLinecap="round" opacity={smoke * 0.8} />}
  </g>
);

/** The file icon: a small blue square. */
const FileIcon: React.FC<Shape> = ({ x, y, s = 1, o = 1 }) => o <= 0.002 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-62 -66 L34 -66 L62 -38 L62 66 L-62 66 Z" fill={BLUE} stroke="#9DBBF2" strokeWidth={2 / s} />
    <path d="M34 -66 L34 -38 L62 -38" fill="none" stroke="#9DBBF2" strokeWidth={2 / s} />
    {[0, 1, 2].map((i) => <line key={i} x1={-34} y1={-8 + i * 22} x2={34} y2={-8 + i * 22} stroke="#C9DAF8" strokeWidth={2 / s} opacity={0.55} />)}
  </g>
);

const Cup: React.FC<Shape> = ({ x, y, o = 1 }) => o <= 0.002 ? null : (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <path d="M-70 -70 L70 -70 L54 70 L-54 70 Z" fill="rgba(239,233,220,0.06)" stroke={PARCHMENT} strokeWidth={2} />
    <path d="M67 -40 C120 -40 118 36 58 36" fill="none" stroke={PARCHMENT} strokeWidth={2} />
  </g>
);

const Plate: React.FC<Shape> = ({ x, y, o = 1 }) => o <= 0.002 ? null : (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <ellipse cx={0} cy={0} rx={150} ry={40} fill="rgba(239,233,220,0.06)" stroke={PARCHMENT} strokeWidth={2} />
    <ellipse cx={0} cy={2} rx={90} ry={21} fill="none" stroke={STONE} strokeWidth={1.5} />
  </g>
);

/** The four moves as four boxes. Move one is a designation (dashed, never crossed); the other three are crossed by `x`. */
const MOVES = [
  { l: "Singling out", s: "designation" }, { l: "Reified", s: "an existent" }, { l: "Its absence", s: "a non-existent" }, { l: "A crossing", s: "arising · staying · ceasing" },
];
const FourMoves: React.FC<{ y: number; o: number[]; x?: number[]; keep?: number }> = ({ y, o, x = [0, 0, 0, 0], keep = 0 }) => (
  <>
    {MOVES.map((m, i) => (
      <React.Fragment key={i}>
        <T x={330 + i * 420} y={y - 100} w={380} size={17} caps color={i === 0 ? GOLD : STONE} o={o[i]}>{`move ${["one", "two", "three", "four"][i]}`}</T>
        <Box x={330 + i * 420} y={y} w={380} h={140} label={m.l} sub={m.s} dash={i === 0} color={i === 0 ? (keep > 0.5 ? GOLD_BRIGHT : GOLD) : STONE} o={o[i]} cross={x[i]} dim={i === 0 ? 0 : x[i]} />
      </React.Fragment>
    ))}
  </>
);

// ---------------------------------------------------------------- scenes: the opening
const S01: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  const three = r("The mind says at once", 0.8);
  const caps = [{ ph: "there was no tree", l: "no tree" }, { ph: "Now there is a tree", l: "a tree" }, { ph: "One day there will be no tree", l: "no tree" }];
  return (
    <>
      <Stage o={1 - three}>
        <Acorn x={620} y={540} s={1.7} o={ramp(t, a + 0.3, 1)} />
        <Oak x={1300} y={690} s={1.5} o={r("Twenty years later", 1.2)} />
      </Stage>
      <T x={620} y={720} w={400} size={22} caps color={STONE} o={ramp(t, a + 0.6, 0.8) * (1 - three)}>an acorn</T>
      <T x={960} y={520} w={300} size={22} caps color={GOLD} o={r("Twenty years later") * (1 - three)}>twenty years</T>
      <T x={1300} y={770} w={400} size={22} caps color={STONE} o={r("Twenty years later", 1.2) * (1 - three)}>an oak in the field</T>
      <Stage o={three}>
        {caps.map((k, i) => <Frame key={i} x={480 + i * 480} y={480} w={380} h={340} o={r(k.ph)} />)}
        <Acorn x={480} y={520} s={0.8} o={r("there was no tree")} />
        <Oak x={960} y={630} s={1.05} o={r("Now there is a tree")} />
        <Sprout x={1380} y={630} s={0.6} o={r("One day there will be no tree") * 0.8} />
        <Sprout x={1480} y={636} s={0.45} o={r("One day there will be no tree") * 0.8} />
      </Stage>
      {caps.map((k, i) => <T key={i} x={480 + i * 480} y={720} w={380} size={40} italic color={i === 1 ? PARCHMENT : STONE} o={r(k.ph) * three}>{k.l}</T>)}
    </>
  );
};

const S02: React.FC<{ a: number }> = ({ a }) => {
  const { r, t, c } = useS();
  const q = r("Where does that idea come from", 0.8);
  const w = [
    { ph: "A thing was non-existent", l: "non-existent", x: 300 }, { ph: "Then it was born", l: "born", x: 640 }, { ph: "Then it was born", l: "existent", x: 960, d: 1.2 },
    { ph: "Then it ceased", l: "ceased", x: 1280 }, { ph: "Then it ceased", l: "non-existent", x: 1620, d: 1.2 },
  ];
  return (
    <>
      <T y={280} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>it feels like a plain report</T>
      {w.map((k, i) => <T key={i} x={k.x} y={450} w={340} size={46} italic color={i % 2 ? STONE : PARCHMENT} o={ramp(t, c(k.ph) + (k.d ?? 0), 0.6) * (1 - 0.6 * q)}>{k.l}</T>)}
      <T y={640} size={54} italic o={q}>Where does that idea come from?</T>
      <T y={760} size={26} caps color={STONE} o={r("No one has ever seen a non-existence")}>not from seeing · no one has ever seen a non-existence</T>
    </>
  );
};

const S03: React.FC<{ a: number }> = ({ a }) => {
  const { t } = useS();
  return (
    <>
      <Big text="After Anatta" at={a + 0.2} top={420} size={96} />
      <Stage><Ln x1={900} y1={565} x2={1020} y2={565} p={ramp(t, a + 0.9, 0.9)} color={GOLD} w={1.5} /></Stage>
      <T y={610} size={22} caps color={STONE} o={ramp(t, a + 1.2, 0.8)}>notes by John Tan · Thusness</T>
      <T y={700} size={30} italic color={STONE} o={ramp(t, a + 4.5, 0.8)}>my own notes, from my own practice and contemplation</T>
    </>
  );
};

const S04: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  const rows = [
    { ph: "I was born", l: "I was born.", cl: "The first sentence is a claim of production", k: "production" },
    { ph: "I am the same person", l: "I am the same person, growing old.", cl: "The second, of identity and continuity", k: "identity · continuity" },
    { ph: "I will die", l: "I will die.", cl: "The third, of cessation", k: "cessation" },
  ];
  return (
    <>
      <T y={250} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>not a side question</T>
      {rows.map((k, i) => (
        <React.Fragment key={i}>
          <T x={620} y={390 + i * 120} w={900} size={50} italic o={r(k.ph)}>{k.l}</T>
          <T x={1420} y={390 + i * 120} w={640} size={26} caps color={GOLD_BRIGHT} o={r(k.cl)}>{k.k}</T>
        </React.Fragment>
      ))}
      <T y={800} size={36} italic color={STONE} o={r("If I have never examined")}>unexamined, I do not know what I am afraid of</T>
    </>
  );
};

const S05: React.FC<{ a: number }> = ({ a }) => {
  const { r, c, t } = useS();
  const neg = ["production", "connection", "identity", "continuity"];
  const how = r("But the verses do not stop to show");
  return (
    <>
      <EditorialHeader eyebrow="the verses negate all of these" title="Root Verses on the Middle Way" at={a + 0.2} />
      {neg.map((l, i) => <T key={l} x={330 + i * 420} y={400} w={400} size={46} italic o={ramp(t, c("Production, connection, identity, continuity") + i * 0.55, 0.6) * (1 - 0.5 * how)}>{l}</T>)}
      <T y={580} size={44} italic o={how}>but how did we come to be confused about them?</T>
      <T y={760} size={30} caps color={GOLD_BRIGHT} o={r("So I begin there")}>so I begin with the acorn, the field and the tree</T>
    </>
  );
};

// ---------------------------------------------------------------- scenes: the four moves
const S06: React.FC<{ a: number }> = ({ a }) => {
  const { t } = useS();
  return (
    <>
      <EditorialHeader eyebrow="how the idea is made" title="Four moves" at={a + 0.2} />
      <FourMoves y={500} o={[0, 1, 2, 3].map((i) => ramp(t, a + 0.5 + i * 0.4, 0.5))} />
      <T y={740} size={38} italic color={STONE} o={ramp(t, a + 2.0, 0.7)}>so fast that they feel like one plain look</T>
    </>
  );
};

const S07: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd } = useS();
  const pick = r("two are picked out", 0.9);
  const field = [
    { ph: "A coat splitting", l: "a coat splitting", x: 420, y: 350 }, { ph: "A root tip", l: "a root tip", x: 800, y: 430 },
    { ph: "A pale shoot", l: "a pale shoot · leaves · a trunk", x: 1220, y: 345 }, { ph: "with soil, rain, air and light", l: "soil · rain · air · light", x: 1480, y: 450 },
  ];
  return (
    <>
      <EditorialHeader eyebrow="move one" title="Singling out" at={a + 0.2} />
      <T y={270} size={20} caps color={STONE} o={r("much appears in that field") * (1 - 0.6 * pick)}>twenty years in that field</T>
      {field.map((k, i) => <T key={i} x={k.x} y={k.y} w={520} size={34} italic color={STONE} o={r(k.ph) * (1 - 0.6 * pick)}>{k.l}</T>)}
      <T y={560} size={22} caps color={GOLD} o={pick}>out of all this, two are picked out</T>
      <Box x={640} y={700} w={340} h={130} label="seed" dash size={44} o={rd("two are picked out", 0.5, 0.6)} />
      <Box x={1280} y={700} w={340} h={130} label="tree" dash size={44} o={rd("two are picked out", 1.0, 0.6)} />
    </>
  );
};

const S08: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  const rows = [{ ph: "A snapshot is still", l: "it is still" }, { ph: "It has an edge", l: "it has an edge" }, { ph: "It leaves out everything", l: "it leaves out before, after and around" }];
  return (
    <>
      <T y={230} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>like taking two snapshots of the field</T>
      <Stage o={ramp(t, a + 0.5, 0.9)}>
        <Frame x={520} y={490} w={420} h={340} />
        <Oak x={520} y={640} s={1.05} />
      </Stage>
      {rows.map((k, i) => <T key={i} x={1280} y={400 + i * 90} w={860} size={42} italic o={r(k.ph)}>{k.l}</T>)}
      <T x={1280} y={670} w={900} size={22} caps color={STONE} o={r("More importantly")}>it leans, above all, on our bodily apparatus</T>
      <T y={770} size={50} italic color={GOLD_BRIGHT} o={r("This is designation")}>designation · nothing is wrong with it</T>
      <T y={860} size={22} caps color={STONE} o={r("no one could plant an orchard")}>without it, no one could plant an orchard</T>
    </>
  );
};

const S09: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  const solid = r("the snapshot is taken for the field", 1.4);
  return (
    <>
      <EditorialHeader eyebrow="move two" title="Reified" at={a + 0.2} />
      <Stage>
        <Frame x={520} y={540} w={400} h={330} solid={solid} />
        <Oak x={520} y={685} s={1.02} />
      </Stage>
      <T x={520} y={760} w={700} size={20} caps color={STONE} o={solid}>taken for the field</T>
      <T x={1300} y={300} w={900} size={32} italic color={STONE} o={r("what I do not notice doing")}>what I do not notice doing, I take as found</T>
      <T x={1300} y={390} w={900} size={50} italic o={r("there from its own side")}>a tree by itself, from its own side</T>
      <T x={1300} y={500} w={900} size={22} caps color={STONE} o={r("something over and above roots")}>over and above roots, bark, rain and carbon</T>
      <T x={1300} y={640} w={900} size={60} italic color={GOLD_BRIGHT} o={r("This is reifying")}>this is reifying</T>
      <T x={1300} y={730} w={900} size={22} caps color={STONE} o={r("It is how an existent is made")}>how an existent is made</T>
    </>
  );
};

const S10: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  const hole = r("A tree-shaped hole", 0.8), back = r("thrown backward to before the planting", 1.4), fwd = r("and forward to after the fall", 1.4);
  const dim = 1 - 0.7 * r("these are read as the tree's non-existence");
  return (
    <>
      <EditorialHeader eyebrow="move three" title="Its absence" at={a + 0.2} />
      <T x={380} y={290} w={600} size={20} caps color={GOLD} o={r("What was in the field twenty years ago")}>twenty years ago</T>
      <T x={380} y={360} w={600} size={36} italic o={r("What was in the field twenty years ago") * dim}>acorn · soil · rain · air</T>
      <T x={380} y={425} w={600} size={22} caps color={CELADON} o={r("Not a blank") * dim}>not a blank</T>
      <T x={1540} y={290} w={600} size={20} caps color={GOLD} o={r("What will be there when the oak has fallen")}>after the fall</T>
      <T x={1540} y={360} w={640} size={36} italic o={r("What will be there when the oak has fallen") * dim}>soil · fungus · beetles · saplings</T>
      <T x={1540} y={425} w={600} size={22} caps color={CELADON} o={r("Not a blank either") * dim}>not a blank either</T>
      <Stage>
        <rect x={830} y={450} width={260} height={290} rx={4} fill="none" stroke={PARCHMENT} strokeWidth={3} opacity={0.9} />
        <Oak x={960} y={720} s={0.95} />
        <Oak x={960 - 580 * back} y={720} s={0.95} dash color={TERRA} o={hole * back} />
        <Oak x={960 + 580 * fwd} y={720} s={0.95} dash color={TERRA} o={hole * fwd} />
      </Stage>
      <T x={960} y={790} w={500} size={20} caps color={STONE} o={0.9}>the self-standing tree</T>
      <T x={380} y={790} w={600} size={20} caps color={TERRA} o={back}>a tree-shaped hole</T>
      <T x={1540} y={790} w={600} size={20} caps color={TERRA} o={fwd}>a tree-shaped hole</T>
      <T y={870} size={24} caps color={STONE} o={r("these are read as the tree's non-existence")}>read as the tree's non-existence</T>
    </>
  );
};

const S11: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={270} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>non-existence is not something found</T>
      <T y={420} size={70} italic o={r("It is the existent, negated")}>It is the existent, negated.</T>
      <T y={640} w={1300} size={42} italic color={GOLD_BRIGHT} o={r("If an existing thing is not established")}>“If an existing thing is not established, a non-existing thing is not established either.”</T>
      <T y={790} size={20} caps color={STONE} o={r("If an existing thing is not established")}>Root Verses on the Middle Way</T>
    </>
  );
};

const S12: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  const two = r("Its non-existence, and its existence"), out = r("Later it goes out of existence");
  return (
    <>
      <EditorialHeader eyebrow="move four" title="A crossing" at={a + 0.2} />
      <T y={300} size={20} caps color={STONE} o={two}>one and the same tree · two states that contradict each other</T>
      <Box x={360} y={470} w={360} label="non-existence" o={two} />
      <Box x={960} y={470} w={360} label="existence" o={two} />
      <Box x={1560} y={470} w={360} label="non-existence" o={out} />
      <Stage>
        <Arrow x1={560} x2={760} y={470} p={r("So the tree came into existence", 0.9)} color={TERRA} />
        <Arrow x1={1160} x2={1360} y={470} p={r("Later it goes out of existence", 0.9)} color={TERRA} />
      </Stage>
      <T x={660} y={380} w={400} size={28} italic color={TERRA} o={r("So the tree came into existence")}>it came into existence</T>
      <T x={960} y={585} w={400} size={28} italic color={TERRA} o={r("In between, it stays")}>in between, it stays</T>
      <T x={1260} y={380} w={400} size={28} italic color={TERRA} o={out}>it goes out of existence</T>
      <T y={720} size={50} italic o={r("No one observed these crossings")}>No one observed these crossings.</T>
      <T y={820} size={24} caps color={GOLD_BRIGHT} o={r("They are required by the two states")}>they are required by the two states</T>
    </>
  );
};

const S13: React.FC<{ a: number }> = ({ a }) => {
  const { r, c, t } = useS();
  return (
    <>
      <T y={230} size={26} caps color={GOLD} o={between(t, a + 0.3, c("A still picture cannot show growing") - 0.3, 0.6)}>two snapshots, side by side</T>
      <T y={230} size={26} caps color={GOLD} o={r("A still picture cannot show growing")}>a still picture cannot show growing</T>
      <Stage>
        <Frame x={600} y={470} w={420} h={340} o={ramp(t, a + 0.5, 0.8)} />
        <Frame x={1320} y={470} w={420} h={340} o={ramp(t, a + 0.5, 0.8)} />
        <Acorn x={600} y={500} s={0.9} o={r("In the first there is an acorn")} />
        <Oak x={1320} y={620} s={1.05} o={r("In the second there is a tree")} />
      </Stage>
      <T x={600} y={690} w={420} size={22} caps color={STONE} o={r("In the first there is an acorn")}>an acorn · no tree</T>
      <T x={1320} y={690} w={420} size={22} caps color={STONE} o={r("In the second there is a tree")}>a tree</T>
      <Lines y={790} size={58} end={1e6} items={[
        { at: c("not there, then there"), text: "not there, then there", italic: true, color: GOLD_BRIGHT },
        { at: c("From nothing, something"), text: "“from nothing, something”: the correct reading of two stills", italic: true },
        { at: c("The mistake is one step earlier"), text: "the mistake, one step earlier: taking the stills for the field", italic: true, color: GOLD_BRIGHT },
      ]} />
    </>
  );
};

const S14: React.FC<{ a: number }> = ({ a }) => {
  const { r, c, t } = useS();
  const from = c("Countless minute events and conditions");
  return (
    <>
      <T y={240} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>between the two snapshots</T>
      <Stage o={ramp(t, a + 0.4, 0.8)}>
        <Frame x={250} y={480} w={260} h={280} />
        <Acorn x={250} y={490} s={0.75} />
        <Frame x={1670} y={480} w={260} h={280} />
        <Oak x={1670} y={600} s={0.82} />
        {[...Array(170)].map((_, i) => {
          const o = ramp(t, from + rand(i + 3) * 5, 0.5);
          return <circle key={i} cx={430 + rand(i) * 1060} cy={370 + rand(i + 500) * 220} r={2 + rand(i + 900) * 3} fill={i % 5 === 0 ? CELADON : i % 3 === 0 ? GOLD : STONE} opacity={o * (0.45 + 0.5 * rand(i + 77))} />;
        })}
      </Stage>
      <T y={660} size={22} caps color={STONE} o={r("Countless minute events and conditions")}>countless minute events and conditions</T>
      <T y={790} size={54} italic color={GOLD_BRIGHT} o={r("At none of them does a tree step in")}>at none of them does a tree step in</T>
    </>
  );
};

// ---------------------------------------------------------------- scenes: the icon
const S15: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd, t } = useS();
  return (
    <>
      <T y={230} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>Donald Hoffman · a file icon on a screen</T>
      <Stage><FileIcon x={520} y={470} s={1.25} o={r("It is a small blue square")} /></Stage>
      <T x={1260} y={380} w={900} size={40} italic o={r("It hides the circuits and the voltages")}>it hides the circuits and the voltages, so I can work</T>
      <T x={1260} y={500} w={900} size={48} italic color={GOLD_BRIGHT} o={r("A designation is like that icon")}>a designation is like that icon</T>
      <T x={1260} y={590} w={900} size={24} caps color={STONE} o={r("Simple, stable, usable")}>simple · stable · usable</T>
      <Box x={960} y={780} w={900} h={100} label="“the file itself is small, blue and square”" o={r("The mistake is to believe")} cross={rd("The mistake is to believe", 2.2)} dim={rd("The mistake is to believe", 2.2)} />
    </>
  );
};

const S16: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd, t } = useS();
  const dep = r("It works by depending", 1);
  return (
    <>
      <T y={230} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>here I part from Hoffman</T>
      <Stage>
        {[4, 3, 2, 1].map((i) => <rect key={i} x={440 - 80 + i * 34} y={470 - 84 - i * 26} width={160} height={168} rx={4} fill="none" stroke={STONE} strokeWidth={1.5} strokeDasharray="7 8" opacity={dep * (0.75 - i * 0.17)} />)}
        <FileIcon x={440} y={470} s={1.1} o={ramp(t, a + 0.4, 0.8)} />
      </Stage>
      <Box x={1260} y={440} w={700} h={150} label="a hidden world behind the icons" sub="a foundation" o={r("He keeps a hidden world behind the icons")} cross={rd("A non-substantialist does not need it", 0.4)} dim={rd("A non-substantialist does not need it", 0.4)} />
      <T y={690} size={42} italic o={dep}>it works by depending, and what it depends on works in the same way</T>
      <T y={810} size={54} italic color={GOLD_BRIGHT} o={r("There is no last screen behind the screens")}>no last screen behind the screens · none is needed</T>
    </>
  );
};

const S17: React.FC<{ a: number }> = ({ a }) => {
  const { r, c, t } = useS();
  return (
    <>
      <T y={280} size={26} caps color={STONE} o={ramp(t, a + 0.3, 0.8)}>not a familiar view at first</T>
      <T y={410} size={42} italic o={r("there never was any thinghood")}>there never was any thinghood · no foundation was ever needed</T>
      <Big text="The turning point" at={c("I call this the turning point") + 0.5} top={530} size={104} color={GOLD_BRIGHT} />
      <T y={750} size={24} caps color={STONE} o={r("It is the release of the need")}>the release of the need for a base to anchor essence</T>
    </>
  );
};

// ---------------------------------------------------------------- scenes: the other three confusions
const S18: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd, bt } = useS();
  const one = bt("There is ice in my hand", "Ice, hand, cold");
  const forgot = r("Then the singling out is forgotten", 1.2), pass = r("The cold passes from the ice to the hand", 0.9);
  const gap = r("So a gap opens between them") * (1 - pass);
  return (
    <>
      <EditorialHeader eyebrow="the same pattern" title="The other three confusions" at={a + 0.2} />
      <Stage o={one}><ellipse cx={960} cy={450} rx={420} ry={120} fill="rgba(12,13,18,0.5)" stroke={CELADON} strokeWidth={2} strokeDasharray="10 9" /></Stage>
      <T y={450} size={46} italic o={one}>ice in my hand, and cold</T>
      <T y={620} size={22} caps color={STONE} o={one * r("three are singled out")}>one happening · three are singled out</T>
      <Box x={520} y={500} w={320} label="ice" dash size={44} o={r("Ice, hand, cold") * (1 - forgot)} />
      <Box x={1400} y={500} w={320} label="hand" dash size={44} o={r("Ice, hand, cold") * (1 - forgot)} />
      <Box x={960} y={340} w={260} h={100} label="cold" dash size={40} o={r("Ice, hand, cold")} />
      <Box x={520} y={500} w={320} label="ice" size={44} color={PARCHMENT} o={forgot} />
      <Box x={1400} y={500} w={320} label="hand" size={44} color={PARCHMENT} o={forgot} />
      <T y={640} size={22} caps color={STONE} o={forgot * (1 - r("So the mind repairs the gap it made"))}>two finished things, each with its own edge</T>
      <Stage>
        <Ln x1={700} y1={500} x2={1220} y2={500} p={gap} dash="4 12" color={STONE} />
        <Arrow x1={700} x2={1220} y={500} p={pass} color={TERRA} />
      </Stage>
      <T y={455} size={22} caps color={STONE} o={gap}>a gap</T>
      <T y={455} size={22} caps color={TERRA} o={pass}>the cold passes across</T>
      <T y={640} size={22} caps color={GOLD} o={r("So the mind repairs the gap it made")}>the mind repairs the gap it made</T>
      <T y={770} size={50} italic o={rd("The cold passes from the ice to the hand", 1.3)}>“the two interact”</T>
    </>
  );
};

const WEB = [[620, 330], [960, 290], [1300, 340], [520, 540], [860, 500], [1160, 540], [1400, 580], [700, 700], [1040, 720]] as const;
const LINKS = [[0, 1], [1, 2], [0, 3], [0, 4], [1, 4], [1, 5], [2, 5], [2, 6], [3, 4], [4, 5], [5, 6], [3, 7], [4, 7], [4, 8], [5, 8], [7, 8]] as const;

const S19: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd, t } = useS();
  const lines = ramp(t, a + 1.2, 1.6), x = rd("and change nothing at the root", 0.2, 1.2);
  return (
    <>
      <T y={210} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>with many things, the repair is a web</T>
      <Stage o={ramp(t, a + 0.4, 0.8)}>
        {LINKS.map(([p, q], i) => <Ln key={i} x1={WEB[p][0]} y1={WEB[p][1]} x2={WEB[q][0]} y2={WEB[q][1]} p={lines} color={TERRA} w={1.6} o={0.8 - 0.4 * x} />)}
        {WEB.map(([px, py], i) => <rect key={i} x={px - 20} y={py - 20} width={40} height={40} rx={4} fill={INK} stroke={PARCHMENT} strokeWidth={2.5} />)}
        <Cross x={960} y={500} s={70} p={x} />
      </Stage>
      <T y={800} size={44} italic o={r("The repair leaves the separate things")}>the repair leaves the separate things exactly as they were</T>
      <T y={870} size={22} caps color={STONE} o={r("That is why interconnection can feel profound")}>it can feel profound, and change nothing at the root</T>
    </>
  );
};

const S20: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  const name = r("One name is used for all of them"), forgot = r("Then the naming is forgotten", 1), core = r("So a core appears", 1);
  return (
    <>
      <T y={220} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>identity is made the same way</T>
      <Stage o={r("A sprout, a sapling, an oak")}>
        <Sprout x={500} y={640} s={1.3} />
        <Oak x={940} y={640} s={0.5} />
        <Oak x={1400} y={640} s={1.0} />
      </Stage>
      <Stage o={name * (1 - 0.65 * forgot)}>
        <path d="M400 350 L400 335 L1540 335 L1540 350" fill="none" stroke={GOLD} strokeWidth={2} strokeDasharray="10 9" />
      </Stage>
      <T y={300} size={34} italic color={GOLD_BRIGHT} o={name * (1 - 0.65 * forgot)}>one name: “oak”</T>
      <Stage o={core}>
        <Ln x1={500} y1={585} x2={1400} y2={585} color={TERRA} w={3} />
        {[500, 940, 1400].map((x) => <circle key={x} cx={x} cy={585} r={11} fill={TERRA} />)}
      </Stage>
      <T y={720} size={22} caps color={STONE} o={r("One name is taken to mark one thing")}>one name, taken to mark one thing</T>
      <T y={810} size={46} italic color={TERRA} o={core}>so a core appears: it “has” the changes, untouched by them</T>
    </>
  );
};

const S21: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={240} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>said of me</T>
      <Box x={520} y={470} w={520} h={150} label="the child in the photograph" dash o={ramp(t, a + 0.8, 0.8)} />
      <Box x={1400} y={470} w={520} h={150} label="this ageing body" dash o={ramp(t, a + 2.2, 0.8)} />
      <Stage o={r("share a name")}><path d="M520 380 L520 345 L1400 345 L1400 380" fill="none" stroke={GOLD} strokeWidth={2} strokeDasharray="10 9" /></Stage>
      <T y={310} size={32} italic color={GOLD_BRIGHT} o={r("share a name")}>one name</T>
      <Box x={960} y={730} w={700} h={140} label="one me behind both" sub="to whom ageing happens" color={TERRA} o={r("So there seems to be one me behind both")} />
    </>
  );
};

const S22: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  const fr = [{ l: "seed", ph: "Seed, then sprout" }, { l: "sprout", ph: "Seed, then sprout", d: 0.7 }, { l: "yesterday", ph: "Yesterday, then today" }, { l: "today", ph: "Yesterday, then today", d: 0.9 }];
  const c = useCue();
  const film = r("like the frames on a strip of film", 1), brk = r("Now there is a break between them"), th = r("So the mind supplies a thread", 1.6);
  return (
    <>
      <T y={230} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>continuity · the cut is made across time</T>
      <Stage>
        <g opacity={film}>
          <rect x={230} y={330} width={1460} height={300} fill="rgba(12,13,18,0.4)" stroke={STONE} strokeWidth={1.5} />
          {[...Array(24)].map((_, i) => <React.Fragment key={i}><rect x={252 + i * 60} y={340} width={22} height={14} rx={2} fill={STONE} opacity={0.5} /><rect x={252 + i * 60} y={606} width={22} height={14} rx={2} fill={STONE} opacity={0.5} /></React.Fragment>)}
        </g>
        {fr.map((k, i) => <rect key={i} x={270 + i * 350} y={375} width={310} height={210} rx={4} fill="rgba(12,13,18,0.6)" stroke={PARCHMENT} strokeWidth={2} opacity={ramp(t, c(k.ph) + (k.d ?? 0), 0.6)} />)}
        {[0, 1, 2].map((i) => <Ln key={i} x1={600 + i * 350} y1={365} x2={600 + i * 350} y2={595} p={brk} color={TERRA} w={2} dash="5 8" />)}
        <path d="M250 520 C420 495 520 545 700 520 S980 495 1160 520 S1500 545 1670 520" fill="none" stroke={TERRA} strokeWidth={3} strokeDasharray="2000" strokeDashoffset={2000 * (1 - th)} />
      </Stage>
      {fr.map((k, i) => <T key={i} x={425 + i * 350} y={445} w={300} size={38} italic o={ramp(t, c(k.ph) + (k.d ?? 0), 0.6)}>{k.l}</T>)}
      <T y={700} size={22} caps color={TERRA} o={brk * (1 - th)}>now there is a break between them</T>
      <T y={700} size={22} caps color={TERRA} o={th}>so the mind supplies a thread</T>
      <T y={800} size={48} italic o={r("A stream, a substance, a traveller")}>a stream · a substance · a traveller</T>
    </>
  );
};

const S23: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  const joins = [{ l: "a crossing", s: "production" }, { l: "a contact", s: "connection" }, { l: "a core", s: "identity" }, { l: "a thread", s: "continuity" }];
  return (
    <>
      <EditorialHeader eyebrow="between the pieces" title="Four joins" at={a + 0.2} />
      {joins.map((k, i) => <Box key={i} x={330 + i * 420} y={420} w={380} h={140} label={k.l} sub={k.s} color={TERRA} size={40} o={ramp(t, a + 0.4 + i * 0.8, 0.6)} />)}
      <T y={560} size={22} caps color={STONE} o={r("And each join can be improved")}>each join can be improved, without touching the pieces</T>
      <T x={330} y={660} w={380} size={32} italic o={r("Many conditions in place of one cause")}>many conditions in place of one cause</T>
      <T x={750} y={660} w={380} size={32} italic o={r("A web in place of contact")}>a web in place of contact</T>
      <T x={1380} y={660} w={700} size={32} italic o={r("A stream in place of a soul")}>a stream in place of a soul</T>
      <T y={820} size={48} italic color={GOLD_BRIGHT} o={r("These feel like progress")}>these feel like progress · the reifying is untouched</T>
    </>
  );
};

const S24: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd, c, t } = useS();
  const end = r("The concepts stay, and work");
  const x = rd("What ends is the reifying", 0.2, 1);
  return (
    <>
      <T y={230} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>is the fault in concepts? · no</T>
      <FourMoves y={440} o={[0, 1, 2, 3].map((i) => ramp(t, a + 1.6 + i * 0.3, 0.6))} x={[0, x, rd("What ends is the reifying", 0.6, 1), rd("What ends is the reifying", 1.0, 1)]} keep={r("Singling out and naming is move one")} />
      <T x={330} y={555} w={420} size={18} caps color={GOLD_BRIGHT} o={r("Singling out and naming is move one")}>nothing is wrong with it</T>
      <T x={1170} y={555} w={1200} size={18} caps color={TERRA} o={r("The confusion is the reifying") * (1 - end)}>the confusion is the reifying</T>
      <Lines y={700} size={46} end={c("The concepts stay, and work") - 0.3} items={[
        { at: c("And the reifying is not a thought"), text: "the reifying is not a thought", italic: true },
        { at: c("It is how things show up before I think anything"), text: "it is how things show up before I think anything", italic: true },
        { at: c("So a quiet, wordless mind does not end it"), text: "so a quiet, wordless mind does not end it", italic: true },
        { at: c("What ends it is seeing"), text: "what ends it is seeing", italic: true, color: GOLD_BRIGHT },
      ]} />
      <T y={680} size={56} italic o={end}>The concepts stay, and work.</T>
      <T y={790} size={56} italic color={GOLD_BRIGHT} o={r("What ends is the reifying")}>What ends is the reifying.</T>
    </>
  );
};

// ---------------------------------------------------------------- scenes: production examined
const S25: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  const m = r("Strike a match and there is a flame");
  return (
    <>
      <EditorialHeader eyebrow="now the verses can be read" title="Production, examined" at={a + 0.2} />
      <T y={340} size={44} italic o={r("the logic we build on self-standing things")}>the logic built on self-standing things contradicts itself</T>
      <T y={430} size={22} caps color={STONE} o={r("He is not refuting the vivid happening")}>not refuted: the vivid happening, or its regularities</T>
      <Stage><Match x={960} y={640} o={m} lit={r("Strike a match and there is a flame", 1.6)} /></Stage>
      <T y={840} size={22} caps color={GOLD_BRIGHT} o={m}>a flame, every time the conditions are there</T>
    </>
  );
};

const S26a: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={240} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>the flame we already take to exist from its own side</T>
      <Stage><Match x={520} y={520} o={ramp(t, a + 0.5, 0.8)} lit={ramp(t, a + 1.2, 1.4)} /></Stage>
      <T x={1260} y={440} w={1000} size={42} italic o={r("We say that it was not there before")}>“it was not there before, and then came into existence”</T>
      <T x={1260} y={640} w={1000} size={54} italic color={GOLD_BRIGHT} o={r("But what exactly is this flame")}>what exactly is this flame that crossed over?</T>
    </>
  );
};

const S26: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd, t, bt } = useS();
  const doors = [
    { ph: "From itself", l: "from itself", sph: "Then it was already there", s: "already there · pointless", close: "From another", d: -0.3 },
    { ph: "From another", l: "from another", sph: "So being other gives no reason", s: "why a match, not a stone?", close: "From both", d: -0.3 },
    { ph: "From both", l: "from both", sph: "From both", s: "the two failures together", close: "Without a cause", d: -0.3 },
    { ph: "Without a cause", l: "without a cause", sph: "Then anything could come from anything", s: "anything from anything", close: "Then anything could come from anything", d: 2.2 },
  ];
  return (
    <>
      <T y={240} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>every possible way such a thing could arise</T>
      {doors.map((k, i) => <Box key={i} x={330 + i * 420} y={440} w={390} h={150} label={k.l} sub={k.s} subO={i === 2 ? rd(k.sph, 1) : r(k.sph)} size={38} o={r(k.ph)} cross={rd(k.close, k.d, 0.9)} dim={rd(k.close, k.d, 0.9)} />)}
      <T y={640} size={40} italic o={bt("nothing in the match points to the flame", "So being other gives no reason")}>each complete by itself: all that is left is that one is not the other</T>
      <T y={640} size={40} italic color={GOLD_BRIGHT} o={bt("So being other gives no reason", "From both")}>a stone is not the flame in exactly the same way</T>
      <T y={760} size={22} caps color={STONE} o={rd("Then anything could come from anything", 2.2)}>each possibility leads to contradiction</T>
    </>
  );
};

const S26c: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd, t } = useS();
  const last = rd("there is nowhere left for that assumption to retreat", 0.2, 0.9);
  return (
    <>
      <T y={240} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>why examine every possibility?</T>
      {["from itself", "from another", "from both", "without a cause"].map((l, i) => <Box key={l} x={330 + i * 420} y={360} w={380} h={96} label={l} size={32} o={ramp(t, a + 0.5, 0.7)} cross={i < 3 ? ramp(t, a + 0.9 + i * 0.25, 0.7) : last} dim={i < 3 ? ramp(t, a + 0.9 + i * 0.25, 0.7) : last} />)}
      <T y={480} size={38} italic o={r("if one is left open")}>leave one open, and the mind keeps the flame by that explanation</T>
      <T y={545} size={22} caps color={TERRA} o={r("The explanation changes")}>the explanation changes · the assumption remains</T>
      <Box x={520} y={660} w={640} h={110} label="an unexplained crossing" o={r("The problem was not an unexplained crossing")} cross={rd("The problem was not an unexplained crossing", 1.3)} dim={rd("The problem was not an unexplained crossing", 1.3)} />
      <T x={1380} y={660} w={900} size={42} italic color={GOLD_BRIGHT} o={r("It was the reification of what needed to cross")}>the reification of what needed to cross</T>
      <T y={780} size={34} italic o={r("What remains is not the denial of the flame")}>what remains is not the denial of the flame, or its functioning</T>
      <T y={842} size={22} caps color={GOLD_BRIGHT} o={r("was ever there to be produced")}>no inherently existing flame was ever there to be produced</T>
    </>
  );
};

const S27: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd, t } = useS();
  const cs = ["strip", "match head", "air"];
  return (
    <>
      <T y={240} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>and the conditions?</T>
      {cs.map((l, i) => <Box key={l} x={330 + i * 320} y={450} w={290} h={120} label={l} dash size={38} o={rd("Strip, match head and air", i * 0.5, 0.6)} />)}
      <T x={1230} y={445} w={200} size={54} italic color={GOLD_BRIGHT} o={r("only with the flame")}>with</T>
      <Box x={1520} y={450} w={290} h={120} label="flame" dash size={38} o={r("only with the flame")} />
      <T y={610} size={34} italic color={STONE} o={r("only with the flame")}>conditions of this flame, only with the flame</T>
      <T y={740} size={58} italic color={GOLD_BRIGHT} o={r("a condition is a convention")}>a condition is a convention</T>
      <T y={830} size={22} caps color={STONE} o={r("It is a name given to explain")}>a name given to explain how things work</T>
    </>
  );
};

const S28: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={240} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>the same with hearing</T>
      {["hearer", "hearing", "sound"].map((l, i) => <Box key={l} x={480 + i * 480} y={410} w={360} h={120} label={l} dash size={40} o={ramp(t, a + 0.8 + i * 0.5, 0.6)} />)}
      <T y={570} size={40} italic o={r("There is no hearer without hearing and sound")}>no hearer without hearing and sound</T>
      <T y={640} size={40} italic o={r("and no sound heard without hearing")}>no sound heard without hearing</T>
      <T y={790} size={48} italic color={GOLD_BRIGHT} o={r("The names still work")}>the names still work · strike the match if you want a flame</T>
    </>
  );
};

const S29: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd, c, t, bt } = useS();
  const first = bt("The match goes out", "His line is the centre of it");
  return (
    <>
      <T y={230} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>the same question, of ceasing</T>
      <Stage o={first}><Match x={560} y={470} smoke={r("The match goes out", 1.5)} /></Stage>
      <T x={1200} y={470} w={1000} size={46} italic o={first * r("Did a something step out of existence")}>did a something step out of existence?</T>
      <Big text="What, unborn, could cease?" at={c("His line is the centre of it") + 1.9} top={360} size={92} italic color={GOLD_BRIGHT} />
      <T y={590} size={24} caps color={STONE} o={r("Annihilation needs a victim")}>annihilation needs a victim</T>
      <Box x={960} y={740} w={760} h={120} label="a self-standing thing, to be destroyed" o={r("Annihilation needs a victim")} cross={rd("none is found that could be destroyed", 0)} dim={rd("none is found that could be destroyed", 0)} />
    </>
  );
};

const S30: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd, t } = useS();
  return (
    <>
      <EditorialHeader eyebrow="non-arising" title="What it does not mean" at={a + 0.2} />
      <T y={330} size={44} italic o={ramp(t, a + 0.8, 0.8)}>it does not mean that nothing appears</T>
      <Box x={960} y={490} w={820} h={120} label="a hidden Unborn behind appearances" o={r("a hidden Unborn behind appearances")} cross={rd("a hidden Unborn behind appearances", 1.8)} dim={rd("a hidden Unborn behind appearances", 1.8)} />
      <T y={680} size={44} italic o={r("It removes the supposed self-standing thing")}>it removes the supposed self-standing thing</T>
      <T y={780} size={56} italic color={GOLD_BRIGHT} o={r("and puts nothing in its place")}>and puts nothing in its place</T>
    </>
  );
};

const S31: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  return (
    <>
      <T y={320} size={52} italic o={r("If you feel puzzled by them")}>If you feel puzzled by them, you are not alone.</T>
      <T y={410} size={24} caps color={STONE} o={r("I was too")}>I was too, for a long time</T>
      <T y={560} size={38} italic o={r("One has to return to the verses")}>return to the verses · examine the assumptions · observe them in experience</T>
      <T y={720} size={56} italic color={GOLD_BRIGHT} o={r("Gradually")}>Gradually, the reasoning becomes more accessible.</T>
    </>
  );
};

const S32: React.FC<{ a: number }> = ({ a }) => {
  const { r, c, t } = useS();
  return (
    <>
      <T y={210} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>in direct experience · one sound, now</T>
      <Rings x={960} y={460} o={r("Listen to one sound now", 1)} dot={1 - r("The sound stays bright", 1.5)} />
      <Lines y={770} size={54} end={1e6} items={[
        { at: c("Where exactly is it"), text: "Where exactly is it?", italic: true },
        { at: c("What is it made of"), text: "What is it made of?", italic: true },
        { at: c("Could it ring without the ear"), text: "Could it ring without the ear, the air and the attention?", italic: true },
        { at: c("The sound stays bright"), text: "the sound stays bright, and nothing is found", italic: true },
        { at: c("Only hearing, vivid and complete"), text: "only hearing, vivid and complete", italic: true },
        { at: c("Vivid, and not found"), text: "Vivid, and not found.", color: GOLD_BRIGHT },
      ]} />
    </>
  );
};

// ---------------------------------------------------------------- scenes: connection examined
const S33: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <EditorialHeader eyebrow="the next refuge" title="Connection, examined" at={a + 0.2} />
      <T y={320} size={38} italic color={STONE} o={ramp(t, a + 2.6, 0.8)}>“nothing is produced alone · things interact · everything is connected”</T>
      <Box x={540} y={520} w={340} label="hand" size={44} color={PARCHMENT} o={r("Contact needs two")} />
      <Box x={1380} y={520} w={340} label="table" size={44} color={PARCHMENT} o={r("Contact needs two")} />
      <T y={520} w={480} size={20} caps color={STONE} o={r("Contact needs two")}>contact needs two</T>
      <T y={760} size={60} italic color={GOLD_BRIGHT} o={r("So where is the otherness")}>So where is the otherness?</T>
    </>
  );
};

const S34: React.FC<{ a: number }> = ({ a }) => {
  const { r, bt, t } = useS();
  const away = bt("Now take the plate away entirely", "The cup's otherness depends on the plate", 0.6);
  return (
    <>
      <T y={230} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>a cup and a plate</T>
      <Stage o={ramp(t, a + 0.5, 0.8)}>
        <Cup x={620} y={460} />
        <Plate x={1300} y={500} o={1 - away} />
      </Stage>
      <T x={620} y={460} w={130} size={15} caps color={TERRA} o={r("a fact sitting inside the cup") * (1 - r("The cup's otherness depends on the plate"))}>“other”</T>
      <T x={620} y={600} w={1000} size={18} caps color={STONE} o={r("a fact sitting inside the cup") * (1 - r("The cup's otherness depends on the plate"))}>its difference, as a fact inside the cup?</T>
      <T x={1300} y={490} w={700} size={64} italic color={GOLD_BRIGHT} o={bt("Other than what", "The cup's otherness depends on the plate")}>other than what?</T>
      <T y={720} size={46} italic o={r("The cup's otherness depends on the plate")}>the cup's otherness depends on the plate</T>
      <T y={820} size={22} caps color={GOLD_BRIGHT} o={r("The two are already tied together")}>already tied together, by the very difference meant to seal them apart</T>
    </>
  );
};

const S35: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <Box x={960} y={360} w={640} h={130} label="“all things are One”" size={44} o={ramp(t, a + 0.4, 0.7)} cross={ramp(t, a + 2.2, 1)} dim={ramp(t, a + 2.2, 1)} />
      <T y={560} size={46} italic o={r("is only said against")}>“the same” is only said against “other”</T>
      <T y={700} size={50} italic color={GOLD_BRIGHT} o={r("sameness goes with it")}>when otherness from its own side goes, sameness goes with it</T>
    </>
  );
};

const S36: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd, t } = useS();
  const three = ["the things", "the connecting", "the one who connects"];
  const x = (i: number) => rd("none of the three is found", i * 0.45, 0.9);
  return (
    <>
      <Stage>
        <g opacity={ramp(t, a + 0.4, 0.7)}><rect x={500} y={300} width={120} height={120} rx={6} fill={INK} stroke={PARCHMENT} strokeWidth={2.5} /></g>
        <g opacity={r("And two sealed things leave a gap")}>
          <rect x={1160} y={300} width={120} height={120} rx={6} fill={INK} stroke={PARCHMENT} strokeWidth={2.5} />
          <rect x={1440} y={300} width={120} height={120} rx={6} fill={INK} stroke={PARCHMENT} strokeWidth={2.5} />
          <Ln x1={1295} y1={360} x2={1425} y2={360} dash="4 12" />
        </g>
      </Stage>
      <T x={560} y={470} w={700} size={36} italic o={ramp(t, a + 0.4, 0.7)}>one thing: not a meeting</T>
      <T x={1360} y={470} w={800} size={36} italic o={r("And two sealed things leave a gap")}>two sealed things: a gap nothing can cross</T>
      {three.map((l, i) => <Box key={l} x={440 + i * 520} y={650} w={460} h={110} label={l} size={36} o={rd("The things, the connecting, and the one who connects", i * 0.9, 0.6)} cross={x(i)} dim={x(i)} />)}
      <T y={820} size={54} italic color={GOLD_BRIGHT} o={r("Not even a web")}>none of the three is found · not even a web</T>
    </>
  );
};

const S37: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd, t } = useS();
  const pic = r("What is not found is the picture underneath");
  return (
    <>
      <T y={270} size={56} italic o={ramp(t, a + 0.4, 0.8)}>My hand does touch the table.</T>
      <T y={360} size={22} caps color={STONE} o={ramp(t, a + 2.2, 0.8)}>nothing here denies it</T>
      <Box x={560} y={590} w={360} label="sealed unit" o={pic} />
      <Box x={1360} y={590} w={360} label="sealed unit" o={pic} />
      <Stage o={pic}>
        <Ln x1={740} y1={575} x2={1180} y2={575} color={TERRA} w={3} />
        <Ln x1={740} y1={605} x2={1180} y2={605} color={TERRA} w={3} />
        <Cross x={960} y={590} s={64} p={rd("Sealed units, with a bridge between them", 0.5)} />
      </Stage>
      <T x={960} y={495} w={400} size={20} caps color={TERRA} o={pic}>a bridge</T>
      <T y={780} size={24} caps color={GOLD_BRIGHT} o={r("Sealed units, with a bridge between them")}>not found: sealed units, with a bridge between them</T>
    </>
  );
};

const S38: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd } = useS();
  const rows = [
    { ph: "Strike a bell softly", l: "a soft strike", m: "a soft ring" }, { ph: "Strike it hard", l: "a hard strike", m: "a loud ring" }, { ph: "A cracked bell", l: "a cracked bell", m: "a dull clank" },
  ];
  const parts = r("This and that are designated") * (1 - r("There are no two parts", 1)), whole = r("Each is one whole sounding", 1);
  const head = r("With this, that");
  return (
    <>
      <T x={560} y={250} w={600} size={54} italic color={GOLD_BRIGHT} o={head}>With this…</T>
      <T x={1360} y={250} w={600} size={54} italic color={GOLD_BRIGHT} o={head}>…that.</T>
      {rows.map((k, i) => (
        <React.Fragment key={i}>
          <T x={560} y={390 + i * 120} w={560} size={44} italic o={r(k.ph)}>{k.l}</T>
          <T x={1360} y={390 + i * 120} w={560} size={44} italic o={rd(k.ph, i === 2 ? 0.9 : 1.5, 0.6)}>{k.m}</T>
        </React.Fragment>
      ))}
      <T x={960} y={510} w={260} size={17} caps color={STONE} o={r("Nothing is handed across") * (1 - whole)}>nothing is handed across</T>
      <Stage>
        <g opacity={parts}>
          <rect x={300} y={325} width={520} height={370} rx={6} fill="none" stroke={GOLD} strokeWidth={2} strokeDasharray="10 9" />
          <rect x={1100} y={325} width={520} height={370} rx={6} fill="none" stroke={GOLD} strokeWidth={2} strokeDasharray="10 9" />
        </g>
        <g opacity={whole}>{rows.map((_, i) => <rect key={i} x={300} y={340 + i * 120} width={1320} height={100} rx={6} fill="none" stroke={GOLD} strokeWidth={2} strokeDasharray="10 9" />)}</g>
      </Stage>
      <T y={750} size={22} caps color={STONE} o={parts}>designated as if there were two parts</T>
      <T y={800} size={54} italic color={GOLD_BRIGHT} o={whole}>each is one whole sounding</T>
    </>
  );
};

// ---------------------------------------------------------------- scenes: how a seed can become a tree
const S39: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={220} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>the hardest case again</T>
      <Stage>
        <Acorn x={520} y={560} s={0.9} o={r("A few grams of acorn")} />
        <Oak x={1340} y={700} s={1.45} o={r("and ten tons of oak", 1)} />
      </Stage>
      <T x={520} y={680} w={400} size={22} caps color={STONE} o={r("A few grams of acorn")}>a few grams</T>
      <T x={1340} y={750} w={400} size={22} caps color={STONE} o={r("and ten tons of oak")}>ten tons</T>
      <T y={850} size={50} italic color={GOLD_BRIGHT} o={r("How come a seed can become a tree")}>How come a seed can become a tree?</T>
    </>
  );
};

const S40: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={260} size={26} caps color={STONE} o={ramp(t, a + 0.3, 0.8)}>the objection</T>
      <T y={370} size={46} italic color={STONE} o={r("If nothing is truly produced")}>“If nothing is truly produced, seeds cannot grow.”</T>
      <T y={520} size={26} caps color={GOLD} o={r("He turns it straight back")}>turned straight back</T>
      <T y={640} w={1500} size={46} italic o={r("If things had their own nature")}>“If things had their own nature, the world would be unborn, unceasing,</T>
      <T y={730} size={60} italic color={GOLD_BRIGHT} o={r("fixed like an anvil")}>and fixed like an anvil.”</T>
    </>
  );
};

const S41: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd, t } = useS();
  const seed = r("Suppose that were so of the acorn"), w = r("Then water could lie against it"), h = r("Warmth could surround it");
  return (
    <>
      <T y={230} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>own nature · what it is, settled by that thing alone</T>
      <Stage o={seed}>
        <rect x={830} y={340} width={260} height={270} rx={6} fill="rgba(12,13,18,0.6)" stroke={PARCHMENT} strokeWidth={3} />
        <Acorn x={960} y={465} s={1.5} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${800} ${380 + i * 62} c-13 16 -13 30 0 34 c13 -4 13 -18 0 -34 Z`} fill="rgba(143,175,184,0.35)" stroke={CELADON} strokeWidth={1.5} opacity={w} />)}
        {[0, 1, 2, 3].map((i) => <path key={"h" + i} d={`M${1110 + 0} ${370 + i * 62} q14 12 0 24 q-14 12 0 24`} fill="none" stroke={GOLD_BRIGHT} strokeWidth={2} strokeLinecap="round" opacity={h * (0.6 + 0.3 * Math.sin(t * 3 + i))} />)}
        <Cross x={960} y={475} s={90} p={rd("It would stay exactly that seed", 1.6)} />
      </Stage>
      <T x={480} y={440} w={560} size={36} italic o={w}>water could lie against it</T>
      <T x={480} y={510} w={560} size={20} caps color={STONE} o={w}>but could not make it swell</T>
      <T x={1440} y={440} w={560} size={36} italic o={h}>warmth could surround it</T>
      <T x={1440} y={510} w={560} size={20} caps color={STONE} o={h}>but could not wake it</T>
      <T y={760} size={48} italic o={r("It would stay exactly that seed")}>it would stay exactly that seed, whatever was done to it</T>
    </>
  );
};

const S42: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  const wet = r("In wet soil it takes in water and swells", 2.2), leaf = r("With light and air, the leaf builds wood", 1.4);
  return (
    <>
      <T y={230} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>now watch the acorn</T>
      <Stage>
        <Acorn x={420} y={420} s={1.15} o={r("Dry, it is hard and closed")} />
        <g opacity={r("In wet soil it takes in water and swells")}>
          <Acorn x={960} y={415} s={1.15 + 0.5 * wet} />
          {[0, 1, 2].map((i) => <path key={i} d={`M${850 - i * 6} ${370 + i * 50} c-11 14 -11 26 0 30 c11 -4 11 -16 0 -30 Z`} fill="rgba(143,175,184,0.35)" stroke={CELADON} strokeWidth={1.5} />)}
        </g>
        <g opacity={leaf}>
          <Acorn x={1500} y={470} s={0.75} color={STONE} />
          <Sprout x={1500} y={440} s={1.7 * (0.5 + 0.5 * leaf)} />
        </g>
      </Stage>
      <T x={420} y={570} w={460} size={36} italic o={r("Dry, it is hard and closed")}>hard and closed</T>
      <T x={960} y={570} w={460} size={36} italic o={r("In wet soil it takes in water and swells")}>it takes in water and swells</T>
      <T x={1500} y={570} w={460} size={36} italic o={leaf}>the leaf builds wood</T>
      <T x={420} y={640} w={460} size={22} caps color={GOLD_BRIGHT} o={r("It was what the acorn is with dry air")}>with dry air</T>
      <T x={960} y={640} w={460} size={22} caps color={GOLD_BRIGHT} o={r("With water, it is something else")}>with water</T>
      <T x={1500} y={640} w={460} size={22} caps color={GOLD_BRIGHT} o={leaf}>with light and air</T>
      <T y={770} size={44} italic o={r("At every stage")}>at every stage, what it is only together with its conditions</T>
      <T y={860} size={22} caps color={STONE} o={r("That is all")}>that is all “the seed becomes a tree” ever meant</T>
    </>
  );
};

const S43: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  const m = ramp(t, a + 1, 9);
  return (
    <>
      <T y={250} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>ice melts in the hand</T>
      <Stage o={ramp(t, a + 0.4, 0.8)}>
        {[0, 1, 2].map((i) => {
          const ph = (t * 0.55 + i / 3) % 1;
          return <path key={i} d={`M${580 + i * 40} ${620 + ph * 110} c-9 12 -9 22 0 25 c9 -3 9 -13 0 -25 Z`} fill="rgba(143,175,184,0.35)" stroke={CELADON} strokeWidth={1.5} opacity={(1 - ph) * Math.min(1, m * 6)} />;
        })}
        <rect x={620 - 90 + 30 * m} y={600 - 180 + 110 * m} width={180 - 60 * m} height={180 - 110 * m} rx={14 + 20 * m} fill="rgba(143,175,184,0.28)" stroke={CELADON} strokeWidth={2} />
      </Stage>
      <T x={1280} y={440} w={900} size={44} italic o={ramp(t, a + 2.4, 0.8)}>being solid is not the ice's own nature</T>
      <T x={1280} y={580} w={900} size={64} italic color={GOLD_BRIGHT} o={r("It is solid with cold")}>it is solid with cold</T>
    </>
  );
};

const S44: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd, t } = useS();
  return (
    <>
      <T y={260} size={58} italic o={ramp(t, a + 0.4, 0.8)}>Empty, and able to grow, are one fact.</T>
      <Box x={960} y={420} w={860} h={110} label="emptiness, as a force that makes the seed grow" o={r("Emptiness is not a force")} cross={rd("Emptiness is not a force", 1.4)} dim={rd("Emptiness is not a force", 1.4)} />
      <T y={590} size={38} italic o={r("It is only that nothing in the seed stops")}>nothing in the seed stops water, warmth and light from making a difference</T>
      <T y={690} size={22} caps color={STONE} o={r("And the same conditions give the same result")}>the same conditions give the same result</T>
      <T x={760} y={800} w={800} size={52} italic color={GOLD_BRIGHT} o={r("And the same conditions give the same result")}>an acorn gives an oak, every time</T>
      <T x={1400} y={800} w={400} size={52} italic color={STONE} o={r("and never a cat")}>never a cat</T>
    </>
  );
};

const S45: React.FC<{ a: number }> = ({ a }) => {
  const { r, c, t } = useS();
  return (
    <>
      <T y={260} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>this is not about trees</T>
      <T y={400} size={44} italic o={r("If suffering existed by its own nature")}>if suffering existed by its own nature, it could not cease</T>
      <Big text="Suffering can end." at={c("is why suffering can end") - 0.6} top={520} size={100} color={GOLD_BRIGHT} />
      <T y={740} size={22} caps color={STONE} o={r("is why suffering can end")}>by the same emptiness that lets the acorn grow</T>
    </>
  );
};

// ---------------------------------------------------------------- scenes: continuity examined
const WAVE = "M300 500 C420 440 540 560 660 500 S900 440 1020 500 S1260 560 1380 500 S1560 450 1620 500";

const S46: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={240} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>the mind falls back once more</T>
      <T y={350} size={40} italic color={STONE} o={ramp(t, a + 2.2, 0.8)}>“no fixed seed, no fixed tree”</T>
      <Stage o={r("Just one unbroken flow")}><path d={WAVE} fill="none" stroke={TERRA} strokeWidth={3} strokeDasharray="1600" strokeDashoffset={1600 * (1 - r("Just one unbroken flow", 2))} /></Stage>
      <T y={640} size={54} italic o={r("Just one unbroken flow")}>“just one unbroken flow”</T>
      <T y={750} size={54} italic color={TERRA} o={r("And I am that flow")}>“and I am that flow”</T>
    </>
  );
};

const S47: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd, t } = useS();
  const thin = r("A stream made of self-standing moments", 1);
  return (
    <>
      <T y={230} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>the one join · between dying and being born</T>
      <Box x={620} y={420} w={440} label="the last moment" size={38} color={PARCHMENT} o={ramp(t, a + 0.8, 0.7) * (1 - thin)} />
      <Box x={1300} y={420} w={440} label="the next moment" size={38} color={PARCHMENT} o={ramp(t, a + 1.4, 0.7) * (1 - thin)} />
      <Stage o={thin}>
        {[...Array(26)].map((_, i) => <rect key={i} x={336 + i * 48} y={355} width={40} height={130} rx={3} fill={INK} stroke={PARCHMENT} strokeWidth={1.5} />)}
        <path d={WAVE} transform="translate(0 -80)" fill="none" stroke={TERRA} strokeWidth={3} />
        <Cross x={960} y={420} s={70} p={rd("only thinner, and more of them", 0.2)} />
      </Stage>
      <T y={590} size={40} italic o={r("If the last moment has wholly ceased")}>wholly ceased: nothing for the next to follow from</T>
      <T y={670} size={40} italic o={r("If it has not ceased")}>not ceased: the next has not begun</T>
      <T y={810} size={46} italic color={GOLD_BRIGHT} o={r("only thinner, and more of them")}>the snapshots again, only thinner, and more of them</T>
    </>
  );
};

const S48: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd, t } = useS();
  const car = r("No hidden carrier travels");
  return (
    <>
      <T y={230} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>Dōgen · one image</T>
      <Box x={520} y={400} w={420} label="firewood" dash size={44} o={ramp(t, a + 1.6, 0.7)} />
      <Box x={1400} y={400} w={420} label="ash" dash size={44} o={ramp(t, a + 2.6, 0.7)} />
      <Stage o={car}>
        <Arrow x1={750} x2={1170} y={400} color={TERRA} />
        <Cross x={960} y={400} s={40} p={rd("No hidden carrier travels", 1.2)} />
      </Stage>
      <T x={960} y={335} w={420} size={20} caps color={TERRA} o={car}>a hidden carrier</T>
      <T y={570} w={1400} size={38} italic o={r("Nevertheless, we should not take the view")}>“…we should not take the view that ash is its future and firewood is its past.”</T>
      <T y={740} size={44} italic color={GOLD_BRIGHT} o={car}>no hidden carrier travels</T>
      <T y={830} size={22} caps color={STONE} o={rd("No hidden carrier travels", 1.4)}>firewood into ash · acorn into oak · childhood into old age</T>
    </>
  );
};

const S49: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd, t } = useS();
  const oak = r("Link sprout, sapling and canopy");
  return (
    <>
      <T y={215} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>so how does continuity come about?</T>
      <T y={285} size={34} italic o={r("It needs a designation")}>a designation, to link two designated events</T>
      {["sprout", "sapling", "canopy"].map((l, i) => <Box key={l} x={440 + i * 520} y={400} w={320} h={96} label={l} dash size={36} o={oak} />)}
      <Stage o={rd("Link sprout, sapling and canopy", 1.2)}>
        <Ln x1={610} y1={400} x2={790} y2={400} color={GOLD_BRIGHT} dash="8 8" /><Ln x1={1130} y1={400} x2={1310} y2={400} color={GOLD_BRIGHT} dash="8 8" />
      </Stage>
      <T y={500} size={42} italic color={GOLD_BRIGHT} o={rd("Link sprout, sapling and canopy", 1.8)}>“this oak”</T>
      {["yesterday's promise", "today's breathing body", "tomorrow's plan"].map((l, i) => <Box key={l} x={440 + i * 520} y={630} w={400} h={96} label={l} dash size={32} o={rd("Link yesterday's promise", i * 1.3, 0.6)} />)}
      <Stage o={r("that is how the mere-I comes about")}>
        <Ln x1={650} y1={630} x2={750} y2={630} color={GOLD_BRIGHT} dash="8 8" /><Ln x1={1170} y1={630} x2={1270} y2={630} color={GOLD_BRIGHT} dash="8 8" />
      </Stage>
      <T y={735} size={46} italic color={GOLD_BRIGHT} o={r("that is how the mere-I comes about")}>the mere-I</T>
      <T y={830} size={22} caps color={STONE} o={r("The person, designated on body and mind")}>the person, designated on body and mind</T>
    </>
  );
};

const S50: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd, t } = useS();
  const third = r("The events are designated");
  return (
    <>
      <T y={230} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>one sentence, heard two ways</T>
      <Box x={480} y={400} w={640} h={150} label="solid moments, the link a fiction" sub="it ends in no one at all" subO={r("It ends in no one at all")} o={r("One keeps solid moments")} cross={rd("Neither is needed", 0)} dim={rd("Neither is needed", 0)} />
      <Box x={1440} y={400} w={640} h={150} label="a carrier underneath" sub="it ends in the one who never dies" subO={r("It ends in the one who never dies")} o={r("The other puts a carrier underneath")} cross={rd("Neither is needed", 0.5)} dim={rd("Neither is needed", 0.5)} />
      <T y={530} size={22} caps color={STONE} o={r("Neither is needed")}>neither is needed</T>
      <Box x={960} y={660} w={860} h={150} label="the events designated · the link designated" sub="and all of them function" subO={r("And all of them function")} dash o={third} />
      <T y={830} size={36} italic color={GOLD_BRIGHT} o={r("The mere-I remembers yesterday")}>the mere-I remembers yesterday, keeps its promises, and repays the debt</T>
    </>
  );
};

// ---------------------------------------------------------------- scenes: then what
const S51: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={250} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>essence was never needed · then what?</T>
      <T y={410} size={58} italic o={r("Dependent designations")}>Dependent designations.</T>
      <T y={540} size={58} italic o={r("Vivid appearances of regularities and patterns")}>Vivid appearances of regularities and patterns.</T>
      <T y={670} size={58} italic o={r("And emptiness")}>And emptiness.</T>
    </>
  );
};

const S52: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd, t } = useS();
  const fall = ((t * 0.7) % 1);
  return (
    <>
      <T y={230} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>the regularities are not softened</T>
      <Stage>
        <Flame x={520} y={470} s={0.75} o={r("Fire burns")} />
        <g opacity={r("A dropped stone falls")}>
          <Ln x1={1400} y1={360} x2={1400} y2={360 + 200 * fall * fall} dash="3 10" />
          <circle cx={1400} cy={370 + 200 * fall * fall} r={16} fill={STONE} />
        </g>
      </Stage>
      <T x={520} y={630} w={600} size={44} italic o={r("Fire burns")}>fire burns</T>
      <T x={1400} y={630} w={700} size={44} italic o={r("A dropped stone falls")}>a dropped stone falls, every time</T>
      <Box x={960} y={790} w={900} h={110} label="a law standing backstage, like a rail" o={r("But no law is found standing backstage")} cross={rd("But no law is found standing backstage", 1.6)} dim={rd("But no law is found standing backstage", 1.6)} />
    </>
  );
};

const S53: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd } = useS();
  return (
    <>
      <EditorialHeader eyebrow="no exception" title="Awareness, examined" at={a + 0.2} />
      <Box x={960} y={350} w={760} h={130} label="Presence, as a floor" sub="that floor for me, before 1997" o={r("Presence was that floor for me")} cross={rd("But an Awareness that is other than what it knows", -0.6)} dim={rd("But an Awareness that is other than what it knows", -0.6)} />
      <T x={520} y={530} w={800} size={40} italic o={r("But an Awareness that is other than what it knows")}>other than what it knows?</T>
      <T x={520} y={605} w={800} size={22} caps color={TERRA} o={rd("But an Awareness that is other than what it knows", 2)}>it could never meet it</T>
      <T x={1400} y={530} w={800} size={40} italic o={r("And one that is not other")}>not other?</T>
      <T x={1400} y={605} w={860} size={34} italic color={GOLD_BRIGHT} o={rd("And one that is not other", 1.6)}>found only with sights, sounds and thoughts</T>
      <T x={1400} y={670} w={860} size={22} caps color={GOLD_BRIGHT} o={rd("And one that is not other", 3.4)}>as dependent as they are</T>
      <T y={810} size={56} italic color={GOLD_BRIGHT} o={r("Not even emptiness is a floor")}>Not even emptiness is a floor.</T>
    </>
  );
};

// ---------------------------------------------------------------- scenes: the three sentences
const S54: React.FC<{ a: number }> = ({ a }) => {
  const { r, t } = useS();
  return (
    <>
      <T y={240} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>back to the three sentences</T>
      <T y={340} size={38} italic color={STONE} o={ramp(t, a + 0.9, 0.8)}>I was born · I am the same person, growing old · I will die</T>
      <T y={500} size={48} italic o={r("The freedom of this view cannot be handed over")}>the freedom of this view cannot be handed over</T>
      <T y={590} size={22} caps color={STONE} o={r("one more picture to hold")}>a description becomes one more picture to hold</T>
      <T y={760} size={54} italic color={GOLD_BRIGHT} o={r("What can be shown is how our default view")}>what can be shown: two obscurations</T>
    </>
  );
};

const S55: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  return (
    <>
      <EditorialHeader eyebrow="the default view" title="Two obscurations" at={a + 0.2} />
      <DiagramNode x={520} y={470} w={700} title="Cognitive" sub="things show up as standing from their own side" opacity={r("The first is cognitive")} accent={CELADON} />
      <T x={520} y={640} w={760} size={30} italic color={STONE} o={r("It is how the world looks before I think anything")}>not an opinion: how the world looks before I think anything</T>
      <DiagramNode x={1400} y={470} w={700} title="Emotional" sub="it follows from the first" opacity={r("The second is emotional")} />
      <T x={1400} y={640} w={780} size={30} italic color={STONE} o={r("there is something to get")}>something to get, something to lose, someone to protect</T>
    </>
  );
};

const S56: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd, t } = useS();
  const rows = [
    { l: "I was born.", ph: "A me from its own side", s: "a me from its own side, with a me-shaped hole before it" },
    { l: "I am the same person, growing old.", ph: "A core that stays the same", s: "a core that stays the same, and watches itself wear out" },
    { l: "I will die.", ph: "Either that me is wiped out", s: "that me is wiped out, or something in it survives untouched" },
  ];
  return (
    <>
      {rows.map((k, i) => (
        <React.Fragment key={i}>
          <T x={480} y={290 + i * 125} w={800} size={46} italic o={i === 0 ? ramp(t, a + 0.3, 0.7) : rd(k.ph, -2.4, 0.7)}>{k.l}</T>
          <T x={1380} y={290 + i * 125} w={920} size={31} italic color={STONE} o={r(k.ph)}>{k.s}</T>
        </React.Fragment>
      ))}
      <T y={670} size={24} caps color={TERRA} o={r("So there is terror")}>terror · or a grasping at something undying</T>
      <Box x={960} y={790} w={640} h={110} label="the same self-standing me" size={40} o={r("Both need the same self-standing me")} cross={rd("That me is what is not found", 0.2)} dim={rd("That me is what is not found", 0.2)} />
    </>
  );
};

const S57: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd, c, t } = useS();
  return (
    <>
      <T y={250} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>none of this is cheap</T>
      <Lines y={420} size={54} end={1e6} items={[
        { at: c("The body still fails"), text: "The body still fails.", italic: true },
        { at: c("People I love still die"), text: "People I love still die, and grief functions validly.", italic: true },
        { at: c("Non-arising takes away nothing that appears"), text: "Non-arising takes away nothing that appears, death included.", italic: true, color: GOLD_BRIGHT },
      ]} />
      <T y={580} size={22} caps color={STONE} o={r("What is examined is only the entity")}>what is examined is only</T>
      <Box x={500} y={720} w={760} h={120} label="the entity supposed to be annihilated" size={36} o={r("What is examined is only the entity")} cross={rd("What is examined is only the entity", 1.8)} dim={rd("What is examined is only the entity", 1.8)} />
      <Box x={1420} y={720} w={760} h={120} label="the entity supposed to survive" size={36} o={r("and the entity that was supposed to survive")} cross={rd("and the entity that was supposed to survive", 0.9)} dim={rd("and the entity that was supposed to survive", 0.9)} />
    </>
  );
};

const S58: React.FC<{ a: number }> = ({ a }) => {
  const { r, c } = useS();
  return (
    <>
      <Lines y={500} size={62} end={c("Not built") - 0.5} items={[
        { at: c("The acorn still grows") + 0.3, text: "The acorn still grows.", italic: true },
        { at: c("The debt is still repaid"), text: "The debt is still repaid.", italic: true },
        { at: c("The body still ages"), text: "The body still ages.", italic: true },
      ]} />
      <T y={360} size={76} italic o={r("Not built")}>Not built.</T>
      <T y={490} size={76} italic o={r("Not born")}>Not born.</T>
      <T y={660} size={76} italic color={GOLD_BRIGHT} o={r("What, unborn, could cease")}>What, unborn, could cease?</T>
    </>
  );
};

// ---------------------------------------------------------------- scenes added for AA91
const N10: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd, t } = useS();
  const ev = r("There are countless events", 1.2);
  const line = r("One line drawn from the first snapshot", 1.4);
  return (
    <>
      <T y={240} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>recall move three</T>
      <Box x={400} y={470} w={360} h={150} label="no tree" sub="first snapshot" dash size={40} o={ramp(t, a + 0.5, 0.8)} />
      <Box x={1520} y={470} w={360} h={150} label="tree" sub="second snapshot" dash size={40} o={ramp(t, a + 0.5, 0.8)} />
      <T y={340} size={40} italic o={r("Between no tree and tree there is no blank")}>between them there is no blank</T>
      <Stage o={ev * (1 - line * 0.65)}>
        {[...Array(27)].map((_, i) => <circle key={i} cx={640 + i * 25} cy={470 + [0, -16, 12, -6, 18, -12, 6][i % 7]} r={4} fill={PARCHMENT} opacity={0.8} />)}
      </Stage>
      <T y={600} size={20} caps color={STONE} o={ev}>countless events · all left out by the two snapshots</T>
      <Stage o={line}><Arrow x1={600} x2={1320} y={470} p={line} color={TERRA} /></Stage>
      <T y={690} size={50} italic color={GOLD_BRIGHT} o={r("The crossing is a short cut")}>The crossing is a short cut.</T>
      <T y={800} size={24} caps color={STONE} o={rd("One line drawn from the first snapshot", 1.2)}>one line, in place of everything that happened between them</T>
    </>
  );
};

const N1: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd, c, t } = useS();
  return (
    <>
      <T y={240} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>carved out from what?</T>
      <T y={335} size={60} italic color={GOLD_BRIGHT} o={r("From vivid appearing")}>From vivid appearing.</T>
      <Lines y={470} size={44} end={c("there is no block that was there first") - 0.4} items={[
        { at: c("is not anything at all"), text: "vivid empty appearing is not anything at all", italic: true },
        { at: c("I do not mean that nothing appears"), text: "I do not mean that nothing appears", italic: true },
        { at: c("Colour, sound and touch are plain and bright"), text: "colour, sound and touch are plain and bright", italic: true },
      ]} />
      <Box x={960} y={470} w={860} h={110} label="a block that was there first, waiting to be cut" o={r("there is no block that was there first")} cross={rd("there is no block that was there first", 1.6)} dim={rd("there is no block that was there first", 1.6)} />
      <T y={620} size={40} italic o={r("to what is carved out is a habit")}>to ascribe “thing” to what is carved out is a habit</T>
      <T y={715} size={50} italic color={GOLD_BRIGHT} o={r("It is never necessary for any explanation")}>never necessary, for any explanation</T>
      <T y={815} size={21} caps color={STONE} o={r("Patterns, conditions, theories")}>patterns · conditions · theories · mathematics · the laws of physics</T>
    </>
  );
};

const N2: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd } = useS();
  return (
    <>
      <EditorialHeader eyebrow="without thinghood" title="The two truths" at={a + 0.2} />
      <Box x={960} y={370} w={520} h={110} label="thinghood" size={40} o={r("if there is no thinghood")} cross={rd("if there is no thinghood", 1.2)} dim={rd("if there is no thinghood", 1.2)} />
      <T x={560} y={540} w={760} size={54} italic o={r("Conventionally designated")}>conventionally designated</T>
      <T x={1360} y={540} w={760} size={54} italic o={r("Ultimately empty")}>ultimately empty</T>
      <T y={670} size={24} caps color={STONE} o={r("the two truths are not recited")}>used this way, they are not recited</T>
      <T y={790} size={48} italic color={GOLD_BRIGHT} o={r("They do the work that thinghood was asked to do")}>they do the work that thinghood was asked to do</T>
    </>
  );
};

const N3: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd, t } = useS();
  const ghost = r("It seems there are many pages", 0.9) * (1 - rd("No page lies above the glass", 2.2, 1.2));
  const x = rd("No page lies above the glass", 0.2, 0.9);
  const roll = (t * 34) % 28;
  return (
    <>
      <T y={240} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>another example · scrolling a long page</T>
      <Stage o={ramp(t, a + 0.5, 0.8)}>
        <defs><clipPath id="aa91glass"><rect x={318} y={408} width={204} height={264} /></clipPath></defs>
        <rect x={305} y={395} width={230} height={290} rx={22} fill="rgba(12,13,18,0.6)" stroke={PARCHMENT} strokeWidth={2.5} />
        <g clipPath="url(#aa91glass)">
          {[...Array(12)].map((_, i) => <line key={i} x1={336} y1={400 + i * 28 - roll} x2={336 + [150, 168, 120, 160, 140, 168][i % 6]} y2={400 + i * 28 - roll} stroke={STONE} strokeWidth={3} strokeLinecap="round" opacity={0.75} />)}
        </g>
        <g opacity={ghost}>
          <rect x={318} y={275} width={204} height={106} rx={4} fill="none" stroke={STONE} strokeWidth={2} />
          <rect x={318} y={699} width={204} height={106} rx={4} fill="none" stroke={STONE} strokeWidth={2} />
          <Cross x={420} y={328} s={30} p={x} />
          <Cross x={420} y={752} s={30} p={x} />
        </g>
      </Stage>
      <T x={150} y={328} w={260} size={18} caps color={STONE} o={ghost}>a page above</T>
      <T x={150} y={752} w={260} size={18} caps color={STONE} o={ghost}>a page below</T>
      <T x={1230} y={325} w={1100} size={40} italic o={r("It seems there are many pages")}>it seems there are many pages</T>
      <T x={1230} y={390} w={1100} size={19} caps color={STONE} o={r("Something above, something below")}>something above · something below · already laid out</T>
      <T x={1230} y={470} w={1100} size={56} italic color={GOLD_BRIGHT} o={r("But is there")}>But is there?</T>
      <T x={1230} y={555} w={1100} size={40} italic o={r("No page lies above the glass")}>no page lies above the glass, and none below it</T>
      <T x={1230} y={630} w={1100} size={34} italic color={STONE} o={r("What shows is drawn afresh each moment")}>what shows is drawn afresh each moment</T>
      <T x={1230} y={685} w={1100} size={19} caps color={STONE} o={rd("What shows is drawn afresh each moment", 1.6)}>finger · program · stored data · power</T>
      <T x={1100} y={768} w={1500} size={30} italic color={STONE} o={r("With the tree, what is not showing")}>the tree, not showing: “non-existent” · the page, not showing: “there, out of view”</T>
      <T x={1100} y={836} w={1500} size={46} italic color={GOLD_BRIGHT} o={r("It is the same move")}>It is the same move.</T>
    </>
  );
};

const N4: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd, bt, t } = useS();
  return (
    <>
      <T y={240} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>notice what the mind keeps doing</T>
      <Box x={960} y={380} w={1000} h={140} label="something concrete, in order to explain" sub="a crossing · a contact · a core · a thread · a floor" subO={rd("something concrete in order to explain", 1.6)} size={38} o={r("something concrete in order to explain")} cross={rd("That something was never found", 0.9)} dim={rd("That something was never found", 0.9)} />
      <T y={500} size={22} caps color={TERRA} o={r("it was never needed")}>never found · never needed</T>
      <Box x={960} y={620} w={1000} h={140} label="the dependent designation of vivid happening" sub="which lacks any essence at all" subO={r("lacks any essence at all")} dash size={38} o={r("the dependent designation of vivid happening")} />
      <T y={735} size={22} caps color={STONE} o={r("This proves sufficient again and again")}>this proves sufficient, again and again</T>
      <T y={825} size={48} italic color={GOLD_BRIGHT} o={bt("all knots will untie", "No concepts or symbols need to be dropped")}>all knots will untie</T>
      <T y={825} size={42} italic color={GOLD_BRIGHT} o={r("No concepts or symbols need to be dropped")}>no concepts or symbols need to be dropped · concepts still explain</T>
    </>
  );
};

const N6: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd, t } = useS();
  const x = rd("The verses close that retreat", 0.3, 0.9);
  return (
    <>
      <T y={240} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>this matters more than it looks</T>
      <Box x={520} y={390} w={620} h={130} label="the flame" sub="empty: it depends on conditions" dash size={40} o={ramp(t, a + 1.2, 0.8)} />
      <Box x={1400} y={390} w={700} h={130} label="the conditions" sub="left standing, as solid factors" size={40} o={r("to leave the conditions standing as solid factors")} cross={x} dim={x} />
      <T y={520} size={22} caps color={TERRA} o={r("That only moves the own-nature")}>the own-nature, moved from the effect to its causes</T>
      <Box x={960} y={630} w={900} h={104} label="“everything is empty, except the conditions”" size={36} color={TERRA} o={r("Everything is empty, except the conditions")} cross={x} dim={x} />
      <T y={745} size={38} italic o={r("A wet match still does not light")}>a wet match still does not light</T>
      <T y={832} size={22} caps color={GOLD_BRIGHT} o={r("What is denied is that being a condition")}>denied: that being a condition is theirs from their own side</T>
    </>
  );
};

const N7: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd, t } = useS();
  const br = r("A bridge is needed only when", 0.9);
  const x = rd("To ask what carries over", -0.4, 0.9);
  return (
    <>
      <T y={240} size={26} caps color={GOLD} o={ramp(t, a + 0.3, 0.8)}>then what is it that is reborn?</T>
      <Box x={960} y={360} w={620} h={110} label="a carrier" sub="what the question looks for" size={40} o={r("The question looks for a carrier")} cross={rd("needs no bridge", 0.2)} dim={rd("needs no bridge", 0.2)} />
      <T y={500} size={54} italic color={GOLD_BRIGHT} o={rd("needs no bridge", -1.6)}>“Dependent on this, that is” needs no bridge.</T>
      <Box x={640} y={650} w={300} h={100} label="this" size={40} o={br} cross={x} dim={x} />
      <Box x={1280} y={650} w={300} h={100} label="that" size={40} o={br} cross={x} dim={x} />
      <Stage o={br * (1 - x)}><Ln x1={800} y1={650} x2={1120} y2={650} p={rd("A bridge is needed only when", 1.2, 1)} color={TERRA} w={3} /></Stage>
      <T y={610} size={18} caps color={TERRA} o={rd("A bridge is needed only when", 1.6) * (1 - x)}>a bridge</T>
      <T y={745} size={21} caps color={STONE} o={rd("A bridge is needed only when", 2.4)}>needed only for two finished things, with a gap between them</T>
      <T y={832} size={42} italic color={GOLD_BRIGHT} o={r("To ask what carries over")}>to ask what carries over is to ask again for a base</T>
    </>
  );
};

const N8: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd, t } = useS();
  return (
    <>
      <Box x={960} y={330} w={820} h={120} label="Awareness, taken as a ground" size={40} o={ramp(t, a + 0.4, 0.8)} cross={ramp(t, a + 2.2, 0.9)} dim={ramp(t, a + 2.2, 0.9)} />
      <T y={480} size={58} italic color={GOLD_BRIGHT} o={r("I do not refute luminous clarity")}>I do not refute luminous clarity.</T>
      <T y={590} size={42} italic o={r("It is the vivid appearing itself")}>it is the vivid appearing itself</T>
      <T y={660} size={22} caps color={STONE} o={r("it is empty like everything else")}>empty, like everything else</T>
      <T x={600} y={800} w={800} size={52} italic o={r("The taste is kept")}>The taste is kept.</T>
      <T x={1340} y={800} w={900} size={52} italic color={GOLD_BRIGHT} o={r("Only the floor is removed")}>Only the floor is removed.</T>
    </>
  );
};

const N9: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd } = useS();
  return (
    <>
      <EditorialHeader eyebrow="a realist's phrase" title="“Only conventional”" at={a + 0.2} />
      <Box x={960} y={390} w={900} h={130} label="something more solid, behind convention" sub="for convention to fall short of" size={38} o={r("needs something more solid behind convention")} cross={rd("Look for that something", 1.8)} dim={rd("Look for that something", 1.8)} />
      <T y={540} size={38} italic o={r("So cause and effect")}>cause and effect · the promise I keep · the person in front of me</T>
      <T y={630} size={50} italic color={GOLD_BRIGHT} o={r("all of it is there, and nowhere else")}>all of it is there, and nowhere else</T>
      <T y={745} size={36} italic color={STONE} o={r("Emptiness does not make convention weightless")}>emptiness does not make convention weightless</T>
      <T y={832} size={48} italic color={GOLD_BRIGHT} o={r("It leaves it everything")}>It leaves it everything.</T>
    </>
  );
};

// ---------------------------------------------------------------- scenes added for the twelve links (article Step 8), 1 Jan 2027
const Q1: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  return (
    <>
      <T y={180} size={22} caps color={STONE} o={r("The tradition states all this as twelve links")}>the tradition states it as</T>
      <T y={270} size={64} italic color={GOLD_BRIGHT} o={r("The tradition states all this as twelve links")}>Twelve links</T>
      <T y={390} size={30} italic o={r("With ignorance, formations")}>ignorance · formations · consciousness · name-and-form · six sense bases · contact</T>
      <T y={450} size={30} italic o={r("With ignorance, formations")}>feeling · craving · grasping · becoming · birth · ageing and death</T>
      <T y={550} size={24} caps color={STONE} o={r("That is how suffering comes about")}>forward · how suffering comes about</T>
      <T y={610} size={24} caps color={GOLD} o={r("And the release runs the other way")}>reverse · the release</T>
      <T y={740} size={52} italic color={GOLD_BRIGHT} o={r("keeps every link")}>Nāgārjuna keeps every link.</T>
      <T y={830} size={34} italic o={r("What changes is how they are read")}>What changes is how they are read.</T>
    </>
  );
};

const Q2: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd } = useS();
  const x = rd("I do not say the tradition teaches this", 0.3);
  const o = r("Twelve things in a row");
  return (
    <>
      <T y={180} size={22} caps color={STONE} o={r("Read with own-nature, the formula becomes a machine")}>read with own-nature</T>
      <T y={270} size={52} italic o={r("Read with own-nature, the formula becomes a machine")}>The formula becomes a machine.</T>
      <Box x={330} y={450} w={340} h={110} label="ignorance" size={32} o={o} cross={x} dim={x} />
      <T x={540} y={450} w={80} size={40} color={STONE} o={o}>→</T>
      <Box x={750} y={450} w={340} h={110} label="formations" size={32} o={o} cross={x} dim={x} />
      <T x={960} y={450} w={80} size={40} color={STONE} o={o}>→</T>
      <Box x={1170} y={450} w={340} h={110} label="… craving …" size={32} o={o} cross={x} dim={x} />
      <T x={1380} y={450} w={80} size={40} color={STONE} o={o}>→</T>
      <Box x={1590} y={450} w={340} h={110} label="ageing and death" size={32} o={o} cross={x} dim={x} />
      <T y={620} size={36} italic color={STONE} o={r("Release would mean breaking the machine")}>release would mean breaking the machine</T>
      <T y={750} size={40} italic o={r("I do not say the tradition teaches this")}>I do not say the tradition teaches this.</T>
      <T y={830} size={28} italic color={STONE} o={r("I do not say the tradition teaches this")}>it is what the formula turns into under the default view</T>
    </>
  );
};

const Q3: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd, bt } = useS();
  const o1 = bt("Look again", "And ignorance is not a dark cause in the past");
  const x = rd("But three self-standing things cannot meet", 0.3);
  return (
    <>
      <T y={180} size={22} caps color={STONE} o={o1 * r("Contact is called the coming together of three")}>contact · the coming together of three</T>
      <Box x={480} y={340} w={380} h={110} label="form" size={34} o={o1 * r("Contact is called the coming together of three")} cross={x} dim={x} />
      <Box x={960} y={340} w={380} h={110} label="eye" size={34} o={o1 * r("Contact is called the coming together of three")} cross={x} dim={x} />
      <Box x={1440} y={340} w={380} h={110} label="consciousness" size={34} o={o1 * r("Contact is called the coming together of three")} cross={x} dim={x} />
      <T y={520} size={52} italic color={GOLD_BRIGHT} o={o1 * r("Seeing is vivid, and no three are found")}>Seeing is vivid, and no three are found.</T>
      <T y={650} size={32} italic color={STONE} o={o1 * r("Feeling is feeling only with contact")}>feeling only with contact · craving only of a feeling</T>
      <T y={780} size={44} italic o={o1 * r("The links are named with one another")}>The links are named with one another.</T>
      <T y={260} size={22} caps color={STONE} o={r("And ignorance is not a dark cause in the past")}>ignorance</T>
      <T y={370} size={40} italic color={STONE} o={r("And ignorance is not a dark cause in the past")}>not a dark cause in the past</T>
      <T y={530} size={76} italic color={GOLD_BRIGHT} o={r("It is the reifying, now")}>the reifying, now</T>
      <T y={680} size={32} italic o={r("It is the reifying, now")}>each time a designation is forgotten</T>
    </>
  );
};

const Q4: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd } = useS();
  const x = rd("It can be released only because every link is empty", 0.2);
  return (
    <>
      <T y={170} size={22} caps color={STONE} o={r("So why can the chain be released at all")}>why can the chain be released at all?</T>
      <Box x={960} y={320} w={1100} h={130} label="suffering, existing by its own nature" sub="it could not cease" size={38} o={r("if suffering existed by its own nature, it could not cease")} cross={x} dim={x} />
      <T y={490} size={52} italic color={GOLD_BRIGHT} o={r("It can be released only because every link is empty")}>Only because every link is empty.</T>
      <T y={620} size={32} italic color={STONE} o={r("When the reifying ends")}>not knocked down link by link · nothing to stand on</T>
      <T y={730} size={40} italic o={r("Seeing and feeling go on")}>Seeing and feeling go on.</T>
      <T y={840} size={48} italic color={GOLD_BRIGHT} o={r("What ends is the grasping, not the world")}>What ends is the grasping, not the world.</T>
    </>
  );
};

// ---------------------------------------------------------------- scenes added for Step 8 (the taste), 1 Jan 2027
const P1: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd, bt } = useS();
  const o = bt("One more step", "Hit a bell, and look for the sound");
  return (
    <>
      <T y={430} size={24} caps color={STONE} o={o}>one more step</T>
      <T y={540} size={84} italic color={GOLD_BRIGHT} o={o}>The taste</T>
      <T y={660} size={40} italic o={o}>what the practice leans on</T>
      <T y={190} size={22} caps color={STONE} o={r("Hit a bell, and look for the sound")}>hit a bell, and look for the sound</T>
      <T y={300} size={64} italic color={GOLD_BRIGHT} o={r("It is vivid")}>It is vivid.</T>
      <T y={400} size={38} italic o={r("It is not in the bell")}>not in the bell · the air · the ear · the mind</T>
      <Box x={960} y={570} w={1100} h={120} label="arising · ceasing · coming · going" sub="said of an “it”" size={40} o={r("arising and ceasing, coming and going")} cross={rd("They are not refuted one by one", 0.2)} dim={rd("They are not refuted one by one", 0.2)} />
      <T y={740} size={36} italic color={STONE} o={r("They are not refuted one by one")}>not refuted one by one</T>
      <T y={850} size={60} italic color={GOLD_BRIGHT} o={r("They do not get started")}>They do not get started.</T>
    </>
  );
};

const P2: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  return (
    <>
      <T y={190} size={52} italic o={r("The words stay")}>The words stay.</T>
      <T y={280} size={34} italic color={STONE} o={r("a wet match does not light")}>the bell still rings · a wet match does not light</T>
      <T y={410} size={22} caps color={GOLD} o={r("This is the two truths")}>the two truths, with nothing added</T>
      <Box x={540} y={610} w={720} h={170} dash label="No “it” is found" sub="ultimately empty" size={40} o={r("ultimately empty")} />
      <Box x={1380} y={610} w={720} h={170} dash label="The word still works" sub="conventionally designated" size={40} o={r("conventionally designated")} />
    </>
  );
};

const P3: React.FC<{ a: number }> = ({ a }) => {
  const { r } = useS();
  return (
    <>
      <EditorialHeader eyebrow="one view" title="Two modes of practice" at={a + 0.2} />
      <T x={520} y={400} w={760} size={22} caps color={STONE} o={r("In the first, luminous clarity is in front")}>the first</T>
      <T x={520} y={500} w={760} size={48} italic o={r("In the first, luminous clarity is in front")}>luminous clarity in front</T>
      <T x={520} y={590} w={760} size={30} italic color={STONE} o={r("In the first, luminous clarity is in front")}>the brightness and vividness of what appears</T>
      <T x={1400} y={400} w={760} size={22} caps color={GOLD} o={r("In the second, the lack of essence is in front")}>the second</T>
      <T x={1400} y={500} w={760} size={48} italic color={GOLD_BRIGHT} o={r("In the second, the lack of essence is in front")}>the lack of essence in front</T>
      <T x={1400} y={590} w={760} size={30} italic color={STONE} o={r("but it is secondary")}>luminous clarity: important, but secondary</T>
      <T y={800} size={36} italic o={r("It is seen in how appearance can shift")}>seen in how appearance can shift, open and respond</T>
    </>
  );
};

const P4: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd, bt } = useS();
  const o1 = bt("The difference matters for the path", "If the lack of essence is in front");
  return (
    <>
      <T y={180} size={22} caps color={STONE} o={o1}>if the wordless, luminous nature matters most</T>
      <Box x={960} y={370} w={900} h={130} label="concepts: a layer that stands in the way" size={38} o={o1 * r("then concepts stand in the way")} cross={rd("I thought so too at first", 2.2)} dim={rd("I thought so too at first", 2.2)} />
      <T y={560} size={54} italic o={o1 * r("the path becomes subtraction")}>The path becomes subtraction.</T>
      <T y={720} size={38} italic color={STONE} o={o1 * r("I thought so too at first")}>I thought so too at first.</T>
      <T y={180} size={22} caps color={GOLD} o={r("If the lack of essence is in front")}>if the lack of essence is in front</T>
      <T y={330} size={60} italic color={GOLD_BRIGHT} o={r("nothing has to be removed")}>Nothing has to be removed.</T>
      <T y={500} size={40} italic o={r("A thing is picked out")}>a thing is picked out · it works · it is not found</T>
      <T y={700} size={52} italic color={GOLD_BRIGHT} o={r("What ends is the reifying")}>What ends is the reifying, not the naming.</T>
    </>
  );
};

const P5: React.FC<{ a: number }> = ({ a }) => {
  const { r, rd } = useS();
  const x = rd("are not two layers", 0.6);
  return (
    <>
      <T y={170} size={44} italic o={r("And a wordless perception is not a given either")}>A wordless perception is not a given either.</T>
      <T y={250} size={30} italic color={STONE} o={r("It depends on its conditions")}>it depends on its conditions, as a thought does</T>
      <Box x={960} y={420} w={760} h={100} label="concepts: an overlay" size={36} o={r("are not two layers")} cross={x} dim={x} />
      <Box x={960} y={550} w={760} h={100} label="wordless perception: a base" size={36} o={r("are not two layers")} cross={x} dim={x} />
      <T y={700} size={44} italic o={r("They are finer than that")}>finer than that, and seamless</T>
      <T y={840} size={72} italic color={GOLD_BRIGHT} o={r("There is no down")}>There is no down.</T>
    </>
  );
};

const P6: React.FC<{ a: number }> = ({ a }) => {
  const { r, bt } = useS();
  const o1 = bt("Over time the taste evens out", "there is a taste of unfathomable depth");
  const o2 = bt("there is a taste of unfathomable depth", "Even this depth is a taste");
  return (
    <>
      <T y={220} size={60} italic color={GOLD_BRIGHT} o={o1}>Over time the taste evens out.</T>
      <T y={400} size={42} italic o={o1 * r("A thought is as essenceless as a sound")}>a thought is as essenceless as a sound</T>
      <T y={520} size={42} italic o={o1 * r("Mind or matter")}>mind or matter: it does not matter</T>
      <T y={680} size={52} italic color={GOLD_BRIGHT} o={o1 * r("Both are light")}>light · weightless · malleable</T>
      <T y={230} size={22} caps color={STONE} o={o2}>and yet, ironically</T>
      <T y={360} size={62} italic color={GOLD_BRIGHT} o={o2}>a taste of unfathomable depth</T>
      <T y={460} size={36} italic o={o2}>full and immeasurable</T>
      <T y={640} size={38} italic color={STONE} o={o2 * r("What has an essence has a bottom")}>what has an essence has a bottom</T>
      <T y={760} size={44} italic o={o2 * r("What has none has no bottom to reach")}>what has none: no bottom to reach, no edge where it stops</T>
      <T y={430} size={66} italic o={r("Even this depth is a taste")}>Even this depth is a taste.</T>
      <T y={580} size={66} italic color={GOLD_BRIGHT} o={r("It is not a ground")}>It is not a ground.</T>
    </>
  );
};

type SceneDef = { ph: string; lead?: number; C: React.FC<{ a: number }>; tr?: "dissolve" | "rack" | "dip" };
const SCENES: SceneDef[] = [
  { ph: "Plant an acorn", lead: 0.4, C: S01 },
  { ph: "It feels like a plain report", C: S02 },
  { ph: "I am John Tan", C: S03, tr: "dip" },
  { ph: "This is not a side question", C: S04 },
  { ph: "Root Verses on the Middle Way", C: S05 },
  { ph: "The idea is made in four moves", C: S06, tr: "dip" },
  { ph: "Move one", C: S07 },
  { ph: "It is like taking two snapshots", C: S08 },
  { ph: "Move two", C: S09, tr: "rack" },
  { ph: "Carved out from what", C: N1, tr: "rack" },
  { ph: "This is why the two truths are important", C: N2 },
  { ph: "Move three", C: S10, tr: "rack" },
  { ph: "Non-existence is not something found", C: S11 },
  { ph: "Move four", C: S12, tr: "rack" },
  { ph: "Recall from move three", C: N10 },
  { ph: "Lay the two snapshots side by side", C: S13 },
  { ph: "And what happened between the two snapshots", C: S14 },
  { ph: "A comparison helps here", C: S15, tr: "dip" },
  { ph: "Here I part from Hoffman", C: S16 },
  { ph: "Another example", C: N3, tr: "rack" },
  { ph: "We will not be used to this view", C: S17, tr: "rack" },
  { ph: "The same pattern makes", C: S18, tr: "dip" },
  { ph: "When there are many things", C: S19 },
  { ph: "Identity is made the same way", C: S20, tr: "rack" },
  { ph: "Said of me", C: S21 },
  { ph: "And continuity", C: S22, tr: "rack" },
  { ph: "A crossing, a contact, a core, a thread", C: S23 },
  { ph: "Notice what the mind keeps doing", C: N4, tr: "rack" },
  { ph: "Is the fault, then, in concepts", C: S24 },
  { ph: "Now the verses can be read", C: S25, tr: "dip" },
  { ph: "His way is to examine the flame", C: S26a },
  { ph: "He examines every possible way", C: S26 },
  { ph: "Why examine every possibility", C: S26c },
  { ph: "And the conditions", C: S27 },
  { ph: "It is the same with hearing", C: S28 },
  { ph: "This matters more than it looks", C: N6 },
  { ph: "Then he asks the same of ceasing", C: S29, tr: "rack" },
  { ph: "Non-arising does not mean that nothing appears", C: S30 },
  { ph: "These verses can be cryptic", C: S31 },
  { ph: "And what does this mean in direct experience", C: S32, tr: "rack" },
  { ph: "When production gives way", C: S33, tr: "dip" },
  { ph: "Take a cup and a plate", C: S34 },
  { ph: "And this does not make all things One", C: S35 },
  { ph: "So one thing is not a meeting", C: S36 },
  { ph: "My hand does touch the table", C: S37 },
  { ph: "Strike a bell softly", C: S38, tr: "rack" },
  { ph: "Now the hardest case again", C: S39, tr: "dip" },
  { ph: "opponents threw this at him", lead: 0.9, C: S40 },
  { ph: "Take it slowly", C: S41 },
  { ph: "Now watch the acorn", C: S42, tr: "rack" },
  { ph: "Ice melts in the hand", C: S43 },
  { ph: "So empty, and able to grow, are one fact", C: S44 },
  { ph: "This is not about trees", C: S45 },
  { ph: "Then the mind falls back once more", C: S46, tr: "dip" },
  { ph: "presses the one join", lead: 0.9, C: S47 },
  { ph: "says the same with one image", lead: 0.7, C: S48 },
  { ph: "So how does continuity come about", C: S49 },
  { ph: "That sentence can be heard two ways", C: S50 },
  { ph: "Then what is it that is reborn", C: N7, tr: "rack" },
  { ph: "When it is seen that essence was never needed", C: S51, tr: "dip" },
  { ph: "The regularities are not softened", C: S52 },
  { ph: "And Awareness is no exception", C: S53 },
  { ph: "What I refute is Awareness taken as a ground", C: N8 },
  { ph: "One more thing", C: N9, tr: "dip" },
  { ph: "So back to the three sentences", C: S54, tr: "dip" },
  { ph: "The first is cognitive", C: S55 },
  { ph: "A me from its own side", lead: 1.5, C: S56 },
  { ph: "I do not want to make any of this cheap", C: S57 },
  { ph: "The tradition states all this as twelve links", C: Q1, tr: "dip" },
  { ph: "Read with own-nature, the formula becomes a machine", C: Q2 },
  { ph: "Look again", C: Q3 },
  { ph: "So why can the chain be released at all", C: Q4, tr: "rack" },
  { ph: "One more step", C: P1, tr: "dip" },
  { ph: "The words stay", C: P2 },
  { ph: "I see two modes of practice", lead: 1.6, C: P3, tr: "rack" },
  { ph: "The difference matters for the path", C: P4 },
  { ph: "And a wordless perception is not a given either", C: P5, tr: "rack" },
  { ph: "Over time the taste evens out", C: P6, tr: "rack" },
  { ph: "The acorn still grows", C: S58, tr: "rack" },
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
