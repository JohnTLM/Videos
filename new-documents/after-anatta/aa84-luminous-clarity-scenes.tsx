// After Anatta video: Luminous Clarity: What MMK Lacks (AA84).
// (Script: new-documents/after-anatta/aa84-luminous-clarity-script.md; owner, 21 Dec 2026: "yes go ahead".)
// Stance: luminosity is never drawn as a light behind things. The lamp is drawn only to be found not apart from what
// it lights; the "source" behind experience is drawn dashed and struck. The glass is drawn only to break. The taste is
// drawn as the things themselves (sun, sand, bird, cup). Cue phrases avoid respelled names.
import React from "react";
import { AbsoluteFill } from "remotion";
import { At, Background, Bokeh, CHALK, DIM, GOLD, GREEN, ICE, Mood, ROSE, Scene, TEAL, VIOLET, WARM, ramp, useCue, useT } from "../lib";
import { K, SK, Wd } from "./aa72/common";

// ---------------------------------------------------------------- drawings
/** Sun, a bird and a strip of sand: the taste drawn as the things themselves. */
const World: React.FC<{ sun: number; bird: number; sand: number }> = ({ sun, bird, sand }) => {
  const { t } = useT();
  return (
    <svg width={560} height={460} viewBox="0 0 560 460" style={{ overflow: "visible" }}>
      <g opacity={sun}>
        <circle cx={400} cy={110} r={56 + 3 * Math.sin(t * 2)} fill="rgba(228,194,122,0.35)" stroke={GOLD} strokeWidth={4} />
        {[...Array(10)].map((_, i) => {
          const a = (i / 10) * Math.PI * 2 + t * 0.2;
          return <line key={i} x1={400 + 70 * Math.cos(a)} y1={110 + 70 * Math.sin(a)} x2={400 + 96 * Math.cos(a)} y2={110 + 96 * Math.sin(a)} stroke={GOLD} strokeWidth={4} strokeLinecap="round" />;
        })}
      </g>
      <g opacity={bird} transform={`translate(${150 + 10 * Math.sin(t)}, ${150 + 6 * Math.sin(t * 1.7)})`}>
        <path d="M -40 0 Q -20 -24 0 0 Q 20 -24 40 0" fill="none" stroke={CHALK} strokeWidth={5} strokeLinecap="round" />
        {[1, 2, 3].map((k) => (
          <path key={k} d={`M ${50 + k * 16} -10 q 8 10 0 20`} fill="none" stroke={TEAL} strokeWidth={3} opacity={0.5 + 0.5 * Math.sin(t * 4 - k)} />
        ))}
      </g>
      <g opacity={sand}>
        <path d="M 0 360 Q 140 330 280 350 T 560 340 L 560 440 L 0 440 Z" fill="rgba(201,179,126,0.30)" stroke={WARM} strokeWidth={3} />
        {[...Array(40)].map((_, i) => (
          <circle key={i} cx={(i * 137) % 540 + 10} cy={370 + ((i * 53) % 60)} r={2.5} fill={WARM} opacity={0.7} />
        ))}
      </g>
    </svg>
  );
};

/** A pane of glass between a small "me" and the world; it cracks and falls away. */
const Glass: React.FC<{ on: number; crack: number }> = ({ on, crack }) => {
  const drop = crack > 0.6 ? (crack - 0.6) / 0.4 : 0;
  return (
    <svg width={560} height={460} viewBox="0 0 560 460" style={{ overflow: "visible" }} opacity={on}>
      <circle cx={90} cy={200} r={30} fill="none" stroke={CHALK} strokeWidth={4} />
      <path d="M 90 230 L 90 320 M 60 260 L 120 260 M 90 320 L 65 380 M 90 320 L 115 380" stroke={CHALK} strokeWidth={4} strokeLinecap="round" />
      <text x={90} y={150} fill={DIM} fontSize={26} fontFamily="SourceSans" textAnchor="middle">“me”</text>
      <g opacity={1 - drop} transform={`translate(0, ${drop * 120})`}>
        <rect x={210} y={60} width={26} height={340} fill="rgba(169,221,242,0.16)" stroke={ICE} strokeWidth={3} />
        {crack > 0 ? (
          <path d={`M 223 120 L 212 170 L 232 210 L 214 260 L 230 310`} fill="none" stroke={CHALK} strokeWidth={3} strokeDasharray={300} strokeDashoffset={300 * (1 - Math.min(1, crack / 0.6))} />
        ) : null}
      </g>
      {[[360, 130], [440, 220], [380, 300], [480, 120]].map(([x, y], i) => (
        <rect key={i} x={x - 22} y={y - 22} width={44} height={44} rx={6} fill="none" stroke={TEAL} strokeWidth={3} opacity={0.5 + 0.5 * drop} />
      ))}
      <text x={420} y={400} fill={DIM} fontSize={26} fontFamily="SourceSans" textAnchor="middle">“out there”</text>
    </svg>
  );
};

/** Things appearing, and a dashed "source" behind them that is searched for and struck. */
const Source: React.FC<{ on: number; cut: number }> = ({ on, cut }) => {
  const { t } = useT();
  return (
    <svg width={560} height={460} viewBox="0 0 560 460" style={{ overflow: "visible" }}>
      <g opacity={on}>
        <circle cx={280} cy={230} r={150 + 6 * Math.sin(t * 2)} fill="none" stroke={VIOLET} strokeWidth={4} strokeDasharray="12 12" opacity={1 - 0.6 * cut} />
        <text x={280} y={60} fill={DIM} fontSize={28} fontFamily="SourceSans" textAnchor="middle" opacity={1 - 0.5 * cut}>a source behind?</text>
      </g>
      {cut > 0 ? <line x1={110} y1={70} x2={110 + 340 * cut} y2={70 + 330 * cut} stroke={WARM} strokeWidth={8} strokeLinecap="round" /> : null}
      {[["sunlight", 180, 170, GOLD], ["colour", 380, 190, TEAL], ["birdsong", 240, 300, CHALK], ["fragrance", 360, 310, GREEN]].map(([w, x, y, col], i) => (
        <text key={i} x={x as number} y={y as number} fill={col as string} fontSize={32} fontFamily="SourceSans" textAnchor="middle">{w as string}</text>
      ))}
    </svg>
  );
};

/** Nāgārjuna's lamp: no darkness in it, none where it stands. */
const Lamp: React.FC<{ on: number; q: number }> = ({ on, q }) => {
  const { t } = useT();
  return (
    <svg width={460} height={460} viewBox="-230 -230 460 460" style={{ overflow: "visible" }} opacity={on}>
      <circle cx={0} cy={-40} r={110 + 5 * Math.sin(t * 3)} fill="rgba(228,194,122,0.10)" />
      <path d="M -14 -40 C -14 -80 0 -110 0 -110 C 0 -110 14 -80 14 -40 C 14 -24 -14 -24 -14 -40 Z" fill={GOLD} />
      <path d="M -90 10 C -60 60 60 60 90 10 Z" fill="rgba(241,236,224,0.08)" stroke={CHALK} strokeWidth={5} strokeLinejoin="round" />
      <line x1={0} y1={-24} x2={0} y2={10} stroke={CHALK} strokeWidth={4} />
      <text x={0} y={130} fill={GOLD} fontSize={64} fontFamily="SourceSans" textAnchor="middle" opacity={q}>?</text>
    </svg>
  );
};

/** A fence of logic around an empty space; then the taste fills the far side. */
const Fence: React.FC<{ on: number; taste: number }> = ({ on, taste }) => (
  <svg width={560} height={420} viewBox="0 0 560 420" style={{ overflow: "visible" }} opacity={on}>
    {[...Array(9)].map((_, i) => (
      <line key={i} x1={60 + i * 55} y1={120} x2={60 + i * 55} y2={340} stroke={CHALK} strokeWidth={5} />
    ))}
    <line x1={40} y1={170} x2={520} y2={170} stroke={CHALK} strokeWidth={5} />
    <line x1={40} y1={290} x2={520} y2={290} stroke={CHALK} strokeWidth={5} />
    <text x={280} y={90} fill={DIM} fontSize={28} fontFamily="SourceSans" textAnchor="middle">not found · not arisen · not from its own side</text>
    <g opacity={taste}>
      <circle cx={280} cy={230} r={44} fill="rgba(228,194,122,0.3)" stroke={GOLD} strokeWidth={4} />
      <text x={280} y={392} fill={GOLD} fontSize={30} fontFamily="SourceSans" textAnchor="middle">the taste the fence protects</text>
    </g>
  </svg>
);

// ---------------------------------------------------------------- arts with timing
const WorldArt: React.FC<{ sun: string; bird: string; sand: string }> = ({ sun, bird, sand }) => {
  const { t } = useT();
  const c = useCue();
  return <World sun={ramp(t, c(sun), 1)} bird={ramp(t, c(bird), 1)} sand={ramp(t, c(sand), 1)} />;
};
const GlassArt: React.FC<{ on: string; crack: string }> = ({ on, crack }) => {
  const { t } = useT();
  const c = useCue();
  return <Glass on={ramp(t, c(on), 0.6)} crack={ramp(t, c(crack), 2.4)} />;
};
const SourceArt: React.FC<{ on: string; cut: string }> = ({ on, cut }) => {
  const { t } = useT();
  const c = useCue();
  return <Source on={ramp(t, c(on), 0.8)} cut={ramp(t, c(cut), 0.7)} />;
};
const LampArt: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return <Lamp on={ramp(t, c("There is no darkness in the lamp"), 0.8)} q={ramp(t, c("Then what does the lamp light up"), 0.6)} />;
};
const FenceArt: React.FC = () => {
  const { t } = useT();
  const c = useCue();
  return <Fence on={ramp(t, c("you get a spotless logical fence"), 0.8)} taste={ramp(t, c("never having tasted what the fence protects"), 1)} />;
};

// ---------------------------------------------------------------- scenes as data
// An item: [cue, kind, text]. kinds: t title (serif), w chalk, d dim, k gold chip, c teal chip, v violet chip,
// r rose, g green, x struck (dim chip struck 1.4 s after its cue), h hidden (a cue for the art only).
type Kind = "t" | "w" | "d" | "k" | "c" | "v" | "r" | "g" | "x" | "h";
type Item = [string, Kind, string];
type Art = { at?: string; node: React.ReactNode; x?: number; y?: number };
type Sc = { mood: keyof typeof M; items: Item[]; art?: Art };
const M = {
  open: { a: "rgba(60,110,80,0.46)", b: "rgba(150,120,60,0.34)", c: "rgba(40,80,100,0.32)" },
  title: { a: "rgba(40,60,120,0.5)", b: "rgba(90,60,140,0.42)", c: "rgba(40,90,110,0.32)" },
  edge: { a: "rgba(110,60,140,0.44)", b: "rgba(50,70,120,0.44)", c: "rgba(140,90,110,0.3)" },
  cut: { a: "rgba(160,110,50,0.44)", b: "rgba(110,50,90,0.40)", c: "rgba(60,90,130,0.32)" },
  path: { a: "rgba(60,110,120,0.46)", b: "rgba(70,60,130,0.42)", c: "rgba(40,90,110,0.32)" },
  mmk: { a: "rgba(50,70,130,0.48)", b: "rgba(90,70,60,0.36)", c: "rgba(40,90,110,0.32)" },
  slide: { a: "rgba(150,70,70,0.40)", b: "rgba(60,50,110,0.44)", c: "rgba(120,90,50,0.3)" },
  trad: { a: "rgba(160,110,50,0.40)", b: "rgba(60,90,130,0.40)", c: "rgba(110,50,90,0.30)" },
  close: { a: "rgba(30,50,90,0.55)", b: "rgba(80,60,130,0.42)", c: "rgba(40,100,110,0.32)" },
};
const SCENES: Sc[] = [
  { mood: "open", art: { node: <WorldArt sun="Feel the sunlight on your skin" bird="Listen to a bird outside the window" sand="Touch the sand on the beach" />, x: 520, y: 440 }, items: [
    ["Listen to a bird outside the window", "t", "listen to a bird"],
    ["Touch the sand on the beach", "w", "the sand · the sunlight · the breath"],
    ["Feel the sunlight on your skin", "h", ""],
    ["Smell a fragrance", "d", "fragrance · sweetness · hardness · coldness"],
    ["Nothing had to switch on first", "x", "something switched on first"],
    ["Blazingly, unmistakably clear, as it appeared", "k", "clear, as it appeared"],
  ] },
  { mood: "title", items: [
    ["This is After Anatta", "t", "After Anatta"],
    ["notes by John Tan, known as Thusness", "k", "notes by John Tan (Thusness)"],
  ] },
  { mood: "title", items: [
    ["Every great tradition of practice has a word for this", "t", "a word for this"],
    ["the mind is radiant", "c", "Pāli: the mind is radiant"],
    ["speak of clarity, and of the clear light", "c", "Dzogchen, Mahāmudrā: clarity, clear light"],
    ["the bright, original mind", "c", "Zen: the bright, original mind"],
    ["luminous clarity", "k", "luminous clarity"],
  ] },
  { mood: "title", items: [
    ["Readers ask me what exactly it is", "t", "three questions"],
    ["Is it the same as mind, or as consciousness", "w", "the same as mind, or consciousness?"],
    ["do the traditions mean the same thing by it", "d", "do the traditions mean the same?"],
  ] },
  { mood: "edge", items: [
    ["Here is the razor's edge", "t", "the razor's edge"],
    ["cannot be brought out as a substance", "x", "a substance"],
    ["It can only be described as a taste", "k", "a taste"],
    ["It is ordinary, yet not ordinary", "c", "ordinary, yet not ordinary"],
    ["the light that lights the universe, or the light as the universe", "g", "the light as the universe"],
  ] },
  { mood: "edge", items: [
    ["a danger follows right behind it", "t", "two errors"],
    ["the radiance ends up read as a substance", "r", "1 · read as a substance"],
    ["a deeper awareness beneath consciousness", "x", "a light behind · a ground beneath"],
    ["The opposite error is just as costly", "r", "2 · a dry logical point"],
    ["All negation, no taste", "x", "all negation, no taste"],
    ["The radiance is left offstage", "d", "the radiance left offstage"],
  ] },
  { mood: "cut", items: [
    ["So the pivot of this video is three words", "t", "the pivot"],
    ["Cut the source", "k", "cut the source"],
    ["are not rivals to be traded off", "c", "emptiness and the taste: not rivals"],
    ["It is from emptiness itself that the taste is brought to the front stage", "g", "from emptiness itself, to the front stage"],
  ] },
  { mood: "cut", art: { at: "Think about what it means to see without self-knowingness", node: <SourceArt on="Think about what it means to see without self-knowingness" cut="Cut the source, and simply smell the fragrance" />, x: 520, y: 440 }, items: [
    ["Think about what it means to see without self-knowingness", "t", "without self-knowingness"],
    ["There is no light apart from the sunlight, the colour, the chirping bird", "w", "no light apart from sunlight, colour, birdsong"],
    ["Do not search for anything behind", "d", "do not search behind"],
    ["Cut the source, and simply smell the fragrance", "k", "cut the source: smell, taste, feel"],
  ] },
  { mood: "path", items: [
    ["First, what the word means", "t", "what the word means"],
    ["the mind is defined as clear and knowing", "c", "clear and knowing"],
    ["A dull ache is clear as dull", "d", "a dull ache: clear as dull"],
    ["Luminosity is not a high level of brightness", "x", "a high level of brightness"],
    ["whatever appears is known as it appears", "k", "whatever appears, known as it appears"],
  ] },
  { mood: "path", art: { at: "When the glass of seer and seen breaks", node: <GlassArt on="When the glass of seer and seen breaks" crack="When the glass of seer and seen breaks" />, x: 480, y: 440 }, items: [
    ["That guards the definition", "t", "the definition, and the taste"],
    ["But it does not yet give the taste", "d", "it does not yet give the taste"],
    ["When the glass of seer and seen breaks", "w", "the glass of seer and seen breaks"],
    ["It hits with full voltage", "k", "full voltage"],
  ] },
  { mood: "path", items: [
    ["The taste was there from the start of my own path", "t", "from the start"],
    ["before birth, who am I", "d", "“Before birth, who am I?”"],
    ["I AM", "k", "I AM"],
    ["the I AMness is pristine awareness", "c", "“pristine awareness”"],
    ["Just that there is no insight into its emptiness nature", "r", "no insight into its emptiness"],
  ] },
  { mood: "path", items: [
    ["The taste was never the mistake", "t", "never the mistake"],
    ["Turning it into an inherent ground, a Self, was", "x", "an inherent ground, a Self"],
  ] },
  { mood: "path", items: [
    ["Then the intensity became universal", "t", "universal"],
    ["I am the rain", "w", "I am the rain"],
    ["I am the sky", "w", "I am the sky"],
    ["I am the blueness", "c", "I am the ‘blueness’"],
    ["Nothing is more real than the I", "k", "nothing is more real than the I"],
    ["so vivid that the only word big enough for it felt like", "d", "so vivid, only “I” was big enough"],
  ] },
  { mood: "path", items: [
    ["Then came the breakthrough", "t", "no-self"],
    ["Suddenly I heard a sound", "w", "‘tongss…’ so clear"],
    ["Then came taste, just the taste", "c", "just the taste"],
    ["The heartbeat. The scenery", "d", "the heartbeat · the scenery"],
    ["There was no gap in between", "k", "no gap in between"],
  ] },
  { mood: "path", items: [
    ["Look at what happened when the", "t", "when the “I” dropped"],
    ["The light did not dim", "k", "the light did not dim"],
    ["It did not shrink into a clinical neutrality", "x", "a clinical neutrality"],
    ["poured straight into the sound, into the taste, into the heartbeat", "g", "into the sound, the taste, the heartbeat"],
    ["No one in here peering at a world out there", "x", "someone in here, peering out"],
  ] },
  { mood: "path", items: [
    ["And when even the subtle image of a mirror", "t", "no mirror"],
    ["There is no mirror reflecting", "w", "there is no mirror reflecting"],
    ["All along, manifestation alone is", "k", "all along, manifestation alone is"],
    ["with an added sense of freedom", "g", "vividness remains, with freedom"],
    ["Sound hears. Scenery sees. The dust is the mirror", "c", "sound hears · scenery sees · the dust is the mirror"],
  ] },
  { mood: "edge", items: [
    ["Why does this taste feel both ordinary and extraordinary", "t", "ordinary and extraordinary"],
    ["because nothing extra is brought in", "c", "ordinary: nothing extra brought in"],
    ["There is no second realm to enter", "x", "a second realm · a trance"],
  ] },
  { mood: "edge", art: { at: "We live behind a pane of glass", node: <GlassArt on="We live behind a pane of glass" crack="When emptiness shatters that glass" />, x: 480, y: 440 }, items: [
    ["Yet it is not ordinary", "t", "not ordinary"],
    ["We live behind a pane of glass", "d", "behind a pane of glass"],
    ["When emptiness shatters that glass", "k", "emptiness shatters the glass"],
    ["Chewing is the universe chewing", "g", "chewing is the universe chewing"],
  ] },
  { mood: "open", art: { node: <WorldArt sun="I want to touch the sand on the beach" bird="Feel the texture, the fabric" sand="I want to touch the sand on the beach" />, x: 520, y: 440 }, items: [
    ["I want to touch the sand on the beach", "t", "feel everything"],
    ["Feel the texture, the fabric", "w", "the texture · the fabric"],
    ["Feeling everything is feeling the convention", "k", "feeling everything is feeling the convention “me”"],
  ] },
  { mood: "open", items: [
    ["When people hear that", "t", "“me”: a mistake to erase?"],
    ["they often treat it as a mistake to erase", "x", "a mistake to erase"],
    ["The walls around", "k", "the walls fall down"],
    ["The convention we call", "w", "“me”: sand, sun, breath, sky"],
    ["Naming and functioning, arising together, unobstructed", "g", "naming and functioning, together"],
  ] },
  { mood: "cut", items: [
    ["So let it be said plainly", "t", "said plainly"],
    ["This taste is the radiance", "k", "this taste is the radiance"],
    ["the gnosis that is not of concepts", "g", "Rigpa: the gnosis not of concepts"],
    ["Not a refined idea about emptiness", "x", "an idea about emptiness"],
    ["Not a hidden second mind behind the first", "x", "a hidden second mind"],
  ] },
  { mood: "cut", items: [
    ["And here is the guard that keeps it free", "t", "the guard"],
    ["everything is made of", "x", "everything made of “me”"],
    ["a cosmic stuff the beach is built from", "x", "a cosmic stuff"],
    ["Look for a light behind the sunlight, and it is not found", "w", "a light behind the sunlight: not found"],
    ["empty of essence from top to bottom", "g", "it works, it blazes, empty throughout"],
  ] },
  { mood: "mmk", items: [
    ["Now to the Middle Way", "t", "what the MMK lacks"],
    ["are unmatched", "c", "Nāgārjuna, Candrakīrti: unmatched guards"],
    ["A sword does not cut itself", "d", "a sword does not cut itself"],
    ["A fingertip does not touch itself", "d", "a fingertip does not touch itself"],
  ] },
  { mood: "mmk", art: { at: "There is no darkness in the lamp", node: <LampArt />, x: 500, y: 440 }, items: [
    ["goes further with his lamp", "t", "the lamp"],
    ["There is no darkness in the lamp", "w", "no darkness in the lamp"],
    ["nor where the lamp stands", "w", "nor where it stands"],
    ["Then what does the lamp light up", "k", "then what does it light up?"],
  ] },
  { mood: "mmk", items: [
    ["I follow them on every point of this guard", "t", "the guard, kept"],
    ["Consciousness is empty of its own nature", "c", "consciousness: empty of own nature"],
    ["is not posited, not even as a convention", "x", "self-knowing awareness"],
  ] },
  { mood: "mmk", art: { at: "Now look at what the lamp is telling us in experience", node: <SourceArt on="Now look at what the lamp is telling us in experience" cut="Stop searching for a source behind experience" />, x: 520, y: 440 }, items: [
    ["Now look at what the lamp is telling us in experience", "t", "what the lamp tells us"],
    ["It is not merely winning a debate", "x", "winning a debate"],
    ["It is saying there is no light apart from", "w", "no light apart from what is lit"],
    ["Stop searching for a source behind experience", "k", "cut the source"],
  ] },
  { mood: "mmk", items: [
    ["Yet here is precisely what the root text lacks", "t", "what it lacks"],
    ["It delivers the surgical cut", "c", "the surgical cut"],
    ["but it never brings the taste on the other side of that cut", "r", "the taste on the other side: offstage"],
    ["But its method is negation", "d", "its method: negation"],
    ["never pointed out clearly as the radiance that shines from emptiness itself", "k", "never pointed out, clearly"],
  ] },
  { mood: "mmk", art: { at: "you get a spotless logical fence", node: <FenceArt />, x: 500, y: 440 }, items: [
    ["Read only that", "t", "read only that"],
    ["you get a spotless logical fence", "w", "a spotless logical fence"],
    ["a dry, conceptual emptiness", "x", "a dry, conceptual emptiness"],
    ["never having tasted what the fence protects", "h", ""],
  ] },
  { mood: "trad", items: [
    ["heirs felt this closely", "t", "Tsongkhapa and the Gelug"],
    ["They keep the guard intact", "c", "the guard intact"],
    ["The mind is defined as mere clarity and awareness", "d", "mind: mere clarity and awareness"],
    ["appearances dispel the extreme of existence", "w", "appearances dispel existence"],
    ["and emptiness the extreme of nothingness", "w", "emptiness dispels nothingness"],
  ] },
  { mood: "trad", items: [
    ["wrote a song about recognising the mother", "t", "Changkya: recognising the mother"],
    ["are the mere vicissitudes of mother's smiling face", "k", "mother's smiling face"],
    ["yet leave vibrant appearance right where it is", "r", "vibrant appearance, unsung"],
    ["old mother is likely to make her escape", "d", "“old mother… likely to make her escape”"],
    ["come to the sand and the sunlight", "g", "nearest to the sand and the sunlight"],
  ] },
  { mood: "trad", items: [
    ["Yet where do they finally place the full luminous taste", "t", "where is the full taste?"],
    ["They leave it to tantra", "k", "left to tantra"],
    ["the clear light is the subtlest mind", "c", "clear light: the subtlest mind"],
    ["the coarse mind shows things as inherently existent", "d", "coarse mind: things as inherent"],
    ["The taste without the knot is kept for deep meditation", "r", "the taste kept for deep meditation"],
  ] },
  { mood: "cut", items: [
    ["Here I part from both", "t", "where I part"],
    ["guard completely", "c", "the guard: kept completely"],
    ["I do not leave the taste offstage", "x", "the taste left offstage"],
    ["and I do not lock it away inside subtle absorption", "x", "the taste locked in absorption"],
    ["The coarse minds were never darkness", "k", "the coarse minds were never darkness"],
    ["is already the luminous taste, empty, unblocked, blazing right here", "g", "ordinary moments: already the taste"],
  ] },
  { mood: "slide", items: [
    ["There is a reason", "t", "why it slides"],
    ["the pull towards substance is strong", "r", "the pull towards substance"],
    ["so unbroken across sights, sounds and thoughts", "d", "so vivid · so unbroken"],
    ["gives it a capital letter", "x", "Awareness · the Ground"],
    ["It begins with a genuine taste and ends with a substance", "k", "a genuine taste → a substance"],
  ] },
  { mood: "slide", items: [
    ["It takes a few recurring shapes", "t", "five shapes"],
    ["The lamp always on", "x", "1 · the lamp always on"],
    ["The lamp behind glass", "x", "2 · the lamp behind glass"],
    ["The radiant point", "x", "3 · the radiant point"],
    ["The lamp that lights itself", "x", "4 · the lamp that lights itself"],
    ["the lamp under the basket", "x", "5 · the lamp under the basket"],
    ["Look for the light apart from what is lit, and it is not found", "k", "each cut the same way: not found"],
  ] },
  { mood: "path", items: [
    ["So is luminous clarity the same as mind, or consciousness", "t", "mind · consciousness · clarity"],
    ["All three are phenomena", "k", "all three are phenomena"],
    ["Consciousness is always of something, through something", "c", "consciousness: of something, through something"],
    ["Clarity is the vividness of that appearing", "c", "clarity: the vividness of appearing"],
    ["None of them exists by itself", "x", "existing by itself"],
    ["Clarity is never missing", "g", "never missing"],
    ["And it is never the floor", "k", "never the floor"],
  ] },
  { mood: "trad", items: [
    ["Every tradition affirms the radiance", "t", "four traditions"],
    ["this mind is radiant, but stained by visiting corruptions", "c", "Pāli: radiant, with visiting corruptions"],
    ["an essence that is empty and a nature that is clear, never two", "c", "Dzogchen: empty essence, clear nature"],
    ["points to ordinary mind, this very mind, unaltered", "c", "Mahāmudrā: ordinary mind, unaltered"],
    ["is simply sun, moon and stars", "k", "Dōgen: simply sun, moon and stars"],
  ] },
  { mood: "trad", items: [
    ["Science can study states of pure awareness", "t", "the science"],
    ["what is found is a state, described and measured", "c", "a state, described and measured"],
    ["No brain scan can tell", "x", "a scan that reads wisdom"],
  ] },
  { mood: "close", items: [
    ["A caution from experience", "t", "a caution"],
    ["Radiance is easy to love, so test it", "r", "radiance is easy to love: test it"],
    ["Brightness is not wisdom", "x", "brightness = wisdom"],
    ["But do not dim the radiance in the name of emptiness either", "k", "do not dim it either"],
    ["Is it found by itself", "g", "is it found by itself?"],
  ] },
  { mood: "open", art: { node: <WorldArt sun="Then cut the source, and meet what is right here" bird="Try it now" sand="Then cut the source, and meet what is right here" />, x: 520, y: 440 }, items: [
    ["Try it now", "t", "try it"],
    ["Was there a moment when the sound was there in the dark", "d", "a sound in the dark, before knowing?"],
    ["Then cut the source, and meet what is right here", "k", "cut the source: meet what is here"],
    ["The coldness of water", "w", "fragrance · sweetness · hardness · coldness"],
  ] },
  { mood: "close", items: [
    ["So what is luminous clarity", "t", "what is luminous clarity?"],
    ["Not a substance, and not a light behind experience", "x", "a substance · a light behind"],
    ["the vivid, knowing clarity of appearing itself", "k", "the vivid, knowing clarity of appearing"],
    ["A taste, ordinary yet not ordinary", "c", "a taste, ordinary yet not ordinary"],
  ] },
  { mood: "close", items: [
    ["How does emptiness bring it to the front stage", "t", "how?"],
    ["By cutting the source", "k", "by cutting the source"],
    ["Emptiness does not cancel the taste", "x", "emptiness cancels the taste"],
    ["It removes the viewer, the mirror and the hidden source that dimmed it", "g", "it removes the viewer, the mirror, the hidden source"],
  ] },
  { mood: "open", art: { node: <WorldArt sun="What remains is the bird's call" bird="What remains is the bird's call" sand="the sand under your fingers" />, x: 520, y: 440 }, items: [
    ["What remains is the bird's call", "t", "what remains"],
    ["the sand under your fingers", "h", ""],
    ["Empty of essence. Source cut. Blazingly clear", "k", "empty · source cut · blazingly clear"],
    ["No lamp, no darkness, and nothing held back", "g", "no lamp, no darkness, nothing held back"],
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
