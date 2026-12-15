// After Anatta video: Why Nāgārjuna Freezes the Modern Mind (AA82). The seven questions, the answers, and the owner's
// new section "After the questions" (2026-12-15).
// (Script: new-documents/after-anatta/aa82-why-nagarjuna-freezes-script.md; owner, 15 Dec 2026: "Yes, generate the video".)
// Stance: nothing is denied. The bell still rings; only the "it" behind appearances is searched for and not found.
// No ground is drawn behind appearing; the loop of refinement ends in naturalness, not in a thing attained.
// Cue phrases avoid respelled names (Nāgārjuna, anatta).
import React from "react";
import { AbsoluteFill } from "remotion";
import { At, Background, Bokeh, CHALK, DIM, GOLD, GREEN, ICE, Mood, ROSE, Scene, TEAL, VIOLET, WARM, ramp, useCue, useT } from "../lib";
import { K, SK, Wd } from "./aa72/common";

// ---------------------------------------------------------------- drawings
/** A bell ringing; the sound is looked for in the bronze, the air, the ear and the mind, and not found in any. */
const Bell: React.FC<{ ring: number; look: number }> = ({ ring, look }) => {
  const { t } = useT();
  const spots: [number, number, string][] = [[0, 10, "bronze"], [170, -120, "air"], [230, 60, "ear"], [60, -230, "mind"]];
  return (
    <svg width={560} height={560} viewBox="-280 -300 560 560" style={{ overflow: "visible" }}>
      <path d="M -110 90 C -110 -20 -80 -120 0 -130 C 80 -120 110 -20 110 90 L 130 110 L -130 110 Z"
        fill="rgba(228,194,122,0.12)" stroke={GOLD} strokeWidth={5} strokeLinejoin="round" />
      <circle cx={0} cy={128} r={16} fill={GOLD} />
      <line x1={0} y1={-130} x2={0} y2={-160} stroke={GOLD} strokeWidth={6} />
      {[0, 1, 2].map((k) => {
        const ph = ((t * 0.7 + k / 3) % 1);
        return <circle key={k} cx={0} cy={0} r={130 + 120 * ph} fill="none" stroke={ICE} strokeWidth={3}
          opacity={ring * (1 - ph) * 0.7} />;
      })}
      {spots.map(([x, y, w], i) => {
        const on = ramp(look, i, 0.5);
        return (
          <g key={i} opacity={on}>
            <circle cx={x} cy={y} r={40} fill="none" stroke={DIM} strokeWidth={3} strokeDasharray="8 8" />
            <text x={x} y={y + 10} fill={CHALK} fontSize={30} fontFamily="SourceSans" textAnchor="middle">?</text>
            <text x={x} y={y + 72} fill={DIM} fontSize={26} fontFamily="SourceSans" textAnchor="middle">{w}</text>
          </g>
        );
      })}
    </svg>
  );
};

/** A head in profile with a dashed search circle that finds nothing. */
const Head: React.FC<{ p: number }> = ({ p }) => {
  const { t } = useT();
  const spots = [[240, 150], [180, 200], [290, 210], [240, 260]];
  const k = Math.min(spots.length - 1, Math.max(0, Math.floor(p)));
  const [x, y] = spots[k];
  return (
    <svg width={520} height={460} viewBox="0 0 520 460" style={{ overflow: "visible" }}>
      <path d="M180 400 C 120 380 100 300 110 240 C 90 220 100 200 110 190 C 100 120 150 40 240 40 C 330 40 380 110 370 190 C 365 250 330 290 320 330 L 330 400"
        fill="rgba(241,236,224,0.05)" stroke={CHALK} strokeWidth={5} strokeLinejoin="round" />
      <g opacity={p > 0 ? 1 : 0}>
        <circle cx={x} cy={y} r={34 + 4 * Math.sin(t * 5)} fill="none" stroke={ICE} strokeWidth={4} strokeDasharray="8 8" />
        <text x={x} y={y + 9} fill={DIM} fontSize={26} fontFamily="SourceSans" textAnchor="middle">?</text>
      </g>
    </svg>
  );
};

/** A candle: lit, then blown out; the smoke trails off with arrows to nowhere. */
const Candle: React.FC<{ out: number; ask: number }> = ({ out, ask }) => {
  const { t } = useT();
  const fl = 1 - out;
  return (
    <svg width={520} height={560} viewBox="-260 -320 520 560" style={{ overflow: "visible" }}>
      <rect x={-40} y={0} width={80} height={200} rx={8} fill="rgba(241,236,224,0.10)" stroke={CHALK} strokeWidth={4} />
      <line x1={0} y1={0} x2={0} y2={-24} stroke={CHALK} strokeWidth={4} />
      <g opacity={fl}>
        <circle cx={0} cy={-70} r={70 + 5 * Math.sin(t * 6)} fill="rgba(228,194,122,0.14)" />
        <path d={`M 0 ${-130 - 6 * Math.sin(t * 7)} C 30 -80 26 -40 0 -26 C -26 -40 -30 -80 0 ${-130 - 6 * Math.sin(t * 7)} Z`} fill={GOLD} />
      </g>
      <path d="M 0 -26 C 20 -80 -20 -120 10 -180 C 30 -220 -10 -260 0 -300" fill="none" stroke={DIM} strokeWidth={3}
        strokeDasharray={400} strokeDashoffset={400 * (1 - out)} opacity={out * 0.8} />
      {([[-200, -200, "west?"], [200, -200, "east?"], [0, -300, "up?"], [-200, 40, "nothing?"]] as [number, number, string][]).map(([x, y, w], i) => (
        <text key={i} x={x} y={y} fill={DIM} fontSize={28} fontFamily="SourceSans" textAnchor="middle" opacity={ramp(ask, i * 0.6, 0.5)}>{w}</text>
      ))}
    </svg>
  );
};

/** A breath line with "now" sliding along it; the now splits into gone and not yet. */
const Now: React.FC<{ on: number; split: number }> = ({ on, split }) => {
  const { t } = useT();
  const x = 260;
  return (
    <svg width={560} height={360} viewBox="0 0 560 360" style={{ overflow: "visible" }} opacity={on}>
      <path d={Array.from({ length: 53 }, (_, i) => `${i ? "L" : "M"} ${20 + i * 10} ${180 + 40 * Math.sin(i * 0.35 - t * 2)}`).join(" ")}
        fill="none" stroke={ICE} strokeWidth={3} opacity={0.6} />
      <line x1={x} y1={90} x2={x} y2={270} stroke={GOLD} strokeWidth={5} />
      <text x={x} y={74} fill={GOLD} fontSize={30} fontFamily="SourceSans" textAnchor="middle">now?</text>
      <g opacity={split}>
        <line x1={x - 60 * split} y1={110} x2={x - 60 * split} y2={250} stroke={DIM} strokeWidth={3} strokeDasharray="6 6" />
        <line x1={x + 60 * split} y1={110} x2={x + 60 * split} y2={250} stroke={DIM} strokeWidth={3} strokeDasharray="6 6" />
        <text x={x - 130} y={310} fill={DIM} fontSize={26} fontFamily="SourceSans" textAnchor="middle">gone</text>
        <text x={x + 130} y={310} fill={DIM} fontSize={26} fontFamily="SourceSans" textAnchor="middle">not yet</text>
      </g>
    </svg>
  );
};

/** A dashed container box that fades as the objects go: without objects, no space to point to. */
const Space: React.FC<{ box: number; gone: number }> = ({ box, gone }) => {
  const { t } = useT();
  return (
    <svg width={520} height={420} viewBox="-260 -210 520 420" style={{ overflow: "visible" }}>
      <rect x={-200} y={-160} width={400} height={320} rx={10} fill="none" stroke={DIM} strokeWidth={4} strokeDasharray="12 10"
        opacity={box * (1 - 0.85 * gone)} />
      <g opacity={1 - gone}>
        <circle cx={-100} cy={40} r={36} fill="rgba(95,211,198,0.2)" stroke={TEAL} strokeWidth={4} />
        <rect x={60} y={-10} width={90} height={90} rx={8} fill="rgba(155,123,255,0.18)" stroke={VIOLET} strokeWidth={4} />
        <line x1={-64} y1={40} x2={60} y2={40} stroke={GOLD} strokeWidth={3} strokeDasharray="6 6" />
        <text x={0} y={20} fill={GOLD} fontSize={24} fontFamily="SourceSans" textAnchor="middle">distance</text>
      </g>
      <path d={`M ${-200 + 30 * Math.sin(t)} 120 q 40 -60 80 -20`} fill="none" stroke={CHALK} strokeWidth={4} opacity={0.4} />
      <text x={0} y={200} fill={DIM} fontSize={28} fontFamily="SourceSans" textAnchor="middle" opacity={gone}>nothing for “space” to point to</text>
    </svg>
  );
};

/** An apple in an arc between two hands, then its appearings fanned out around it. */
const Apple: React.FC<{ toss: number; fan: number; ghost: number }> = ({ toss, fan, ghost }) => {
  const tt = Math.min(1, toss);
  const x = -200 + 400 * tt, y = -200 * Math.sin(Math.PI * tt) + 80;
  const ax = fan > 0 ? 0 : x, ay = fan > 0 ? 0 : y;
  const parts: [number, number, string, string][] = [[-200, -150, "red", ROSE], [200, -150, "weight", ICE], [-220, 130, "press on the palm", TEAL],
    [220, 130, "sweet smell", GREEN], [0, -230, "the arc", GOLD]];
  return (
    <svg width={600} height={560} viewBox="-300 -280 600 560" style={{ overflow: "visible" }}>
      <g opacity={1 - fan}>
        <path d="M -250 120 q 50 -20 100 0" fill="none" stroke={CHALK} strokeWidth={5} />
        <path d="M 150 120 q 50 -20 100 0" fill="none" stroke={CHALK} strokeWidth={5} />
        <path d="M -200 80 Q 0 -320 200 80" fill="none" stroke={DIM} strokeWidth={2} strokeDasharray="6 8" />
      </g>
      <g transform={`translate(${ax * (1 - fan)} ${ay * (1 - fan)})`} opacity={1 - 0.75 * ghost}>
        <circle cx={0} cy={0} r={46} fill="rgba(255,143,163,0.35)" stroke={ROSE} strokeWidth={4} strokeDasharray={ghost > 0.5 ? "8 8" : undefined} />
        <path d="M 0 -46 q 4 -20 14 -26" fill="none" stroke={GREEN} strokeWidth={4} />
      </g>
      {parts.map(([px, py, w, c], i) => (
        <g key={i} opacity={ramp(fan * 5, i, 0.8) * (1 - 0.6 * ghost)}>
          <line x1={0} y1={0} x2={px * 0.62} y2={py * 0.62} stroke={c} strokeWidth={2} opacity={0.5} />
          <text x={px} y={py} fill={c} fontSize={28} fontFamily="SourceSans" textAnchor="middle">{w}</text>
        </g>
      ))}
      <text x={0} y={250} fill={DIM} fontSize={28} fontFamily="SourceSans" textAnchor="middle" opacity={ghost}>an apple still?</text>
    </svg>
  );
};

/** A match and a flame, with a gap between: carried across? cut off? */
const Meet: React.FC<{ on: number; carry: number; cut: number }> = ({ on, carry, cut }) => {
  const { t } = useT();
  return (
    <svg width={600} height={400} viewBox="-300 -200 600 400" style={{ overflow: "visible" }} opacity={on}>
      <line x1={-230} y1={60} x2={-130} y2={-20} stroke={CHALK} strokeWidth={8} strokeLinecap="round" />
      <circle cx={-128} cy={-22} r={12} fill={ROSE} />
      <text x={-180} y={130} fill={DIM} fontSize={26} fontFamily="SourceSans" textAnchor="middle">yesterday · the match</text>
      <path d={`M 180 ${-80 - 5 * Math.sin(t * 7)} C 210 -30 206 10 180 24 C 154 10 150 -30 180 ${-80 - 5 * Math.sin(t * 7)} Z`} fill={GOLD} />
      <text x={180} y={130} fill={DIM} fontSize={26} fontFamily="SourceSans" textAnchor="middle">today · the flame</text>
      <g opacity={carry}>
        <path d="M -90 -30 Q 20 -150 130 -30" fill="none" stroke={ICE} strokeWidth={4} strokeDasharray="10 8" />
        <text x={20} y={-120} fill={ICE} fontSize={28} fontFamily="SourceSans" textAnchor="middle">carried?</text>
      </g>
      <g opacity={cut}>
        <line x1={20} y1={-40} x2={20} y2={60} stroke={WARM} strokeWidth={6} />
        <text x={20} y={100} fill={WARM} fontSize={28} fontFamily="SourceSans" textAnchor="middle">cut?</text>
      </g>
    </svg>
  );
};

/** The steps after the questions: question, reaching, then a loop of logic, view, taste, ending in naturalness. */
const Steps: React.FC<{ s: number[]; loop: number; end: number }> = ({ s, loop, end }) => {
  const { t } = useT();
  const box = (i: number, y: number, w: string, c: string, x = 0, wd = 640) => (
    <g key={i} opacity={s[i]}>
      <rect x={x - wd / 2} y={y} width={wd} height={64} rx={14} fill="rgba(10,12,30,0.6)" stroke={c} strokeWidth={3} />
      <circle cx={x - wd / 2 + 38} cy={y + 32} r={20} fill={c} />
      <text x={x - wd / 2 + 38} y={y + 41} fill="#10121e" fontSize={24} fontFamily="SourceSans" fontWeight={700} textAnchor="middle">{i + 1}</text>
      <text x={x - wd / 2 + 74} y={y + 42} fill={CHALK} fontSize={28} fontFamily="SourceSans">{w}</text>
    </g>
  );
  return (
    <svg width={760} height={760} viewBox="-380 -20 760 760" style={{ overflow: "visible" }}>
      {box(0, 0, "question, and look", ICE)}
      {box(1, 90, "it truly reaches us: the mind opens", GOLD)}
      <rect x={-360} y={180} width={720} height={330} rx={26} fill="none" stroke={DIM} strokeWidth={3} strokeDasharray="10 10" opacity={loop} />
      <text x={-330} y={208} fill={DIM} fontSize={24} fontFamily="SourceSans" opacity={loop}>a looping process of refinement</text>
      {box(2, 224, "does the default logic still apply?", ROSE, -20, 600)}
      {box(3, 316, "how should it be understood?", GREEN, -20, 600)}
      {box(4, 408, "a living fact: the taste", TEAL, -20, 600)}
      <g opacity={loop}>
        <path d="M 280 440 H 330 V 256 H 290" fill="none" stroke={DIM} strokeWidth={4} />
        <path d="M 296 246 L 280 256 L 296 266" fill="none" stroke={DIM} strokeWidth={4} />
        <circle cx={330} cy={348 + 90 * Math.sin(t * 1.4)} r={7} fill={GOLD} />
      </g>
      <g opacity={end}>
        <rect x={-320} y={560} width={640} height={110} rx={18} fill="rgba(228,194,122,0.12)" stroke={GOLD} strokeWidth={4} />
        <text x={0} y={612} fill={GOLD} fontSize={34} fontFamily="SourceSerif" textAnchor="middle">naturalness · effortlessness</text>
        <text x={0} y={652} fill={GOLD} fontSize={34} fontFamily="SourceSerif" textAnchor="middle">openness</text>
      </g>
    </svg>
  );
};

// ---------------------------------------------------------------- arts with timing
const BellArt: React.FC<{ look?: boolean }> = ({ look = true }) => {
  const { t } = useT();
  const c = useCue();
  if (!look) return <Bell ring={1} look={-1} />;
  const k = [c("In the bronze"), c("In the air"), c("In the ear"), c("look in the mind")];
  const cnt = k.filter((s) => t >= s).length;
  return <Bell ring={1} look={cnt ? cnt - 1 + ramp(t, k[cnt - 1], 0.8) : -1} />;
};
const HeadArt: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const k = [c("Behind the eyes"), c("Between the ears"), c("Among the cells"), c("Is it found anywhere in there")];
  return <Head p={k.filter((s) => t >= s).length} />;
};
const CandleArt: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return <Candle out={ramp(t, c("Then blow it out"), 1.2)} ask={(t - c("North, east, south, west")) / 0.7} />;
};
const NowArt: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return <Now on={ramp(t, c("Listen to the clock"), 0.6)} split={ramp(t, c("splits again into what is gone"), 1)} />;
};
const SpaceArt: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return <Space box={ramp(t, c("is there space as a container"), 0.8)} gone={ramp(t, c("Without objects there is no distance"), 1.6)} />;
};
const AppleArt: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const toss = ((t - c("Toss an apple")) / 1.8);
  return <Apple toss={toss < 0 ? 0 : toss % 2 > 1 ? 2 - (toss % 2) : toss % 2}
    fan={ramp(t, c("Where exactly is it? The red"), 1.6)} ghost={ramp(t, c("Strip away the colour"), 1.2)} />;
};
const MeetArt: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return <Meet on={ramp(t, c("Think of yesterday and today"), 0.6)} carry={ramp(t, c("Did something carry over"), 0.8)}
    cut={ramp(t, c("Or was nothing carried at all"), 0.8)} />;
};
const StepsArt: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const s = [c("After the questioning"), c("If it truly reaches us"), c("Then does the default logic"), c("If not, how should it be understood"),
    c("What will the taste be like")].map((a) => ramp(t, a, 0.7));
  return <Steps s={s} loop={ramp(t, c("We go through a looping process"), 0.8)} end={ramp(t, c("Then naturalness, effortlessness"), 1)} />;
};

// ---------------------------------------------------------------- scenes as data
// An item: [cue, kind, text]. kinds: t title (serif), w chalk, d dim, k gold chip, c teal chip, v violet chip,
// r rose, g green, x struck (dim chip struck 1.4 s after its cue), h hidden (a cue for the art only).
type Kind = "t" | "w" | "d" | "k" | "c" | "v" | "r" | "g" | "x" | "h";
type Item = [string, Kind, string];
type Art = { at?: string; node: React.ReactNode; x?: number; y?: number };
type Sc = { mood: keyof typeof M; items: Item[]; art?: Art };
const M = {
  bell: { a: "rgba(160,110,50,0.44)", b: "rgba(60,50,110,0.44)", c: "rgba(40,90,110,0.32)" },
  open: { a: "rgba(40,60,120,0.5)", b: "rgba(90,60,140,0.42)", c: "rgba(40,90,110,0.32)" },
  ask: { a: "rgba(40,60,110,0.5)", b: "rgba(90,60,140,0.42)", c: "rgba(40,90,110,0.32)" },
  flame: { a: "rgba(150,90,40,0.44)", b: "rgba(80,40,90,0.42)", c: "rgba(60,60,110,0.32)" },
  time: { a: "rgba(60,110,120,0.46)", b: "rgba(70,60,130,0.42)", c: "rgba(40,90,110,0.32)" },
  stop: { a: "rgba(30,50,90,0.55)", b: "rgba(60,50,110,0.42)", c: "rgba(40,70,100,0.32)" },
  ans: { a: "rgba(110,60,140,0.44)", b: "rgba(50,70,120,0.44)", c: "rgba(140,90,110,0.3)" },
  taste: { a: "rgba(60,110,80,0.46)", b: "rgba(150,120,60,0.34)", c: "rgba(40,80,100,0.32)" },
  close: { a: "rgba(30,50,90,0.55)", b: "rgba(80,60,130,0.42)", c: "rgba(40,100,110,0.32)" },
};
const SCENES: Sc[] = [
  { mood: "bell", art: { node: <BellArt look={false} />, x: 520, y: 470 }, items: [
    ["Strike a bell", "t", "strike a bell"],
    ["Now tell me: where is the sound", "w", "where is the sound?"],
  ] },
  { mood: "open", items: [
    ["notes by John Tan, known as Thusness", "k", "After Anatta · notes by John Tan (Thusness)"],
  ] },
  { mood: "ask", items: [
    ["Many people laugh off", "t", "Why Nāgārjuna freezes the modern mind"],
    ["We simply don't think this way", "d", "“we simply don't think this way”"],
    ["try seven questions", "k", "try seven questions"],
    ["Do each one now, not in your head", "c", "do each one now"],
    ["Answer with what is here", "g", "answer with what is here"],
  ] },
  { mood: "bell", art: { node: <BellArt />, x: 520, y: 470 }, items: [
    ["The first question. Hit a bell", "t", "1 · hit a bell"],
    ["Obviously the sound is somewhere", "d", "obviously: in the bell, in the room"],
    ["So where exactly is it", "w", "where exactly?"],
    ["Is it found", "k", "is the mind found?"],
    ["Where does it go, as it fades", "c", "where does it go, as it fades?"],
  ] },
  { mood: "ask", art: { node: <HeadArt />, x: 520, y: 440 }, items: [
    ["The second question. Find a thought", "t", "2 · find a thought"],
    ["Obviously the thought is in the head", "d", "obviously: in the head"],
    ["Is thought really in the head", "w", "is it really in the head?"],
    ["is thought without our head", "k", "then is thought without our head?"],
  ] },
  { mood: "flame", art: { node: <CandleArt />, x: 520, y: 470 }, items: [
    ["The third question. Light a match", "t", "3 · blow out a flame"],
    ["Obviously the flame was there", "d", "obviously: it was there, now it's gone"],
    ["Gone where", "w", "gone where?"],
    ["what was it that became nothing", "k", "what became nothing?"],
    ["was it one flame all along", "c", "one flame, or new each instant?"],
  ] },
  { mood: "time", art: { node: <NowArt />, x: 520, y: 450 }, items: [
    ["The fourth question", "t", "4 · find the present moment"],
    ["Obviously time is flowing", "d", "obviously: time flows"],
    ["Does it arise, or cease", "w", "does it arise, or cease?"],
    ["If the moment stays even an instant", "c", "if it stays: it splits again"],
    ["If it does not stay at all", "k", "if it doesn't: when is it ever there?"],
  ] },
  { mood: "ask", art: { node: <SpaceArt />, x: 520, y: 450 }, items: [
    ["The fifth question", "t", "5 · find the space"],
    ["Space is never met on its own", "w", "never met on its own"],
    ["The gap a car needs to park", "d", "room to move · the gap a car needs"],
    ["Without what is located in space", "k", "without what is in it, is there space?"],
  ] },
  { mood: "bell", art: { node: <AppleArt />, x: 520, y: 470 }, items: [
    ["The sixth question", "t", "6 · toss an apple"],
    ["Obviously one solid apple", "d", "obviously: one solid apple"],
    ["Is the apple one thing, or many appearings", "w", "one thing, or many appearings?"],
    ["what makes them one apple", "c", "what makes them one?"],
    ["holding them as its own", "k", "an apple behind them all? look"],
  ] },
  { mood: "time", art: { node: <MeetArt />, x: 520, y: 460 }, items: [
    ["The seventh question", "t", "7 · neither carried nor cut"],
    ["Obviously the past leads into the present", "d", "obviously: cause leads to effect"],
    ["Then what crossed, and where is it now", "w", "carried? what crossed?"],
    ["why does the match light", "r", "cut off? then why does it light?"],
    ["Then how can cause and effect ever meet", "k", "how can they ever meet?"],
  ] },
  { mood: "ask", art: { node: <BellArt look={false} />, x: 520, y: 470 }, items: [
    ["And one more", "t", "who hears?"],
    ["Obviously someone is hearing it", "d", "obviously: you, behind the ears"],
    ["Is the hearer the hearing", "w", "the hearing? then no one hears"],
    ["Is the hearer apart from the hearing", "w", "apart? then what does it hear with?"],
    ["What is there", "k", "look right there: what is there?"],
  ] },
  { mood: "stop", items: [
    ["Now turn it on yourself", "t", "turn it on yourself"],
    ["No holder behind the hearing", "x", "a holder behind the hearing"],
    ["Vivid, reliable, and as unfindable", "c", "vivid · reliable · unfindable"],
    ["Does that sound scary, or free", "k", "scary, or free?"],
    ["Don't argue with it", "d", "notice which comes first"],
  ] },
  { mood: "stop", items: [
    ["Look at what the questions showed", "t", "what the questions showed"],
    ["a coming or a going", "w", "no coming or going · no here or there"],
    ["It is not objectively given out there", "x", "objectively given, out there"],
    ["subjectively imagined or constructed in here", "x", "imagined or constructed, in here"],
    ["Are we even aware that we do", "k", "why do we think this way?"],
  ] },
  { mood: "stop", items: [
    ["Notice what happened each time", "t", "where the mind stops"],
    ["It tried, it does", "d", "it does · it doesn't · both · neither"],
    ["Then it stopped", "w", "then it stopped"],
    ["Stay there", "k", "stay there"],
    ["If you like, pause here", "c", "pause here: a real bell, a real flame, a day or a week"],
  ] },
  { mood: "ans", items: [
    ["Here is what the questions were asking", "t", "the eight extremes"],
    ["That is coming and going", "x", "coming · going"],
    ["That is arising and ceasing", "x", "arising · ceasing"],
    ["That is permanence and annihilation", "x", "permanence · annihilation"],
    ["That is the same and the different", "x", "one · many"],
  ] },
  { mood: "ans", items: [
    ["Why did the mind stop", "t", "why the mind stopped"],
    ["It is our own habit, caught in the act", "k", "our own habit, caught in the act"],
    ["first sets up an it", "r", "first: set up an “it”"],
    ["and then asks where it came from", "d", "then: where from? where to? one or many?"],
    ["We name past, present and future", "w", "the lines → taken as standing on their own"],
    ["We attach every action to a self", "w", "I hear · I strike · I throw → a self"],
    ["it can take decades to notice", "d", "it can take decades to notice"],
  ] },
  { mood: "bell", art: { node: <BellArt look={false} />, x: 520, y: 470 }, items: [
    ["Nothing here denies the sound", "t", "nothing is denied"],
    ["Only the it behind them", "k", "only the “it” behind: not found"],
    ["Strike the bell once more", "w", "it comes from nowhere, goes nowhere"],
    ["Not even nowhere", "d", "not even nowhere"],
    ["Yet it rings, clearly", "g", "yet it rings, clearly"],
  ] },
  { mood: "ans", items: [
    ["opens his great work by bowing to exactly this", "t", "the homage of the Middle Way"],
    ["Dependent arising", "k", "dependent arising"],
    ["Without ceasing, without arising", "c", "without ceasing · without arising"],
    ["Without annihilation, without permanence", "c", "without annihilation · without permanence"],
    ["Not one thing, and not many", "c", "not one · not many"],
    ["Without coming, and without going", "c", "without coming · without going"],
    ["What is not normal is our way of asking", "g", "what is not normal is our way of asking"],
  ] },
  { mood: "time", art: { node: <MeetArt />, x: 520, y: 460 }, items: [
    ["So how can cause and effect meet", "t", "how can cause and effect meet?"],
    ["The they", "r", "look at the “they”"],
    ["But there is no they to be gone", "x", "a “they” to be gone"],
    ["as long and short are", "k", "designated in dependence, as long and short are"],
  ] },
  { mood: "ans", items: [
    ["The substantialist also says nothing is really gone", "t", "two answers"],
    ["The stuff remains", "d", "the substantialist: the stuff remains underneath"],
    ["The view here keeps nothing underneath", "k", "here: nothing underneath"],
    ["It has nothing left to stand on", "w", "the question has nothing to stand on"],
    ["The seed still gives the sprout", "g", "the seed still gives the sprout"],
    ["Karma still ripens", "g", "karma still ripens"],
  ] },
  { mood: "taste", items: [
    ["And if fear came up", "t", "scary, or free"],
    ["An it that could be cut off", "x", "an “it” that could be cut off"],
    ["Nothing that was there is lost", "w", "nothing that was there is lost"],
    ["The hearing is centreless", "c", "centreless · effortless · seamless · intimate"],
    ["No doer, grinding away", "d", "no one holding court · no doer grinding away"],
  ] },
  { mood: "close", art: { node: <StepsArt />, x: 560, y: 470 }, items: [
    ["After the questioning", "t", "after the questions"],
    ["But it never reached us", "d", "heard many times, never reached us"],
    ["our mind will open up", "k", "vividly appearing, yet not found"],
    ["Neither the object, nor the characteristic", "d", "neither the object, nor what defines it"],
    ["Then does the default logic", "w", "does the default logic still apply?"],
    ["What will the taste be like", "c", "what will the taste be like?"],
    ["Until the inherent habit is sufficiently loosened", "r", "the inherent habit loosens, and is replaced"],
    ["Then naturalness, effortlessness", "g", "naturalness · effortlessness · openness"],
  ] },
  { mood: "bell", art: { node: <BellArt look={false} />, x: 960, y: 470 }, items: [
    ["Let it ring", "h", ""],
  ] },
];
// Phrases used only by the arts, merged into the list in narration order.
const ART_PHRASES = ["In the bronze", "In the air", "In the ear", "look in the mind", "Behind the eyes", "Between the ears",
  "Among the cells", "Is it found anywhere in there", "Then blow it out", "North, east, south, west", "Listen to the clock",
  "splits again into what is gone", "is there space as a container", "Without objects there is no distance", "Toss an apple",
  "Where exactly is it? The red", "Strip away the colour", "Think of yesterday and today", "Did something carry over",
  "Or was nothing carried at all", "If it truly reaches us", "If not, how should it be understood",
  "We go through a looping process"];
// Every cue (scenes and arts), in narration order: the cue finder searches forward from the last match.
export const PHRASES: string[] = [
  "Strike a bell",
  "Now tell me: where is the sound",
  "notes by John Tan, known as Thusness",
  "Many people laugh off",
  "We simply don't think this way",
  "try seven questions",
  "Do each one now, not in your head",
  "Answer with what is here",
  "The first question. Hit a bell",
  "Obviously the sound is somewhere",
  "So where exactly is it",
  "In the bronze",
  "In the air",
  "In the ear",
  "look in the mind",
  "Is it found",
  "Where does it go, as it fades",
  "The second question. Find a thought",
  "Obviously the thought is in the head",
  "Is thought really in the head",
  "Behind the eyes",
  "Between the ears",
  "Among the cells",
  "Is it found anywhere in there",
  "is thought without our head",
  "The third question. Light a match",
  "Then blow it out",
  "Obviously the flame was there",
  "Gone where",
  "North, east, south, west",
  "what was it that became nothing",
  "was it one flame all along",
  "The fourth question",
  "Listen to the clock",
  "Obviously time is flowing",
  "Does it arise, or cease",
  "If the moment stays even an instant",
  "splits again into what is gone",
  "If it does not stay at all",
  "The fifth question",
  "is there space as a container",
  "Space is never met on its own",
  "The gap a car needs to park",
  "Without objects there is no distance",
  "Without what is located in space",
  "The sixth question",
  "Toss an apple",
  "Obviously one solid apple",
  "Where exactly is it? The red",
  "Is the apple one thing, or many appearings",
  "what makes them one apple",
  "holding them as its own",
  "Strip away the colour",
  "The seventh question",
  "Think of yesterday and today",
  "Obviously the past leads into the present",
  "Did something carry over",
  "Then what crossed, and where is it now",
  "Or was nothing carried at all",
  "why does the match light",
  "Then how can cause and effect ever meet",
  "And one more",
  "Obviously someone is hearing it",
  "Is the hearer the hearing",
  "Is the hearer apart from the hearing",
  "What is there",
  "Now turn it on yourself",
  "No holder behind the hearing",
  "Vivid, reliable, and as unfindable",
  "Does that sound scary, or free",
  "Don't argue with it",
  "Look at what the questions showed",
  "a coming or a going",
  "It is not objectively given out there",
  "subjectively imagined or constructed in here",
  "Are we even aware that we do",
  "Notice what happened each time",
  "It tried, it does",
  "Then it stopped",
  "Stay there",
  "If you like, pause here",
  "Here is what the questions were asking",
  "That is coming and going",
  "That is arising and ceasing",
  "That is permanence and annihilation",
  "That is the same and the different",
  "Why did the mind stop",
  "It is our own habit, caught in the act",
  "first sets up an it",
  "and then asks where it came from",
  "We name past, present and future",
  "We attach every action to a self",
  "it can take decades to notice",
  "Nothing here denies the sound",
  "Only the it behind them",
  "Strike the bell once more",
  "Not even nowhere",
  "Yet it rings, clearly",
  "opens his great work by bowing to exactly this",
  "Dependent arising",
  "Without ceasing, without arising",
  "Without annihilation, without permanence",
  "Not one thing, and not many",
  "Without coming, and without going",
  "What is not normal is our way of asking",
  "So how can cause and effect meet",
  "The they",
  "But there is no they to be gone",
  "as long and short are",
  "The substantialist also says nothing is really gone",
  "The stuff remains",
  "The view here keeps nothing underneath",
  "It has nothing left to stand on",
  "The seed still gives the sprout",
  "Karma still ripens",
  "And if fear came up",
  "An it that could be cut off",
  "Nothing that was there is lost",
  "The hearing is centreless",
  "No doer, grinding away",
  "After the questioning",
  "But it never reached us",
  "If it truly reaches us",
  "our mind will open up",
  "Neither the object, nor the characteristic",
  "Then does the default logic",
  "If not, how should it be understood",
  "What will the taste be like",
  "We go through a looping process",
  "Until the inherent habit is sufficiently loosened",
  "Then naturalness, effortlessness",
  "Let it ring",
];
void ART_PHRASES;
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
  const x = art ? 1340 : 960;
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
