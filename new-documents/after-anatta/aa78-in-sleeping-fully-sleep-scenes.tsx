// Bonus video: In Sleeping, Fully Sleep (AA78), the companion to AA18 on "awareness 24/7", with Dogen and Huayan.
// (Script: new-documents/after-anatta/aa78-in-sleeping-fully-sleep-script.md; owner, 13 Dec 2026: "Generate the video",
// and "Yes" to adding the article's new points.)
// Stance: a lamp kept lit, a thread through the night, a ground or a carrier is drawn only to be struck out or dimmed;
// each moment is drawn complete in its own place. Cue phrases avoid respelled names and hyphenated words.
import React from "react";
import { AbsoluteFill } from "remotion";
import { At, Background, Bokeh, CHALK, DIM, GOLD, GREEN, ICE, Mood, ROSE, Scene, TEAL, VIOLET, WARM, ramp, useCue, useT } from "../lib";
import { K, SK, Wd } from "./aa72/common";

// ---------------------------------------------------------------- drawings
/** An oil lamp; `lit` (0..1) is the flame. */
const Lamp: React.FC<{ lit?: number; size?: number }> = ({ lit = 1, size = 1 }) => {
  const { t } = useT();
  const f = 1 + 0.06 * Math.sin(t * 8);
  return (
    <svg width={220 * size} height={260 * size} viewBox="0 0 220 260" style={{ overflow: "visible" }}>
      <g opacity={lit} transform={`translate(110 70) scale(${f * Math.max(lit, 0.01)}) translate(-110 -70)`}>
        <path d="M110 10 C132 46 138 70 126 90 C118 102 102 102 94 90 C82 70 88 46 110 10 Z" fill="rgba(228,194,122,0.5)"
          stroke={GOLD} strokeWidth={5} style={{ filter: `drop-shadow(0 0 22px ${GOLD})` }} />
      </g>
      <path d="M110 98 L110 120" stroke={CHALK} strokeWidth={4} />
      <path d="M30 120 Q110 200 190 120 Z" fill="rgba(241,236,224,0.12)" stroke={CHALK} strokeWidth={5} />
      <path d="M90 168 L80 240 L140 240 L130 168" fill="none" stroke={CHALK} strokeWidth={5} />
    </svg>
  );
};

/** A sleeper in bed under a crescent moon; `dark` (0..1) dims the room. */
const Sleeper: React.FC<{ dark: number }> = ({ dark }) => {
  const { t } = useT();
  return (
    <svg width={560} height={420} viewBox="0 0 560 420" style={{ overflow: "visible" }}>
      <rect x={0} y={0} width={560} height={420} rx={16} fill={`rgba(0,0,0,${0.15 + 0.6 * dark})`} stroke={DIM} strokeWidth={3} />
      <path d="M440 70 a44 44 0 1 0 30 76 a36 36 0 1 1 -30 -76 Z" fill="rgba(169,221,242,0.25)" stroke={ICE} strokeWidth={4}
        style={{ filter: `drop-shadow(0 0 14px ${ICE})` }} />
      <rect x={60} y={260} width={420} height={70} rx={14} fill="rgba(155,123,255,0.15)" stroke={VIOLET} strokeWidth={4} />
      <line x1={70} y1={330} x2={70} y2={380} stroke={CHALK} strokeWidth={5} />
      <line x1={470} y1={330} x2={470} y2={380} stroke={CHALK} strokeWidth={5} />
      <ellipse cx={130} cy={248} rx={44} ry={30} fill="rgba(241,236,224,0.15)" stroke={CHALK} strokeWidth={4} />
      <path d="M170 262 Q300 220 460 262" fill="rgba(155,123,255,0.25)" stroke={VIOLET} strokeWidth={4} />
      {[0, 1, 2].map((k) => {
        const ph = (t * 0.35 + k / 3) % 1;
        return <text key={k} x={190 + ph * 90 + k * 8} y={200 - ph * 110} fill={CHALK} fontSize={26 + k * 6} fontFamily="SourceSans"
          opacity={Math.sin(ph * Math.PI) * dark}>z</text>;
      })}
    </svg>
  );
};

/** Firewood on the left, ash on the right, each in its own place; the arrow between is dashed. */
const WoodAsh: React.FC<{ ash: number; gap: number }> = ({ ash, gap }) => (
  <svg width={640} height={300} viewBox="0 0 640 300" style={{ overflow: "visible" }}>
    {[0, 1, 2].map((k) => (
      <g key={k} transform={`translate(${60 + k * 18} ${120 + k * 34}) rotate(${-8 + k * 8})`}>
        <rect x={0} y={0} width={180} height={34} rx={17} fill="rgba(228,194,122,0.18)" stroke={GOLD} strokeWidth={4} />
        <ellipse cx={180} cy={17} rx={9} ry={15} fill="none" stroke={GOLD} strokeWidth={3} />
      </g>
    ))}
    <line x1={290} y1={170} x2={370} y2={170} stroke={DIM} strokeWidth={4} strokeDasharray="10 10" opacity={gap} />
    <g opacity={ash}>
      <path d="M420 230 Q470 160 520 200 Q560 170 600 230 Z" fill="rgba(164,158,144,0.35)" stroke={DIM} strokeWidth={4} />
      {[0, 1, 2, 3].map((k) => <circle key={k} cx={450 + k * 38} cy={214 - (k % 2) * 14} r={5} fill={DIM} />)}
    </g>
    <circle cx={155} cy={170} r={130} fill="none" stroke={TEAL} strokeWidth={3} opacity={0.5 * gap} />
    <circle cx={510} cy={200} r={110} fill="none" stroke={TEAL} strokeWidth={3} opacity={0.5 * gap} />
  </svg>
);

/** Four positions of the night as four complete circles, not links of a chain. */
const Positions: React.FC = () => {
  const c = useCue();
  const { t } = useT();
  const labels: [string, string, string][] = [
    ["Waking is a position", "waking", GOLD],
    ["Falling asleep is a position", "falling asleep", VIOLET],
    ["Deep sleep, if we can call it anything", "deep sleep", ICE],
    ["Waking again in the morning", "waking again", GOLD],
  ];
  return (
    <svg width={1500} height={260} viewBox="0 0 1500 260" style={{ overflow: "visible" }}>
      {labels.map(([cue, txt, col], i) => {
        const o = ramp(t, c(cue), 0.5);
        return (
          <g key={i} opacity={o}>
            <circle cx={190 + i * 370} cy={120} r={110} fill={`${col}18`} stroke={col} strokeWidth={4} style={{ filter: `drop-shadow(0 0 12px ${col})` }} />
            <text x={190 + i * 370} y={130} fill={CHALK} fontSize={34} fontFamily="SourceSans" textAnchor="middle">{txt}</text>
          </g>
        );
      })}
    </svg>
  );
};

/** The year as four seasons, each its own sector. */
const Seasons: React.FC<{ spin: number }> = ({ spin }) => {
  const parts: [string, string][] = [["summer", GOLD], ["autumn", WARM], ["winter", ICE], ["spring", GREEN]];
  return (
    <svg width={440} height={440} viewBox="-220 -220 440 440" style={{ overflow: "visible" }}>
      <g transform={`rotate(${spin})`}>
        {parts.map(([name, col], i) => {
          const a0 = (i * 90 - 90 + 4) * Math.PI / 180, a1 = (i * 90 + 4) * Math.PI / 180 - 0.14;
          const r = 190;
          const d = `M ${Math.cos(a0) * 70} ${Math.sin(a0) * 70} L ${Math.cos(a0) * r} ${Math.sin(a0) * r} A ${r} ${r} 0 0 1 ${Math.cos(a1) * r} ${Math.sin(a1) * r} L ${Math.cos(a1) * 70} ${Math.sin(a1) * 70} A 70 70 0 0 0 ${Math.cos(a0) * 70} ${Math.sin(a0) * 70} Z`;
          const am = (a0 + a1) / 2;
          return (
            <g key={i}>
              <path d={d} fill={`${col}22`} stroke={col} strokeWidth={4} />
              <text x={Math.cos(am) * 132} y={Math.sin(am) * 132 + 10} fill={CHALK} fontSize={28} fontFamily="SourceSans" textAnchor="middle"
                transform={`rotate(${-spin} ${Math.cos(am) * 132} ${Math.sin(am) * 132})`}>{name}</text>
            </g>
          );
        })}
      </g>
    </svg>
  );
};

/** A building of rafters; one rafter glows. */
const Building: React.FC<{ glow: number; broken: number }> = ({ glow, broken }) => (
  <svg width={520} height={420} viewBox="0 0 520 420" style={{ overflow: "visible" }}>
    <path d="M40 170 L260 30 L480 170" fill="none" stroke={CHALK} strokeWidth={6} strokeLinejoin="round" />
    {[0, 1, 2, 3, 4].map((k) => {
      const x = 80 + k * 90;
      const hot = k === 2;
      return <line key={k} x1={x} y1={170} x2={260} y2={45} stroke={hot ? GOLD : DIM} strokeWidth={hot ? 7 : 4}
        opacity={hot ? 1 - broken * 0.85 : 1} style={hot ? { filter: `drop-shadow(0 0 ${14 * glow}px ${GOLD})` } : undefined} />;
    })}
    <rect x={70} y={170} width={380} height={210} fill="rgba(241,236,224,0.06)" stroke={CHALK} strokeWidth={5} />
    <rect x={225} y={270} width={70} height={110} fill="none" stroke={CHALK} strokeWidth={4} />
    {[0, 1, 2].map((k) => <rect key={k} x={110 + k * 0} y={200} width={0} height={0} />)}
  </svg>
);

/** Hours as beads strung on a thread; `cut` (0..1) strikes the thread out. */
const Thread: React.FC<{ beads: number; cut: number }> = ({ beads, cut }) => (
  <svg width={1200} height={160} viewBox="0 0 1200 160" style={{ overflow: "visible" }}>
    <line x1={20} y1={80} x2={1180} y2={80} stroke={DIM} strokeWidth={4} opacity={1 - 0.8 * cut} />
    {Array.from({ length: 9 }).map((_, i) => (
      <circle key={i} cx={80 + i * 130} cy={80} r={42} fill={`${VIOLET}22`} stroke={i % 2 ? VIOLET : GOLD} strokeWidth={4}
        opacity={ramp(beads * 9, i, 0.8)} />
    ))}
    <line x1={10} y1={80} x2={10 + 1180 * cut} y2={80} stroke={WARM} strokeWidth={6} opacity={cut > 0 ? 1 : 0} />
  </svg>
);

/** A cup under running water. */
const Cup: React.FC = () => {
  const { t } = useT();
  return (
    <svg width={300} height={300} viewBox="-150 -170 300 300" style={{ overflow: "visible" }}>
      {[0, 1, 2, 3].map((k) => {
        const y = -160 + ((t * 160 + k * 30) % 110);
        return <line key={k} x1={-6 + k * 4} y1={y} x2={-6 + k * 4} y2={y + 22} stroke={ICE} strokeWidth={3} strokeLinecap="round" opacity={0.8} />;
      })}
      <path d="M -70 -30 L 70 -30 L 58 100 L -58 100 Z" fill="rgba(95,211,198,0.15)" stroke={CHALK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 68 -5 C 115 -5 115 70 60 70" fill="none" stroke={CHALK} strokeWidth={4} />
    </svg>
  );
};

/** Three lamps of different brightness: the gradations. */
const ThreeLamps: React.FC = () => {
  const c = useCue();
  const { t } = useT();
  const rows: [string, number, string][] = [["Bright in waking", 1, "waking"], ["Thin in drowsiness", 0.55, "drowsy"], ["Subtle in falling asleep", 0.25, "falling asleep"]];
  return (
    <div style={{ display: "flex", gap: 60, alignItems: "flex-end" }}>
      {rows.map(([cue, lit, name], i) => (
        <div key={i} style={{ opacity: ramp(t, c(cue), 0.5), textAlign: "center" }}>
          <Lamp lit={lit} size={0.7} />
          <Wd c={DIM} s={26}>{name}</Wd>
        </div>
      ))}
    </div>
  );
};

// ---------------------------------------------------------------- scenes as data
// An item: [cue, kind, text]. kinds: t title (serif), w chalk, d dim, k gold chip, c teal chip, v violet chip,
// r rose, g green, x struck (dim chip struck 1.4 s after its cue).
type Kind = "t" | "w" | "d" | "k" | "c" | "v" | "r" | "g" | "x" | "h";
type Item = [string, Kind, string];
type Art = { at?: string; node: React.ReactNode; x?: number; y?: number };
type Sc = { mood: keyof typeof M; items: Item[]; art?: Art };

const M = {
  night: { a: "rgba(12,14,40,0.75)", b: "rgba(30,25,70,0.5)", c: "rgba(10,20,40,0.5)" },
  open: { a: "rgba(40,60,120,0.5)", b: "rgba(90,60,140,0.42)", c: "rgba(40,90,110,0.32)" },
  lamp: { a: "rgba(150,110,60,0.42)", b: "rgba(60,50,110,0.44)", c: "rgba(120,90,50,0.3)" },
  dogen: { a: "rgba(60,110,80,0.46)", b: "rgba(150,120,60,0.34)", c: "rgba(40,80,100,0.32)" },
  huayan: { a: "rgba(160,110,50,0.48)", b: "rgba(110,50,90,0.42)", c: "rgba(60,90,130,0.32)" },
  mind: { a: "rgba(120,60,120,0.44)", b: "rgba(50,60,120,0.44)", c: "rgba(140,90,110,0.3)" },
  warn: { a: "rgba(150,70,60,0.42)", b: "rgba(60,50,120,0.44)", c: "rgba(150,110,60,0.3)" },
};

const SleeperArt: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return <Sleeper dark={ramp(t, c("the room will go dark"), 1.2)} />;
};
const LampArt: React.FC<{ out?: string }> = ({ out }) => {
  const { t } = useT();
  const c = useCue();
  return <Lamp lit={out ? 1 - 0.9 * ramp(t, c(out), 1) : 1} />;
};
const WoodAshArt: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return <WoodAsh ash={ramp(t, c("Firewood becomes ash"), 0.8)} gap={ramp(t, c("Yet the before and the after are cut off"), 0.6)} />;
};
const SeasonsArt: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const s = c("Summer is summer, winter is winter");
  return <Seasons spin={Math.max(0, t - s) * 6} />;
};
const BuildingArt: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const b = c("Without that rafter, the building is not complete");
  return <Building glow={ramp(t, c("Is a rafter the building"), 0.6)} broken={ramp(t, b, 0.5) * (1 - ramp(t, c("When the rafter is there"), 0.5))} />;
};
const ThreadArt: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return <Thread beads={ramp(t, c("Hours strung on a thread"), 2.5)} cut={ramp(t, c("no instant is a fragment"), 1)} />;
};

const SCENES: Sc[] = [
  { mood: "night", art: { node: <SleeperArt />, x: 560, y: 440 }, items: [
    ["Tonight you will lie down", "t", "tonight you lie down"],
    ["the room will go dark", "d", "the room goes dark"],
    ["you will not be there to notice it", "w", "no one there to notice it"],
  ] },
  { mood: "open", items: [
    ["This is After Anatta", "t", "After Anatta"],
    ["notes by John Tan, known as Thusness", "k", "notes by John Tan (Thusness)"],
  ] },
  { mood: "lamp", art: { node: <LampArt />, x: 480, y: 430 }, items: [
    ["Many teachers hold out a promise", "t", "a promise"],
    ["Awareness that never goes out", "k", "awareness that never goes out"],
    ["Unbroken through the day", "d", "day · dream · deep sleep"],
    ["the answer was short", "w", "AA18's short answer:"],
    ["Not maintenance", "x", "maintenance"],
    ["Maintenance is the split", "r", "maintenance is the split"],
    ["What has to go is a habit, not a gap", "c", "a habit goes, not a gap"],
  ] },
  { mood: "open", items: [
    ["This time we ask two old friends", "t", "two old friends"],
    ["the Japanese Zen master", "k", "Dōgen, Japanese Zen"],
    ["the Chinese school of the jewelled net", "v", "Huayan, the jewelled net"],
    ["say the same thing from different sides", "w", "the same thing, from two sides"],
    ["slides the other way", "d", "and one who slides the other way"],
  ] },
  { mood: "dogen", items: [
    ["Start with what the practice gets right", "t", "what it gets right"],
    ["On the edge of sleep", "c", "on the edge of sleep"],
    ["Inside a dream", "c", "inside a dream"],
    ["In the subtle clarity of falling asleep", "c", "in falling asleep"],
    ["I see no reason to deny it", "w", "no reason to deny it"],
  ] },
  { mood: "lamp", items: [
    ["dream yoga and the yoga of clear light", "k", "Six Yogas of Nāropa: dream · clear light"],
    ["wrote a great commentary on them", "v", "Tsongkhapa's commentary"],
    ["The clear light is meant to realise emptiness", "g", "aim: realise emptiness"],
    ["A clear light that only shines", "x", "a clear light that only shines"],
    ["the practice slides into keeping a state going", "r", "danger: keeping a state going"],
    ["By keeping something going", "x", "keeping something going"],
    ["Or by seeing something through", "t", "or seeing through"],
  ] },
  { mood: "lamp", art: { at: "They say awareness is empty", node: <LampArt out="there is no essence in it to keep" />, x: 480, y: 430 }, items: [
    ["They say awareness is empty", "w", "\"awareness is empty\""],
    ["yet they still try to maintain its light", "r", "…yet keep its light"],
    ["Is that logical at all", "t", "logical?"],
    ["there is no essence in it to keep", "g", "no essence in it to keep"],
  ] },
  { mood: "mind", art: { node: <ThreeLamps />, x: 960, y: 240 }, items: [
    ["is each gradation of the light the same light", "t", "the same light?"],
    ["Bright in waking", "h", ""],
    ["Thin in drowsiness", "h", ""],
    ["Subtle in falling asleep", "h", ""],
    ["If it is the same light, it never changes", "d", "same: then it never changes"],
    ["there is no one light to keep unbroken", "c", "different: no one light to keep"],
  ] },
  { mood: "mind", items: [
    ["And why can't the absence of knowing be an empty condition", "t", "absence: an empty condition"],
    ["that is not the light failing", "x", "the light failing"],
    ["Absence is as empty as clarity", "g", "absence is as empty as clarity"],
  ] },
  { mood: "dogen", art: { node: <WoodAshArt />, x: 960, y: 240 }, items: [
    ["looks at firewood", "t", "firewood and ash"],
    ["Firewood becomes ash", "d", "firewood becomes ash"],
    ["do not think of ash as after and firewood as before", "w", "not \"before\" and \"after\""],
    ["is a moment complete in its own place", "k", "dharma position: complete in its own place"],
    ["Yet the before and the after are cut off", "c", "before and after cut off"],
  ] },
  { mood: "night", art: { node: <Positions />, x: 960, y: 240 }, items: [
    ["Now bring that to the night", "t", "the night"],
    ["Waking is a position", "h", ""],
    ["Falling asleep is a position", "h", ""],
    ["Deep sleep, if we can call it anything", "h", ""],
    ["Waking again in the morning", "h", ""],
    ["the way a road turns a corner", "x", "waking turns into sleep"],
    ["Each is complete where it is", "c", "each complete where it is"],
    ["There is no thread through the night that must not break", "g", "no thread that must not break"],
  ] },
  { mood: "dogen", items: [
    ["two phrases fit", "t", "two phrases, two denials"],
    ["nothing permanent travels from the wood into the ash", "c", "cut off: nothing permanent travels"],
    ["the ash really does come from the wood", "k", "before and after: the ash comes from the wood"],
    ["So it is with the one who sleeps", "w", "so with the one who sleeps"],
    ["She keeps her promises", "d", "she keeps her promises"],
    ["Neither carried, nor cut", "t", "neither carried, nor cut"],
  ] },
  { mood: "dogen", art: { at: "Summer is summer, winter is winter", node: <SeasonsArt />, x: 480, y: 440 }, items: [
    ["I put it once in a few lines", "t", "summer is summer"],
    ["Summer is summer, winter is winter", "w", "summer comes, spring goes"],
    ["Which comes first, and which comes later", "k", "which comes first?"],
    ["merely designated conventionally", "c", "before and after: designated"],
    ["The seasons turn reliably", "g", "the seasons turn reliably"],
    ["look for the before inside summer, and it is not found", "d", "the before: not found in summer"],
    ["Neither existing from its own side, nor nothing", "t", "not from its own side, not nothing"],
  ] },
  { mood: "dogen", items: [
    ["Birth and Death", "t", "Birth and Death"],
    ["When birth comes, there is just birth", "w", "birth: just birth"],
    ["When death comes, there is just death", "w", "death: just death"],
    ["Do not cling to them", "k", "do not cling, do not push away"],
    ["Sleep is the small death of every night", "v", "sleep, the small death of every night"],
    ["It clings to waking", "r", "on guard: clings to waking"],
    ["And it pushes sleep away", "r", "and pushes sleep away"],
    ["sleep is the total working of sleep", "g", "sleep: the total working of sleep"],
  ] },
  { mood: "warn", items: [
    ["saw the deeper root of the wish", "t", "the root of the wish"],
    ["The body perishes, it says, but a spiritual nature", "x", "body perishes, mind permanent"],
    ["is to divide what is not divided", "k", "dividing what is not divided"],
    ["The body falls asleep", "d", "the body sleeps"],
    ["But a mind is supposed to stay lit, watching", "x", "a mind kept lit, watching"],
    ["Rehearsed every night", "r", "the same view, every night"],
  ] },
  { mood: "mind", items: [
    ["Under it, often, is a fear", "t", "the fear underneath"],
    ["The fear that a gap means ending", "r", "a gap means ending"],
    ["There is fear in letting go", "w", "fear in letting go: why?"],
    ["Because letting go still assumes something there to lose", "d", "it still assumes something to lose"],
    ["There is no fear in emptiness", "g", "no fear in emptiness: why?"],
    ["there is this formation, as never was there any essence", "k", "this formation, never any essence"],
  ] },
  { mood: "mind", items: [
    ["When the absence is tasted", "t", "the absence tasted"],
    ["opens up fully", "c", "a new, complete dimension opens"],
    ["Is that annihilation", "w", "annihilation?"],
    ["Annihilation needs something that was there from its own side", "x", "something there from its own side, then cut"],
    ["the absence of essence, not the absence of appearing", "g", "absence of essence, not of appearing"],
  ] },
  { mood: "night", items: [
    ["one more word for us, and it is about dreams", "t", "a dream within a dream"],
    ["life is unreal, wake up from it", "x", "life is unreal: wake up from it"],
    ["The entire world, crystal clear everywhere, is a dream", "k", "the whole world, crystal clear, is a dream"],
    ["Never mistake this", "d", "not a dreamy state"],
    ["Waking appears vivid and unfindable", "c", "waking: vivid and unfindable"],
    ["Dream appears vivid and unfindable", "v", "dream: vivid and unfindable"],
    ["the habit of making things solid does not form", "g", "the habit of making things solid does not form"],
  ] },
  { mood: "night", items: [
    ["That is why dream yoga can be a wisdom practice", "t", "dream yoga as wisdom"],
    ["Recognising a dream as a dream", "c", "a dream seen as a dream: no substance"],
    ["it is not maintenance", "w", "not maintenance"],
    ["It runs between keeping awareness going, and seeing through", "k", "the line: keeping going, or seeing through"],
  ] },
  { mood: "huayan", art: { at: "was asked a simple question", node: <BuildingArt />, x: 520, y: 450 }, items: [
    ["was asked a simple question", "t", "the rafter"],
    ["Is a rafter the building", "w", "is a rafter the building?"],
    ["The rafter alone makes the building", "k", "the rafter alone makes it"],
    ["Without that rafter, the building is not complete", "h", ""],
    ["It is a broken building, not this building", "d", "without it: a broken building"],
    ["When the rafter is there", "h", ""],
    ["It is fully exerted as this building", "c", "fully exerted as this building"],
    ["Neither the part nor the whole stands first", "w", "neither part nor whole first"],
    ["later called this total exertion", "g", "total exertion"],
  ] },
  { mood: "night", art: { node: <ThreadArt />, x: 960, y: 240 }, items: [
    ["Now bring it to the night once more", "t", "the night, once more"],
    ["Hours strung on a thread", "h", ""],
    ["If the thread breaks anywhere, something is lost", "r", "a break = a loss?"],
    ["no instant is a fragment", "c", "no instant is a fragment"],
    ["The falling asleep is complete", "w", "falling asleep: complete"],
    ["The waking is complete", "w", "waking: complete"],
    ["So there is no gap to bridge", "g", "no gap to bridge"],
  ] },
  { mood: "huayan", items: [
    ["said the same of time itself", "t", "time in one instant"],
    ["is at once past, present and future", "k", "at once past, present and future"],
    ["Continuity, then, is not a line kept up across the night", "x", "a line kept up across the night"],
    ["in each instant, as its dependence", "c", "whole in each instant, as its dependence"],
    ["The ash carries the wood", "w", "the ash carries the wood by being its outcome"],
  ] },
  { mood: "dogen", art: { node: <Cup />, x: 480, y: 450 }, items: [
    ["There is a taste to this, too", "t", "a taste"],
    ["No special state", "d", "no special state, no vision"],
    ["Washing a cup", "w", "washing a cup"],
    ["There was only the washing", "c", "only the washing"],
    ["completely occupied with this one event", "k", "the whole universe, this one event"],
    ["that is how sleeping is", "g", "so is sleeping"],
  ] },
  { mood: "lamp", art: { at: "He called it numinous awareness", node: <LampArt out="I part from this" />, x: 480, y: 430 }, items: [
    ["the other side of", "t", "the other side"],
    ["He called it numinous awareness", "v", "Zongmi: numinous awareness"],
    ["A knowing that never darkens", "w", "a knowing that never darkens"],
    ["A lamp that never goes out, behind all states", "x", "a lamp behind all states"],
    ["I part from this", "r", "I part from this"],
    ["there was never any darkness in it", "g", "never darkens: no darkness in it"],
    ["A sound is clear as sound", "c", "a sound, clear as sound"],
    ["there is no lamp left burning in an empty room", "d", "no lamp left burning in an empty room"],
  ] },
  { mood: "open", items: [
    ["and the Middle Way meet", "t", "where they meet"],
    ["No thread runs through the night", "x", "a thread through the night"],
    ["Each instant is complete", "c", "each instant complete"],
    ["Each is complete as its dependence", "k", "complete as its dependence"],
    ["Nothing is carried, and nothing is cut", "g", "nothing carried, nothing cut"],
  ] },
  { mood: "open", items: [
    ["Can you see continuity without a carrier", "t", "continuity without a carrier"],
    ["a ground is needed to provide the linkage", "x", "a ground for the linkage"],
    ["He provided the mere I instead", "k", "Tsongkhapa: the mere I"],
    ["replaced substance with convention", "c", "substance → convention"],
    ["The mere I is itself conventional", "v", "the mere I is itself conventional"],
    ["the linkage rests on conventions functioning", "w", "the linkage: conventions functioning"],
    ["With or without the mere I", "g", "with or without it, continuity"],
    ["followed to its end", "d", "his own move, followed to its end"],
  ] },
  { mood: "mind", items: [
    ["And so there is nothing to maintain", "t", "nothing to maintain"],
    ["An awareness, and someone keeping it up", "x", "an awareness + a keeper"],
    ["The very split that", "r", "the split anatta saw through"],
    ["the habit of seeing inherently is unbound", "c", "the habit of seeing inherently, unbound"],
    ["The ease is the fruit of the seeing", "g", "ease: the fruit of the seeing"],
  ] },
  { mood: "dogen", items: [
    ["true natural spontaneity", "t", "natural spontaneity"],
    ["from the right view and understanding", "k", "comes from the right view"],
    ["We do not say the view is one thing and the path another", "w", "view, path and result are not three"],
    ["yet the result can come from a deviated view", "x", "a result from a deviated view"],
    ["what lack of essence is capable of", "c", "what lack of essence is capable of"],
    ["without maintenance, and without effort", "g", "without maintenance, without effort"],
  ] },
  { mood: "open", items: [
    ["So the practice is to replace the habitual view", "t", "the practice: replace the habitual view"],
    ["and experience the taste", "k", "and experience the taste"],
    ["the direct experience of what the view reveals", "c", "taste: the direct experience of what the view reveals"],
    ["Not a special state", "d", "not a special state"],
    ["Nothing to keep", "g", "nothing to keep"],
  ] },
  { mood: "warn", items: [
    ["And a caution, from experience", "t", "a caution"],
    ["enormous sleeplessness and energy imbalances", "r", "sleeplessness · energy imbalances"],
    ["They have to be guided by a qualified master", "w", "only with a qualified master"],
    ["they are not necessary", "d", "not needed for the anatta and emptiness insights"],
    ["If sleeplessness goes on, see a doctor as well", "d", "sleeplessness goes on: see a doctor"],
  ] },
  { mood: "night", items: [
    ["A Chan master was asked", "t", "a Chan master"],
    ["when hungry, I eat", "k", "hungry: eat"],
    ["When tired, I sleep", "v", "tired: sleep"],
    ["Everyone does that", "d", "\"everyone does that\""],
    ["Their minds keep running on", "r", "…but minds keep running on"],
  ] },
  { mood: "night", art: { node: <LampArt out="Not an awareness kept on" />, x: 480, y: 430 }, items: [
    ["when the lamp is gone", "t", "when the lamp is gone"],
    ["Not an awareness kept on", "x", "an awareness kept on"],
    ["it is already clear, and already empty", "c", "already clear, already empty"],
    ["the knot is no longer tied", "g", "the knot no longer tied"],
  ] },
  { mood: "night", art: { node: <SleeperArt />, x: 560, y: 440 }, items: [
    ["Tonight, as you fall asleep", "t", "tonight"],
    ["notice any wish to stay aware", "w", "notice the wish to stay aware"],
    ["Ask what it is trying to keep", "d", "what would it keep? who would keep it?"],
    ["Do not hold anything up", "k", "hold nothing up"],
    ["In sleeping, fully sleep", "t", "in sleeping, fully sleep"],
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
  const x = art && art.x !== 960 ? 1260 : 960;
  const top = art && art.x === 960 ? 440 : 150;
  const step = art && art.x === 960 ? Math.min(90, 400 / Math.max(1, n - 1)) : Math.min(100, 660 / Math.max(1, n - 1));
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
