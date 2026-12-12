// AA72 v2, part A (script paragraphs 1-17): the two watches, the four views, the seven phases and the taste,
// absolute time (the river, Newton, the four assumptions, the innate grasping and the cup) and Einstein's
// simultaneity (the track, three observers, two trains, no master clock, the crack, the causal limit).
// Stance: time, the river and a single now are drawn only as the felt view examined, then struck out or cracked;
// clocks keep working on screen.
import React from "react";
import { AbsoluteFill } from "remotion";
import {
  At, CHALK, DIM, DrawPath, GOLD, GREEN, ICE, Ring, ROSE, SANS, Sun, Svg, TEAL, VIOLET, WARM, pop, rand, ramp, useCue, useT,
} from "../../lib";
import { Box, Items, K, Note, Phase, SK, Wd } from "./common";

export const PHRASES_A: string[] = [
  // 1
  "Two identical watches", "Leave one on a table", "Take the other up a mountain", "and they no longer agree",
  "Neither is broken", "So which one shows the time",
  // 2
  "I am John Tan, known as Thusness", "These are my own notes", "I do not represent any tradition",
  // 3
  "My view of time changed four times", "time was absolute, the way Newton's physics taught me",
  "and time became relative, but objective", "Then came perceived time", "let me look into the nature of time itself",
  "with the logic of dependency",
  // 4
  "this was like going through my seven phases", "again, but on time", "Each view corrected the one before",
  "and each kept something it had not looked at", "the path does not end in an argument", "It ends in a taste",
  "each tick of the clock", "with nothing passing behind it",
  // 5
  "Start with absolute time", "time was simply there", "The same for everyone, everywhere", "If the whole world stopped",
  "an empty river with nothing in it", "I stood still, and time passed me", "Waiting was a self standing on the bank",
  "hurrying was a self chasing the current",
  // 6
  "Isaac Newton wrote it down", "absolute, true and mathematical time", "flows equably without relation to anything external",
  "Of itself. From its own nature", "It is hard to find a cleaner statement", "depending on nothing",
  // 7
  "absolute time assumes four things", "Time exists before and apart from events", "There is one now for the whole universe",
  "The past is stored behind us", "And time flows by itself",
  // 8
  "These are not only Newton's", "Ask a hundred people", "without ever having read a line of physics",
  "Newton only wrote down what the mind already takes for granted",
  // 9
  "I have seen it claimed that ordinary people", "I completely disagree", "two kinds of grasping",
  "One is learned from philosophical systems", "The other is innate", "No one, looking at a cup",
  "The cup is simply felt as there", "Inherent existence is a teaching word",
  "The four assumptions about time are that innate kind", "Newton did not invent them",
  // 10
  "Then I met Einstein. In", "he showed that whether two distant events", "depends on the frame they are described from",
  // 11
  "Imagine two lightning bolts strike a straight track", "Three observers are all at the exact midpoint",
  "Everything hinges on one fact of physics", "Light travels at the same speed for everyone",
  // 12
  "You stand still on the platform", "The two flashes reach your eyes at the same instant",
  "so you conclude that they struck at the same time",
  // 13
  "Now you sit in the middle of a train heading east", "so the east flash reaches you first",
  "Inside the train you are at rest", "if the east bolt struck first",
  // 14
  "A second train is heading west", "the east bolt struck after the west bolt",
  // 15
  "It is tempting to think that the platform is right", "But there is no truly still frame",
  "The Earth is spinning and circling the Sun", "The platform is moving too", "Each observer is fully justified",
  "no master clock behind the scenes",
  // 16
  "this was the first crack in the river", "There was no single now",
  // 17
  "One limit matters", "for distant events that cannot affect each other", "not even light, could travel",
  "like flipping a switch and a light coming on", "every frame agrees on the order",
  "So relativity does not make before and after meaningless", "The seed comes before the fruit",
  "an action before its ripening",
];

// ---------------------------------------------------------------- drawings
/** A watch face whose hands keep moving; rate changes the speed, off shifts the second hand (degrees), tick jumps once a second. */
const Clock: React.FC<{ size?: number; c?: string; rate?: number; off?: number; strap?: boolean; tick?: boolean }> =
  ({ size = 160, c = ICE, rate = 1, off = 0, strap, tick }) => {
    const { t } = useT();
    const s = (tick ? Math.floor(t * rate) * 30 : t * 36 * rate) + off;
    return (
      <svg width={size} height={size} viewBox="-100 -100 200 200" style={{ overflow: "visible", filter: `drop-shadow(0 0 8px ${c})` }}>
        {strap && <g fill="rgba(164,158,144,0.25)" stroke={DIM} strokeWidth={3}>
          <rect x={-38} y={-150} width={76} height={62} rx={10} /><rect x={-38} y={88} width={76} height={62} rx={10} />
        </g>}
        <circle r={86} fill="rgba(10,12,30,0.8)" stroke={c} strokeWidth={6} />
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1={0} y1={-72} x2={0} y2={i % 3 ? -64 : -56} stroke={c} strokeWidth={i % 3 ? 3 : 5} transform={`rotate(${i * 30})`} />
        ))}
        <line x1={0} y1={8} x2={0} y2={-44} stroke={CHALK} strokeWidth={7} strokeLinecap="round" transform={`rotate(${s / 60 + 40})`} />
        <line x1={0} y1={10} x2={0} y2={-62} stroke={CHALK} strokeWidth={5} strokeLinecap="round" transform={`rotate(${s / 12})`} />
        <line x1={0} y1={14} x2={0} y2={-70} stroke={WARM} strokeWidth={2.5} strokeLinecap="round" transform={`rotate(${s})`} />
        <circle r={6} fill={WARM} />
      </svg>
    );
  };

/** A river seen from above: banks, flowing water lines and an optional crack. */
const River: React.FC<{ w?: number; h?: number; water?: number; crack?: number; id: string }> =
  ({ w = 1300, h = 220, water = 1, crack = 0, id }) => {
    const { t } = useT();
    return (
      <svg width={w} height={h + 40} viewBox={`0 -20 ${w} ${h + 40}`} style={{ overflow: "visible" }}>
        <g stroke={DIM} strokeWidth={4} opacity={0.5 + 0.5 * water}>
          <line x1={0} y1={0} x2={w} y2={0} /><line x1={0} y1={h} x2={w} y2={h} />
        </g>
        <defs><clipPath id={id}><rect x={0} y={0} width={w} height={h} /></clipPath></defs>
        <g clipPath={`url(#${id})`} opacity={water}>
          {[0, 1, 2, 3].map((k) => {
            const off = (t * 110 + k * 70) % 160;
            let d = `M ${-160 + off} ${h * (0.2 + k * 0.2)}`;
            for (let i = 0; i < Math.ceil(w / 80) + 3; i++) d += " q 40 -14 80 0";
            return <path key={k} d={d} fill="none" stroke={k % 2 ? TEAL : ICE} strokeWidth={3} opacity={0.75} />;
          })}
        </g>
        {crack > 0 && <DrawPath d={`M ${w * 0.5} -20 L ${w * 0.47} ${h * 0.25} L ${w * 0.53} ${h * 0.45} L ${w * 0.46} ${h * 0.7} L ${w * 0.52} ${h + 20}`}
          p={crack} color={WARM} width={7} len={h * 1.6} />}
      </svg>
    );
  };

/** A lightning bolt that flashes at time at. */
const Bolt: React.FC<{ at: number; size?: number }> = ({ at, size = 200 }) => {
  const { t } = useT();
  const f = t < at ? 0 : Math.max(0.35, 1 - (t - at) * 0.6);
  return (
    <svg width={size * 0.45} height={size} viewBox="0 0 90 200" style={{ opacity: f, filter: `drop-shadow(0 0 ${8 + f * 20}px ${GOLD})` }}>
      <path d="M 55 0 L 20 95 L 48 95 L 28 200 L 80 75 L 50 75 L 72 0 Z" fill="rgba(228,194,122,0.5)" stroke={GOLD} strokeWidth={4} strokeLinejoin="round" />
    </svg>
  );
};

/** A stick figure; run swings the legs. */
const Person: React.FC<{ c?: string; size?: number; run?: boolean }> = ({ c = VIOLET, size = 110, run }) => {
  const { t } = useT();
  const sw = run ? Math.sin(t * 12) * 14 : 0;
  return (
    <svg width={size * 0.6} height={size} viewBox="-30 -10 60 100" style={{ overflow: "visible", filter: `drop-shadow(0 0 6px ${c})` }}>
      <g stroke={c} strokeWidth={4} fill="none" strokeLinecap="round">
        <circle cx={run ? 4 : 0} cy={6} r={10} />
        <path d={`M ${run ? 3 : 0} 16 L 0 52 M -18 ${30 - sw / 3} L 18 ${30 + sw / 3} M 0 52 L ${-14 + sw} 86 M 0 52 L ${14 - sw} 86`} />
      </g>
    </svg>
  );
};

/** A small train car with an arrow showing its heading. */
const Car: React.FC<{ c: string; dir: 1 | -1; w?: number }> = ({ c, dir, w = 150 }) => (
  <svg width={w} height={90} viewBox={`0 0 ${w} 90`} style={{ overflow: "visible", filter: `drop-shadow(0 0 6px ${c})` }}>
    <rect x={0} y={10} width={w} height={60} rx={12} fill={`${c}22`} stroke={c} strokeWidth={4} />
    <circle cx={30} cy={78} r={9} fill="none" stroke={CHALK} strokeWidth={3} />
    <circle cx={w - 30} cy={78} r={9} fill="none" stroke={CHALK} strokeWidth={3} />
    <path d={dir > 0 ? `M ${w + 14} 40 L ${w + 44} 40 M ${w + 34} 30 L ${w + 44} 40 L ${w + 34} 50` : `M -14 40 L -44 40 M -34 30 L -44 40 L -34 50`}
      stroke={c} strokeWidth={4} fill="none" strokeLinecap="round" />
  </svg>
);

/** A cup, drawn in chalk. */
const Cup: React.FC<{ glow?: number }> = ({ glow = 0 }) => (
  <svg width={220} height={200} viewBox="0 0 220 200" style={{ overflow: "visible", filter: `drop-shadow(0 0 ${6 + glow * 22}px ${GOLD})` }}>
    <path d="M 30 40 L 50 180 L 150 180 L 170 40 Z" fill={`rgba(228,194,122,${0.08 + glow * 0.2})`} stroke={glow > 0.5 ? GOLD : CHALK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 166 70 C 215 70 215 140 158 145" fill="none" stroke={glow > 0.5 ? GOLD : CHALK} strokeWidth={5} />
    <ellipse cx={100} cy={40} rx={70} ry={12} fill="none" stroke={glow > 0.5 ? GOLD : CHALK} strokeWidth={4} />
  </svg>
);

/** A light switch and a bulb; on 0..1. */
const SwitchBulb: React.FC<{ on: number; wire: number }> = ({ on, wire }) => (
  <svg width={760} height={220} viewBox="0 0 760 220" style={{ overflow: "visible" }}>
    <rect x={20} y={50} width={110} height={150} rx={14} fill="rgba(10,12,30,0.7)" stroke={CHALK} strokeWidth={4} />
    <rect x={55} y={on > 0 ? 70 : 120} width={40} height={60} rx={8} fill={on > 0 ? GOLD : DIM} />
    <DrawPath d="M 140 125 L 560 125" p={wire} color={DIM} width={4} len={420} glow={false} />
    <circle cx={640} cy={100} r={62} fill={`rgba(228,194,122,${0.05 + on * 0.55})`} stroke={on > 0.3 ? GOLD : CHALK} strokeWidth={4}
      style={{ filter: `drop-shadow(0 0 ${on * 40}px ${GOLD})` }} />
    <path d="M 616 160 L 616 196 L 664 196 L 664 160" fill="none" stroke={CHALK} strokeWidth={4} />
    <path d="M 620 120 L 632 86 L 648 86 L 660 120" fill="none" stroke={on > 0.3 ? "#FFF3D1" : DIM} strokeWidth={3} />
  </svg>
);

/** Plain arrow. */
const Arr: React.FC<{ c?: string; s?: number }> = ({ c = DIM, s = 40 }) => <Wd c={c} s={s}>→</Wd>;

// ---------------------------------------------------------------- 1. two watches
const OpenScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const up = ramp(t, c("Take the other up a mountain") + 0.6, 2.2);
  const back = ramp(t, c("and they no longer agree") - 1.6, 1.6);
  const rx = 1280 + up * 100 * (1 - back) - back * 160, ry = 440 - up * 180 * (1 - back) - back * 20;
  const lx = 640 + back * 160, ly = 440 - back * 20;
  const mount = ramp(t, c("Take the other up a mountain"), 0.8) * (1 - back);
  const table = ramp(t, c("Leave one on a table"), 0.6) * (1 - back);
  return (
    <AbsoluteFill>
      <Svg>
        <g opacity={mount}>
          <path d="M 1080 760 L 1380 300 L 1700 760 Z" fill="rgba(164,158,144,0.12)" stroke={DIM} strokeWidth={4} />
          <path d="M 1330 377 L 1380 300 L 1430 377 L 1405 365 L 1380 385 L 1355 365 Z" fill="rgba(241,236,224,0.5)" />
        </g>
        <path d="M 470 570 L 810 570 M 500 570 L 500 700 M 780 570 L 780 700" stroke={DIM} strokeWidth={6} fill="none" opacity={table} />
      </Svg>
      <At x={lx} y={ly} o={ramp(t, c("Two identical watches"), 0.6)}><Clock size={190} strap /></At>
      <At x={rx} y={ry} o={ramp(t, c("Two identical watches") + 0.4, 0.6)}><Clock size={190} strap rate={1.02} off={22 * back} /></At>
      <Items items={[
        ["Two identical watches", 960, 150, <Wd c={CHALK} s={44} serif>Two identical watches</Wd>, { until: "So which one shows the time" }],
        ["Leave one on a table", 640, 750, <Wd c={DIM} s={26}>left on a table</Wd>, { until: "and they no longer agree", ud: -1.6 }],
        ["Take the other up a mountain", 1600, 260, <Wd c={DIM} s={26}>up a mountain</Wd>, { until: "and they no longer agree", ud: -1.6 }],
        ["and they no longer agree", 960, 660, <K c={WARM} s={32}>brought back: they no longer agree</K>, { pop: true }],
        ["Neither is broken", 960, 760, <Wd c={TEAL} s={30}>neither is broken</Wd>],
        ["So which one shows the time", 960, 150, <Wd c={GOLD} s={48} serif>Which one shows the time?</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 2. who speaks
const IntroScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["I am John Tan, known as Thusness", 960, 360, <Wd c={GOLD} s={60} serif>Time, Physics and the Dharma</Wd>, { d: 0.2 }],
      ["I am John Tan, known as Thusness", 960, 470, <Wd c={CHALK} s={32}>John Tan (Thusness)</Wd>, { d: 0.6 }],
      ["These are my own notes", 960, 560, <Wd c={DIM} s={28}>my own notes · practice and contemplation</Wd>],
      ["I do not represent any tradition", 960, 650, <Wd c={DIM} s={26}>not speaking for any tradition, school or teacher</Wd>],
    ]} />
  </AbsoluteFill>
);

// ---------------------------------------------------------------- 3. four views
const FourScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["My view of time changed four times", 960, 150, <Wd c={CHALK} s={44} serif>Four views of time</Wd>],
      ["time was absolute, the way Newton's physics taught me", 285, 420, <Box c={GOLD} w={400} title="1 · Absolute" sub="Newton's physics, when young" />, { pop: true }],
      ["and time became relative, but objective", 735, 420, <Box c={ICE} w={400} title="2 · Relative" sub="Einstein · relative, but objective" />, { pop: true }],
      ["Then came perceived time", 1185, 420, <Box c={VIOLET} w={400} title="3 · Perceived" sub="put together by mind and body" />, { pop: true }],
      ["let me look into the nature of time itself", 1635, 420, <Box c={GREEN} w={400} title="4 · Dependent" sub="Nāgārjuna's enquiry · time itself" />, { pop: true }],
      ["with the logic of dependency", 1635, 600, <K c={GOLD} s={28}>the logic of dependency</K>, { pop: true }],
    ]} />
  </AbsoluteFill>
);

// ---------------------------------------------------------------- 4. seven phases again, and the taste
const TasteScene: React.FC = () => {
  const { t, fps } = useT();
  const c = useCue();
  const seven = c("this was like going through my seven phases");
  const tasteAt = c("It ends in a taste");
  const tick = t - Math.floor(t);
  const fade = 1 - ramp(t, c("with nothing passing behind it") + 0.4, 1.6);
  const views: [string, string][] = [["Absolute", GOLD], ["Relative", ICE], ["Perceived", VIOLET], ["Dependent", GREEN]];
  return (
    <AbsoluteFill>
      <Phase to="It ends in a taste">
        <Svg>
          {Array.from({ length: 7 }).map((_, i) => {
            const a = seven + 0.5 + i * 0.25;
            return <rect key={i} x={250 + i * 90} y={560 - i * 50} width={86} height={12 + i * 50} rx={4}
              fill="rgba(228,194,122,0.15)" stroke={GOLD} strokeWidth={3} opacity={ramp(t, a, 0.3)} />;
          })}
          {views.map(([, col], i) => {
            const a = c("again, but on time") + i * 0.35;
            return <rect key={i} x={1120 + i * 140} y={560 - i * 70} width={130} height={12 + i * 70} rx={4}
              fill={`${col}22`} stroke={col} strokeWidth={3} opacity={ramp(t, a, 0.3)} />;
          })}
        </Svg>
        <Items items={[
          ["this was like going through my seven phases", 560, 180, <Wd c={GOLD} s={36} serif>Seven phases of insight</Wd>],
          ["this was like going through my seven phases", 560, 640, <Wd c={DIM} s={26}>on Self and luminous clarity</Wd>, { d: 1.4 }],
          ["again, but on time", 1400, 180, <Wd c={TEAL} s={36} serif>again, on time</Wd>],
          ...views.map(([name, col], i) => [
            "again, but on time", 1185 + i * 140, 520 - i * 70, <Wd c={col} s={22}>{name}</Wd>, { d: i * 0.35 + 0.2 },
          ] as [string, number, number, React.ReactNode, { d: number }]),
          ["Each view corrected the one before", 1400, 640, <Wd c={TEAL} s={26}>each corrected the one before</Wd>],
          ["and each kept something it had not looked at", 1400, 700, <Wd c={DIM} s={26}>each kept something unexamined</Wd>],
          ["the path does not end in an argument", 960, 790, <SK c={DIM} s={30} at="the path does not end in an argument" d={1.2}>ends in an argument</SK>, { pop: true }],
        ]} />
      </Phase>
      <Phase from="It ends in a taste">
        <At x={960} y={470} o={0.5 * fade}><River w={1300} h={160} id="aa72v2a-river1" /></At>
        <Svg><line x1={300} y1={470} x2={300 + 1320 * ramp(t, c("with nothing passing behind it") + 0.2, 0.8)} y2={470}
          stroke={WARM} strokeWidth={6} opacity={fade} /></Svg>
        <At x={960} y={470} s={pop(t, fps, tasteAt + 0.3)}><Clock size={260} c={GOLD} tick /></At>
        {t > c("each tick of the clock") && <Ring x={960} y={470} p={tick} r0={130} r1={220} color={GOLD} />}
        <Items items={[
          ["It ends in a taste", 960, 160, <Wd c={GOLD} s={46} serif>It ends in a taste</Wd>],
          ["each tick of the clock", 960, 700, <Wd c={CHALK} s={36} serif>each tick, wholly a tick</Wd>],
          ["with nothing passing behind it", 960, 790, <Wd c={DIM} s={28}>nothing passing behind it</Wd>, { d: 0.6 }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 5. absolute time, felt as a river
const RiverScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const run = ramp(t, c("hurrying was a self chasing the current"), 4);
  return (
    <AbsoluteFill>
      <Phase to="I stood still, and time passed me">
        <Items items={[
          ["Start with absolute time", 960, 140, <Wd c={GOLD} s={44} serif>1 · Absolute time</Wd>],
          ["time was simply there", 960, 210, <Wd c={DIM} s={28}>when young: time simply there</Wd>],
          ["The same for everyone, everywhere", 560, 360, <Clock size={120} c={GOLD} />, { pop: true }],
          ["The same for everyone, everywhere", 820, 360, <Clock size={120} c={GOLD} />, { d: 0.3, pop: true }],
          ["The same for everyone, everywhere", 1080, 360, <Clock size={120} c={GOLD} />, { d: 0.6, pop: true }],
          ["The same for everyone, everywhere", 1340, 360, <Clock size={120} c={GOLD} />, { d: 0.9, pop: true }],
          ["The same for everyone, everywhere", 1580, 360, <Wd c={CHALK} s={28}>the same everywhere</Wd>, { d: 1.2 }],
          ["If the whole world stopped", 960, 480, <Wd c={DIM} s={28}>the whole world stops …</Wd>],
          ["an empty river with nothing in it", 960, 620, <River w={1300} h={160} id="aa72v2a-river2" />],
          ["an empty river with nothing in it", 960, 780, <Wd c={ICE} s={30} serif>… time flows on, an empty river</Wd>, { d: 0.8 }],
        ]} />
      </Phase>
      <Phase from="I stood still, and time passed me">
        <At x={960} y={560}><River w={1400} h={180} id="aa72v2a-river3" /></At>
        <At x={600} y={400}><Person c={GOLD} size={120} /></At>
        <At x={900 + run * 700} y={730} o={ramp(t, c("hurrying was a self chasing the current"), 0.5)}><Person c={ROSE} size={120} run /></At>
        <Items items={[
          ["I stood still, and time passed me", 960, 140, <Wd c={CHALK} s={40} serif>And it felt like something</Wd>],
          ["I stood still, and time passed me", 1080, 380, <Wd c={ICE} s={28}>time passing me →</Wd>, { d: 0.8 }],
          ["Waiting was a self standing on the bank", 600, 260, <K c={GOLD} s={28}>waiting: a self on the bank</K>, { pop: true }],
          ["hurrying was a self chasing the current", 1350, 260, <K c={ROSE} s={28}>hurrying: a self chasing the current</K>, { pop: true }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 6. Newton's sentence
const NewtonScene: React.FC = () => (
  <AbsoluteFill>
    <Phase to="Of itself. From its own nature">
      <Items items={[
        ["Isaac Newton wrote it down", 960, 160, <Wd c={GOLD} s={44} serif>Isaac Newton, 1687</Wd>],
        ["absolute, true and mathematical time", 960, 330, <Wd c={CHALK} s={42} serif>“absolute, true and mathematical time,</Wd>],
        ["absolute, true and mathematical time", 960, 430, <Wd c={GOLD} s={42} serif>of itself, and from its own nature,</Wd>, { d: 2.2 }],
        ["flows equably without relation to anything external", 960, 530, <Wd c={CHALK} s={42} serif>flows equably without relation to anything external”</Wd>],
        ["flows equably without relation to anything external", 960, 690, <River w={900} h={110} id="aa72v2a-river4" />, { d: 1.2, o: 0.8 }],
      ]} />
    </Phase>
    <Phase from="Of itself. From its own nature">
      <Items items={[
        ["Of itself. From its own nature", 640, 220, <K c={GOLD} s={34}>of itself</K>, { pop: true }],
        ["Of itself. From its own nature", 1280, 220, <K c={GOLD} s={34}>from its own nature</K>, { d: 0.8, pop: true }],
        ["It is hard to find a cleaner statement", 960, 340, <Wd c={DIM} s={40}>↓</Wd>],
        ["It is hard to find a cleaner statement", 960, 450, <Wd c={GOLD} s={56} serif>own-nature (svabhāva)</Wd>, { d: 0.6 }],
        ["It is hard to find a cleaner statement", 960, 550, <Wd c={CHALK} s={30}>what Buddhists call own-nature</Wd>, { d: 1.4 }],
        ["depending on nothing", 960, 660, <Wd c={WARM} s={32}>what it is from its own side, depending on nothing</Wd>],
      ]} />
    </Phase>
  </AbsoluteFill>
);

// ---------------------------------------------------------------- 7-8. the four assumptions, held by everyone
const AssumeScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const crowd = c("Ask a hundred people");
  return (
    <AbsoluteFill>
      <Items items={[
        ["absolute time assumes four things", 960, 130, <Wd c={GOLD} s={42} serif>Absolute time assumes four things</Wd>],
        ["Time exists before and apart from events", 560, 270, <K c={GOLD} s={28}>1 · time before and apart from events</K>, { pop: true }],
        ["There is one now for the whole universe", 560, 380, <K c={GOLD} s={28}>2 · one now for the whole universe</K>, { pop: true }],
        ["The past is stored behind us", 560, 490, <K c={GOLD} s={28}>3 · past stored behind, future waiting ahead</K>, { pop: true }],
        ["And time flows by itself", 560, 600, <K c={GOLD} s={28}>4 · time flows by itself, at its own rate</K>, { pop: true }],
        ["These are not only Newton's", 1430, 250, <Wd c={CHALK} s={32} serif>not only Newton's</Wd>],
        ["Ask a hundred people", 1430, 650, <Wd c={CHALK} s={28}>a hundred people: probably all hundred</Wd>, { d: 1.4 }],
        ["without ever having read a line of physics", 1430, 710, <Wd c={DIM} s={26}>no physics read</Wd>],
        ["Newton only wrote down what the mind already takes for granted", 960, 800,
          <K c={VIOLET} s={30}>Newton wrote down what the mind takes for granted</K>, { pop: true }],
      ]} />
      <Svg>
        {Array.from({ length: 100 }).map((_, i) => {
          const x = 1205 + (i % 10) * 50, y = 340 + Math.floor(i / 10) * 26;
          const o = ramp(t, crowd + 0.2 + rand(i) * 1.2, 0.3);
          return <g key={i} opacity={o} stroke={i % 7 ? ICE : TEAL} strokeWidth={2} fill="none">
            <circle cx={x} cy={y - 6} r={4} /><line x1={x} y1={y - 2} x2={x} y2={y + 8} />
          </g>;
        })}
      </Svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 9. two kinds of grasping; the cup felt as there
const InnateScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const glow = ramp(t, c("The cup is simply felt as there"), 1);
  return (
    <AbsoluteFill>
      <Phase to="No one, looking at a cup">
        <Items items={[
          ["I have seen it claimed that ordinary people", 960, 150,
            <SK c={DIM} s={30} at="I completely disagree" d={0.2}>claimed: only philosophers think inherently</SK>],
          ["I completely disagree", 960, 230, <Wd c={WARM} s={30}>I completely disagree</Wd>, { d: 0.6 }],
          ["two kinds of grasping", 960, 340, <Wd c={GOLD} s={44} serif>Two kinds of grasping</Wd>],
          ["One is learned from philosophical systems", 560, 520, <Box c={DIM} w={560} title="learned" sub="from philosophical systems" />, { pop: true }],
          ["The other is innate", 1360, 520, <Box c={GOLD} w={560} title="innate" sub="comes with ordinary perception, studied or not" />, { pop: true }],
          ["The other is innate", 1360, 680, <K c={GOLD} s={26}>what matters</K>, { d: 3, pop: true }],
        ]} />
      </Phase>
      <Phase from="No one, looking at a cup">
        <At x={560} y={470} s={1.3}><Cup glow={glow} /></At>
        <Items items={[
          ["No one, looking at a cup", 560, 210,
            <SK c={DIM} s={28} at="No one, looking at a cup" d={2.6}>thinks “inherently existent cup”</SK>, { d: 1 }],
          ["The cup is simply felt as there", 560, 720, <Wd c={GOLD} s={30} serif>felt as there, on its own, undeniably</Wd>, { d: 0.6 }],
          ["Inherent existence is a teaching word", 1340, 300, <K c={TEAL} s={30}>“inherent existence”: a teaching word</K>, { pop: true }],
          ["Inherent existence is a teaching word", 1340, 400, <Wd c={CHALK} s={26}>← points at that felt sense, to be seen and examined</Wd>, { d: 1.4 }],
          ["The four assumptions about time are that innate kind", 1340, 540, <K c={GOLD} s={28}>the four assumptions: innate</K>, { pop: true }],
          ["Newton did not invent them", 1340, 660, <Wd c={DIM} s={28}>Newton did not invent them · he wrote them down</Wd>],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 10-11. Einstein: the track and three observers
const SetupScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const strike = c("Imagine two lightning bolts strike a straight track") + 1.2;
  const track = ramp(t, c("Imagine two lightning bolts strike a straight track"), 0.8);
  const mid = ramp(t, c("Three observers are all at the exact midpoint"), 0.6);
  return (
    <AbsoluteFill>
      <Svg>
        <g opacity={track}>
          <line x1={360} y1={600} x2={1560} y2={600} stroke={DIM} strokeWidth={5} />
          {Array.from({ length: 25 }).map((_, i) => <line key={i} x1={370 + i * 49} y1={592} x2={370 + i * 49} y2={612} stroke={DIM} strokeWidth={4} />)}
          <text x={360} y={660} fill={CHALK} fontSize={28} fontFamily={SANS} textAnchor="middle">west</text>
          <text x={1560} y={660} fill={CHALK} fontSize={28} fontFamily={SANS} textAnchor="middle">east</text>
        </g>
        <line x1={960} y1={330} x2={960} y2={640} stroke={GOLD} strokeWidth={2} strokeDasharray="8 8" opacity={mid} />
      </Svg>
      <Items items={[
        ["Then I met Einstein. In", 960, 130, <Wd c={ICE} s={44} serif>Einstein, 1905</Wd>],
        ["he showed that whether two distant events", 960, 205, <Wd c={CHALK} s={30}>two distant events: at the same time?</Wd>],
        ["depends on the frame they are described from", 960, 265, <K c={ICE} s={28}>it depends on the frame</K>, { pop: true }],
        ["Imagine two lightning bolts strike a straight track", 360, 490, <Bolt at={strike} size={170} />],
        ["Imagine two lightning bolts strike a straight track", 1560, 490, <Bolt at={strike} size={170} />],
        ["Three observers are all at the exact midpoint", 960, 530, <Person c={GOLD} size={110} />, { pop: true }],
        ["Three observers are all at the exact midpoint", 960, 420, <Car c={TEAL} dir={1} />, { d: 0.6, pop: true }],
        ["Three observers are all at the exact midpoint", 960, 340, <Car c={VIOLET} dir={-1} />, { d: 1.0, pop: true }],
        ["Three observers are all at the exact midpoint", 1260, 420, <Wd c={TEAL} s={24}>train heading east</Wd>, { d: 1.2 }],
        ["Three observers are all at the exact midpoint", 660, 340, <Wd c={VIOLET} s={24}>train heading west</Wd>, { d: 1.4 }],
        ["Three observers are all at the exact midpoint", 1150, 540, <Wd c={GOLD} s={24}>platform</Wd>, { d: 1.6 }],
        ["Everything hinges on one fact of physics", 960, 730, <Wd c={DIM} s={28}>one fact of physics</Wd>],
        ["Light travels at the same speed for everyone", 960, 800, <K c={GOLD} s={30}>light: the same speed for everyone, however they move</K>, { pop: true }],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 12-14. the flashes, seen from three frames
/** One track; flashes leave both ends at time at and travel inward; the observer moves at v (px/s). */
const TrackRow: React.FC<{ y: number; at: number; v: number; col: string; o: number }> = ({ y, at, v, col, o }) => {
  const { t } = useT();
  const L = 380, R = 1540, M = 960, C = 290;
  const s = Math.max(0, Math.min(t - at, 3.6));
  const sW = (M - L) / (C - v), sE = (R - M) / (C + v);
  const wx = L + C * Math.min(s, sW), ex = R - C * Math.min(s, sE);
  const ox = M + v * s;
  const boltO = t > at ? Math.max(0, 1 - (t - at) * 1.5) : 0;
  const first = sE < sW - 0.01 ? "east" : sW < sE - 0.01 ? "west" : "both";
  const lbl = (x: number, txt: string, k: string) =>
    <text key={k} x={x} y={y - 46} fill={GOLD} fontSize={24} fontFamily={SANS} textAnchor="middle">{txt}</text>;
  return (
    <Svg>
      <g opacity={o}>
        <line x1={L - 30} y1={y + 46} x2={R + 30} y2={y + 46} stroke={DIM} strokeWidth={4} />
        {[L, R].map((x) => <path key={x} d={`M ${x - 12} ${y + 34} L ${x + 12} ${y + 58} M ${x + 12} ${y + 34} L ${x - 12} ${y + 58}`}
          stroke={WARM} strokeWidth={4} opacity={t > at ? 1 : 0.3} />)}
        {[L, R].map((x) => <path key={`b${x}`} d={`M ${x + 6} ${y - 60} L ${x - 8} ${y - 10} L ${x + 4} ${y - 10} L ${x - 6} ${y + 34}`}
          stroke={GOLD} strokeWidth={5} fill="none" opacity={boltO} style={{ filter: `drop-shadow(0 0 10px ${GOLD})` }} />)}
        {t > at && <>
          <line x1={L} y1={y} x2={wx} y2={y} stroke={GOLD} strokeWidth={4} opacity={0.6} />
          <line x1={ex} y1={y} x2={R} y2={y} stroke={GOLD} strokeWidth={4} opacity={0.6} />
          {s < sW && <circle cx={wx} cy={y} r={10} fill="#FFF3D1" style={{ filter: `drop-shadow(0 0 10px ${GOLD})` }} />}
          {s < sE && <circle cx={ex} cy={y} r={10} fill="#FFF3D1" style={{ filter: `drop-shadow(0 0 10px ${GOLD})` }} />}
        </>}
        {v !== 0 && <rect x={ox - 80} y={y - 30} width={160} height={68} rx={12} fill={`${col}22`} stroke={col} strokeWidth={4} />}
        <g transform={`translate(${ox},${y - 22})`} stroke={col} strokeWidth={4} fill="none" strokeLinecap="round">
          <circle cx={0} cy={0} r={8} /><path d="M 0 8 L 0 34 M -12 18 L 12 18 M 0 34 L -9 56 M 0 34 L 9 56" />
        </g>
        {first === "both" && s >= sW && lbl(M, "same instant", "m")}
        {first !== "both" && s >= Math.min(sW, sE) && lbl(first === "east" ? R - C * sE : L + C * sW, "first", "f")}
        {first !== "both" && s >= Math.max(sW, sE) && lbl(first === "east" ? L + C * sW : R - C * sE, "second", "s")}
      </g>
    </Svg>
  );
};

const TrackScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const r1 = c("The two flashes reach your eyes at the same instant") - 1.8;
  const r2 = c("so the east flash reaches you first") - 1.2;
  const r3 = c("A second train is heading west") + 1;
  return (
    <AbsoluteFill>
      <TrackRow y={300} at={r1} v={0} col={GOLD} o={ramp(t, c("You stand still on the platform"), 0.5)} />
      <TrackRow y={480} at={r2} v={110} col={TEAL} o={ramp(t, c("Now you sit in the middle of a train heading east"), 0.5)} />
      <TrackRow y={660} at={r3} v={-110} col={VIOLET} o={ramp(t, c("A second train is heading west"), 0.5)} />
      <Items items={[
        ["You stand still on the platform", 960, 130, <Wd c={CHALK} s={40} serif>When did the bolts strike?</Wd>],
        ["You stand still on the platform", 180, 310, <Wd c={GOLD} s={28}>platform</Wd>],
        ["so you conclude that they struck at the same time", 1760, 310, <Wd c={GOLD} s={26}>struck together</Wd>],
        ["Now you sit in the middle of a train heading east", 180, 490, <Wd c={TEAL} s={28}>train → east</Wd>],
        ["Inside the train you are at rest", 960, 800, <Wd c={DIM} s={26}>inside the train: at rest, both ends equally far</Wd>, { until: "A second train is heading west" }],
        ["if the east bolt struck first", 1760, 490, <Wd c={TEAL} s={26}>east struck first</Wd>],
        ["A second train is heading west", 180, 670, <Wd c={VIOLET} s={28}>train ← west</Wd>],
        ["the east bolt struck after the west bolt", 1760, 670, <Wd c={VIOLET} s={26}>east struck after west</Wd>, { d: 0.4 }],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 15. no frame at rest, no master clock
const FrameScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const a = t * 0.6;
  const ex = 960 + Math.cos(a) * 380, ey = 500 + Math.sin(a) * 120;
  const strikeClock = ramp(t, c("no master clock behind the scenes") + 0.8, 0.5);
  return (
    <AbsoluteFill>
      <Phase to="Each observer is fully justified">
        <Svg>
          <g opacity={ramp(t, c("The Earth is spinning and circling the Sun"), 0.6)}>
            <ellipse cx={960} cy={500} rx={380} ry={120} fill="none" stroke={DIM} strokeWidth={2} strokeDasharray="10 10" />
            <circle cx={ex} cy={ey} r={44} fill="rgba(80,140,210,0.6)" stroke={ICE} strokeWidth={3} style={{ filter: `drop-shadow(0 0 12px ${ICE})` }} />
            <g transform={`rotate(${t * 90},${ex},${ey})`}>
              <rect x={ex - 14} y={ey - 58} width={28} height={10} fill={GOLD} opacity={ramp(t, c("The platform is moving too"), 0.5)} />
            </g>
          </g>
        </Svg>
        <At x={960} y={500} o={ramp(t, c("The Earth is spinning and circling the Sun"), 0.6)}><Sun size={150} rot={t * 20} /></At>
        <Items items={[
          ["It is tempting to think that the platform is right", 960, 140, <Wd c={CHALK} s={40} serif>Is the platform right?</Wd>],
          ["It is tempting to think that the platform is right", 960, 220, <Wd c={DIM} s={28}>and the passengers fooled because they move?</Wd>, { d: 1.2 }],
          ["But there is no truly still frame", 960, 300, <SK c={DIM} s={30} at="But there is no truly still frame" d={1}>a frame truly at rest</SK>, { pop: true }],
          ["The platform is moving too", 960, 720, <K c={GOLD} s={28}>the platform moves too</K>, { pop: true }],
        ]} />
      </Phase>
      <Phase from="Each observer is fully justified">
        <Svg><line x1={760} y1={230} x2={1160} y2={530} stroke={WARM} strokeWidth={8} opacity={strikeClock} /></Svg>
        <Items items={[
          ["Each observer is fully justified", 960, 140, <Wd c={TEAL} s={40} serif>Each observer, fully justified</Wd>],
          ["Each observer is fully justified", 480, 640, <Clock size={130} c={GOLD} />, { d: 0.3, pop: true }],
          ["Each observer is fully justified", 960, 640, <Clock size={130} c={TEAL} rate={1.05} />, { d: 0.6, pop: true }],
          ["Each observer is fully justified", 1440, 640, <Clock size={130} c={VIOLET} rate={0.95} />, { d: 0.9, pop: true }],
          ["Each observer is fully justified", 480, 760, <Wd c={GOLD} s={24}>platform: together</Wd>, { d: 0.5 }],
          ["Each observer is fully justified", 960, 760, <Wd c={TEAL} s={24}>east train: east first</Wd>, { d: 0.8 }],
          ["Each observer is fully justified", 1440, 760, <Wd c={VIOLET} s={24}>west train: west first</Wd>, { d: 1.1 }],
          ["no master clock behind the scenes", 960, 380, <Clock size={280} c={DIM} />, { o: 0.45 }],
          ["no master clock behind the scenes", 1440, 330, <Note c={CHALK} s={26} w={320}>no master clock declaring one order true</Note>, { d: 1 }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 16. the first crack
const CrackScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <At x={960} y={440} o={ramp(t, c("this was the first crack in the river") - 0.5, 0.6)}>
        <River w={1300} h={220} id="aa72v2a-river5" crack={ramp(t, c("this was the first crack in the river") + 0.6, 1)} />
      </At>
      <Items items={[
        ["this was the first crack in the river", 960, 170, <Wd c={WARM} s={44} serif>The first crack in the river</Wd>],
        ["There was no single now", 960, 700, <SK c={DIM} s={32} at="There was no single now" d={0.8}>a single now, sliding across the universe</SK>],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 17. the limit: cause and effect keep their order
const LimitScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const ray = ramp(t, c("not even light, could travel") + 0.2, 1.4) * 0.45;
  const sw = c("like flipping a switch and a light coming on");
  const wire = ramp(t, sw + 0.8, 0.8);
  const on = ramp(t, sw + 1.6, 0.4);
  return (
    <AbsoluteFill>
      <Phase to="like flipping a switch and a light coming on">
        <Svg>
          <g opacity={ramp(t, c("for distant events that cannot affect each other"), 0.6)}>
            <circle cx={460} cy={460} r={30} fill="rgba(228,194,122,0.4)" stroke={GOLD} strokeWidth={4} />
            <circle cx={1460} cy={460} r={30} fill="rgba(228,194,122,0.4)" stroke={GOLD} strokeWidth={4} />
            <line x1={490} y1={460} x2={490 + 940 * ray} y2={460} stroke="#FFF3D1" strokeWidth={4} strokeDasharray="14 10" />
          </g>
          <path d="M 1000 430 L 1060 490 M 1060 430 L 1000 490" stroke={WARM} strokeWidth={7} opacity={ramp(t, c("not even light, could travel") + 1.6, 0.4)} />
        </Svg>
        <Items items={[
          ["One limit matters", 960, 150, <Wd c={GOLD} s={44} serif>One limit</Wd>],
          ["for distant events that cannot affect each other", 960, 260, <Wd c={CHALK} s={30}>only for distant events that cannot affect each other</Wd>],
          ["not even light, could travel", 960, 600, <Wd c={DIM} s={28}>not even light gets from one to the other in time</Wd>, { d: 0.6 }],
        ]} />
      </Phase>
      <Phase from="like flipping a switch and a light coming on">
        <At x={960} y={360} o={ramp(t, sw, 0.5)}><SwitchBulb on={on} wire={wire} /></At>
        <Items items={[
          ["like flipping a switch and a light coming on", 960, 140, <Wd c={CHALK} s={40} serif>When one event causes another</Wd>],
          ["every frame agrees on the order", 960, 540, <K c={TEAL} s={30}>every frame agrees on the order</K>, { pop: true }],
          ["So relativity does not make before and after meaningless", 960, 620, <Wd c={GOLD} s={30} serif>before and after keep their meaning</Wd>],
          ["The seed comes before the fruit", 600, 730, <Wd c={GREEN} s={32}>seed</Wd>, { pop: true }],
          ["The seed comes before the fruit", 720, 730, <Arr c={DIM} />, { d: 0.3 }],
          ["The seed comes before the fruit", 840, 730, <Wd c={GREEN} s={32}>fruit</Wd>, { d: 0.6, pop: true }],
          ["an action before its ripening", 1080, 730, <Wd c={ROSE} s={32}>action</Wd>, { pop: true }],
          ["an action before its ripening", 1210, 730, <Arr c={DIM} />, { d: 0.3 }],
          ["an action before its ripening", 1360, 730, <Wd c={ROSE} s={32}>ripening</Wd>, { d: 0.6, pop: true }],
          ["an action before its ripening", 960, 810, <Wd c={DIM} s={26}>in every frame</Wd>, { d: 1.2 }],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- order
export const ORDER_A: [string, "open" | "newton" | "einstein" | "mind" | "enquiry" | "hurdle" | "truths" | "huayan" | "night", React.ReactNode][] = [
  ["Two identical watches", "open", <OpenScene />],
  ["I am John Tan, known as Thusness", "open", <IntroScene />],
  ["My view of time changed four times", "open", <FourScene />],
  ["this was like going through my seven phases", "open", <TasteScene />],
  ["Start with absolute time", "newton", <RiverScene />],
  ["Isaac Newton wrote it down", "newton", <NewtonScene />],
  ["absolute time assumes four things", "newton", <AssumeScene />],
  ["I have seen it claimed that ordinary people", "mind", <InnateScene />],
  ["Then I met Einstein. In", "einstein", <SetupScene />],
  ["You stand still on the platform", "einstein", <TrackScene />],
  ["It is tempting to think that the platform is right", "einstein", <FrameScene />],
  ["this was the first crack in the river", "einstein", <CrackScene />],
  ["One limit matters", "einstein", <LimitScene />],
];
