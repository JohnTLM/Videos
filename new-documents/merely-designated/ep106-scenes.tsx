// Anatta to Emptiness, Bonus: Merely Designated. Episode 106.
// (EBooks Bonus Articles/merely-designated, 20 Dec 2026; the article is a draft, not yet on the site.)
// Arc: the word misled me -> the definition and translations point to "a thing first, a word after" -> the insight:
// designation needs no words, the appearing is the designation -> the pieces fall into place -> the aim -> the cup ->
// the chariot, the two tiers, the second tier removed -> no orthodox reading joins both halves -> infants and the cat's
// sittable chair -> five ways the hearing slides -> how I hold the word -> the masters -> view, path and fruition:
// the layered view yields a lamp kept; one seeing at three stages -> freedom and singling out -> the Buddha's robe and
// the twin sal trees -> it depends on the definition -> two cautions -> nothing is lost in being named.
// Stance: no ground is drawn except to be struck; singling out is never struck, only "standing by itself".
// Cue phrases avoid respelled names (Nagarjuna, Candrakirti, Nagasena, Tsongkhapa, Mipham, Dogen, Vajira, Mara,
// Ananda, Dharmottara, samsara, nirvana).
import React from "react";
import { AbsoluteFill } from "remotion";
import {
  At, Background, Bokeh, Chip, CHALK, DIM, DrawPath, GOLD, Glow, ICE, Mood,
  Scene, Strike, TEAL, VIOLET, WARM, pop, ramp, useCue, useT,
} from "../lib";

// Copied verbatim from the script, in narration order. No respelled words inside.
export const PHRASES = [
  "For years, one word misled me", "That past, present and future are named together", "but that is only the names",
  "something must be there, waiting to be named",
  "The word itself did this", "Naming, or imputing, by word and concept", "The chariot is a concept, a designation, a label",
  "A thing first, and a word given to it afterwards", "means merely named", "left standing underneath, untouched",
  "a complete disservice to the teaching",
  "The insight that put the puzzles together", "Designation does not need words", "This sound", "This colour", "This ache",
  "A baby does it", "A bird does it", "And the singling out is the appearing", "The appearing itself is the designation",
  "Once I saw this, the pieces fell into place", "was never found", "Walking is the chariot",
  "There is no floor that receives the first name", "No labeller stands behind it",
  "This is my own reading, from my practice", "Much depends on how one defines designation", "I mean no disrespect to any",
  "clear away the myths and overclaims", "the path we take depends on the view we harbour",
  "Pick up a cup of tea", "then a curve", "It is a cup at once", "Your hand is around it before any word arrives",
  "The idea itself is old", "When the parts are assembled", "when the aggregates are present",
  "asks a king where his chariot is", "Not the pole", "Not the axle", "Not the wheels", "The king arrived in it",
  "But it is not found standing there by itself",
  "The early schools of analysis", "Take them apart, and they are gone", "Designated wholes on top",
  "Undesignated building blocks underneath", "removes the second tier", "is what we call emptiness",
  "the building blocks included", "is a designation, not a thing",
  "So I asked", "The short answer is no", "says a newborn already constructs", "even a small child or an animal",
  "nothing which appears, to thought or to the senses", "But each stops somewhere", "is still defined as fit for words",
  "keep a perceived object underneath", "labelling is still done by thought", "anyone who joins the two halves",
  "That joining is my own reading",
  "Science has its own version of this", "Infants pick out objects", "a cat finds a chair sittable",
  "called this an affordance", "singling out is relational", "It arises with a body, a need and a situation",
  "But science stops where it keeps", "support and contrast, not proof",
  "So how does the ordinary hearing of the word slide", "The first is a sticker", "nothing bare is found underneath",
  "The second is only words", "It is between taking what is singled out", "That felt sense is the problem",
  "Name and function arise together, too",
  "The third is made by mind", "Mind is one of the things singled out", "no one stands behind it",
  "the mountain does not wink out",
  "The fourth is arbitrary", "A designation holds or fails as it is used", "In dim light I see a snake", "A coiled rope",
  "The lamp corrected the snake into a rope", "corrected nothing about the rope at all", "The rope still ties",
  "The fifth hears", "excludes one thing only", "It does not exclude the carrying", "The wheel on its rim and spokes",
  "No bottom layer is ever reached", "it is always only dependent designations", "conventionalities matter all the more",
  "So here is how I hold the word", "It is the appearing", "it is already empty", "The promise binds",
  "Valid, functional and empty",
  "On this I stand close to", "whose sevenfold search for the chariot", "on the conventional",
  "Of the Tibetan masters, I am closest to", "as seriously aligned", "lay out ordinary knowing",
  "But one test decides between readings", "Does the view produce the path",
  "View, path and result are not three separate things", "the result will be a lamp kept",
  "Take the layered view", "Appearance first", "Designation laid on it", "Words laid on designation",
  "a path of subtraction", "Drop the words, drop the concepts", "Bare, vivid appearance", "a state to rest in",
  "Now my reading, tested the same way", "There is nothing to subtract and nothing to reach", "The path is seeing through",
  "And the fruition is the same appearing", "One seeing, at three stages",
  "says the fruition is the quieting", "not even the finest gap is found", "What is quieted is the reifying",
  "So does freedom need every sense of singling out to stop", "If the lines are hardened", "that is also inherent",
  "only blank this time", "Freedom from elaboration is freedom from both ends",
  "The Buddha did it too", "fold my outer robe in four", "set up a cot for me between the twin sal trees",
  "This spot", "These two trees", "All of it singled out",
  "Whether a buddha is free of designation", "the claim is fair", "the claim overreaches", "And it misleads the path",
  "What he was free of", "In non-dual moments", "Singling out is light and unheld",
  "Two cautions, from experience", "a slogan to stay above things", "the hurt is fully valid and functioning",
  "the moment before naming", "makes it the prize",
  "We never see ourselves designating", "It gives it back, without its weight", "The tea is hot",
  "Nothing is lost in being named", "What was never there is no loss",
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
/** A cup with steam. */
const Cup: React.FC<{ p: number; c?: string }> = ({ p, c = CHALK }) => (
  <svg width={260} height={240} viewBox="0 0 260 240" style={{ overflow: "visible" }}>
    <DrawPath d="M40 80 L60 210 L170 210 L190 80 Z" p={p} color={c} width={5} len={500} />
    <DrawPath d="M190 110 C240 110 240 170 180 175" p={p} color={c} width={5} len={160} />
    <DrawPath d="M90 60 C80 40 100 30 90 10 M140 60 C130 40 150 30 140 10" p={p} color={ICE} width={3} len={200} />
  </svg>
);
/** A jar with a "sugar" sticker. */
const Jar: React.FC<{ p: number }> = ({ p }) => (
  <svg width={240} height={280} viewBox="0 0 240 280" style={{ overflow: "visible" }}>
    <DrawPath d="M60 40 L180 40 L180 70 L200 100 L200 260 L40 260 L40 100 L60 70 Z" p={p} color={CHALK} width={5} len={900} />
    <rect x={62} y={140} width={116} height={60} rx={8} fill="rgba(228,194,122,0.25)" stroke={GOLD} strokeWidth={3} opacity={p} />
    <text x={120} y={180} fill={GOLD} fontSize={30} textAnchor="middle" fontFamily="SourceSans" opacity={p}>sugar</text>
  </svg>
);
/** A cat beside a chair. */
const CatChair: React.FC<{ p: number }> = ({ p }) => (
  <svg width={520} height={300} viewBox="0 0 520 300" style={{ overflow: "visible" }}>
    <DrawPath d="M300 40 L300 280 M300 170 L460 170 L460 280 M300 170 L300 40" p={p} color={CHALK} width={6} len={700} />
    <DrawPath d="M300 140 L460 140" p={p} color={CHALK} width={6} len={170} />
    <DrawPath d="M90 270 C70 200 110 160 160 170 C200 175 220 210 210 270 Z" p={p} color={GOLD} width={5} len={500} />
    <DrawPath d="M120 170 L110 130 L140 160 M170 165 L190 128 L192 172" p={p} color={GOLD} width={5} len={200} />
    <DrawPath d="M210 250 C260 250 270 210 250 190" p={p} color={GOLD} width={5} len={120} />
  </svg>
);
/** Two trees with a cot between them, and a north arrow. */
const SalTrees: React.FC<{ p: number; north: number }> = ({ p, north }) => (
  <svg width={640} height={340} viewBox="0 0 640 340" style={{ overflow: "visible" }}>
    {[120, 520].map((x, i) => (
      <g key={i}>
        <DrawPath d={`M${x} 320 L${x} 170`} p={p} color={CHALK} width={7} len={160} />
        <DrawPath d={`M${x} 60 m-80 70 a80 70 0 1 0 160 0 a80 70 0 1 0 -160 0`} p={p} color={TEAL} width={5} len={520} />
      </g>
    ))}
    <DrawPath d="M220 290 L420 290 M230 290 L230 315 M410 290 L410 315" p={p} color={GOLD} width={6} len={260} />
    <g opacity={north}>
      <DrawPath d="M320 250 L320 190 M305 205 L320 185 L335 205" p={north} color={ICE} width={4} len={120} />
      <text x={320} y={175} fill={ICE} fontSize={26} textAnchor="middle" fontFamily="SourceSans">N</text>
    </g>
  </svg>
);
/** A robe folded in four. */
const Robe: React.FC<{ p: number }> = ({ p }) => (
  <svg width={260} height={200} viewBox="0 0 260 200" style={{ overflow: "visible" }}>
    <rect x={20} y={20} width={220} height={160} rx={10} fill="rgba(217,135,108,0.25)" stroke={WARM} strokeWidth={4} opacity={p} />
    <DrawPath d="M130 20 L130 180 M20 100 L240 100" p={p} color={WARM} width={3} len={400} />
  </svg>
);

// ---------------------------------------------------------------- scenes
const MisledScene: React.FC = () => (
  <AbsoluteFill>
    <Title text="one word misled me" c={GOLD} />
    <Items items={[
      ["That past, present and future are named together", 960, 300, <K c={ICE} s={32}>past · present · future, named together</K>, { pop: true }],
      ["but that is only the names", 960, 440, <Wd c={CHALK} s={38} serif>“but that is only the names”</Wd>],
      ["something must be there, waiting to be named", 960, 600, <Box c={DIM} w={720} title="something underneath, waiting to be named" ts={32} dashed />],
    ]} />
  </AbsoluteFill>
);

const WordScene: React.FC = () => {
  const c = useCue();
  return (
    <AbsoluteFill>
      <Title text="how the word is defined" c={CHALK} />
      <Items items={[
        ["Naming, or imputing, by word and concept", 960, 210, <Wd c={CHALK} s={32}>“naming or imputing, by word and concept”</Wd>],
        ["The chariot is a concept, a designation, a label", 960, 300, <K c={VIOLET} s={26}>a concept · a designation · a label · an appellation · a mere name</K>],
        ["A thing first, and a word given to it afterwards", 640, 520, <Jar p={1} />, { pop: true }],
        ["A thing first, and a word given to it afterwards", 1220, 470, <Wd c={WARM} s={34} serif>a thing first, a word afterwards</Wd>],
        ["means merely named", 1220, 560, <Wd c={CHALK} s={30}>“merely designated” = “merely named”?</Wd>],
        ["left standing underneath, untouched", 1220, 640, <SK c={WARM} s={26} strikeAt={c("a complete disservice to the teaching", 0.6)}>the thing left standing underneath</SK>],
        ["a complete disservice to the teaching", 960, 790, <Wd c={GOLD} s={38} serif>a complete disservice to the teaching</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const InsightScene: React.FC = () => (
  <AbsoluteFill>
    <Title text="the insight" c={GOLD} />
    <Items items={[
      ["Designation does not need words", 960, 220, <Wd c={GOLD} s={48} serif>designation does not need words</Wd>],
      ["This sound", 620, 340, <K c={ICE} s={30}>this sound</K>, { pop: true }],
      ["This colour", 960, 340, <K c={TEAL} s={30}>this colour</K>, { pop: true }],
      ["This ache", 1300, 340, <K c={WARM} s={30}>this ache</K>, { pop: true }],
      ["A baby does it", 760, 450, <Wd c={CHALK} s={30}>a baby</Wd>],
      ["A bird does it", 1160, 450, <Wd c={CHALK} s={30}>a bird</Wd>],
      ["And the singling out is the appearing", 960, 590, <Wd c={ICE} s={40} serif>the singling out is the appearing</Wd>],
      ["The appearing itself is the designation", 960, 720, <K c={GOLD} s={36}>the appearing itself is the designation</K>, { pop: true }],
    ]} />
  </AbsoluteFill>
);

const PiecesScene: React.FC = () => {
  const c = useCue();
  return (
    <AbsoluteFill>
      <Title text="the pieces fall into place" c={CHALK} />
      <Items items={[
        ["was never found", 560, 320, <SBox c={WARM} w={620} title="the world before any naming" sub="never found, only taken for granted" strikeAt={c("was never found", 1.2)} ts={30} />],
        ["Walking is the chariot", 1360, 320, <Box c={TEAL} w={620} title="the chariot everywhere" sub="walking is the chariot · hearing is the chariot" ts={30} />],
        ["There is no floor that receives the first name", 560, 560, <Box c={ICE} w={620} title="the basis is singled out too" sub="no floor receives the first name" ts={30} />],
        ["No labeller stands behind it", 1360, 560, <Box c={VIOLET} w={620} title="the mind is singled out too" sub="no labeller behind it" ts={30} />],
      ]} />
    </AbsoluteFill>
  );
};

const AimScene: React.FC = () => (
  <AbsoluteFill>
    <Title text="my own reading" c={GOLD} />
    <Items items={[
      ["Much depends on how one defines designation", 960, 260, <Wd c={CHALK} s={36} serif>much depends on how designation is defined</Wd>],
      ["I mean no disrespect to any", 960, 380, <K c={TEAL} s={28}>no disrespect to any master or tradition</K>],
      ["clear away the myths and overclaims", 960, 500, <K c={WARM} s={30}>clear away myths and overclaims</K>, { pop: true }],
      ["the path we take depends on the view we harbour", 960, 650, <Wd c={GOLD} s={40} serif>the view we hold → the path we take</Wd>],
    ]} />
  </AbsoluteFill>
);

const CupScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Title text="pick up a cup" c={ICE} />
      <At x={960} y={380} o={ramp(t, c("Pick up a cup of tea"), 0.6)}><Cup p={ramp(t, c("Pick up a cup of tea"), 1.2)} /></At>
      <Items items={[
        ["then a curve", 960, 600, <SK c={DIM} s={28} strikeAt={c("It is a cup at once", 0.3)}>a patch of white → a curve → “cup”</SK>],
        ["It is a cup at once", 960, 690, <Wd c={GOLD} s={38} serif>a cup at once, already something to lift</Wd>],
        ["Your hand is around it before any word arrives", 960, 780, <Wd c={CHALK} s={28}>the hand is there before any word</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const ChariotScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const k = c("asks a king where his chariot is");
  return (
    <AbsoluteFill>
      <Title text="the chariot" c={GOLD} />
      <Items items={[
        ["When the parts are assembled", 960, 200, <Wd c={CHALK} s={30}>parts assembled → the word “chariot”</Wd>, { until: "asks a king where his chariot is" }],
        ["when the aggregates are present", 960, 280, <Wd c={CHALK} s={30}>the aggregates → the convention “a being”</Wd>, { until: "asks a king where his chariot is" }],
      ]} />
      <At x={960} y={380} o={ramp(t, k, 0.6)}><Chariot p={ramp(t, k, 1.4)} c={GOLD} dashed={t > c("But it is not found standing there by itself")} /></At>
      <Items items={[
        ["Not the pole", 640, 560, <SK c={DIM} s={26} strikeAt={c("Not the pole", 0.8)}>the pole</SK>],
        ["Not the axle", 960, 560, <SK c={DIM} s={26} strikeAt={c("Not the axle", 0.8)}>the axle</SK>],
        ["Not the wheels", 1280, 560, <SK c={DIM} s={26} strikeAt={c("Not the wheels", 0.8)}>the wheels</SK>],
        ["The king arrived in it", 960, 670, <Wd c={TEAL} s={32}>not denied: the king arrived in it</Wd>],
        ["But it is not found standing there by itself", 960, 770, <Wd c={GOLD} s={36} serif>not found standing there by itself</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const TiersScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Title text="two tiers, and the second removed" c={CHALK} />
      <Items items={[
        ["Take them apart, and they are gone", 960, 200, <Wd c={CHALK} s={28}>chariots, persons: by designation</Wd>, { until: "removes the second tier" }],
      ]} />
      <At x={600} y={430} o={ramp(t, c("Designated wholes on top"), 0.6)}>
        <Storeys p={ramp(t, c("Undesignated building blocks underneath"), 0.6) * 0 + 1} top="designated wholes" bottom="undesignated building blocks" strikeAt={c("removes the second tier", 0.4)} />
      </At>
      <Items items={[
        ["is what we call emptiness", 1360, 330, <Box c={TEAL} w={620} title="dependent arising" sub="= emptiness = designation in dependence" sub2="= the middle way" ts={32} />, { pop: true }],
        ["the building blocks included", 1360, 520, <K c={ICE} s={28}>the building blocks included</K>],
        ["is a designation, not a thing", 1360, 620, <Wd c={GOLD} s={34} serif>even “emptiness” is a designation</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const OrthodoxScene: React.FC = () => {
  const row = (cue: string, stop: string, y: number, who: string, holds: string, stops: string, col: string): It[] => [
    [cue, 560, y, <div style={{ display: "flex", alignItems: "center", gap: 20 }}><Wd c={col} s={28} serif>{who}</Wd><K c={col} s={22}>{holds}</K></div>],
    [stop, 1400, y, <K c={WARM} s={22}>{stops}</K>],
  ];
  return (
    <AbsoluteFill>
      <Title text="does any tradition read it this way?" c={GOLD} />
      <Items items={[
        ["The short answer is no", 960, 190, <Wd c={WARM} s={36} serif>no: each holds one half</Wd>],
        ...row("says a newborn already constructs", "is still defined as fit for words", 320, "the logicians", "a newborn constructs, without words", "still: fit for words", ICE),
        ...row("even a small child or an animal", "keep a perceived object underneath", 430, "Mipham", "a child or animal: images ready to be named", "a perceived object underneath", TEAL),
        ...row("nothing which appears, to thought or to the senses", "labelling is still done by thought", 540, "Tsongkhapa", "nothing that appears is unlabelled", "labelled by thought", VIOLET),
        ["anyone who joins the two halves", 960, 680, <Wd c={CHALK} s={32}>singling out before words + nothing undesignated underneath</Wd>],
        ["That joining is my own reading", 960, 770, <K c={GOLD} s={32}>that joining is my own reading</K>, { pop: true }],
      ]} />
    </AbsoluteFill>
  );
};

const ScienceScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const a = c("a cat finds a chair sittable");
  return (
    <AbsoluteFill>
      <Title text="what the science shows" c={ICE} />
      <Items items={[
        ["Infants pick out objects", 960, 190, <Wd c={CHALK} s={30}>infants pick out objects before words</Wd>],
      ]} />
      <At x={700} y={430} o={ramp(t, a, 0.6)}><CatChair p={ramp(t, a, 1.4)} /></At>
      <Items items={[
        ["called this an affordance", 1380, 330, <K c={GOLD} s={30}>affordance: “sittable”</K>, { pop: true }],
        ["singling out is relational", 1380, 430, <Wd c={TEAL} s={30}>before words, and relational</Wd>],
        ["It arises with a body, a need and a situation", 1380, 510, <Wd c={CHALK} s={26}>a body · a need · a situation</Wd>],
        ["But science stops where it keeps", 960, 680, <SK c={WARM} s={26} strikeAt={c("support and contrast, not proof", 0.4)}>a brain behind · a world out there, standing by itself</SK>],
        ["support and contrast, not proof", 960, 780, <Wd c={GOLD} s={34} serif>support and contrast, not proof</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const Slide12Scene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const a = c("The first is a sticker");
  return (
    <AbsoluteFill>
      <Title text="five ways it slides" c={WARM} />
      <Items items={[
        ["The first is a sticker", 480, 210, <K c={WARM} s={28}>1 · a sticker</K>, { pop: true }],
      ]} />
      <At x={480} y={460} o={ramp(t, a, 0.6) * (1 - ramp(t, c("The second is only words"), 0.5) * 0.6)}><Jar p={ramp(t, a, 1.2)} /></At>
      <Items items={[
        ["nothing bare is found underneath", 480, 690, <Wd c={GOLD} s={30} serif>nothing bare underneath</Wd>],
        ["The second is only words", 1360, 210, <K c={WARM} s={28}>2 · only words</K>, { pop: true }],
        ["The second is only words", 1360, 340, <SK c={DIM} s={28} strikeAt={c("It is between taking what is singled out", 0.3)}>words | no words</SK>],
        ["It is between taking what is singled out", 1360, 450, <Box c={GOLD} w={640} title="standing by itself | not" ts={30} />],
        ["That felt sense is the problem", 1360, 580, <Wd c={WARM} s={28}>the felt sense is the problem, not the singling out</Wd>],
        ["Name and function arise together, too", 1360, 690, <Wd c={TEAL} s={30} serif>name and function arise together</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const Slide34Scene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const lamp = c("A coiled rope");
  return (
    <AbsoluteFill>
      <Items items={[
        ["The third is made by mind", 480, 160, <K c={WARM} s={28}>3 · made by mind</K>, { pop: true }],
        ["The third is made by mind", 480, 300, <SBox c={WARM} w={600} title="a mind behind, painting names" strikeAt={c("Mind is one of the things singled out", 0.4)} ts={30} />],
        ["Mind is one of the things singled out", 480, 440, <Wd c={ICE} s={30} serif>mind is singled out too</Wd>],
        ["no one stands behind it", 480, 520, <Wd c={CHALK} s={26}>no one stands behind it</Wd>],
        ["the mountain does not wink out", 480, 620, <Wd c={TEAL} s={26}>the mountain does not wink out</Wd>],
        ["The fourth is arbitrary", 1400, 160, <K c={WARM} s={28}>4 · arbitrary</K>, { pop: true }],
        ["The fourth is arbitrary", 1400, 260, <SK c={DIM} s={26} strikeAt={c("A designation holds or fails as it is used", 0.3)}>a shadow named a bridge?</SK>],
        ["A designation holds or fails as it is used", 1400, 340, <Wd c={GOLD} s={28} serif>holds or fails as it is used</Wd>],
        ["In dim light I see a snake", 1400, 420, <SK c={WARM} s={26} strikeAt={c("The lamp corrected the snake into a rope", 0.2)}>a snake</SK>],
      ]} />
      <At x={1250} y={540} o={ramp(t, lamp, 0.5)}><Lamp size={110} /></At>
      <At x={1480} y={540} o={ramp(t, lamp, 0.5)}><div style={{ transform: "scale(0.6)" }}><Rope p={ramp(t, lamp, 1)} /></div></At>
      <Items items={[
        ["corrected nothing about the rope at all", 1400, 660, <Wd c={CHALK} s={24}>the search: nothing about the rope, only “standing by itself”</Wd>],
        ["The rope still ties", 1400, 740, <Wd c={GOLD} s={30} serif>the rope still ties, and holds</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const Slide5Scene: React.FC = () => {
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["The fifth hears", 960, 150, <K c={WARM} s={28}>5 · “merely” as lesser</K>, { pop: true }],
        ["The fifth hears", 960, 250, <SK c={DIM} s={28} strikeAt={c("excludes one thing only", 0.4)}>designated = second-class</SK>],
        ["excludes one thing only", 960, 340, <Wd c={GOLD} s={32} serif>“merely” excludes only what stands from its own side</Wd>],
        ["It does not exclude the carrying", 960, 430, <K c={TEAL} s={26}>the carrying · the healing · the hurting · the promise</K>],
        ["The wheel on its rim and spokes", 960, 530, <Wd c={ICE} s={28}>chariot ← wheel ← rim and spokes ← wood ← …</Wd>],
        ["No bottom layer is ever reached", 960, 610, <Wd c={WARM} s={28}>no bottom layer</Wd>],
        ["it is always only dependent designations", 960, 700, <Wd c={CHALK} s={32} serif>always only dependent designations</Wd>],
        ["conventionalities matter all the more", 960, 790, <K c={GOLD} s={30}>conventionalities matter all the more</K>, { pop: true }],
      ]} />
    </AbsoluteFill>
  );
};

const HoldScene: React.FC = () => (
  <AbsoluteFill>
    <Title text="how I hold the word" c={GOLD} />
    <Items items={[
      ["So here is how I hold the word", 960, 240, <Wd c={CHALK} s={34}>singling out, in dependence, with or without words</Wd>],
      ["It is the appearing", 960, 330, <Wd c={ICE} s={38} serif>it is the appearing</Wd>],
      ["it is already empty", 960, 420, <Wd c={TEAL} s={34}>already dependence, so already empty</Wd>],
      ["The promise binds", 960, 540, <K c={CHALK} s={26}>the cup is lifted · the promise binds · the rope holds the load</K>],
      ["Valid, functional and empty", 960, 680, <Wd c={GOLD} s={44} serif>valid · functional · empty</Wd>],
    ]} />
  </AbsoluteFill>
);

const MastersScene: React.FC = () => (
  <AbsoluteFill>
    <Title text="where I stand" c={CHALK} />
    <Items items={[
      ["whose sevenfold search for the chariot", 960, 250, <Box c={ICE} w={900} title="Candrakīrti: the sevenfold search" sub="what is negated, and what is left" ts={30} />],
      ["on the conventional", 960, 410, <Box c={VIOLET} w={900} title="Tsongkhapa: on the conventional" ts={30} />],
      ["Of the Tibetan masters, I am closest to", 960, 540, <Box c={TEAL} w={900} title="Mipham: closest" ts={30} />],
      ["as seriously aligned", 960, 660, <Wd c={GOLD} s={32} serif>Dōgen · Mipham · Tsongkhapa: aligned in view</Wd>],
      ["lay out ordinary knowing", 960, 750, <Wd c={CHALK} s={26}>differing only in how the logic texts lay out ordinary knowing</Wd>],
    ]} />
  </AbsoluteFill>
);

const TestScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const a = c("Does the view produce the path");
  return (
    <AbsoluteFill>
      <Title text="the test that decides" c={GOLD} />
      <At x={960} y={330} o={ramp(t, a, 0.6)}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <K c={ICE} s={34}>view</K><Arrow w={160} p={ramp(t, a + 0.6, 0.8)} /><K c={TEAL} s={34}>path</K>
          <Arrow w={160} p={ramp(t, a + 1.4, 0.8)} /><K c={GOLD} s={34}>fruition</K>
        </div>
      </At>
      <Items items={[
        ["View, path and result are not three separate things", 960, 470, <Wd c={CHALK} s={34} serif>not three separate things</Wd>],
        ["the result will be a lamp kept", 960, 620, <Lamp size={130} />, { pop: true }],
        ["the result will be a lamp kept", 960, 740, <Wd c={WARM} s={28}>an essence in the view → a lamp kept, however refined</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const LayeredScene: React.FC = () => {
  const c = useCue();
  return (
    <AbsoluteFill>
      <Title text="the layered view, tested" c={WARM} />
      <Items items={[
        ["Words laid on designation", 520, 260, <Box c={VIOLET} w={480} title="words" ts={30} />],
        ["Designation laid on it", 520, 390, <Box c={ICE} w={480} title="designation" ts={30} />],
        ["Appearance first", 520, 520, <Box c={WARM} w={480} title="appearance, first" ts={30} dashed />],
        ["a path of subtraction", 1340, 260, <K c={WARM} s={30}>path: subtraction</K>, { pop: true }],
        ["Drop the words, drop the concepts", 1340, 360, <Wd c={CHALK} s={28}>drop the words, drop the concepts</Wd>],
        ["Bare, vivid appearance", 1340, 460, <Wd c={WARM} s={30}>left: bare, vivid appearance</Wd>],
        ["a state to rest in", 1340, 580, <Lamp size={110} />],
        ["a state to rest in", 1340, 690, <Wd c={WARM} s={32} serif>pure presence: a lamp kept</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const MineScene: React.FC = () => (
  <AbsoluteFill>
    <Title text="my reading, tested the same way" c={TEAL} />
    <Items items={[
      ["Now my reading, tested the same way", 960, 240, <Box c={ICE} w={1000} title="view: the appearing is the designation" sub="singled out in dependence, and empty" ts={30} />],
      ["There is nothing to subtract and nothing to reach", 960, 390, <Box c={TEAL} w={1000} title="path: nothing to subtract, nothing to reach" sub="seeing through “it stands by itself”, wherever it arises" ts={30} />],
      ["And the fruition is the same appearing", 960, 560, <Box c={GOLD} w={1000} title="fruition: the same appearing, working" sub="nothing taken as standing by itself" ts={30} />],
      ["One seeing, at three stages", 960, 720, <Wd c={GOLD} s={40} serif>one seeing, at three stages</Wd>],
    ]} />
  </AbsoluteFill>
);

const QuietScene: React.FC = () => {
  const c = useCue();
  return (
    <AbsoluteFill>
      <Title text="what the fruition quiets" c={ICE} />
      <Items items={[
        ["says the fruition is the quieting", 960, 260, <Wd c={CHALK} s={34} serif>the quieting of taking as objects, of elaborations</Wd>],
        ["not even the finest gap is found", 960, 380, <Wd c={TEAL} s={32}>between nirvāṇa and saṃsāra: not the finest gap</Wd>],
        ["What is quieted is the reifying", 700, 540, <SK c={WARM} s={30} strikeAt={c("What is quieted is the reifying", 1)}>the reifying</SK>],
        ["What is quieted is the reifying", 1220, 540, <K c={GOLD} s={30}>the appearing stays</K>, { d: 1.6, pop: true }],
      ]} />
    </AbsoluteFill>
  );
};

const FreedomScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const h = c("If the lines are hardened");
  const b = c("that is also inherent");
  return (
    <AbsoluteFill>
      <Title text="does freedom need singling out to stop?" c={GOLD} />
      <At x={560} y={380} o={ramp(t, h, 0.6)}>
        <div style={{ position: "relative" }}>
          <Box c={WARM} w={560} title="hardened lines" sub="this stands by itself, apart from that" ts={32} />
          <Strike at={c("Freedom from elaboration is freedom from both ends", 0.3)} />
        </div>
      </At>
      <At x={1360} y={380} o={ramp(t, b, 0.6)}>
        <div style={{ position: "relative" }}>
          <Box c={DIM} w={560} title="no singling out" sub="a blank, held as the true state" ts={32} dashed />
          <Strike at={c("Freedom from elaboration is freedom from both ends", 0.8)} />
        </div>
      </At>
      <Items items={[
        ["If the lines are hardened", 560, 540, <K c={WARM} s={26}>inherent</K>],
        ["that is also inherent", 1360, 540, <K c={WARM} s={26}>also inherent</K>],
        ["only blank this time", 1360, 620, <Wd c={CHALK} s={26}>the undesignated base again, only blank</Wd>],
        ["Freedom from elaboration is freedom from both ends", 960, 760, <Wd c={GOLD} s={38} serif>freedom from both ends</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const BuddhaScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const r = c("fold my outer robe in four");
  const s = c("set up a cot for me between the twin sal trees");
  return (
    <AbsoluteFill>
      <Title text="the Buddha did it too" c={GOLD} />
      <At x={420} y={420} o={ramp(t, r, 0.6)}><Robe p={ramp(t, r, 1.2)} /></At>
      <Items items={[["fold my outer robe in four", 420, 580, <Wd c={CHALK} s={26}>a robe folded in four, for a seat</Wd>]]} />
      <At x={1220} y={420} o={ramp(t, s, 0.6)}><SalTrees p={ramp(t, s, 1.6)} north={ramp(t, s + 2, 0.8)} /></At>
      <Items items={[
        ["This spot", 760, 690, <K c={ICE} s={28}>this spot</K>, { pop: true }],
        ["These two trees", 1060, 690, <K c={TEAL} s={28}>these two trees</K>, { pop: true }],
        ["These two trees", 1320, 690, <K c={GOLD} s={28}>north</K>, { d: 0.9, pop: true }],
        ["All of it singled out", 960, 790, <Wd c={GOLD} s={36} serif>all of it singled out</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const DefineScene: React.FC = () => (
  <AbsoluteFill>
    <Title text="free of designation?" c={CHALK} />
    <Items items={[
      ["the claim is fair", 560, 280, <Box c={TEAL} w={620} title="if it means fixing on names" sub="and their meanings: the claim is fair" ts={30} />],
      ["the claim overreaches", 1360, 280, <Box c={WARM} w={620} title="if it means singling out" sub="the claim overreaches" ts={30} />],
      ["And it misleads the path", 1360, 420, <Wd c={WARM} s={26}>practice becomes stopping what the Buddha never stopped</Wd>],
      ["What he was free of", 960, 550, <Wd c={GOLD} s={32} serif>free of: tree, seat and sitter taken as standing by themselves</Wd>],
      ["In non-dual moments", 960, 660, <Wd c={ICE} s={28}>in non-dual moments, the edges are not hardened</Wd>],
      ["Singling out is light and unheld", 960, 750, <K c={GOLD} s={30}>light and unheld, but not gone</K>, { pop: true }],
    ]} />
  </AbsoluteFill>
);

const CautionScene: React.FC = () => {
  const c = useCue();
  return (
    <AbsoluteFill>
      <Title text="two cautions" c={WARM} />
      <Items items={[
        ["a slogan to stay above things", 560, 320, <SBox c={WARM} w={620} title="“it's all designated”" sub="a slogan to stay above things" strikeAt={c("the hurt is fully valid and functioning", -0.4)} ts={30} />],
        ["the hurt is fully valid and functioning", 560, 480, <Wd c={TEAL} s={28}>the hurt is fully valid and functioning</Wd>],
        ["the moment before naming", 1360, 320, <SBox c={WARM} w={620} title="the moment before naming" sub="the raw seeing under the words" strikeAt={c("makes it the prize", 0.6)} ts={30} />],
        ["makes it the prize", 1360, 480, <Wd c={CHALK} s={28}>keeps a given underneath, as the prize</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const EndScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const a = c("The tea is hot");
  return (
    <AbsoluteFill>
      <Items items={[
        ["We never see ourselves designating", 960, 200, <Wd c={CHALK} s={32}>never seen designating, so felt as the world itself</Wd>],
        ["It gives it back, without its weight", 960, 300, <Wd c={ICE} s={36} serif>the world given back, without its weight</Wd>],
      ]} />
      <At x={960} y={480} o={ramp(t, a, 0.6)}><Cup p={ramp(t, a, 1.2)} c={GOLD} /></At>
      <Items items={[
        ["Nothing is lost in being named", 960, 680, <Wd c={GOLD} s={46} serif>nothing is lost in being named</Wd>],
        ["What was never there is no loss", 960, 780, <Wd c={CHALK} s={30}>what was never there is no loss</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- body
export const Body: React.FC = () => {
  const c = useCue();
  const order: [string, keyof typeof M, React.ReactNode][] = [
    ["For years, one word misled me", "night", <MisledScene />],
    ["The word itself did this", "ember", <WordScene />],
    ["The insight that put the puzzles together", "gold", <InsightScene />],
    ["Once I saw this, the pieces fell into place", "jade", <PiecesScene />],
    ["This is my own reading, from my practice", "indigo", <AimScene />],
    ["Pick up a cup of tea", "deep", <CupScene />],
    ["The idea itself is old", "gold", <ChariotScene />],
    ["The early schools of analysis", "indigo", <TiersScene />],
    ["So I asked", "night", <OrthodoxScene />],
    ["Science has its own version of this", "jade", <ScienceScene />],
    ["So how does the ordinary hearing of the word slide", "ember", <Slide12Scene />],
    ["The third is made by mind", "deep", <Slide34Scene />],
    ["The fifth hears", "ember", <Slide5Scene />],
    ["So here is how I hold the word", "gold", <HoldScene />],
    ["On this I stand close to", "indigo", <MastersScene />],
    ["But one test decides between readings", "night", <TestScene />],
    ["Take the layered view", "ember", <LayeredScene />],
    ["Now my reading, tested the same way", "jade", <MineScene />],
    ["says the fruition is the quieting", "deep", <QuietScene />],
    ["So does freedom need every sense of singling out to stop", "gold", <FreedomScene />],
    ["The Buddha did it too", "jade", <BuddhaScene />],
    ["Whether a buddha is free of designation", "indigo", <DefineScene />],
    ["Two cautions, from experience", "ember", <CautionScene />],
    ["We never see ourselves designating", "night", <EndScene />],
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
