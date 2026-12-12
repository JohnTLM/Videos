// Bonus video: Time, Physics and the Dharma (AA72), version 2.
// (Script: tools/series/after-anatta/aa72-time-physics-and-the-dharma/aa72-script.md, from the article as rewritten
// 10-11 Dec 2026; the owner approved the full 24-minute script, 11 Dec 2026: "Full 24mins".)
// Scenes in aa72/v2a.tsx (paragraphs 1-17), v2b.tsx (18-34), v2c.tsx (35-49), v2d.tsx (50-60), drawn in parallel.
// Stance: time, spacetime, the mind, the given, a block, many worlds or an eternal Now are drawn only to be struck out
// or dissolved; clocks keep working. Cue phrases avoid respelled names, hyphenated words and numbers.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Background, Bokeh, Mood, Scene, useCue } from "../lib";
import { PHRASES_A, ORDER_A } from "./aa72/v2a";
import { PHRASES_B, ORDER_B } from "./aa72/v2b";
import { PHRASES_C, ORDER_C } from "./aa72/v2c";
import { PHRASES_D, ORDER_D } from "./aa72/v2d";

export const PHRASES = [...PHRASES_A, ...PHRASES_B, ...PHRASES_C, ...PHRASES_D];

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

export const Body: React.FC = () => {
  const c = useCue();
  const order: [string, keyof typeof M, React.ReactNode][] = [...ORDER_A, ...ORDER_B, ...ORDER_C, ...ORDER_D];
  const moods: Mood[] = [];
  order.forEach(([cue, k], i) => {
    const s = i ? c(cue, 0.6) : 0;
    const next = i + 1 < order.length ? c(order[i + 1][0], 0.6) : s + 9999;
    moods.push({ t: s + (i ? 1.2 : 0), ...M[k] }, { t: next - 0.3, ...M[k] });
  });
  return (
    <AbsoluteFill>
      <Background moods={moods} />
      <Bokeh />
      {order.map(([cue, , node], i) => {
        const from = i ? c(cue, 0.5) : 0;
        const to = i + 1 < order.length ? c(order[i + 1][0], 0.9) : 1e9;
        return <Scene key={i} from={Math.max(0, from)} to={to}>{node}</Scene>;
      })}
    </AbsoluteFill>
  );
};
