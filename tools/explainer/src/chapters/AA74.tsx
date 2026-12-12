// Bonus video: Time, Physics and the Dharma, Part 2: The Brain Builds the Now (AA74).
// (Script: tools/series/after-anatta/aa74-time-physics-dharma-part-2/aa74-script.md. Owner, 12 Dec 2026: no script
// approval needed for the five Time parts, "For all the parts when I m asleep".)
// Reuses the AA72 v2 scenes for the paragraphs kept word for word (AA72 v2 paragraphs 25-30); new scenes in aa74/.
// Stance: time as a container (out there or in the mind), awareness as a ground and the watcher are drawn only to be
// struck out; clocks keep working.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Background, Bokeh, Mood, Scene, useCue } from "../lib";
import { PHRASES_B, ORDER_B } from "./aa72/v2b";
import {
  PHRASES_74, PHRASES_74_STRETCH, PHRASES_74_CONTAINER, PHRASES_74_SENSE, PHRASES_74_UNDERSTOOD, PHRASES_74_MODEL,
  PHRASES_74_GAP, PHRASES_74_END,
  HookScene, IntroScene74, RecapScene, StretchScene, ContainerScene, HorizonScene, WidthScene, UnderstoodScene,
  ModelScene, CautionsScene, GroundScene, FlameScene, WatcherScene, PastScene, RemovedScene, TryScene74, NextScene74,
} from "./aa74/scenes";

// Cue phrases in narration order (makeCues searches forward). seg(list, from, to): the run from `from` to `to`.
const seg = (list: string[], from: string, to: string) => {
  const i = list.indexOf(from), j = list.indexOf(to);
  if (i < 0 || j < i) throw new Error(`AA74: bad phrase range ${from} .. ${to}`);
  return list.slice(i, j + 1);
};
const B = PHRASES_B;
export const PHRASES = [
  ...PHRASES_74,
  ...seg(B, "Then a different question came in", "and nothing alike in experience"),
  ...PHRASES_74_STRETCH,
  ...seg(B, "Here time is felt as mine", "What goes wrong is the reading"),
  ...PHRASES_74_CONTAINER,
  ...seg(B, "Watch someone across the room drop a cup", "William James called it"),
  ...PHRASES_74_SENSE,
  ...seg(B, "It is easy to hear this as lag", "The present is what forms when those conditions meet"),
  ...PHRASES_74_UNDERSTOOD,
  ...seg(B, "psychologists looked for a clock inside the brain", "It names duration on change"),
  ...PHRASES_74_MODEL,
  ...seg(B, "Anyone who has had surgery can check this", "it should have carried you through those hours"),
  ...PHRASES_74_GAP,
  ...seg(B, "Time had moved from the world into the mind", "The river had been moved indoors"),
  ...PHRASES_74_END,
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

const b = (cue: string): Row => {
  const r = ORDER_B.find(([c]) => c === cue);
  if (!r) throw new Error("AA74: no AA72 scene " + cue);
  return r as Row;
};
const indoors = b("Here time is felt as mine")[2];

const ORDER: Row[] = [
  ["An hour in a dentist's chair, and an hour", "mind", <HookScene />],
  ["These are my own notes", "open", <IntroScene74 />],
  ["Newton's river cracked", "einstein", <RecapScene />],
  b("Then a different question came in"),
  ["Waiting stretches", "mind", <StretchScene />],
  b("Here time is felt as mine"),
  ["As I wrote of the I AM", "mind", <ContainerScene />],
  b("Watch someone across the room drop a cup"),
  b("What we see at the moment of a flash"),
  ["Take the first of these", "mind", <HorizonScene />],
  ["And the width matters", "mind", <WidthScene />],
  b("It is easy to hear this as lag"),
  ["No master clock stands outside the scene", "mind", <UnderstoodScene />],
  b("psychologists looked for a clock inside the brain"),
  ["One model even estimates how long a video lasted", "mind", <ModelScene />],
  b("Anyone who has had surgery can check this"),
  ["With the changing and its binding stopped", "night", <CautionsScene />],
  ["Why is this gap no problem", "hurdle", <GroundScene />],
  ["Seen as empty, the knowing was never that kind of thing", "truths", <FlameScene />],
  ["My friend Yin Lin sent me a novel about time", "einstein", <WatcherScene />],
  ["Perceived time also changed how I saw the past", "mind", <PastScene />],
  ["So this view took away", "mind", <RemovedScene />],
  ["Time had moved from the world into the mind", "mind", indoors],
  ["Try this. Recall an hour that flew", "mind", <TryScene74 />],
  ["asks whether time can be found at all, anywhere", "night", <NextScene74 />],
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
