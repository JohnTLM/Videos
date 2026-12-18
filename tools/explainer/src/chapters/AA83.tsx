// After Anatta video: Decoding Anatta, Part 2: Where Is the Going? (AA83). The four sections added to Decoding Anatta
// and MMK Chapter 3 on 2026-12-18: seen, heard, sensed, known; where is the going?; seeing does not see itself;
// where the chain loosens.
// (Script: new-documents/after-anatta/aa83-where-is-the-going-script.md; owner, 18 Dec 2026: "Yes, go ahead with the video".)
// Stance: nothing is denied. People walk, clocks tell the time, the seen is vivid; only a third "present" stretch, a seer
// behind the seeing and a Now as container are looked for and not found. No ground is drawn behind appearing.
// Cue phrases avoid respelled words (anatta, Bāhiya) and hyphenated words.
import React from "react";
import { AbsoluteFill } from "remotion";
import { At, Background, Bokeh, CHALK, DIM, GOLD, GREEN, ICE, Mood, ROSE, Scene, TEAL, VIOLET, WARM, ramp, useCue, useT } from "../lib";
import { K, SK, Wd } from "./aa72/common";

const T: React.FC<{ x: number; y: number; c?: string; s?: number; o?: number; children: React.ReactNode }> = ({ x, y, c = DIM, s = 28, o = 1, children }) =>
  <text x={x} y={y} fill={c} fontSize={s} fontFamily="SourceSans" textAnchor="middle" opacity={o}>{children}</text>;

// ---------------------------------------------------------------- drawings
/** A path: travelled behind the foot, not yet travelled ahead, and a "now" stretch looked for between them. */
const Path: React.FC<{ l: string; r: string; tr: number; ny: number; mid: number; split: number; none: number; foot?: boolean }> =
  ({ l, r, tr, ny, mid, split, none, foot = false }) => {
    const { t } = useT();
    const w = 120 * (1 - none);
    return (
      <svg width={760} height={420} viewBox="-380 -210 760 420" style={{ overflow: "visible" }}>
        <line x1={-340} y1={40} x2={-w / 2 - 4} y2={40} stroke={TEAL} strokeWidth={14} strokeLinecap="round" opacity={tr} />
        <line x1={w / 2 + 4} y1={40} x2={340} y2={40} stroke={DIM} strokeWidth={14} strokeLinecap="round" strokeDasharray="22 16" opacity={ny} />
        <T x={-200} y={110} c={TEAL} o={tr}>{l}</T>
        <T x={200} y={110} c={DIM} o={ny}>{r}</T>
        <g opacity={mid}>
          <rect x={-w / 2} y={22} width={w / 2} height={36} fill={split > 0 ? TEAL : GOLD} opacity={0.35 + 0.45 * split} />
          <rect x={0} y={22} width={w / 2} height={36} fill={split > 0 ? DIM : GOLD} opacity={0.35 + 0.45 * split} />
          <line x1={0} y1={8} x2={0} y2={72} stroke={CHALK} strokeWidth={3} strokeDasharray="6 6" opacity={split} />
          <T x={0} y={-30} c={GOLD} s={32}>{none > 0.5 ? "?" : "now?"}</T>
          <circle cx={0} cy={40} r={70 + 5 * Math.sin(t * 4)} fill="none" stroke={ICE} strokeWidth={3} strokeDasharray="8 8" opacity={0.6} />
        </g>
        {foot ? <path d="M -30 -10 q 0 -50 26 -60 q 26 0 26 26 q 0 18 -14 34 Z" fill="rgba(241,236,224,0.12)" stroke={CHALK} strokeWidth={4}
          transform="translate(0 -70)" opacity={1 - mid * 0.6} /> : null}
      </svg>
    );
  };

/** The four lines to Bāhiya: seen, heard, sensed, cognised, and no one in the middle. */
const Four: React.FC<{ s: number[]; mid: number }> = ({ s, mid }) => {
  const { t } = useT();
  const pts: [number, number, string, string][] = [[-170, -150, "seen", ICE], [170, -150, "heard", TEAL], [-170, 150, "sensed", GREEN], [170, 150, "cognised", VIOLET]];
  return (
    <svg width={620} height={620} viewBox="-310 -310 620 620" style={{ overflow: "visible" }}>
      {pts.map(([x, y, w, c], i) => (
        <g key={i} opacity={s[i]}>
          <circle cx={x} cy={y} r={84} fill="rgba(10,12,30,0.5)" stroke={c} strokeWidth={4} />
          <T x={x} y={y + 10} c={c} s={32}>{w}</T>
        </g>
      ))}
      <g opacity={mid}>
        <circle cx={0} cy={0} r={46 + 4 * Math.sin(t * 3)} fill="none" stroke={DIM} strokeWidth={3} strokeDasharray="8 8" />
        <T x={0} y={8}>no one</T>
      </g>
    </svg>
  );
};

/** Two watches: hands anywhere, then aligned to 3:00 and linked; the link is the whole basis of that "now". */
const Watches: React.FC<{ on: number; align: number; link: number; gone: number }> = ({ on, align, link, gone }) => {
  const watch = (x: number, h0: number, m0: number) => {
    const h = h0 + (90 - h0) * align, m = m0 + (0 - m0) * align;
    const hand = (a: number, len: number, wd: number) => {
      const r = ((a - 90) * Math.PI) / 180;
      return <line x1={x} y1={0} x2={x + len * Math.cos(r)} y2={len * Math.sin(r)} stroke={CHALK} strokeWidth={wd} strokeLinecap="round" />;
    };
    return (
      <g>
        <circle cx={x} cy={0} r={110} fill="rgba(10,12,30,0.5)" stroke={GOLD} strokeWidth={5} />
        {[0, 90, 180, 270].map((a) => {
          const r = ((a - 90) * Math.PI) / 180;
          return <circle key={a} cx={x + 92 * Math.cos(r)} cy={92 * Math.sin(r)} r={5} fill={GOLD} />;
        })}
        {hand(h, 60, 8)}
        {hand(m, 90, 5)}
      </g>
    );
  };
  return (
    <svg width={680} height={440} viewBox="-340 -200 680 440" style={{ overflow: "visible" }} opacity={on}>
      {watch(-170, 210, 140)}
      {watch(170, 20, 250)}
      <T x={-170} y={160}>yours</T>
      <T x={170} y={160}>mine</T>
      <g opacity={link * (1 - 0.8 * gone)}>
        <path d="M -60 -40 Q 0 -120 60 -40" fill="none" stroke={TEAL} strokeWidth={4} strokeDasharray={gone > 0.3 ? "8 10" : undefined} />
        <T x={0} y={-120} c={TEAL} s={30}>3:00 · we meet</T>
      </g>
      <T x={0} y={220} c={WARM} o={gone}>without the aligning: nothing to stand on</T>
    </svg>
  );
};

/** The five aggregates, and a "self" looked for over and apart from them. */
const Aggs: React.FC<{ s: number; find: number }> = ({ s, find }) => {
  const names = ["form", "feeling", "perception", "formations", "consciousness"];
  const cols = [ROSE, GOLD, TEAL, VIOLET, ICE];
  return (
    <svg width={760} height={420} viewBox="-380 -200 760 420" style={{ overflow: "visible" }}>
      {names.map((n, i) => (
        <g key={i} opacity={ramp(s * 5, i, 0.8)}>
          <rect x={-370 + i * 150} y={20} width={140} height={80} rx={12} fill="rgba(10,12,30,0.55)" stroke={cols[i]} strokeWidth={3} />
          <T x={-300 + i * 150} y={68} c={cols[i]} s={n.length > 10 ? 20 : 24}>{n}</T>
        </g>
      ))}
      <g opacity={s}>
        <rect x={-110} y={-150} width={220} height={80} rx={14} fill="none" stroke={DIM} strokeWidth={3} strokeDasharray="10 10" opacity={1 - 0.7 * find} />
        <T x={0} y={-100} c={find > 0.5 ? GOLD : DIM} s={30}>{find > 0.5 ? "“self”: a name" : "self?"}</T>
        <line x1={0} y1={-70} x2={0} y2={14} stroke={DIM} strokeWidth={2} strokeDasharray="4 6" />
      </g>
      <T x={0} y={170} c={GOLD} o={find}>apart from the basis, nothing more</T>
    </svg>
  );
};

/** Two clocks synchronised by a light signal sent back and forth; a moving pair reads differently. */
const Light: React.FC<{ on: number; sig: number; move: number }> = ({ on, sig, move }) => {
  const { t } = useT();
  const ph = (t * 0.6) % 2, px = -200 + 400 * (ph < 1 ? ph : 2 - ph);
  const clock = (x: number, y: number, c: string, a: number) => {
    const r = ((a - 90) * Math.PI) / 180;
    return (
      <g>
        <circle cx={x} cy={y} r={60} fill="rgba(10,12,30,0.5)" stroke={c} strokeWidth={4} />
        <line x1={x} y1={y} x2={x + 46 * Math.cos(r)} y2={y + 46 * Math.sin(r)} stroke={CHALK} strokeWidth={5} strokeLinecap="round" />
      </g>
    );
  };
  return (
    <svg width={680} height={480} viewBox="-340 -220 680 480" style={{ overflow: "visible" }} opacity={on}>
      {clock(-260, -80, GOLD, 0)}
      {clock(260, -80, GOLD, 0)}
      <g opacity={sig}>
        <line x1={-200} y1={-80} x2={200} y2={-80} stroke={ICE} strokeWidth={2} strokeDasharray="6 8" />
        <circle cx={px} cy={-80} r={10} fill={ICE} />
        <T x={0} y={-120} c={ICE}>light signal, there and back</T>
      </g>
      <g opacity={move}>
        {clock(-260, 130, VIOLET, 0)}
        {clock(260, 130, VIOLET, 40)}
        <path d="M -340 210 h 80 m -14 -10 l 14 10 l -14 10" fill="none" stroke={VIOLET} strokeWidth={3} />
        <T x={0} y={140} c={VIOLET}>moving: a different “same time”</T>
      </g>
    </svg>
  );
};

/** A Now taken as a container: a dashed box with appearances inside; the box goes, the appearances stay. */
const Container: React.FC<{ on: number; gone: number }> = ({ on, gone }) => {
  const { t } = useT();
  const dots: [number, number, string][] = [[-120, -40, ROSE], [60, -80, TEAL], [130, 60, GOLD], [-60, 90, VIOLET], [10, 10, ICE]];
  return (
    <svg width={560} height={480} viewBox="-280 -220 560 480" style={{ overflow: "visible" }} opacity={on}>
      <rect x={-220} y={-170} width={440} height={340} rx={16} fill="none" stroke={DIM} strokeWidth={5} strokeDasharray="14 10" opacity={1 - 0.9 * gone} />
      <T x={0} y={-190} c={GOLD} s={34} o={1 - gone}>Now</T>
      {dots.map(([x, y, c], i) => <circle key={i} cx={x + 8 * Math.sin(t + i)} cy={y + 8 * Math.cos(t * 0.8 + i)} r={22} fill={c} opacity={0.7} />)}
      <T x={0} y={230} c={GREEN} o={gone}>nothing left over to be the container</T>
    </svg>
  );
};

/** Eye, light, object and attention meet: seeing shows only there, not as the eye's own power. */
const Meet: React.FC<{ own: number; meet: number }> = ({ own, meet }) => {
  const { t } = useT();
  const pts: [number, number, string, string][] = [[-230, -150, "eye", ICE], [230, -150, "light", GOLD], [-230, 150, "object", ROSE], [230, 150, "attention", VIOLET]];
  return (
    <svg width={640} height={560} viewBox="-320 -280 640 560" style={{ overflow: "visible" }}>
      {pts.map(([x, y, w, c], i) => (
        <g key={i}>
          <line x1={x * (0.3 + 0.7 * (1 - meet))} y1={y * (0.3 + 0.7 * (1 - meet))} x2={0} y2={0} stroke={c} strokeWidth={3} opacity={meet * 0.7} />
          <circle cx={x} cy={y} r={58} fill="rgba(10,12,30,0.55)" stroke={c} strokeWidth={4} />
          <T x={x} y={y + 9} c={c} s={w.length > 7 ? 24 : 28}>{w}</T>
        </g>
      ))}
      <g opacity={own * (1 - meet)}>
        <circle cx={-230} cy={-150} r={84} fill="none" stroke={DIM} strokeWidth={3} strokeDasharray="8 8" />
        <T x={-230} y={-250}>its own power?</T>
      </g>
      <g opacity={meet}>
        <circle cx={0} cy={0} r={70 + 6 * Math.sin(t * 3)} fill="rgba(228,194,122,0.16)" stroke={GOLD} strokeWidth={4} />
        <T x={0} y={10} c={GOLD} s={32}>seeing</T>
      </g>
    </svg>
  );
};

/** A log: burnt on one side, not yet burnt on the other, and "being burnt" looked for in between. */
const Fire: React.FC<{ on: number; a: number; b: number; q: number }> = ({ on, a, b, q }) => {
  const { t } = useT();
  return (
    <svg width={680} height={440} viewBox="-340 -220 680 440" style={{ overflow: "visible" }} opacity={on}>
      <rect x={-300} y={20} width={290} height={70} rx={30} fill="rgba(164,158,144,0.35)" stroke={DIM} strokeWidth={3} />
      <rect x={10} y={20} width={290} height={70} rx={30} fill="rgba(150,100,60,0.45)" stroke={WARM} strokeWidth={3} />
      <path d={`M 0 ${-90 - 8 * Math.sin(t * 7)} C 40 -30 34 10 0 24 C -34 10 -40 -30 0 ${-90 - 8 * Math.sin(t * 7)} Z`} fill={GOLD} opacity={0.85} />
      <T x={-155} y={140} o={a}>already burnt: over</T>
      <T x={155} y={140} c={WARM} o={b}>not yet burnt: not begun</T>
      <g opacity={q}>
        <circle cx={0} cy={55} r={60} fill="none" stroke={ICE} strokeWidth={3} strokeDasharray="8 8" />
        <T x={0} y={200} c={ICE} s={30}>“being burnt”? not found</T>
      </g>
    </svg>
  );
};

/** The chain: eye consciousness, contact, feeling, craving, grasping; it loosens when no link stands by itself. */
const Chain: React.FC<{ s: number[]; loose: number }> = ({ s, loose }) => {
  const { t } = useT();
  const names = ["eye consciousness", "contact", "feeling", "craving", "grasping"];
  const cols = [ICE, TEAL, GOLD, ROSE, WARM];
  return (
    <svg width={560} height={680} viewBox="-280 -40 560 680" style={{ overflow: "visible" }}>
      {names.map((n, i) => {
        const y = i * 125 + loose * (i - 2) * 14;
        const x = loose * 26 * Math.sin(t * 1.3 + i);
        return (
          <g key={i} opacity={s[i]}>
            {i ? <line x1={x} y1={y - 57} x2={x} y2={y - 4} stroke={DIM} strokeWidth={4} strokeDasharray={loose > 0.3 ? "6 8" : undefined} /> : null}
            <rect x={x - 180} y={y} width={360} height={66} rx={33} fill="rgba(10,12,30,0.55)" stroke={cols[i]} strokeWidth={4}
              strokeDasharray={loose > 0.3 ? "12 8" : undefined} />
            <T x={x} y={y + 43} c={cols[i]} s={30}>{n}</T>
          </g>
        );
      })}
    </svg>
  );
};

// ---------------------------------------------------------------- arts with timing
const PathOpen: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return <Path l="already crossed" r="not yet crossed" tr={ramp(t, c("Behind your foot is the floor"), 0.8)} ny={ramp(t, c("Ahead of it is the floor"), 0.8)}
    mid={ramp(t, c("Now find the floor you are crossing"), 0.8)} split={0} none={0} />;
};
const PathTest: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return <Path l="gone over" r="not gone over" tr={ramp(t, c("What has been gone over is not being gone over"), 0.8)}
    ny={ramp(t, c("What has not been gone over"), 0.8)} mid={ramp(t, c("there is no being gone over"), 0.8)} split={0} none={0} foot={false} />;
};
const PathLook: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return <Path l="travelled" r="not yet travelled" tr={1} ny={1} mid={1} split={ramp(t, c("Part of it is already behind the foot"), 1)}
    none={ramp(t, c("If it has no length at all"), 1.2)} foot={false} />;
};
const PathSeen: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return <Path l="seen" r="yet to be seen" tr={1} ny={1} mid={ramp(t, c("Look for a seeing going on now"), 0.8)} split={0}
    none={ramp(t, c("There is none"), 1)} foot={false} />;
};
const PathEnd: React.FC = () => <Path l="travelled" r="not yet travelled" tr={1} ny={1} mid={0} split={0} none={1} foot={false} />;
const FourArt: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const s = [c("In the seen, just the seen"), c("In the heard, just the heard"), c("In the sensed, just the sensed"),
    c("In the cognised, just the cognised")].map((a) => ramp(t, a, 0.6));
  return <Four s={s} mid={ramp(t, c("The heard and the sensed"), 1)} />;
};
const NowArt: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return <Path l="past" r="future" tr={1} ny={1} mid={1} split={ramp(t, c("If the present has a duration"), 1)}
    none={ramp(t, c("A present without a duration does not exist"), 1.2)} foot={false} />;
};
const WatchArt: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return <Watches on={ramp(t, c("But the clock still tells the time"), 0.6)} align={ramp(t, c("We align our watches"), 1.6)}
    link={ramp(t, c("so that your arriving and mine meet"), 0.8)} gone={ramp(t, c("Take it away"), 1)} />;
};
const AggArt: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return <Aggs s={ramp(t, c("form, feeling, perception, formations and consciousness"), 3)} find={ramp(t, c("Apart from the basis, nothing more is found"), 1)} />;
};
const LightArt: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return <Light on={ramp(t, c("Physics came to the same place"), 0.6)} sig={ramp(t, c("synchronising clocks with light signals"), 0.8)}
    move={ramp(t, c("Observers moving differently"), 0.8)} />;
};
const ContainerArt: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return <Container on={ramp(t, c("inside a Now taken as a container"), 0.8)} gone={ramp(t, c("nothing is left over to be the container"), 1.4)} />;
};
const MeetArt: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return <Meet own={ramp(t, c("a power it carries about inside it"), 0.8)} meet={ramp(t, c("where eye, light, object and attention meet"), 1.4)} />;
};
const FireArt: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return <Fire on={ramp(t, c("The opponent offers an example"), 0.6)} a={ramp(t, c("Look for the burning"), 0.8)}
    b={ramp(t, c("In what is not yet burnt"), 0.8)} q={ramp(t, c("no being burnt is found"), 0.8)} />;
};
const ChainArt: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const s = [c("leads to contact"), c("leads to contact"), c("Contact leads to feeling"), c("Feeling leads to craving"),
    c("And craving leads to grasping")].map((a, i) => ramp(t, a + (i === 1 ? 0.8 : 0), 0.6));
  return <Chain s={s} loose={ramp(t, c("the chain has no first link"), 1.5)} />;
};

// ---------------------------------------------------------------- scenes as data
// An item: [cue, kind, text]. kinds: t title (serif), w chalk, d dim, k gold chip, c teal chip, v violet chip,
// r rose, g green, x struck (dim chip struck 1.4 s after its cue), h hidden (a cue for the art only).
type Kind = "t" | "w" | "d" | "k" | "c" | "v" | "r" | "g" | "x" | "h";
type Item = [string, Kind, string];
type Art = { at?: string; node: React.ReactNode; x?: number; y?: number };
type Sc = { mood: keyof typeof M; items: Item[]; art?: Art };
const M = {
  path: { a: "rgba(40,90,110,0.46)", b: "rgba(70,60,130,0.42)", c: "rgba(40,90,110,0.32)" },
  open: { a: "rgba(40,60,120,0.5)", b: "rgba(90,60,140,0.42)", c: "rgba(40,90,110,0.32)" },
  ask: { a: "rgba(40,60,110,0.5)", b: "rgba(90,60,140,0.42)", c: "rgba(40,90,110,0.32)" },
  sense: { a: "rgba(60,110,80,0.46)", b: "rgba(60,80,130,0.40)", c: "rgba(40,80,100,0.32)" },
  time: { a: "rgba(60,110,120,0.46)", b: "rgba(70,60,130,0.42)", c: "rgba(40,90,110,0.32)" },
  self: { a: "rgba(110,60,140,0.44)", b: "rgba(50,70,120,0.44)", c: "rgba(140,90,110,0.3)" },
  flame: { a: "rgba(150,90,40,0.44)", b: "rgba(80,40,90,0.42)", c: "rgba(60,60,110,0.32)" },
  taste: { a: "rgba(60,110,80,0.46)", b: "rgba(150,120,60,0.34)", c: "rgba(40,80,100,0.32)" },
  close: { a: "rgba(30,50,90,0.55)", b: "rgba(80,60,130,0.42)", c: "rgba(40,100,110,0.32)" },
};
const SCENES: Sc[] = [
  { mood: "path", art: { node: <PathOpen />, x: 560, y: 470 }, items: [
    ["Walk across a room", "t", "walk across a room"],
    ["Behind your foot is the floor", "d", "behind: already crossed"],
    ["Ahead of it is the floor", "d", "ahead: not yet crossed"],
    ["Now find the floor you are crossing", "w", "find the floor you are crossing now"],
  ] },
  { mood: "path", art: { node: <PathOpen />, x: 560, y: 470 }, items: [
    ["asked this nearly two thousand years ago", "t", "nearly two thousand years ago"],
    ["Apart from the path already travelled", "w", "apart from the travelled and the not yet travelled"],
    ["there is no path that is presently being travelled", "k", "no path presently being travelled"],
  ] },
  { mood: "open", items: [
    ["notes by John Tan, known as Thusness", "k", "After Anatta · notes by John Tan (Thusness)"],
  ] },
  { mood: "ask", items: [
    ["In the first part of this talk", "t", "Decoding Anatta, part 2"],
    ["in the seen, there will be just the seen", "w", "the Buddha: in the seen, just the seen"],
    ["without a seer, there is no seen", "c", "Nāgārjuna: without a seer, no seen"],
    ["They seem to contradict each other", "x", "a contradiction"],
    ["One is the direct insight", "g", "the direct insight · its logic"],
  ] },
  { mood: "sense", art: { node: <FourArt />, x: 540, y: 460 }, items: [
    ["The teaching to", "t", "not only seeing"],
    ["Teach me now", "d", "“life is uncertain: teach me now”"],
    ["In the seen, just the seen", "w", "four lines"],
    ["In the cognised, just the cognised", "k", "in the cognised, just the cognised"],
  ] },
  { mood: "sense", art: { node: <FourArt />, x: 540, y: 460 }, items: [
    ["The heard and the sensed", "t", "the heard · the sensed"],
    ["The sound of a bus", "w", "the sound of a bus: no listener in the ear"],
    ["The coolness of the floor", "c", "the coolness of the floor: no one in the foot"],
  ] },
  { mood: "ask", items: [
    ["The cognised is the hardest", "t", "the cognised: thought"],
    ["Look for a thinker", "w", "look for a thinker behind it"],
    ["None is found", "x", "a thinker who made it"],
    ["In the thought, just the thought", "k", "in the thought, just the thought"],
    ["Thinking is the thinker", "g", "thinking is the thinker, as the blowing is the wind"],
  ] },
  { mood: "sense", items: [
    ["heard these lines and was freed", "t", "freed on the spot"],
    ["ends his chapter the same way", "w", "the chapter ends the same way"],
    ["meant for all six", "k", "written about the eye, meant for all six"],
  ] },
  { mood: "path", art: { node: <PathTest />, x: 560, y: 470 }, items: [
    ["Now, the path", "t", "the test of the path"],
    ["What has been gone over is not being gone over", "d", "gone over: not being gone over"],
    ["What has not been gone over", "d", "not gone over: not being gone over"],
    ["there is no being gone over", "k", "apart from these: no “being gone over”"],
  ] },
  { mood: "ask", items: [
    ["So what are we trying to decide here", "t", "what are we deciding?"],
    ["Not whether people walk", "x", "whether people walk"],
    ["We are deciding what", "w", "what “presently being travelled” refers to"],
    ["The logic of substance says", "r", "substance: a real third stretch of road"],
    ["we should be able to find it", "k", "then we should be able to find it"],
  ] },
  { mood: "path", art: { node: <PathLook />, x: 560, y: 470 }, items: [
    ["Look for it", "t", "look for it"],
    ["If the present stretch has any length", "w", "any length: it divides"],
    ["Part of it is already behind the foot", "h", ""],
    ["It is the travelled and the not yet travelled again", "d", "the travelled and the not yet travelled, again"],
    ["If it has no length at all", "c", "no length: nothing to travel"],
    ["Either way, no third stretch is found", "k", "no third stretch is found"],
  ] },
  { mood: "path", art: { node: <PathEnd />, x: 560, y: 470 }, items: [
    ["So look at the travelled and the not yet travelled", "t", "look at the travelled and the not yet travelled"],
    ["That is all there is", "w", "that is all there is"],
    ["is just a name", "k", "“presently being travelled”: just a name"],
    ["It names the fluid relationship", "c", "it names the fluid relationship"],
    ["It points to no third thing", "x", "a third thing between them"],
    ["The name is fine", "g", "the name is fine: we use it every day"],
  ] },
  { mood: "time", art: { node: <NowArt />, x: 560, y: 470 }, items: [
    ["This is what", "t", "the present itself"],
    ["If the present has a duration", "w", "a duration: past and future"],
    ["A present without a duration does not exist", "x", "a present without a duration"],
    ["The present is just a name for the relationship", "k", "the present: a name for the relationship between past and future"],
  ] },
  { mood: "time", art: { node: <WatchArt />, x: 540, y: 460 }, items: [
    ["But the clock still tells the time", "t", "the clock still tells the time"],
    ["And we still meet at three", "w", "we still meet at 3 pm"],
    ["So what is now", "k", "so what is now?"],
    ["is named on the basis of coordinating", "c", "“now” is named on coordinating"],
    ["We align our watches", "w", "we align our watches"],
    ["so that your arriving and mine meet", "h", ""],
    ["That aligning is the whole basis", "g", "that aligning is the whole basis"],
    ["Take it away", "x", "a “now” standing by itself"],
  ] },
  { mood: "self", art: { node: <AggArt />, x: 560, y: 450 }, items: [
    ["It is the same as the self", "t", "the same as the self"],
    ["form, feeling, perception, formations and consciousness", "d", "named on the five aggregates"],
    ["Look at the aggregates", "w", "look at the aggregates: that is all there is"],
    ["Apart from the basis, nothing more is found", "k", "apart from the basis, nothing more is found"],
  ] },
  { mood: "time", art: { node: <LightArt />, x: 540, y: 450 }, items: [
    ["Physics came to the same place", "t", "physics came to the same place"],
    ["Einstein stopped asking", "d", "Einstein, 1905"],
    ["synchronising clocks with light signals", "w", "“at the same time”: defined by synchronising clocks"],
    ["Observers moving differently", "c", "move differently, synchronise differently"],
    ["There is no single now", "x", "one now spread across the universe"],
    ["Even here, at one place", "k", "even here, at one place: no present on its own"],
  ] },
  { mood: "time", items: [
    ["None of this makes the clock a fiction", "t", "the clock is not a fiction"],
    ["We cannot align our watches any way we like", "d", "we cannot align them any way we like"],
    ["The name is conventional, not made up", "w", "conventional, not made up"],
    ["What is not found is a present", "k", "not found: a present standing on its own"],
    ["And there is no eternal Now", "x", "an eternal Now"],
    ["That is the same container again", "r", "the same container, only made bigger"],
  ] },
  { mood: "ask", art: { node: <PathSeen />, x: 560, y: 470 }, items: [
    ["Now ask the same of seeing", "t", "now ask the same of seeing"],
    ["Look at what has been seen", "w", "what has been seen · what is yet to be seen"],
    ["Look for a seeing going on now", "h", ""],
    ["There is none", "x", "a seer at work in between"],
    ["are names for the relationship itself", "k", "“seer”, “seeing”: names for the relationship"],
  ] },
  { mood: "taste", items: [
    ["You will be neither here, nor there", "t", "neither here, nor there, nor in between"],
    ["for a doer to stand in", "x", "an “in between” for a doer"],
    ["There is just the seen, as its conditions meet", "k", "just the seen, as its conditions meet"],
  ] },
  { mood: "taste", items: [
    ["and what is its taste", "t", "the insight, and its taste"],
    ["The insight is that the layer", "w", "the seer behind the seeing: seen through"],
    ["It is not a state", "x", "a state that comes and goes"],
    ["a seal, not a stage", "k", "a seal, not a stage"],
    ["The taste is how appearing is met", "c", "no distance · no one in the middle"],
    ["Sight stays sight", "w", "sight stays sight · sound stays sound"],
    ["The sound is just this", "g", "the sound is just this"],
  ] },
  { mood: "time", art: { node: <ContainerArt />, x: 560, y: 470 }, items: [
    ["does not dissolve time by itself", "t", "it does not dissolve time by itself"],
    ["It usually clears the subject side first", "w", "it clears the subject side first"],
    ["Things, causes, time and space", "d", "things, causes, time, space: still solid"],
    ["inside a Now taken as a container", "x", "a Now taken as a container"],
    ["I kept that Now for years", "r", "“I kept that Now for years”"],
  ] },
  { mood: "taste", art: { node: <ContainerArt />, x: 560, y: 470 }, items: [
    ["That is why this verse matters", "t", "why this verse matters after"],
    ["It does to the present what", "k", "it does to the present what anatta did to the seer"],
    ["nothing is left over to be the container", "g", "“now” is a name: nothing left over"],
  ] },
  { mood: "ask", art: { node: <MeetArt />, x: 540, y: 460 }, items: [
    ["chapter on the senses opens", "t", "seeing does not see itself"],
    ["how will it see anything else", "w", "how will it see anything else?"],
    ["A knife cuts bread", "d", "a knife cuts bread, not itself"],
    ["The answer lies in what is being tested", "w", "what is being tested?"],
    ["a power it carries about inside it", "x", "seeing as the eye's own power"],
    ["It could not switch off", "d", "an own nature could not switch off"],
    ["where eye, light, object and attention meet", "k", "it shows only where they meet"],
    ["It belongs to the meeting", "g", "it belongs to the meeting"],
  ] },
  { mood: "flame", art: { node: <FireArt />, x: 540, y: 450 }, items: [
    ["The opponent offers an example", "t", "the fire example"],
    ["A fire burns other things", "d", "fire burns others, not itself"],
    ["the test of the path", "w", "answered by the test of the path"],
    ["Look for the burning", "h", ""],
    ["In what is not yet burnt", "h", ""],
    ["no being burnt is found", "k", "no “being burnt” is found"],
  ] },
  { mood: "taste", items: [
    ["This matters most for clarity", "t", "clarity"],
    ["the mind often keeps a light in its place", "x", "a light that lights itself first"],
    ["That is the eye that sees itself, made grand", "r", "the eye that sees itself, made grand"],
    ["Clarity is never missing", "w", "never missing: whatever appears is clear"],
    ["But the clarity is empty too", "k", "the clarity is empty too"],
    ["No eye, no light, no form", "d", "no eye, no light, no form: no visual clarity"],
    ["It needs no second light", "g", "no second light · no first light behind it"],
  ] },
  { mood: "self", art: { node: <ChainArt />, x: 560, y: 450 }, items: [
    ["Why does any of this matter", "t", "why it matters"],
    ["As a child is born", "d", "as a child, from mother and father"],
    ["leads to contact", "h", ""],
    ["Contact leads to feeling", "h", ""],
    ["Feeling leads to craving", "h", ""],
    ["And craving leads to grasping", "h", ""],
    ["This is the chain that keeps suffering going", "r", "the chain that keeps suffering going"],
    ["the chain has no first link", "k", "no first link that stands by itself"],
    ["has nothing solid to hang from", "g", "grasping has nothing solid to hang from"],
  ] },
  { mood: "ask", items: [
    ["In practice, this is very plain", "t", "in practice"],
    ["A harsh word is heard", "w", "a harsh word is heard"],
    ["he insulted me", "r", "“he insulted me”"],
    ["Craving and grasping follow fast", "d", "craving and grasping follow fast"],
  ] },
  { mood: "taste", items: [
    ["The words are vivid", "t", "in the heard, just the heard"],
    ["The sting is felt", "w", "the words are vivid · the sting is felt"],
    ["no one standing behind the ear", "x", "someone behind the ear"],
    ["What finds no foothold", "k", "no foothold: the story built around a target"],
  ] },
  { mood: "taste", items: [
    ["This is good news, not bad", "t", "good news, not bad"],
    ["could never be broken", "x", "links that stand by themselves"],
    ["can loosen at any point", "g", "a dependent chain can loosen at any point"],
    ["this, just this, is the end of suffering", "k", "this, just this, is the end of suffering"],
  ] },
  { mood: "close", art: { node: <PathEnd />, x: 560, y: 470 }, items: [
    ["Look at the travelled and the not yet travelled", "t", "the travelled · the not yet travelled: that is all"],
    ["And in the seen, just the seen", "k", "in the seen, just the seen"],
  ] },
];
// Phrases used only by the arts (cues not in any scene's items).
const ART_PHRASES = ["Part of it is already behind the foot", "In the heard, just the heard", "In the sensed, just the sensed"];
void ART_PHRASES;
// Every cue (scenes and arts), in narration order: the cue finder searches forward from the last match.
// Generated from SCENES and ART_PHRASES by sorting on their place in the narration (tools: see README-aa83).
export const PHRASES: string[] = [
  "Walk across a room",
  "Behind your foot is the floor",
  "Ahead of it is the floor",
  "Now find the floor you are crossing",
  "asked this nearly two thousand years ago",
  "Apart from the path already travelled",
  "there is no path that is presently being travelled",
  "notes by John Tan, known as Thusness",
  "In the first part of this talk",
  "in the seen, there will be just the seen",
  "without a seer, there is no seen",
  "They seem to contradict each other",
  "One is the direct insight",
  "The teaching to",
  "Teach me now",
  "In the seen, just the seen",
  "In the heard, just the heard",
  "In the sensed, just the sensed",
  "In the cognised, just the cognised",
  "The heard and the sensed",
  "The sound of a bus",
  "The coolness of the floor",
  "The cognised is the hardest",
  "Look for a thinker",
  "None is found",
  "In the thought, just the thought",
  "Thinking is the thinker",
  "heard these lines and was freed",
  "ends his chapter the same way",
  "meant for all six",
  "Now, the path",
  "What has been gone over is not being gone over",
  "What has not been gone over",
  "there is no being gone over",
  "So what are we trying to decide here",
  "Not whether people walk",
  "We are deciding what",
  "The logic of substance says",
  "we should be able to find it",
  "Look for it",
  "If the present stretch has any length",
  "Part of it is already behind the foot",
  "It is the travelled and the not yet travelled again",
  "If it has no length at all",
  "Either way, no third stretch is found",
  "So look at the travelled and the not yet travelled",
  "That is all there is",
  "is just a name",
  "It names the fluid relationship",
  "It points to no third thing",
  "The name is fine",
  "This is what",
  "If the present has a duration",
  "A present without a duration does not exist",
  "The present is just a name for the relationship",
  "But the clock still tells the time",
  "And we still meet at three",
  "So what is now",
  "is named on the basis of coordinating",
  "We align our watches",
  "so that your arriving and mine meet",
  "That aligning is the whole basis",
  "Take it away",
  "It is the same as the self",
  "form, feeling, perception, formations and consciousness",
  "Look at the aggregates",
  "Apart from the basis, nothing more is found",
  "Physics came to the same place",
  "Einstein stopped asking",
  "synchronising clocks with light signals",
  "Observers moving differently",
  "There is no single now",
  "Even here, at one place",
  "None of this makes the clock a fiction",
  "We cannot align our watches any way we like",
  "The name is conventional, not made up",
  "What is not found is a present",
  "And there is no eternal Now",
  "That is the same container again",
  "Now ask the same of seeing",
  "Look at what has been seen",
  "Look for a seeing going on now",
  "There is none",
  "are names for the relationship itself",
  "You will be neither here, nor there",
  "for a doer to stand in",
  "There is just the seen, as its conditions meet",
  "and what is its taste",
  "The insight is that the layer",
  "It is not a state",
  "a seal, not a stage",
  "The taste is how appearing is met",
  "Sight stays sight",
  "The sound is just this",
  "does not dissolve time by itself",
  "It usually clears the subject side first",
  "Things, causes, time and space",
  "inside a Now taken as a container",
  "I kept that Now for years",
  "That is why this verse matters",
  "It does to the present what",
  "nothing is left over to be the container",
  "chapter on the senses opens",
  "how will it see anything else",
  "A knife cuts bread",
  "The answer lies in what is being tested",
  "a power it carries about inside it",
  "It could not switch off",
  "where eye, light, object and attention meet",
  "It belongs to the meeting",
  "The opponent offers an example",
  "A fire burns other things",
  "the test of the path",
  "Look for the burning",
  "In what is not yet burnt",
  "no being burnt is found",
  "This matters most for clarity",
  "the mind often keeps a light in its place",
  "That is the eye that sees itself, made grand",
  "Clarity is never missing",
  "But the clarity is empty too",
  "No eye, no light, no form",
  "It needs no second light",
  "Why does any of this matter",
  "As a child is born",
  "leads to contact",
  "Contact leads to feeling",
  "Feeling leads to craving",
  "And craving leads to grasping",
  "This is the chain that keeps suffering going",
  "the chain has no first link",
  "has nothing solid to hang from",
  "In practice, this is very plain",
  "A harsh word is heard",
  "he insulted me",
  "Craving and grasping follow fast",
  "The words are vivid",
  "The sting is felt",
  "no one standing behind the ear",
  "What finds no foothold",
  "This is good news, not bad",
  "could never be broken",
  "can loosen at any point",
  "this, just this, is the end of suffering",
  "Look at the travelled and the not yet travelled",
  "And in the seen, just the seen"
];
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
