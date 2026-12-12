// Bonus video: Time, Physics and the Dharma, Part 4: Apart from These, There Is No That (AA76).
// (Script: new-documents/after-anatta/aa76-time-series-part-4-script.md. Owner, 12 Dec 2026: no script approval
// needed for the five Time parts, "For all the parts when I m asleep".)
// Reuses the AA72 v2 scenes for the paragraphs kept word for word (the decoding, nothing installed, the blend, the
// world side, the other way, the formula, empty conditions, production, the drift, the chain); new scenes in aa76/.
// Stance: a seer, watcher, witness, ground, a time behind the events or a producer is drawn only to be struck out or
// dashed; clocks keep working.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Background, Bokeh, Mood, Scene, useCue } from "../lib";
import { PHRASES_C, ORDER_C } from "./aa72/v2c";
import { PHRASES_D, ORDER_D } from "./aa72/v2d";
import {
  PHRASES_76, PHRASES_76_BOTH, PHRASES_76_END,
  HookScene76, IntroScene76, RecapScene76, DesignationScene, BothWaysScene, SeamlessScene, TryScene76, TryProduceScene,
  NextScene76,
} from "./aa76/scenes";

// Cue phrases in narration order (makeCues searches forward). seg(list, from, to): the run from `from` to `to`.
const seg = (list: string[], from: string, to: string) => {
  const i = list.indexOf(from), j = list.indexOf(to);
  if (i < 0 || j < i) throw new Error(`AA76: bad phrase range ${from} .. ${to}`);
  return list.slice(i, j + 1);
};
const C = PHRASES_C, D = PHRASES_D;
export const PHRASES = [
  ...PHRASES_76,
  ...seg(C, "Now the path ends in just seeing", "The totality is the presence"),
  ...PHRASES_76_BOTH,
  ...seg(C, "Read it the other way", "for whom emptiness is possible, everything is possible"),
  ...seg(D, "And the seamless taste opens the next insight", "It is not how things are"),
  ...seg(C, "Without this decoding, the view and the taste drift apart", "What is gone is the maker behind it, not the order"),
  ...seg(D, "So the whole path links up as one chain", "And the last link is one complete stroke"),
  ...PHRASES_76_END,
];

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

const pick = (rows: [string, string, React.ReactNode][], cue: string): Row => {
  const r = rows.find(([c]) => c === cue);
  if (!r) throw new Error("AA76: no AA72 scene " + cue);
  return r as Row;
};
const c = (cue: string) => pick(ORDER_C, cue);
const d = (cue: string) => pick(ORDER_D, cue);

const ORDER: Row[] = [
  ["Listen to the wind", "open", <HookScene76 />],
  ["These are my own notes", "open", <IntroScene76 />],
  ["the given fell away", "truths", <RecapScene76 />],
  ["Now go back to the clocks of", "einstein", <DesignationScene />],
  c("Now the path ends in just seeing"),
  c("The Buddha told"),
  c("Look at the shape of"),
  c("Each one removes something that seemed to stand behind"),
  c("What matters most in this is one phase"),
  c("But that is not the end"),
  ["And then it goes both ways", "mind", <BothWaysScene />],
  ["This is not a claim that the world turns into mind", "open", <SeamlessScene />],
  c("Read it the other way"),
  c("And this is the Buddha's own formula"),
  c("And the conditions are empty too"),
  d("And the seamless taste opens the next insight"),
  c("Without this decoding, the view and the taste drift apart"),
  d("So the whole path links up as one chain"),
  ["Try this", "mind", <TryScene76 />],
  ["does the clock produce the time", "enquiry", <TryProduceScene />],
  ["time met in real time", "night", <NextScene76 />],
];

export const Body: React.FC = () => {
  const cue = useCue();
  const moods: Mood[] = [];
  ORDER.forEach(([ph, k], i) => {
    const s = i ? cue(ph, 0.6) : 0;
    const next = i + 1 < ORDER.length ? cue(ORDER[i + 1][0], 0.6) : s + 9999;
    moods.push({ t: s + (i ? 1.2 : 0), ...M[k] }, { t: next - 0.3, ...M[k] });
  });
  return (
    <AbsoluteFill>
      <Background moods={moods} />
      <Bokeh />
      {ORDER.map(([ph, , node], i) => {
        const from = i ? cue(ph, 0.5) : 0;
        const to = i + 1 < ORDER.length ? cue(ORDER[i + 1][0], 0.9) : 1e9;
        return <Scene key={i} from={Math.max(0, from)} to={to}>{node}</Scene>;
      })}
    </AbsoluteFill>
  );
};
