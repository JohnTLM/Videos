// Anatta to Emptiness, Bonus: Med Par Gsal Snang: How the Masters Read It. Episode 102.
// (EBooks Bonus Articles/med-par-gsal-snang-the-masters, approved for the site 6 Dec 2026; script approved 6 Dec 2026.)
// Arc: the bell -> three questions -> the words and three readings (not "though") -> the sutra's similes ->
// Nagarjuna's dream and the magician's double illusion -> Tsongkhapa's two errors and the quiet qualifier ->
// the Sakya reading and where I part -> Longchenpa's rest, and water versus mirage -> Mipham's union, fire and heat,
// two ultimates, purity and presence -> clarity is the appearing itself -> Gampopa's light -> two kinds of "not" ->
// Dolpopa's luminous core, struck -> three questions, my answers -> the bell again.
// Stance: nothing is drawn as a ground, a light behind or a knower; a ground, core or store is drawn only to be struck.
// Cue phrases avoid respelled words (the Tibetan phrase, Med, Gsal, Snang, Nagarjuna, Tsongkhapa, Longchenpa, Mipham,
// Dzogchen, Mahamudra, Geluk, Sakya, Nyingma, Kagyu, Pandita, Dolpopa, Jonang) and hyphenated or quoted words.
import React from "react";
import { AbsoluteFill } from "remotion";
import {
  At, Background, Bokeh, Chip, CHALK, DIM, DrawPath, GOLD, GREEN, Glow, ICE, Mood, Reveal, ROSE,
  Scene, Strike, TEAL, VIOLET, WARM, pop, ramp, useCue, useT,
} from "../lib";

// Copied verbatim from the script, in narration order. No respelled words inside.
export const PHRASES = [
  // bell
  "A bell rings", "The sound is bright and exact", "Look for the bell behind the ringing, and none is found",
  "There is a short Tibetan phrase for this", "Vividly appearing, and unfindable", "I use it for every experience",
  "The phrase is not mine", "The thought behind it is older still", "what appears so clearly is not found when looked for",
  "They do not all say it the same way", "What is the clarity", "And is the appearing something to keep, or something to leave behind",
  "In this video I go through the masters one by one", "Then I say where I stand",
  // words
  "Start with the words", "means not existing", "means clear, vivid", "means to appear", "says how the appearing appears",
  "There are three ways to hear it", "The vivid appearance of what does not exist", "Or vividly appearing, without existing",
  "The first needs a different grammar", "The second describes a blank", "The magician's horse appears as a horse",
  "The third is the plain sense", "It tells you how things appear",
  "Many translators reach for a fourth reading", "I do not use it", "What is left is a ghost",
  "I prefer the order of experience", "Then the name", "Then the looking", "And nothing found",
  // similes
  "The thought begins with pictures", "a magical display", "the moon in water", "an echo", "a castle in the sky",
  "a phantom, a reflection", "Tibetan teachers usually cite eight of these", "It works on us",
  "And it is not found where it seems to be", "Notice what the sūtra does not say", "It does not say these things are nothing",
  "their patience, their care for beings", "does not end their action", "It frees it",
  // Nagarjuna
  "turned the pictures into argument", "He examined arising, enduring and ceasing",
  "like a dream, like an illusion, like a city in the clouds", "He used the same pictures for karma",
  "A magician makes an illusory figure", "and that figure makes another illusion", "The doer is like the first illusion",
  "The deed is like the illusion's illusion", "Emptiness is no threat to cause and effect",
  "could never change, never act, never bear fruit", "Because nothing is found standing by itself, actions work",
  "Like a magician's creation", "Not like nothing",
  // Tsongkhapa
  "Tibet then took up the question of the word", "what exactly is being denied", "Deny too much, and you deny the world",
  "Deny too little, and a subtle grasping survives the analysis", "Going too far, and not going far enough",
  "carries a quiet qualifier", "Not existing inherently", "Not by its own nature", "The bell exists conventionally",
  "What it lacks is a bell standing behind the name", "I am close to this", "Where I put it differently is the order",
  "can sound like two layers", "For me it is one appearing", "and looked into, it is not found",
  // Sakya
  "defined conventional truth as the appearances of nonexistent things",
  "added that such appearances are true only from the point of view of ignorance",
  "The appearing belongs to the mind that does not see", "For wisdom, it is left behind",
  "Of all the old readings, this wording is the closest to the phrase", "And here I part, on one point",
  "the appearing itself is on the side of the mistake", "For me, the appearing is not the mistake",
  "What is left behind is reading it as standing by itself", "The thing as it works is kept, in full",
  // Longchenpa
  "wrote three books on finding rest", "is built on the eight similes", "His tradition has its own phrase",
  "how he lives it", "The similes are not only a view", "They are a practice", "Become familiar, he says",
  "Also the yes and no of the mind", "and the rise and fall of experience", "All of it is the play of illusion",
  "The practitioner does not push appearances away", "attachment and aversion lose their grip", "And there is rest",
  "This is the taste I mean", "Nothing has to be held, so nothing has to be kept up",
  "I am careful only with the word", "A mirage does not quench thirst", "Water works as water",
  "A mirage works as a mirage", "They do not say that every appearance deceives",
  // Mipham
  "gave this view its sharpest form", "In one short poem he writes",
  "a thing that is empty cannot be separated from its own emptiness", "So appearance and emptiness are inseparably united",
  "It cannot be said", "It has to be known for oneself", "His commentators explain it this way",
  "the way fire and its heat are one", "it can arise in dependence and appear",
  "Because it arises in dependence, it lacks a nature of its own", "also speaks of two levels of the ultimate",
  "The first is emptiness as the mind can frame it", "The second is free of every frame", "This is how he answers",
  "Denying inherent existence is right", "even that denial can become a quiet reference point",
  "In the Great Perfection, this same unity has two names", "Its emptiness is called primordial purity",
  "Its appearing is called spontaneous presence", "I stand closest to",
  "The empty thing and its emptiness cannot be pulled apart", "They are the same appearing", "Once as it shows itself",
  "Once as it is looked into", "It was never apart",
  // clarity
  "The second half of the phrase", "pairs clarity with emptiness", "The mind is vividly aware, and empty",
  "like a rainbow, like a face in a mirror", "Clarity is often explained as a capacity of awareness",
  "Here I choose my words differently, and on purpose", "a knower, or a light, has crept back in behind the appearing",
  "For me, clarity is the appearing itself", "It is not a light behind things",
  "It is not an awareness standing apart to see them", "The ringing is the clarity", "The red is the clarity",
  "The thought is the clarity",
  // Gampopa
  "the mind born together with things is the body of truth", "are the light of that body", "Thoughts are not thrown out",
  "They are recognised", "His words are close to a phase of my own", "I saw appearances as my own radiant clarity",
  "Heard with an owner and a source", "Heard with no ground at all", "is the reading with no ground",
  "The light is not the light of anything",
  // negation
  "Behind all of this sits a question from Buddhist logic", "Some negations deny one thing and imply another",
  "If I say a man does not eat by day", "you hear that he eats at night", "Other negations simply deny, and imply nothing",
  "Emptiness is the second kind", "It removes inherent existence and puts nothing in its place", "Not a void", "Not a space",
  "Not a hidden ground waiting behind things", "That is exactly how I hear the",
  "the mind quietly makes its absence into something", "But the absence is not a place, and not a thing",
  // Dolpopa
  "One master read clarity very differently", "taught emptiness of other", "ordinary things are empty of their own nature",
  "the luminous nature of mind is not empty of itself", "It is empty only of what is other to it",
  "It is permanent, and full of the qualities of a buddha", "Other schools answer that emptiness has no exceptions",
  "its plain capacity to be clear and to know", "I do not read clarity",
  "Luminosity is never an ultimate that is empty of other things", "would stop just short of it",
  "For me it does not stop anywhere", "The clarity is as empty as what appears",
  // end
  "read side by side, the masters agree on more than they differ", "None of them says the world is nothing",
  "They differ on three questions", "And is the appearing kept", "My answers are short",
  "The clarity is the appearing itself, and empty too", "And the appearing is kept, fully, as the thing as it works",
  "is my shortest way of saying all three at once", "The bell rings, bright and exact",
  "Look for a bell behind the ringing, and none is found", "None is needed",
];

const M = {
  night: { a: "rgba(14,14,46,0.75)", b: "rgba(40,30,90,0.5)", c: "rgba(12,22,48,0.5)" },
  indigo: { a: "rgba(40,36,120,0.55)", b: "rgba(170,125,50,0.36)", c: "rgba(30,60,120,0.32)" },
  gold: { a: "rgba(190,140,55,0.48)", b: "rgba(70,50,150,0.44)", c: "rgba(40,90,130,0.3)" },
  deep: { a: "rgba(28,30,100,0.58)", b: "rgba(100,60,150,0.42)", c: "rgba(30,80,110,0.3)" },
  ember: { a: "rgba(120,60,50,0.42)", b: "rgba(55,40,120,0.5)", c: "rgba(160,110,45,0.3)" },
  jade: { a: "rgba(40,105,95,0.44)", b: "rgba(160,120,50,0.36)", c: "rgba(45,50,125,0.36)" },
};

// ---------------------------------------------------------------- helpers (as in AE100, AE101)
type Opt = { d?: number; until?: string; ud?: number; pop?: boolean; o?: number };
type It = [string, number, number, React.ReactNode, Opt?];
/** Drawings and words on the board: [cue, x, y, node, options]. Each appears at its cue (+d) and leaves at `until`. */
const Items: React.FC<{ items: It[] }> = ({ items }) => {
  const { t, fps } = useT();
  const c = useCue();
  return (
    <>
      {items.map(([cue, x, y, node, opt = {} as Opt], i) => {
        const a = c(cue) + (opt.d ?? 0);
        const out = opt.until ? 1 - ramp(t, c(opt.until) + (opt.ud ?? 0), 0.4) : 1;
        return (
          <At key={i} x={x} y={y} o={ramp(t, a, 0.5) * out * (opt.o ?? 1)} s={opt.pop ? pop(t, fps, a) : undefined}>
            {node}
          </At>
        );
      })}
    </>
  );
};
const Wd: React.FC<{ c?: string; s?: number; serif?: boolean; children: React.ReactNode }> = ({ c = CHALK, s = 34, serif, children }) =>
  <Glow color={c} size={s} serif={serif}>{children}</Glow>;
const K: React.FC<{ c?: string; s?: number; children: React.ReactNode }> = ({ c = GOLD, s = 30, children }) =>
  <Chip color={c} size={s}>{children}</Chip>;
/** A chip struck through at `strikeAt`: only for what is never found or does not hold. */
const SK: React.FC<{ c?: string; s?: number; strikeAt: number; children: React.ReactNode }> = ({ c = DIM, s = 30, strikeAt, children }) => (
  <div style={{ position: "relative" }}><Chip color={c} size={s}>{children}</Chip><Strike at={strikeAt} /></div>
);
const Box: React.FC<{ c: string; w?: number; title: string; sub?: string; dashed?: boolean; ts?: number }> =
  ({ c, w = 460, title, sub, dashed, ts = 36 }) => (
    <div style={{ width: w, padding: "20px 18px", borderRadius: 18, border: `3px ${dashed ? "dashed" : "solid"} ${c}`, background: "rgba(10,12,30,0.72)",
      boxShadow: `0 0 30px ${c}44`, textAlign: "center" }}>
      <Wd c={c} s={ts} serif>{title}</Wd>
      {sub ? <div style={{ marginTop: 10 }}><Wd c={CHALK} s={24}>{sub}</Wd></div> : null}
    </div>
  );
const Arrow: React.FC<{ w?: number; c?: string; p?: number; rot?: number }> = ({ w = 300, c = CHALK, p = 1, rot = 0 }) => (
  <svg width={w} height={40} viewBox={`0 0 ${w} 40`} style={{ overflow: "visible", transform: `rotate(${rot}deg)` }}>
    <DrawPath d={`M10 20 L${w - 10} 20`} p={p} color={c} width={4} len={w} />
    <path d={`M${w - 26} 8 L${w - 8} 20 L${w - 26} 32`} fill="none" stroke={c} strokeWidth={4} opacity={p} />
  </svg>
);

// ---------------------------------------------------------------- drawings
/** A bell with sound rings spreading from it. `ring` > 0 starts the rings. */
const Bell: React.FC<{ p: number; t: number; ring: number; c?: string }> = ({ p, t, ring, c = GOLD }) => (
  <svg width={520} height={420} viewBox="-260 -210 520 420" style={{ overflow: "visible" }}>
    {[0, 1, 2, 3].map((i) => {
      const ph = ((t * 0.7 + i / 4) % 1);
      return <circle key={i} cx={0} cy={10} r={90 + ph * 150} fill="none" stroke={c} strokeWidth={3} opacity={ring * (1 - ph) * 0.6} />;
    })}
    <g transform={`rotate(${ring * 6 * Math.sin(t * 6)})`} opacity={p}>
      <path d="M-70 60 C-70 -10 -55 -90 0 -95 C55 -90 70 -10 70 60 L85 80 L-85 80 Z" fill="rgba(228,194,122,0.18)" stroke={c} strokeWidth={4} />
      <circle cx={0} cy={92} r={12} fill={c} />
      <path d="M0 -95 L0 -120" stroke={c} strokeWidth={4} />
    </g>
  </svg>
);
/** A faint ghost outline, for the "it" that "though" leaves behind. */
const Ghost: React.FC<{ p: number; t: number }> = ({ p, t }) => (
  <svg width={260} height={300} viewBox="-130 -150 260 300" style={{ overflow: "visible" }}>
    <path d={`M-90 120 L-90 -30 C-90 -110 90 -110 90 -30 L90 120 L60 ${95 + 8 * Math.sin(t * 3)} L30 120 L0 ${95 + 8 * Math.sin(t * 3 + 1)} L-30 120 L-60 ${95 + 8 * Math.sin(t * 3 + 2)} Z`}
      fill="rgba(169,221,242,0.08)" stroke={ICE} strokeWidth={3} strokeDasharray="10 8" opacity={p * 0.8} />
    <circle cx={-32} cy={-30} r={10} fill={ICE} opacity={p * 0.6} /><circle cx={32} cy={-30} r={10} fill={ICE} opacity={p * 0.6} />
  </svg>
);
/** The moon and its reflection in water, with ripples. */
const MoonWater: React.FC<{ p: number; t: number }> = ({ p, t }) => (
  <svg width={420} height={420} viewBox="-210 -210 420 420" style={{ overflow: "visible" }} opacity={p}>
    <circle cx={0} cy={-110} r={46} fill="rgba(169,221,242,0.85)" />
    <path d="M-200 10 L200 10" stroke={TEAL} strokeWidth={3} opacity={0.7} />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={0} cy={110} rx={60 + i * 34 + 6 * Math.sin(t * 2 + i)} ry={10 + i * 6} fill="none" stroke={TEAL} strokeWidth={2} opacity={0.5 - i * 0.12} />)}
    <ellipse cx={0} cy={110} rx={44} ry={16 + 3 * Math.sin(t * 2)} fill="rgba(169,221,242,0.5)" />
  </svg>
);
/** A magician's hat with a figure above it, and a smaller figure above that (the illusion's illusion). */
const DoubleIllusion: React.FC<{ a: number; b: number; t: number }> = ({ a, b, t }) => (
  <svg width={600} height={560} viewBox="-300 -300 600 560" style={{ overflow: "visible" }}>
    <path d="M-110 230 L110 230 M-70 230 L-70 130 L70 130 L70 230" stroke={CHALK} strokeWidth={4} fill="rgba(10,12,30,0.6)" />
    <g opacity={a} transform={`translate(0 ${-20 * a})`}>
      <circle cx={0} cy={0} r={26} fill="none" stroke={VIOLET} strokeWidth={4} strokeDasharray="8 6" />
      <path d="M0 26 L0 100 M-40 50 L40 50 M0 100 L-30 140 M0 100 L30 140" stroke={VIOLET} strokeWidth={4} strokeDasharray="8 6" />
    </g>
    <g opacity={b} transform={`translate(${120} ${-150 - 10 * Math.sin(t * 2)}) scale(0.6)`}>
      <circle cx={0} cy={0} r={26} fill="none" stroke={ROSE} strokeWidth={4} strokeDasharray="6 6" />
      <path d="M0 26 L0 100 M-40 50 L40 50 M0 100 L-30 140 M0 100 L30 140" stroke={ROSE} strokeWidth={4} strokeDasharray="6 6" />
    </g>
  </svg>
);
/** A road with two ditches: too far on one side, not far enough on the other. */
const TwoErrors: React.FC<{ p: number; l: number; r: number }> = ({ p, l, r }) => (
  <svg width={1200} height={300} viewBox="-600 -150 1200 300" style={{ overflow: "visible" }} opacity={p}>
    <path d="M-160 140 L-60 -140 M160 140 L60 -140" stroke={CHALK} strokeWidth={4} />
    <path d="M0 140 L0 100 M0 60 L0 20 M0 -20 L0 -60 M0 -100 L0 -140" stroke={GOLD} strokeWidth={4} />
    <rect x={-560} y={-60} width={330} height={120} rx={18} fill="rgba(255,143,163,0.12)" stroke={ROSE} strokeWidth={3} opacity={l} />
    <rect x={230} y={-60} width={330} height={120} rx={18} fill="rgba(255,160,90,0.12)" stroke={WARM} strokeWidth={3} opacity={r} />
  </svg>
);
/** Two stacked layers merging into one band. */
const Layers: React.FC<{ p: number; one: number }> = ({ p, one }) => (
  <svg width={700} height={300} viewBox="-350 -150 700 300" style={{ overflow: "visible" }} opacity={p}>
    <rect x={-300} y={-110 + 60 * one} width={600} height={80} rx={16} fill="rgba(95,211,198,0.14)" stroke={TEAL} strokeWidth={3} />
    <rect x={-300} y={30 - 60 * one} width={600} height={80} rx={16} fill="rgba(155,123,255,0.14)" stroke={VIOLET} strokeWidth={3} strokeDasharray="10 8" opacity={1 - 0.7 * one} />
  </svg>
);
/** A glass of water beside a shimmering mirage. */
const WaterMirage: React.FC<{ p: number; t: number }> = ({ p, t }) => (
  <svg width={900} height={300} viewBox="-450 -150 900 300" style={{ overflow: "visible" }} opacity={p}>
    <path d="M-330 -90 L-300 110 L-180 110 L-150 -90 Z" fill="rgba(169,221,242,0.12)" stroke={ICE} strokeWidth={4} />
    <path d="M-320 -20 L-160 -20 L-176 108 L-304 108 Z" fill="rgba(95,211,198,0.45)" />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M120 ${40 + i * 18} C200 ${30 + i * 18 + 8 * Math.sin(t * 3 + i)} 280 ${50 + i * 18} 380 ${40 + i * 18}`} fill="none" stroke={TEAL} strokeWidth={3} opacity={0.25 + 0.15 * Math.sin(t * 2 + i)} />)}
    <path d="M100 110 L400 110" stroke={WARM} strokeWidth={3} opacity={0.6} />
  </svg>
);
/** Two circles drawing together into one. */
const Union: React.FC<{ p: number; m: number }> = ({ p, m }) => (
  <svg width={700} height={360} viewBox="-350 -180 700 360" style={{ overflow: "visible" }} opacity={p}>
    <circle cx={-130 * (1 - m)} cy={0} r={130} fill="rgba(228,194,122,0.14)" stroke={GOLD} strokeWidth={4} />
    <circle cx={130 * (1 - m)} cy={0} r={130} fill="rgba(155,123,255,0.14)" stroke={VIOLET} strokeWidth={4} />
  </svg>
);
/** A flame with heat waves around it. */
const Fire: React.FC<{ p: number; t: number }> = ({ p, t }) => (
  <svg width={300} height={340} viewBox="-150 -190 300 340" style={{ overflow: "visible" }} opacity={p}>
    {[0, 1, 2].map((i) => <path key={i} d={`M${-90 + i * 90} -120 C${-110 + i * 90} -150 ${-70 + i * 90} -170 ${-90 + i * 90} -200`} fill="none" stroke={WARM} strokeWidth={3} opacity={0.3 + 0.2 * Math.sin(t * 3 + i)} />)}
    <path d={`M0 120 C-70 110 -80 40 -40 -10 C-30 30 -10 30 -10 0 C-10 -50 20 -80 ${10 + 6 * Math.sin(t * 5)} -120 C40 -70 80 -20 70 40 C65 90 40 115 0 120 Z`} fill="rgba(255,160,90,0.55)" stroke={GOLD} strokeWidth={3} />
  </svg>
);
/** A rainbow arc. */
const Rainbow: React.FC<{ p: number }> = ({ p }) => (
  <svg width={600} height={320} viewBox="-300 -300 600 320" style={{ overflow: "visible" }}>
    {[ROSE, WARM, GOLD, GREEN, TEAL, VIOLET].map((col, i) => (
      <DrawPath key={i} d={`M${-260 + i * 16} 0 A${260 - i * 16} ${260 - i * 16} 0 0 1 ${260 - i * 16} 0`} p={p} color={col} width={10} len={900} />
    ))}
  </svg>
);
/** A lamp shining from behind, struck: no light behind appearing. */
const LampBehind: React.FC<{ p: number }> = ({ p }) => (
  <svg width={300} height={260} viewBox="-150 -130 300 260" style={{ overflow: "visible" }} opacity={p}>
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i / 8) * Math.PI * 2; return <path key={i} d={`M${Math.cos(a) * 60} ${Math.sin(a) * 60} L${Math.cos(a) * 110} ${Math.sin(a) * 110}`} stroke={GOLD} strokeWidth={3} opacity={0.5} />; })}
    <circle cx={0} cy={0} r={44} fill="rgba(228,194,122,0.4)" stroke={GOLD} strokeWidth={3} />
  </svg>
);
/** Sun and moon over a line: day and night (the affirming negation). */
const DayNight: React.FC<{ p: number; night: number }> = ({ p, night }) => (
  <svg width={700} height={240} viewBox="-350 -120 700 240" style={{ overflow: "visible" }} opacity={p}>
    <circle cx={-170} cy={-20} r={50} fill="rgba(228,194,122,0.6)" stroke={GOLD} strokeWidth={3} />
    <g opacity={night}><circle cx={170} cy={-20} r={50} fill="rgba(169,221,242,0.6)" /><circle cx={190} cy={-36} r={44} fill="rgba(14,14,46,0.95)" /></g>
    <path d="M-330 80 L330 80" stroke={DIM} strokeWidth={3} />
  </svg>
);
/** A glowing core inside a ring of grey: Dolpopa's luminous ultimate, empty only of what is other. */
const Core: React.FC<{ p: number; t: number; strip: number }> = ({ p, t, strip }) => (
  <svg width={480} height={480} viewBox="-240 -240 480 480" style={{ overflow: "visible" }} opacity={p}>
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => { const a = (i / 10) * Math.PI * 2 + t * 0.2; const r = 170 + 40 * strip;
      return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r} r={18} fill="rgba(140,140,170,0.35)" opacity={1 - strip} />; })}
    <circle cx={0} cy={0} r={90} fill="rgba(228,194,122,0.3)" stroke={GOLD} strokeWidth={4} />
    <circle cx={0} cy={0} r={50} fill="rgba(255,240,200,0.5)" />
  </svg>
);

// ---------------------------------------------------------------- scenes
const BellScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <At x={960} y={380} o={1 - ramp(t, c("There is a short Tibetan phrase for this"), 0.8)}>
        <Bell p={ramp(t, 0.2, 1)} t={t} ring={ramp(t, c("A bell rings"), 0.6)} />
      </At>
      <Items items={[
        ["The sound is bright and exact", 960, 690, <Wd c={GOLD} s={40} serif>bright and exact</Wd>, { until: "There is a short Tibetan phrase for this" }],
        ["Look for the bell behind the ringing, and none is found", 960, 770, <SK c={DIM} s={30} strikeAt={c("Look for the bell behind the ringing, and none is found") + 2.2}>a bell behind the ringing</SK>, { until: "There is a short Tibetan phrase for this" }],
        ["There is a short Tibetan phrase for this", 960, 330, <Wd c={GOLD} s={92} serif>med par gsal snang</Wd>, { pop: true, until: "They do not all say it the same way" }],
        ["Vividly appearing, and unfindable", 960, 470, <Wd c={CHALK} s={44} serif>vividly appearing, and unfindable</Wd>, { until: "They do not all say it the same way" }],
        ["I use it for every experience", 960, 560, <Wd c={TEAL} s={30}>every experience, when the view is lived</Wd>, { until: "They do not all say it the same way" }],
        ["The phrase is not mine", 560, 680, <K c={GOLD}>the phrase: from Dzogchen</K>, { pop: true, until: "They do not all say it the same way" }],
        ["The thought behind it is older still", 1360, 680, <K c={VIOLET}>the thought: older still</K>, { pop: true, until: "They do not all say it the same way" }],
        ["They do not all say it the same way", 960, 180, <Wd c={CHALK} s={44} serif>three questions</Wd>, { pop: true }],
        ["They do not all say it the same way", 960, 320, <K c={WARM} s={34}>What does “not existing” deny?</K>, { d: 1.2 }],
        ["What is the clarity", 960, 440, <K c={TEAL} s={34}>What is the clarity?</K>],
        ["And is the appearing something to keep, or something to leave behind", 960, 560, <K c={GOLD} s={34}>Is the appearing kept, or left behind?</K>],
        ["In this video I go through the masters one by one", 960, 720, <Wd c={CHALK} s={28}>the masters, one by one · then where I stand</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const WordsScene: React.FC = () => {
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["Start with the words", 960, 150, <Wd c={CHALK} s={40} serif>the words</Wd>, { until: "There are three ways to hear it" }],
        ["means not existing", 420, 360, <Box c={VIOLET} w={340} title="med" sub="not existing" />, { pop: true, until: "There are three ways to hear it" }],
        ["means clear, vivid", 960, 360, <Box c={GOLD} w={340} title="gsal" sub="clear, vivid" />, { pop: true, until: "There are three ways to hear it" }],
        ["means to appear", 1500, 360, <Box c={TEAL} w={340} title="snang" sub="to appear" />, { pop: true, until: "There are three ways to hear it" }],
        ["says how the appearing appears", 420, 560, <Wd c={CHALK} s={28}>med par: how the appearing appears</Wd>, { until: "There are three ways to hear it" }],
        ["There are three ways to hear it", 960, 150, <Wd c={CHALK} s={40} serif>three ways to hear it</Wd>, { until: "Many translators reach for a fourth reading" }],
        ["The vivid appearance of what does not exist", 960, 290, <SK c={DIM} s={30} strikeAt={c("The first needs a different grammar") + 1.2}>the vivid appearance of what does not exist</SK>, { until: "Many translators reach for a fourth reading" }],
        ["Or vividly appearing, without existing", 960, 530, <K c={GOLD} s={32}>vividly appearing, without existing</K>, { until: "Many translators reach for a fourth reading" }],
        ["The second describes a blank", 960, 410, <SK c={DIM} s={30} strikeAt={c("The magician's horse appears as a horse") + 0.6}>vividly appearing as non-existent</SK>, { d: -0.6, until: "Many translators reach for a fourth reading" }],
        ["The third is the plain sense", 1500, 530, <Wd c={GREEN} s={28}>the plain sense</Wd>, { until: "Many translators reach for a fourth reading" }],
        ["It tells you how things appear", 960, 640, <Wd c={CHALK} s={28}>how things appear: not as something standing there by itself</Wd>, { until: "Many translators reach for a fourth reading" }],
        ["Many translators reach for a fourth reading", 960, 180, <SK c={DIM} s={36} strikeAt={c("I do not use it") + 0.3}>appearing, though not existing</SK>, { until: "I prefer the order of experience" }],
        ["What is left is a ghost", 960, 470, <Wd c={ICE} s={30}>a ghost</Wd>, { until: "I prefer the order of experience" }],
        ["I prefer the order of experience", 960, 200, <Wd c={GOLD} s={44} serif>the order of experience</Wd>],
        ["I prefer the order of experience", 420, 430, <K c={GOLD}>the appearing</K>, { d: 1.0, pop: true }],
        ["Then the name", 780, 430, <K c={TEAL}>the name</K>, { pop: true }],
        ["Then the looking", 1140, 430, <K c={VIOLET}>the looking</K>, { pop: true }],
        ["And nothing found", 1500, 430, <K c={CHALK}>nothing found</K>, { pop: true }],
      ]} />
      <GhostLayer />
    </AbsoluteFill>
  );
};
const GhostLayer: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  const p = ramp(t, c("What is left is a ghost") - 0.4, 0.8) * (1 - ramp(t, c("I prefer the order of experience"), 0.5));
  return <At x={960} y={330}><Ghost p={p} t={t} /></At>;
};

const SimilesScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["The thought begins with pictures", 960, 130, <Wd c={CHALK} s={40} serif>the sūtras: pictures</Wd>],
        ["a magical display", 330, 260, <K c={VIOLET}>a magical display</K>, { pop: true, until: "Tibetan teachers usually cite eight of these" }],
        ["a magical display", 700, 260, <K c={WARM}>a mirage</K>, { d: 0.8, pop: true, until: "Tibetan teachers usually cite eight of these" }],
        ["an echo", 1220, 260, <K c={TEAL}>a dream</K>, { d: -0.8, pop: true, until: "Tibetan teachers usually cite eight of these" }],
        ["an echo", 1580, 260, <K c={ICE}>an echo</K>, { pop: true, until: "Tibetan teachers usually cite eight of these" }],
        ["a castle in the sky", 420, 690, <K c={GOLD}>a castle in the sky</K>, { pop: true, until: "Tibetan teachers usually cite eight of these" }],
        ["a phantom, a reflection", 1500, 690, <K c={ROSE}>a phantom · a reflection</K>, { pop: true, until: "Tibetan teachers usually cite eight of these" }],
        ["Tibetan teachers usually cite eight of these", 960, 220, <Wd c={GOLD} s={46} serif>the eight similes of illusion</Wd>, { pop: true, until: "Notice what the sūtra does not say" }],
        ["It works on us", 520, 680, <K c={GREEN}>seen · heard · felt · it works on us</K>, { until: "Notice what the sūtra does not say" }],
        ["And it is not found where it seems to be", 1400, 680, <SK c={DIM} strikeAt={c("And it is not found where it seems to be") + 1.6}>found where it seems to be</SK>, { until: "Notice what the sūtra does not say" }],
        ["It does not say these things are nothing", 960, 300, <SK c={DIM} s={36} strikeAt={c("It does not say these things are nothing") + 1.4}>these things are nothing</SK>],
        ["their patience, their care for beings", 960, 450, <Wd c={TEAL} s={34}>skill · patience · care for beings</Wd>],
        ["It frees it", 960, 600, <Wd c={GOLD} s={56} serif>like a dream frees action</Wd>, { pop: true }],
      ]} />
      <At x={960} y={470} o={ramp(t, c("the moon in water"), 0.6) * (1 - ramp(t, c("Tibetan teachers usually cite eight of these"), 0.5))}><MoonWater p={1} t={t} /></At>
    </AbsoluteFill>
  );
};

const NagarjunaScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["turned the pictures into argument", 960, 130, <Wd c={CHALK} s={40} serif>Nāgārjuna: the pictures as argument</Wd>, { until: "He used the same pictures for karma" }],
        ["He examined arising, enduring and ceasing", 960, 300, <div style={{ display: "flex", gap: 30 }}><K c={TEAL}>arising</K><K c={GOLD}>enduring</K><K c={VIOLET}>ceasing</K></div>, { until: "He used the same pictures for karma" }],
        ["like a dream, like an illusion, like a city in the clouds", 960, 480, <Wd c={GOLD} s={44} serif>like a dream, like an illusion, like a city in the clouds</Wd>, { until: "He used the same pictures for karma" }],
        ["He used the same pictures for karma", 960, 120, <Wd c={CHALK} s={40} serif>karma: the illusion’s illusion</Wd>, { until: "Emptiness is no threat to cause and effect" }],
        ["The doer is like the first illusion", 560, 340, <K c={VIOLET}>the doer: the illusion</K>, { until: "Emptiness is no threat to cause and effect" }],
        ["The deed is like the illusion's illusion", 1400, 260, <K c={ROSE}>the deed: the illusion’s illusion</K>, { until: "Emptiness is no threat to cause and effect" }],
        ["Emptiness is no threat to cause and effect", 960, 200, <Wd c={GOLD} s={46} serif>no threat to cause and effect</Wd>],
        ["could never change, never act, never bear fruit", 960, 340, <SK c={DIM} strikeAt={c("Because nothing is found standing by itself, actions work")}>a thing with a fixed nature of its own</SK>],
        ["Because nothing is found standing by itself, actions work", 960, 460, <K c={GREEN} s={34}>nothing standing by itself: actions work</K>, { pop: true }],
        ["Like a magician's creation", 760, 620, <Wd c={VIOLET} s={40} serif>like a magician’s creation</Wd>],
        ["Not like nothing", 1280, 620, <Wd c={CHALK} s={40} serif>not like nothing</Wd>],
      ]} />
      <At x={960} y={560} o={ramp(t, c("A magician makes an illusory figure"), 0.6) * (1 - ramp(t, c("Emptiness is no threat to cause and effect"), 0.5))}>
        <DoubleIllusion a={ramp(t, c("A magician makes an illusory figure") + 0.6, 1)} b={ramp(t, c("and that figure makes another illusion") + 0.6, 1)} t={t} />
      </At>
    </AbsoluteFill>
  );
};

const TsongkhapaScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["Tibet then took up the question of the word", 960, 120, <Wd c={CHALK} s={40} serif>Tsongkhapa (Geluk): what is denied?</Wd>, { until: "carries a quiet qualifier" }],
        ["Deny too much, and you deny the world", 360, 420, <Wd c={ROSE} s={28}>too far: the world denied</Wd>, { until: "carries a quiet qualifier" }],
        ["Deny too little, and a subtle grasping survives the analysis", 1560, 420, <Wd c={WARM} s={28}>not far enough: grasping survives</Wd>, { until: "carries a quiet qualifier" }],
        ["Going too far, and not going far enough", 960, 720, <Wd c={GOLD} s={34} serif>the middle road between two errors</Wd>, { until: "carries a quiet qualifier" }],
        ["carries a quiet qualifier", 960, 150, <Wd c={CHALK} s={40} serif>not existing … inherently</Wd>, { until: "I am close to this" }],
        ["Not existing inherently", 640, 300, <K c={VIOLET}>not inherently</K>, { pop: true, until: "I am close to this" }],
        ["Not by its own nature", 1280, 300, <K c={VIOLET}>not by its own nature</K>, { pop: true, until: "I am close to this" }],
        ["The bell exists conventionally", 960, 450, <K c={GREEN} s={34}>the bell: a name given to its parts, and it works</K>, { until: "I am close to this" }],
        ["What it lacks is a bell standing behind the name", 960, 590, <SK c={DIM} s={32} strikeAt={c("What it lacks is a bell standing behind the name") + 1.8}>a bell standing behind the name</SK>, { until: "I am close to this" }],
        ["I am close to this", 960, 150, <Wd c={GOLD} s={42} serif>where I stand</Wd>],
        ["can sound like two layers", 960, 280, <Wd c={CHALK} s={28}>two layers? a conventional thing + a lack</Wd>],
        ["For me it is one appearing", 960, 690, <Wd c={TEAL} s={40} serif>one appearing: it functions, and is not found</Wd>],
      ]} />
      <At x={960} y={420} o={ramp(t, c("Deny too much, and you deny the world") - 0.5, 0.6) * (1 - ramp(t, c("carries a quiet qualifier"), 0.5))}>
        <TwoErrors p={1} l={ramp(t, c("Deny too much, and you deny the world"), 0.6)} r={ramp(t, c("Deny too little, and a subtle grasping survives the analysis"), 0.6)} />
      </At>
      <At x={960} y={480} o={ramp(t, c("can sound like two layers"), 0.6)}><Layers p={1} one={ramp(t, c("For me it is one appearing"), 1.6)} /></At>
    </AbsoluteFill>
  );
};

const SakyaScene: React.FC = () => {
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["defined conventional truth as the appearances of nonexistent things", 960, 150, <Wd c={CHALK} s={40} serif>the Sakya masters</Wd>, { until: "And here I part, on one point" }],
        ["defined conventional truth as the appearances of nonexistent things", 960, 290, <Box c={WARM} w={900} title="the appearances of nonexistent things" sub="Sakya Paṇḍita: conventional truth" />, { d: 0.6, until: "And here I part, on one point" }],
        ["added that such appearances are true only from the point of view of ignorance", 960, 470, <K c={DIM} s={30}>Gorampa: true only for ignorance</K>, { until: "And here I part, on one point" }],
        ["For wisdom, it is left behind", 960, 590, <Wd c={WARM} s={32}>for wisdom: left behind</Wd>, { until: "And here I part, on one point" }],
        ["Of all the old readings, this wording is the closest to the phrase", 960, 720, <Wd c={GOLD} s={30}>the closest old wording to the phrase</Wd>, { until: "And here I part, on one point" }],
        ["And here I part, on one point", 960, 160, <Wd c={GOLD} s={44} serif>where I part</Wd>],
        ["the appearing itself is on the side of the mistake", 560, 340, <SK c={DIM} s={30} strikeAt={c("For me, the appearing is not the mistake") + 0.4}>the appearing is the mistake</SK>],
        ["What is left behind is reading it as standing by itself", 1360, 340, <K c={WARM} s={30}>left behind: reading it as standing by itself</K>],
        ["The thing as it works is kept, in full", 960, 540, <K c={GREEN} s={38}>the thing as it works: kept in full</K>, { pop: true }],
      ]} />
    </AbsoluteFill>
  );
};

const LongchenpaScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["wrote three books on finding rest", 960, 130, <Wd c={CHALK} s={40} serif>Longchenpa (Nyingma): finding rest</Wd>, { until: "This is the taste I mean" }],
        ["is built on the eight similes", 960, 260, <Box c={GOLD} w={640} title="Finding Rest in Illusion" sub="built on the eight similes" />, { until: "how he lives it" }],
        ["His tradition has its own phrase", 960, 430, <Wd c={TEAL} s={34} serif>appearing while not existing</Wd>, { until: "how he lives it" }],
        ["They are a practice", 960, 260, <Wd c={GOLD} s={46} serif>not only a view: a practice</Wd>, { pop: true, until: "This is the taste I mean" }],
        ["Become familiar, he says", 420, 420, <K c={TEAL}>objects</K>, { pop: true, until: "This is the taste I mean" }],
        ["Also the yes and no of the mind", 960, 420, <K c={VIOLET}>the yes and no of the mind</K>, { pop: true, until: "This is the taste I mean" }],
        ["and the rise and fall of experience", 1500, 420, <K c={ROSE}>the rise and fall of experience</K>, { pop: true, until: "This is the taste I mean" }],
        ["All of it is the play of illusion", 960, 560, <Wd c={GOLD} s={36} serif>all of it: the play of illusion</Wd>, { until: "This is the taste I mean" }],
        ["attachment and aversion lose their grip", 960, 660, <Wd c={CHALK} s={28}>nothing pushed away · grip loosens</Wd>, { until: "This is the taste I mean" }],
        ["And there is rest", 960, 760, <Wd c={TEAL} s={40} serif>rest</Wd>, { pop: true, until: "This is the taste I mean" }],
        ["This is the taste I mean", 960, 160, <Wd c={GOLD} s={44} serif>rest · effortless</Wd>, { until: "I am careful only with the word" }],
        ["Nothing has to be held, so nothing has to be kept up", 960, 300, <Wd c={CHALK} s={32}>nothing held, nothing kept up</Wd>, { until: "I am careful only with the word" }],
        ["I am careful only with the word", 960, 150, <Wd c={CHALK} s={40} serif>careful with “illusion”</Wd>],
        ["Water works as water", 650, 300, <K c={TEAL}>water works as water</K>, { pop: true }],
        ["A mirage works as a mirage", 1300, 300, <K c={WARM}>a mirage works as a mirage</K>, { pop: true }],
        ["They do not say that every appearance deceives", 960, 740, <SK c={DIM} s={30} strikeAt={c("They do not say that every appearance deceives") + 1.6}>every appearance deceives</SK>],
      ]} />
      <At x={960} y={500} o={ramp(t, c("A mirage does not quench thirst"), 0.6)}><WaterMirage p={1} t={t} /></At>
    </AbsoluteFill>
  );
};

const MiphamScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["gave this view its sharpest form", 960, 130, <Wd c={CHALK} s={40} serif>Mipham: appearance and emptiness are one</Wd>, { until: "His commentators explain it this way" }],
        ["So appearance and emptiness are inseparably united", 960, 700, <Wd c={GOLD} s={38} serif>inseparably united</Wd>, { until: "His commentators explain it this way" }],
        ["It has to be known for oneself", 960, 780, <Wd c={CHALK} s={28}>it cannot be said · it is known for oneself</Wd>, { until: "His commentators explain it this way" }],
        ["His commentators explain it this way", 960, 130, <Wd c={CHALK} s={40} serif>one thing, seen from two sides</Wd>, { until: "also speaks of two levels of the ultimate" }],
        ["it can arise in dependence and appear", 960, 640, <Wd c={TEAL} s={30}>empty, so it can arise and appear</Wd>, { until: "also speaks of two levels of the ultimate" }],
        ["Because it arises in dependence, it lacks a nature of its own", 960, 720, <Wd c={VIOLET} s={30}>arising in dependence, so it is empty</Wd>, { until: "also speaks of two levels of the ultimate" }],
        ["also speaks of two levels of the ultimate", 960, 130, <Wd c={CHALK} s={40} serif>two levels of the ultimate</Wd>, { until: "In the Great Perfection, this same unity has two names" }],
        ["The first is emptiness as the mind can frame it", 560, 340, <Box c={TEAL} w={560} title="emptiness as an idea" sub="the bare absence, held as a frame" dashed />, { until: "In the Great Perfection, this same unity has two names" }],
        ["The second is free of every frame", 1360, 340, <Box c={GOLD} w={560} title="free of every frame" sub="even the frame “it is empty”" />, { until: "In the Great Perfection, this same unity has two names" }],
        ["even that denial can become a quiet reference point", 960, 580, <Wd c={WARM} s={30}>held as the last word, even the denial becomes a reference point</Wd>, { until: "In the Great Perfection, this same unity has two names" }],
        ["In the Great Perfection, this same unity has two names", 960, 150, <Wd c={CHALK} s={40} serif>the Great Perfection</Wd>, { until: "I stand closest to" }],
        ["Its emptiness is called primordial purity", 600, 380, <Box c={VIOLET} w={460} title="primordial purity" sub="its emptiness" />, { pop: true, until: "I stand closest to" }],
        ["Its appearing is called spontaneous presence", 1320, 380, <Box c={GOLD} w={460} title="spontaneous presence" sub="its appearing" />, { pop: true, until: "I stand closest to" }],
        ["I stand closest to", 960, 140, <Wd c={GOLD} s={44} serif>where I stand: closest here</Wd>],
        ["They are the same appearing", 960, 640, <Wd c={TEAL} s={36} serif>the same appearing</Wd>],
        ["Once as it shows itself", 640, 740, <K c={GOLD}>as it shows itself</K>, { pop: true }],
        ["Once as it is looked into", 1280, 740, <K c={VIOLET}>as it is looked into</K>, { pop: true }],
        ["It was never apart", 960, 820, <Wd c={CHALK} s={32} serif>never apart</Wd>],
      ]} />
      <At x={960} y={420} o={ramp(t, c("a thing that is empty cannot be separated from its own emptiness"), 0.6) * (1 - ramp(t, c("His commentators explain it this way"), 0.5))}>
        <Union p={1} m={ramp(t, c("So appearance and emptiness are inseparably united"), 2)} />
      </At>
      <At x={960} y={390} o={ramp(t, c("the way fire and its heat are one"), 0.6) * (1 - ramp(t, c("also speaks of two levels of the ultimate"), 0.5))}><Fire p={1} t={t} /></At>
      <At x={960} y={420} o={ramp(t, c("The empty thing and its emptiness cannot be pulled apart"), 0.6)}><Union p={1} m={1} /></At>
    </AbsoluteFill>
  );
};

const ClarityScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["The second half of the phrase", 960, 130, <Wd c={CHALK} s={40} serif>gsal snang: clarity</Wd>, { until: "Clarity is often explained as a capacity of awareness" }],
        ["pairs clarity with emptiness", 600, 260, <K c={GOLD}>clarity · emptiness</K>, { pop: true, until: "Clarity is often explained as a capacity of awareness" }],
        ["pairs clarity with emptiness", 1320, 260, <K c={TEAL}>appearance · emptiness</K>, { d: 1, pop: true, until: "Clarity is often explained as a capacity of awareness" }],
        ["Clarity is often explained as a capacity of awareness", 960, 200, <Box c={DIM} w={780} title="a capacity of awareness" sub="that lets experience arise and be known" dashed />, { until: "For me, clarity is the appearing itself" }],
        ["a knower, or a light, has crept back in behind the appearing", 600, 640, <SK c={DIM} s={30} strikeAt={c("For me, clarity is the appearing itself")}>a knower behind</SK>, { until: "The ringing is the clarity" }],
        ["a knower, or a light, has crept back in behind the appearing", 1320, 640, <SK c={DIM} s={30} strikeAt={c("For me, clarity is the appearing itself")}>a light behind</SK>, { d: 0.6, until: "The ringing is the clarity" }],
        ["For me, clarity is the appearing itself", 960, 160, <Wd c={GOLD} s={50} serif>clarity is the appearing itself</Wd>, { pop: true }],
        ["The ringing is the clarity", 520, 560, <K c={GOLD} s={34}>the ringing</K>, { pop: true }],
        ["The red is the clarity", 960, 560, <K c={ROSE} s={34}>the red</K>, { pop: true }],
        ["The thought is the clarity", 1400, 560, <K c={VIOLET} s={34}>the thought</K>, { pop: true }],
        ["The thought is the clarity", 960, 690, <Wd c={CHALK} s={34} serif>each is the clarity</Wd>, { d: 1 }],
      ]} />
      <At x={960} y={480} o={ramp(t, c("like a rainbow, like a face in a mirror") - 0.4, 0.6) * (1 - ramp(t, c("Clarity is often explained as a capacity of awareness"), 0.5))}>
        <Rainbow p={ramp(t, c("like a rainbow, like a face in a mirror") - 0.4, 1.6)} />
      </At>
      <At x={960} y={420} o={ramp(t, c("a knower, or a light, has crept back in behind the appearing"), 0.6) * (1 - ramp(t, c("For me, clarity is the appearing itself") + 0.8, 0.6))}>
        <div style={{ position: "relative" }}><LampBehind p={1} /><Strike at={c("For me, clarity is the appearing itself")} /></div>
      </At>
    </AbsoluteFill>
  );
};

const GampopaScene: React.FC = () => {
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["the mind born together with things is the body of truth", 960, 140, <Wd c={CHALK} s={40} serif>Gampopa (Kagyu)</Wd>, { until: "His words are close to a phase of my own" }],
        ["the mind born together with things is the body of truth", 960, 300, <K c={GOLD} s={32}>co-emergent mind: the body of truth</K>, { d: 0.6, until: "His words are close to a phase of my own" }],
        ["are the light of that body", 960, 420, <K c={TEAL} s={32}>co-emergent appearances: its light</K>, { until: "His words are close to a phase of my own" }],
        ["They are recognised", 960, 560, <Wd c={CHALK} s={32}>thoughts are not thrown out: they are recognised</Wd>, { until: "His words are close to a phase of my own" }],
        ["His words are close to a phase of my own", 960, 150, <Wd c={GOLD} s={40} serif>“appearances are my own radiant clarity”</Wd>],
        ["Heard with an owner and a source", 560, 360, <Box c={DIM} w={560} title="with an owner and a source" sub="a phase to pass through" dashed />],
        ["Heard with no ground at all", 1360, 360, <Box c={GOLD} w={560} title="with no ground at all" sub="the Mahāmudrā view itself" />],
        ["is the reading with no ground", 960, 600, <Wd c={TEAL} s={36} serif>med par gsal snang: no ground</Wd>],
        ["The light is not the light of anything", 960, 720, <Wd c={CHALK} s={36} serif>the light is not the light of anything</Wd>],
      ]} />
    </AbsoluteFill>
  );
};

const NegationScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["Behind all of this sits a question from Buddhist logic", 960, 130, <Wd c={CHALK} s={40} serif>two kinds of “not”</Wd>],
        ["Some negations deny one thing and imply another", 960, 250, <K c={WARM} s={30}>affirming: denies one thing, implies another</K>, { until: "Emptiness is the second kind" }],
        ["you hear that he eats at night", 960, 640, <Wd c={WARM} s={28}>not by day … so, at night</Wd>, { until: "Emptiness is the second kind" }],
        ["Other negations simply deny, and imply nothing", 960, 740, <K c={TEAL} s={30}>non-affirming: simply denies, implies nothing</K>, { until: "Emptiness is the second kind" }],
        ["Emptiness is the second kind", 960, 250, <Wd c={TEAL} s={44} serif>emptiness: the second kind</Wd>, { pop: true }],
        ["It removes inherent existence and puts nothing in its place", 960, 360, <Wd c={CHALK} s={30}>removes inherent existence · puts nothing in its place</Wd>],
        ["Not a void", 520, 500, <SK c={DIM} strikeAt={c("Not a void") + 0.5}>a void</SK>, { pop: true }],
        ["Not a space", 960, 500, <SK c={DIM} strikeAt={c("Not a space") + 0.5}>a space</SK>, { pop: true }],
        ["Not a hidden ground waiting behind things", 1400, 500, <SK c={DIM} strikeAt={c("Not a hidden ground waiting behind things") + 1.2}>a hidden ground</SK>, { pop: true }],
        ["the mind quietly makes its absence into something", 960, 640, <Wd c={WARM} s={30}>the absence made into a background, a place</Wd>],
        ["But the absence is not a place, and not a thing", 960, 740, <Wd c={GOLD} s={36} serif>the absence is not a place, and not a thing</Wd>],
      ]} />
      <At x={960} y={450} o={ramp(t, c("If I say a man does not eat by day"), 0.6) * (1 - ramp(t, c("Other negations simply deny, and imply nothing"), 0.5))}>
        <DayNight p={1} night={ramp(t, c("you hear that he eats at night"), 0.8)} />
      </At>
    </AbsoluteFill>
  );
};

const DolpopaScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["One master read clarity very differently", 960, 120, <Wd c={CHALK} s={40} serif>Dolpopa (Jonang): emptiness of other</Wd>, { until: "Other schools answer that emptiness has no exceptions" }],
        ["ordinary things are empty of their own nature", 360, 300, <K c={DIM}>things: empty of themselves</K>, { until: "Other schools answer that emptiness has no exceptions" }],
        ["the luminous nature of mind is not empty of itself", 1560, 300, <K c={GOLD}>the luminous core: not empty of itself</K>, { until: "Other schools answer that emptiness has no exceptions" }],
        ["It is permanent, and full of the qualities of a buddha", 960, 760, <Wd c={GOLD} s={30}>permanent, full of a buddha’s qualities</Wd>, { until: "Other schools answer that emptiness has no exceptions" }],
        ["Other schools answer that emptiness has no exceptions", 960, 160, <Wd c={TEAL} s={40} serif>emptiness has no exceptions</Wd>, { until: "I do not read clarity" }],
        ["its plain capacity to be clear and to know", 960, 300, <Wd c={CHALK} s={28}>luminosity: the lack of a fixed nature, or plain clarity</Wd>, { until: "I do not read clarity" }],
        ["I do not read clarity", 960, 140, <Wd c={GOLD} s={42} serif>where I part</Wd>],
        ["Luminosity is never an ultimate that is empty of other things", 960, 280, <SK c={DIM} s={30} strikeAt={c("Luminosity is never an ultimate that is empty of other things") + 2}>an ultimate empty of others, not of itself</SK>],
        ["For me it does not stop anywhere", 960, 640, <Wd c={TEAL} s={34} serif>the “not” does not stop anywhere</Wd>],
        ["The clarity is as empty as what appears", 960, 750, <Wd c={GOLD} s={40} serif>the clarity is as empty as what appears</Wd>],
      ]} />
      <At x={960} y={490} o={ramp(t, c("the luminous nature of mind is not empty of itself") - 0.4, 0.6) * (1 - ramp(t, c("Other schools answer that emptiness has no exceptions"), 0.5))}>
        <Core p={1} t={t} strip={ramp(t, c("It is empty only of what is other to it"), 1.4)} />
      </At>
      <At x={960} y={470} o={ramp(t, c("Luminosity is never an ultimate that is empty of other things"), 0.6) * (1 - ramp(t, c("For me it does not stop anywhere"), 0.6))}>
        <div style={{ position: "relative" }}><Core p={0.7} t={t} strip={1} /><Strike at={c("would stop just short of it")} /></div>
      </At>
    </AbsoluteFill>
  );
};

const EndScene: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return (
    <AbsoluteFill>
      <Items items={[
        ["read side by side, the masters agree on more than they differ", 960, 120, <Wd c={CHALK} s={40} serif>they agree on more than they differ</Wd>, { until: "The bell rings, bright and exact" }],
        ["None of them says the world is nothing", 960, 200, <Wd c={TEAL} s={30}>none says the world is nothing</Wd>, { until: "The bell rings, bright and exact" }],
        ["They differ on three questions", 450, 320, <Wd c={GOLD} s={30} serif>the question</Wd>, { until: "The bell rings, bright and exact" }],
        ["My answers are short", 1300, 320, <Wd c={GOLD} s={30} serif>my answer</Wd>, { until: "The bell rings, bright and exact" }],
        ["They differ on three questions", 450, 430, <K c={WARM} s={28}>What does “not” deny?</K>, { d: 0.8, until: "The bell rings, bright and exact" }],
        ["They differ on three questions", 450, 540, <K c={TEAL} s={28}>What is the clarity?</K>, { d: 1.6, until: "The bell rings, bright and exact" }],
        ["And is the appearing kept", 450, 650, <K c={GOLD} s={28}>Is the appearing kept?</K>, { until: "The bell rings, bright and exact" }],
        ["My answers are short", 1300, 430, <Wd c={CHALK} s={26}>own-nature · nothing put in its place</Wd>, { d: 1.2, until: "The bell rings, bright and exact" }],
        ["The clarity is the appearing itself, and empty too", 1300, 540, <Wd c={CHALK} s={26}>the appearing itself · empty too</Wd>, { until: "The bell rings, bright and exact" }],
        ["And the appearing is kept, fully, as the thing as it works", 1300, 650, <Wd c={CHALK} s={26}>kept fully, as the thing as it works</Wd>, { until: "The bell rings, bright and exact" }],
        ["is my shortest way of saying all three at once", 960, 770, <Wd c={GOLD} s={34} serif>med par gsal snang: all three at once</Wd>, { until: "The bell rings, bright and exact" }],
        ["Look for a bell behind the ringing, and none is found", 960, 690, <SK c={DIM} s={30} strikeAt={c("Look for a bell behind the ringing, and none is found") + 2.2}>a bell behind the ringing</SK>],
      ]} />
      <At x={960} y={360} o={ramp(t, c("The bell rings, bright and exact"), 0.8)}><Bell p={1} t={t} ring={ramp(t, c("The bell rings, bright and exact"), 0.6)} /></At>
      <At x={960} y={790}><Reveal text="None is needed." at={c("None is needed")} size={56} color={GOLD} speed={0.05} /></At>
    </AbsoluteFill>
  );
};

export const Body: React.FC = () => {
  const c = useCue();
  const order: [string, keyof typeof M, React.ReactNode][] = [
    ["A bell rings", "night", <BellScene />],
    ["Start with the words", "indigo", <WordsScene />],
    ["The thought begins with pictures", "jade", <SimilesScene />],
    ["turned the pictures into argument", "deep", <NagarjunaScene />],
    ["Tibet then took up the question of the word", "gold", <TsongkhapaScene />],
    ["defined conventional truth as the appearances of nonexistent things", "ember", <SakyaScene />],
    ["wrote three books on finding rest", "jade", <LongchenpaScene />],
    ["gave this view its sharpest form", "indigo", <MiphamScene />],
    ["The second half of the phrase", "gold", <ClarityScene />],
    ["the mind born together with things is the body of truth", "deep", <GampopaScene />],
    ["Behind all of this sits a question from Buddhist logic", "night", <NegationScene />],
    ["One master read clarity very differently", "ember", <DolpopaScene />],
    ["read side by side, the masters agree on more than they differ", "night", <EndScene />],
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
