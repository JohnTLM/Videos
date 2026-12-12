// AA73 (Time, Physics and the Dharma, Part 1): the scenes new to Part 1. The rest are AA72 v2 scenes.
// Stance: time, the river, the stage and spacetime as a thing are drawn only to be struck out or emptied; clocks keep
// working. Cue phrases are word for word from the narration, without respelled names, hyphens or digits.
import React from "react";
import { AbsoluteFill } from "remotion";
import { At, CHALK, DIM, GOLD, GREEN, ICE, ROSE, Ring, Svg, TEAL, VIOLET, WARM, pop, ramp, useCue, useT } from "../../lib";
import { Box, Items, K, Note, Phase, SK, Wd } from "../aa72/common";
import { Atoms, Bench, Clock, Grid, Orbit, Person } from "../aa72/v2b";

export const PHRASES_73: string[] = [
  // intro
  "of a series of five, one part a day",
  // views matter
  "Why talk about time at all", "Because views matter, and many cannot see why", "A view sounds like an opinion",
  "already assumes an independent self", "Because there never was any independent self, views matter",
  "An inherent and dualistic view presents", "Freedom from self and Self presents", "appearances are luminous appearances",
  // view changes, experience changes
  "Time shows this better than almost anything", "The view changes, and experience changes with it",
  "more intimate, more boundless and free", "None of this changes the clocks", "and GPS needs its correction",
  "What changes is how the clocks, the waiting and the hurrying are met",
  // contrast
  "This first part takes the first two views together", "the river, and the crack",
  // old Buddhist version
  "Buddhists held a version of this too", "exist in all three times", "only their activity makes them present, past or future",
  "pressed them hard", "does not hold together",
  // gps and scales (Part 1 wording)
  "ticked faster than its twin at the foot", "The list goes on",
  // clocks agree
  "So is it time that runs slower, or a fault in the clocks", "Every kind of clock agrees",
  "A faulty instrument would differ from the others", "Here everything in that place slows together",
  "We only ever compare clocks with clocks", "no master clock is found",
  // the stage
  "general relativity took away the stage as well", "Spacetime is no longer a container", "Matter tells spacetime how to curve",
  "and spacetime tells matter how to move", "Einstein was asked to sum it up",
  "space and time would continue existing in an empty world", "there would no longer be any space or time",
  "Newton's empty river was gone", "and so was Newton's room", "My reaction then was simply",
  "now suddenly becomes a dependent phenomenon",
  // knowingness never apart
  "This tells us that knowingness is never apart", "In taste, it is non-dual",
  "total exertion, in seamless intimacy and interpenetration", "As insight, it is emptiness and dependent arising",
  // try this
  "Try this. Sit for a minute with no clock", "what tells me a minute has passed", "the breath, a sound, a thought",
  "Then think of the clock on the mountain running faster", "would I notice",
  "and nothing stands apart to feel the difference",
  // next
  "the question turns from the time out there", "The brain builds the now",
];

// ---------------------------------------------------------------- intro
export const IntroScene73: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["I am John Tan, known as Thusness", 960, 330, <Wd c={GOLD} s={58} serif>Time, Physics and the Dharma</Wd>, { d: 0.2 }],
      ["I am John Tan, known as Thusness", 960, 430, <Wd c={ICE} s={40} serif>Part 1 · The River and the Crack</Wd>, { d: 0.5 }],
      ["I am John Tan, known as Thusness", 960, 520, <Wd c={CHALK} s={30}>John Tan (Thusness)</Wd>, { d: 0.9 }],
      ["These are my own notes", 960, 600, <Wd c={DIM} s={26}>my own notes · practice and contemplation</Wd>],
      ["I do not represent any tradition", 960, 670, <Wd c={DIM} s={24}>not speaking for any tradition, school or teacher</Wd>],
      ["of a series of five, one part a day", 960, 760, <K c={GOLD} s={28}>Part 1 of 5 · one part a day</K>, { pop: true }],
    ]} />
  </AbsoluteFill>
);

// ---------------------------------------------------------------- why views matter
/** A small figure behind glass, commenting on a world: the picture of a self standing apart. */
const Commentator: React.FC<{ strike: number }> = ({ strike }) => (
  <div style={{ position: "relative" }}>
    <Person c={VIOLET} size={120} />
    <div style={{ position: "absolute", left: -40, top: -30, width: 200, height: 200, borderRadius: 16, border: `3px dashed ${DIM}`, opacity: 1 - strike }} />
  </div>
);

export const ViewsScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const gone = ramp(t, c("Because there never was any independent self, views matter"), 0.8);
  return (
    <AbsoluteFill>
      <Items items={[
        ["Why talk about time at all", 960, 120, <Wd c={CHALK} s={46} serif>Why talk about time at all?</Wd>],
        ["Because views matter, and many cannot see why", 960, 200, <K c={GOLD} s={32}>views matter</K>, { pop: true }],
      ]} />
      <Phase from="A view sounds like an opinion" to="An inherent and dualistic view presents">
        <Items items={[
          ["A view sounds like an opinion", 520, 470, <Commentator strike={gone} />, { pop: true }],
          ["A view sounds like an opinion", 520, 640, <Note c={DIM} w={360}>“just an opinion”, about a world that stays the same</Note>, { d: 0.6 }],
          ["already assumes an independent self", 1300, 420, <SK c={VIOLET} s={30} at="Because there never was any independent self, views matter" d={0.3}>an independent self, standing apart</SK>],
          ["Because there never was any independent self, views matter", 1300, 580, <Wd c={GOLD} s={36} serif>no independent self → views matter</Wd>, { d: 0.8 }],
        ]} />
      </Phase>
      <Phase from="An inherent and dualistic view presents">
        <Items items={[
          ["An inherent and dualistic view presents", 560, 390, <Box c={DIM} w={560} title="An inherent, dualistic view" sub="a dualistic, solid world" />, { pop: true }],
          ["Freedom from self and Self presents", 1360, 390, <Box c={GOLD} w={560} title="Freedom from self and Self" sub="a direct, luminous experience" />, { pop: true }],
          ["appearances are luminous appearances", 1360, 600, <Wd c={GOLD} s={34} serif>appearances: luminous appearances</Wd>],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

/** One dial whose ring softens as the view changes; the clock hands keep the same pace throughout. */
export const ViewChangeScene: React.FC = () => {
  const { t, fps } = useT();
  const c = useCue();
  const soft = ramp(t, c("more intimate, more boundless and free"), 2.5);
  return (
    <AbsoluteFill>
      <Items items={[
        ["Time shows this better than almost anything", 960, 130, <Wd c={CHALK} s={44} serif>Time shows it best</Wd>],
        ["The view changes, and experience changes with it", 960, 210, <Wd c={ICE} s={32}>the view changes · experience changes with it</Wd>],
      ]} />
      <Svg>
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={560} cy={500} r={140 + i * 40 + soft * 60 * (i + 1)} fill="none" stroke={VIOLET}
            strokeWidth={4 - i} strokeOpacity={(0.8 - i * 0.2) * (1 - soft * 0.6)} strokeDasharray={soft > 0.05 ? `${30 - soft * 20} ${6 + soft * 24}` : undefined} />
        ))}
      </Svg>
      <Items items={[
        ["The view changes, and experience changes with it", 560, 500, <Wd c={VIOLET} s={30}>experience</Wd>, { d: 0.4 }],
        ["more intimate, more boundless and free", 560, 760, <Wd c={GOLD} s={28}>more intimate · boundless · free · plastic</Wd>],
        ["None of this changes the clocks", 1360, 460, <Clock size={200} c={ICE} />, { pop: true }],
        ["and GPS needs its correction", 1360, 640, <K c={ICE} s={28}>the clocks agree · GPS still corrected</K>, { pop: true }],
        ["What changes is how the clocks, the waiting and the hurrying are met", 960, 300, <K c={GOLD} s={30}>what changes: how it is met</K>, { pop: true }],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- contrast: the river and the crack
export const ContrastScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const crack = ramp(t, c("the river, and the crack"), 1.2);
  return (
    <AbsoluteFill>
      <Items items={[
        ["This first part takes the first two views together", 960, 140, <Wd c={CHALK} s={42} serif>Part 1 · the first two views, side by side</Wd>],
        ["This first part takes the first two views together", 560, 300, <Box c={GOLD} w={460} title="1 · Absolute" sub="Newton" />, { pop: true }],
        ["This first part takes the first two views together", 1360, 300, <Box c={ICE} w={460} title="2 · Relative" sub="Einstein" />, { pop: true, d: 0.5 }],
      ]} />
      <Svg>
        <path d="M 330 560 C 430 520 520 600 620 560 C 700 528 760 590 800 560" fill="none" stroke={ICE} strokeWidth={10} strokeOpacity={0.7} strokeLinecap="round" />
        <path d="M 330 600 C 430 560 520 640 620 600 C 700 568 760 630 800 600" fill="none" stroke={ICE} strokeWidth={4} strokeOpacity={0.5} strokeLinecap="round" />
        <path d={`M 1360 470 L 1340 ${470 + 70 * crack} L 1385 ${470 + 140 * crack} L 1350 ${470 + 210 * crack}`} fill="none" stroke={WARM} strokeWidth={6} strokeLinecap="round" opacity={crack} />
      </Svg>
      <Items items={[
        ["the river, and the crack", 565, 680, <Wd c={ICE} s={30}>the river</Wd>],
        ["the river, and the crack", 1360, 720, <Wd c={WARM} s={30}>the crack</Wd>, { d: 0.6 }],
      ]} />
      <At x={1460} y={560} o={ramp(t, c("This first part takes the first two views together") + 0.8, 0.5)}><Clock size={120} c={ICE} /></At>
      <At x={1260} y={560} o={ramp(t, c("This first part takes the first two views together") + 0.8, 0.5)}><Clock size={120} c={TEAL} rate={1.3} /></At>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- the old Buddhist version
export const SarvaScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const glow = (k: number) => {
    const a = c("only their activity makes them present, past or future");
    return 0.35 + 0.65 * Math.max(0, Math.sin((t - a) * 1.4 - k * 2.1)) * ramp(t, a, 0.5);
  };
  return (
    <AbsoluteFill>
      <Items items={[
        ["Buddhists held a version of this too", 960, 130, <Wd c={CHALK} s={44} serif>An old Buddhist version</Wd>],
        ["Buddhists held a version of this too", 960, 205, <Wd c={DIM} s={28}>the Sarvāstivāda school of Abhidharma</Wd>, { d: 0.6 }],
      ]} />
      {["past", "present", "future"].map((w, k) => (
        <At key={w} x={520 + k * 440} y={450} o={ramp(t, c("exist in all three times") + k * 0.3, 0.5)}>
          <div style={{ opacity: glow(k) }}>
            <Box c={[VIOLET, GOLD, TEAL][k]} w={340} title={w} sub="the elements, all there" />
          </div>
        </At>
      ))}
      <Items items={[
        ["only their activity makes them present, past or future", 960, 620, <Wd c={CHALK} s={28}>only their activity makes them present, past or future</Wd>],
        ["pressed them hard", 960, 720, <Wd c={WARM} s={32} serif>Vasubandhu</Wd>, { pop: true }],
        ["does not hold together", 960, 800, <SK c={DIM} s={28} at="does not hold together" d={0.5}>a time made of things that keep their natures</SK>],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- clocks at every scale (Part 1: the Tokyo tower)
const Tower: React.FC = () => (
  <svg width={160} height={260} viewBox="-80 -130 160 260" style={{ overflow: "visible", filter: `drop-shadow(0 0 6px ${ICE})` }}>
    <path d="M -40 120 L -8 -110 L 8 -110 L 40 120" fill="none" stroke={ICE} strokeWidth={4} />
    <line x1={-26} y1={20} x2={26} y2={20} stroke={ICE} strokeWidth={3} />
    <rect x={-22} y={-60} width={44} height={18} rx={6} fill="none" stroke={GOLD} strokeWidth={3} />
    <circle cx={0} cy={-51} r={5} fill={GOLD} />
    <circle cx={0} cy={112} r={5} fill={ICE} />
  </svg>
);

export const GpsScene73: React.FC = () => (
  <AbsoluteFill>
    <Phase to="A clock on a GPS satellite gains about">
      <Items items={[
        ["Relativity also says that clocks run at different rates", 960, 160, <Wd c={ICE} s={42} serif>Clocks run at different rates</Wd>],
        ["Relativity also says that clocks run at different rates", 700, 420, <Clock size={200} c={ICE} />, { d: 0.6, pop: true }],
        ["Relativity also says that clocks run at different rates", 1220, 420, <Clock size={200} c={TEAL} rate={1.3} />, { d: 1, pop: true }],
        ["depending on how they move and on gravity", 960, 600, <Wd c={CHALK} s={30}>with motion · with gravity</Wd>],
        ["This has been measured at every scale", 960, 710, <K c={GOLD} s={30}>measured at every scale</K>, { pop: true }],
      ]} />
    </Phase>
    <Phase from="A clock on a GPS satellite gains about" to="ticked faster than its twin at the foot">
      <Items items={[
        ["A clock on a GPS satellite gains about", 640, 470, <Orbit />],
        ["A clock on a GPS satellite gains about", 1440, 260, <K c={GOLD} s={34}>+38 millionths of a second a day</K>, { d: 1.2, pop: true }],
        ["would put your position out by more than", 1440, 400, <Wd c={WARM} s={30}>uncorrected, one day: over 11 km out</Wd>],
        ["would put your position out by more than", 1440, 520, <Clock size={120} c={GOLD} rate={1.05} />, { d: 1, pop: true }],
      ]} />
    </Phase>
    <Phase from="ticked faster than its twin at the foot">
      <Items items={[
        ["ticked faster than its twin at the foot", 960, 140, <Wd c={ICE} s={40} serif>measured at every scale</Wd>],
        ["ticked faster than its twin at the foot", 520, 360, <Tower />, { pop: true }],
        ["ticked faster than its twin at the foot", 1060, 340, <Wd c={CHALK} s={30}>Tokyo Skytree · the upper clock ticks faster</Wd>, { d: 0.4 }],
        ["the difference was measured across a single cloud of atoms", 520, 600, <Atoms />, { pop: true }],
        ["the difference was measured across a single cloud of atoms", 1060, 600, <Wd c={CHALK} s={30}>2022 · across one cloud of atoms, 1 mm high</Wd>, { d: 0.4 }],
        ["The list goes on", 960, 760, <Wd c={GOLD} s={32} serif>The list goes on.</Wd>],
      ]} />
    </Phase>
  </AbsoluteFill>
);

// ---------------------------------------------------------------- every clock agrees
export const AgreeScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const slow = c("Here everything in that place slows together");
  const ph = t - 0.45 * Math.max(0, t - slow);
  const kinds: [string, string][] = [["caesium atoms", ICE], ["pendulum", GOLD], ["chemistry", TEAL], ["particle decay", ROSE]];
  return (
    <AbsoluteFill>
      <Items items={[
        ["So is it time that runs slower, or a fault in the clocks", 960, 120, <Wd c={CHALK} s={40} serif>Time running slower, or faulty clocks?</Wd>],
      ]} />
      {kinds.map(([k, col], i) => (
        <At key={k} x={360 + i * 400} y={380} o={ramp(t, c("Every kind of clock agrees") + i * 0.35, 0.5)}>
          <div style={{ textAlign: "center" }}>
            <Clock size={170} c={col} ph={ph} />
            <div style={{ marginTop: 10 }}><Wd c={col} s={24}>{k}</Wd></div>
          </div>
        </At>
      ))}
      <Items items={[
        ["A faulty instrument would differ from the others", 960, 590, <Wd c={DIM} s={28}>a faulty one would differ · none does</Wd>],
        ["Here everything in that place slows together", 960, 650, <K c={GOLD} s={30}>everything there slows together</K>, { pop: true }],
        ["We only ever compare clocks with clocks", 960, 730, <Wd c={ICE} s={30}>clock with clock · process with process</Wd>],
        ["no master clock is found", 960, 810, <SK c={DIM} s={28} at="no master clock is found" d={0.6}>a master clock behind them</SK>],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- the stage goes too
export const StageScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const bend = ramp(t, c("Matter tells spacetime how to curve"), 1.5);
  const empty = ramp(t, c("there would no longer be any space or time"), 1.2);
  const ballX = 960 + 260 * Math.cos(t * 1.1), ballY = 470 + 40 * bend + 70 * Math.sin(t * 1.1);
  return (
    <AbsoluteFill>
      <Items items={[
        ["general relativity took away the stage as well", 960, 120, <Wd c={CHALK} s={42} serif>1915 · the stage goes too</Wd>],
        ["Spacetime is no longer a container", 960, 190, <SK c={DIM} s={28} at="Spacetime is no longer a container" d={1}>spacetime as a container</SK>],
      ]} />
      <Phase from="Matter tells spacetime how to curve" to="Einstein was asked to sum it up">
        <At x={960} y={520} o={1}><Grid bend={bend} c={ICE} /></At>
        <At x={960} y={500 + 120 * bend} o={bend}><div style={{ width: 90, height: 90, borderRadius: 45, background: GOLD, boxShadow: `0 0 30px ${GOLD}` }} /></At>
        <At x={ballX} y={ballY} o={ramp(t, c("and spacetime tells matter how to move"), 0.5)}><div style={{ width: 28, height: 28, borderRadius: 14, background: TEAL }} /></At>
        <Items items={[
          ["Matter tells spacetime how to curve", 520, 780, <Wd c={GOLD} s={26}>matter tells spacetime how to curve</Wd>],
          ["and spacetime tells matter how to move", 1400, 780, <Wd c={TEAL} s={26}>spacetime tells matter how to move</Wd>],
        ]} />
      </Phase>
      <Phase from="Einstein was asked to sum it up">
        <Items items={[
          ["Einstein was asked to sum it up", 960, 280, <Wd c={ICE} s={32} serif>Einstein, 1921</Wd>],
          ["space and time would continue existing in an empty world", 560, 470, <Box c={DIM} w={520} title="Before relativity" sub="an empty world: space and time go on" />, { pop: true }],
          ["there would no longer be any space or time", 1360, 470, <Box c={ICE} w={520} title="Relativity" sub="no matter, no motion: no space, no time" />, { pop: true }],
          ["Newton's empty river was gone", 560, 650, <SK c={DIM} s={28} at="Newton's empty river was gone" d={0.8}>Newton's empty river</SK>],
          ["and so was Newton's room", 560, 720, <SK c={DIM} s={28} at="and so was Newton's room" d={0.6}>Newton's room</SK>],
          ["My reaction then was simply", 1360, 650, <Note c={GOLD} s={26} w={520}>“What does this mean at all?”</Note>],
          ["now suddenly becomes a dependent phenomenon", 1360, 740, <K c={GOLD} s={28}>time: a dependent phenomenon?</K>, { pop: true }],
        ]} />
        <At x={960} y={600} o={empty * 0.8}><Ring x={0} y={0} p={empty} r0={10} r1={120} color={ICE} /></At>
      </Phase>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- try this
export const TryScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const breath = 1 + 0.08 * Math.sin(t * 1.6);
  return (
    <AbsoluteFill>
      <Items items={[
        ["Try this. Sit for a minute with no clock", 960, 120, <Wd c={GOLD} s={44} serif>Try this</Wd>],
      ]} />
      <Phase from="Try this. Sit for a minute with no clock" to="Then think of the clock on the mountain running faster">
        <At x={960} y={430} o={ramp(t, c("Try this. Sit for a minute with no clock") + 0.6, 0.6)} s={breath}>
          <div style={{ width: 180, height: 180, borderRadius: 90, border: `3px solid ${VIOLET}`, boxShadow: `0 0 40px ${VIOLET}66` }} />
        </At>
        <Items items={[
          ["what tells me a minute has passed", 960, 650, <Wd c={CHALK} s={32}>What tells me a minute has passed?</Wd>],
          ["the breath, a sound, a thought", 960, 740, <K c={VIOLET} s={30}>some change: the breath · a sound · a thought</K>, { pop: true }],
        ]} />
      </Phase>
      <Phase from="Then think of the clock on the mountain running faster">
        <Items items={[
          ["Then think of the clock on the mountain running faster", 760, 420, <Clock size={200} c={TEAL} rate={1.3} />, { pop: true }],
          ["would I notice", 1220, 360, <Wd c={CHALK} s={34} serif>Would I notice?</Wd>],
          ["would I notice", 1220, 450, <Note c={DIM} s={24} w={460}>the clock, the heartbeat, the thoughts, the ageing: all change together</Note>, { d: 1.2 }],
          ["and nothing stands apart to feel the difference", 960, 680, <K c={GOLD} s={30}>nothing stands apart to feel it</K>, { pop: true }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- next
export const NextScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["the question turns from the time out there", 960, 300, <Wd c={DIM} s={30}>Next · Part 2</Wd>],
        ["the question turns from the time out there", 960, 400, <Wd c={CHALK} s={34}>from the time out there to the time we live</Wd>, { d: 0.6 }],
        ["The brain builds the now", 960, 520, <Wd c={VIOLET} s={52} serif>The Brain Builds the Now</Wd>, { pop: true }],
      ]} />
      <At x={960} y={680} o={ramp(t, c("The brain builds the now") + 0.8, 0.8)}><Wd c={DIM} s={24}>atr-passerby.com</Wd></At>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- knowingness is never apart (owner's words)
/** Clock, heartbeat, thought and ageing in one ring that shares a single pulse; no figure outside the ring. */
export const ApartScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const a0 = ramp(t, c("This tells us that knowingness is never apart"), 0.8);
  const join = ramp(t, c("total exertion, in seamless intimacy and interpenetration"), 2);
  const pulse = 1 + 0.06 * Math.sin(t * 2.2);
  const items: [string, string][] = [["clock", ICE], ["heartbeat", ROSE], ["thought", VIOLET], ["ageing", TEAL]];
  return (
    <AbsoluteFill>
      <Items items={[
        ["This tells us that knowingness is never apart", 960, 120, <Wd c={GOLD} s={44} serif>Knowingness is never apart</Wd>],
      ]} />
      <Svg>
        <circle cx={960} cy={460} r={(250 - 40 * join) * pulse} fill="none" stroke={GOLD} strokeWidth={3} strokeOpacity={0.35 + 0.5 * join} />
      </Svg>
      {items.map(([w, col], i) => {
        const ang = (i / 4) * Math.PI * 2 - Math.PI / 2;
        const r = 250 - 40 * join;
        return (
          <At key={w} x={960 + Math.cos(ang) * r} y={460 + Math.sin(ang) * r} o={a0 * (1 - 0.3 * join)} s={pulse}>
            <Wd c={col} s={30}>{w}</Wd>
          </At>
        );
      })}
      <At x={960} y={460} o={join}><Wd c={GOLD} s={30} serif>knowing, as these</Wd></At>
      <Items items={[
        ["In taste, it is non-dual", 560, 760, <K c={GOLD} s={28}>in taste: non-dual</K>, { pop: true }],
        ["total exertion, in seamless intimacy and interpenetration", 960, 820, <Wd c={CHALK} s={26}>total exertion · seamless intimacy · interpenetration</Wd>],
        ["As insight, it is emptiness and dependent arising", 1360, 760, <K c={GREEN} s={28}>as insight: emptiness · dependent arising</K>, { pop: true }],
      ]} />
    </AbsoluteFill>
  );
};
