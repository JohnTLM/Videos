// Anatta to Emptiness, Bonus: What "Conventional" Means. Episode 99.
// (EBooks Bonus Articles/what-conventional-means, 1 Dec 2026.)
// Arc: ten teachers, ten answers -> the word's three meanings (one a fault, two how things work) -> how the traditions
// place the ultimate -> the real split: something else, or the emptiness of this world -> two questions -> why it is
// harder than emptiness: emptiness has a shape, convention has none -> the side door: hidden stuff or nowhere ->
// "isn't this relativism?": conventions checked by conventions, the circle -> the practice trap: labels over pure
// presence -> the decisive turn: no ground, no things, how is this world met? -> three tempting answers -> the answer ->
// the painted rice cake -> even spontaneous presence is conventional -> a contested reading -> how I hold it.
// Stance: no ground is ever drawn except to be struck; the painting has nothing unpainted behind it.
// Cue phrases avoid respelled names (Nagarjuna, Candrakirti, samvrti, Abhidharma, Yogacara, Dogen, Vajira, Vedanta).
import React from "react";
import { AbsoluteFill } from "remotion";
import {
  At, Background, Bokeh, Chip, CHALK, DIM, DrawPath, GOLD, Glow, ICE, Mood, Reveal,
  Scene, Strike, TEAL, VIOLET, WARM, pop, ramp, useCue, useT,
} from "../lib";

// Copied verbatim from the script, in narration order. No respelled words inside.
export const PHRASES = [
  "Ask ten teachers what conventional reality is", "It's just concepts", "It's the relative level", "It's illusion",
  "It's how things appear to the deluded", "It's what we agree on", "It's fully real", "It doesn't exist for a Buddha",
  "They cannot all mean the same thing", "no one tells you which meaning is in play",
  "the one I find hardest to hand over", "It is harder than emptiness",
  "Start with the word itself", "draws out three meanings in it",
  "The first is concealment", "by presenting them as standing there on their own",
  "The second is mutual dependence", "The third is worldly convention", "Naming, signs and agreement",
  "The first meaning is a fault", "The second and third are simply how things work",
  "conventional reality is delusion, see through it", "conventional reality is fully valid, never deny it",
  "They are holding different ends of it",
  "Now look at how the traditions use it", "speak of the world's names and usages", "without getting stuck on them",
  "we use the word", "is the convention we use",
  "took this further", "But underneath, they said, are real elements", "These are what is truly there",
  "puts the ultimate in a perfected nature", "from outside Buddhism", "But Brahman stands behind it",
  "does something different", "the ultimate is not something else at all", "It is the emptiness of this very world",
  "the ultimate cannot even be taught",
  "Look across these and you see the real split", "For some, the ultimate is something else",
  "For others, the ultimate is only the emptiness of the conventional itself",
  "that split decides everything", "a surface over the real", "There is nothing under it",
  "So when you read a teacher on", "First, what is it being contrasted with",
  "Second, is it to be kept, or left behind", "it is left behind, and rightly", "it is never left behind",
  "Not even by a Buddha", "He still ate", "Most arguments about convention dissolve",
  "Why, then, is it harder than emptiness", "Emptiness has a shape", "and you do not find it",
  "is clean", "the release can be tasted",
  "Convention has no such shape", "It is an affirmation without a ground", "and it carries you",
  "and the hand is burnt", "and it is not a snake", "The lamp proves it", "There is only the world, working",
  "what makes it work so reliably",
  "That question is the old habit coming back through the side door", "In a hidden stuff",
  "Then convention is secretly backed by something real", "Or nowhere", "Then convention is only agreement",
  "Both answers share one assumption", "to be real is to be real from its own side",
  "reliability needs no backer",
  "A fair critic will push here", "what makes one right and another wrong",
  "nothing outside them does", "Conventions are checked by other conventions", "The lamp by the eyes that see the rope",
  "The eyes by the hand that ties the load", "whether the load stays tied",
  "This is circular", "And the circle is not a flaw", "a judge standing outside every convention",
  "That judge is exactly the ground that was never found",
  "Relativism makes the opposite mistake", "anything goes", "a forged passport still fails at the border",
  "never the other way", "The checking is dependent", "It is not arbitrary",
  "There is a second reason convention is hard", "After the realisation of I AM",
  "laid over pure experience", "Presence feels real", "The labels feel added on",
  "I lived in that picture for a long time", "there is no unlabelled experience underneath",
  "Vividness and designation are mixed through and through",
  "Now I come to what, for me, was the decisive turn", "It came only when two supports had both gone",
  "One was an ultimate reality as a basis", "The other was things",
  "one question was left, and it would not go away",
  "then how is this very world, so undeniably met, to be understood",
  "The tea is hot", "The bus comes at ten past eight", "A friend weeps at a funeral", "None of this is in doubt",
  "So what is it", "Three answers tempt the mind", "Nothing, the world is illusion", "But the hand still burns",
  "Mind, it is all projection", "That only puts a new ground where the old one was",
  "Mystery, it cannot be said", "But silence keeps the",
  "The insight was that the question already has its answer", "and that is all it ever was",
  "Formed in the meeting of conditions", "Picked out and named", "Reliable and correctable, and working",
  "was always the mark of conditions meeting",
  "said it long ago", "everything makes sense", "only because nothing anchors them",
  "gives the picture", "a painted rice cake does not satisfy hunger", "the real food is somewhere else",
  "a real, unpainted cake standing behind the painting",
  "turns it over", "all phenomena are a painting", "other than a painted rice cake",
  "Without painted hunger, you never become a true person",
  "When there is no substrate, conventional reality is the painted rice cake",
  "There is no unpainted cake behind the painting", "And no unpainted hunger either", "And the painted cake feeds",
  "While I held a ground", "there is nothing for the painting to fall short of",
  "This reaches further than we might like", "Even spontaneous presence is conventional",
  "So are presence, luminosity", "Each is singled out and named",
  "the habit tries to build a new one", "a ground giving off appearances from nowhere",
  "it loses nothing of its vividness", "It loses only the floor",
  "I should say plainly that this is a contested reading", "is true only for those whose seeing is concealed",
  "it is mere convention, like a reflection", "builds on these lines",
  "a buddha does not meet conventional truth at all", "I do not think it is simply wrong",
  "Where we differ is narrower than it looks", "a buddha's seeing has no concealment in it",
  "declines to call what such seeing meets", "I keep the word for dependence and usage",
  "It is not the view from nowhere",
  "So here is how I hold it", "Conventional reality is the only reality there is", "Fully valid, and correctable",
  "With nothing behind it, and nothing under it", "is not a demotion", "once the floor is gone",
];

const M = {
  night: { a: "rgba(14,14,46,0.75)", b: "rgba(40,30,90,0.5)", c: "rgba(12,22,48,0.5)" },
  indigo: { a: "rgba(40,36,120,0.55)", b: "rgba(170,125,50,0.36)", c: "rgba(30,60,120,0.32)" },
  gold: { a: "rgba(190,140,55,0.48)", b: "rgba(70,50,150,0.44)", c: "rgba(40,90,130,0.3)" },
  deep: { a: "rgba(28,30,100,0.58)", b: "rgba(100,60,150,0.42)", c: "rgba(30,80,110,0.3)" },
  ember: { a: "rgba(120,60,50,0.42)", b: "rgba(55,40,120,0.5)", c: "rgba(160,110,45,0.3)" },
  jade: { a: "rgba(40,105,95,0.44)", b: "rgba(160,120,50,0.36)", c: "rgba(45,50,125,0.36)" },
};

// ---------------------------------------------------------------- helpers (as in AE98)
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
const Box: React.FC<{ c: string; w?: number; title: string; sub?: string; sub2?: string; dashed?: boolean; ts?: number }> =
  ({ c, w = 460, title, sub, sub2, dashed, ts = 36 }) => (
    <div style={{ width: w, padding: "20px 18px", borderRadius: 18, border: `3px ${dashed ? "dashed" : "solid"} ${c}`, background: "rgba(10,12,30,0.72)",
      boxShadow: `0 0 30px ${c}44`, textAlign: "center" }}>
      <Wd c={c} s={ts} serif>{title}</Wd>
      {sub ? <div style={{ marginTop: 10 }}><Wd c={CHALK} s={24}>{sub}</Wd></div> : null}
      {sub2 ? <div style={{ marginTop: 4 }}><Wd c={CHALK} s={24}>{sub2}</Wd></div> : null}
    </div>
  );
/** A box struck through at `strikeAt`. */
const SBox: React.FC<{ c: string; w?: number; title: string; sub?: string; strikeAt: number; dashed?: boolean; ts?: number }> =
  ({ strikeAt, ...p }) => <div style={{ position: "relative" }}><Box {...p} /><Strike at={strikeAt} /></div>;
/** A scene title at the top, held until `until`. */
const Title: React.FC<{ text: string; c?: string; until?: string; at?: number }> = ({ text, c = CHALK, until, at = 0.2 }) => {
  const { t } = useT();
  const cue = useCue();
  const out = until ? 1 - ramp(t, cue(until), 0.4) : 1;
  return <At x={960} y={100} o={ramp(t, at, 0.6) * out}><Wd c={c} s={44} serif>{text}</Wd></At>;
};
const Lamp: React.FC<{ c?: string; flame?: number; size?: number }> = ({ c = GOLD, flame = 1, size = 140 }) => (
  <svg width={size} height={size} viewBox="0 0 140 140" style={{ overflow: "visible" }}>
    <path d="M20 96 C40 124 100 124 120 96 Z" fill="rgba(228,194,122,0.25)" stroke={c} strokeWidth={4} />
    <path d="M70 92 C52 70 62 46 70 26 C78 46 88 70 70 92 Z" fill={c} opacity={0.75 * flame}
      style={{ filter: `drop-shadow(0 0 ${14 * flame}px ${c})` }} />
  </svg>
);
const Arrow: React.FC<{ w?: number; c?: string; p?: number; rot?: number }> = ({ w = 300, c = CHALK, p = 1, rot = 0 }) => (
  <svg width={w} height={40} viewBox={`0 0 ${w} 40`} style={{ overflow: "visible", transform: `rotate(${rot}deg)` }}>
    <DrawPath d={`M10 20 L${w - 10} 20`} p={p} color={c} width={4} len={w} />
    <path d={`M${w - 26} 8 L${w - 8} 20 L${w - 26} 32`} fill="none" stroke={c} strokeWidth={4} opacity={p} />
  </svg>
);

// ---------------------------------------------------------------- drawings
/** A chariot: box, pole and two wheels. `dashed` = looked for, not found. */
const Chariot: React.FC<{ p: number; c?: string; dashed?: boolean }> = ({ p, c = CHALK, dashed }) => (
  <svg width={420} height={240} viewBox="0 0 420 240" style={{ overflow: "visible" }}>
    <g strokeDasharray={dashed ? "14 12" : undefined}>
      <DrawPath d="M90 70 L300 70 L300 150 L90 150 Z" p={p} color={c} width={5} len={600} />
      <DrawPath d="M300 120 L410 100" p={p} color={c} width={5} len={130} />
      <DrawPath d="M150 190 m-42 0 a42 42 0 1 0 84 0 a42 42 0 1 0 -84 0" p={p} color={c} width={5} len={270} />
      <DrawPath d="M260 190 m-42 0 a42 42 0 1 0 84 0 a42 42 0 1 0 -84 0" p={p} color={c} width={5} len={270} />
    </g>
  </svg>
);
/** A coiled rope. */
const Rope: React.FC<{ p: number; c?: string }> = ({ p, c = GOLD }) => (
  <svg width={360} height={160} viewBox="0 0 360 160" style={{ overflow: "visible" }}>
    <DrawPath d="M20 120 C60 40 120 40 140 90 C160 140 220 140 240 90 C260 40 320 40 340 110" p={p} color={c} width={9} len={620} glow />
  </svg>
);
/** Two storeys: a surface over a floor. */
const Storeys: React.FC<{ p: number; top: string; bottom: string; strikeAt?: number }> = ({ p, top, bottom, strikeAt }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18, opacity: p }}>
    <Box c={CHALK} w={420} title={top} ts={28} />
    <div style={{ position: "relative" }}>
      <Box c={WARM} w={420} title={bottom} ts={28} dashed />
      {strikeAt !== undefined ? <Strike at={strikeAt} /> : null}
    </div>
  </div>
);
/** A picture frame with a rice cake painted in it; an unpainted cake may sit (dashed) behind. */
const PaintedCake: React.FC<{ p: number; behind?: number; struck?: number }> = ({ p, behind = 0, struck = 0 }) => (
  <svg width={520} height={420} viewBox="0 0 520 420" style={{ overflow: "visible" }}>
    <g opacity={behind * (1 - struck)}>
      <ellipse cx={330} cy={150} rx={120} ry={60} fill="none" stroke={DIM} strokeWidth={4} strokeDasharray="12 10" />
      <text x={330} y={70} fill={DIM} fontSize={26} textAnchor="middle" fontFamily="SourceSans">the "real" cake?</text>
    </g>
    <DrawPath d="M60 90 L440 90 L440 380 L60 380 Z" p={p} color={GOLD} width={8} len={1400} glow />
    <g opacity={p}>
      <ellipse cx={250} cy={260} rx={130} ry={56} fill="rgba(240,226,190,0.55)" stroke={CHALK} strokeWidth={4} />
      <ellipse cx={250} cy={244} rx={130} ry={56} fill="rgba(250,240,215,0.8)" stroke={CHALK} strokeWidth={4} />
      <circle cx={210} cy={236} r={6} fill={WARM} /><circle cx={262} cy={250} r={6} fill={WARM} /><circle cx={298} cy={230} r={6} fill={WARM} />
    </g>
  </svg>
);
/** A circle of checks: four stations joined by arrows round a ring. */
const CheckRing: React.FC<{ p: number }> = ({ p }) => (
  <svg width={520} height={520} viewBox="-260 -260 520 520" style={{ overflow: "visible" }}>
    <DrawPath d="M0 -190 A190 190 0 1 1 -0.1 -190" p={p} color={TEAL} width={5} len={1200} glow />
  </svg>
);

// ---------------------------------------------------------------- scenes
const TenScene: React.FC = () => {
  const c = useCue();
  const end = "the one I find hardest to hand over";
  const answers: [string, number, number, string][] = [
    ["It's just concepts", 520, 260, "just concepts"],
    ["It's the relative level", 1400, 260, "the relative level"],
    ["It's illusion", 960, 340, "illusion"],
    ["It's how things appear to the deluded", 560, 430, "how the deluded see"],
    ["It's what we agree on", 1360, 430, "what we agree on"],
    ["It's fully real", 760, 530, "fully real"],
    ["It doesn't exist for a Buddha", 1200, 530, "not there for a Buddha"],
  ];
  return (
    <AbsoluteFill>
      <Title text="ten teachers, ten answers" c={GOLD} until={end} />
      <Items items={[
        ...answers.map(([cue, x, y, txt], i) => [cue, x, y, <K c={[ICE, VIOLET, WARM, TEAL, GOLD, CHALK, ROSE_][i % 7]} s={28}>{txt}</K>, { pop: true, until: end }] as It),
        ["They cannot all mean the same thing", 960, 680, <Wd c={WARM} s={36} serif>they cannot all mean the same thing</Wd>, { until: end }],
        ["no one tells you which meaning is in play", 960, 760, <Wd c={DIM} s={28}>and no one says which meaning is in play</Wd>, { until: end }],
      ]} />
      <Items items={[
        [end, 960, 380, <Wd c={CHALK} s={40} serif>the hardest word to hand over:</Wd>],
        [end, 960, 480, <K c={GOLD} s={48}>“conventional”</K>, { d: 0.8, pop: true }],
        ["It is harder than emptiness", 960, 620, <Wd c={ICE} s={34}>harder than emptiness</Wd>],
      ]} />
    </AbsoluteFill>
  );
};
const ROSE_ = "#FF8FA3";

const MeaningsScene: React.FC = () => {
  const c = useCue();
  const fault = "The first meaning is a fault";
  return (
    <AbsoluteFill>
      <Title text="one word, three meanings" c={GOLD} />
      <Items items={[
        ["The first is concealment", 420, 330, <Box c={WARM} w={460} title="1 · concealment" sub="things seen as standing on their own" ts={30} />, { pop: true }],
        ["The second is mutual dependence", 960, 330, <Box c={TEAL} w={460} title="2 · mutual dependence" sub="only in dependence on other things" ts={30} />, { pop: true }],
        ["The third is worldly convention", 1500, 330, <Box c={TEAL} w={460} title="3 · worldly convention" sub="naming, signs, agreement" ts={30} />, { pop: true }],
        [fault, 420, 520, <K c={WARM} s={28}>a fault</K>, { pop: true }],
        ["The second and third are simply how things work", 1230, 520, <K c={TEAL} s={28}>how things work</K>, { pop: true }],
        ["conventional reality is delusion, see through it", 520, 660, <Wd c={WARM} s={28}>“delusion: see through it”</Wd>],
        ["conventional reality is fully valid, never deny it", 1400, 660, <Wd c={TEAL} s={28}>“fully valid: never deny it”</Wd>],
        ["They are holding different ends of it", 960, 770, <Wd c={GOLD} s={38} serif>different ends of one word</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const TraditionsScene: React.FC = () => {
  const c = useCue();
  const row = (cue: string, y: number, who: string, conv: string, ult: string, col: string, d = 0): It =>
    [cue, 960, y, (
      <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
        <div style={{ width: 300, textAlign: "right" }}><Wd c={col} s={30} serif>{who}</Wd></div>
        <K c={CHALK} s={24}>{conv}</K>
        <Wd c={DIM} s={26}>over</Wd>
        <K c={col} s={24}>{ult}</K>
      </div>
    ), { d }];
  return (
    <AbsoluteFill>
      <Title text="where each puts the ultimate" c={CHALK} />
      <Items items={[
        ["speak of the world's names and usages", 960, 200, <Wd c={CHALK} s={28}>the early texts: names and usages, used “without getting stuck on them”</Wd>, { until: "took this further" }],
        ["we use the word", 960, 290, <Wd c={GOLD} s={30} serif>parts assembled → the word “chariot”</Wd>, { until: "took this further" }],
        ["is the convention we use", 960, 360, <Wd c={GOLD} s={30} serif>the aggregates → the convention “a being”</Wd>, { until: "took this further" }],
        row("But underneath, they said, are real elements", 260, "Abhidharma", "chariot, person", "real elements", ICE),
        row("puts the ultimate in a perfected nature", 380, "Yogācāra", "the imagined", "a perfected nature", VIOLET),
        row("from outside Buddhism", 500, "Advaita", "the world", "Brahman", WARM),
        ["does something different", 960, 650, <Wd c={TEAL} s={34} serif>Nāgārjuna: the ultimate is not something else</Wd>],
        ["It is the emptiness of this very world", 960, 730, <K c={TEAL} s={30}>the emptiness of this very world</K>, { pop: true }],
        ["the ultimate cannot even be taught", 960, 810, <Wd c={CHALK} s={26}>without convention, the ultimate cannot be taught</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const SplitScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Title text="the real split" c={GOLD} />
      <At x={560} y={420} o={ramp(t, c("For some, the ultimate is something else"), 0.6)}>
        <Storeys p={1} top="the conventional" bottom="something else, real" strikeAt={c("There is nothing under it", 0.2)} />
      </At>
      <At x={1360} y={360} o={ramp(t, c("For others, the ultimate is only the emptiness of the conventional itself"), 0.6)}>
        <Box c={TEAL} w={460} title="this very world" sub="and its emptiness" ts={30} />
      </At>
      <Items items={[
        ["that split decides everything", 960, 640, <Wd c={GOLD} s={36} serif>that split decides everything</Wd>],
        ["a surface over the real", 560, 730, <Wd c={WARM} s={26}>“conventional” = second-rate</Wd>],
        ["There is nothing under it", 1360, 520, <Wd c={TEAL} s={30}>nothing under it</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const QuestionsScene: React.FC = () => {
  const c = useCue();
  return (
    <AbsoluteFill>
      <Title text="two questions for any master" c={GOLD} />
      <Items items={[
        ["First, what is it being contrasted with", 960, 230, <Box c={ICE} w={900} title="1 · contrasted with what?" sub="real elements · a deeper Being · the thing's own emptiness · wisdom's seeing" ts={34} />, { pop: true }],
        ["Second, is it to be kept, or left behind", 960, 440, <Box c={VIOLET} w={900} title="2 · kept, or left behind?" ts={34} />, { pop: true }],
        ["it is left behind, and rightly", 600, 580, <K c={WARM} s={26}>concealment → left behind</K>],
        ["it is never left behind", 1320, 580, <K c={TEAL} s={26}>dependence, usage → never left</K>],
        ["Not even by a Buddha", 1320, 660, <Wd c={CHALK} s={26}>not even by a Buddha</Wd>],
        ["He still ate", 1320, 720, <Wd c={DIM} s={24}>he still said “I”, still ate, still walked</Wd>],
        ["Most arguments about convention dissolve", 960, 800, <Wd c={GOLD} s={32} serif>most arguments dissolve</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const ShapeScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const a = c("Emptiness has a shape");
  return (
    <AbsoluteFill>
      <Title text="emptiness has a shape" c={ICE} />
      <At x={960} y={400} o={ramp(t, a, 0.6)}><Chariot p={ramp(t, a, 1.2)} c={ICE} dashed={t > c("and you do not find it")} /></At>
      <Items items={[
        ["and you do not find it", 960, 580, <Wd c={ICE} s={34} serif>looked for: not found</Wd>],
        ["is clean", 960, 670, <K c={CHALK} s={26}>clean</K>],
        ["the release can be tasted", 960, 750, <Wd c={GOLD} s={30}>openness · lightness · no centre</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const NoShapeScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Title text="convention has no such shape" c={GOLD} />
      <Items items={[
        ["It is an affirmation without a ground", 960, 190, <Wd c={CHALK} s={32} serif>an affirmation, without a ground</Wd>],
        ["and it carries you", 400, 380, <Chariot p={1} c={GOLD} />],
        ["and it carries you", 400, 530, <Wd c={CHALK} s={26}>not found · and it carries you</Wd>],
        ["and the hand is burnt", 960, 400, <Lamp c={WARM} size={160} />],
        ["and the hand is burnt", 960, 530, <Wd c={CHALK} s={26}>no power to burn · and the hand is burnt</Wd>],
        ["and it is not a snake", 1520, 400, <Rope p={1} />],
        ["and it is not a snake", 1520, 530, <Wd c={CHALK} s={26}>not found · and not a snake</Wd>],
        ["There is only the world, working", 960, 660, <Wd c={GOLD} s={34} serif>only the world, working</Wd>],
        ["what makes it work so reliably", 960, 760, <Wd c={ICE} s={30}>“what makes it work so reliably?”</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const SideDoorScene: React.FC = () => {
  const c = useCue();
  return (
    <AbsoluteFill>
      <Title text="the habit, through the side door" c={WARM} />
      <Items items={[
        ["In a hidden stuff", 560, 330, <SBox c={WARM} w={500} title="a hidden stuff" sub="particles · energy · a ground · an awareness" strikeAt={c("reliability needs no backer", -0.6)} ts={32} />, { pop: true }],
        ["Or nowhere", 1360, 330, <SBox c={WARM} w={500} title="nowhere" sub="only agreement · arbitrary · a story" strikeAt={c("reliability needs no backer", -0.2)} ts={32} />, { pop: true }],
        ["Both answers share one assumption", 960, 560, <SK c={DIM} s={30} strikeAt={c("reliability needs no backer", 0.4)}>to be real = to be real from its own side</SK>],
        ["reliability needs no backer", 960, 700, <Wd c={GOLD} s={38} serif>reliability needs no backer</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const RelativismScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const ring = c("This is circular");
  const station = (cue: string, x: number, y: number, txt: string, col: string): It => [cue, x, y, <K c={col} s={24}>{txt}</K>, { pop: true }];
  return (
    <AbsoluteFill>
      <Title text="“then isn't this relativism?”" c={ICE} until="Relativism makes the opposite mistake" />
      <At x={760} y={460} o={ramp(t, ring, 0.6)}><CheckRing p={ramp(t, ring, 1.6)} /></At>
      <Items items={[
        ["what makes one right and another wrong", 960, 190, <Wd c={CHALK} s={28}>what makes one right, another wrong?</Wd>, { until: "Conventions are checked by other conventions" }],
        ["Conventions are checked by other conventions", 1460, 200, <Wd c={TEAL} s={30} serif>conventions checked by conventions</Wd>],
        station("The lamp by the eyes that see the rope", 760, 270, "the lamp", GOLD),
        station("The lamp by the eyes that see the rope", 960, 460, "the eyes", ICE),
        station("The eyes by the hand that ties the load", 760, 650, "the hand", CHALK),
        station("whether the load stays tied", 560, 460, "the load holds", TEAL),
        ["And the circle is not a flaw", 760, 460, <Wd c={TEAL} s={24}>not a flaw</Wd>, { d: 0.6 }],
        ["a judge standing outside every convention", 1460, 360, <SBox c={DIM} w={420} title="a judge outside" sub="the ground never found" strikeAt={c("That judge is exactly the ground that was never found", 0.8)} dashed ts={30} />],
        ["anything goes", 1460, 540, <SK c={DIM} s={28} strikeAt={c("anything goes", 0.8)}>anything goes</SK>],
        ["a forged passport still fails at the border", 1460, 620, <Wd c={CHALK} s={24}>a forged passport still fails</Wd>],
        ["never the other way", 1460, 680, <Wd c={CHALK} s={24}>snake → rope, never rope → snake</Wd>],
        ["The checking is dependent", 960, 790, <Wd c={GOLD} s={34} serif>dependent · not arbitrary</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const PracticeScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Title text="the trap after realisation" c={VIOLET} />
      <Items items={[
        ["After the realisation of I AM", 960, 200, <Wd c={VIOLET} s={30}>after I AM · after a first taste of non-dual presence</Wd>],
        ["laid over pure experience", 960, 420, <Storeys p={1} top="labels, concepts" bottom="pure presence, unlabelled" strikeAt={c("there is no unlabelled experience underneath", 0.4)} />],
        ["Presence feels real", 1500, 470, <K c={GOLD} s={24}>feels real</K>],
        ["The labels feel added on", 1500, 360, <K c={DIM} s={24}>feels added on</K>],
        ["I lived in that picture for a long time", 420, 420, <Wd c={CHALK} s={26}>I lived in this picture</Wd>],
        ["Vividness and designation are mixed through and through", 960, 760, <Wd c={GOLD} s={34} serif>vividness and designation, mixed through and through</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const TurnScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const q = "then how is this very world, so undeniably met, to be understood";
  return (
    <AbsoluteFill>
      <Title text="the decisive turn" c={GOLD} />
      <Items items={[
        ["One was an ultimate reality as a basis", 560, 300, <SBox c={WARM} w={480} title="an ultimate basis" sub="Brahman · pure Awareness · a ground" strikeAt={c("The other was things", -0.4)} ts={32} />, { pop: true, until: q }],
        ["The other was things", 1360, 300, <SBox c={WARM} w={480} title="things" sub="standing there on their own" strikeAt={c("one question was left, and it would not go away", -0.4)} ts={32} />, { pop: true, until: q }],
        ["one question was left, and it would not go away", 960, 520, <Wd c={CHALK} s={30}>one question was left</Wd>, { until: q }],
      ]} />
      <At x={960} y={420}><Reveal text="How is this very world, so undeniably met, to be understood?" at={c(q)} size={50} color={GOLD} speed={0.035} wrap /></At>
    </AbsoluteFill>
  );
};

const WorldScene: React.FC = () => {
  const c = useCue();
  const end = "Three answers tempt the mind";
  return (
    <AbsoluteFill>
      <Items items={[
        ["The tea is hot", 560, 300, <K c={WARM} s={30}>the tea is hot</K>, { pop: true, until: end }],
        ["The bus comes at ten past eight", 1360, 300, <K c={ICE} s={30}>the bus comes at 8:10</K>, { pop: true, until: end }],
        ["A friend weeps at a funeral", 960, 430, <K c={VIOLET} s={30}>a friend weeps, and I feel it</K>, { pop: true, until: end }],
        ["None of this is in doubt", 960, 580, <Wd c={CHALK} s={34} serif>none of this is in doubt</Wd>, { until: end }],
        ["So what is it", 960, 680, <Wd c={GOLD} s={40} serif>so what is it?</Wd>, { until: end }],
        [end, 960, 160, <Wd c={CHALK} s={40} serif>three tempting answers</Wd>],
        ["Nothing, the world is illusion", 400, 380, <SBox c={DIM} w={440} title="nothing" sub="the world is illusion" strikeAt={c("But the hand still burns", 0.3)} ts={32} />, { pop: true }],
        ["Mind, it is all projection", 960, 380, <SBox c={DIM} w={440} title="mind" sub="all projection: a new ground" strikeAt={c("That only puts a new ground where the old one was", 0.8)} ts={32} />, { pop: true }],
        ["Mystery, it cannot be said", 1520, 380, <SBox c={DIM} w={440} title="mystery" sub="silence keeps the “it”" strikeAt={c("But silence keeps the", 1.2)} ts={32} />, { pop: true }],
      ]} />
    </AbsoluteFill>
  );
};

const AnswerScene: React.FC = () => {
  const c = useCue();
  return (
    <AbsoluteFill>
      <Title text="the question already has its answer" c={GOLD} />
      <Items items={[
        ["and that is all it ever was", 960, 220, <Wd c={CHALK} s={34} serif>met exactly as conventional, and that is all it ever was</Wd>],
        ["Formed in the meeting of conditions", 960, 340, <K c={TEAL} s={28}>formed in the meeting of conditions</K>, { pop: true }],
        ["Picked out and named", 960, 420, <K c={ICE} s={28}>picked out and named</K>, { pop: true }],
        ["Reliable and correctable, and working", 960, 500, <K c={GOLD} s={28}>reliable · correctable · working</K>, { pop: true }],
        ["was always the mark of conditions meeting", 960, 600, <Wd c={CHALK} s={28}>“undeniable” was always the mark of conditions meeting</Wd>],
        ["everything makes sense", 960, 700, <Wd c={TEAL} s={32} serif>for whom emptiness makes sense, everything makes sense</Wd>],
        ["only because nothing anchors them", 960, 780, <Wd c={GOLD} s={28}>things work only because nothing anchors them</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const CakeScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const draw = c("gives the picture");
  const behind = ramp(t, c("a real, unpainted cake standing behind the painting"), 0.6);
  const struck = ramp(t, c("There is no unpainted cake behind the painting"), 0.8);
  const fed = ramp(t, c("And the painted cake feeds"), 0.6);
  return (
    <AbsoluteFill>
      <Title text="the painted rice cake" c={GOLD} />
      <At x={700} y={470} o={ramp(t, draw, 0.6)}><PaintedCake p={ramp(t, draw, 1.4)} behind={behind} struck={struck} /></At>
      <Items items={[
        ["a painted rice cake does not satisfy hunger", 1450, 240, <Wd c={DIM} s={28}>old saying: a painted cake does not feed</Wd>, { until: "turns it over" }],
        ["the real food is somewhere else", 1450, 310, <Wd c={DIM} s={26}>the real food is somewhere else</Wd>, { until: "turns it over" }],
        ["turns it over", 1450, 240, <Wd c={GOLD} s={32} serif>Dōgen turns it over</Wd>],
        ["all phenomena are a painting", 1450, 330, <Wd c={CHALK} s={26}>the whole world is a painting</Wd>],
        ["other than a painted rice cake", 1450, 400, <Wd c={CHALK} s={26}>only a painted cake satisfies hunger</Wd>],
        ["Without painted hunger, you never become a true person", 1450, 470, <Wd c={CHALK} s={26}>without painted hunger, no true person</Wd>],
        ["When there is no substrate, conventional reality is the painted rice cake", 1450, 580, <K c={GOLD} s={28}>no substrate: conventional reality is the painted cake</K>, { pop: true }],
        ["And no unpainted hunger either", 1450, 660, <Wd c={CHALK} s={26}>no unpainted cake · no unpainted hunger</Wd>],
        ["there is nothing for the painting to fall short of", 1450, 760, <Wd c={TEAL} s={28}>nothing for the painting to fall short of</Wd>],
      ]} />
      <At x={700} y={760} o={fed}><Wd c={GOLD} s={34} serif>and the painted cake feeds</Wd></At>
    </AbsoluteFill>
  );
};

const PresenceScene: React.FC = () => {
  const c = useCue();
  const words: [string, string, number, number][] = [
    ["Even spontaneous presence is conventional", "spontaneous presence", 960, 250],
    ["So are presence, luminosity", "presence", 520, 350],
    ["So are presence, luminosity", "luminosity", 820, 350],
    ["So are presence, luminosity", "non-duality", 1110, 350],
    ["So are presence, luminosity", "emptiness itself", 1420, 350],
  ];
  return (
    <AbsoluteFill>
      <Title text="even spontaneous presence is conventional" c={GOLD} />
      <Items items={[
        ...words.map(([cue, w, x, y], i) => [cue, x, y, <K c={[GOLD, ICE, VIOLET, TEAL, CHALK][i]} s={26}>{w}</K>, { d: i ? (i - 1) * 0.5 : 0, pop: true }] as It),
        ["Each is singled out and named", 960, 450, <Wd c={CHALK} s={28}>each singled out and named · none found on its own</Wd>],
        ["a ground giving off appearances from nowhere", 960, 580, <SK c={DIM} s={28} strikeAt={c("it loses nothing of its vividness", -0.2)}>a source giving off appearances from nowhere</SK>],
        ["it loses nothing of its vividness", 960, 690, <Wd c={GOLD} s={32} serif>nothing of its vividness is lost</Wd>],
        ["It loses only the floor", 960, 770, <Wd c={TEAL} s={30}>only the floor</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const ContestedScene: React.FC = () => {
  const c = useCue();
  return (
    <AbsoluteFill>
      <Title text="a contested reading" c={ICE} />
      <Items items={[
        ["is true only for those whose seeing is concealed", 960, 200, <Wd c={CHALK} s={26}>Candrakīrti: “true” only for concealed seeing; for noble beings, mere convention</Wd>],
        ["builds on these lines", 520, 380, <Box c={VIOLET} w={600} title="Gorampa" sub="a buddha meets no conventional truth" ts={34} />, { pop: true }],
        ["I do not think it is simply wrong", 520, 520, <Wd c={CHALK} s={24}>careful, and not simply wrong</Wd>],
        ["a buddha's seeing has no concealment in it", 960, 640, <K c={GOLD} s={28}>agreed: a buddha's seeing has no concealment</K>, { pop: true }],
        ["I keep the word for dependence and usage", 1400, 380, <Box c={TEAL} w={600} title="my reading" sub="convention, with the concealment gone" ts={34} />, { pop: true }],
        ["It is not the view from nowhere", 960, 760, <Wd c={ICE} s={30} serif>not the view from nowhere</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const EndScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const last = "is not a demotion";
  const pre = 1 - ramp(t, c(last), 0.5);
  return (
    <AbsoluteFill>
      <Items items={[
        ["So here is how I hold it", 960, 160, <Wd c={CHALK} s={40} serif>how I hold it</Wd>, { until: last }],
        ["Conventional reality is the only reality there is", 960, 300, <K c={GOLD} s={32}>the only reality there is</K>, { pop: true, until: last }],
        ["Fully valid, and correctable", 960, 400, <K c={TEAL} s={28}>fully valid · correctable</K>, { pop: true, until: last }],
        ["With nothing behind it, and nothing under it", 960, 500, <K c={ICE} s={28}>nothing behind it · nothing under it</K>, { pop: true, until: last }],
      ]} />
      <At x={960} y={400} o={1 - pre * 0}><Reveal text="“Conventional” is not a demotion." at={c(last)} size={54} color={CHALK} speed={0.04} /></At>
      <At x={960} y={540}><Reveal text="It is what “real” means, once the floor is gone." at={c("once the floor is gone", 1.2)} size={46} color={GOLD} speed={0.035} /></At>
    </AbsoluteFill>
  );
};

export const Body: React.FC = () => {
  const c = useCue();
  const order: [string, keyof typeof M, React.ReactNode][] = [
    ["Ask ten teachers what conventional reality is", "night", <TenScene />],
    ["Start with the word itself", "gold", <MeaningsScene />],
    ["Now look at how the traditions use it", "indigo", <TraditionsScene />],
    ["Look across these and you see the real split", "deep", <SplitScene />],
    ["So when you read a teacher on", "gold", <QuestionsScene />],
    ["Why, then, is it harder than emptiness", "indigo", <ShapeScene />],
    ["Convention has no such shape", "jade", <NoShapeScene />],
    ["That question is the old habit coming back through the side door", "ember", <SideDoorScene />],
    ["A fair critic will push here", "deep", <RelativismScene />],
    ["There is a second reason convention is hard", "indigo", <PracticeScene />],
    ["Now I come to what, for me, was the decisive turn", "night", <TurnScene />],
    ["The tea is hot", "ember", <WorldScene />],
    ["The insight was that the question already has its answer", "jade", <AnswerScene />],
    ["gives the picture", "gold", <CakeScene />],
    ["This reaches further than we might like", "deep", <PresenceScene />],
    ["I should say plainly that this is a contested reading", "indigo", <ContestedScene />],
    ["So here is how I hold it", "night", <EndScene />],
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
