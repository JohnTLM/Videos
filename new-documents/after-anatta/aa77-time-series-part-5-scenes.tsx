// Bonus video: Time, Physics and the Dharma, Part 5: One Complete Stroke (AA77).
// (Script: new-documents/after-anatta/aa77-time-series-part-5-script.md. Owner, 12 Dec 2026: no script approval
// needed for the five Time parts, "For all the parts when I m asleep".)
// Reuses the AA72 v2 part D scenes for the paragraphs kept word for word (the taste in ordinary moments to the clock on
// the wall), without the production paragraph (now in Part 4); new scenes in aa77/.
// Stance: a container, a timeless Now, a cosmic moment or a watcher is drawn only to be struck out or dashed; clocks
// keep working.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Background, Bokeh, Mood, Scene, useCue } from "../lib";
import { PHRASES_D, ORDER_D } from "./aa72/v2d";
import {
  PHRASES_77, PHRASES_77_BEING, PHRASES_77_HERE, PHRASES_77_END,
  HookScene77, IntroScene77, RecapScene77, BeingTimeScene, ViewTasteScene, NoHereScene, HourScene, TryScene77, ViewsScene,
} from "./aa77/scenes";

// Cue phrases in narration order (makeCues searches forward). seg(list, from, to): the run from `from` to `to`.
const seg = (list: string[], from: string, to: string) => {
  const i = list.indexOf(from), j = list.indexOf(to);
  if (i < 0 || j < i) throw new Error(`AA77: bad phrase range ${from} .. ${to}`);
  return list.slice(i, j + 1);
};
const D = PHRASES_D;
export const PHRASES = [
  ...PHRASES_77,
  ...seg(D, "the taste came in ordinary moments", "One appearing, seen without the framework"),
  ...PHRASES_77_BEING,
  ...seg(D, "Listen to a clock", "That is the subjective become objective, tasted"),
  ...PHRASES_77_HERE,
  ...seg(D, "The bell rings at noon", "Intimate, and light"),
  // (the production paragraph, "And the seamless taste opens the next insight", moved to Part 4)
  ...seg(D, "Think of a rainbow", "What goes is only the extra picture"),
  ...PHRASES_77_END,
  ...seg(D, "So look at the clock on the wall", "Time, fully working, and nowhere found"),
];

// AA74's moods, with AA72's huayan and newton for the reused part D scenes.
const M = {
  open: { a: "rgba(40,60,120,0.5)", b: "rgba(90,60,140,0.42)", c: "rgba(40,90,110,0.32)" },
  newton: { a: "rgba(150,110,60,0.42)", b: "rgba(60,50,110,0.44)", c: "rgba(120,90,50,0.3)" },
  einstein: { a: "rgba(40,90,140,0.46)", b: "rgba(70,50,130,0.44)", c: "rgba(40,110,120,0.32)" },
  mind: { a: "rgba(120,60,120,0.44)", b: "rgba(50,60,120,0.44)", c: "rgba(140,90,110,0.3)" },
  enquiry: { a: "rgba(60,110,80,0.46)", b: "rgba(150,120,60,0.34)", c: "rgba(40,80,100,0.32)" },
  hurdle: { a: "rgba(150,70,60,0.42)", b: "rgba(60,50,120,0.44)", c: "rgba(150,110,60,0.3)" },
  truths: { a: "rgba(170,120,50,0.46)", b: "rgba(50,70,130,0.42)", c: "rgba(60,110,90,0.3)" },
  huayan: { a: "rgba(160,110,50,0.48)", b: "rgba(110,50,90,0.42)", c: "rgba(60,90,130,0.32)" },
  night: { a: "rgba(12,14,40,0.75)", b: "rgba(30,25,70,0.5)", c: "rgba(10,20,40,0.5)" },
};
type Kk = keyof typeof M;
type Row = [string, Kk, React.ReactNode];

const b = (cue: string): Row => {
  const r = ORDER_D.find(([c]) => c === cue);
  if (!r) throw new Error("AA77: no AA72 scene " + cue);
  return r as Row;
};

const ORDER: Row[] = [
  ["Wash a cup", "enquiry", <HookScene77 />],
  ["These are my own notes", "open", <IntroScene77 />],
  ["the logic and the taste were decoded as one", "truths", <RecapScene77 />],
  b("the taste came in ordinary moments"),
  b("gathered this into one formula, the ten times"),
  b("Without the time framework, what is here is one complete stroke"),
  ["reads a common phrase, for the time being", "truths", <BeingTimeScene />],
  ["So far this series has mostly given the view", "enquiry", <ViewTasteScene />],
  b("Listen to a clock"),
  ["Listen again", "mind", <NoHereScene />],
  ["Sit in the dentist's chair", "mind", <HourScene />],
  b("The bell rings at noon"),
  b("On the mountain, nothing feels faster"),
  b("Think of a rainbow"),
  b("Waiting is just waiting"),
  ["Try this", "enquiry", <TryScene77 />],
  ["My view of time changed four times", "truths", <ViewsScene />],
  b("So look at the clock on the wall"),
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
