// AA74 (Time, Physics and the Dharma, Part 2): the scenes new to Part 2. The rest are AA72 v2 scenes.
// Stance: time as a container (out there or in the mind), awareness as a ground and the watcher are drawn only to be
// struck out; clocks keep working. Cue phrases are word for word from the narration, without names, hyphens or digits.
import React from "react";
import { AbsoluteFill } from "remotion";
import { At, CHALK, DIM, GOLD, GREEN, ICE, ROSE, Svg, TEAL, VIOLET, WARM, ramp, useCue, useT } from "../../lib";
import { Box, Items, K, Note, SK, Wd } from "../aa72/common";
import { Clock, Cross, Head, Person, Waves } from "../aa72/v2b";

export const PHRASES_74: string[] = [
  // hook
  "An hour in a dentist's chair, and an hour", "The clock says they are the same", "Nothing in experience agrees",
  "So which one is the time",
  // intro
  "These are my own notes", "I do not represent any tradition", "of a series of five, one part a day",
  // recap
  "Newton's river cracked", "There is no single now across the universe",
  "clocks run at different rates with motion and gravity", "But spacetime and the frames were kept",
];
export const PHRASES_74_STRETCH = [
  "Waiting stretches", "Absorption shrinks", "A holiday flies by", "seems long",
  "The time of physics is measured by clocks", "The time we live is measured by something else",
];
export const PHRASES_74_CONTAINER = ["As I wrote of the I AM", "making it a Self is the error", "making it a container is the error"];
export const PHRASES_74_SENSE = [
  // horizon
  "Take the first of these", "Light crosses the room almost at once", "the brain handles sound faster than sight",
  "do the two finish together", "the horizon of simultaneity", "Nearer or farther, they finish out of step",
  "so the world does not feel like a badly dubbed film",
  // width
  "And the width matters", "about three seconds", "nobody finds a present of zero width", "we could not hear a melody",
  "only separate blips",
];
export const PHRASES_74_UNDERSTOOD = [
  "No master clock stands outside the scene", "The brain is not lagging behind", "This is the now understood",
  "no here and no now", "seems mystical, even magical",
];
export const PHRASES_74_MODEL = [
  "One model even estimates how long a video lasted", "judges a walk through a busy city longer",
  "was predicted from their visual cortex alone", "More change, more time", "Less change, less time",
];
export const PHRASES_74_GAP = [
  // cautions
  "With the changing and its binding stopped", "nothing carries experience across the gap", "Two cautions keep this exact",
  "The body's clocks are not simply paused", "went foraging hours late", "light sedation is not always blank",
  "Neither touches the point", "present in the theatre's framework", "and absent from experience",
  "Both are correct within their frame",
  // ground
  "Why is this gap no problem", "places awareness as primary without emptiness", "is singled out, reified",
  "A ground must be continuous", "If awareness stopped, what started it again", "What carried me across",
  "was I annihilated", "So the gap has to be denied or bridged", "Practitioners try to stay aware through deep sleep",
  // flame
  "Seen as empty, the knowing was never that kind of thing", "a gap is simply a gap", "Knowing arises when its conditions meet",
  "Under the anaesthetic they do not meet", "When they meet again, it arises again", "Nothing crossed the gap",
  "as one flame lights another", "neither carried nor cut", "The fear of the gap is itself an inherent view",
  "there is no annihilation and no production", "only origination in dependence", "and sleep is sleep, and waking is waking",
  // watcher
  "My friend Yin Lin sent me a novel about time", "time is the sequence of events", "So far, so good",
  "time exists only when someone observes change", "That step puts the given back",
  "The clocks on the mountain and in the valley agree", "whether anyone looked or not",
  "Dependence is not dependence on a knower", "Not knowing that something happened",
  // past
  "Perceived time also changed how I saw the past", "We never visit the past", "a crater, a footprint, a photograph, a memory",
  "is appearing now", "The future, too, is met now",
  // removed and kept
  "So this view took away", "The lived present is built, not found", "Duration is named on change",
  "Past and future are met as what appears now", "But it kept a new container",
];
export const PHRASES_74_END = [
  // try
  "Try this. Recall an hour that flew", "Think of yesterday", "Listen to a sound fade", "And recall falling asleep",
  "waking is complete as it is",
  // next
  "asks whether time can be found at all, anywhere", "Time cannot be found",
];

const Chair: React.FC<{ c?: string }> = ({ c = ICE }) => (
  <svg width={160} height={150} viewBox="0 0 160 150" style={{ overflow: "visible", filter: `drop-shadow(0 0 6px ${c})` }}>
    <path d="M 20 20 L 40 90 L 130 90 L 150 60 M 40 90 L 30 140 M 120 90 L 130 140 M 20 20 L 10 25" fill="none" stroke={c} strokeWidth={4} strokeLinecap="round" />
  </svg>
);
const Bar: React.FC<{ w: number; c: string; label: string }> = ({ w, c, label }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
    <div style={{ width: 140, textAlign: "right" }}><Wd c={c} s={24}>{label}</Wd></div>
    <div style={{ width: Math.max(0, w), height: 16, borderRadius: 8, background: c, boxShadow: `0 0 12px ${c}` }} />
  </div>
);
const Flame: React.FC<{ s?: number; o?: number }> = ({ s = 1, o = 1 }) => {
  const { t } = useT();
  const f = 1 + 0.06 * Math.sin(t * 9);
  return (
    <svg width={80 * s} height={120 * s} viewBox="-40 -100 80 120" style={{ overflow: "visible", opacity: o }}>
      <path d={`M 0 ${-90 * f} C 30 -50 30 -10 0 10 C -30 -10 -30 -50 0 ${-90 * f}`} fill={GOLD} opacity={0.85} style={{ filter: `drop-shadow(0 0 14px ${GOLD})` }} />
      <line x1={0} y1={10} x2={0} y2={20} stroke={CHALK} strokeWidth={4} />
    </svg>
  );
};
type Row = [string, number, number, React.ReactNode, { d?: number; pop?: boolean }?];

// ---------------------------------------------------------------- hook
export const HookScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const q = ramp(t, c("So which one is the time"), 0.6);
  return (
    <AbsoluteFill>
      <Items items={[
        ["An hour in a dentist's chair, and an hour", 560, 330, <Chair />, { pop: true }],
        ["An hour in a dentist's chair, and an hour", 560, 470, <Wd c={ICE} s={28}>the dentist's chair</Wd>, { d: 0.3 }],
        ["An hour in a dentist's chair, and an hour", 1360, 330, <div style={{ display: "flex", gap: 30 }}><Person c={GOLD} size={110} /><Person c={TEAL} size={110} /></div>, { d: 1.2, pop: true }],
        ["An hour in a dentist's chair, and an hour", 1360, 470, <Wd c={GOLD} s={28}>an old friend</Wd>, { d: 1.5 }],
        ["The clock says they are the same", 560, 620, <Clock size={130} c={ICE} />, { pop: true }],
        ["The clock says they are the same", 1360, 620, <Clock size={130} c={ICE} />, { pop: true }],
        ["The clock says they are the same", 960, 620, <Wd c={CHALK} s={30}>one hour = one hour</Wd>, { d: 0.4 }],
        ["Nothing in experience agrees", 560, 770, <Wd c={WARM} s={30}>drags</Wd>],
        ["Nothing in experience agrees", 1360, 770, <Wd c={GREEN} s={30}>flies</Wd>, { d: 0.4 }],
      ]} />
      <At x={960} y={140} o={q}><Wd c={CHALK} s={46} serif>So which one is the time?</Wd></At>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- intro
export const IntroScene74: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["These are my own notes", 960, 330, <Wd c={GOLD} s={58} serif>Time, Physics and the Dharma</Wd>],
      ["These are my own notes", 960, 430, <Wd c={VIOLET} s={40} serif>Part 2 · The Brain Builds the Now</Wd>, { d: 0.3 }],
      ["These are my own notes", 960, 560, <Wd c={DIM} s={26}>my own notes · practice and contemplation</Wd>, { d: 0.8 }],
      ["I do not represent any tradition", 960, 630, <Wd c={DIM} s={24}>not speaking for any tradition, school or teacher</Wd>],
      ["of a series of five, one part a day", 960, 740, <K c={GOLD} s={28}>Part 2 of 5 · one part a day</K>, { pop: true }],
    ]} />
  </AbsoluteFill>
);

// ---------------------------------------------------------------- recap of Part 1
export const RecapScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const crack = ramp(t, c("Newton's river cracked") + 0.6, 1);
  return (
    <AbsoluteFill>
      <Items items={[
        ["Newton's river cracked", 960, 120, <Wd c={DIM} s={30}>Part 1, so far</Wd>],
        ["Newton's river cracked", 560, 300, <Waves w={420} />],
        ["There is no single now across the universe", 560, 470, <SK c={DIM} s={28} at="There is no single now across the universe" d={0.8}>one now for the whole universe</SK>],
        ["clocks run at different rates with motion and gravity", 560, 620, <div style={{ display: "flex", gap: 40 }}><Clock size={110} c={ICE} /><Clock size={110} c={TEAL} rate={1.3} /></div>, { pop: true }],
        ["But spacetime and the frames were kept", 1360, 380, <Box c={WARM} w={460} title="kept" sub="spacetime and the frames, out there" />, { pop: true }],
        ["But spacetime and the frames were kept", 1360, 560, <Wd c={WARM} s={28}>the riverbed</Wd>, { d: 0.8 }],
      ]} />
      <Svg>
        <path d={`M 560 230 L 545 ${230 + 50 * crack} L 580 ${230 + 100 * crack} L 555 ${230 + 150 * crack}`} fill="none" stroke={WARM} strokeWidth={6} strokeLinecap="round" opacity={crack} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- waiting stretches, absorption shrinks
export const StretchScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const st = ramp(t, c("Waiting stretches"), 1.2), sh = ramp(t, c("Absorption shrinks"), 1.2);
  return (
    <AbsoluteFill>
      <At x={900} y={240} o={ramp(t, c("Waiting stretches"), 0.4)}><Bar w={300 + 400 * st} c={WARM} label="waiting" /></At>
      <At x={900} y={330} o={ramp(t, c("Absorption shrinks"), 0.4)}><Bar w={300 - 180 * sh} c={GREEN} label="absorbed" /></At>
      <Items items={[
        ["A holiday flies by", 700, 460, <Wd c={TEAL} s={28}>a holiday: flies by</Wd>],
        ["seems long", 1220, 460, <Wd c={TEAL} s={28}>looked back on: long</Wd>],
        ["The time of physics is measured by clocks", 560, 640, <Clock size={140} c={ICE} />, { pop: true }],
        ["The time of physics is measured by clocks", 560, 780, <Wd c={ICE} s={26}>the time of physics: clocks</Wd>],
        ["The time we live is measured by something else", 1360, 640, <Wd c={VIOLET} s={80} serif>?</Wd>, { pop: true }],
        ["The time we live is measured by something else", 1360, 780, <Wd c={VIOLET} s={26}>the time we live: something else</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- not a Self, not a container
export const ContainerScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["As I wrote of the I AM", 960, 150, <Wd c={GOLD} s={42} serif>the I AM</Wd>],
        ["As I wrote of the I AM", 960, 270, <K c={GREEN} s={30}>the taste: genuine</K>, { d: 0.8, pop: true }],
        ["making it a Self is the error", 560, 470, <SK c={DIM} s={32} at="making it a Self is the error" d={0.8}>a Self</SK>],
        ["making it a container is the error", 1360, 470, <SK c={DIM} s={32} at="making it a container is the error" d={0.8}>a container of time</SK>],
        ["making it a container is the error", 960, 660, <Wd c={WARM} s={30}>what goes wrong: the reading</Wd>, { d: 1.2 }],
      ]} />
      <At x={1360} y={470} o={ramp(t, c("making it a container is the error"), 0.4) * 0.6}>
        <div style={{ width: 400, height: 160, borderRadius: 24, border: `3px dashed ${VIOLET}` }} />
      </At>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- the horizon of simultaneity
export const HorizonScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const a = c("Light crosses the room almost at once");
  const run = ramp(t, a, 2.5);
  const proc = ramp(t, c("the brain handles sound faster than sight"), 2);
  return (
    <AbsoluteFill>
      <Items items={[
        ["Take the first of these", 960, 120, <Wd c={CHALK} s={42} serif>Sight and sound, finishing together</Wd>],
        ["Light crosses the room almost at once", 300, 380, <Wd c={ICE} s={26}>light</Wd>],
        ["Light crosses the room almost at once", 300, 470, <Wd c={ROSE} s={26}>sound</Wd>],
        ["the brain handles sound faster than sight", 1170, 300, <Wd c={CHALK} s={26}>in the brain: sound is quicker</Wd>],
      ]} />
      <Svg>
        <line x1={380} y1={380} x2={380 + 560 * Math.min(1, run * 6)} y2={380} stroke={ICE} strokeWidth={6} opacity={ramp(t, a, 0.3)} />
        <line x1={380} y1={470} x2={380 + 560 * run} y2={470} stroke={ROSE} strokeWidth={6} strokeDasharray="12 10" opacity={ramp(t, a, 0.3)} />
        <line x1={980} y1={380} x2={980 + 380 * proc} y2={380} stroke={ICE} strokeWidth={14} strokeLinecap="round" opacity={proc} />
        <line x1={980} y1={470} x2={980 + 200 * proc} y2={470} stroke={ROSE} strokeWidth={14} strokeLinecap="round" opacity={proc} />
      </Svg>
      <Items items={[
        ["do the two finish together", 960, 590, <K c={GOLD} s={30}>about 10 to 15 metres away: they finish together</K>, { pop: true }],
        ["the horizon of simultaneity", 960, 670, <Wd c={GOLD} s={34} serif>the horizon of simultaneity</Wd>],
        ["Nearer or farther, they finish out of step", 960, 750, <Wd c={DIM} s={26}>nearer or farther: out of step, then bound into one event</Wd>],
        ["so the world does not feel like a badly dubbed film", 960, 820, <Wd c={TEAL} s={26}>no badly dubbed film</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- the width of the present
export const WidthScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const w = ramp(t, c("about three seconds"), 1.2);
  const m = c("we could not hear a melody");
  const mel = ramp(t, m, 0.6);
  const notes = [0, 1, 2, 3, 4, 5, 6];
  const y = (i: number) => 375 + Math.sin(i * 1.3) * 40;
  return (
    <AbsoluteFill>
      <Items items={[
        ["And the width matters", 960, 130, <Wd c={CHALK} s={42} serif>The present has width</Wd>],
        ["about three seconds", 960, 520, <Wd c={GOLD} s={28}>about three seconds, by one estimate</Wd>, { d: 0.6 }],
        ["nobody finds a present of zero width", 960, 600, <SK c={DIM} s={28} at="nobody finds a present of zero width" d={0.8}>a knife edge of zero width</SK>],
        ["only separate blips", 960, 790, <Wd c={DIM} s={26}>without width: only separate blips</Wd>],
      ]} />
      <Svg>
        <rect x={960 - 330 * w} y={300} width={660 * w} height={150} rx={20} fill={GOLD} fillOpacity={0.08} stroke={GOLD} strokeWidth={3} opacity={w} />
        {notes.map((i) => <circle key={i} cx={680 + i * 95} cy={y(i)} r={11} fill={VIOLET} opacity={mel * ramp(t, m + i * 0.15, 0.3)} />)}
        {notes.slice(0, -1).map((i) => <line key={i} x1={680 + i * 95} y1={y(i)} x2={775 + i * 95} y2={y(i + 1)} stroke={VIOLET} strokeWidth={3} opacity={mel * 0.6} />)}
      </Svg>
      <At x={960} y={700} o={mel}><Wd c={VIOLET} s={28}>a melody · a spoken sentence</Wd></At>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- no master clock; the now understood
export const UnderstoodScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const x = ramp(t, c("No master clock stands outside the scene") + 1.2, 0.8);
  return (
    <AbsoluteFill>
      <Items items={[
        ["No master clock stands outside the scene", 1450, 330, <Clock size={170} c={DIM} />, { pop: true }],
        ["No master clock stands outside the scene", 1450, 500, <Wd c={DIM} s={24}>a master clock, stamping “now”</Wd>, { d: 0.4 }],
        ["The brain is not lagging behind", 560, 330, <Head p={1} c={VIOLET} s={0.7} />, { pop: true }],
        ["The brain is not lagging behind", 560, 560, <Wd c={CHALK} s={26}>not late to a present that stands apart</Wd>],
        ["This is the now understood", 960, 680, <K c={GOLD} s={32}>the now, understood</K>, { pop: true }],
        ["no here and no now", 960, 760, <Wd c={TEAL} s={28}>Part 5, as a taste: no here, no now</Wd>],
        ["seems mystical, even magical", 960, 825, <Wd c={DIM} s={24}>to the habitual mind: mystical, even magical</Wd>],
      ]} />
      <At x={1450} y={330} o={x}><Cross p={x} size={220} /></At>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- more change, more time
export const ModelScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const busy = ramp(t, c("judges a walk through a busy city longer"), 0.6);
  const dots = Array.from({ length: 14 }).map((_, i) => ({ x: 380 + ((i * 53 + t * 90 * (1 + (i % 3))) % 360), y: 330 + ((i * 37) % 150) }));
  return (
    <AbsoluteFill>
      <Items items={[
        ["One model even estimates how long a video lasted", 960, 130, <Wd c={CHALK} s={40} serif>Counting change</Wd>],
      ]} />
      <At x={560} y={400} o={busy}><div style={{ width: 400, height: 200, borderRadius: 16, border: `3px solid ${ROSE}` }} /></At>
      <At x={1360} y={400} o={busy}><div style={{ width: 400, height: 200, borderRadius: 16, border: `3px solid ${ICE}` }} /></At>
      <Svg>
        {dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={7} fill={ROSE} opacity={busy} />)}
        <circle cx={1360 + 20 * Math.sin(t * 0.4)} cy={400} r={8} fill={ICE} opacity={busy} />
      </Svg>
      <Items items={[
        ["judges a walk through a busy city longer", 560, 560, <Wd c={ROSE} s={26}>a busy city: judged longer</Wd>],
        ["judges a walk through a busy city longer", 1360, 560, <Wd c={ICE} s={26}>a quiet office: judged shorter</Wd>, { d: 0.5 }],
        ["was predicted from their visual cortex alone", 960, 650, <Wd c={CHALK} s={26}>2022 · people's sense of duration, read from the visual cortex</Wd>],
        ["More change, more time", 700, 760, <K c={GOLD} s={30}>more change, more time</K>, { pop: true }],
        ["Less change, less time", 1220, 760, <K c={ICE} s={30}>less change, less time</K>, { pop: true }],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- two cautions
export const CautionsScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["With the changing and its binding stopped", 960, 130, <Wd c={CHALK} s={36} serif>no change bound · no duration named</Wd>],
      ["nothing carries experience across the gap", 960, 210, <SK c={DIM} s={28} at="nothing carries experience across the gap" d={0.8}>something carrying experience across</SK>],
      ["Two cautions keep this exact", 960, 300, <K c={GOLD} s={30}>two cautions</K>, { pop: true }],
      ["The body's clocks are not simply paused", 560, 430, <Box c={TEAL} w={520} title="the body's clocks" sub="not simply paused" />, { pop: true }],
      ["went foraging hours late", 560, 560, <Note c={TEAL} s={22} w={480}>honeybees under anaesthesia: their daily clock shifted, foraging hours late</Note>],
      ["light sedation is not always blank", 1360, 430, <Box c={VIOLET} w={520} title="light sedation" sub="not always blank" />, { pop: true }],
      ["Neither touches the point", 960, 660, <Wd c={CHALK} s={28}>neither touches the point</Wd>],
      ["present in the theatre's framework", 620, 750, <Wd c={ICE} s={26}>the hours: there, in the theatre's frame</Wd>],
      ["and absent from experience", 1300, 750, <Wd c={VIOLET} s={26}>absent from experience</Wd>],
      ["Both are correct within their frame", 960, 825, <K c={GREEN} s={26}>both correct, each in its frame</K>, { pop: true }],
    ]} />
  </AbsoluteFill>
);

// ---------------------------------------------------------------- awareness as a ground needs the gap bridged
export const GroundScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const line = ramp(t, c("A ground must be continuous"), 1.4);
  const gap = ramp(t, c("If awareness stopped, what started it again"), 0.8);
  const bridge = ramp(t, c("So the gap has to be denied or bridged"), 1.2);
  return (
    <AbsoluteFill>
      <Items items={[
        ["Why is this gap no problem", 960, 120, <Wd c={CHALK} s={42} serif>Why is the gap no problem?</Wd>],
        ["places awareness as primary without emptiness", 960, 200, <Wd c={DIM} s={26}>awareness as primary, without emptiness</Wd>],
        ["is singled out, reified", 960, 270, <K c={VIOLET} s={28}>the luminous knowing · singled out · made ultimate · a ground</K>, { pop: true }],
      ]} />
      <Svg>
        <line x1={360} y1={450} x2={360 + 520 * line} y2={450} stroke={VIOLET} strokeWidth={10} strokeLinecap="round" />
        <line x1={1040} y1={450} x2={1040 + 520 * gap} y2={450} stroke={VIOLET} strokeWidth={10} strokeLinecap="round" />
        <path d="M 880 450 Q 960 360 1040 450" fill="none" stroke={WARM} strokeWidth={5} strokeDasharray="10 8" opacity={bridge} />
      </Svg>
      <Items items={[
        ["A ground must be continuous", 620, 520, <Wd c={VIOLET} s={26}>a ground must be continuous</Wd>],
        ["If awareness stopped, what started it again", 960, 520, <Wd c={WARM} s={26}>the gap</Wd>],
        ["What carried me across", 960, 610, <Wd c={CHALK} s={28}>What carried me across?</Wd>],
        ["was I annihilated", 960, 670, <Wd c={WARM} s={28}>Was I annihilated?</Wd>],
        ["So the gap has to be denied or bridged", 960, 360, <Wd c={WARM} s={24}>denied, or bridged</Wd>, { d: 0.6 }],
        ["Practitioners try to stay aware through deep sleep", 960, 780, <Note c={DIM} s={24} w={760}>staying aware through deep sleep · finding “the one that knows” there</Note>],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- conditions meet, do not meet, meet again
export const FlameScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const on1 = ramp(t, c("Knowing arises when its conditions meet"), 0.6);
  const off = ramp(t, c("Under the anaesthetic they do not meet"), 0.6);
  const on2 = ramp(t, c("When they meet again, it arises again"), 0.6);
  const lights = ramp(t, c("as one flame lights another"), 1);
  return (
    <AbsoluteFill>
      <Items items={[
        ["Seen as empty, the knowing was never that kind of thing", 960, 120, <Wd c={GOLD} s={40} serif>Seen as empty</Wd>],
        ["a gap is simply a gap", 960, 195, <K c={GREEN} s={28}>a gap is simply a gap</K>, { pop: true }],
      ]} />
      <At x={480} y={400}><Flame o={on1 * (1 - off)} s={1.2} /></At>
      <At x={960} y={400} o={off * (1 - on2) * 0.8}><Wd c={DIM} s={26}>conditions apart · no knowing</Wd></At>
      <At x={1440} y={400}><Flame o={on2} s={1.2} /></At>
      <Svg>
        <path d="M 560 330 Q 960 200 1360 330" fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="6 10" opacity={lights * 0.7} />
      </Svg>
      <Items items={[
        ["Knowing arises when its conditions meet", 480, 530, <Wd c={GOLD} s={24}>conditions meet: knowing</Wd>],
        ["When they meet again, it arises again", 1440, 530, <Wd c={GOLD} s={24}>they meet again: knowing</Wd>],
        ["Nothing crossed the gap", 960, 520, <SK c={DIM} s={26} at="Nothing crossed the gap" d={0.6}>something crossing over</SK>],
        ["as one flame lights another", 960, 620, <Wd c={GOLD} s={30} serif>one flame lights another</Wd>],
        ["neither carried nor cut", 960, 680, <Wd c={CHALK} s={26}>neither carried nor cut</Wd>],
        ["The fear of the gap is itself an inherent view", 960, 745, <Wd c={WARM} s={24}>the fear of the gap: an inherent view</Wd>],
        ["there is no annihilation and no production", 700, 820, <Wd c={TEAL} s={24}>no annihilation · no production</Wd>],
        ["only origination in dependence", 1250, 820, <K c={TEAL} s={24}>origination in dependence</K>, { pop: true }],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- time needs no watcher
export const WatcherScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const step = c("time exists only when someone observes change");
  const x = ramp(t, c("That step puts the given back") + 1, 0.8);
  return (
    <AbsoluteFill>
      <Items items={[
        ["My friend Yin Lin sent me a novel about time", 960, 120, <Wd c={CHALK} s={40} serif>Time needs no watcher</Wd>],
        ["time is the sequence of events", 560, 250, <Wd c={CHALK} s={28}>time: the sequence of events</Wd>],
        ["So far, so good", 560, 320, <K c={GREEN} s={26}>so far, so good</K>, { pop: true }],
        ["time exists only when someone observes change", 1360, 250, <Wd c={CHALK} s={28}>“only when someone observes it”</Wd>],
        ["That step puts the given back", 1360, 320, <Wd c={WARM} s={26}>the given, back in the watcher</Wd>],
        ["The clocks on the mountain and in the valley agree", 620, 540, <div style={{ display: "flex", gap: 40 }}><Clock size={130} c={TEAL} rate={1.3} /><Clock size={130} c={ICE} /></div>, { pop: true }],
        ["whether anyone looked or not", 620, 670, <Wd c={ICE} s={26}>compared: they agree, looked at or not</Wd>],
        ["Dependence is not dependence on a knower", 960, 760, <K c={GOLD} s={28}>dependence is not dependence on a knower</K>, { pop: true }],
        ["Not knowing that something happened", 960, 830, <Wd c={DIM} s={24}>not knowing it happened ≠ nothing happened</Wd>],
      ]} />
      <At x={1360} y={520} o={ramp(t, step, 0.5)}><Person c={VIOLET} size={130} /></At>
      <At x={1360} y={520} o={x}><Cross p={x} size={200} /></At>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- the past is met now
const RECS: [string, string][] = [["a crater", ICE], ["a footprint", TEAL], ["a photograph", GOLD], ["a memory", VIOLET]];
export const PastScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["Perceived time also changed how I saw the past", 960, 130, <Wd c={CHALK} s={40} serif>The past is met now</Wd>],
      ["We never visit the past", 960, 220, <SK c={DIM} s={28} at="We never visit the past" d={0.8}>a visit to the past</SK>],
      ...RECS.map(([r, col], i): Row => ["a crater, a footprint, a photograph, a memory", 420 + i * 360, 380, <K c={col} s={28}>{r}</K>, { d: i * 0.4, pop: true }]),
      ["is appearing now", 960, 500, <Wd c={GOLD} s={34} serif>all appearing now</Wd>],
      ["The future, too, is met now", 960, 640, <Wd c={CHALK} s={30}>the future, too, met now</Wd>],
      ["The future, too, is met now", 960, 730, <Wd c={DIM} s={26}>a plan · a fear · a tightness in the chest</Wd>, { d: 1.2 }],
    ]} />
  </AbsoluteFill>
);

// ---------------------------------------------------------------- what it removed, what it kept
export const RemovedScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["So this view took away", 560, 170, <Wd c={GREEN} s={36} serif>What it removed</Wd>],
      ["So this view took away", 560, 270, <SK c={DIM} s={28} at="So this view took away" d={0.8}>a ready made now</SK>],
      ["The lived present is built, not found", 560, 360, <Wd c={CHALK} s={26}>the present: built, not found</Wd>],
      ["Duration is named on change", 560, 430, <Wd c={CHALK} s={26}>duration: named on change</Wd>],
      ["Past and future are met as what appears now", 560, 500, <Wd c={CHALK} s={26}>past and future: met now</Wd>],
      ["But it kept a new container", 1360, 170, <Wd c={WARM} s={36} serif>What it kept</Wd>],
      ["But it kept a new container", 1360, 330, <div style={{ width: 300, height: 180, borderRadius: 24, border: `4px dashed ${VIOLET}` }} />, { pop: true }],
      ["But it kept a new container", 1360, 480, <Wd c={VIOLET} s={28}>a new container</Wd>, { d: 0.6 }],
    ]} />
  </AbsoluteFill>
);

// ---------------------------------------------------------------- try this
export const TryScene74: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["Try this. Recall an hour that flew", 960, 120, <Wd c={GOLD} s={44} serif>Try this</Wd>],
      ["Try this. Recall an hour that flew", 520, 280, <Box c={TEAL} w={640} title="An hour that flew, an hour that dragged" sub="what differed: the change, and how it was taken" />, { d: 0.6, pop: true }],
      ["Think of yesterday", 1400, 280, <Box c={ICE} w={640} title="Yesterday" sub="an image, a few words, a feeling: appearing now" />, { pop: true }],
      ["Listen to a sound fade", 520, 500, <Box c={VIOLET} w={640} title="A sound fading" sub="change everywhere, a slice nowhere" />, { pop: true }],
      ["And recall falling asleep", 1400, 500, <Box c={GOLD} w={640} title="Falling asleep" sub="nothing needs to carry you across" />, { pop: true }],
      ["waking is complete as it is", 960, 700, <K c={GREEN} s={30}>waking, complete as it is</K>, { pop: true }],
    ]} />
  </AbsoluteFill>
);

// ---------------------------------------------------------------- next
export const NextScene74: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["asks whether time can be found at all, anywhere", 960, 300, <Wd c={DIM} s={30}>Next · Part 3</Wd>],
        ["asks whether time can be found at all, anywhere", 960, 400, <Wd c={CHALK} s={34}>Nāgārjuna asks whether time can be found at all</Wd>, { d: 0.4 }],
        ["Time cannot be found", 960, 520, <Wd c={GREEN} s={52} serif>Time Cannot Be Found</Wd>, { pop: true }],
      ]} />
      <At x={960} y={680} o={ramp(t, c("Time cannot be found") + 0.8, 0.8)}><Wd c={DIM} s={24}>atr-passerby.com</Wd></At>
    </AbsoluteFill>
  );
};
