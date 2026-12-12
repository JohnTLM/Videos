// Bonus video: Time, Physics and the Dharma, Part 3: Time Cannot Be Found (AA75).
// (Script: new-documents/after-anatta/aa75-time-series-part-3-script.md. Owner, 12 Dec 2026: no script approval
// needed for the five Time parts, "For all the parts when I m asleep".)
// Reuses the AA72 v2 scenes for the paragraphs kept word for word (AA72 v2 paragraphs 31-34 and 35-40); new scenes in
// aa75/. Stance: time as a thing, a container, a given behind clocks, a timeless now or a mind holding moments are
// drawn only to be struck out or dashed; clocks keep working and agreeing.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Background, Bokeh, Mood, Scene, useCue } from "../lib";
import { PHRASES_B, ORDER_B } from "./aa72/v2b";
import { PHRASES_C, ORDER_C } from "./aa72/v2c";
import {
  PHRASES_75, PHRASES_75_TOOL, PHRASES_75_PRESENT, PHRASES_75_END,
  HookScene75, IntroScene75, RecapScene75, ToolScene, MotionScene, WindowScene, InstantScene, OneSeeingScene, TasteScene,
  AbsoluteScene, RelativeScene, PerceivedScene, FrameworkScene, TryScene75, NextScene75,
} from "./aa75/scenes";

// Cue phrases in narration order (makeCues searches forward). seg(list, from, to): the run from `from` to `to`.
const seg = (list: string[], from: string, to: string) => {
  const i = list.indexOf(from), j = list.indexOf(to);
  if (i < 0 || j < i) throw new Error(`AA75: bad phrase range ${from} .. ${to}`);
  return list.slice(i, j + 1);
};
const B = PHRASES_B, C = PHRASES_C;
export const PHRASES = [
  ...PHRASES_75,
  ...seg(B, "The first three views each asked: where is time", "as a thing in its own right, anywhere"),
  ...PHRASES_75_TOOL,
  ...seg(B, "What makes the present the present", "The Dharma looks for the actors as well"),
  ...PHRASES_75_PRESENT,
  ...seg(C, "I want to be honest about how this went for me", "Looked for, no single time is found"),
  ...PHRASES_75_END,
];

const M = {
  open: { a: "rgba(40,60,120,0.5)", b: "rgba(90,60,140,0.42)", c: "rgba(40,90,110,0.32)" },
  einstein: { a: "rgba(40,90,140,0.46)", b: "rgba(70,50,130,0.44)", c: "rgba(40,110,120,0.32)" },
  mind: { a: "rgba(120,60,120,0.44)", b: "rgba(50,60,120,0.44)", c: "rgba(140,90,110,0.3)" },
  enquiry: { a: "rgba(60,110,80,0.46)", b: "rgba(150,120,60,0.34)", c: "rgba(40,80,100,0.32)" },
  hurdle: { a: "rgba(150,70,60,0.42)", b: "rgba(60,50,120,0.44)", c: "rgba(150,110,60,0.3)" },
  truths: { a: "rgba(170,120,50,0.46)", b: "rgba(50,70,130,0.42)", c: "rgba(60,110,90,0.3)" },
  night: { a: "rgba(12,14,40,0.75)", b: "rgba(30,25,70,0.5)", c: "rgba(10,20,40,0.5)" },
};
type Kk = keyof typeof M;
type Row = [string, Kk, React.ReactNode];

const pick = (order: [string, string, React.ReactNode][], cue: string): Row => {
  const r = order.find(([c]) => c === cue);
  if (!r) throw new Error("AA75: no AA72 scene " + cue);
  if (!(r[1] in M)) throw new Error("AA75: no mood " + r[1]);
  return r as Row;
};
const b = (cue: string) => pick(ORDER_B, cue);
const cc = (cue: string) => pick(ORDER_C, cue);

const ORDER: Row[] = [
  ["Watch the second hand of a clock", "open", <HookScene75 />],
  ["These are my own notes", "open", <IntroScene75 />],
  ["physics took away Newton's single clock", "einstein", <RecapScene75 />],
  b("The first three views each asked: where is time"),
  ["The tool is the one", "enquiry", <ToolScene />],
  b("What makes the present the present"),
  b("Relativity showed that now, across distance"),
  b("a time that does not stay is not grasped"),
  b("if time depends on things, how could there be time without things"),
  ["His chapter on motion looks at the present moment itself", "enquiry", <MotionScene />],
  ["The brain sciences say the felt present is a window", "mind", <WindowScene />],
  ["He goes one level finer", "enquiry", <InstantScene />],
  cc("I want to be honest about how this went for me"),
  cc("This was the most difficult hurdle for me"),
  cc("That was a big breakthrough"),
  cc("Take it step by step"),
  cc("So what feels objectively real is patterns meeting"),
  cc("Without that second half, negation becomes a habit"),
  cc("Put the two halves together"),
  cc("Conventional truth is not a lower"),
  cc("One appearing, met two ways"),
  ["Without formation, the conventional looks like mere words", "truths", <OneSeeingScene />],
  ["When the given fell away, nothing was taken from the clocks", "truths", <TasteScene />],
  ["Now look back at the three earlier views", "enquiry", <AbsoluteScene />],
  ["Relative time kept spacetime, the fields and the frames", "einstein", <RelativeScene />],
  ["Perceived time moved time into the mind", "mind", <PerceivedScene />],
  ["So the change was not from one picture to a better picture", "enquiry", <FrameworkScene />],
  ["Try this. When a frozen block", "enquiry", <TryScene75 />],
  ["Next, in Part", "night", <NextScene75 />],
];

export const Body: React.FC = () => {
  const c = useCue();
  const moods: Mood[] = [];
  ORDER.forEach(([cue, k], i) => {
    const s = i ? c(cue, 0.6) : 0;
    const next = i + 1 < ORDER.length ? c(ORDER[i + 1][0], 0.6) : s + 9999;
    moods.push({ t: s + (i ? 1.2 : 0), ...M[k] }, { t: next - 0.3, ...M[k] });
  });
  return (
    <AbsoluteFill>
      <Background moods={moods} />
      <Bokeh />
      {ORDER.map(([cue, , node], i) => {
        const from = i ? c(cue, 0.5) : 0;
        const to = i + 1 < ORDER.length ? c(ORDER[i + 1][0], 0.9) : 1e9;
        return <Scene key={i} from={Math.max(0, from)} to={to}>{node}</Scene>;
      })}
    </AbsoluteFill>
  );
};
