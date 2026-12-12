// Bonus video: Time, Physics and the Dharma, Part 1: The River and the Crack (AA73).
// (Script: tools/series/after-anatta/aa73-time-physics-dharma-part-1/aa73-script.md. Owner, 12 Dec 2026: no script
// approval needed for the five Time parts, "For all the parts when I m asleep".)
// Reuses the AA72 v2 scenes for script paragraphs kept word for word (AA72 paragraphs 1-24); new scenes in aa73/.
// Stance: time, the river, a single now and spacetime as a thing are drawn only to be struck out or cracked;
// clocks keep working.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Background, Bokeh, Mood, Scene, useCue } from "../lib";
import { PHRASES_A, ORDER_A } from "./aa72/v2a";
import { PHRASES_B, ORDER_B } from "./aa72/v2b";
import {
  PHRASES_73, IntroScene73, ViewsScene, ViewChangeScene, ContrastScene, SarvaScene, GpsScene73, AgreeScene, StageScene,
  TryScene, NextScene, ApartScene,
} from "./aa73/scenes";

// Cue phrases must be listed in narration order (makeCues searches forward), so the AA72 and AA73 lists are
// interleaved by paragraph. seg(list, from, to) is the run of phrases from `from` to `to`, both included.
const seg = (list: string[], from: string, to: string) => {
  const i = list.indexOf(from), j = list.indexOf(to);
  if (i < 0 || j < i) throw new Error(`AA73: bad phrase range ${from} .. ${to}`);
  return list.slice(i, j + 1);
};
const A = PHRASES_A, B = PHRASES_B, N = PHRASES_73;
export const PHRASES = [
  ...seg(A, "Two identical watches", "I do not represent any tradition"),
  ...seg(N, "of a series of five, one part a day", "What changes is how the clocks, the waiting and the hurrying are met"),
  ...seg(A, "My view of time changed four times", "with the logic of dependency"),
  ...seg(N, "This first part takes the first two views together", "the river, and the crack"),
  ...seg(A, "this was like going through my seven phases", "Newton did not invent them"),
  ...seg(N, "Buddhists held a version of this too", "does not hold together"),
  ...seg(A, "Then I met Einstein. In", A[A.length - 1]),
  ...seg(B, "Relativity also says that clocks run at different rates", "would put your position out by more than"),
  "ticked faster than its twin at the foot",
  "the difference was measured across a single cloud of atoms",
  "The list goes on",
  ...seg(B, "And here is what time running slower means", "Apart from them, no time is found"),
  ...seg(N, "So is it time that runs slower, or a fault in the clocks", "now suddenly becomes a dependent phenomenon"),
  ...seg(B, "Now bring those four everyday assumptions to relativity", "It is a first glimpse of"),
  ...seg(N, "This tells us that knowingness is never apart", "As insight, it is emptiness and dependent arising"),
  ...seg(B, "But the glimpse is easily stopped halfway", "The riverbed was kept"),
  ...seg(N, "Try this. Sit for a minute with no clock", "The brain builds the now"),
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
type K = keyof typeof M;
type Row = [string, K, React.ReactNode];

const a = (cue: string): Row => {
  const r = ORDER_A.find(([c]) => c === cue);
  if (!r) throw new Error("AA73: no AA72 scene " + cue);
  return r as Row;
};
const b = (cue: string): Row => {
  const r = ORDER_B.find(([c]) => c === cue);
  if (!r) throw new Error("AA73: no AA72 scene " + cue);
  return r as Row;
};

const ORDER: Row[] = [
  a("Two identical watches"),
  ["I am John Tan, known as Thusness", "open", <IntroScene73 />],
  ["Why talk about time at all", "mind", <ViewsScene />],
  ["Time shows this better than almost anything", "mind", <ViewChangeScene />],
  a("My view of time changed four times"),
  ["This first part takes the first two views together", "open", <ContrastScene />],
  a("this was like going through my seven phases"),
  a("Start with absolute time"),
  a("Isaac Newton wrote it down"),
  a("absolute time assumes four things"),
  a("I have seen it claimed that ordinary people"),
  ["Buddhists held a version of this too", "newton", <SarvaScene />],
  a("Then I met Einstein. In"),
  a("You stand still on the platform"),
  a("It is tempting to think that the platform is right"),
  a("this was the first crack in the river"),
  a("One limit matters"),
  ["Relativity also says that clocks run at different rates", "einstein", <GpsScene73 />],
  b("And here is what time running slower means"),
  ["So is it time that runs slower, or a fault in the clocks", "einstein", <AgreeScene />],
  ["general relativity took away the stage as well", "einstein", <StageScene />],
  b("Now bring those four everyday assumptions to relativity"),
  b("Held inside that framework, relativity has to be made to fit"),
  b("Other physicists change the framework instead"),
  b("Sitting with this begins to loosen the feel of a solid world"),
  ["This tells us that knowingness is never apart", "truths", <ApartScene />],
  b("But the glimpse is easily stopped halfway"),
  ["Try this. Sit for a minute with no clock", "mind", <TryScene />],
  ["the question turns from the time out there", "night", <NextScene />],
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
