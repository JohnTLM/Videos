// Bonus video: Time, Physics and the Dharma (AA72).
// (Script: tools/series/after-anatta/aa72-time-physics-and-the-dharma/aa72-script.md, from the article EBooks Bonus
// Articles/time-physics-and-the-dharma, on the owner's request, 9 Dec 2026: "Create the video".)
// Arc: two watches -> four views -> absolute time: Newton's river, the room, Leibniz, the Sarvāstivāda ->
// relative, but objective: the train, the clocks at every scale, no stage, the arrow, the riverbed kept ->
// perceived time: the built now, no clock inside, the anaesthesia test, the past met now, the river moved indoors ->
// the enquiry: where is time?, the three times, caught, things, the step -> the hurdle: the given ->
// reliability and regularity -> relentless negation -> the two truths -> the one truth -> what decides ->
// the three views seen through -> nothing lost, one stroke -> Huayan's ten times, the taste, the guard ->
// the two traps -> physics now, an ally not a proof -> the clock on the wall.
// Stance: time, spacetime, the mind, a network of relations or an eternal Now are never drawn as a ground, container
// or base layer except to be struck out; the given is drawn only to be dissolved into regularities; clocks and trains
// keep working on screen throughout. Cue phrases avoid names that the pronunciation map respells, hyphenated words
// and numbers.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Background, Bokeh, GOLD, ICE, Mood, Scene, TEAL, VIOLET, useCue } from "../lib";
import { Items, K, Wd } from "./aa72/common";
import {
  OpenScene, IntroScene, FourScene, InherentScene, RiverScene, NewtonScene, RoomScene, LeibnizScene, SarvaScene,
  TrainScene, CrackScene, GpsScene, ScalesScene, MasterScene, StageScene, ArrowScene, ObjectiveScene, KeptScene,
} from "./aa72/partA";
import {
  LivedScene, BuiltScene, NoClockScene, AnaesthesiaScene, PastScene, IndoorsScene, WhereScene, ThreeTimesScene,
  OpeningScene, CaughtScene, ThingsScene, StepScene, HonestScene, GivenScene, HurdleScene, HalfScene,
  RegularityScene, NegationScene,
} from "./aa72/partB";
import {
  HalvesScene, TruthsScene, WatchScene, OneTruthScene, DecidesScene, ViewsScene, LostScene, StrokeScene,
  TenTimesScene, TasteScene, GuardScene, TrapsScene, TodayScene, AllyScene, CloseScene,
} from "./aa72/partC";

// Copied verbatim from the narration, in order. No respelled names, hyphenated words or numbers inside.
export const PHRASES = [
  // A: open
  "Two identical watches", "Take the other up a mountain", "and they no longer agree", "So which one shows the time",
  "I am John Tan, known as Thusness",
  // four views
  "My view of time changed four times", "time was absolute, the way", "and time became relative, but objective",
  "Then came perceived time", "let me look into the nature of time itself", "with the logic of dependency",
  // inherent
  "Looking back, it is obvious", "Each took time, or the place time was put in", "Each corrected the one before",
  "And each kept something it had not looked at",
  // seven phases (owner, 9 Dec 2026)
  "this was like going through my seven phases", "on Self and luminous clarity again, but on time",
  "It gave the process of deconstruction a deeper depth", "not only of the self, but of time",
  // river
  "Start with absolute time", "The same for everyone, everywhere", "an empty river with nothing in it",
  // newton
  "I did not know it as a view", "But it had an author", "absolute, true and mathematical time",
  "flows equably without relation to anything external",
  // room
  "Of itself. From its own nature", "It is hard to find a cleaner statement", "depending on nothing",
  "And it was a container", "like furniture in a room", "The room is there first",
  // leibniz
  "disagreed. For him, time is only the order", "Take away the things, and no time is left",
  "He lost the argument for two hundred years",
  // sarvastivada
  "Buddhists had their own version", "taught that the elements of experience exist in all three times",
  "Only their activity changes", "pressed them hard", "If it is something other than the element",
  "If it is the element itself", "A time made of things that keep their natures does not hold together",
  // train
  "he showed that whether two distant events", "depends on the frame they are described from",
  "Lightning strikes both ends of a moving train", "To someone by the track", "To a passenger, the bolt ahead strikes first",
  "Neither is mistaken", "No universal moment stands behind both",
  // crack
  "this was the first crack in the river", "There was no single now",
  // gps
  "Relativity also says that clocks run at different rates", "measured at every scale", "A clock on a GPS satellite gains about",
  "would put your position out by more than", "So every satellite clock is set to tick slightly slow",
  // scales
  "Clocks flown around the world on airliners", "A clock high on a tower in Tokyo", "a clock raised by a third of a metre",
  "the difference was measured across a single cloud of atoms",
  // master
  "There is no master clock", "Even the second is defined through a process",
  // stage
  "Then general relativity took away the stage", "Spacetime is not a container", "Its shape is a field that matter bends",
  "Einstein was asked to sum it up", "space and time would continue in an empty world",
  "there would no longer be any space or time", "empty river was gone", "So was Newton's room",
  // arrow
  "Even the arrow of time is not a current inside time", "The basic laws run as well backwards as forwards",
  "Ice melts because there are vastly more ways", "and because the universe began in a very ordered state",
  "The arrow is in the arrangement",
  // objective
  "But for a long time, I held all this", "Time was relative, but relative out there", "fixed by the equations",
  "The observer in relativity is a frame, not a mind", "to the block universe", "It had frozen into ice",
  // kept
  "So this view took away the single clock", "What it kept was spacetime, the fields and the frames",
  "The river was taken away", "The riverbed was kept",
  // B: lived
  "Then a different question came in", "But, what is the time we live", "An hour in a dentist's chair",
  "and nothing alike in experience",
  // built
  "The brain sciences show that even the present moment", "Sound and sight reach the brain at different speeds",
  "What we see at the moment of a flash", "The now we see is built slightly after the fact", "And the present has width",
  "William James called it",
  // no clock
  "psychologists looked for a clock inside the brain", "The evidence now points elsewhere", "Networks of neurons time intervals",
  "A model that counts changes judges a walk", "The brain does not read time off a hidden clock", "It names duration on change",
  "More change, more time",
  // anaesthesia
  "Anyone who has had surgery can check this", "you count backward from ten", "and then a nurse is saying your name",
  "Three hours have passed on the clock, and none in experience", "If time were a river flowing by itself", "It did not",
  "and absent from experience", "Both are correct within their frame",
  // past
  "And the past is never visited", "We meet records", "Each one is appearing now", "The future, too, is met now",
  // indoors
  "This view saw that the lived now is built", "But it kept a new container", "Time moved from the world into the mind",
  "The river had been moved indoors", "so the two views leaned on each other",
  // where
  "The first three views each asked: where is time", "Out there, in a river", "Out there, in spacetime", "In here, in the mind",
  "asks something else", "Can time be found at all",
  // three times
  "What makes the present the present", "Only that it comes after the past and before the future",
  "If the present depended on the past", "If it is not there in the past", "And without that dependence, there is no present",
  "So the three times hold only as designations made together",
  // opening
  "This is where relativity left an opening", "Relativity showed that now, across distance",
  "shows that now depends on before and after even here", "The dependence is in the very meaning of the words",
  // caught
  "a time that does not stay is not grasped", "and a time that stays is not found",
  "A moment that lasted unchanged would not be passing", "So time is not an item we catch", "Time is designated on change",
  "That is what the brain sciences found from the other side",
  // things
  "if time depends on things, how could there be time without things", "eighteen centuries early",
  "And not a single thing is found", "Physics took away the stage and kept the actors", "The Dharma looks for the actors as well",
  // step
  "Walk across a room", "Look for the stretch being crossed now", "It has no width of its own",
  "window of a few seconds works well", "Look for the instant", "Look for a first beginning, and none is found",
  // honest
  "I want to be honest about how this went for me", "The verses are easy to understand, and hard to digest",
  // given
  "I followed every step", "But somewhere in me the conclusion stayed small", "But that is only the names", "It is conceptual",
  "the objectively given", "The clocks tick and the atoms decay", "something indisputable must be there, waiting to be named",
  // hurdle
  "This was the most difficult hurdle for me", "to see that the answer is no", "The given is an assumption",
  "It was never found, only taken for granted", "And it is never actually needed",
  "The clocks do not need a given time behind them", "What appears, appears in dependence",
  // half
  "That was a big breakthrough", "But it was not complete", "The other half is how formation and function go on",
  "so that what we call objective feels so undeniable", "The clocks do agree", "The satellites do need their correction",
  // regularity
  "What settled it was seeing what the feeling", "it turned out to be reliability and regularity",
  "The clock that agrees with every other clock", "The sun that rises on time", "The train that leaves at nine", "Not a given",
  "are themselves formed, in dependence", "Nothing was lost", "the given behind the regularity, fell away",
  // negation
  "the disease of relentless negation", "Negation becomes a habit", "negating for the sake of negating",
  "And the habit keeps going for one reason", "the world is still treated as objectively real", "the mind reaches for not inherent",
  "What is missing is not more negation", "It is insight into the how", "from regularities, workability and functionalities",
  "and negation can rest",
  // C: halves
  "Put the two halves together", "There is no given", "And the sense of objective is formed",
  "is what the two truths are about", "this was the aha moment",
  // truths
  "Conventional truth is not a lower", "It is the regularities themselves", "Ultimate truth is not a deeper given behind them",
  "none of this is found standing on its own", "Not the time, not the clock, not the frame, not the mind",
  // watch
  "One appearing, met two ways", "Your watch is right", "correction is right too", "Looked for, no single time is found",
  "and the map still gets you home",
  // one truth
  "why I do not take up the one truth", "I understand its rationale clearly", "brings back the mind that divides and evaluates",
  "the one truth is valid, and it is crucial", "My concern is that without the two truths", "Back from the session",
  "and the given quietly returns",
  // decides
  "So what decides is not the name of the teaching", "It is whether the how is clearly seen",
  "the unresolved habit will haunt the practice", "If it is seen, then even known as two truths", "no sense of boundary",
  "no sense of duality", "no sense of obstruction",
  // views
  "It is obvious now that all three earlier views", "Absolute time had a nature of its own",
  "Relative time kept the frames and the fields as given", "Perceived time made the mind the container",
  "Each worked within its domain", "The error was only ever taking the framework",
  "does not offer a fourth place for time to be", "It stops asking where",
  // lost
  "None of this stops a clock", "and you can miss it", "Bodies age", "Actions done now ripen later",
  "What goes is only the extra picture",
  // stroke
  "what is here is one complete stroke", "This sound, wholly sound", "This seeing, wholly seeing", "Lined up in time",
  "neither the same as before, nor cut off from it", "Not two worlds", "seen without the framework and with it",
  // ten times
  "says this most boldly, with its ten times", "each have their own past, present and future", "That makes nine",
  "that holds them is the tenth", "By the power of dependent arising", "they enter one another",
  "And they do not lose the marks of before and after", "As five fingers make a fist", "and do not lose the fingers",
  // taste
  "this taste came in ordinary moments", "walking, hearing traffic in the distance, washing a cup",
  "The whole universe completely occupied with this one event", "countless ages are one thought",
  "This moment is not a thin slice of a long river", "It is fully exerted",
  // guard
  "But the guard matters", "all of time is packed inside a moment, as in a box", "That would be the eternal now",
  "Yesterday is not today", "The seed is not the fruit", "because none is found on its own side",
  "not because they share one hidden nature",
  // traps
  "There are two traps", "the block universe, or the eternal now made a ground", "Too little", "time is an illusion",
  "Neither physics nor emptiness says that", "Optical clocks agree to eighteen decimal places",
  "What is not found is a time standing on its own",
  // today
  "Physics today goes further", "time drops out of one", "Some propose that time appears from inside",
  "as a correlation between a clock and the rest of the world", "Others argue that time is fundamental", "It is not settled",
  // ally
  "Physics took away the river, the single clock", "I am grateful for every step", "every finding is made inside a framework",
  "Physics cannot step outside all frameworks", "And its own pictures can harden", "spacetime the new container",
  "the block the new eternity", "relations the new floor", "So I take physics as a strong ally, not as proof",
  "and finding them designated, not found", "It is the step",
  // close
  "So look at the clock on the wall", "It is right", "and the train leaves at nine",
  "no time is found behind it, ticking by itself", "Nothing is missing", "Time, fully working, and nowhere found",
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

/** The owner's remark (9 Dec 2026): like the seven phases on Self and luminous clarity, but on time. */
const SevenScene: React.FC = () => (
  <AbsoluteFill>
    <Items items={[
      ["this was like going through my seven phases", 960, 150, <Wd c={GOLD} s={40} serif>Like the seven phases, again</Wd>],
      ...[0, 1, 2, 3, 4, 5, 6].map((i): [string, number, number, React.ReactNode, { d: number; pop: boolean }] =>
        ["this was like going through my seven phases", 480 + i * 160, 300, <K c={VIOLET} s={28}>{i + 1}</K>, { d: 0.3 + i * 0.15, pop: true }]),
      ["on Self and luminous clarity again, but on time", 960, 380, <Wd c={VIOLET} s={28}>on Self and luminous clarity</Wd>],
      ...[0, 1, 2, 3].map((i): [string, number, number, React.ReactNode, { d: number; pop: boolean }] =>
        ["on Self and luminous clarity again, but on time", 600 + i * 240, 520, <K c={TEAL} s={26}>{["absolute", "relative", "perceived", "dependent"][i]}</K>, { d: 1 + i * 0.25, pop: true }]),
      ["on Self and luminous clarity again, but on time", 960, 600, <Wd c={TEAL} s={28}>and now on time</Wd>, { d: 2 }],
      ["It gave the process of deconstruction a deeper depth", 960, 710, <Wd c={GOLD} s={32} serif>deconstruction, in deeper depth</Wd>],
      ["not only of the self, but of time", 960, 790, <Wd c={ICE} s={26}>not only the self · time as well</Wd>],
    ]} />
  </AbsoluteFill>
);

export const Body: React.FC = () => {
  const c = useCue();
  const order: [string, keyof typeof M, React.ReactNode][] = [
    ["Two identical watches", "open", <OpenScene />],
    ["I am John Tan, known as Thusness", "open", <IntroScene />],
    ["My view of time changed four times", "open", <FourScene />],
    ["Looking back, it is obvious", "open", <InherentScene />],
    ["this was like going through my seven phases", "open", <SevenScene />],
    ["Start with absolute time", "newton", <RiverScene />],
    ["I did not know it as a view", "newton", <NewtonScene />],
    ["Of itself. From its own nature", "newton", <RoomScene />],
    ["disagreed. For him, time is only the order", "newton", <LeibnizScene />],
    ["Buddhists had their own version", "newton", <SarvaScene />],
    ["he showed that whether two distant events", "einstein", <TrainScene />],
    ["this was the first crack in the river", "einstein", <CrackScene />],
    ["Relativity also says that clocks run at different rates", "einstein", <GpsScene />],
    ["Clocks flown around the world on airliners", "einstein", <ScalesScene />],
    ["There is no master clock", "einstein", <MasterScene />],
    ["Then general relativity took away the stage", "einstein", <StageScene />],
    ["Even the arrow of time is not a current inside time", "einstein", <ArrowScene />],
    ["But for a long time, I held all this", "einstein", <ObjectiveScene />],
    ["So this view took away the single clock", "einstein", <KeptScene />],
    ["Then a different question came in", "mind", <LivedScene />],
    ["The brain sciences show that even the present moment", "mind", <BuiltScene />],
    ["psychologists looked for a clock inside the brain", "mind", <NoClockScene />],
    ["Anyone who has had surgery can check this", "night", <AnaesthesiaScene />],
    ["And the past is never visited", "mind", <PastScene />],
    ["This view saw that the lived now is built", "mind", <IndoorsScene />],
    ["The first three views each asked: where is time", "enquiry", <WhereScene />],
    ["What makes the present the present", "enquiry", <ThreeTimesScene />],
    ["This is where relativity left an opening", "enquiry", <OpeningScene />],
    ["a time that does not stay is not grasped", "enquiry", <CaughtScene />],
    ["if time depends on things, how could there be time without things", "enquiry", <ThingsScene />],
    ["Walk across a room", "enquiry", <StepScene />],
    ["I want to be honest about how this went for me", "hurdle", <HonestScene />],
    ["I followed every step", "hurdle", <GivenScene />],
    ["This was the most difficult hurdle for me", "hurdle", <HurdleScene />],
    ["That was a big breakthrough", "hurdle", <HalfScene />],
    ["What settled it was seeing what the feeling", "truths", <RegularityScene />],
    ["the disease of relentless negation", "hurdle", <NegationScene />],
    ["Put the two halves together", "truths", <HalvesScene />],
    ["Conventional truth is not a lower", "truths", <TruthsScene />],
    ["One appearing, met two ways", "truths", <WatchScene />],
    ["why I do not take up the one truth", "hurdle", <OneTruthScene />],
    ["So what decides is not the name of the teaching", "truths", <DecidesScene />],
    ["It is obvious now that all three earlier views", "enquiry", <ViewsScene />],
    ["None of this stops a clock", "open", <LostScene />],
    ["what is here is one complete stroke", "truths", <StrokeScene />],
    ["says this most boldly, with its ten times", "huayan", <TenTimesScene />],
    ["this taste came in ordinary moments", "huayan", <TasteScene />],
    ["But the guard matters", "hurdle", <GuardScene />],
    ["There are two traps", "hurdle", <TrapsScene />],
    ["Physics today goes further", "einstein", <TodayScene />],
    ["Physics took away the river, the single clock", "enquiry", <AllyScene />],
    ["So look at the clock on the wall", "night", <CloseScene />],
  ];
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
