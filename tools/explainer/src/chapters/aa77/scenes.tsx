// AA77 (Time, Physics and the Dharma, Part 5): the scenes new to Part 5. The rest are AA72 v2 scenes (aa72/v2d.tsx).
// Stance: a container, a timeless Now, a cosmic moment or a watcher is drawn only to be struck out or dashed; clocks
// keep working. Cue phrases are word for word from the narration, without names, hyphens or digits.
import React from "react";
import { AbsoluteFill } from "remotion";
import { At, CHALK, DIM, DrawPath, Flow, GOLD, GREEN, ICE, ROSE, Ring, Svg, TEAL, VIOLET, WARM, ramp, useCue, useT } from "../../lib";
import { Box, Items, It, K, Note, Phase, SK, Wd } from "../aa72/common";
import { Clock, Cross, Head, Person, Waves } from "../aa72/v2b";

export const PHRASES_77: string[] = [
  // hook
  "Wash a cup", "The water, the warmth, the turning of the hands", "Nothing is waiting to be finished",
  "and nothing is missing", "This is time in real time",
  // intro
  "These are my own notes", "I do not represent any tradition", "the last of a series of five",
  // recap
  "the logic and the taste were decoded as one", "Apart from these, there is no that", "Met directly, seen is just seen",
  "This last part turns to how it is met", "the moment as one complete stroke", "and what time is in real time",
];
export const PHRASES_77_BEING: string[] = [
  // being time
  "reads a common phrase, for the time being", "time itself is being, and all being is time",
  "do not think that time merely flies away", "Each moment is complete, and the passage of time goes on",
  "The guard is the same", "the moments, too, are designated, not found", "they would be the river cut into slices again",
  // view to taste
  "So far this series has mostly given the view", "None of it is meant to stay a view", "Here is the same path, met in real time",
];
export const PHRASES_77_HERE: string[] = [
  // no here, no now
  "Listen again", "it is nowhere in particular", "Here is named against there, from a viewer at the centre",
  "Now is named against before and after", "the brain sciences found the now put together",
  "the logic found it has no width of its own", "the viewer at the centre was found only as what appears",
  "Tasted, no viewer stands at a centre", "owing nothing to a place or a moment that holds it",
  "here and now go on working", "meet me here, the train leaves now",
  // the length of an hour
  "Sit in the dentist's chair", "The hour drags", "Ask where it is", "It seems to be in the clock",
  "for whom it flies", "Nor is it sealed in the mind", "Nor is it in a knowing standing apart",
  "It is vividly there, and nowhere to be found when sought", "the next patient is called on time",
];
export const PHRASES_77_END: string[] = [
  // try
  "Try this", "Next time you wait, for a kettle or a bus", "notice the sense of a self standing still while time passes",
  "Then look for the one standing", "Do not argue", "Just notice how the waiting feels when neither is found",
  // four views
  "My view of time changed four times", "absolute, relative, perceived", "and then the enquiry that let it be seen through",
  "Each view corrected the one before", "The path did not end in an argument", "It ended in a taste",
];

// ---------------------------------------------------------------- drawings
/** A cup under running water, steam rising, two hands turning it. */
const WashCup: React.FC<{ water: number; turn: number }> = ({ water, turn }) => {
  const { t } = useT();
  const sway = Math.sin(t * 1.6) * 10 * turn;
  return (
    <svg width={420} height={360} viewBox="-210 -200 420 360" style={{ overflow: "visible" }}>
      <path d="M -40 -190 L -40 -160 L 0 -160" fill="none" stroke={DIM} strokeWidth={6} strokeLinecap="round" />
      {[0, 1, 2, 3].map((k) => {
        const y = -150 + ((t * 160 + k * 30) % 120);
        return <line key={k} x1={-6 + k * 4} y1={y} x2={-6 + k * 4} y2={y + 22} stroke={ICE} strokeWidth={3} strokeLinecap="round" opacity={water * 0.8} />;
      })}
      <g transform={`rotate(${sway})`}>
        <path d="M -70 -30 L 70 -30 L 58 100 L -58 100 Z" fill="rgba(95,211,198,0.15)" stroke={CHALK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M 68 -5 C 115 -5 115 70 60 70" fill="none" stroke={CHALK} strokeWidth={4} />
        <path d="M -62 0 Q 0 12 62 0" fill="none" stroke={TEAL} strokeWidth={3} opacity={water} />
      </g>
      {[0, 1].map((k) => (
        <g key={k} transform={`translate(${k ? 112 : -112} ${40 + (k ? -1 : 1) * sway}) rotate(${(k ? -1 : 1) * (20 + sway)})`} opacity={turn}>
          <rect x={-30} y={-46} width={60} height={92} rx={28} fill="rgba(255,143,163,0.12)" stroke={ROSE} strokeWidth={3.5} style={{ filter: `drop-shadow(0 0 6px ${ROSE})` }} />
        </g>
      ))}
      {[0, 1, 2].map((k) => {
        const ph = (t * 0.5 + k / 3) % 1;
        return <path key={k} d={`M ${-30 + k * 30} ${-40 - ph * 80} q 12 -14 0 -28 q -12 -14 0 -28`} fill="none" stroke={WARM} strokeWidth={3}
          opacity={water * Math.sin(ph * Math.PI) * 0.8} />;
      })}
    </svg>
  );
};

/** A river cut into thin slices (the reading struck out in being time). */
const SlicedRiver: React.FC<{ cut: number }> = ({ cut }) => (
  <div style={{ position: "relative", width: 720, height: 110 }}>
    <Waves w={720} c={ICE} />
    <svg width={720} height={110} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {[1, 2, 3, 4, 5, 6, 7].map((i) => (
        <line key={i} x1={i * 90} y1={-10} x2={i * 90} y2={-10 + 130 * cut} stroke={WARM} strokeWidth={4} strokeLinecap="round" />
      ))}
    </svg>
  </div>
);

/** A dentist's chair. */
const Chair: React.FC<{ c?: string }> = ({ c = ICE }) => (
  <svg width={190} height={170} viewBox="0 0 160 150" style={{ overflow: "visible", filter: `drop-shadow(0 0 6px ${c})` }}>
    <path d="M 20 20 L 40 90 L 130 90 L 150 60 M 40 90 L 30 140 M 120 90 L 130 140 M 20 20 L 10 25" fill="none" stroke={c} strokeWidth={4} strokeLinecap="round" />
  </svg>
);

/** A kettle with a wisp of steam. */
const Kettle: React.FC = () => {
  const { t } = useT();
  return (
    <svg width={200} height={170} viewBox="0 0 200 170" style={{ overflow: "visible", filter: `drop-shadow(0 0 6px ${TEAL})` }}>
      <path d="M 50 150 L 60 70 Q 100 40 140 70 L 150 150 Z" fill="rgba(95,211,198,0.15)" stroke={TEAL} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 60 90 L 20 60" stroke={TEAL} strokeWidth={5} strokeLinecap="round" />
      <path d="M 80 58 Q 100 20 120 58" fill="none" stroke={TEAL} strokeWidth={4} />
      <path d={`M 18 50 q ${8 * Math.sin(t * 2)} -15 0 -30`} fill="none" stroke={CHALK} strokeWidth={3} opacity={0.6} />
    </svg>
  );
};
/** A bus stop sign. */
const BusStop: React.FC = () => (
  <svg width={140} height={180} viewBox="0 0 140 180" style={{ overflow: "visible", filter: `drop-shadow(0 0 6px ${GOLD})` }}>
    <line x1={70} y1={60} x2={70} y2={178} stroke={GOLD} strokeWidth={5} />
    <circle cx={70} cy={40} r={36} fill="rgba(228,194,122,0.15)" stroke={GOLD} strokeWidth={4} />
    <rect x={48} y={26} width={44} height={26} rx={6} fill="none" stroke={GOLD} strokeWidth={3} />
  </svg>
);

const Arrow: React.FC<{ c?: string }> = ({ c = DIM }) => <Wd c={c} s={40}>→</Wd>;

// ---------------------------------------------------------------- hook: washing a cup
export const HookScene77: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const water = ramp(t, c("Wash a cup"), 0.8);
  const turn = ramp(t, c("The water, the warmth, the turning of the hands") + 1.6, 0.8);
  return (
    <AbsoluteFill>
      <At x={960} y={380}><WashCup water={water} turn={turn} /></At>
      <Items items={[
        ["The water, the warmth, the turning of the hands", 520, 300, <Wd c={ICE} s={30}>the water</Wd>],
        ["The water, the warmth, the turning of the hands", 1400, 260, <Wd c={WARM} s={30}>the warmth</Wd>, { d: 0.7 }],
        ["The water, the warmth, the turning of the hands", 1400, 470, <Wd c={ROSE} s={30}>the turning hands</Wd>, { d: 1.5 }],
        ["Nothing is waiting to be finished", 640, 660, <SK c={DIM} s={26} at="Nothing is waiting to be finished" d={1.2}>waiting to be finished</SK>],
        ["and nothing is missing", 1280, 660, <SK c={DIM} s={26} at="and nothing is missing" d={0.8}>something missing</SK>],
        ["This is time in real time", 960, 790, <Wd c={GOLD} s={48} serif>time in real time</Wd>, { pop: true }],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- intro
export const IntroScene77: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["These are my own notes", 960, 330, <Wd c={GOLD} s={58} serif>Time, Physics and the Dharma</Wd>],
      ["These are my own notes", 960, 430, <Wd c={VIOLET} s={40} serif>Part 5 · One Complete Stroke</Wd>, { d: 0.3 }],
      ["These are my own notes", 960, 560, <Wd c={DIM} s={26}>my own notes · practice and contemplation</Wd>, { d: 0.8 }],
      ["I do not represent any tradition", 960, 630, <Wd c={DIM} s={24}>not speaking for any tradition, school or teacher</Wd>],
      ["the last of a series of five", 960, 740, <K c={GOLD} s={28}>Part 5 of 5 · the last</K>, { pop: true }],
    ]} />
  </AbsoluteFill>
);

// ---------------------------------------------------------------- recap of Part 4
export const RecapScene77: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const join = ramp(t, c("the logic and the taste were decoded as one") + 1.2, 1.2);
  const stroke = ramp(t, c("the moment as one complete stroke") + 0.4, 1.6);
  return (
    <AbsoluteFill>
      <Phase to="This last part turns to how it is met">
        <Items items={[
          ["the logic and the taste were decoded as one", 960, 120, <Wd c={DIM} s={30}>Part 4, so far</Wd>],
          ["the logic and the taste were decoded as one", 960 - 260 * (1 - join), 290, <K c={ICE} s={30}>the logic</K>, { pop: true }],
          ["the logic and the taste were decoded as one", 960 + 260 * (1 - join), 290, <K c={GOLD} s={30}>the taste</K>, { d: 0.5, pop: true }],
          ["the logic and the taste were decoded as one", 960, 380, <Wd c={CHALK} s={28}>decoded as one</Wd>, { d: 1.8 }],
          ["Apart from these, there is no that", 700, 520, <K c={TEAL} s={30}>these</K>, { pop: true }],
          ["Apart from these, there is no that", 1220, 520, <SK c={DIM} s={30} at="Apart from these, there is no that" d={1.2}>a that, apart</SK>, { d: 0.4 }],
          ["Met directly, seen is just seen", 960, 680, <Wd c={GOLD} s={42} serif>seen is just seen</Wd>, { pop: true }],
        ]} />
      </Phase>
      <Phase from="This last part turns to how it is met">
        <Svg><DrawPath d="M 680 420 C 780 310 1000 330 1080 400 S 1220 470 1260 370" p={stroke} color={GOLD} width={26} len={900} /></Svg>
        <Items items={[
          ["This last part turns to how it is met", 960, 180, <Wd c={CHALK} s={40} serif>How it is met</Wd>],
          ["the moment as one complete stroke", 960, 560, <Wd c={GOLD} s={34} serif>the moment: one complete stroke</Wd>, { d: 1.2 }],
          ["and what time is in real time", 960, 670, <Wd c={TEAL} s={30}>and time, in real time</Wd>],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- being time
const BEINGS: [string, string][] = [["a tick", GOLD], ["a step", TEAL], ["a cup", ICE], ["a thought", VIOLET]];
export const BeingTimeScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const fly = c("do not think that time merely flies away");
  const away = ramp(t, fly + 0.3, 2.2);
  const each = c("Each moment is complete, and the passage of time goes on");
  const cut = ramp(t, c("they would be the river cut into slices again") + 0.5, 1);
  const x = ramp(t, c("they would be the river cut into slices again") + 2.2, 0.8);
  return (
    <AbsoluteFill>
      <Phase to="The guard is the same">
        <Items items={[
          ["reads a common phrase, for the time being", 960, 120, <Wd c={CHALK} s={40} serif>“for the time being”</Wd>],
          ["time itself is being, and all being is time", 960, 210, <Wd c={GOLD} s={34} serif>time itself is being · all being is time</Wd>],
          ...BEINGS.map(([w, col], i): It => ["time itself is being, and all being is time", 480 + i * 320, 320, <K c={col} s={26}>{w} = time</K>, { d: 1.2 + i * 0.35, pop: true }]),
        ]} />
        <At x={560 + 700 * away} y={480 - 120 * away} o={ramp(t, fly, 0.4) * (1 - ramp(t, each, 0.5))}>
          <SK c={DIM} s={26} at="do not think that time merely flies away" d={2}>time, flying away</SK>
        </At>
        <Svg>
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={560 + i * 200} cy={620} r={44 * ramp(t, each + i * 0.25, 0.5)} fill="rgba(228,194,122,0.12)" stroke={GOLD} strokeWidth={3}
              style={{ filter: `drop-shadow(0 0 10px ${GOLD})` }} />
          ))}
        </Svg>
        <Flow x1={500} y1={720} x2={1420} y2={720} color={TEAL} p={ramp(t, each + 2, 1.4)} width={3} />
        <Items items={[
          ["Each moment is complete, and the passage of time goes on", 960, 540, <Wd c={GOLD} s={26}>each moment complete</Wd>, { d: 0.6 }],
          ["Each moment is complete, and the passage of time goes on", 960, 780, <Wd c={TEAL} s={26}>and the passage goes on</Wd>, { d: 2.2 }],
        ]} />
      </Phase>
      <Phase from="The guard is the same">
        <At x={960} y={420} o={ramp(t, c("they would be the river cut into slices again"), 0.5) * 0.85}><SlicedRiver cut={cut} /></At>
        <At x={960} y={420} o={x}><Cross p={x} size={240} /></At>
        <Items items={[
          ["The guard is the same", 960, 120, <Wd c={WARM} s={42} serif>The guard</Wd>],
          ["the moments, too, are designated, not found", 960, 230, <K c={GOLD} s={30}>the moments: designated, not found</K>, { pop: true }],
          ["they would be the river cut into slices again", 960, 620, <SK c={DIM} s={26} at="they would be the river cut into slices again" d={2.4}>self standing instants</SK>, { d: 1 }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- the view, met as a taste
export const ViewTasteScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["So far this series has mostly given the view", 560, 380, <Box c={ICE} w={460} title="the view" sub="Parts 1 to 4" />, { pop: true }],
        ["None of it is meant to stay a view", 560, 560, <SK c={DIM} s={26} at="None of it is meant to stay a view" d={1}>staying a view</SK>],
        ["Here is the same path, met in real time", 960, 380, <Arrow c={GOLD} />],
        ["Here is the same path, met in real time", 1360, 380, <Box c={GOLD} w={460} title="the same path" sub="met in real time" />, { d: 0.5, pop: true }],
      ]} />
      <Ring x={1360} y={380} p={ramp(t, c("Here is the same path, met in real time") + 1, 2)} r0={120} r1={320} color={GOLD} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- no here, no now
const RECALL: [string, string, string, string][] = [
  ["the brain sciences found the now put together", "Part 2", "the now: put together", VIOLET],
  ["the logic found it has no width of its own", "Part 3", "no width of its own", ICE],
  ["the viewer at the centre was found only as what appears", "Part 4", "the viewer: only what appears", TEAL],
];
export const NoHereScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const named = c("Here is named against there, from a viewer at the centre");
  const line = ramp(t, c("Now is named against before and after"), 1.2);
  const gone = ramp(t, c("Tasted, no viewer stands at a centre") + 0.6, 0.8);
  const tick = c("owing nothing to a place or a moment that holds it");
  return (
    <AbsoluteFill>
      <Phase to="the brain sciences found the now put together">
        <At x={960} y={250} o={ramp(t, c("Listen again"), 0.4)}>
          <div style={{ width: 40, height: 40, borderRadius: 20, background: GOLD, boxShadow: `0 0 ${28 + 12 * Math.sin(t * 6)}px ${GOLD}` }} />
        </At>
        <Ring x={960} y={250} p={(t % 1) / 0.9} r0={20} r1={70} color={GOLD} />
        <Flow x1={560} y1={450} x2={860} y2={450} color={VIOLET} p={ramp(t, named + 0.6, 0.6)} width={3} />
        <Flow x1={1060} y1={450} x2={1360} y2={450} color={VIOLET} p={ramp(t, named + 0.9, 0.6)} width={3} />
        <Svg>
          <DrawPath d="M 520 640 L 1400 640" p={line} color={DIM} width={3} len={880} glow={false} />
        </Svg>
        <Items items={[
          ["Listen again", 960, 120, <Wd c={CHALK} s={40} serif>Listen again</Wd>],
          ["it is nowhere in particular", 960, 330, <Wd c={GOLD} s={26}>vivid · nowhere in particular</Wd>],
          ["Here is named against there, from a viewer at the centre", 960, 450, <Person c={VIOLET} size={110} />, { pop: true }],
          ["Here is named against there, from a viewer at the centre", 480, 450, <K c={VIOLET} s={26}>here</K>, { d: 0.6 }],
          ["Here is named against there, from a viewer at the centre", 1440, 450, <K c={VIOLET} s={26}>there</K>, { d: 0.9 }],
          ["Now is named against before and after", 560, 700, <Wd c={DIM} s={26}>before</Wd>],
          ["Now is named against before and after", 960, 640, <K c={ICE} s={26}>now</K>, { pop: true }],
          ["Now is named against before and after", 1360, 700, <Wd c={DIM} s={26}>after</Wd>, { d: 0.4 }],
        ]} />
      </Phase>
      <Phase from="the brain sciences found the now put together" to="Tasted, no viewer stands at a centre">
        <Items items={RECALL.map(([cue, part, text, col], i): It =>
          [cue, 480 + i * 480, 420, <Box c={col} w={420} title={part} sub={text} />, { pop: true }])} />
      </Phase>
      <Phase from="Tasted, no viewer stands at a centre" to="here and now go on working">
        <At x={620} y={380} o={1 - gone * 0.4}><Person c={VIOLET} size={130} dashed /></At>
        <At x={620} y={380} o={gone}><Cross p={gone} size={190} /></At>
        <At x={1300} y={380} o={ramp(t, tick, 0.5)}>
          <div style={{ width: 70, height: 70, borderRadius: 35, background: GOLD, boxShadow: `0 0 50px ${GOLD}` }} />
        </At>
        <Ring x={1300} y={380} p={t > tick ? ((t - tick) % 1.2) / 1.2 : 0} r0={35} r1={150} color={GOLD} />
        <Items items={[
          ["Tasted, no viewer stands at a centre", 620, 560, <SK c={DIM} s={24} at="Tasted, no viewer stands at a centre" d={1}>a viewer at the centre</SK>],
          ["Tasted, no viewer stands at a centre", 620, 640, <SK c={DIM} s={24} at="Tasted, no viewer stands at a centre" d={2.4}>a framework fixing a now</SK>, { d: 1.4 }],
          ["owing nothing to a place or a moment that holds it", 1300, 560, <Wd c={GOLD} s={30} serif>the tick itself</Wd>],
          ["owing nothing to a place or a moment that holds it", 1300, 640, <Wd c={CHALK} s={24}>owing nothing to a place or a moment</Wd>, { d: 0.8 }],
        ]} />
      </Phase>
      <Phase from="here and now go on working">
        <Items items={[
          ["here and now go on working", 960, 160, <Wd c={CHALK} s={36} serif>Conventionally, here and now go on working</Wd>],
          ["meet me here, the train leaves now", 600, 420, <Box c={TEAL} w={420} title="“meet me here”" sub="a place, agreed" />, { pop: true }],
          ["meet me here, the train leaves now", 1320, 400, <Clock size={170} c={CHALK} />, { d: 0.9, pop: true }],
          ["meet me here, the train leaves now", 1320, 560, <K c={GOLD} s={26}>“the train leaves now”</K>, { d: 1.2 }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- the length of an hour
export const HourScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const drag = ramp(t, c("The hour drags"), 2.4);
  const ask = c("Ask where it is");
  const xClock = ramp(t, c("for whom it flies") + 1, 0.6);
  const xMind = ramp(t, c("Nor is it sealed in the mind") + 3.5, 0.6);
  const xKnow = ramp(t, c("Nor is it in a knowing standing apart") + 3, 0.6);
  return (
    <AbsoluteFill>
      <Phase to="Ask where it is">
        <Items items={[
          ["Sit in the dentist's chair", 700, 400, <Chair />, { pop: true }],
          ["Sit in the dentist's chair", 700, 540, <Wd c={ICE} s={28}>the dentist's chair</Wd>, { d: 0.4 }],
          ["The hour drags", 1260, 330, <Wd c={WARM} s={30}>the hour drags</Wd>],
          ["The hour drags", 1260, 470, <Wd c={DIM} s={24}>sharp · heavy · unmistakable</Wd>, { d: 1.4 }],
        ]} />
        <At x={1260} y={400} o={ramp(t, c("The hour drags"), 0.4)}>
          <div style={{ width: 120 + 380 * drag, height: 22, borderRadius: 11, background: WARM, boxShadow: `0 0 16px ${WARM}` }} />
        </At>
      </Phase>
      <Phase from="Ask where it is" to="It is vividly there, and nowhere to be found when sought">
        <Items items={[
          ["Ask where it is", 960, 110, <Wd c={CHALK} s={42} serif>Where is the drag?</Wd>],
          ["It seems to be in the clock", 400, 360, <Clock size={180} c={ICE} />, { pop: true }],
          ["It seems to be in the clock", 400, 520, <Wd c={ICE} s={24}>in the clock?</Wd>, { d: 0.3 }],
          ["for whom it flies", 400, 600, <Note c={GREEN} s={22} w={360}>the same hour, for the friend across the table: it flies</Note>],
          ["Nor is it sealed in the mind", 960, 340, <Head p={1} c={VIOLET} s={0.55} />, { pop: true }],
          ["Nor is it sealed in the mind", 960, 520, <Wd c={VIOLET} s={24}>sealed in the mind?</Wd>, { d: 0.3 }],
          ["Nor is it sealed in the mind", 960, 600, <Note c={DIM} s={22} w={380}>without the drill, the waiting and the clock on the wall: no such drag</Note>, { d: 1.6 }],
          ["Nor is it in a knowing standing apart", 1520, 360, <Person c={TEAL} size={150} dashed />, { pop: true }],
          ["Nor is it in a knowing standing apart", 1520, 520, <Wd c={TEAL} s={24}>a knowing, apart?</Wd>, { d: 0.3 }],
          ["Nor is it in a knowing standing apart", 1520, 600, <Note c={DIM} s={22} w={360}>the knowing: found only as this dragging</Note>, { d: 1.6 }],
        ]} />
        <At x={400} y={360} o={xClock}><Cross p={xClock} size={170} /></At>
        <At x={960} y={340} o={xMind}><Cross p={xMind} size={170} /></At>
        <At x={1520} y={360} o={xKnow}><Cross p={xKnow} size={170} /></At>
      </Phase>
      <Phase from="It is vividly there, and nowhere to be found when sought">
        <Items items={[
          ["It is vividly there, and nowhere to be found when sought", 960, 260, <Wd c={WARM} s={44} serif>vividly there</Wd>, { pop: true }],
          ["It is vividly there, and nowhere to be found when sought", 960, 360, <Wd c={CHALK} s={34} serif>nowhere to be found when sought</Wd>, { d: 1.2 }],
          ["the next patient is called on time", 760, 580, <Clock size={150} c={CHALK} />, { pop: true }],
          ["the next patient is called on time", 1180, 580, <K c={GREEN} s={28}>next patient: on time</K>, { d: 0.6, pop: true }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- try this
export const TryScene77: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const look = ramp(t, c("Then look for the one standing") + 1.8, 0.8);
  return (
    <AbsoluteFill>
      <Items items={[
        ["Try this", 960, 110, <Wd c={GOLD} s={44} serif>Try this</Wd>],
        ["Next time you wait, for a kettle or a bus", 380, 330, <Kettle />, { pop: true }],
        ["Next time you wait, for a kettle or a bus", 380, 480, <Wd c={TEAL} s={24}>a kettle</Wd>, { d: 0.3 }],
        ["Next time you wait, for a kettle or a bus", 1540, 320, <BusStop />, { d: 0.8, pop: true }],
        ["Next time you wait, for a kettle or a bus", 1540, 480, <Wd c={GOLD} s={24}>a bus</Wd>, { d: 1.1 }],
        ["notice the sense of a self standing still while time passes", 960, 450, <Waves w={620} c={DIM} />, { o: 0.7 }],
      ]} />
      <At x={960} y={340} o={ramp(t, c("notice the sense of a self standing still while time passes"), 0.5)}><Person c={VIOLET} size={150} dashed={look > 0.5} /></At>
      <Items items={[
        ["notice the sense of a self standing still while time passes", 820, 560, <Wd c={VIOLET} s={24}>a self, standing still</Wd>, { d: 0.6 }],
        ["notice the sense of a self standing still while time passes", 1140, 560, <Wd c={DIM} s={24}>time, passing</Wd>, { d: 1.4 }],
        ["Then look for the one standing", 960, 650, <Wd c={CHALK} s={28}>look for each, apart from the waiting</Wd>],
        ["Then look for the one standing", 960, 720, <K c={GREEN} s={26}>neither found</K>, { d: 2.2, pop: true }],
        ["Do not argue", 960, 800, <Wd c={GOLD} s={28}>do not argue · just notice how the waiting feels</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- four views, ended in a taste
const VIEWS: [string, string, string, number][] = [
  ["absolute, relative, perceived", "absolute", ICE, 0],
  ["absolute, relative, perceived", "relative", TEAL, 0.8],
  ["absolute, relative, perceived", "perceived", VIOLET, 1.6],
  ["and then the enquiry that let it be seen through", "seen through", GOLD, 0.6],
];
export const ViewsScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const corr = c("Each view corrected the one before");
  return (
    <AbsoluteFill>
      {[0, 1, 2].map((i) => (
        <Flow key={i} x1={300 + i * 440 + 170} y1={360} x2={300 + (i + 1) * 440 - 170} y2={360} color={GOLD} p={ramp(t, corr + i * 0.4, 0.6)} width={3} />
      ))}
      <Items items={[
        ["My view of time changed four times", 960, 130, <Wd c={CHALK} s={42} serif>Four views of time</Wd>],
        ...VIEWS.map(([cue, w, col, d], i): It => [cue, 300 + i * 440, 360, <Box c={col} w={320} title={w} />, { d, pop: true }]),
        ["Each view corrected the one before", 960, 490, <Wd c={DIM} s={26}>each corrected the one before</Wd>, { d: 0.6 }],
        ["The path did not end in an argument", 960, 620, <SK c={DIM} s={28} at="The path did not end in an argument" d={1}>an argument</SK>],
        ["It ended in a taste", 960, 750, <Wd c={GOLD} s={56} serif>a taste</Wd>, { pop: true }],
      ]} />
    </AbsoluteFill>
  );
};
