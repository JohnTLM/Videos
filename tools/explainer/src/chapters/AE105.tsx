// Anatta to Emptiness, Bonus: The Five Core Logics of the MMK. Episode 105.
// (EBooks Bonus Articles/five-core-logics-of-the-mmk, published 17 Dec 2026 as the home page's must read.)
// Arc: match, step, bell -> the words that troubled me -> Soh's request -> one form, five places
// -> 1 where it came from: the thought and the Source -> 2 what it is: fire and fuel, the I -> 3 where it is now: the
// step, the Now -> 4 what holds it up: the marks, the lamp -> 5 what is left: practice -> why it is a logic
// -> why dismissing it is a mistake -> one caution -> back to the bell.
// Stance: nothing is drawn as a ground; the Source, the fixed I, the Now box and the lamp behind seeing are drawn only
// to be struck. Things that work (the thought, the sound, red, practice) stay standing.
// Cue phrases avoid respelled names (Nagarjuna, the Sanskrit title, anatta) and numbers.
import React from "react";
import { AbsoluteFill } from "remotion";
import {
  At, Background, Bokeh, Chip, CHALK, DIM, DrawPath, GOLD, GREEN, Glow, ICE, Mood, Reveal,
  Scene, Strike, TEAL, VIOLET, WARM, pop, ramp, useCue, useT,
} from "../lib";

// Copied verbatim from the script, in narration order. No respelled words inside.
export const PHRASES = [
  // open
  "Strike a match", "Take one step across the room", "Listen to a bell fade out", "Nothing seems simpler",
  "Yet one short book takes apart every piece of that scene", "The lighting of the flame", "The step on the floor",
  "The arising and passing of the sound", "I will call it the MMK",
  // words
  "Most of what I have written began as words that troubled me", "Convention", "Conditions", "Elaborations",
  "Dependent arising", "Emptiness", "Each looked simple, and each took me years to sort out",
  "But the hardest nut to crack was the MMK", "Almost every phrase in it troubled me, without fail",
  // Soh
  "Soh has been asking me for an MMK book where he can start", "and spontaneous perfection",
  "I have been thinking about it over the years", "With a few months of research, refinement and the help of AI",
  "I think it is fairly complete", "This video is the short way in",
  // one form
  "Some four hundred and fifty verses", "And the same few moves, again and again", "Here is my answer",
  "his arguments fall into five core logics", "And the five are not five arguments", "They are one form",
  "Where it came from", "What it is", "Where it is now", "What holds it up", "And what is left",
  "The form is simple", "If this thing has a nature of its own, it must be one of a few ways", "Each way fails",
  "So it has no nature of its own", "The ways are complete", "Let me take them one at a time",
  // logic 1
  "The first logic asks where the", "Not from itself", "Not from another", "Not from both", "And not without a cause",
  "No thing anywhere is ever found to have arisen",
  // thought
  "Take a thought", "It appears, and it seems it must have come from somewhere", "I took presence as the Source",
  "So test it", "There are only four places to look", "Then the thought was already there, hidden",
  "From something other", "Then what joins them", "And a Source that never changes cannot give one thought and then the next",
  "Joining two broken answers only gives both faults", "From no cause", "But thoughts follow what I read",
  "Notice what is refused", "Not thoughts", "What is refused is a", "And nothing is put behind the four",
  "The thought appears, vivid, on its conditions", "Drop that, and nothing needs a place of origin",
  // logic 2
  "The second logic asks what the", "Fire and fuel", "If the fire were the fuel, the burner and the burned would be one",
  "If the fire were other than the fuel, it could burn with nothing to feed it",
  "Now put the same fork to the I", "Grammar gives each sentence a doer", "Is that I fixed, or does it change",
  "If it is fixed", "To start seeing is to change", "It is a fire with nothing to do", "If it changes",
  "The one who saw is not the one who now hears", "Nothing can be both", "What stays standing",
  "Seeing goes on", "I still answer to my name", "The doer is named together with its acts, as fire is with fuel",
  "There is no", "that rains",
  // logic 3
  "The third logic asks where the", "Take one step across the floor", "What lies behind your foot is already crossed",
  "What lies ahead is not yet crossed", "Look between them for the stretch that is being crossed now",
  "Give it any width, and it splits again into behind and ahead", "Give it no width, and there is no room for a step",
  // Now
  "For years I kept the eternal Now as a container", "The sound happens now", "Does the now have length",
  "Is it before the sound", "After the sound", "And does it stay while the sounds pass",
  "The sound is heard, fully", "We still say now, and meet at three", "Past, present and future are named together on changing",
  "None of them is a box the sound sits in",
  // logic 4
  "The fourth logic asks what holds the", "The old schools taught that every conditioned thing has three marks", "Arising, abiding and ceasing", "Is arising itself conditioned",
  "Then it needs its own arising, and that one needs another, without end", "Is it unconditioned",
  "Then it cannot mark what is conditioned",
  // lamp
  "The opponent answers with an image", "A lamp lights the room, and lights itself", "there is no darkness in the lamp",
  "I held that lamp for years", "I see red, and I also know that I am seeing", "I took it as a",
  "If another knowing knows it, what knows that one", "A third, a fourth, without end", "If it knows itself",
  "But an eye does not see itself, and a knife does not cut itself", "Red is seen, clear and bright, on its own conditions",
  "The eye, the light and the colour are enough", "is a later naming of that seeing", "It is not a second lamp behind it",
  "This does not deny clarity", "Seeing is vivid", "What falls is a knower standing behind the seeing",
  // memory and camera (added answer)
  "Then how do I remember that I saw red, and not just red", "The memory of red arises from the seeing of red",
  "So it comes as red that was seen", "I saw is named on that memory, as the doer is named with the deed",
  "Nothing had to watch the seeing while it happened", "And how is seeing different from a camera",
  "A camera records red, and nothing there sees", "Where red is seen, the seeing is already clear",
  "That clarity is what seeing is", "It is not something it gets from a lamp",
  // timeless Witness (added answer)
  "Physics shows the same from another side", "Near the speed of light, time slows", "Clocks slow",
  "And thoughts slow with them, and no one inside notices any drag",
  "One could say a timeless Witness simply watches the slowed frames", "Does its knowing change as the frames change",
  "If not, it cannot know this frame rather than the last", "It knows nothing in particular",
  "If it does change, it moves in time with the frames, and slows when they slow", "That is not a timeless Witness",
  "It is knowing that runs with its conditions, like everything else",
  // logic 5
  "Then the opponent loses patience", "nothing arises or ceases", "There is no path, no practice, no Buddha",
  "This is the fifth logic", "It is what the first four leave standing",
  "For whom emptiness is possible, everything is possible", "Dependent arising is what we call emptiness",
  "That itself is the middle way",
  // practice
  "If there is no I, who practises", "Suppose a confused self had a nature of its own", "Then it could never become clear",
  "Suppose the path had a nature of its own", "Then it could not be walked", "It makes practice pointless",
  "Look at what does happen", "Confusion arises when its conditions come together", "A habit loosens with training",
  "A view, seen through, stops gripping", "I still sit, and still practise", "Two guards keep this clean",
  "Emptiness is not a hidden engine that makes things work", "Things work, and what works is found empty",
  "And do not replace things with a web of relations", "The line is as unfindable as the dot",
  // why a logic
  "So why is it a logic", "Not a poem, not a mystical paradox, not a denial of the world", "It uses no special rules",
  "It keeps the ordinary ones", "Exhausting the cases", "If your premise is true, this follows", "This cannot be",
  "So the premise fails", "What gives way is not logic", "It is a premise we did not know we held",
  "And that premise is ours", "It is the reader's own default", "is the shape a thought takes before it is a thought",
  "And its negation puts nothing in place of what it removes", "For years I negated a great deal",
  "Not this, not that", "What was left seemed beyond every question", "It was in fact the one thing I had never looked for",
  "Beyond words means there is nothing further to grasp", "Not something words fail to reach",
  // two respects (added answer)
  "Some modern readers say the MMK does break logic, at its limit",
  "The ultimate cannot be expressed, they say, yet in saying so we have expressed it", "A true contradiction",
  "answers with a missing qualifier", "The ultimate cannot be found as a thing standing on its own",
  "That does not mean nothing true can be said of it", "Things have no nature of their own",
  "That absence is called emptiness", "and emptiness too is only named, in dependence on what is empty",
  "Two respects", "Not one contradiction",
  // dismissing
  "People put the MMK aside for many reasons", "It is only analysis, and experience is what counts", "It is illogical",
  "It is kindergarten logic", "It is too hard", "I also think each is a serious mistake",
  "above all for those with a first taste of the", "It was my own story",
  "My first taste of luminous clarity came when I was fifteen", "I took it as the I AM, the Witness",
  "Later the experience became", "Yet the view behind it stayed the same", "Presence was still something on its own side",
  "Experience can go deep, while the view that reads it stays inherent",
  "The MMK did not give me the taste", "It gave me a way to trust what I tasted",
  "and to stop rebuilding a ground under it each time the experience faded",
  "that is the difference between a peak visited once and a place to live",
  // caution
  "One caution", "Do not turn the five logics into a debate club", "You can knock down every position and feel very sharp",
  "sits untouched underneath", "Reasoning clears the ground", "Only direct seeing wears the habit out",
  "And if the logics leave life feeling thin or ghostly", "That is not the middle way",
  "Catch the habit in a sound, a step, a thought", "See vividness and unfindability together",
  "Again and again, until the habit loosens", "Then naturalness, effortlessness and openness follow on their own",
  // end
  "So come back to the bell", "Where did the ring come from", "Is it the same as the bell and the ear, or separate",
  "What stretch of now holds it", "What makes its arising arise", "What stands on its own, before everything else",
  "Five doors", "One quiet room", "And the bell is still ringing, clear and complete",
];

const M = {
  night: { a: "rgba(14,14,46,0.75)", b: "rgba(40,30,90,0.5)", c: "rgba(12,22,48,0.5)" },
  indigo: { a: "rgba(40,36,120,0.55)", b: "rgba(170,125,50,0.36)", c: "rgba(30,60,120,0.32)" },
  gold: { a: "rgba(190,140,55,0.48)", b: "rgba(70,50,150,0.44)", c: "rgba(40,90,130,0.3)" },
  deep: { a: "rgba(28,30,100,0.58)", b: "rgba(100,60,150,0.42)", c: "rgba(30,80,110,0.3)" },
  ember: { a: "rgba(120,60,50,0.42)", b: "rgba(55,40,120,0.5)", c: "rgba(160,110,45,0.3)" },
  jade: { a: "rgba(40,105,95,0.44)", b: "rgba(160,120,50,0.36)", c: "rgba(45,50,125,0.36)" },
};

// ---------------------------------------------------------------- helpers (as in AE104)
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
/** A chip struck through at `strikeAt`: only for what is never found or does not hold. */
const SK: React.FC<{ c?: string; s?: number; strikeAt: number; children: React.ReactNode }> = ({ c = DIM, s = 30, strikeAt, children }) => (
  <div style={{ position: "relative", display: "inline-block" }}><Chip color={c} size={s}>{children}</Chip><Strike at={strikeAt} /></div>
);
const Box: React.FC<{ c: string; w?: number; title: string; sub?: string; dashed?: boolean; ts?: number }> =
  ({ c, w = 460, title, sub, dashed, ts = 36 }) => (
    <div style={{ width: w, padding: "20px 18px", borderRadius: 18, border: `3px ${dashed ? "dashed" : "solid"} ${c}`, background: "rgba(10,12,30,0.72)",
      boxShadow: `0 0 30px ${c}44`, textAlign: "center" }}>
      <Wd c={c} s={ts} serif>{title}</Wd>
      {sub ? <div style={{ marginTop: 10 }}><Wd c={CHALK} s={24}>{sub}</Wd></div> : null}
    </div>
  );
const Title: React.FC<{ n: string; text: string; at: number }> = ({ n, text, at }) => {
  const { t } = useT();
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ opacity: ramp(t, at, 0.5) }}><Wd c={GOLD} s={30}>{`CORE LOGIC ${n}`}</Wd></div>
      <div style={{ marginTop: 8 }}><Reveal text={text} at={at + 0.2} size={58} color={CHALK} speed={0.03} /></div>
    </div>
  );
};

// ---------------------------------------------------------------- drawings
const Match: React.FC<{ p: number; t: number }> = ({ p, t }) => {
  const f = 1 + 0.08 * Math.sin(t * 9);
  return (
    <svg width={240} height={320} viewBox="-120 -200 240 320" style={{ overflow: "visible" }}>
      <rect x={-8} y={-40} width={16} height={150} rx={4} fill="#C9A27A" />
      <circle cx={0} cy={-46} r={14} fill="#B5513C" />
      <g opacity={p} transform={`scale(${f})`}>
        <path d="M0 -150 C30 -110 30 -70 0 -52 C-30 -70 -30 -110 0 -150Z" fill={GOLD} style={{ filter: `drop-shadow(0 0 24px ${GOLD})` }} />
        <path d="M0 -115 C14 -95 14 -75 0 -62 C-14 -75 -14 -95 0 -115Z" fill="#FFF3D1" />
      </g>
    </svg>
  );
};
const Foot: React.FC<{ c?: string; flip?: boolean }> = ({ c = CHALK, flip }) => (
  <svg width={70} height={130} viewBox="0 0 70 130" style={{ transform: flip ? "scaleX(-1)" : undefined }}>
    <ellipse cx={35} cy={75} rx={24} ry={48} fill="none" stroke={c} strokeWidth={4} style={{ filter: `drop-shadow(0 0 8px ${c})` }} />
    {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={16 + i * 9} cy={18 - Math.abs(2 - i) * 3} r={5 - i * 0.5} fill={c} />)}
  </svg>
);
const Bell: React.FC<{ p: number; t: number; ring?: number }> = ({ p, t, ring = 1 }) => {
  const sway = ring * 6 * Math.sin(t * 3);
  return (
    <svg width={520} height={420} viewBox="-260 -210 520 420" style={{ overflow: "visible" }}>
      {[0, 1, 2].map((i) => {
        const r = 120 + ((t * 50 + i * 55) % 160);
        return <circle key={i} cx={0} cy={0} r={r} fill="none" stroke={TEAL} strokeWidth={3} opacity={p * ring * Math.max(0, 1 - (r - 120) / 160)} />;
      })}
      <g transform={`rotate(${sway})`} opacity={p}>
        <path d="M-90 70 C-90 -10 -60 -90 0 -95 C60 -90 90 -10 90 70 L110 90 L-110 90 Z" fill="rgba(201,179,126,0.18)" stroke={GOLD} strokeWidth={5}
          style={{ filter: `drop-shadow(0 0 14px ${GOLD})` }} />
        <circle cx={0} cy={104} r={14} fill={GOLD} />
        <path d="M0 -95 L0 -125" stroke={GOLD} strokeWidth={6} />
      </g>
    </svg>
  );
};
const Book: React.FC<{ p: number }> = ({ p }) => (
  <svg width={360} height={260} viewBox="0 0 360 260" style={{ overflow: "visible" }}>
    <DrawPath d="M180 40 C130 20 60 20 20 36 L20 230 C60 214 130 214 180 234 C230 214 300 214 340 230 L340 36 C300 20 230 20 180 40 Z" p={p} color={GOLD} width={5} len={1400} />
    <DrawPath d="M180 40 L180 234" p={p} color={GOLD} width={4} len={200} />
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i} opacity={p}>
        <path d={`M44 ${76 + i * 28} L156 ${76 + i * 28}`} stroke={DIM} strokeWidth={3} />
        <path d={`M204 ${76 + i * 28} L316 ${76 + i * 28}`} stroke={DIM} strokeWidth={3} />
      </g>
    ))}
  </svg>
);
const Flame: React.FC<{ p: number; t: number; s?: number; c?: string }> = ({ p, t, s = 1, c = GOLD }) => {
  const f = 1 + 0.07 * Math.sin(t * 8);
  return (
    <svg width={200 * s} height={240 * s} viewBox="-100 -200 200 240" style={{ overflow: "visible" }}>
      <g opacity={p} transform={`scale(${f})`}>
        <path d="M0 -190 C60 -120 70 -40 0 0 C-70 -40 -60 -120 0 -190Z" fill={c} style={{ filter: `drop-shadow(0 0 28px ${c})` }} />
        <path d="M0 -120 C28 -80 30 -40 0 -18 C-30 -40 -28 -80 0 -120Z" fill="#FFF3D1" />
      </g>
    </svg>
  );
};
const Logs: React.FC<{ p: number }> = ({ p }) => (
  <svg width={320} height={110} viewBox="0 0 320 110" style={{ overflow: "visible" }}>
    <g opacity={p}>
      <rect x={20} y={20} width={280} height={36} rx={18} fill="#6B4A33" stroke="#C9A27A" strokeWidth={4} transform="rotate(-8 160 38)" />
      <rect x={20} y={58} width={280} height={36} rx={18} fill="#5A3E2B" stroke="#C9A27A" strokeWidth={4} transform="rotate(8 160 76)" />
    </g>
  </svg>
);
const Lamp: React.FC<{ p: number; t: number; lit?: number }> = ({ p, t, lit = 1 }) => (
  <svg width={300} height={300} viewBox="-150 -170 300 300" style={{ overflow: "visible" }}>
    <g opacity={p}>
      <circle cx={0} cy={-80} r={110} fill={GOLD} opacity={0.12 * lit} />
      <path d="M-90 40 C-80 90 80 90 90 40 Z" fill="rgba(201,179,126,0.25)" stroke={GOLD} strokeWidth={5} />
      <path d="M90 40 C120 30 130 50 112 62" fill="none" stroke={GOLD} strokeWidth={5} />
      <g opacity={lit} transform={`scale(${1 + 0.06 * Math.sin(t * 8)}) translate(0 0)`}>
        <path d="M0 -60 C24 -30 26 0 0 30 C-26 0 -24 -30 0 -60Z" fill={GOLD} style={{ filter: `drop-shadow(0 0 22px ${GOLD})` }} />
      </g>
    </g>
  </svg>
);
const Eye: React.FC<{ p: number; c?: string }> = ({ p, c = ICE }) => (
  <svg width={260} height={140} viewBox="-130 -70 260 140" style={{ overflow: "visible" }}>
    <DrawPath d="M-120 0 C-60 -70 60 -70 120 0 C60 70 -60 70 -120 0 Z" p={p} color={c} width={5} len={600} />
    <circle cx={0} cy={0} r={30} fill="none" stroke={c} strokeWidth={5} opacity={p} />
    <circle cx={0} cy={0} r={12} fill={c} opacity={p} />
  </svg>
);
const Ruler: React.FC<{ t: number; split: number; zero: number }> = ({ t, split, zero }) => {
  // the floor: behind (dim, crossed) | between | ahead (ice, not yet)
  const w = 1400, mid = 700;
  const gap = 220 * (1 - split * 0.85) * (1 - zero);
  return (
    <svg width={w} height={220} viewBox={`0 0 ${w} 220`} style={{ overflow: "visible" }}>
      <rect x={0} y={150} width={mid - gap / 2} height={14} rx={7} fill={DIM} />
      <rect x={mid + gap / 2} y={150} width={w - mid - gap / 2} height={14} rx={7} fill={ICE} opacity={0.7} />
      {gap > 4 && <rect x={mid - gap / 2} y={146} width={gap} height={22} rx={6} fill="none" stroke={GOLD} strokeWidth={4} strokeDasharray="10 8" />}
      {split > 0.05 && zero < 0.5 && <>
        <rect x={mid - gap / 2} y={150} width={gap / 2 - 3} height={14} fill={DIM} opacity={split} />
        <rect x={mid + 3} y={150} width={gap / 2 - 3} height={14} fill={ICE} opacity={split * 0.7} />
      </>}
      {zero > 0.05 && <line x1={mid} y1={110} x2={mid} y2={200} stroke={GOLD} strokeWidth={3} opacity={zero} />}
    </svg>
  );
};

// ---------------------------------------------------------------- scenes
const OpenScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const hide = 1 - ramp(t, c("Yet one short book takes apart every piece of that scene"), 0.6);
  return (
    <AbsoluteFill>
      <At x={420} y={400} o={ramp(t, c("Strike a match"), 0.5) * (0.35 + 0.65 * hide)}><Match p={ramp(t, c("Strike a match", 0) + 0.5, 0.4)} t={t} /></At>
      <At x={960} y={430} o={ramp(t, c("Take one step across the room"), 0.5) * (0.35 + 0.65 * hide)}>
        <div style={{ display: "flex", gap: 60, alignItems: "flex-end" }}><Foot c={DIM} /><div style={{ marginBottom: 60 }}><Foot flip /></div></div>
      </At>
      <At x={1500} y={400} o={ramp(t, c("Listen to a bell fade out"), 0.5) * (0.35 + 0.65 * hide)} s={0.7}>
        <Bell p={1} t={t} ring={1 - ramp(t, c("Nothing seems simpler"), 3)} />
      </At>
      <Items items={[
        ["Nothing seems simpler", 960, 140, <Wd c={GOLD} s={44} serif>Nothing seems simpler.</Wd>, { until: "Yet one short book takes apart every piece of that scene" }],
        ["The lighting of the flame", 420, 690, <K c={WARM} s={26}>the lighting of the flame</K>, { pop: true }],
        ["The step on the floor", 960, 690, <K c={WARM} s={26}>the step on the floor</K>, { pop: true }],
        ["The arising and passing of the sound", 1500, 690, <K c={WARM} s={26}>the arising and passing of the sound</K>, { pop: true }],
      ]} />
      <At x={960} y={170} o={ramp(t, c("Yet one short book takes apart every piece of that scene"), 0.6)}>
        <Wd c={CHALK} s={34} serif>Nāgārjuna · Fundamental Verses on the Middle Way</Wd>
      </At>
      <At x={960} y={300} o={ramp(t, c("I will call it the MMK"), 0.5)} s={pop(t, 30, c("I will call it the MMK"))}>
        <K c={GOLD} s={44}>the MMK</K>
      </At>
    </AbsoluteFill>
  );
};

const WordsScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const words: [string, string, number][] = [
    ["Convention", "convention", 300], ["Conditions", "conditions", 640], ["Elaborations", "elaborations", 960],
    ["Dependent arising", "dependent arising", 1290], ["Emptiness", "emptiness", 1620],
  ];
  const settle = ramp(t, c("Each looked simple, and each took me years to sort out"), 1);
  return (
    <AbsoluteFill>
      <At x={960} y={130}><Reveal text="Words that troubled me" at={c("Most of what I have written began as words that troubled me")} size={60} color={GOLD} speed={0.03} /></At>
      {words.map(([cue, label, x], i) => (
        <At key={i} x={x} y={300 + (i % 2) * 40 - settle * (i % 2) * 40} o={ramp(t, c(cue), 0.4)} s={pop(t, 30, c(cue))}>
          <K c={i % 2 ? TEAL : GOLD} s={30}>{label}</K>
        </At>
      ))}
      <At x={960} y={560} o={ramp(t, c("But the hardest nut to crack was the MMK"), 0.6)}>
        <div style={{ display: "flex", alignItems: "center", gap: 50 }}>
          <Book p={ramp(t, c("But the hardest nut to crack was the MMK"), 1.2)} />
          <div style={{ textAlign: "left" }}>
            <Wd c={GOLD} s={44} serif>the hardest nut to crack</Wd>
            <div style={{ marginTop: 18, opacity: ramp(t, c("Almost every phrase in it troubled me, without fail"), 0.5) }}>
              <Wd c={CHALK} s={30}>almost every phrase troubled me, without fail</Wd>
            </div>
          </div>
        </div>
      </At>
    </AbsoluteFill>
  );
};

const SohScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const a = c("Soh has been asking me for an MMK book where he can start");
  return (
    <AbsoluteFill>
      <At x={960} y={150} o={ramp(t, a, 0.6)}><Wd c={CHALK} s={40} serif>Soh: an MMK book where he can start</Wd></At>
      <At x={960} y={330} o={ramp(t, a + 0.8, 0.6)}>
        <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
          <K c={GOLD} s={34}>the MMK</K>
          <svg width={160} height={40}><DrawPath d="M10 20 L150 20" p={ramp(t, a + 2, 1)} color={CHALK} width={4} len={150} /></svg>
          <K c={TEAL} s={34}>anatta</K>
          <svg width={160} height={40}><DrawPath d="M10 20 L150 20" p={ramp(t, c("and spontaneous perfection"), 1)} color={CHALK} width={4} len={150} /></svg>
          <div style={{ opacity: ramp(t, c("and spontaneous perfection"), 0.5) }}><K c={VIOLET} s={34}>spontaneous perfection</K></div>
        </div>
      </At>
      <Items items={[
        ["I have been thinking about it over the years", 960, 500, <Wd c={DIM} s={30}>thought over the years</Wd>],
        ["With a few months of research, refinement and the help of AI", 960, 570, <Wd c={CHALK} s={30}>a few months of research, refinement and the help of AI</Wd>],
        ["I think it is fairly complete", 960, 660, <Wd c={GOLD} s={40} serif>fairly complete</Wd>, { pop: true }],
        ["This video is the short way in", 960, 760, <K c={GOLD} s={28}>this video: the short way in</K>],
      ]} />
    </AbsoluteFill>
  );
};

const FormScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const places: [string, string, string][] = [
    ["Where it came from", "where it came from", GOLD], ["What it is", "what it is", WARM], ["Where it is now", "where it is now", ICE],
    ["What holds it up", "what holds it up", VIOLET], ["And what is left", "what is left", GREEN],
  ];
  const formOn = ramp(t, c("The form is simple"), 0.6);
  const top = 1 - formOn;
  return (
    <AbsoluteFill>
      <Items items={[
        ["Some four hundred and fifty verses", 960, 120, <Wd c={DIM} s={34}>27 chapters · some 450 verses</Wd>, { until: "Here is my answer" }],
        ["And the same few moves, again and again", 960, 190, <Wd c={CHALK} s={34}>the same few moves, again and again</Wd>, { until: "Here is my answer" }],
        ["his arguments fall into five core logics", 960, 120, <Wd c={GOLD} s={46} serif>five core logics</Wd>],
        ["They are one form", 960, 190, <Wd c={CHALK} s={34}>not five arguments: one form, searching five places</Wd>],
      ]} />
      {places.map(([cue, label, col], i) => (
        <At key={i} x={260 + i * 350} y={330 - formOn * 20} o={ramp(t, c(cue), 0.4)} s={pop(t, 30, c(cue))}>
          <div style={{ textAlign: "center" }}>
            <Wd c={col} s={26}>{`${i + 1}`}</Wd>
            <K c={col} s={28}>{label}</K>
          </div>
        </At>
      ))}
      <At x={960} y={560} o={formOn * (top + 1)}>
        <Box c={GOLD} w={1300} ts={34} title="If this thing has a nature of its own, it must be one of a few ways."
          sub="" />
      </At>
      <Items items={[
        ["Each way fails", 760, 690, <K c={WARM} s={30}>each way fails</K>, { pop: true }],
        ["So it has no nature of its own", 1180, 690, <K c={GOLD} s={30}>so: no nature of its own</K>, { pop: true }],
        ["The ways are complete", 960, 780, <Wd c={DIM} s={28}>the ways are complete: nowhere left for the "it" to escape</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const Logic1Scene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const rows: [string, string][] = [["Not from itself", "from itself"], ["Not from another", "from another"], ["Not from both", "from both"], ["And not without a cause", "without a cause"]];
  return (
    <AbsoluteFill>
      <At x={960} y={150}><Title n="1" text="Where it came from" at={c("The first logic asks where the")} /></At>
      {rows.map(([cue, label], i) => (
        <At key={i} x={330 + i * 420} y={420} o={ramp(t, c(cue), 0.4)}>
          <SK c={GOLD} s={32} strikeAt={c(cue) + 0.6}>{label}</SK>
        </At>
      ))}
      <At x={960} y={610} o={ramp(t, c("No thing anywhere is ever found to have arisen"), 0.6)}>
        <Wd c={CHALK} s={38} serif>No thing anywhere is ever found to have arisen.</Wd>
      </At>
    </AbsoluteFill>
  );
};

const ThoughtScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const src = ramp(t, c("I took presence as the Source"), 0.6);
  const four = ramp(t, c("There are only four places to look"), 0.5);
  const refuse = ramp(t, c("Notice what is refused"), 0.6);
  const rows: [string, string, string][] = [
    ["Then the thought was already there, hidden", "from itself", "already there: it never arose"],
    ["From something other", "from the Source, the brain, the past", "what joins them?"],
    ["Joining two broken answers only gives both faults", "from both", "both faults"],
    ["From no cause", "from nowhere", "but thoughts follow conditions"],
  ];
  return (
    <AbsoluteFill>
      {/* the thought bubble */}
      <At x={960} y={170} o={ramp(t, c("Take a thought"), 0.5)}>
        <div style={{ position: "relative" }}>
          <svg width={300} height={150} viewBox="0 0 300 150" style={{ overflow: "visible" }}>
            <ellipse cx={150} cy={70} rx={140} ry={62} fill="rgba(169,221,242,0.12)" stroke={ICE} strokeWidth={4} style={{ filter: `drop-shadow(0 0 12px ${ICE})` }} />
            <circle cx={70} cy={140} r={10} fill="none" stroke={ICE} strokeWidth={3} />
          </svg>
          <div style={{ position: "absolute", left: 0, right: 0, top: 46 }}><Wd c={CHALK} s={34}>a thought</Wd></div>
        </div>
      </At>
      {/* the Source, drawn only to be struck */}
      <At x={960} y={420} o={src * (1 - four)}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <svg width={20} height={120} viewBox="0 0 20 120" style={{ display: "block" }}><path d="M10 0 L10 110" stroke={GOLD} strokeWidth={4} strokeDasharray="10 8" /></svg>
          <SK c={GOLD} s={36} strikeAt={c("So test it") + 0.3}>presence as the Source</SK>
        </div>
      </At>
      {rows.map(([cue, label, note], i) => (
        <At key={i} x={960} y={330 + i * 92} o={four * (1 - refuse)}>
          <div style={{ display: "flex", alignItems: "center", gap: 30, width: 1300, justifyContent: "center" }}>
            <div style={{ opacity: ramp(t, c(cue) - 1.2, 0.4) }}><SK c={GOLD} s={28} strikeAt={c(cue) + 1.2}>{label}</SK></div>
            <div style={{ opacity: ramp(t, c(cue) + 0.4, 0.4) }}><Wd c={DIM} s={26}>{note}</Wd></div>
          </div>
        </At>
      ))}
      <Items items={[
        ["Not thoughts", 960, 340, <Wd c={GREEN} s={34}>not thoughts, not seeds and sprouts, not the order of the world</Wd>],
        ["What is refused is a", 960, 430, <SK c={WARM} s={30} strikeAt={c("What is refused is a") + 1.6}>a self-standing thing pushing another into being</SK>],
        ["And nothing is put behind the four", 960, 520, <Wd c={DIM} s={28}>nothing is put behind the four</Wd>],
        ["The thought appears, vivid, on its conditions", 960, 620, <K c={ICE} s={30}>the thought appears, vivid, on its conditions</K>, { pop: true }],
        ["Drop that, and nothing needs a place of origin", 960, 720, <Wd c={GOLD} s={34} serif>nothing needs a place of origin</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const FireScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const one = ramp(t, c("If the fire were the fuel, the burner and the burned would be one"), 0.6);
  const other = ramp(t, c("If the fire were other than the fuel, it could burn with nothing to feed it"), 0.6);
  return (
    <AbsoluteFill>
      <At x={960} y={150}><Title n="2" text="What it is" at={c("The second logic asks what the")} /></At>
      <At x={960} y={470} o={ramp(t, c("Fire and fuel"), 0.6) * (1 - other)}>
        <div style={{ position: "relative", width: 340, height: 320 }}>
          <At x={170} y={110}><Flame p={1} t={t} s={0.8} /></At>
          <At x={170} y={250}><Logs p={1} /></At>
        </div>
      </At>
      <At x={960} y={720} o={one * (1 - other)}><SK c={GOLD} s={28} strikeAt={c("If the fire were the fuel, the burner and the burned would be one") + 2.4}>the same: burner and burned are one</SK></At>
      <At x={960} y={470} o={other}>
        <div style={{ display: "flex", gap: 200, alignItems: "flex-end" }}>
          <Flame p={1} t={t} s={0.8} />
          <Logs p={1} />
        </div>
      </At>
      <At x={960} y={720} o={other}><SK c={GOLD} s={28} strikeAt={c("If the fire were other than the fuel, it could burn with nothing to feed it") + 2.6}>other: fire burning with nothing to feed it</SK></At>
    </AbsoluteFill>
  );
};

const IScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const q = ramp(t, c("Is that I fixed, or does it change"), 0.5);
  const fixed = c("If it is fixed"), chg = c("If it changes");
  const stand = ramp(t, c("What stays standing"), 0.6);
  return (
    <AbsoluteFill>
      <At x={960} y={130} o={ramp(t, c("Now put the same fork to the I"), 0.5) * (1 - stand)}>
        <Wd c={CHALK} s={40} serif>I see · I hear · I think</Wd>
      </At>
      <At x={960} y={220} o={ramp(t, c("Grammar gives each sentence a doer"), 0.5) * (1 - stand)}>
        <Wd c={DIM} s={30}>grammar gives each sentence a doer: an I there first, starting the seeing</Wd>
      </At>
      <At x={960} y={320} o={q * (1 - stand)}><Wd c={GOLD} s={38} serif>fixed, or changing?</Wd></At>
      <At x={520} y={530} o={ramp(t, fixed, 0.5) * (1 - stand)}>
        <Box c={WARM} w={640} ts={34} title="a fixed I" sub="cannot pass from not seeing to seeing" />
        <div style={{ marginTop: 20, opacity: ramp(t, c("It is a fire with nothing to do"), 0.4) }}><SK c={WARM} s={26} strikeAt={c("It is a fire with nothing to do") + 1}>a fire with nothing to do</SK></div>
      </At>
      <At x={1400} y={530} o={ramp(t, chg, 0.5) * (1 - stand)}>
        <Box c={ICE} w={640} ts={34} title="a changing I" sub="passes when the seeing passes" />
        <div style={{ marginTop: 20, opacity: ramp(t, c("The one who saw is not the one who now hears"), 0.4) }}><SK c={ICE} s={26} strikeAt={c("The one who saw is not the one who now hears") + 2}>the one who saw is the one who hears</SK></div>
      </At>
      <At x={960} y={790} o={ramp(t, c("Nothing can be both"), 0.5) * (1 - stand)}><Wd c={GOLD} s={36} serif>Nothing can be both.</Wd></At>
      <Items items={[
        ["Seeing goes on", 960, 220, <Wd c={GREEN} s={38} serif>seeing goes on · hearing goes on</Wd>],
        ["I still answer to my name", 960, 320, <Wd c={CHALK} s={32}>I still answer to my name</Wd>],
        ["The doer is named together with its acts, as fire is with fuel", 960, 470,
          <div style={{ display: "flex", alignItems: "center", gap: 30 }}><K c={GOLD} s={30}>doer</K><Wd c={CHALK} s={30}>named together with</Wd><K c={TEAL} s={30}>its acts</K></div>],
        ["There is no", 960, 640, <Wd c={DIM} s={32}>"it is raining": no "it" that rains</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const StepScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const split = ramp(t, c("Give it any width, and it splits again into behind and ahead"), 1.2);
  const zero = ramp(t, c("Give it no width, and there is no room for a step"), 1);
  return (
    <AbsoluteFill>
      <At x={960} y={150}><Title n="3" text="Where it is now" at={c("The third logic asks where the")} /></At>
      <At x={960} y={470} o={ramp(t, c("Take one step across the floor"), 0.6)}><Ruler t={t} split={split} zero={zero} /></At>
      <At x={960} y={420} o={ramp(t, c("Take one step across the floor"), 0.6)}><Foot /></At>
      <Items items={[
        ["What lies behind your foot is already crossed", 560, 600, <K c={DIM} s={28}>already crossed</K>],
        ["What lies ahead is not yet crossed", 1360, 600, <K c={ICE} s={28}>not yet crossed</K>],
        ["Look between them for the stretch that is being crossed now", 960, 680, <K c={GOLD} s={28}>being crossed now?</K>],
        ["Give it any width, and it splits again into behind and ahead", 600, 770, <Wd c={WARM} s={28}>any width: it splits again</Wd>],
        ["Give it no width, and there is no room for a step", 1320, 770, <Wd c={WARM} s={28}>no width: no room for a step</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const NowScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const box = ramp(t, c("For years I kept the eternal Now as a container"), 0.6);
  const gone = ramp(t, c("The sound is heard, fully"), 0.8);
  return (
    <AbsoluteFill>
      <At x={960} y={420} o={box * (1 - gone)}>
        <div style={{ position: "relative" }}>
          <div style={{ width: 520, height: 300, border: `4px dashed ${GOLD}`, borderRadius: 20, boxShadow: `0 0 30px ${GOLD}55` }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: -54 }}><Wd c={GOLD} s={34} serif>the eternal Now</Wd></div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 120, opacity: ramp(t, c("The sound happens now"), 0.5) }}><K c={TEAL} s={30}>the sound</K></div>
        </div>
      </At>
      <Items items={[
        ["Does the now have length", 330, 250, <SK c={DIM} s={26} strikeAt={c("Is it before the sound") - 0.2}>a now with length</SK>, { until: "The sound is heard, fully" }],
        ["Is it before the sound", 330, 420, <SK c={DIM} s={26} strikeAt={c("After the sound") - 0.2}>before the sound</SK>, { until: "The sound is heard, fully" }],
        ["After the sound", 1590, 250, <SK c={DIM} s={26} strikeAt={c("After the sound") + 1.4}>after the sound</SK>, { until: "The sound is heard, fully" }],
        ["And does it stay while the sounds pass", 1590, 420, <SK c={DIM} s={26} strikeAt={c("And does it stay while the sounds pass") + 3}>staying while sounds pass</SK>, { until: "The sound is heard, fully" }],
      ]} />
      <At x={960} y={360} o={gone}><Bell p={1} t={t} ring={1} /></At>
      <Items items={[
        ["The sound is heard, fully", 960, 120, <Wd c={GOLD} s={42} serif>The sound is heard, fully.</Wd>],
        ["We still say now, and meet at three", 960, 640, <Wd c={CHALK} s={30}>we still say "now", and meet at three</Wd>],
        ["Past, present and future are named together on changing", 960, 710, <Wd c={CHALK} s={30}>past, present and future: named together on changing</Wd>],
        ["None of them is a box the sound sits in", 960, 790, <SK c={WARM} s={26} strikeAt={c("None of them is a box the sound sits in") + 1.5}>a box the sound sits in</SK>],
      ]} />
    </AbsoluteFill>
  );
};

const MarksScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const reg = ramp(t, c("Then it needs its own arising, and that one needs another, without end"), 0.4);
  return (
    <AbsoluteFill>
      <At x={960} y={150}><Title n="4" text="What holds it up" at={c("The fourth logic asks what holds the")} /></At>
      <At x={960} y={260} o={ramp(t, c("The old schools taught that every conditioned thing has three marks"), 0.5)}><Wd c={DIM} s={28}>the old schools: every conditioned thing has three marks</Wd></At>
      <At x={960} y={330} o={ramp(t, c("Arising, abiding and ceasing"), 0.5)}>
        <div style={{ display: "flex", gap: 30 }}><K c={GOLD} s={30}>arising</K><K c={GOLD} s={30}>abiding</K><K c={GOLD} s={30}>ceasing</K></div>
      </At>
      <At x={960} y={420} o={ramp(t, c("Is arising itself conditioned"), 0.5)}><Wd c={CHALK} s={32}>is arising itself conditioned?</Wd></At>
      {[0, 1, 2, 3, 4].map((i) => (
        <At key={i} x={560 + i * 200} y={510 + i * 30} o={ramp(t, c("Then it needs its own arising, and that one needs another, without end") + i * 0.7, 0.4) * (1 - i * 0.15)}>
          <K c={i ? DIM : GOLD} s={26 - i * 2}>{i < 4 ? `arising of arising${" …".repeat(i ? 1 : 0)}` : "…"}</K>
        </At>
      ))}
      <At x={960} y={700} o={reg * ramp(t, c("Is it unconditioned"), 0.5)}><Wd c={WARM} s={30}>unconditioned? then it cannot mark the conditioned</Wd></At>
    </AbsoluteFill>
  );
};

const LampScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const lamp = ramp(t, c("A lamp lights the room, and lights itself"), 0.6);
  const mine = ramp(t, c("I held that lamp for years"), 0.6);
  const stand = ramp(t, c("Red is seen, clear and bright, on its own conditions"), 0.6);
  return (
    <AbsoluteFill>
      <At x={960} y={140} o={ramp(t, c("The opponent answers with an image"), 0.5) * (1 - mine)}>
        <Wd c={CHALK} s={36} serif>A lamp lights the room, and lights itself?</Wd>
      </At>
      <At x={960} y={430} o={lamp * (1 - mine)}><Lamp p={1} t={t} /></At>
      <At x={960} y={680} o={ramp(t, c("there is no darkness in the lamp"), 0.5) * (1 - mine)}><Wd c={GOLD} s={32}>no darkness in the lamp: what does it light?</Wd></At>
      {/* my lamp: a self-knowing awareness behind seeing, drawn only to be struck */}
      <At x={560} y={420} o={mine * (1 - stand)}>
        <div style={{ textAlign: "center" }}>
          <div style={{ width: 280, height: 160, borderRadius: 20, background: "rgba(220,40,40,0.65)", boxShadow: "0 0 40px rgba(220,60,60,0.6)" }} />
          <div style={{ marginTop: 16, opacity: ramp(t, c("I see red, and I also know that I am seeing"), 0.4) }}><Wd c={CHALK} s={28}>seeing red</Wd></div>
        </div>
      </At>
      <At x={1300} y={400} o={ramp(t, c("I took it as a"), 0.5) * (1 - stand)}>
        <div style={{ textAlign: "center" }}>
          <Lamp p={1} t={t} lit={1 - ramp(t, c("But an eye does not see itself, and a knife does not cut itself") + 2, 1)} />
          <SK c={GOLD} s={26} strikeAt={c("But an eye does not see itself, and a knife does not cut itself") + 2.2}>self-knowing awareness behind the senses</SK>
        </div>
      </At>
      <Items items={[
        ["If another knowing knows it, what knows that one", 560, 680, <Wd c={DIM} s={26}>another knowing? then a third, a fourth…</Wd>, { until: "Red is seen, clear and bright, on its own conditions" }],
        ["If it knows itself", 1300, 720, <Wd c={DIM} s={26}>itself? an eye does not see itself</Wd>, { until: "Red is seen, clear and bright, on its own conditions" }],
      ]} />
      <At x={960} y={360} o={stand}>
        <div style={{ display: "flex", alignItems: "center", gap: 50 }}>
          <Eye p={ramp(t, c("The eye, the light and the colour are enough"), 1)} />
          <div style={{ width: 280, height: 160, borderRadius: 20, background: "rgba(225,45,45,0.85)", boxShadow: "0 0 60px rgba(230,70,70,0.8)" }} />
        </div>
      </At>
      <Items items={[
        ["Red is seen, clear and bright, on its own conditions", 960, 130, <Wd c={GOLD} s={40} serif>Red is seen, clear and bright.</Wd>],
        ["The eye, the light and the colour are enough", 960, 560, <Wd c={CHALK} s={30}>eye, light and colour are enough</Wd>],
        ["is a later naming of that seeing", 960, 630, <Wd c={DIM} s={28}>"I am aware": a later naming, not a second lamp</Wd>],
        ["Seeing is vivid", 700, 730, <K c={GREEN} s={28}>clarity: not denied</K>, { pop: true }],
        ["What falls is a knower standing behind the seeing", 1250, 730, <SK c={WARM} s={28} strikeAt={c("What falls is a knower standing behind the seeing") + 1.6}>a knower behind the seeing</SK>],
      ]} />
    </AbsoluteFill>
  );
};

const Camera: React.FC<{ p: number }> = ({ p }) => (
  <svg width={260} height={180} viewBox="0 0 260 180" style={{ overflow: "visible" }}>
    <g opacity={p}>
      <rect x={20} y={40} width={220} height={130} rx={18} fill="rgba(10,12,30,0.8)" stroke={DIM} strokeWidth={5} />
      <rect x={70} y={18} width={70} height={30} rx={8} fill="none" stroke={DIM} strokeWidth={5} />
      <circle cx={130} cy={105} r={44} fill="none" stroke={DIM} strokeWidth={5} />
      <circle cx={130} cy={105} r={22} fill="rgba(225,45,45,0.7)" />
    </g>
  </svg>
);
const MemoryScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const cam = ramp(t, c("And how is seeing different from a camera"), 0.6);
  return (
    <AbsoluteFill>
      <At x={960} y={130} o={ramp(t, c("Then how do I remember that I saw red, and not just red"), 0.5) * (1 - cam)}>
        <Wd c={GOLD} s={40} serif>How do I remember that I saw red?</Wd>
      </At>
      <At x={960} y={380} o={ramp(t, c("The memory of red arises from the seeing of red"), 0.5) * (1 - cam)}>
        <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ width: 240, height: 140, borderRadius: 20, background: "rgba(225,45,45,0.85)", boxShadow: "0 0 50px rgba(230,70,70,0.7)" }} />
            <div style={{ marginTop: 14 }}><Wd c={CHALK} s={26}>seeing red</Wd></div>
          </div>
          <svg width={140} height={40}><DrawPath d="M10 20 L130 20 M112 8 L130 20 L112 32" p={ramp(t, c("The memory of red arises from the seeing of red") + 0.6, 0.8)} color={CHALK} width={4} len={180} /></svg>
          <div style={{ opacity: ramp(t, c("So it comes as red that was seen"), 0.5), textAlign: "center" }}>
            <div style={{ width: 240, height: 140, borderRadius: 20, background: "rgba(225,45,45,0.4)", border: `3px dashed ${CHALK}` }} />
            <div style={{ marginTop: 14 }}><Wd c={CHALK} s={26}>memory: red that was seen</Wd></div>
          </div>
        </div>
      </At>
      <Items items={[
        ["I saw is named on that memory, as the doer is named with the deed", 960, 600, <K c={TEAL} s={28}>"I saw": named on the memory, as the doer with the deed</K>, { until: "And how is seeing different from a camera" }],
        ["Nothing had to watch the seeing while it happened", 960, 710, <SK c={WARM} s={28} strikeAt={c("Nothing had to watch the seeing while it happened") + 1.4}>a watcher of the seeing</SK>, { until: "And how is seeing different from a camera" }],
      ]} />
      <At x={960} y={130} o={cam}><Wd c={GOLD} s={40} serif>And a camera?</Wd></At>
      <Items items={[
        ["A camera records red, and nothing there sees", 560, 400, <div style={{ textAlign: "center" }}><Camera p={1} /><div style={{ marginTop: 14 }}><Wd c={DIM} s={26}>records red; nothing sees</Wd></div></div>],
        ["Where red is seen, the seeing is already clear", 1360, 400, <div style={{ textAlign: "center" }}><div style={{ width: 260, height: 150, borderRadius: 20, background: "rgba(225,45,45,0.9)", boxShadow: "0 0 70px rgba(235,80,80,0.9)" }} /><div style={{ marginTop: 14 }}><Wd c={CHALK} s={26}>red seen: already clear</Wd></div></div>],
        ["That clarity is what seeing is", 960, 640, <Wd c={GOLD} s={36} serif>That clarity is what seeing is.</Wd>],
        ["It is not something it gets from a lamp", 960, 740, <SK c={DIM} s={26} strikeAt={c("It is not something it gets from a lamp") + 1.2}>clarity lent by a lamp</SK>],
      ]} />
    </AbsoluteFill>
  );
};

const Frames: React.FC<{ t: number; speed: number }> = ({ t, speed }) => {
  const x = (t * 90 * speed) % 200;
  return (
    <svg width={1000} height={150} viewBox="0 0 1000 150" style={{ overflow: "hidden" }}>
      {Array.from({ length: 7 }).map((_, i) => (
        <rect key={i} x={i * 200 - x - 100} y={20} width={170} height={110} rx={10} fill="rgba(140,180,220,0.12)" stroke={ICE} strokeWidth={4} />
      ))}
    </svg>
  );
};
const WitnessScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const ask = ramp(t, c("Does its knowing change as the frames change"), 0.6);
  const slow = 1 - 0.8 * ramp(t, c("Near the speed of light, time slows"), 2);
  return (
    <AbsoluteFill>
      <At x={960} y={120} o={ramp(t, c("Physics shows the same from another side"), 0.5) * (1 - ask)}><Wd c={GOLD} s={40} serif>Near the speed of light, time slows</Wd></At>
      <At x={960} y={300} o={ramp(t, c("Near the speed of light, time slows"), 0.5) * (1 - ask)}><Frames t={t} speed={slow} /></At>
      <Items items={[
        ["Clocks slow", 640, 460, <K c={ICE} s={28}>clocks slow</K>, { until: "Does its knowing change as the frames change" }],
        ["And thoughts slow with them, and no one inside notices any drag", 1280, 460, <K c={ICE} s={28}>thoughts slow too: no drag is noticed</K>, { until: "Does its knowing change as the frames change" }],
        ["One could say a timeless Witness simply watches the slowed frames", 960, 620, <Wd c={WARM} s={30}>"a timeless Witness simply watches the slowed frames"</Wd>, { until: "Does its knowing change as the frames change" }],
      ]} />
      <At x={960} y={130} o={ask}><Wd c={GOLD} s={40} serif>Does its knowing change as the frames change?</Wd></At>
      <Items items={[
        ["If not, it cannot know this frame rather than the last", 560, 360, <Box c={DIM} w={640} ts={30} title="No" sub="it cannot know this frame rather than the last" />],
        ["It knows nothing in particular", 560, 520, <Wd c={DIM} s={26}>it knows nothing in particular</Wd>],
        ["If it does change, it moves in time with the frames, and slows when they slow", 1360, 360, <Box c={ICE} w={640} ts={30} title="Yes" sub="it moves in time with the frames, and slows with them" />],
        ["That is not a timeless Witness", 960, 650, <SK c={WARM} s={30} strikeAt={c("That is not a timeless Witness") + 0.8}>a timeless Witness</SK>],
        ["It is knowing that runs with its conditions, like everything else", 960, 760, <Wd c={GREEN} s={32} serif>knowing that runs with its conditions, like everything else</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const RespectsScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const two = ramp(t, c("answers with a missing qualifier"), 0.6);
  return (
    <AbsoluteFill>
      <At x={960} y={130} o={ramp(t, c("Some modern readers say the MMK does break logic, at its limit"), 0.5)}><Wd c={GOLD} s={40} serif>Does it break logic at its limit?</Wd></At>
      <Items items={[
        ["The ultimate cannot be expressed, they say, yet in saying so we have expressed it", 960, 300, <Wd c={CHALK} s={32}>"The ultimate cannot be expressed" — and we just expressed it</Wd>, { until: "answers with a missing qualifier" }],
        ["A true contradiction", 960, 440, <SK c={WARM} s={32} strikeAt={c("Two respects") + 0.4}>a true contradiction</SK>],
      ]} />
      <Items items={[
        ["The ultimate cannot be found as a thing standing on its own", 560, 610, <Box c={ICE} w={660} ts={28} title="cannot be found" sub="as a thing standing on its own, by words or anything else" />],
        ["That does not mean nothing true can be said of it", 1360, 610, <Box c={GOLD} w={660} ts={28} title="can still be said" sub="no nature of their own: that absence is named emptiness" />],
        ["and emptiness too is only named, in dependence on what is empty", 1360, 770, <Wd c={DIM} s={24}>emptiness too, named in dependence on what is empty</Wd>],
      ]} />
      <At x={960} y={250} o={two * ramp(t, c("Two respects"), 0.5)}><Wd c={GOLD} s={44} serif>Two respects. Not one contradiction.</Wd></At>
    </AbsoluteFill>
  );
};

const FifthScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const turn = ramp(t, c("This is the fifth logic"), 0.6);
  return (
    <AbsoluteFill>
      <At x={960} y={250} o={ramp(t, c("Then the opponent loses patience"), 0.5) * (1 - turn)}>
        <Wd c={WARM} s={38} serif>"If everything is empty…"</Wd>
      </At>
      <At x={960} y={380} o={ramp(t, c("There is no path, no practice, no Buddha"), 0.5) * (1 - turn)}>
        <div style={{ display: "flex", gap: 30 }}><K c={DIM} s={28}>no arising</K><K c={DIM} s={28}>no path</K><K c={DIM} s={28}>no practice</K><K c={DIM} s={28}>no Buddha</K></div>
      </At>
      <At x={960} y={150} o={turn}><Title n="5" text="What is left" at={c("This is the fifth logic")} /></At>
      <At x={960} y={320} o={ramp(t, c("It is what the first four leave standing"), 0.5)}><Wd c={DIM} s={30}>not one more refutation: what the first four leave standing</Wd></At>
      <At x={960} y={460} o={ramp(t, c("For whom emptiness is possible, everything is possible"), 0.5)}>
        <Reveal text="For whom emptiness is possible, everything is possible." at={c("For whom emptiness is possible, everything is possible")} size={48} color={GOLD} speed={0.03} />
      </At>
      <At x={960} y={600} o={ramp(t, c("Dependent arising is what we call emptiness"), 0.5)}>
        <div style={{ display: "flex", alignItems: "center", gap: 30 }}><K c={TEAL} s={32}>dependent arising</K><Wd c={CHALK} s={36}>=</Wd><K c={GOLD} s={32}>emptiness</K></div>
      </At>
      <At x={960} y={710} o={ramp(t, c("That itself is the middle way"), 0.5)}><Wd c={CHALK} s={36} serif>That itself is the middle way.</Wd></At>
    </AbsoluteFill>
  );
};

const PracticeScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const happens = ramp(t, c("Look at what does happen"), 0.6);
  const guards = ramp(t, c("Two guards keep this clean"), 0.6);
  return (
    <AbsoluteFill>
      <At x={960} y={130} o={ramp(t, c("If there is no I, who practises"), 0.5) * (1 - guards)}>
        <Wd c={GOLD} s={46} serif>If there is no I, who practises?</Wd>
      </At>
      <Items items={[
        ["Suppose a confused self had a nature of its own", 560, 330, <Box c={WARM} w={620} ts={30} title="a confused self, fixed" sub="could never become clear" />, { until: "Look at what does happen" }],
        ["Suppose the path had a nature of its own", 1360, 330, <Box c={WARM} w={620} ts={30} title="a path, fixed" sub="could not be walked" />, { until: "Look at what does happen" }],
        ["It makes practice pointless", 960, 560, <Wd c={WARM} s={34}>a fixed self makes practice pointless</Wd>, { until: "Look at what does happen" }],
      ]} />
      <Items items={[
        ["Confusion arises when its conditions come together", 960, 290, <K c={ICE} s={30}>confusion arises on conditions, and eases when they change</K>, { until: "Two guards keep this clean" }],
        ["A habit loosens with training", 960, 390, <K c={ICE} s={30}>a habit loosens with training</K>, { until: "Two guards keep this clean" }],
        ["A view, seen through, stops gripping", 960, 490, <K c={ICE} s={30}>a view, seen through, stops gripping</K>, { until: "Two guards keep this clean" }],
        ["I still sit, and still practise", 960, 620, <Wd c={GREEN} s={36} serif>I still sit, and the practice still changes things</Wd>, { until: "Two guards keep this clean" }],
      ]} />
      <At x={960} y={150} o={guards}><Wd c={GOLD} s={40} serif>Two guards</Wd></At>
      <Items items={[
        ["Emptiness is not a hidden engine that makes things work", 560, 360, <SK c={WARM} s={28} strikeAt={c("Emptiness is not a hidden engine that makes things work") + 1.8}>emptiness as a hidden engine</SK>],
        ["Things work, and what works is found empty", 560, 470, <Wd c={CHALK} s={28}>things work, and what works is found empty</Wd>],
        ["And do not replace things with a web of relations", 1360, 360, <SK c={WARM} s={28} strikeAt={c("The line is as unfindable as the dot") - 0.2}>a self-standing web of relations</SK>],
        ["The line is as unfindable as the dot", 1360, 470, <Wd c={CHALK} s={28}>the line is as unfindable as the dot</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const WhyScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const ours = ramp(t, c("And that premise is ours"), 0.6);
  const neg = ramp(t, c("And its negation puts nothing in place of what it removes"), 0.6);
  return (
    <AbsoluteFill>
      <At x={960} y={130} o={1 - neg}><Reveal text="Why is it a logic?" at={c("So why is it a logic")} size={60} color={GOLD} speed={0.03} /></At>
      <Items items={[
        ["Not a poem, not a mystical paradox, not a denial of the world", 960, 230, <Wd c={DIM} s={28}>not a poem · not a mystical paradox · not a denial of the world</Wd>, { until: "And that premise is ours" }],
        ["It keeps the ordinary ones", 960, 330, <div style={{ display: "flex", gap: 24 }}><K c={TEAL} s={26}>non-contradiction</K><K c={TEAL} s={26}>exhausting the cases</K><K c={TEAL} s={26}>if this, then that</K></div>, { until: "And that premise is ours" }],
        ["If your premise is true, this follows", 960, 450, <Wd c={CHALK} s={32}>premise → this follows → this cannot be</Wd>, { until: "And that premise is ours" }],
        ["So the premise fails", 960, 540, <SK c={GOLD} s={30} strikeAt={c("So the premise fails") + 0.6}>the premise</SK>, { until: "And that premise is ours" }],
        ["What gives way is not logic", 960, 650, <Wd c={GOLD} s={32} serif>what gives way is not logic, but a premise we did not know we held</Wd>, { until: "And that premise is ours" }],
      ]} />
      <At x={960} y={380} o={ours * (1 - neg)}><Wd c={GOLD} s={44} serif>The opponent is us.</Wd></At>
      <Items items={[
        ["It is the reader's own default", 960, 480, <Wd c={CHALK} s={30}>the reader's own default</Wd>, { until: "And its negation puts nothing in place of what it removes" }],
        ["is the shape a thought takes before it is a thought", 960, 570, <Wd c={DIM} s={28}>the shape a thought takes before it is a thought</Wd>, { until: "And its negation puts nothing in place of what it removes" }],
      ]} />
      <At x={960} y={150} o={neg}><Wd c={GOLD} s={40} serif>A negation that installs nothing</Wd></At>
      <Items items={[
        ["Not this, not that", 960, 300, <div style={{ display: "flex", gap: 20 }}>{["thoughts", "the body", "the world"].map((w, i) => <SK key={i} c={DIM} s={26} strikeAt={c("Not this, not that") + i * 0.3}>{w}</SK>)}</div>],
        ["What was left seemed beyond every question", 960, 420, <SK c={GOLD} s={32} strikeAt={c("It was in fact the one thing I had never looked for") + 1.6}>what was left, beyond every question</SK>],
        ["It was in fact the one thing I had never looked for", 960, 520, <Wd c={DIM} s={28}>the one thing I had never looked for</Wd>],
        ["Beyond words means there is nothing further to grasp", 960, 650, <Wd c={CHALK} s={34} serif>Beyond words: nothing further to grasp.</Wd>],
        ["Not something words fail to reach", 960, 730, <Wd c={DIM} s={28}>not something words fail to reach</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const DismissScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const story = ramp(t, c("My first taste of luminous clarity came when I was fifteen"), 0.6);
  const gave = ramp(t, c("The MMK did not give me the taste"), 0.6);
  const reasons: [string, string][] = [
    ["It is only analysis, and experience is what counts", "only analysis"], ["It is illogical", "illogical"],
    ["It is kindergarten logic", "kindergarten logic"], ["It is too hard", "too hard"],
  ];
  return (
    <AbsoluteFill>
      <At x={960} y={130} o={ramp(t, c("People put the MMK aside for many reasons"), 0.5) * (1 - story)}><Wd c={CHALK} s={40} serif>Why people put it aside</Wd></At>
      {reasons.map(([cue, label], i) => (
        <At key={i} x={330 + i * 420} y={320} o={ramp(t, c(cue), 0.4) * (1 - story)}>
          <SK c={DIM} s={28} strikeAt={c("I also think each is a serious mistake") + i * 0.25}>{label}</SK>
        </At>
      ))}
      <At x={960} y={490} o={ramp(t, c("I also think each is a serious mistake"), 0.5) * (1 - story)}><Wd c={GOLD} s={36} serif>each is a serious mistake</Wd></At>
      <At x={960} y={580} o={ramp(t, c("above all for those with a first taste of the"), 0.5) * (1 - story)}><Wd c={CHALK} s={30}>above all for those with a first taste of the non-dual</Wd></At>
      {/* the story: a line of years */}
      <At x={960} y={330} o={story * (1 - gave)}>
        <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
          <div style={{ opacity: ramp(t, c("I took it as the I AM, the Witness"), 0.4) }}><Box c={GOLD} w={420} ts={32} title="I AM, the Witness" sub="age fifteen" /></div>
          <svg width={120} height={40}><DrawPath d="M10 20 L110 20" p={ramp(t, c("Later the experience became"), 0.8)} color={CHALK} width={4} len={110} /></svg>
          <div style={{ opacity: ramp(t, c("Later the experience became"), 0.4) }}><Box c={TEAL} w={420} ts={32} title="non-dual" sub="the experience deepened" /></div>
        </div>
      </At>
      <Items items={[
        ["Yet the view behind it stayed the same", 960, 540, <SK c={WARM} s={30} strikeAt={c("Experience can go deep, while the view that reads it stays inherent") + 2}>the view: presence on its own side, a ground</SK>, { until: "The MMK did not give me the taste" }],
        ["Experience can go deep, while the view that reads it stays inherent", 960, 650, <Wd c={CHALK} s={30}>experience can go deep while the view stays inherent</Wd>, { until: "The MMK did not give me the taste" }],
      ]} />
      <Items items={[
        ["The MMK did not give me the taste", 960, 250, <Wd c={DIM} s={34}>The MMK did not give me the taste.</Wd>],
        ["It gave me a way to trust what I tasted", 960, 350, <Wd c={GOLD} s={40} serif>It gave me a way to trust what I tasted</Wd>],
        ["and to stop rebuilding a ground under it each time the experience faded", 960, 450, <Wd c={CHALK} s={30}>and to stop rebuilding a ground under it</Wd>],
        ["that is the difference between a peak visited once and a place to live", 960, 600,
          <div style={{ display: "flex", gap: 40 }}><K c={DIM} s={30}>a peak visited once</K><K c={GOLD} s={30}>a place to live</K></div>],
      ]} />
    </AbsoluteFill>
  );
};

const CautionScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const second = ramp(t, c("And if the logics leave life feeling thin or ghostly"), 0.6);
  return (
    <AbsoluteFill>
      <At x={960} y={130}><Wd c={GOLD} s={44} serif>One caution</Wd></At>
      <Items items={[
        ["Do not turn the five logics into a debate club", 960, 280, <SK c={WARM} s={32} strikeAt={c("Do not turn the five logics into a debate club") + 1.8}>a debate club</SK>, { until: "And if the logics leave life feeling thin or ghostly" }],
        ["You can knock down every position and feel very sharp", 960, 390, <Wd c={DIM} s={28}>every position knocked down, while "I" and "mine" sit untouched underneath</Wd>, { until: "And if the logics leave life feeling thin or ghostly" }],
        ["Reasoning clears the ground", 700, 520, <K c={TEAL} s={28}>reasoning clears the ground</K>, { until: "And if the logics leave life feeling thin or ghostly" }],
        ["Only direct seeing wears the habit out", 1260, 520, <K c={GOLD} s={28}>direct seeing wears the habit out</K>, { until: "And if the logics leave life feeling thin or ghostly" }],
      ]} />
      <Items items={[
        ["And if the logics leave life feeling thin or ghostly", 960, 270, <SK c={DIM} s={30} strikeAt={c("That is not the middle way") + 0.3}>life thin or ghostly</SK>],
        ["Catch the habit in a sound, a step, a thought", 960, 380, <div style={{ display: "flex", gap: 24 }}><K c={ICE} s={26}>a sound</K><K c={ICE} s={26}>a step</K><K c={ICE} s={26}>a thought</K></div>],
        ["See vividness and unfindability together", 960, 480, <Wd c={CHALK} s={32}>vividness and unfindability, together</Wd>],
        ["Again and again, until the habit loosens", 960, 560, <Wd c={DIM} s={28}>again and again, until the habit loosens</Wd>],
        ["Then naturalness, effortlessness and openness follow on their own", 960, 680, <Wd c={GOLD} s={36} serif>naturalness · effortlessness · openness</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const EndScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const qs: [string, string, string][] = [
    ["Where did the ring come from", "where did it come from?", GOLD], ["Is it the same as the bell and the ear, or separate", "same, or separate?", WARM],
    ["What stretch of now holds it", "what now holds it?", ICE], ["What makes its arising arise", "what holds it up?", VIOLET],
    ["What stands on its own, before everything else", "what stands on its own?", GREEN],
  ];
  const doors = ramp(t, c("Five doors"), 0.6);
  return (
    <AbsoluteFill>
      <At x={960} y={330} o={ramp(t, c("So come back to the bell"), 0.8)}><Bell p={1} t={t} ring={1} /></At>
      {qs.map(([cue, label, col], i) => (
        <At key={i} x={240 + i * 360} y={640} o={ramp(t, c(cue), 0.4) * (1 - doors * 0.5)}>
          <K c={col} s={24}>{label}</K>
        </At>
      ))}
      <At x={960} y={90} o={doors}><Wd c={GOLD} s={42} serif>Five doors. One quiet room.</Wd></At>
      <At x={960} y={760}><Reveal text="No “it” is found, and the bell is still ringing." at={c("And the bell is still ringing, clear and complete")} size={48} color={CHALK} speed={0.04} /></At>
    </AbsoluteFill>
  );
};

export const Body: React.FC = () => {
  const c = useCue();
  const order: [string, keyof typeof M, React.ReactNode][] = [
    ["Strike a match", "indigo", <OpenScene />],
    ["Most of what I have written began as words that troubled me", "night", <WordsScene />],
    ["Soh has been asking me for an MMK book where he can start", "jade", <SohScene />],
    ["Some four hundred and fifty verses", "gold", <FormScene />],
    ["The first logic asks where the", "deep", <Logic1Scene />],
    ["Take a thought", "indigo", <ThoughtScene />],
    ["The second logic asks what the", "ember", <FireScene />],
    ["Now put the same fork to the I", "night", <IScene />],
    ["The third logic asks where the", "deep", <StepScene />],
    ["For years I kept the eternal Now as a container", "jade", <NowScene />],
    ["The fourth logic asks what holds the", "gold", <MarksScene />],
    ["The opponent answers with an image", "ember", <LampScene />],
    ["Then how do I remember that I saw red, and not just red", "night", <MemoryScene />],
    ["Physics shows the same from another side", "indigo", <WitnessScene />],
    ["Then the opponent loses patience", "deep", <FifthScene />],
    ["If there is no I, who practises", "jade", <PracticeScene />],
    ["So why is it a logic", "indigo", <WhyScene />],
    ["Some modern readers say the MMK does break logic, at its limit", "deep", <RespectsScene />],
    ["People put the MMK aside for many reasons", "gold", <DismissScene />],
    ["One caution", "night", <CautionScene />],
    ["So come back to the bell", "jade", <EndScene />],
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
