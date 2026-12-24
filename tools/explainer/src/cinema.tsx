// Cinematic documentary & editorial logic diagram components (Remotion, 24 fps).
// Shared dark-gallery film world: obsidian ink, warm parchment, antique gold, celadon, terracotta.
// Uses a tiled 256x256 PNG film grain overlay (public/grain.png) instead of per-frame SVG turbulence
// so 1080p renders stay fast on both desktop and cloud machines.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Cue, SANS, SERIF, clamp, ramp as baseRamp, rand, useT } from "./lib";

// ---------------------------------------------------------------- cinema palette
export const OBS_BG = "#07080B";
export const MATTE_BG = "#050608";
export const PARCHMENT = "#EFE9DC";
export const STONE = "#9E9787";
export const ANTIQUE_GOLD = "#C9A96E";
export const GOLD_BRIGHT = "#EAD8B1";
export const CELADON = "#8FAFB8";
export const TERRA = "#C46A52";

export const CINEMA_TOP_BAR = 86;
export const CINEMA_BOTTOM_BAR = 114;

const easeInOut = Easing.inOut(Easing.sin);
const smooth = (t: number, a: number, b: number, fin = 0.7, fout = 0.7) =>
  Math.min(baseRamp(t, a, fin), 1 - baseRamp(t, b, fout));

// ---------------------------------------------------------------- film texture & backdrops
/** Fast 35mm film grain via pre-rendered seamless 256x256 tile shifted deterministically per frame. */
export const FilmGrain: React.FC<{ opacity?: number }> = ({ opacity = 0.055 }) => {
  const f = useCurrentFrame();
  const ox = Math.floor(rand(f * 3 + 1) * 256);
  const oy = Math.floor(rand(f * 3 + 2) * 256);
  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        opacity,
        mixBlendMode: "overlay",
        backgroundImage: `url(${staticFile("grain.png")})`,
        backgroundRepeat: "repeat",
        backgroundPosition: `${ox}px ${oy}px`,
      }}
    />
  );
};

/** Restrained obsidian dark-gallery backdrop for editorial logic diagrams (zero neon). */
export const CinemaBackdrop: React.FC<{ warm?: number }> = ({ warm = 0 }) => {
  const { t } = useT();
  const dx = Math.sin(t * 0.25) * 4;
  const dy = Math.cos(t * 0.19) * 3;
  return (
    <AbsoluteFill
      style={{
        background: `
          radial-gradient(56% 52% at ${50 + dx}% ${46 + dy}%, rgba(${Math.round(40 + warm * 60)}, ${Math.round(48 + warm * 35)}, ${Math.round(58 - warm * 10)}, 0.30), transparent 72%),
          radial-gradient(48% 50% at ${28 - dx}% ${55 - dy}%, rgba(143, 175, 184, 0.10), transparent 70%),
          radial-gradient(46% 48% at ${74 + dx}% ${44 + dy}%, rgba(201, 169, 110, ${0.10 + warm * 0.08}), transparent 70%),
          linear-gradient(170deg, #0B0D13 0%, ${OBS_BG} 100%)
        `,
      }}
    />
  );
};

/** Subtle out-of-focus foreground dust motes with gentle parallax drift. */
export const DustMotes: React.FC<{ n?: number; opacity?: number }> = ({ n = 16, opacity = 0.85 }) => {
  const { t } = useT();
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity }}>
      {Array.from({ length: n }).map((_, i) => {
        const size = 4 + rand(i + 10) * 14;
        const speedY = 6 + rand(i + 20) * 14;
        const speedX = (rand(i + 30) - 0.5) * 12;
        const x = ((rand(i + 1) * 1960 + t * speedX + Math.sin(t * 0.4 + i) * 18) % 1960) - 20;
        const y = 980 - ((rand(i + 2) * 900 + t * speedY) % 920);
        const a = (0.04 + rand(i + 4) * 0.10) * (0.65 + 0.35 * Math.sin(t * 0.8 + i * 2));
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: size,
              height: size,
              borderRadius: "50%",
              background: i % 3 === 0 ? GOLD_BRIGHT : PARCHMENT,
              opacity: a,
              filter: `blur(${size > 10 ? 4 : 1.5}px)`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- plates & scene transitions
/** Full-bleed chiaroscuro image plate (in public/) with smooth subpixel Ken Burns motion. */
export const CinemaPlate: React.FC<{
  src: string;
  from: number;
  to: number;
  fin?: number;
  fout?: number;
  s0?: number;
  s1?: number;
  x0?: number;
  x1?: number;
  y0?: number;
  y1?: number;
  scrim?: string;
}> = ({
  src, from, to, fin = 0.95, fout = 0.95,
  s0 = 1.01, s1 = 1.08, x0 = -8, x1 = 12, y0 = 0, y1 = 0,
  scrim = "linear-gradient(115deg, rgba(5,6,9,0.72) 0%, rgba(5,6,9,0.22) 48%, rgba(5,6,9,0.08) 100%)",
}) => {
  const { t } = useT();
  if (t < from - 0.1 || t > to + fout + 0.1) return null;
  const op = Math.min(baseRamp(t, from, fin), 1 - baseRamp(t, to, fout));
  const prog = interpolate(t, [from, to + fout], [0, 1], { ...clamp, easing: easeInOut });
  const sc = s0 + (s1 - s0) * prog;
  const tx = x0 + (x1 - x0) * prog;
  const ty = y0 + (y1 - y0) * prog;
  return (
    <AbsoluteFill style={{ opacity: op, overflow: "hidden" }}>
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `translate(${tx}px, ${ty}px) scale(${sc})`,
          filter: "contrast(1.03)",
        }}
      />
      {scrim && <AbsoluteFill style={{ background: scrim }} />}
    </AbsoluteFill>
  );
};

/** Cinema scene wrapper with slow camera drift and selectable transition (dissolve, rack, or dip-to-black). */
export const CinemaScene: React.FC<{
  from: number;
  to: number;
  fade?: number;
  zoom?: number;
  transition?: "dissolve" | "rack" | "dip";
  children: React.ReactNode;
}> = ({ from, to, fade = 0.75, zoom = 0.032, transition = "dissolve", children }) => {
  const { t } = useT();
  if (t < from - 0.05 || t > to + fade + 0.05) return null;
  const o = smooth(t, from, to, fade, fade);
  const prog = interpolate(t, [from, to + fade], [0, 1], { ...clamp, easing: easeInOut });
  const sc = 1 + zoom * prog;
  const blur = transition === "rack" && o < 0.995 ? `blur(${(1 - o) * 8}px)` : undefined;
  return (
    <AbsoluteFill style={{ opacity: o, transform: `scale(${sc})`, filter: blur }}>
      {children}
      {transition === "dip" && o < 0.995 && (
        <AbsoluteFill style={{ background: MATTE_BG, opacity: 1 - o, pointerEvents: "none" }} />
      )}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- typography & framing
/** Gentle blur-to-sharp Cormorant Garamond editorial reveal (no neon text-shadow). */
export const EditorialReveal: React.FC<{
  text: string;
  at: number;
  size: number;
  color?: string;
  italic?: boolean;
  speed?: number;
  letterSpacing?: string;
  weight?: number;
  wrap?: boolean;
}> = ({
  text, at, size, color = PARCHMENT, italic = false, speed = 0.03,
  letterSpacing = "0.02em", weight = 500, wrap = false,
}) => {
  const { t } = useT();
  const renderChar = (ch: string, i: number) => {
    const p = baseRamp(t, at + i * speed, 0.55);
    return (
      <span
        key={i}
        style={{
          display: "inline-block",
          opacity: p,
          filter: p < 0.99 ? `blur(${(1 - p) * 7}px)` : undefined,
          transform: `translateY(${(1 - p) * 10}px)`,
        }}
      >
        {ch === " " ? "\u00A0" : ch}
      </span>
    );
  };
  const baseStyle: React.CSSProperties = {
    fontFamily: SERIF,
    fontWeight: weight,
    fontStyle: italic ? "italic" : "normal",
    fontSize: size,
    color,
    letterSpacing,
    lineHeight: 1.15,
  };
  if (!wrap) {
    return <div style={{ ...baseStyle, whiteSpace: "pre" }}>{text.split("").map(renderChar)}</div>;
  }
  let idx = 0;
  return (
    <div style={baseStyle}>
      {text.split(" ").map((word, w) => {
        const start = idx;
        idx += word.length + 1;
        return (
          <React.Fragment key={w}>
            {w > 0 && " "}
            <span style={{ display: "inline-block", whiteSpace: "nowrap" }}>
              {word.split("").map((ch, k) => renderChar(ch, start + k))}
            </span>
          </React.Fragment>
        );
      })}
    </div>
  );
};

/** Centered architectural eyebrow + serif heading at the top of a cinema diagram stage. */
export const EditorialHeader: React.FC<{
  eyebrow: string;
  title: string;
  at: number;
  until?: number;
  accent?: string;
  top?: number;
}> = ({ eyebrow, title, at, until, accent = ANTIQUE_GOLD, top = 142 }) => {
  const { t } = useT();
  const op = until !== undefined ? smooth(t, at, until, 0.7, 0.75) : baseRamp(t, at, 0.7);
  if (op <= 0.002) return null;
  return (
    <div style={{ position: "absolute", top, width: "100%", textAlign: "center", opacity: op }}>
      <div style={{ fontFamily: SANS, fontSize: 17, letterSpacing: "0.38em", color: accent, textTransform: "uppercase" }}>
        {eyebrow}
      </div>
      <div style={{ marginTop: 8, fontFamily: SERIF, fontSize: 44, color: PARCHMENT, letterSpacing: "0.02em" }}>
        {title}
      </div>
    </div>
  );
};

/** Understated documentary title card for `style: cinema` chapters. */
export const CinemaTitleCard: React.FC<{
  chapter: string;
  title: string;
  dur: number;
  word?: string;
  plateSrc?: string;
}> = ({ chapter, title, dur, word = "Chapter", plateSrc }) => {
  const { t } = useT();
  const o = Math.min(baseRamp(t, 0.15, 0.95), 1 - baseRamp(t, dur - 1.0, 0.95));
  const label = (chapter ? `${word} ${chapter}` : word).toUpperCase();
  const [mainTitle, subTitle] = title.includes(": ") ? title.split(": ", 2) : [title, ""];
  return (
    <AbsoluteFill style={{ backgroundColor: OBS_BG }}>
      {plateSrc ? (
        <CinemaPlate
          src={plateSrc}
          from={0}
          to={dur}
          fin={1.0}
          fout={0.9}
          s0={1.01}
          s1={1.07}
          scrim="linear-gradient(90deg, rgba(5,6,9,0.78) 0%, rgba(5,6,9,0.52) 55%, rgba(5,6,9,0.40) 100%)"
        />
      ) : (
        <CinemaBackdrop warm={0.35} />
      )}
      <DustMotes n={14} opacity={0.7} />
      <AbsoluteFill
        style={{
          opacity: o,
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          paddingBottom: 20,
        }}
      >
        <div
          style={{
            fontFamily: SANS,
            fontWeight: 400,
            fontSize: 22,
            letterSpacing: "0.42em",
            color: STONE,
            opacity: baseRamp(t, 0.4, 0.85),
            transform: `translateY(${(1 - baseRamp(t, 0.4, 0.85)) * 8}px)`,
            fontVariantNumeric: "lining-nums",
          }}
        >
          {label}
        </div>
        <div
          style={{
            width: 120 * baseRamp(t, 0.85, 1.0),
            height: 1,
            background: `linear-gradient(90deg, transparent, ${ANTIQUE_GOLD}, transparent)`,
            margin: "24px 0 26px",
          }}
        />
        <div style={{ maxWidth: 1480, textAlign: "center" }}>
          <EditorialReveal text={mainTitle} at={1.1} size={subTitle ? 86 : 78} color={PARCHMENT} speed={0.028} wrap />
        </div>
        {subTitle && (
          <div style={{ marginTop: 12, maxWidth: 1360, textAlign: "center" }}>
            <EditorialReveal text={subTitle} at={2.15} size={42} color={ANTIQUE_GOLD} italic speed={0.026} wrap />
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** 2.22:1 cinema letterbox matte + optical vignette + clean lower-matte subtitles. */
export const CinemaFrameAndSubs: React.FC<{ cues: Cue[] }> = ({ cues }) => {
  const { t } = useT();
  const cue = cues.find((c) => t >= c.s && t <= c.e);
  const subOp = cue ? Math.min(baseRamp(t, cue.s, 0.13), 1 - baseRamp(t, cue.e - 0.13, 0.13)) : 0;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse 80% 74% at 50% 48%, transparent 50%, rgba(4,5,8,0.58) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: CINEMA_TOP_BAR,
          background: MATTE_BG,
          borderBottom: "1px solid rgba(239,233,220,0.09)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: CINEMA_BOTTOM_BAR,
          background: MATTE_BG,
          borderTop: "1px solid rgba(239,233,220,0.09)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {cue && (
          <div
            style={{
              opacity: subOp,
              fontFamily: SANS,
              fontWeight: 400,
              fontSize: 33,
              lineHeight: 1.28,
              letterSpacing: "0.015em",
              color: "#EAE4D6",
              textAlign: "center",
              padding: "0 120px",
            }}
          >
            {cue.lines.map((l, idx) => (
              <div key={idx}>{l}</div>
            ))}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- reusable editorial logic diagrams
/** Matte obsidian editorial node card with thin hairline border and optional terracotta strike. */
export const DiagramNode: React.FC<{
  x: number;
  y: number;
  w?: number;
  title: string;
  sub?: string;
  accent?: string;
  opacity?: number;
  strikeP?: number;
  dimmed?: boolean;
}> = ({ x, y, w = 390, title, sub, accent = ANTIQUE_GOLD, opacity = 1, strikeP = 0, dimmed = false }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: w,
      transform: "translate(-50%, -50%)",
      opacity,
      padding: "24px 26px",
      borderRadius: 4,
      background: dimmed ? "rgba(12, 13, 18, 0.65)" : "rgba(15, 17, 23, 0.84)",
      border: `1.5px solid ${dimmed ? "rgba(158, 151, 135, 0.28)" : accent}`,
      textAlign: "center",
    }}
  >
    <div style={{ position: "relative", display: "inline-block" }}>
      <div
        style={{
          fontFamily: SERIF,
          fontSize: 40,
          fontWeight: 500,
          color: dimmed ? STONE : PARCHMENT,
          letterSpacing: "0.02em",
          lineHeight: 1.15,
        }}
      >
        {title}
      </div>
      {strikeP > 0.005 && (
        <div
          style={{
            position: "absolute",
            left: -14,
            top: "54%",
            height: 3,
            width: `calc(${strikeP * 100}% + ${strikeP * 28}px)`,
            background: TERRA,
          }}
        />
      )}
    </div>
    {sub && (
      <div
        style={{
          marginTop: 8,
          fontFamily: SANS,
          fontSize: 20,
          letterSpacing: "0.06em",
          color: dimmed ? "rgba(158,151,135,0.68)" : accent,
        }}
      >
        {sub}
      </div>
    )}
  </div>
);

/** Animated thin horizontal architectural arrow with optional small-caps label above. */
export const InkArrow: React.FC<{
  x1: number;
  x2: number;
  y: number;
  p: number;
  color?: string;
  label?: string;
  labelOpacity?: number;
}> = ({ x1, x2, y, p, color = ANTIQUE_GOLD, label, labelOpacity = p }) => {
  if (p <= 0.005) return null;
  const dir = x2 >= x1 ? 1 : -1;
  const cx = x1 + (x2 - x1) * p;
  return (
    <>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <line x1={x1} y1={y} x2={cx} y2={y} stroke={color} strokeWidth={2.5} />
        {p > 0.9 && (
          <polyline
            points={`${x2 - dir * 18},${y - 11} ${x2},${y} ${x2 - dir * 18},${y + 11}`}
            fill="none"
            stroke={color}
            strokeWidth={2.5}
          />
        )}
      </svg>
      {label && (
        <div
          style={{
            position: "absolute",
            left: Math.min(x1, x2),
            width: Math.abs(x2 - x1),
            top: y - 46,
            textAlign: "center",
            fontFamily: SANS,
            fontSize: 19,
            letterSpacing: "0.22em",
            color,
            textTransform: "uppercase",
            opacity: labelOpacity,
          }}
        >
          {label}
        </div>
      )}
    </>
  );
};

/** Reusable opposing-forces / tug-of-war diagram with subtle tension oscillation and terracotta cancellation slash. */
export const TugOfWar: React.FC<{
  leftTitle: string;
  leftSub: string;
  rightTitle: string;
  rightSub: string;
  leftAt: number;
  rightAt: number;
  strikeAt: number;
  footer?: string;
  y?: number;
}> = ({ leftTitle, leftSub, rightTitle, rightSub, leftAt, rightAt, strikeAt, footer, y = 505 }) => {
  const { t } = useT();
  const strikeP = baseRamp(t, strikeAt, 0.55);
  const osc = (1 - strikeP) * Math.sin((t - leftAt) * 3.6) * 9;
  return (
    <AbsoluteFill>
      <DiagramNode x={470 - osc} y={y} title={leftTitle} sub={leftSub} accent={CELADON} opacity={baseRamp(t, leftAt, 0.6)} />
      <DiagramNode x={1450 - osc} y={y} title={rightTitle} sub={rightSub} accent={ANTIQUE_GOLD} opacity={baseRamp(t, rightAt, 0.6)} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <line x1={220} y1={y} x2={1700} y2={y} stroke="rgba(239,233,220,0.06)" strokeWidth={1} />
        <g opacity={baseRamp(t, leftAt + 0.3, 0.5)}>
          <line x1={945 - osc} y1={y} x2={690 - osc} y2={y} stroke={CELADON} strokeWidth={2.5} />
          <polyline points={`${708 - osc},${y - 11} ${688 - osc},${y} ${708 - osc},${y + 11}`} fill="none" stroke={CELADON} strokeWidth={2.5} />
        </g>
        <g opacity={baseRamp(t, rightAt + 0.3, 0.5)}>
          <line x1={975 - osc} y1={y} x2={1230 - osc} y2={y} stroke={ANTIQUE_GOLD} strokeWidth={2.5} />
          <polyline points={`${1212 - osc},${y - 11} ${1232 - osc},${y} ${1212 - osc},${y + 11}`} fill="none" stroke={ANTIQUE_GOLD} strokeWidth={2.5} />
        </g>
        <circle cx={960 - osc} cy={y} r={6} fill={STONE} opacity={baseRamp(t, rightAt + 0.2, 0.4)} />
        {strikeP > 0.005 && (
          <line x1={840} y1={y + 90} x2={840 + 240 * strikeP} y2={y + 90 - 180 * strikeP} stroke={TERRA} strokeWidth={4} strokeLinecap="round" />
        )}
      </svg>
      {footer && (
        <div
          style={{
            position: "absolute",
            top: y + 160,
            width: "100%",
            textAlign: "center",
            fontFamily: SANS,
            fontSize: 22,
            letterSpacing: "0.14em",
            color: TERRA,
            textTransform: "uppercase",
            opacity: baseRamp(t, strikeAt - 0.2, 0.5),
          }}
        >
          {footer}
        </div>
      )}
    </AbsoluteFill>
  );
};

/** Seamless gold-and-celadon breathing circle (r=180) representing non-dual coalescence / single stroke. */
export const SingleStrokeRing: React.FC<{
  at: number;
  eyebrow: string;
  centerTitle: string;
  caption?: string;
  cy?: number;
  radius?: number;
}> = ({ at, eyebrow, centerTitle, caption, cy = 440, radius = 180 }) => {
  const { t } = useT();
  const rev = baseRamp(t, at, 1.15);
  if (rev <= 0.002) return null;
  const circ = 2 * Math.PI * radius;
  const breath = 1 + 0.016 * Math.sin((t - at) * 1.4);
  return (
    <AbsoluteFill style={{ opacity: rev }}>
      <svg
        width={1920}
        height={1080}
        style={{ position: "absolute", inset: 0, transform: `scale(${breath})`, transformOrigin: `960px ${cy}px` }}
      >
        <defs>
          <linearGradient id="cinemaSingleStrokeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={GOLD_BRIGHT} />
            <stop offset="50%" stopColor={PARCHMENT} />
            <stop offset="100%" stopColor={CELADON} />
          </linearGradient>
        </defs>
        <circle cx={960} cy={cy} r={radius + 32} fill="none" stroke="rgba(239,233,220,0.08)" strokeWidth={1} />
        <circle
          cx={960}
          cy={cy}
          r={radius}
          fill="none"
          stroke="url(#cinemaSingleStrokeGrad)"
          strokeWidth={3}
          strokeDasharray={circ}
          strokeDashoffset={circ * (1 - rev)}
          transform={`rotate(-90 960 ${cy})`}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          left: 960,
          top: cy,
          transform: "translate(-50%, -50%)",
          textAlign: "center",
          opacity: baseRamp(t, at + 0.35, 0.8),
        }}
      >
        <div style={{ fontFamily: SANS, fontSize: 15, letterSpacing: "0.30em", color: ANTIQUE_GOLD, textTransform: "uppercase" }}>
          {eyebrow}
        </div>
        <div style={{ marginTop: 10, fontFamily: SERIF, fontSize: 40, color: PARCHMENT, letterSpacing: "0.02em" }}>
          {centerTitle}
        </div>
      </div>
      {caption && (
        <div
          style={{
            position: "absolute",
            top: cy + radius + 68,
            width: "100%",
            textAlign: "center",
            fontFamily: SERIF,
            fontStyle: "italic",
            fontSize: 44,
            color: GOLD_BRIGHT,
            letterSpacing: "0.02em",
            opacity: baseRamp(t, at + 0.65, 0.85),
          }}
        >
          {caption}
        </div>
      )}
    </AbsoluteFill>
  );
};
