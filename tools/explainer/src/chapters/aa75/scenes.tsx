// AA75 (Time, Physics and the Dharma, Part 3: Time Cannot Be Found): the scenes new to Part 3. The rest are AA72 v2
// scenes (where is time, the three times, caught, things; the hurdle of the given through the two truths).
// Stance: time as a thing, a container, a given behind clocks, a timeless now or a mind holding moments are drawn only
// to be struck out or dashed; clocks keep working and agreeing. Cue phrases are word for word from the narration,
// without names, hyphens or digits.
import React from "react";
import { AbsoluteFill } from "remotion";
import { At, CHALK, DIM, DrawPath, GOLD, GREEN, Hand, ICE, ROSE, Svg, TEAL, VIOLET, WARM, ramp, useCue, useT } from "../../lib";
import { Box, Items, K, Note, Phase, SK, Wd } from "../aa72/common";
import { Clock, Cross, Grid, Head, Person, Waves } from "../aa72/v2b";

export const PHRASES_75: string[] = [
  // hook
  "Watch the second hand of a clock", "Before you can point, it has moved", "If it stayed, it would not be passing",
  "So what are we pointing to, when we say now",
  // intro
  "These are my own notes", "I do not represent any tradition", "of a series of five, one part a day",
  // recap
  "physics took away Newton's single clock", "and kept spacetime as what is there", "the brain sciences found the now built",
  "and duration named on change", "and kept the mind as the container",
];
export const PHRASES_75_TOOL = [
  "The tool is the one", "what is defined only in relation to something else", "cannot also stand on its own",
  "His chapter on time is only six verses long", "It took me much longer than six verses to digest it",
];
export const PHRASES_75_PRESENT = [
  // motion
  "His chapter on motion looks at the present moment itself", "Walk across a room", "The floor divides into what is behind the foot",
  "Look for the stretch being crossed now", "It has no width of its own", "The present is not a floor to stand on",
  // window
  "The brain sciences say the felt present is a window", "is not contradicting that", "The window is how the brain works",
  "What he denies is a present with a width of its own", "a slice that would be there whatever was happening",
  // instant
  "He goes one level finer", "the conditioned is supposed to arise, abide and cease", "Look for each phase as a thing",
  "without end", "Like a magic show, like a dream, like a city in the clouds",
  "The instant is not a little unit standing on its own either",
];
export const PHRASES_75_END = [
  // one seeing
  "Without formation, the conventional looks like mere words", "and the ultimate becomes the endless not inherent",
  "With it, the two truths are one seeing", "The precision of the clocks is not evidence", "It is formation at work",
  "relativity is a superb account",
  // taste
  "When the given fell away, nothing was taken from the clocks", "What went was a pressure", "the same regularities feel light",
  "Seeing dependencies is not only about intimacy", "a clean and clear taste of purity and freedom",
  // absolute
  "Now look back at the three earlier views", "They were not simply replaced", "They were seen through",
  "Absolute time was a time with its own nature", "The enquiry looks for that nature and does not find it",
  // relative
  "Relative time kept spacetime, the fields and the frames", "The enquiry asks the same question of them",
  "A frame is a frame only in relation", "Relativity was not wrong", "It was not finished",
  // perceived
  "Perceived time moved time into the mind", "The enquiry asks the same question of the mind",
  "The knower is defined only with the known", "The mind is not found as a container", "any more than spacetime was",
  // framework
  "So the change was not from one picture to a better picture", "Each picture was a framework", "and worked within its domain",
  "All three rested on the same inherent view", "taking the framework as something found",
  "does not offer a fourth place for time to be", "It stops asking where",
  // try
  "Try this. When a frozen block", "a timeless now, or a mind that holds all moments",
  "look for it apart from the moments it is meant to hold", "Notice that nothing extra is found",
  // next
  "Next, in Part", "the decoding that joins the logic and the taste", "Apart from these, there is no that",
];

// ---------------------------------------------------------------- small drawings
/** A large clock face; the second hand keeps moving, a dashed gold mark can stay where it was pointed at. */
const BigClock: React.FC<{ r?: number; mark?: number; markO?: number }> = ({ r = 170, mark = 0, markO = 0 }) => {
  const { t } = useT();
  const a = t * 30;
  return (
    <svg width={2 * r + 40} height={2 * r + 40} viewBox={`${-r - 20} ${-r - 20} ${2 * r + 40} ${2 * r + 40}`} style={{ overflow: "visible", filter: `drop-shadow(0 0 10px ${ICE})` }}>
      <circle r={r} fill="rgba(10,12,30,0.8)" stroke={ICE} strokeWidth={6} />
      {Array.from({ length: 60 }).map((_, i) => (
        <line key={i} x1={0} y1={-r + 12} x2={0} y2={-r + (i % 5 ? 22 : 36)} stroke={ICE} strokeWidth={i % 5 ? 2 : 5} transform={`rotate(${i * 6})`} />
      ))}
      <line x1={0} y1={0} x2={0} y2={-r * 0.5} stroke={CHALK} strokeWidth={9} strokeLinecap="round" transform="rotate(300)" />
      <line x1={0} y1={0} x2={0} y2={-r * 0.72} stroke={CHALK} strokeWidth={6} strokeLinecap="round" transform="rotate(60)" />
      <line x1={0} y1={0} x2={0} y2={-r * 0.9} stroke={GOLD} strokeWidth={4} strokeDasharray="10 8" opacity={markO} transform={`rotate(${mark})`} />
      <line x1={0} y1={r * 0.15} x2={0} y2={-r * 0.88} stroke={WARM} strokeWidth={3} strokeLinecap="round" transform={`rotate(${a})`} />
      <circle r={9} fill={WARM} />
    </svg>
  );
};
const Frame: React.FC<{ w: number; h: number; c: string; dashed?: boolean; children?: React.ReactNode }> = ({ w, h, c, dashed, children }) => (
  <div style={{ width: w, height: h, borderRadius: 18, border: `3px ${dashed ? "dashed" : "solid"} ${c}`, background: dashed ? "transparent" : "rgba(10,12,30,0.55)",
    boxShadow: dashed ? undefined : `0 0 24px ${c}44`, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>{children}</div>
);
const Dots: React.FC<{ n: number; c: string; o?: number }> = ({ n, c, o = 1 }) => (
  <div style={{ display: "flex", gap: 18, opacity: o }}>
    {Array.from({ length: n }).map((_, i) => <div key={i} style={{ width: 22, height: 22, borderRadius: 11, background: c, boxShadow: `0 0 12px ${c}` }} />)}
  </div>
);

// ---------------------------------------------------------------- hook: the second hand cannot be caught
export const HookScene75: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const p = c("Before you can point, it has moved");
  const markO = ramp(t, p + 0.6, 0.3);
  const q = ramp(t, c("So what are we pointing to, when we say now"), 0.6);
  return (
    <AbsoluteFill>
      <At x={960} y={450} o={ramp(t, c("Watch the second hand of a clock"), 0.6)}><BigClock mark={(p + 0.6) * 30} markO={markO} /></At>
      <Items items={[
        ["Before you can point, it has moved", 560, 420, <Hand size={150} />, { pop: true }],
        ["Before you can point, it has moved", 1400, 330, <Wd c={GOLD} s={28}>pointed here</Wd>, { d: 0.8 }],
        ["Before you can point, it has moved", 1400, 390, <Wd c={WARM} s={30}>it has moved on</Wd>, { d: 1.4 }],
        ["If it stayed, it would not be passing", 1400, 560, <Clock size={110} c={DIM} ph={0} />, { pop: true }],
        ["If it stayed, it would not be passing", 1400, 680, <Wd c={DIM} s={26}>if it stayed: not passing</Wd>, { d: 0.4 }],
      ]} />
      <At x={960} y={140} o={q}><Wd c={CHALK} s={46} serif>What are we pointing to, when we say “now”?</Wd></At>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- intro
export const IntroScene75: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["These are my own notes", 960, 330, <Wd c={GOLD} s={58} serif>Time, Physics and the Dharma</Wd>],
      ["These are my own notes", 960, 430, <Wd c={GREEN} s={40} serif>Part 3 · Time Cannot Be Found</Wd>, { d: 0.3 }],
      ["These are my own notes", 960, 560, <Wd c={DIM} s={26}>my own notes · practice and contemplation</Wd>, { d: 0.8 }],
      ["I do not represent any tradition", 960, 630, <Wd c={DIM} s={24}>not speaking for any tradition, school or teacher</Wd>],
      ["of a series of five, one part a day", 960, 740, <K c={GOLD} s={28}>Part 3 of 5 · one part a day</K>, { pop: true }],
    ]} />
  </AbsoluteFill>
);

// ---------------------------------------------------------------- recap of Parts 1 and 2: what each kept
export const RecapScene75: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["physics took away Newton's single clock", 560, 140, <Wd c={ICE} s={34} serif>Part 1 · physics</Wd>],
        ["physics took away Newton's single clock", 560, 250, <SK c={DIM} s={28} at="physics took away Newton's single clock" d={0.8}>a single clock</SK>, { d: 0.2 }],
        ["physics took away Newton's single clock", 560, 330, <SK c={DIM} s={28} at="physics took away Newton's single clock" d={1.6}>an empty stage</SK>, { d: 1 }],
        ["and kept spacetime as what is there", 560, 520, <Box c={WARM} w={440} title="kept" sub="spacetime, as what is there" />, { pop: true }],
        ["the brain sciences found the now built", 1360, 140, <Wd c={VIOLET} s={34} serif>Part 2 · the brain sciences</Wd>],
        ["the brain sciences found the now built", 1360, 250, <Wd c={CHALK} s={28}>the now: built</Wd>, { d: 0.4 }],
        ["and duration named on change", 1360, 330, <Wd c={CHALK} s={28}>duration: named on change</Wd>],
        ["and kept the mind as the container", 1360, 520, <Box c={WARM} w={440} title="kept" sub="the mind, as the container" />, { pop: true }],
      ]} />
      <At x={1360} y={700} o={ramp(t, c("and kept the mind as the container") + 0.8, 0.6) * 0.7}>
        <div style={{ width: 300, height: 110, borderRadius: 22, border: `3px dashed ${VIOLET}` }} />
      </At>
      <At x={560} y={700} o={ramp(t, c("and kept spacetime as what is there") + 0.8, 0.6) * 0.7}><Waves w={300} c={TEAL} /></At>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- the tool: defined only in relation, not on its own
export const ToolScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const rel = ramp(t, c("what is defined only in relation to something else"), 0.8);
  const alone = ramp(t, c("cannot also stand on its own"), 1.2);
  const xa = 760 - 160 * alone, xb = 1160 + 160 * alone;
  return (
    <AbsoluteFill>
      <Items items={[
        ["The tool is the one", 960, 120, <Wd c={GOLD} s={44} serif>The tool</Wd>],
        ["The tool is the one", 960, 195, <Wd c={DIM} s={26}>used throughout the Middle Way verses</Wd>, { d: 0.6 }],
      ]} />
      <Svg>
        <g opacity={rel}>
          <circle cx={xa} cy={400} r={80} fill={`${TEAL}1c`} stroke={TEAL} strokeWidth={4} />
          <circle cx={xb} cy={400} r={80} fill={`${ICE}1c`} stroke={ICE} strokeWidth={4} strokeDasharray={alone > 0.5 ? "10 10" : undefined} opacity={1 - 0.5 * alone} />
          <line x1={xa + 80} y1={400} x2={xb - 80} y2={400} stroke={GOLD} strokeWidth={4} opacity={1 - alone} />
          <text x={xa} y={410} textAnchor="middle" fill={CHALK} fontSize={30} fontFamily="SourceSans">this</text>
          <text x={xb} y={410} textAnchor="middle" fill={CHALK} fontSize={30} fontFamily="SourceSans">that</text>
        </g>
      </Svg>
      <Items items={[
        ["what is defined only in relation to something else", 960, 360, <Wd c={GOLD} s={24}>defined in relation</Wd>, { d: 0.6, until: "cannot also stand on its own" }],
        ["cannot also stand on its own", 1320, 530, <Wd c={WARM} s={26}>on its own? not found</Wd>, { d: 1 }],
        ["cannot also stand on its own", 960, 620, <K c={GOLD} s={30}>defined only in relation · cannot also stand alone</K>, { d: 1.6, pop: true }],
        ["His chapter on time is only six verses long", 960, 720, <Dots n={6} c={GOLD} />, { pop: true }],
        ["His chapter on time is only six verses long", 960, 780, <Wd c={CHALK} s={26}>the chapter on time: six verses</Wd>, { d: 0.4 }],
        ["It took me much longer than six verses to digest it", 960, 840, <Wd c={DIM} s={24}>digesting them took much longer</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- motion: the stretch being crossed now has no width
export const MotionScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const w = c("Walk across a room");
  const walk = Math.min(1, Math.max(0, (t - w) / 14));
  const fx = 420 + 1080 * walk;
  const div = ramp(t, c("The floor divides into what is behind the foot"), 0.6);
  const look = ramp(t, c("Look for the stretch being crossed now"), 0.8);
  const nw = ramp(t, c("It has no width of its own"), 1.2);
  const gap = 120 * (1 - nw);
  return (
    <AbsoluteFill>
      <Items items={[["His chapter on motion looks at the present moment itself", 960, 120, <Wd c={CHALK} s={42} serif>Crossing a room</Wd>]]} />
      <At x={fx} y={430} o={ramp(t, w, 0.5)}><Person c={GOLD} size={150} /></At>
      <Svg>
        <line x1={420} y1={520} x2={1500} y2={520} stroke={DIM} strokeWidth={4} opacity={ramp(t, w, 0.5) * (1 - div)} />
        <line x1={420} y1={520} x2={fx} y2={520} stroke={TEAL} strokeWidth={8} strokeLinecap="round" opacity={div} />
        <line x1={fx} y1={520} x2={1500} y2={520} stroke={ICE} strokeWidth={8} strokeDasharray="14 12" opacity={div} />
        <g opacity={look}>
          <rect x={960 - 340} y={610} width={680} height={110} rx={16} fill="rgba(10,12,30,0.7)" stroke={GOLD} strokeWidth={2} />
          <line x1={650} y1={665} x2={960 - gap / 2} y2={665} stroke={TEAL} strokeWidth={10} strokeLinecap="round" />
          <line x1={960 + gap / 2} y1={665} x2={1270} y2={665} stroke={ICE} strokeWidth={10} strokeDasharray="14 12" />
          <rect x={960 - gap / 2} y={640} width={Math.max(0, gap)} height={50} fill={`${GOLD}33`} stroke={GOLD} strokeWidth={2} strokeDasharray="6 6" opacity={1 - nw} />
          <circle cx={960} cy={665} r={7} fill={GOLD} opacity={nw} />
        </g>
      </Svg>
      <Items items={[
        ["The floor divides into what is behind the foot", 600, 580, <Wd c={TEAL} s={26}>crossed</Wd>, { d: 0.4 }],
        ["The floor divides into what is behind the foot", 1360, 580, <Wd c={ICE} s={26}>not yet crossed</Wd>, { d: 1.2 }],
        ["Look for the stretch being crossed now", 960, 760, <Wd c={GOLD} s={26}>the stretch being crossed now?</Wd>, { until: "It has no width of its own" }],
        ["It has no width of its own", 960, 760, <Wd c={GOLD} s={28}>no width of its own</Wd>, { d: 0.6 }],
        ["The present is not a floor to stand on", 960, 830, <SK c={DIM} s={26} at="The present is not a floor to stand on" d={1}>a floor called “now”</SK>],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- the felt window is fine; a present with its own width is denied
export const WindowScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const win = ramp(t, c("The brain sciences say the felt present is a window"), 1);
  const den = c("What he denies is a present with a width of its own");
  return (
    <AbsoluteFill>
      <Items items={[
        ["The brain sciences say the felt present is a window", 960, 120, <Wd c={CHALK} s={42} serif>Two kinds of width</Wd>],
        ["The brain sciences say the felt present is a window", 560, 280, <Head p={1} c={VIOLET} s={0.6} />, { pop: true }],
        ["The brain sciences say the felt present is a window", 560, 520, <Wd c={VIOLET} s={26}>the felt present: a few seconds</Wd>, { d: 0.8 }],
        ["is not contradicting that", 560, 600, <K c={GREEN} s={26}>no contradiction</K>, { pop: true }],
        ["The window is how the brain works", 560, 680, <Wd c={CHALK} s={24}>how the brain works, and it works well</Wd>],
        ["What he denies is a present with a width of its own", 1360, 520, <SK c={DIM} s={26} at="a slice that would be there whatever was happening" d={1}>a width of its own</SK>, { d: 0.4 }],
        ["a slice that would be there whatever was happening", 1360, 600, <Note c={DIM} s={22} w={460}>a slice that would be there whatever was happening</Note>],
      ]} />
      <Svg>
        <rect x={560 - 70 * win} y={250} width={140 * win} height={70} rx={10} fill={`${GOLD}22`} stroke={GOLD} strokeWidth={3} opacity={win} />
        <g opacity={ramp(t, den, 0.6) * (1 - 0.5 * ramp(t, c("a slice that would be there whatever was happening") + 1, 0.6))}>
          <rect x={1260} y={230} width={200} height={200} fill="none" stroke={DIM} strokeWidth={4} strokeDasharray="12 10" />
          <line x1={1100} y1={330} x2={1260} y2={330} stroke={TEAL} strokeWidth={6} />
          <line x1={1460} y1={330} x2={1620} y2={330} stroke={ICE} strokeWidth={6} strokeDasharray="12 10" />
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- the instant: arise, abide, cease, each needing its own
const PH: [string, string, number][] = [["arise", TEAL, 560], ["abide", GOLD, 960], ["cease", VIOLET, 1360]];
export const InstantScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const s0 = ramp(t, c("the conditioned is supposed to arise, abide and cease"), 0.8);
  const l = c("Look for each phase as a thing");
  const l1 = ramp(t, l + 0.6, 0.6), l2 = ramp(t, l + 1.6, 0.6), l3 = ramp(t, l + 2.6, 0.6);
  const fade = 1 - 0.75 * ramp(t, c("Like a magic show, like a dream, like a city in the clouds"), 0.8);
  const off = [-1, 0, 1];
  return (
    <AbsoluteFill>
      <Items items={[["He goes one level finer", 960, 110, <Wd c={CHALK} s={42} serif>Within one moment</Wd>]]} />
      <Svg>
        <g opacity={fade}>
          {PH.map(([lab, col, x]) => (
            <g key={lab}>
              <circle cx={x} cy={260} r={64} fill={`${col}1c`} stroke={col} strokeWidth={4} opacity={s0} />
              <text x={x} y={270} textAnchor="middle" fill={CHALK} fontSize={30} fontFamily="SourceSans" opacity={s0}>{lab}</text>
              {off.map((a, i) => {
                const x1 = x + a * 120;
                return (
                  <g key={i}>
                    <line x1={x} y1={324} x2={x1} y2={396} stroke={col} strokeWidth={2} opacity={l1 * 0.6} />
                    <circle cx={x1} cy={420} r={24} fill="none" stroke={PH[i][1]} strokeWidth={3} opacity={l1} />
                    {off.map((b, k) => {
                      const x2 = x1 + b * 38;
                      return (
                        <g key={k}>
                          <circle cx={x2} cy={500} r={9} fill="none" stroke={PH[k][1]} strokeWidth={2} opacity={l2} />
                          {off.map((d, m) => <circle key={m} cx={x2 + d * 11} cy={545} r={3} fill={PH[m][1]} opacity={l3} />)}
                        </g>
                      );
                    })}
                  </g>
                );
              })}
            </g>
          ))}
        </g>
      </Svg>
      <Items items={[
        ["Look for each phase as a thing", 960, 600, <Wd c={WARM} s={26}>each needs its own arising, abiding and ceasing</Wd>, { d: 0.6 }],
        ["without end", 960, 650, <Wd c={WARM} s={28}>without end</Wd>],
        ["Like a magic show, like a dream, like a city in the clouds", 560, 400, <K c={ROSE} s={30}>a magic show</K>, { pop: true }],
        ["Like a magic show, like a dream, like a city in the clouds", 960, 400, <K c={VIOLET} s={30}>a dream</K>, { d: 0.8, pop: true }],
        ["Like a magic show, like a dream, like a city in the clouds", 1360, 400, <K c={ICE} s={30}>a city in the clouds</K>, { d: 1.6, pop: true }],
        ["The instant is not a little unit standing on its own either", 960, 760, <SK c={DIM} s={28} at="The instant is not a little unit standing on its own either" d={1}>the instant: a little unit on its own</SK>],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- without formation, with it: one seeing
export const OneSeeingScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const w = c("With it, the two truths are one seeing");
  const merge = ramp(t, w + 0.6, 1.4);
  return (
    <AbsoluteFill>
      <Phase to="The precision of the clocks is not evidence">
        <Items items={[
          ["Without formation, the conventional looks like mere words", 560, 140, <Wd c={DIM} s={34} serif>without formation</Wd>],
          ["Without formation, the conventional looks like mere words", 560, 280, <K c={DIM} s={26}>mere words</K>, { d: 0.8 }],
          ["Without formation, the conventional looks like mere words", 560, 360, <div style={{ width: 380, height: 50, borderRadius: 10, border: `3px dashed ${DIM}` }} />, { d: 1.2 }],
          ["Without formation, the conventional looks like mere words", 560, 360, <Wd c={DIM} s={22}>a given, underneath</Wd>, { d: 1.2 }],
          ["and the ultimate becomes the endless not inherent", 560, 470, <Wd c={WARM} s={24}>not inherent, not inherent, not inherent…</Wd>],
          ["With it, the two truths are one seeing", 1360, 140, <Wd c={GOLD} s={34} serif>with it</Wd>],
          ["With it, the two truths are one seeing", 1360, 520, <Wd c={GOLD} s={36} serif>one seeing</Wd>, { d: 1.8 }],
        ]} />
        <Svg>
          <g opacity={ramp(t, w, 0.6)}>
            <circle cx={1360 - 90 * (1 - merge)} cy={340} r={90} fill={`${TEAL}1c`} stroke={TEAL} strokeWidth={4} />
            <circle cx={1360 + 90 * (1 - merge)} cy={340} r={90} fill={`${GOLD}1c`} stroke={GOLD} strokeWidth={4} />
          </g>
        </Svg>
        <At x={1360} y={340} o={ramp(t, w, 0.6) * (1 - merge)}><Wd c={CHALK} s={22}>conventional · ultimate</Wd></At>
      </Phase>
      <Phase from="The precision of the clocks is not evidence">
        <Items items={[
          ["The precision of the clocks is not evidence", 960, 300, <div style={{ display: "flex", gap: 50 }}><Clock size={140} c={ICE} /><Clock size={140} c={TEAL} /></div>, { pop: true }],
          ["The precision of the clocks is not evidence", 960, 470, <SK c={DIM} s={28} at="It is formation at work" d={0.3}>evidence of a given time behind them</SK>, { d: 0.6 }],
          ["It is formation at work", 960, 580, <K c={GOLD} s={32}>formation at work</K>, { d: 0.6, pop: true }],
          ["relativity is a superb account", 960, 690, <Wd c={ICE} s={28}>relativity: how clock readings form and agree</Wd>],
        ]} />
      </Phase>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- the pressure gone: purity and freedom
export const TasteScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const pr = c("What went was a pressure");
  const press = ramp(t, c("When the given fell away, nothing was taken from the clocks"), 0.6) * (1 - ramp(t, pr + 1.4, 1.2));
  const light = ramp(t, c("the same regularities feel light"), 1);
  const bob = Math.sin(t * 1.6) * 8 * light;
  return (
    <AbsoluteFill>
      <At x={960} y={220} o={press * 0.9}>
        <div style={{ width: 900, height: 90, borderRadius: 14, border: `3px dashed ${DIM}`, background: `${DIM}22`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Wd c={DIM} s={24}>a something behind, pushed against</Wd>
        </div>
      </At>
      <Items items={[
        ["When the given fell away, nothing was taken from the clocks", 560, 430 + bob, <Clock size={120} c={ICE} />, { pop: true }],
        ["When the given fell away, nothing was taken from the clocks", 960, 430 - bob, <K c={TEAL} s={28}>the trains</K>, { d: 0.6, pop: true }],
        ["When the given fell away, nothing was taken from the clocks", 1360, 430 + bob, <K c={GOLD} s={28}>the afternoon</K>, { d: 1.2, pop: true }],
        ["What went was a pressure", 960, 560, <Wd c={WARM} s={28}>what went: a pressure</Wd>, { d: 0.4 }],
        ["the same regularities feel light", 960, 630, <Wd c={GREEN} s={30}>the same regularities, light</Wd>],
        ["Seeing dependencies is not only about intimacy", 960, 720, <Wd c={CHALK} s={26}>not only intimacy</Wd>],
        ["a clean and clear taste of purity and freedom", 960, 800, <Wd c={GOLD} s={44} serif>purity and freedom</Wd>, { d: 0.6 }],
      ]} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- the three views seen through
const Views: React.FC<{ on: number }> = ({ on }) => (
  <div style={{ display: "flex", gap: 30 }}>
    {[["absolute", ICE], ["relative", TEAL], ["perceived", VIOLET]].map(([l, col], i) => (
      <div key={l} style={{ opacity: i === on ? 1 : 0.35 }}><K c={col} s={26}>{l}</K></div>
    ))}
  </div>
);
export const AbsoluteScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const look = ramp(t, c("The enquiry looks for that nature and does not find it"), 1.4);
  return (
    <AbsoluteFill>
      <Items items={[
        ["Now look back at the three earlier views", 960, 110, <Views on={0} />],
        ["They were not simply replaced", 960, 200, <Wd c={DIM} s={28}>not replaced</Wd>, { until: "They were seen through" }],
        ["They were seen through", 960, 200, <Wd c={GOLD} s={36} serif>seen through</Wd>],
        ["Absolute time was a time with its own nature", 960, 360, <Waves w={520} />, { pop: true }],
        ["Absolute time was a time with its own nature", 960, 500, <SK c={ICE} s={28} at="The enquiry looks for that nature and does not find it" d={1.6}>a time with its own nature, of itself</SK>, { d: 0.6 }],
        ["The enquiry looks for that nature and does not find it", 960, 640, <Wd c={GOLD} s={30}>looked for: not found</Wd>, { d: 1.2 }],
      ]} />
      <Svg>
        <circle cx={700 + 520 * look} cy={360} r={70} fill="none" stroke={GOLD} strokeWidth={4} opacity={ramp(t, c("The enquiry looks for that nature and does not find it"), 0.4) * (1 - 0.6 * ramp(t, c("The enquiry looks for that nature and does not find it") + 2, 0.6))} />
      </Svg>
    </AbsoluteFill>
  );
};
export const RelativeScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const fr = ramp(t, c("A frame is a frame only in relation"), 0.8);
  return (
    <AbsoluteFill>
      <Items items={[
        ["Relative time kept spacetime, the fields and the frames", 960, 110, <Views on={1} />],
        ["Relative time kept spacetime, the fields and the frames", 960, 330, <div style={{ transform: "scale(0.7)" }}><Grid bend={0.3} c={TEAL} /></div>, { pop: true }],
        ["The enquiry asks the same question of them", 960, 200, <Wd c={GOLD} s={30}>the same question, asked of them</Wd>],
        ["A frame is a frame only in relation", 960, 560, <Wd c={CHALK} s={26}>a frame: only in relation to what it frames, and to other frames</Wd>, { d: 1 }],
        ["Relativity was not wrong", 720, 680, <K c={GREEN} s={32}>not wrong</K>, { pop: true }],
        ["It was not finished", 1200, 680, <K c={GOLD} s={32}>not finished</K>, { pop: true }],
      ]} />
      <Svg>
        <g opacity={fr}>
          <rect x={560} y={270} width={180} height={130} fill="none" stroke={ICE} strokeWidth={4} />
          <rect x={1180} y={270} width={180} height={130} fill="none" stroke={ROSE} strokeWidth={4} transform="rotate(-8 1270 335)" />
          <line x1={740} y1={335} x2={1180} y2={335} stroke={GOLD} strokeWidth={3} strokeDasharray="10 8" />
        </g>
      </Svg>
    </AbsoluteFill>
  );
};
export const PerceivedScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const kn = ramp(t, c("The knower is defined only with the known"), 0.8);
  const x = ramp(t, c("The mind is not found as a container") + 1, 0.8);
  return (
    <AbsoluteFill>
      <Items items={[
        ["Perceived time moved time into the mind", 960, 110, <Views on={2} />],
        ["Perceived time moved time into the mind", 560, 400, <Head p={1} c={VIOLET} s={0.75} />, { pop: true }],
        ["The enquiry asks the same question of the mind", 960, 200, <Wd c={GOLD} s={30}>the same question, asked of the mind</Wd>],
        ["The knower is defined only with the known", 1300, 560, <Wd c={CHALK} s={26}>the knower: only with the known</Wd>, { d: 0.6 }],
        ["The knower is defined only with the known", 1300, 620, <Wd c={DIM} s={24}>as the present only with the past</Wd>, { d: 1.4 }],
        ["The mind is not found as a container", 560, 640, <SK c={DIM} s={26} at="The mind is not found as a container" d={1}>a container that time happens inside</SK>],
        ["any more than spacetime was", 960, 760, <Wd c={TEAL} s={28}>any more than spacetime was</Wd>],
      ]} />
      <At x={560} y={420} o={ramp(t, c("Perceived time moved time into the mind") + 0.6, 0.6) * (1 - 0.6 * x)}>
        <div style={{ width: 150, height: 110, borderRadius: 18, border: `3px dashed ${VIOLET}` }} />
      </At>
      <At x={560} y={420} o={x}><Cross p={x} size={170} /></At>
      <Svg>
        <g opacity={kn}>
          <circle cx={1180} cy={400} r={22} fill={GOLD} style={{ filter: `drop-shadow(0 0 8px ${GOLD})` }} />
          <circle cx={1420} cy={400} r={22} fill={ICE} style={{ filter: `drop-shadow(0 0 8px ${ICE})` }} />
          <DrawPath d="M 1202 400 L 1398 400" p={kn} color={CHALK} width={3} len={200} />
          <text x={1180} y={460} textAnchor="middle" fill={GOLD} fontSize={24} fontFamily="SourceSans">knower</text>
          <text x={1420} y={460} textAnchor="middle" fill={ICE} fontSize={24} fontFamily="SourceSans">known</text>
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- frameworks, and no fourth place
export const FrameworkScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const four = c("does not offer a fourth place for time to be");
  const x4 = ramp(t, four + 1.2, 0.8);
  const pics: [React.ReactNode, string, string][] = [
    [<Waves w={200} />, ICE, "a river"], [<div style={{ transform: "scale(0.24)" }}><Grid c={TEAL} /></div>, TEAL, "spacetime"], [<Head p={1} s={0.4} />, VIOLET, "the mind"],
  ];
  return (
    <AbsoluteFill>
      <Items items={[
        ["So the change was not from one picture to a better picture", 960, 110, <Wd c={CHALK} s={38} serif>not a better picture</Wd>],
        ...pics.map(([n, col, l], i): [string, number, number, React.ReactNode, { d?: number; pop?: boolean }] =>
          ["Each picture was a framework", 400 + i * 380, 320, <div><Frame w={300} h={180} c={col}>{n}</Frame><div style={{ marginTop: 8 }}><Wd c={col} s={24}>{l}</Wd></div></div>, { d: i * 0.4, pop: true }]),
        ["and worked within its domain", 780, 480, <K c={GREEN} s={26}>each worked within its domain</K>, { pop: true }],
        ["All three rested on the same inherent view", 780, 590, <div style={{ width: 1100, height: 60, borderRadius: 12, border: `3px dashed ${WARM}` }} />],
        ["taking the framework as something found", 780, 590, <SK c={DIM} s={24} at="does not offer a fourth place for time to be" d={0}>the framework, found, standing on its own</SK>],
        ["does not offer a fourth place for time to be", 1560, 320, <Frame w={220} h={180} c={DIM} dashed><Wd c={DIM} s={60}>?</Wd></Frame>, { pop: true }],
        ["It stops asking where", 960, 740, <Wd c={GOLD} s={48} serif>It stops asking where.</Wd>],
      ]} />
      <At x={1560} y={320} o={x4}><Cross p={x4} size={200} /></At>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- try this
export const TryScene75: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const lk = c("look for it apart from the moments it is meant to hold");
  const nf = ramp(t, c("Notice that nothing extra is found"), 0.8);
  const ITEMS: [string, string, string, number][] = [
    ["a frozen block", ICE, "Try this. When a frozen block", 0], ["a timeless now", GOLD, "a timeless now, or a mind that holds all moments", 0],
    ["a mind holding all moments", VIOLET, "a timeless now, or a mind that holds all moments", 1.4],
  ];
  return (
    <AbsoluteFill>
      <Items items={[
        ["Try this. When a frozen block", 960, 110, <Wd c={GOLD} s={44} serif>Try this</Wd>],
        ...ITEMS.map(([l, col, cue, d], i): [string, number, number, React.ReactNode, { d?: number; pop?: boolean }] =>
          [cue, 480 + i * 480, 280, <div style={{ opacity: 1 - 0.6 * nf }}><Frame w={380} h={120} c={col} dashed><Wd c={col} s={26}>{l}</Wd></Frame></div>, { d: d + 0.4, pop: true }]),
        ["look for it apart from the moments it is meant to hold", 960, 480, <Dots n={12} c={TEAL} />, { pop: true }],
        ["look for it apart from the moments it is meant to hold", 960, 560, <Wd c={CHALK} s={28}>look for it apart from the moments</Wd>, { d: 0.6 }],
        ["Notice that nothing extra is found", 960, 690, <K c={GREEN} s={32}>nothing extra is found</K>, { pop: true }],
      ]} />
      <Svg>
        <circle cx={480 + 960 * ramp(t, lk + 0.8, 4)} cy={400} r={46} fill="none" stroke={GOLD} strokeWidth={4} opacity={ramp(t, lk + 0.6, 0.4) * (1 - nf)} />
      </Svg>
      {[0, 1, 2].map((i) => <At key={i} x={480 + i * 480} y={280} o={nf}><Cross p={nf} size={130} /></At>)}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- next
export const NextScene75: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["Next, in Part", 960, 300, <Wd c={DIM} s={30}>Next · Part 4</Wd>],
        ["the decoding that joins the logic and the taste", 960, 400, <Wd c={CHALK} s={34}>the decoding that joins the logic and the taste</Wd>],
        ["Apart from these, there is no that", 960, 520, <Wd c={GREEN} s={52} serif>Apart from these, there is no that</Wd>, { pop: true }],
      ]} />
      <At x={960} y={680} o={ramp(t, c("Apart from these, there is no that") + 0.8, 0.8)}><Wd c={DIM} s={24}>atr-passerby.com</Wd></At>
    </AbsoluteFill>
  );
};
