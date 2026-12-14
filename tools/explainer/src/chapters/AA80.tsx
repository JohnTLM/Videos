// After Anatta video: What Elaborations Are (AA80). Six questions from the Awakening to Reality threads, completed.
// (Script: new-documents/after-anatta/aa80-what-elaborations-are-script.md; owner, 14 Dec 2026: "Yes go ahead".)
// Stance: the "it" is drawn only as a dashed halo added to what appears, and struck out; appearing (the sound, the bell,
// the cup) stays drawn whole. No ground or substrate is drawn except to be struck. Cue phrases avoid respelled names
// and hyphenated words.
import React from "react";
import { AbsoluteFill } from "remotion";
import { At, Background, Bokeh, CHALK, DIM, GOLD, GREEN, ICE, Mood, ROSE, Scene, TEAL, VIOLET, WARM, ramp, useCue, useT } from "../lib";
import { K, SK, Wd } from "./aa72/common";

// ---------------------------------------------------------------- drawings
/** Sound waves from a small motorbike; thought bubbles pile up after `more`. */
const Motorbike: React.FC<{ more: number; quiet?: number }> = ({ more, quiet = 0 }) => {
  const { t } = useT();
  return (
    <svg width={620} height={420} viewBox="0 0 620 420" style={{ overflow: "visible" }}>
      <g transform="translate(40 250)">
        <circle cx={40} cy={60} r={34} fill="none" stroke={CHALK} strokeWidth={5} />
        <circle cx={190} cy={60} r={34} fill="none" stroke={CHALK} strokeWidth={5} />
        <path d="M40 60 L100 10 L160 10 L190 60 M100 10 L120 60 L160 10 M150 -8 L172 -8" fill="none" stroke={CHALK} strokeWidth={5} strokeLinejoin="round" />
      </g>
      {[0, 1, 2, 3].map((k) => {
        const ph = (t * 0.6 + k / 4) % 1;
        return <circle key={k} cx={240} cy={290} r={40 + ph * 200} fill="none" stroke={ICE} strokeWidth={3} opacity={(1 - ph) * 0.8} />;
      })}
      {[0, 1, 2].map((k) => (
        <g key={k} opacity={ramp(more * 3, k, 0.8) * (1 - quiet)}>
          <ellipse cx={380 + k * 70} cy={150 - k * 55} rx={70 - k * 6} ry={40 - k * 4} fill="rgba(255,143,163,0.12)" stroke={ROSE} strokeWidth={3} />
          <circle cx={330 + k * 60} cy={210 - k * 50} r={9} fill="none" stroke={ROSE} strokeWidth={3} />
        </g>
      ))}
    </svg>
  );
};

/** A cup; `halo` (0..1) draws the added "it" as a dashed outline, `cut` strikes it, `tea` fills the cup. */
const Cup: React.FC<{ halo?: number; cut?: number; tea?: number; label?: string }> = ({ halo = 0, cut = 0, tea = 0, label }) => (
  <svg width={300} height={320} viewBox="-150 -170 300 320" style={{ overflow: "visible" }}>
    <path d="M -58 100 L -64 30 L 64 30 L 58 100 Z" fill={`rgba(201,179,126,${0.35 * tea})`} />
    <path d="M -70 -30 L 70 -30 L 58 100 L -58 100 Z" fill="rgba(95,211,198,0.10)" stroke={CHALK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 68 -5 C 115 -5 115 70 60 70" fill="none" stroke={CHALK} strokeWidth={4} />
    <g opacity={halo}>
      <rect x={-112} y={-72} width={224} height={212} rx={30} fill="none" stroke={GOLD} strokeWidth={4} strokeDasharray="12 10" />
      <text x={0} y={-90} fill={GOLD} fontSize={34} fontFamily="SourceSans" textAnchor="middle">{label ?? "“it”"}</text>
    </g>
    {cut > 0 ? <line x1={-130} y1={-100} x2={-130 + 260 * cut} y2={-100 + 260 * cut} stroke={WARM} strokeWidth={7} strokeLinecap="round" /> : null}
  </svg>
);

/** A bell with rings of sound; the sound is not placed anywhere. */
const Bell: React.FC = () => {
  const { t } = useT();
  return (
    <svg width={420} height={420} viewBox="-210 -210 420 420" style={{ overflow: "visible" }}>
      {[0, 1, 2].map((k) => {
        const ph = (t * 0.5 + k / 3) % 1;
        return <circle key={k} cx={0} cy={0} r={60 + ph * 160} fill="none" stroke={GOLD} strokeWidth={3} opacity={(1 - ph) * 0.7} />;
      })}
      <g transform={`rotate(${6 * Math.sin(t * 4)})`}>
        <path d="M -80 60 C -80 -40 -50 -100 0 -100 C 50 -100 80 -40 80 60 L 100 80 L -100 80 Z" fill="rgba(228,194,122,0.18)" stroke={GOLD} strokeWidth={5} strokeLinejoin="round" />
        <circle cx={0} cy={96} r={14} fill={GOLD} />
        <path d="M0 -100 L0 -130" stroke={CHALK} strokeWidth={5} />
      </g>
    </svg>
  );
};

/** The ladder of hinges: each rung appears in turn, and each is struck when the next is found. */
const Ladder: React.FC<{ p: number }> = ({ p }) => {
  const rungs = ["parts", "the whole", "energy", "a field", "relations", "a substrate", "emptiness"];
  return (
    <svg width={520} height={640} viewBox="0 0 520 640" style={{ overflow: "visible" }}>
      <line x1={110} y1={20} x2={110} y2={620} stroke={DIM} strokeWidth={5} />
      <line x1={410} y1={20} x2={410} y2={620} stroke={DIM} strokeWidth={5} />
      {rungs.map((r, i) => {
        const y = 590 - i * 88;
        const on = ramp(p, i, 0.6), gone = ramp(p, i + 1, 0.6);
        const col = i === rungs.length - 1 ? VIOLET : TEAL;
        return (
          <g key={i} opacity={on}>
            <line x1={110} y1={y} x2={410} y2={y} stroke={col} strokeWidth={6} opacity={1 - 0.6 * gone} />
            <text x={260} y={y - 14} fill={CHALK} fontSize={30} fontFamily="SourceSans" textAnchor="middle" opacity={1 - 0.5 * gone}>{r}</text>
            {gone > 0 ? <line x1={150} y1={y - 24} x2={150 + 220 * gone} y2={y - 24} stroke={WARM} strokeWidth={5} /> : null}
          </g>
        );
      })}
    </svg>
  );
};

/** A rabbit; a horn appears on its head and is struck. */
const Rabbit: React.FC<{ horn: number; cut: number }> = ({ horn, cut }) => (
  <svg width={360} height={360} viewBox="0 0 360 360" style={{ overflow: "visible" }}>
    <ellipse cx={180} cy={250} rx={110} ry={80} fill="rgba(241,236,224,0.08)" stroke={CHALK} strokeWidth={5} />
    <circle cx={120} cy={170} r={54} fill="rgba(241,236,224,0.08)" stroke={CHALK} strokeWidth={5} />
    <ellipse cx={92} cy={80} rx={16} ry={56} fill="none" stroke={CHALK} strokeWidth={5} transform="rotate(-14 92 80)" />
    <ellipse cx={136} cy={74} rx={16} ry={56} fill="none" stroke={CHALK} strokeWidth={5} transform="rotate(10 136 74)" />
    <circle cx={104} cy={164} r={6} fill={CHALK} />
    <g opacity={horn}>
      <path d="M150 126 L196 40 L176 132 Z" fill="rgba(228,194,122,0.3)" stroke={GOLD} strokeWidth={4} strokeLinejoin="round" />
    </g>
    {cut > 0 ? <line x1={140} y1={30} x2={140 + 90 * cut} y2={30 + 120 * cut} stroke={WARM} strokeWidth={7} strokeLinecap="round" /> : null}
  </svg>
);

/** Two circles: the minus side (exhaustion) and the plus side (embrace), joined as one seeing. */
const MinusPlus: React.FC<{ a: number; b: number; one: number }> = ({ a, b, one }) => (
  <svg width={700} height={360} viewBox="0 0 700 360" style={{ overflow: "visible" }}>
    <g opacity={a}>
      <circle cx={200} cy={180} r={140} fill="rgba(169,221,242,0.08)" stroke={ICE} strokeWidth={4} />
      <text x={200} y={200} fill={ICE} fontSize={72} fontFamily="Cormorant" textAnchor="middle">−A</text>
    </g>
    <g opacity={b}>
      <circle cx={500} cy={180} r={140} fill="rgba(228,194,122,0.08)" stroke={GOLD} strokeWidth={4} />
      <text x={500} y={200} fill={GOLD} fontSize={72} fontFamily="Cormorant" textAnchor="middle">+A</text>
    </g>
    <ellipse cx={350} cy={180} rx={330} ry={170} fill="none" stroke={GREEN} strokeWidth={4} opacity={one} />
  </svg>
);

// ---------------------------------------------------------------- arts with timing
const MotorArt: React.FC<{ more: string; quiet?: string }> = ({ more, quiet }) => {
  const { t } = useT();
  const c = useCue();
  return <Motorbike more={ramp(t, c(more), 2.5)} quiet={quiet ? ramp(t, c(quiet), 1) : 0} />;
};
const HaloCup: React.FC<{ on: string; off?: string; tea?: string }> = ({ on, off, tea }) => {
  const { t } = useT();
  const c = useCue();
  return <Cup halo={ramp(t, c(on), 0.8)} cut={off ? ramp(t, c(off), 0.6) : 0} tea={tea ? ramp(t, c(tea), 1) : 0} />;
};
const LadderArt: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const f = c("it finds something finer");
  const k = [c("First the mind stands on parts"), c("it stands on the whole"), f, f + 1.2, f + 2.4, f + 3.6, c("And at the very end, emptiness itself")];
  const cnt = k.filter((s) => t >= s).length;
  const p = cnt ? cnt - 1 + ramp(t, k[cnt - 1], 0.6) : -1;
  return <Ladder p={p} />;
};
const RabbitArt: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return <Rabbit horn={ramp(t, c("you have refuted a rabbit's horn"), 0.6)} cut={ramp(t, c("you have refuted a rabbit's horn") + 1.2, 0.6)} />;
};
const TwoCups: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <div style={{ display: "flex", gap: 80, alignItems: "flex-end" }}>
      <div style={{ opacity: ramp(t, c("One is the cup as ordinarily held"), 0.6), textAlign: "center" }}>
        <Cup halo={1} cut={ramp(t, c("and that one goes"), 0.6)} />
        <Wd c={DIM} s={26}>as ordinarily held</Wd>
      </div>
      <div style={{ opacity: ramp(t, c("The other is the cup picked out with its parts and conditions"), 0.6), textAlign: "center" }}>
        <Cup tea={ramp(t, c("It still holds tea"), 1)} />
        <Wd c={TEAL} s={26}>designated in dependence</Wd>
      </div>
    </div>
  );
};
const MPArt: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return <MinusPlus a={ramp(t, c("The exhaustion is the minus side"), 0.6)} b={ramp(t, c("The embrace is the plus side"), 0.6)}
    one={ramp(t, c("These are not two schools to choose between"), 0.8)} />;
};

// ---------------------------------------------------------------- scenes as data
// An item: [cue, kind, text]. kinds: t title (serif), w chalk, d dim, k gold chip, c teal chip, v violet chip,
// r rose, g green, x struck (dim chip struck 1.4 s after its cue), h hidden (a cue for the art only).
type Kind = "t" | "w" | "d" | "k" | "c" | "v" | "r" | "g" | "x" | "h";
type Item = [string, Kind, string];
type Art = { at?: string; node: React.ReactNode; x?: number; y?: number };
type Sc = { mood: keyof typeof M; items: Item[]; art?: Art };
const M = {
  street: { a: "rgba(40,60,110,0.5)", b: "rgba(120,70,90,0.4)", c: "rgba(40,90,110,0.32)" },
  open: { a: "rgba(40,60,120,0.5)", b: "rgba(90,60,140,0.42)", c: "rgba(40,90,110,0.32)" },
  thread: { a: "rgba(60,60,110,0.5)", b: "rgba(110,80,60,0.38)", c: "rgba(40,70,110,0.34)" },
  it: { a: "rgba(150,110,60,0.42)", b: "rgba(60,50,110,0.44)", c: "rgba(120,90,50,0.3)" },
  word: { a: "rgba(60,110,120,0.46)", b: "rgba(70,60,130,0.42)", c: "rgba(40,90,110,0.32)" },
  nis: { a: "rgba(110,60,140,0.44)", b: "rgba(50,70,120,0.44)", c: "rgba(140,90,110,0.3)" },
  cup: { a: "rgba(60,110,80,0.46)", b: "rgba(150,120,60,0.34)", c: "rgba(40,80,100,0.32)" },
  masters: { a: "rgba(160,110,50,0.48)", b: "rgba(110,50,90,0.42)", c: "rgba(60,90,130,0.32)" },
  left: { a: "rgba(30,50,90,0.55)", b: "rgba(80,60,130,0.42)", c: "rgba(40,100,110,0.32)" },
};

const SCENES: Sc[] = [
  { mood: "street", art: { node: <MotorArt more="more arrives" />, x: 520, y: 440 }, items: [
    ["You are sitting quietly", "t", "sitting quietly"],
    ["The sound is there, sharp and simple", "w", "the sound: sharp and simple"],
    ["more arrives", "d", "then, more arrives"],
    ["Too loud", "r", "coming · gone · too loud · why me?"],
    ["The sound lasted a few seconds", "c", "the sound: a few seconds"],
    ["What came after it can last the afternoon", "k", "what came after: the afternoon"],
  ] },
  { mood: "open", items: [
    ["This is After Anatta", "t", "After Anatta"],
    ["notes by John Tan, known as Thusness", "k", "notes by John Tan (Thusness)"],
  ] },
  { mood: "open", items: [
    ["The traditions have a word for what came after", "t", "a word for what came after"],
    ["In English, elaboration", "k", "prapañca · elaboration"],
    ["Emptiness is freedom from all elaborations", "g", "emptiness: freedom from all elaborations"],
  ] },
  { mood: "open", items: [
    ["But what exactly is an elaboration", "t", "what exactly is an elaboration?"],
    ["If it means every thought", "x", "every thought, so a blank mind"],
    ["If it means only wrong thoughts", "d", "only wrong thoughts? which ones?"],
    ["what is left to say at all", "w", "even “empty”? what is left to say?"],
  ] },
  { mood: "thread", items: [
    ["For years these questions came up", "t", "the Facebook threads"],
    ["Facebook is not an easy place for a serious discussion", "d", "not an easy place for a serious discussion"],
    ["It answers the last comment, not the whole question", "r", "the last comment, not the whole question"],
    ["A subject that needs careful steps rarely gets them", "w", "careful steps, rarely given"],
    ["So here I take six questions those threads left open", "k", "six questions, finished here"],
  ] },
  { mood: "it", items: [
    ["The first question", "t", "question 1"],
    ["Is elaboration thought", "w", "is elaboration thought?"],
    ["practice becomes a campaign against thinking", "x", "a campaign against thinking"],
    ["It is not about doing away with conceptualities", "k", "not doing away with conceptualities"],
    ["a special insight that sees through self nature", "g", "an insight that sees through self nature"],
    ["Experiences do turn", "d", "non-conceptual: a by-product"],
  ] },
  { mood: "street", art: { node: <MotorArt more="Elaboration begins when" />, x: 520, y: 440 }, items: [
    ["Go back to the motorbike", "t", "back to the motorbike"],
    ["The sound appeared, vividly, with its conditions", "c", "engine · air · ear"],
    ["That is not elaboration", "g", "appearing: not elaboration"],
    ["Elaboration begins when", "r", "a sound-thing behind the sounding"],
    ["A thing that came, and then went", "d", "came · went · too loud · the neighbour's"],
    ["Each of these is a position", "w", "positions"],
    ["And each needs an it to hang on", "k", "each needs an “it”"],
  ] },
  { mood: "it", art: { at: "First, an it", node: <HaloCup on="First, an it" />, x: 480, y: 450 }, items: [
    ["That is my answer, in two parts", "t", "two parts"],
    ["First, an it", "k", "an “it”: there by itself"],
    ["Then the positions spun around it", "c", "positions spun around it"],
    ["The positions are the visible part", "w", "the positions: the visible part"],
    ["The it is the root", "g", "the “it”: the root"],
  ] },
  { mood: "it", art: { node: <LadderArt />, x: 520, y: 430 }, items: [
    ["And the it is not always crude", "t", "it changes its clothes"],
    ["First the mind stands on parts", "h", ""],
    ["it stands on the whole", "h", ""],
    ["it finds something finer", "h", ""],
    ["And at the very end, emptiness itself", "h", ""],
    ["even empty becomes one more thing to stand on", "r", "even “empty”: one more floor"],
  ] },
  { mood: "it", items: [
    ["So elaborations are not a list of wrong ideas", "x", "a list of wrong ideas"],
    ["They are one move", "k", "one move, made again and again"],
    ["Setting up something to stand on", "g", "setting up something to stand on"],
  ] },
  { mood: "word", items: [
    ["This is why the eight extremes", "t", "the eight extremes"],
    ["Arising and ceasing", "d", "arising · ceasing"],
    ["Lasting and being cut off", "d", "lasting · cut off"],
    ["Coming and going", "d", "coming · going"],
    ["Same and different", "d", "same · different"],
    ["They are eight ways of asking where a thing is", "k", "eight ways of asking where a thing is"],
    ["They are questions that have lost their object", "g", "questions that have lost their object"],
  ] },
  { mood: "cup", art: { node: <Bell />, x: 500, y: 430 }, items: [
    ["Hear a bell", "t", "a bell"],
    ["Not in the bell, not in the air, not in the ear", "x", "in the bell? the air? the ear?"],
    ["Yet it appears, undeniably", "c", "yet it appears, undeniably"],
    ["Strike the bell, and it rings", "g", "strike it, and it rings"],
  ] },
  { mood: "it", items: [
    ["And this is why a quiet mind is not enough", "t", "a quiet mind is not enough"],
    ["A mind can be completely still", "d", "completely still…"],
    ["and still be holding the world as made of things standing on their own", "r", "…still holding things as standing on their own"],
    ["A state free from conceptual elaborations", "k", "free of concepts: can be mere non-mentation"],
    ["There is no wisdom and insight involved", "x", "wisdom and insight"],
  ] },
  { mood: "word", items: [
    ["The second question", "t", "question 2"],
    ["Is elaboration the same as conceptuality", "w", "the same as conceptuality?"],
    ["Many translators, and many masters, take the two as synonyms", "d", "many take them as synonyms"],
    ["Then freedom from elaboration becomes freedom from concepts", "x", "freedom from concepts"],
  ] },
  { mood: "word", art: { at: "A recognition of this is a cup", node: <Cup />, x: 480, y: 460 }, items: [
    ["Part of the confusion is about the word, not the view", "t", "the word, not the view"],
    ["In Buddhist logic, conceptual is wider than in English", "c", "in Buddhist logic: wider"],
    ["A recognition of this is a cup", "d", "“this is a cup”, never said"],
    ["they may already mean something wordless", "k", "“concepts” may already be wordless"],
  ] },
  { mood: "word", items: [
    ["I use the word the daily way", "t", "the daily way"],
    ["Conceptual means words, inference, labelling", "w", "conceptual: words · inference · labelling"],
    ["The very subtle tendency to dualify", "k", "the very subtle tendency to dualify"],
    ["The felt it", "g", "the felt “it”"],
  ] },
  { mood: "word", items: [
    ["I have used the narrow word myself", "t", "the narrow word, once"],
    ["There, elaboration was the everyday word", "d", "there: the everyday word"],
    ["Here, I use it for the reifying move itself", "c", "here: the reifying move"],
    ["The view did not", "g", "the words moved; the view did not"],
    ["Is the it still being added", "k", "is the “it” still being added?"],
  ] },
  { mood: "it", items: [
    ["The it is older than words", "t", "older than words"],
    ["The tradition calls it innate grasping", "k", "innate grasping"],
    ["Infants of a few months", "d", "infants expect objects to stay whole"],
    ["The habit is in perception, and even in the body", "r", "in perception · in the body"],
  ] },
  { mood: "cup", art: { at: "So the gap runs both ways", node: <HaloCup on="the unspoken cup is already felt as standing there by itself" />, x: 480, y: 450 }, items: [
    ["So the gap runs both ways", "t", "both ways"],
    ["Thought without the it is not elaboration", "g", "thought without the “it”: not elaboration"],
    ["And the it without any thought is still elaboration", "r", "the “it” without thought: still elaboration"],
    ["the unspoken cup is already felt as standing there by itself", "w", "the unspoken cup, felt as standing by itself"],
  ] },
  { mood: "nis", items: [
    ["The third question", "t", "question 3"],
    ["How does freedom from elaboration relate to the absence of", "w", "freedom from elaboration, and no own-nature"],
    ["Two Sanskrit words sit behind this", "d", "niḥsvabhāva · niṣprapañca"],
    ["Both are used for emptiness", "k", "both used for emptiness"],
  ] },
  { mood: "nis", items: [
    ["First, how much is shared", "t", "what is shared"],
    ["They only disagree on the path towards it", "c", "no dispute on the goal, only on the path"],
    ["Second, something easy to miss", "t", "easy to miss"],
    ["It is a designation like any other", "k", "“free of elaboration”: a designation too"],
    ["It should not stop us from speaking", "g", "it should not stop us speaking"],
  ] },
  { mood: "nis", items: [
    ["In the same thread, a friend summed up my point", "t", "strongly based on, not limited to"],
    ["Strongly based, because elaboration spins around", "c", "strongly based: nothing to spin around"],
    ["But not limited to it, because the absence itself can be held", "r", "not limited: the absence can be held"],
    ["is the key that turns", "k", "no own-nature: the key that turns"],
    ["Freedom from elaboration is the turning complete", "g", "freedom: the turning complete"],
  ] },
  { mood: "cup", art: { at: "you have refuted a rabbit's horn", node: <RabbitArt />, x: 480, y: 440 }, items: [
    ["The fourth question", "t", "question 4"],
    ["Can inherent existence be negated, and the conventional kept", "w", "negate inherent existence, keep the conventional?"],
    ["Take a cup on the table", "d", "a cup on the table"],
    ["The critics ask", "r", "the critics: which cup?"],
    ["you have refuted a rabbit's horn", "x", "a rabbit's horn"],
    ["and the grasped cup walks away untouched", "r", "the grasped cup walks away untouched"],
  ] },
  { mood: "cup", art: { at: "One is the cup as ordinarily held", node: <TwoCups />, x: 520, y: 440 }, items: [
    ["But the whole dispute turns on one word", "t", "two conventionals"],
    ["One is the cup as ordinarily held", "h", ""],
    ["and that one goes", "x", "as ordinarily held"],
    ["The other is the cup picked out with its parts and conditions", "h", ""],
    ["and this one stays", "g", "designated in dependence: stays"],
    ["It still holds tea", "k", "it still holds tea"],
  ] },
  { mood: "cup", items: [
    ["So I take something from each side", "t", "from each side"],
    ["From the critics, where the it lives", "c", "the critics: where the “it” lives"],
    ["Not a lid on the cup", "x", "a lid on the cup"],
    ["It is supplied by the habit", "w", "supplied by the habit"],
    ["what remains", "k", "Tsongkhapa: what remains"],
    ["because no horn was ever on the cup", "g", "no horn was ever on the cup"],
  ] },
  { mood: "cup", art: { at: "And the conventional is not merely false", node: <HaloCup on="And the conventional is not merely false" off="What is false is the it" tea="The cup is fine" />, x: 480, y: 450 }, items: [
    ["And the conventional is not merely false", "t", "not merely false"],
    ["there is no higher reality", "x", "a higher reality to measure against"],
    ["What is false is the it", "r", "false: the “it”"],
    ["The cup is fine", "g", "the cup is fine"],
  ] },
  { mood: "masters", items: [
    ["The fifth question", "t", "question 5"],
    ["Does freedom exhaust the conventional, or embrace it", "w", "exhaust, or embrace?"],
    ["lean towards the exhaustion of the conventional", "d", "Gorampa, Mipham: exhaustion"],
    ["embraced the conventional wholeheartedly", "k", "Tsongkhapa: embrace"],
    ["total exertion", "c", "like Dōgen's total exertion"],
  ] },
  { mood: "masters", art: { at: "The exhaustion is the minus side", node: <MPArt />, x: 520, y: 430 }, items: [
    ["The exhaustion is the minus side", "d", "−A: no “it”, the spinning stops"],
    ["The embrace is the plus side", "k", "+A: each appearance fully itself"],
    ["These are not two schools to choose between", "g", "two sides of one seeing"],
    ["The minus side alone drifts into a quiet void", "r", "−A alone: a quiet void"],
    ["The plus side alone drifts back into solid things", "r", "+A alone: solid things"],
  ] },
  { mood: "masters", items: [
    ["Of the Tibetan masters", "t", "closest to Mipham"],
    ["Elaboration pacified, and the appearances kept", "g", "elaboration pacified, appearances kept"],
    ["Nothing lights knowing", "x", "a self-knowing awareness"],
    ["Held as an idea, yes, it is a gateway", "d", "no own-nature held as an idea: a gateway"],
    ["It already opens both sides", "k", "seen through: it opens both sides"],
  ] },
  { mood: "left", items: [
    ["The sixth question", "t", "question 6"],
    ["When every elaboration is gone", "w", "what is left? can it be described?"],
    ["Some hear a mystery beyond words", "x", "a mystery beyond words"],
    ["Others hear a quiet void", "x", "a quiet void"],
    ["That is half the story", "d", "half the story"],
  ] },
  { mood: "left", items: [
    ["In a recent remark I said it in one line", "t", "presence"],
    ["That would create a substrate, and a hierarchy", "r", "presence as a substrate: no"],
    ["So freedom from elaboration is not a state to reach", "x", "a state to reach"],
    ["It is how dependent arising already is", "g", "how dependent arising already is"],
    ["Nothing reified is added", "k", "nothing reified is added"],
  ] },
  { mood: "left", art: { node: <Bell />, x: 480, y: 430 }, items: [
    ["And it can still be described", "t", "still described"],
    ["when you find magical illusion not magic enough", "d", "“magical illusion not magic enough”"],
    ["you can keep creating an ultimate reality", "x", "an ultimate reality"],
    ["It does not silence the description", "g", "it does not silence the description"],
  ] },
  { mood: "open", items: [
    ["So that is the thought the threads could not finish", "t", "the thought, finished"],
    ["Elaboration is not thought", "w", "1 · not thought"],
    ["It is not simply concepts", "w", "2 · not simply concepts"],
    ["but does not stop there", "c", "3 · rests on no own-nature, does not stop there"],
    ["because the it was never on the cup", "k", "4 · the conventional survives"],
    ["The minus and the plus are one seeing", "g", "5 · −A and +A: one seeing"],
    ["And nothing is left over", "d", "6 · nothing left over"],
  ] },
  { mood: "street", art: { node: <MotorArt more="Perhaps a thought comes" quiet="It is a thought, and it goes" />, x: 520, y: 440 }, items: [
    ["The motorbike goes by", "t", "the motorbike goes by"],
    ["The sound is heard, fully", "w", "heard, fully"],
    ["Perhaps a thought comes", "d", "perhaps a thought"],
    ["It is a thought, and it goes", "c", "a thought, and it goes"],
    ["So nothing has to be carried into the afternoon", "g", "nothing carried into the afternoon"],
  ] },
];

export const PHRASES: string[] = SCENES.flatMap((s) => s.items.map((i) => i[0]));

const COL: Record<Kind, string> = { h: DIM, t: GOLD, w: CHALK, d: DIM, k: GOLD, c: TEAL, v: VIOLET, r: ROSE, g: GREEN, x: DIM };

const ItemNode: React.FC<{ it: Item }> = ({ it: [cue, kind, text] }) => {
  if (kind === "h") return null;
  if (kind === "t") return <Wd c={GOLD} s={58} serif>{text}</Wd>;
  if (kind === "w" || kind === "d" || kind === "r" || kind === "g") return <Wd c={COL[kind]} s={kind === "d" ? 36 : 40}>{text}</Wd>;
  if (kind === "x") return <SK c={DIM} s={32} at={cue} d={1.4}>{text}</SK>;
  return <K c={COL[kind]} s={32}>{text}</K>;
};

const SceneBody: React.FC<{ sc: Sc }> = ({ sc }) => {
  const { t } = useT();
  const c = useCue();
  const art = sc.art;
  const vis = sc.items.filter((it) => it[1] !== "h");
  const n = vis.length;
  const x = art ? 1260 : 960;
  const top = 150;
  const step = Math.min(100, 660 / Math.max(1, n - 1));
  return (
    <AbsoluteFill>
      {art ? <At x={art.x ?? 480} y={art.y ?? 430} o={ramp(t, c(art.at ?? sc.items[0][0]), 0.6)}>{art.node}</At> : null}
      {vis.map((it, i) => (
        <At key={i} x={x} y={top + i * step} o={ramp(t, c(it[0]), 0.5)}><ItemNode it={it} /></At>
      ))}
    </AbsoluteFill>
  );
};

export const Body: React.FC = () => {
  const c = useCue();
  const first = (s: Sc) => s.items[0][0];
  const moods: Mood[] = [];
  SCENES.forEach((s, i) => {
    const st = i ? c(first(s), 0.6) : 0;
    const next = i + 1 < SCENES.length ? c(first(SCENES[i + 1]), 0.6) : st + 9999;
    moods.push({ t: st + (i ? 1.2 : 0), ...M[s.mood] }, { t: next - 0.3, ...M[s.mood] });
  });
  return (
    <AbsoluteFill>
      <Background moods={moods} />
      <Bokeh />
      {SCENES.map((s, i) => {
        const from = i ? c(first(s), 0.5) : 0;
        const to = i + 1 < SCENES.length ? c(first(SCENES[i + 1]), 0.9) : 1e9;
        return <Scene key={i} from={Math.max(0, from)} to={to}><SceneBody sc={s} /></Scene>;
      })}
    </AbsoluteFill>
  );
};
