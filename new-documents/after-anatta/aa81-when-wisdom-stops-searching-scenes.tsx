// After Anatta video: When Wisdom Stops Searching (AA81). Prajñā and ye shes, the two wisdoms.
// (Script: new-documents/after-anatta/aa81-when-wisdom-stops-searching-script.md; owner, 15 Dec 2026: "Yes go ahead".)
// Stance: wisdom is never drawn as a ground or a second mind. The mirror under the dust is drawn only to be struck.
// The search ladder ends with the searching itself; nothing is drawn behind appearing. The lamp is Huineng's image of
// meditation and wisdom as one, not a light behind things. Cue phrases avoid respelled names.
import React from "react";
import { AbsoluteFill } from "remotion";
import { At, Background, Bokeh, CHALK, DIM, GOLD, GREEN, ICE, Mood, ROSE, Scene, TEAL, VIOLET, WARM, ramp, useCue, useT } from "../lib";
import { K, SK, Wd } from "./aa72/common";

// ---------------------------------------------------------------- drawings
/** A head in profile; a dashed search circle visits places and finds nothing. `self` turns the search on itself. */
const Search: React.FC<{ p: number; self?: number }> = ({ p, self = 0 }) => {
  const { t } = useT();
  const spots = [[150, 120], [210, 70], [270, 150], [330, 230]];
  const k = Math.min(spots.length - 1, Math.max(0, Math.floor(p)));
  const [x, y] = spots[k];
  return (
    <svg width={520} height={460} viewBox="0 0 520 460" style={{ overflow: "visible" }}>
      <path d="M180 400 C 120 380 100 300 110 240 C 90 220 100 200 110 190 C 100 120 150 40 240 40 C 330 40 380 110 370 190 C 365 250 330 290 320 330 L 330 400"
        fill="rgba(241,236,224,0.05)" stroke={CHALK} strokeWidth={5} strokeLinejoin="round" />
      <g opacity={p > 0 ? 1 - self : 0}>
        <circle cx={x} cy={y} r={34 + 4 * Math.sin(t * 5)} fill="none" stroke={ICE} strokeWidth={4} strokeDasharray="8 8" />
        <text x={x} y={y + 9} fill={DIM} fontSize={26} fontFamily="SourceSans" textAnchor="middle">?</text>
      </g>
      <g opacity={self}>
        <circle cx={240} cy={200} r={150 + 8 * Math.sin(t * 2)} fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="10 12" />
        <circle cx={240} cy={200} r={90} fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="6 10" opacity={0.6} />
      </g>
    </svg>
  );
};

/** A mirror under specks of dust: the picture of two minds. Drawn only to be struck. */
const Mirror: React.FC<{ on: number; cut: number }> = ({ on, cut }) => (
  <svg width={440} height={420} viewBox="-220 -210 440 420" style={{ overflow: "visible" }} opacity={on}>
    <ellipse cx={0} cy={-10} rx={130} ry={160} fill="rgba(169,221,242,0.10)" stroke={ICE} strokeWidth={5} />
    <path d="M -20 150 L -30 190 L 30 190 L 20 150" fill="none" stroke={DIM} strokeWidth={5} />
    {[[-60, -80], [40, -40], [-20, 30], [70, 60], [-80, 40], [20, -120], [60, -100], [-40, 100]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={7} fill={DIM} />
    ))}
    <text x={0} y={-180} fill={DIM} fontSize={28} fontFamily="SourceSans" textAnchor="middle">dust · mirror</text>
    {cut > 0 ? <line x1={-190} y1={-170} x2={-190 + 380 * cut} y2={-170 + 360 * cut} stroke={WARM} strokeWidth={8} strokeLinecap="round" /> : null}
  </svg>
);

/** The candidates prajñā searches; each is struck as nothing is found. The last rung is the searching itself. */
const Ladder: React.FC<{ p: number; last: number }> = ({ p, last }) => {
  const rungs = ["a self", "a causal power", "a substrate", "a why"];
  return (
    <svg width={520} height={640} viewBox="0 0 520 640" style={{ overflow: "visible" }}>
      <line x1={110} y1={20} x2={110} y2={620} stroke={DIM} strokeWidth={5} />
      <line x1={410} y1={20} x2={410} y2={620} stroke={DIM} strokeWidth={5} />
      {rungs.map((r, i) => {
        const y = 580 - i * 110;
        const on = ramp(p, i, 0.6), gone = ramp(p, i + 0.6, 0.4);
        return (
          <g key={i} opacity={on}>
            <line x1={110} y1={y} x2={410} y2={y} stroke={TEAL} strokeWidth={6} opacity={1 - 0.6 * gone} />
            <text x={260} y={y - 14} fill={CHALK} fontSize={30} fontFamily="SourceSans" textAnchor="middle" opacity={1 - 0.5 * gone}>{r}</text>
            {gone > 0 ? <line x1={150} y1={y - 24} x2={150 + 220 * gone} y2={y - 24} stroke={WARM} strokeWidth={5} /> : null}
          </g>
        );
      })}
      <g opacity={last}>
        <line x1={110} y1={140} x2={410} y2={140} stroke={GOLD} strokeWidth={6} strokeDasharray="14 10" />
        <text x={260} y={124} fill={GOLD} fontSize={30} fontFamily="SourceSans" textAnchor="middle">the searching itself</text>
      </g>
    </svg>
  );
};

/** Huineng's lamp and its light: two names, one body. */
const Lamp: React.FC<{ light: number; one: number }> = ({ light, one }) => {
  const { t } = useT();
  return (
    <svg width={460} height={460} viewBox="-230 -230 460 460" style={{ overflow: "visible" }}>
      <circle cx={0} cy={-40} r={120 + 6 * Math.sin(t * 3)} fill="rgba(228,194,122,0.12)" opacity={light} />
      <circle cx={0} cy={-40} r={70} fill="rgba(228,194,122,0.18)" opacity={light} />
      <path d="M -14 -40 C -14 -80 0 -110 0 -110 C 0 -110 14 -80 14 -40 C 14 -24 -14 -24 -14 -40 Z" fill={GOLD} opacity={0.4 + 0.6 * light} />
      <path d="M -90 10 C -60 60 60 60 90 10 Z" fill="rgba(241,236,224,0.08)" stroke={CHALK} strokeWidth={5} strokeLinejoin="round" />
      <line x1={0} y1={-24} x2={0} y2={10} stroke={CHALK} strokeWidth={4} />
      <g opacity={one}>
        <text x={-110} y={110} fill={CHALK} fontSize={30} fontFamily="SourceSans" textAnchor="middle">lamp</text>
        <text x={110} y={110} fill={GOLD} fontSize={30} fontFamily="SourceSans" textAnchor="middle">light</text>
        <text x={0} y={160} fill={GREEN} fontSize={30} fontFamily="SourceSans" textAnchor="middle">two names, one body</text>
      </g>
    </svg>
  );
};

/** A cup that still holds tea; the added own-nature is a dashed halo, struck. */
const Cup: React.FC<{ halo?: number; cut?: number; tea?: number }> = ({ halo = 0, cut = 0, tea = 0 }) => (
  <svg width={300} height={320} viewBox="-150 -170 300 320" style={{ overflow: "visible" }}>
    <path d="M -58 100 L -64 30 L 64 30 L 58 100 Z" fill={`rgba(201,179,126,${0.35 * tea})`} />
    <path d="M -70 -30 L 70 -30 L 58 100 L -58 100 Z" fill="rgba(95,211,198,0.10)" stroke={CHALK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 68 -5 C 115 -5 115 70 60 70" fill="none" stroke={CHALK} strokeWidth={4} />
    <g opacity={halo}>
      <rect x={-112} y={-72} width={224} height={212} rx={30} fill="none" stroke={GOLD} strokeWidth={4} strokeDasharray="12 10" />
      <text x={0} y={-90} fill={GOLD} fontSize={30} fontFamily="SourceSans" textAnchor="middle">own-nature</text>
    </g>
    {cut > 0 ? <line x1={-130} y1={-100} x2={-130 + 260 * cut} y2={-100 + 260 * cut} stroke={WARM} strokeWidth={7} strokeLinecap="round" /> : null}
  </svg>
);

/** A line drawn on water: it appears, then fades by itself. */
const Water: React.FC<{ draw: number; fade: number }> = ({ draw, fade }) => {
  const { t } = useT();
  return (
    <svg width={560} height={360} viewBox="0 0 560 360" style={{ overflow: "visible" }}>
      {[0, 1, 2, 3].map((k) => (
        <path key={k} d={`M 20 ${220 + k * 30} Q 140 ${210 + k * 30 + 8 * Math.sin(t * 2 + k)} 280 ${220 + k * 30} T 540 ${220 + k * 30}`}
          fill="none" stroke={ICE} strokeWidth={2} opacity={0.35} />
      ))}
      <path d="M 120 150 C 180 60 260 220 320 120 C 360 60 420 140 450 100" fill="none" stroke={GOLD} strokeWidth={6}
        strokeLinecap="round" strokeDasharray={600} strokeDashoffset={600 * (1 - draw)} opacity={1 - fade} />
    </svg>
  );
};

// ---------------------------------------------------------------- arts with timing
const SearchArt: React.FC<{ go: string; self?: string }> = ({ go, self }) => {
  const { t } = useT();
  const c = useCue();
  const p = Math.max(0, (t - c(go)) / 1.6);
  return <Search p={t < c(go) ? 0 : 1 + p} self={self ? ramp(t, c(self), 1) : 0} />;
};
const MirrorArt: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return <Mirror on={ramp(t, c("The ordinary mind is the dust"), 0.6)} cut={ramp(t, c("I do not keep two minds"), 0.6)} />;
};
const LadderArt: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const k = [c("A self"), c("A causal power"), c("A substrate"), c("The demand for a why")];
  const cnt = k.filter((s) => t >= s).length;
  const p = cnt ? cnt - 1 + ramp(t, k[cnt - 1], 1.2) : -1;
  return <Ladder p={p} last={ramp(t, c("The very last thing still assumed"), 0.8)} />;
};
const LampArt: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return <Lamp light={ramp(t, c("They are like a lamp and its light"), 1)} one={ramp(t, c("Two names, but not two bodies"), 0.6)} />;
};
const CupArt: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return <Cup halo={ramp(t, c("What is removed is the"), 0.6)} cut={ramp(t, c("that was added to them"), 0.6)} tea={ramp(t, c("The cup still holds tea"), 1)} />;
};
const WaterArt: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return <Water draw={ramp(t, c("like a drawing on water"), 1.2)} fade={ramp(t, c("which needs no eraser"), 1.6)} />;
};

// ---------------------------------------------------------------- scenes as data
// An item: [cue, kind, text]. kinds: t title (serif), w chalk, d dim, k gold chip, c teal chip, v violet chip,
// r rose, g green, x struck (dim chip struck 1.4 s after its cue), h hidden (a cue for the art only).
type Kind = "t" | "w" | "d" | "k" | "c" | "v" | "r" | "g" | "x" | "h";
type Item = [string, Kind, string];
type Art = { at?: string; node: React.ReactNode; x?: number; y?: number };
type Sc = { mood: keyof typeof M; items: Item[]; art?: Art };
const M = {
  search: { a: "rgba(40,60,110,0.5)", b: "rgba(90,60,140,0.42)", c: "rgba(40,90,110,0.32)" },
  open: { a: "rgba(40,60,120,0.5)", b: "rgba(90,60,140,0.42)", c: "rgba(40,90,110,0.32)" },
  word: { a: "rgba(60,110,120,0.46)", b: "rgba(70,60,130,0.42)", c: "rgba(40,90,110,0.32)" },
  trad: { a: "rgba(160,110,50,0.44)", b: "rgba(110,50,90,0.40)", c: "rgba(60,90,130,0.32)" },
  slide: { a: "rgba(150,70,70,0.40)", b: "rgba(60,50,110,0.44)", c: "rgba(120,90,50,0.3)" },
  seam: { a: "rgba(110,60,140,0.44)", b: "rgba(50,70,120,0.44)", c: "rgba(140,90,110,0.3)" },
  taste: { a: "rgba(60,110,80,0.46)", b: "rgba(150,120,60,0.34)", c: "rgba(40,80,100,0.32)" },
  close: { a: "rgba(30,50,90,0.55)", b: "rgba(80,60,130,0.42)", c: "rgba(40,100,110,0.32)" },
};
const SCENES: Sc[] = [
  { mood: "search", art: { node: <SearchArt go="You look behind the eyes" self="Then notice the looking" />, x: 520, y: 440 }, items: [
    ["Look for the one who is listening to this", "t", "look for the listener"],
    ["You look behind the eyes", "d", "behind the eyes · in the head · in attending"],
    ["nothing is found but more appearing", "w", "nothing found but more appearing"],
    ["Then notice the looking", "k", "notice the looking"],
    ["There is no one behind it, doing the looking", "c", "no one behind it"],
    ["It does not end in a discovery", "x", "a discovery"],
    ["nothing left standing apart from it to examine", "g", "nothing left apart from it to examine"],
  ] },
  { mood: "open", items: [
    ["This is After Anatta", "t", "After Anatta"],
    ["notes by John Tan, known as Thusness", "k", "notes by John Tan (Thusness)"],
  ] },
  { mood: "word", items: [
    ["Buddhist traditions have two words for wisdom", "t", "two words for wisdom"],
    ["The wisdom that discerns, examines and sees through", "c", "prajñā (shes rab): discerns, examines, sees through"],
    ["Wisdom as the fruit", "k", "jñāna (ye shes): wisdom as the fruit"],
    ["primordial wisdom, pristine awareness, or gnosis", "d", "“primordial wisdom” · “pristine awareness” · “gnosis”"],
  ] },
  { mood: "word", items: [
    ["People ask how the two differ", "t", "how do they differ?"],
    ["a higher faculty that switches on", "d", "a higher faculty, switched on?"],
    ["an awareness that was there all along", "d", "an awareness behind the mind?"],
    ["Or is it something else", "w", "or something else?"],
    ["My answer there was short", "k", "not a second attainment: its completion"],
  ] },
  { mood: "word", items: [
    ["Start with the words", "t", "the words"],
    ["Knowing through and through", "c", "prajñā: knowing through and through"],
    ["Best knowing", "c", "shes rab: best knowing"],
    ["Simply, knowing", "k", "jñāna: simply, knowing"],
    ["and added a syllable the Sanskrit does not have", "r", "ye shes: “ye” added in Tibetan"],
    ["From the beginning", "k", "ye: from the beginning"],
  ] },
  { mood: "word", items: [
    ["Much of the later talk of primordial wisdom hangs on that one syllable", "t", "one syllable"],
    ["held it a mistake to read", "x", "ye shes = “primordial wisdom”"],
    ["because nothing in the Sanskrit matches", "d", "Sakya Paṇḍita: nothing in the Sanskrit matches"],
    ["Others said the translators added it", "d", "others: added to make it easy"],
    ["So primordial is a Tibetan reading of the word", "k", "“primordial”: a Tibetan reading"],
  ] },
  { mood: "trad", items: [
    ["In the early analysis of mind", "t", "a mental factor"],
    ["A capacity of ordinary mind", "w", "a capacity of ordinary mind"],
    ["It tells one thing from another", "c", "tells one thing from another"],
    ["On the path there are three kinds", "k", "hearing · thinking through · meditating"],
  ] },
  { mood: "trad", items: [
    ["The Perfection of Wisdom", "t", "the Perfection of Wisdom"],
    ["the mother of the buddhas", "k", "the mother of the buddhas"],
    ["does not take even emptiness as a thing", "g", "not even emptiness taken as a thing"],
    ["is usually placed at the end", "t", "path and goal"],
    ["The wisdom of the path, which works by examining", "c", "prajñā: the path, examining"],
    ["The wisdom of the goal, the knowing of a buddha", "k", "jñāna: the goal, a buddha's knowing"],
    ["Cause, and result", "d", "cause · result"],
  ] },
  { mood: "trad", items: [
    ["The Mind-Only school gives this a precise shape", "t", "Mind-Only"],
    ["the eight consciousnesses become four wisdoms", "k", "eight consciousnesses → four wisdoms"],
    ["Consciousness, which divides, becomes wisdom, which does not", "c", "divides → does not divide"],
  ] },
  { mood: "trad", items: [
    ["draws the line most sharply", "t", "Dzogchen"],
    ["is the dualistic mind that grasps", "d", "sems: the dualistic mind that grasps"],
    ["is the knowing that does not move into grasping", "k", "ye shes, rigpa: does not move into grasping"],
    ["Its masters call this distinction the key point", "w", "“the key point”"],
    ["It is only made manifest", "c", "Longchenpa: not produced, only made manifest"],
  ] },
  { mood: "trad", items: [
    ["keeps wisdom inside the world of mind", "t", "Gelug"],
    ["a mind that knows an object", "w", "a mind that knows an object: emptiness"],
    ["It begins as inference, from reasoning", "c", "inference → direct"],
    ["The emptiness known without concepts is no different", "k", "the same emptiness, known two ways"],
    ["One wisdom, at different stages", "g", "one wisdom, different stages"],
  ] },
  { mood: "trad", items: [
    ["held that the wisdom itself is the ultimate", "t", "Sakya: the wisdom itself is the ultimate"],
    ["Anything with dualistic appearance, even omniscience", "d", "dualistic appearance, even omniscience: not ultimate"],
    ["taught emptiness of other", "t", "Jonang: emptiness of other"],
    ["Ordinary things are empty of their own nature", "c", "ordinary things: empty of own nature"],
    ["is empty only of what is other than it, and is permanent", "r", "wisdom: empty only of other, permanent"],
    ["the one thing that is not empty of itself", "x", "the one thing not empty of itself"],
  ] },
  { mood: "trad", art: { at: "They are like a lamp and its light", node: <LampArt />, x: 520, y: 430 }, items: [
    ["speaks of co-emergent wisdom", "t", "co-emergent wisdom"],
    ["Wisdom born together with ordinary mind", "k", "born together with ordinary mind"],
    ["sandalwood and its scent", "d", "sandalwood and its scent"],
    ["refused to put meditation first and wisdom after", "w", "Chan: not first one, then the other"],
    ["They are like a lamp and its light", "h", ""],
    ["Two names, but not two bodies", "g", "two names, not two bodies"],
  ] },
  { mood: "trad", items: [
    ["And in the Pali suttas", "t", "the Pali suttas"],
    ["wisdom and knowledge sit side by side as near-synonyms", "c", "wisdom · knowledge: near-synonyms"],
    ["wisdom and consciousness are mixed, not separate", "d", "wisdom and consciousness: mixed, not separate"],
    ["wisdom is to be developed", "k", "wisdom: developed"],
    ["while consciousness is to be fully understood", "w", "consciousness: fully understood"],
  ] },
  { mood: "taste", items: [
    ["There is something true in keeping two words", "t", "what keeping two words gets right"],
    ["It needs something to examine", "c", "the path: examines"],
    ["Whatever the fruit is, it does not search", "k", "the fruit: does not search"],
    ["ordinary mind can imitate wisdom", "r", "ordinary mind can imitate wisdom"],
    ["I keep the distinction for the same reason", "g", "I keep the distinction"],
    ["Wisdom is not built", "k", "not built; never otherwise"],
  ] },
  { mood: "slide", items: [
    ["The slide comes in how the second word is heard", "t", "where it slides"],
  ] },
  { mood: "slide", art: { at: "The ordinary mind is the dust", node: <MirrorArt />, x: 480, y: 440 }, items: [
    ["The commonest slide is to hear", "t", "1 · a second, higher mind"],
    ["A pure awareness beneath the ordinary one", "d", "a pure awareness beneath"],
    ["The ordinary mind is the dust", "h", ""],
    ["I do not keep two minds", "x", "two minds"],
    ["Ordinary mind is appearing held by the habit of fixing", "w", "ordinary mind: appearing, with fixing"],
    ["is the same appearing known without that fixing", "g", "the same appearing, without fixing"],
    ["Separating them is discerning, not finding two entities", "k", "discerning, not two entities"],
  ] },
  { mood: "slide", items: [
    ["The second slide is in the word primordial", "t", "2 · “primordial” as a ground"],
    ["A first light from which appearances come", "x", "a first light behind appearances"],
    ["comes back as Awareness, with a capital A", "r", "the self returns as Awareness"],
    ["the taste behind it is genuine", "c", "presence · openness · clarity: genuine tastes"],
    ["while awareness itself becomes the new Self", "r", "awareness becomes the new Self"],
  ] },
  { mood: "slide", items: [
    ["From the beginning means only this", "t", "“from the beginning”"],
    ["Never otherwise. Nothing produced", "k", "never otherwise · nothing produced"],
    ["the knowing of the basis, not an awareness that is the basis", "g", "the knowing of the basis, not the basis"],
    ["And the basis is empty. Not a ground", "c", "the basis: empty, not a ground"],
  ] },
  { mood: "slide", items: [
    ["The third slide goes the other way", "t", "3 · wisdom mistaken for stillness"],
    ["Practice becomes a campaign against thinking", "x", "a campaign against thinking"],
    ["Genuine wisdom is the union of direct realisation and right view", "k", "realisation and right view, together"],
    ["It is calm. It is not wisdom", "r", "a still mind that still fixes: calm, not wisdom"],
  ] },
  { mood: "slide", items: [
    ["What dissolves, when the masters speak of", "t", "what dissolves"],
    ["is not thinking", "x", "thinking"],
    ["the very subtle tendency to dualify", "k", "the very subtle tendency to dualify"],
    ["Thought can move freely in wisdom", "g", "thought can move freely"],
    ["What has gone is the it", "c", "what has gone: the “it”"],
  ] },
  { mood: "seam", items: [
    ["So how do I see the two", "t", "one wisdom"],
    ["Not as a lower mind and a higher one", "x", "a lower mind and a higher one"],
    ["searching, and then no longer needing to search", "g", "searching · then no longer needing to search"],
  ] },
  { mood: "seam", art: { at: "A self", node: <LadderArt />, x: 520, y: 440 }, items: [
    ["works by search and negation", "t", "search and negation"],
    ["A self", "h", ""],
    ["A causal power", "h", ""],
    ["A substrate", "h", ""],
    ["The demand for a why", "h", ""],
    ["it shows that nothing is found there", "w", "nothing is found there"],
    ["It is object-directed", "c", "object-directed"],
    ["It eliminates a place for", "k", "each removal: one less place to land"],
    ["Because every place where the mind could stand has been searched", "d", "every place searched"],
  ] },
  { mood: "taste", art: { at: "Negation here is not annihilation", node: <CupArt />, x: 480, y: 450 }, items: [
    ["Negation here is not annihilation", "t", "not annihilation"],
    ["Nothing that functions is removed", "g", "nothing that functions is removed"],
    ["The cup still holds tea", "c", "the cup still holds tea"],
    ["What is removed is the", "h", ""],
    ["that was added to them", "r", "removed: the own-nature added"],
  ] },
  { mood: "seam", art: { at: "The very last thing still assumed", node: <LadderArt />, x: 520, y: 440 }, items: [
    ["Then something subtle but decisive happens", "t", "the last seam"],
    ["The very last thing still assumed", "k", "the analysis itself"],
    ["This searching, examining this", "w", "“this searching, examining this”"],
    ["One final seam remains, uninspected", "r", "one final seam, uninspected"],
  ] },
  { mood: "seam", art: { node: <SearchArt go="matures into" self="stops being exempted" />, x: 500, y: 440 }, items: [
    ["matures into", "t", "prajñā matures"],
    ["stops being exempted", "k", "the seam is no longer exempted"],
    ["Not a new faculty replacing the old one", "x", "a new faculty"],
    ["The same clarity, no longer needing an object apart from itself", "g", "the same clarity, no object apart"],
  ] },
  { mood: "seam", items: [
    ["That is why I say", "t", "its completion"],
    ["does not hand off to something else", "x", "a hand-off to something else"],
    ["It completes itself", "k", "it completes itself"],
    ["no longer a distinction between the wisdom and something it is directed at", "g", "no wisdom apart from what it is directed at"],
  ] },
  { mood: "seam", items: [
    ["I said much the same in a chat in 2008", "t", "a chat in 2008"],
    ["is not a kind of concentration", "x", "a kind of concentration"],
    ["It is an effortless, non-dual, luminous experience", "k", "effortless · non-dual · luminous"],
    ["due to the maturing of", "g", "due to the maturing of prajñā"],
    ["as the tendency to divide dissolves", "c", "the tendency to divide dissolves"],
    ["Luminous there means the vividness of appearing", "w", "luminous: the vividness of appearing"],
    ["Not a light behind it", "x", "a light behind it"],
  ] },
  { mood: "seam", items: [
    ["Two misreadings need heading off", "t", "two misreadings"],
    ["Completion is not a merging", "x", "a merging into a larger knower"],
    ["The searcher too was appearing, empty and designated", "c", "the searcher too: appearing, empty"],
    ["And completion is not a blank", "x", "a blank"],
    ["It is as vivid as before", "g", "as vivid as before"],
    ["Only now nothing is held apart from it", "k", "nothing held apart"],
  ] },
  { mood: "taste", items: [
    ["So where is freedom", "t", "where is freedom?"],
    ["freedom belongs to neither alone", "k", "to neither mode alone"],
    ["It is dependent arising seen without fixing", "g", "dependent arising seen without fixing"],
    ["The non-conceptual side directly takes part", "c", "one side: takes part in the vivid presence"],
    ["The conceptual side understands why", "w", "the other: understands why it needs no foundation"],
    ["One tastes, and the other understands", "k", "one tastes, the other understands"],
  ] },
  { mood: "taste", art: { at: "like a drawing on water", node: <WaterArt />, x: 480, y: 440 }, items: [
    ["And thought is not the veil", "t", "thought is not the veil"],
    ["They are its display", "c", "display"],
    ["like a drawing on water", "h", ""],
    ["which needs no eraser", "g", "frees itself: no eraser"],
    ["is taken as solid, and binds", "r", "taken as solid: binds"],
    ["The difference is never the thought", "k", "never the thought"],
  ] },
  { mood: "trad", items: [
    ["knowing does not know itself in a second act", "t", "no self-knowing"],
    ["A blade does not cut itself", "d", "a blade does not cut itself"],
    ["there is no special faculty outside dependent designation", "c", "no special faculty outside designation"],
    ["not a stilled mind, cuts the root", "k", "this wisdom, not a stilled mind, cuts the root"],
    ["appear to you as separate", "w", "appearing and emptiness: not two knowings"],
  ] },
  { mood: "trad", items: [
    ["and part from them at one point", "t", "where I part"],
    ["keeps wisdom strongly distinct from ordinary mind", "d", "a self-aware wisdom, as convention"],
    ["I keep the distinction only as fixing, and not fixing", "k", "fixing · not fixing"],
    ["One mind, held two ways", "g", "one mind, held two ways"],
  ] },
  { mood: "close", items: [
    ["Two cautions, from my own way through", "t", "two cautions"],
    ["a still, clear mind can feel exactly like wisdom", "r", "a still, clear mind can feel like wisdom"],
    ["A witness. A background. A light", "x", "a witness · a background · a light"],
    ["Not the end of fixing", "d", "the taste of presence, held"],
    ["Whether that happens through analysis alone", "w", "analysis alone?"],
    ["I leave that open", "k", "left open"],
  ] },
  { mood: "close", items: [
    ["So the two wisdoms are not two", "t", "not two"],
    ["is wisdom while it still searches", "c", "prajñā: wisdom while it searches"],
    ["when the search has nothing left outside it", "k", "ye shes: nothing left outside it"],
    ["Not even itself", "g", "not even itself"],
    ["It was not waiting behind the mind", "x", "waiting behind the mind"],
    ["Understanding goes on, now with nothing to defend", "c", "understanding goes on"],
  ] },
  { mood: "search", art: { node: <SearchArt go="Look again for the one who is listening" self="And nothing is missing" />, x: 520, y: 440 }, items: [
    ["Look again for the one who is listening", "t", "look again"],
    ["Nothing is found", "w", "nothing is found"],
    ["And nothing is missing", "g", "and nothing is missing"],
  ] },
];
export const PHRASES: string[] = SCENES.flatMap((s) => s.items.map((i) => i[0]));
const COL: Record<Kind, string> = { h: DIM, t: GOLD, w: CHALK, d: DIM, k: GOLD, c: TEAL, v: VIOLET, r: ROSE, g: GREEN, x: DIM };
const ItemNode: React.FC<{ it: Item }> = ({ it: [cue, kind, text] }) => {
  if (kind === "h") return null;
  if (kind === "t") return <Wd c={GOLD} s={58} serif>{text}</Wd>;
  if (kind === "w" || kind === "d" || kind === "r" || kind === "g") return <Wd c={COL[kind]} s={kind === "d" ? 36 : 40}>{text}</Wd>;
  if (kind === "x") return <SK c={DIM} s={32} at={cue} d={1.4}>{text}</SK>;
  return <K c={COL[kind]} s={32}>{text}</K>;
};
const SceneBody: React.FC<{ sc: Sc }> = ({ sc }) => {
  const { t } = useT();
  const c = useCue();
  const art = sc.art;
  const vis = sc.items.filter((it) => it[1] !== "h");
  const n = vis.length;
  const x = art ? 1260 : 960;
  const top = 150;
  const step = Math.min(100, 660 / Math.max(1, n - 1));
  return (
    <AbsoluteFill>
      {art ? <At x={art.x ?? 480} y={art.y ?? 430} o={ramp(t, c(art.at ?? sc.items[0][0]), 0.6)}>{art.node}</At> : null}
      {vis.map((it, i) => (
        <At key={i} x={x} y={top + i * step} o={ramp(t, c(it[0]), 0.5)}><ItemNode it={it} /></At>
      ))}
    </AbsoluteFill>
  );
};
export const Body: React.FC = () => {
  const c = useCue();
  const first = (s: Sc) => s.items[0][0];
  const moods: Mood[] = [];
  SCENES.forEach((s, i) => {
    const st = i ? c(first(s), 0.6) : 0;
    const next = i + 1 < SCENES.length ? c(first(SCENES[i + 1]), 0.6) : st + 9999;
    moods.push({ t: st + (i ? 1.2 : 0), ...M[s.mood] }, { t: next - 0.3, ...M[s.mood] });
  });
  return (
    <AbsoluteFill>
      <Background moods={moods} />
      <Bokeh />
      {SCENES.map((s, i) => {
        const from = i ? c(first(s), 0.5) : 0;
        const to = i + 1 < SCENES.length ? c(first(SCENES[i + 1]), 0.9) : 1e9;
        return <Scene key={i} from={Math.max(0, from)} to={to}><SceneBody sc={s} /></Scene>;
      })}
    </AbsoluteFill>
  );
};
