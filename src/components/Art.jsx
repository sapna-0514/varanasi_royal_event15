
import { useState } from "react";

// Generative SVG artwork used wherever a photo has not been supplied.
// Pass a local image path such as "/images/hero-wedding.jpg"
// to display a real photo instead.
const THEMES = {
  mandap: {
    a: "#3a0d12",
    b: "#120405",
    accent: "#e8a33a",
  },
  floral: {
    a: "#4a2a08",
    b: "#140b03",
    accent: "#f2c14e",
  },
  destination: {
    a: "#10283a",
    b: "#07101a",
    accent: "#f0c987",
  },
  corporate: {
    a: "#1d1a14",
    b: "#070606",
    accent: "#d6b97b",
  },
  party: {
    a: "#2a1238",
    b: "#0e0616",
    accent: "#f2d58a",
  },
};

function Garland({ y, accent, n = 14 }) {
  return Array.from({ length: n }, (_, i) => {
    const x = 40 + i * (320 / (n - 1));
    const dy = Math.sin((i / (n - 1)) * Math.PI) * 26;

    return (
      <circle
        key={i}
        cx={x}
        cy={y + dy}
        r="7"
        fill={accent}
        opacity={i % 2 ? 0.95 : 0.7}
      />
    );
  });
}

function Motif({ theme, accent }) {
  switch (theme) {
    case "mandap":
      return (
        <g>
          <path
            d="M70 420V190M330 420V190M70 190Q200 110 330 190"
            stroke={accent}
            strokeWidth="3"
            fill="none"
          />
          <path
            d="M60 190Q200 90 340 190L200 120Z"
            fill={accent}
            opacity=".25"
          />
          <Garland y={200} accent={accent} />
          <Garland y={250} accent="#c0392b" n={11} />
          <rect x="150" y="360" width="100" height="14" fill={accent} opacity=".5" />
          <circle
            cx="200"
            cy="330"
            r="14"
            fill="none"
            stroke={accent}
            strokeWidth="2"
          />
        </g>
      );

    case "floral":
      return (
        <g transform="translate(200 270)">
          {Array.from({ length: 12 }, (_, i) => (
            <ellipse
              key={i}
              rx="22"
              ry="86"
              cy="-62"
              fill={accent}
              opacity={i % 2 ? 0.55 : 0.85}
              transform={`rotate(${i * 30})`}
            />
          ))}
          <circle r="26" fill="#140b03" stroke={accent} strokeWidth="3" />
        </g>
      );

    case "destination":
      return (
        <g>
          <circle cx="200" cy="250" r="62" fill={accent} opacity=".9" />
          <path
            d="M0 300Q50 280 100 300T200 300T300 300T400 300V500H0Z"
            fill="#0b1c2b"
          />
          <path
            d="M0 340Q50 320 100 340T200 340T300 340T400 340"
            stroke={accent}
            strokeWidth="2"
            fill="none"
            opacity=".6"
          />
          <path
            d="M60 420V300M60 300q-30-10-40 10M60 300q30-10 40 10M340 420V310M340 310q-30-10-40 10M340 310q30-10 40 10"
            stroke={accent}
            strokeWidth="3"
            fill="none"
          />
        </g>
      );

    case "corporate":
      return (
        <g>
          <path d="M200 60L90 400H310Z" fill={accent} opacity=".14" />
          <rect x="110" y="330" width="180" height="16" fill={accent} opacity=".7" />

          {Array.from({ length: 3 }, (_, r) =>
            Array.from({ length: 7 }, (_, c) => (
              <rect
                key={`${r}${c}`}
                x={70 + c * 42}
                y={385 + r * 26}
                width="26"
                height="14"
                rx="3"
                fill={accent}
                opacity={0.25 + r * 0.1}
              />
            ))
          )}

          <rect
            x="150"
            y="200"
            width="100"
            height="110"
            fill="none"
            stroke={accent}
            strokeWidth="2"
          />
        </g>
      );

    default:
      return (
        <g>
          {[
            [110, 190, 42],
            [200, 150, 50],
            [290, 195, 40],
            [155, 260, 36],
            [245, 265, 38],
          ].map(([x, y, r], i) => (
            <g key={i}>
              <ellipse
                cx={x}
                cy={y}
                rx={r}
                ry={r * 1.2}
                fill={accent}
                opacity={0.5 + (i % 3) * 0.17}
              />
              <path
                d={`M${x} ${y + r * 1.2}Q${x + 10} ${y + 90} 200 430`}
                stroke={accent}
                strokeWidth="1.5"
                fill="none"
                opacity=".6"
              />
            </g>
          ))}

          <path
            d="M20 40Q200 110 380 40"
            stroke={accent}
            strokeWidth="2"
            fill="none"
          />

          {[60, 120, 180, 240, 300, 350].map((x, i) => (
            <path
              key={i}
              d={`M${x} ${60 + Math.sin(x / 60) * 20}l12 0l-6 22z`}
              fill={accent}
              opacity=".8"
            />
          ))}
        </g>
      );
  }
}

export default function Art({
  theme = "mandap",
  seed = 0,
  photo,
  label,
}) {
  const [imageError, setImageError] = useState(false);

  // Display the actual photo when its path is valid.
  if (photo && !imageError) {
  const imageSrc = photo.startsWith("/")
    ? `${import.meta.env.BASE_URL}${photo.slice(1)}`
    : photo;

  return (
    <img
      src={imageSrc}
      alt={label || "Event"}
      loading="lazy"
      onError={() => setImageError(true)}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        display: "block",
      }}
    />
  );
}

  // Show decorative SVG artwork if no photo is supplied
  // or if the supplied image fails to load.
  const t = THEMES[theme] || THEMES.mandap;
  const id = `g${theme}${seed}`;

  return (
    <svg
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={label || `${theme} event décor illustration`}
      style={{
        width: "100%",
        height: "100%",
        display: "block",
        filter: `hue-rotate(${(seed % 4) * 7}deg)`,
      }}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={t.a} />
          <stop offset="1" stopColor={t.b} />
        </linearGradient>
      </defs>

      <rect width="400" height="500" fill={`url(#${id})`} />

      <Motif theme={theme} accent={t.accent} />
    </svg>
  );
}
