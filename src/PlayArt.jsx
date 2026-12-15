import React from "react";
import { Person, Sheep, Tree, Bloom } from "./art";
import { Footprints, Wind, Waves, Heart, Bandage } from "lucide-react";

const coats = {
  jesus: "#fff8df",
  sleep: "#fff8df",
  pastor: "#ffe5ac",
  rose: "#f8869c",
  blue: "#73b9fa",
  sad: "#73b9fa",
  gold: "#ffcd47",
  sage: "#82d899",
  man: "#a3bfdd",
  injured: "#aac7ec",
  father: "#96c6a7",
  zac: "#ceacf6",
};
const colors = ["#eb6483", "#478ad8", "#9456bf"];
const cloud = (
  <path
    d="M-53 20Q-64 -7 -34 -10Q-24 -47 12 -29Q28 -26 32 -8Q64 -9 54 20Z"
    fill="white"
  />
);
const hull = (
  <g>
    <path
      d="M-60 4Q0 14 60 4L37 37H-37Z"
      fill="#a4522b"
      stroke="#733820"
      strokeWidth="3"
    />
    <path d="M-57 10Q0 20 57 10" fill="none" stroke="#f7bc68" strokeWidth="6" />
    {[-28, 0, 28].map((x) => (
      <circle key={x} cx={x} cy="25" r="4" fill="#ffdc96" />
    ))}
  </g>
);
const house = (
  <>
    <rect
      x="-38"
      y="-14"
      width="76"
      height="57"
      rx="4"
      fill="#fff1b6"
      stroke="#a76534"
      strokeWidth="3"
    />
    <path d="M-12 42V18a12 12 0 0 1 24 0V42" fill="#98603b" />
    <path d="M-30 4h10v13h-10ZM20 4h10v13h-10Z" fill="#4d9aa7" />
  </>
);
const roof = (
  <path
    d="M-50 -10L0 -49L50 -10Z"
    fill="#e56744"
    stroke="#a34330"
    strokeLinejoin="round"
    strokeWidth="5"
  />
);
const rail = (
  <g fill="#edb761" stroke="#995123" strokeWidth="3">
    {[-48, -24, 0, 24, 48].map((x) => (
      <path key={x} d={`M${x - 8} 26v-47l8 -9 8 9v47Z`} />
    ))}
    <rect x="-61" y="-13" width="122" height="9" rx="4" />
    <rect x="-61" y="9" width="122" height="9" rx="4" />
  </g>
);
const shapes = {
  home: (
    <>
      {house}
      {roof}
    </>
  ),
  fallen: (
    <g transform="rotate(32)">
      {house}
      <g transform="translate(-26 9)">{roof}</g>
    </g>
  ),
  base: <rect x="-55" y="-12" width="110" height="24" rx="7" fill="#91583d" />,
  wall: <g transform="translate(0 -14)">{house}</g>,
  roof: <g transform="translate(0 26)">{roof}</g>,
  rail,
  gate: (
    <>
      {rail}
      <path d="M-45 18L45 -20" stroke="#955125" strokeWidth="7" />
    </>
  ),
  open: <g transform="translate(45 0) scale(.21 1)">{rail}</g>,
  fence: (
    <>
      {[-1, 1].map((k) => (
        <g
          key={k}
          transform={`translate(${k * 53} -9) skewY(${k * 35}) scale(.15 1)`}
        >
          {rail}
        </g>
      ))}
      <g transform="translate(0 22) scale(.94 .64)">{rail}</g>
    </>
  ),
  tree: (
    <g transform="translate(0 58) scale(.7)">
      <Tree />
    </g>
  ),
  fruit: (
    <>
      <g transform="translate(0 58) scale(.7)">
        <Tree />
      </g>
      {[
        [-25, -8],
        [0, -34],
        [28, -16],
        [4, 8],
      ].map(([x, y]) => (
        <circle
          key={x}
          cx={x}
          cy={y}
          r="8"
          fill="#ed573b"
          stroke="#bd3824"
          strokeWidth="2"
        />
      ))}
    </>
  ),
  bloom: <Bloom s={2} />,
  bush: (
    <>
      <path
        fill="#438e40"
        d="M-55 26q-11 -42 21 -40a34 34 0 0 1 67 4q34 -2 22 36Z"
      />
      <circle cy="-10" r="29" fill="#65b34b" />
      <Bloom x={-22} y={5} s={0.6} />
      <Bloom x={26} y={-2} color="#ffb6c1" s={0.66} />
    </>
  ),
  bread: (
    <g transform="rotate(-22)">
      <ellipse
        rx="55"
        ry="30"
        fill="#e38c31"
        stroke="#9a541b"
        strokeWidth="4"
      />
      <path
        d="M-32 -21l12 18M-9 -28l14 21M17 -25l12 18"
        stroke="#ffe6a6"
        strokeWidth="9"
        strokeLinecap="round"
      />
    </g>
  ),
  fish: (
    <>
      <path d="M20 0L55 -27V27Z" fill="#377eae" />
      <ellipse
        cx="-8"
        rx="43"
        ry="30"
        fill="#51bcf2"
        stroke="#2479a2"
        strokeWidth="4"
      />
      <circle cx="-26" cy="-5" r="6" fill="#24435b" />
    </>
  ),
  coin: (
    <>
      <circle r="41" fill="#ffcd42" stroke="#a55c13" strokeWidth="6" />
      <circle r="29" fill="none" stroke="#fff3a5" strokeWidth="5" />
      <path d="M-13 0L0 -20L13 0L0 20Z" fill="#e88c23" />
    </>
  ),
  basket: (
    <>
      <path
        d="M-44 0Q0 -78 44 0"
        fill="none"
        stroke="#8e5129"
        strokeWidth="9"
      />
      <path
        d="M-55 -7H55L39 38H-39Z"
        fill="#d98a40"
        stroke="#955425"
        strokeWidth="5"
      />
      <path d="M-48 6H48M-43 23H43" stroke="#ffda85" strokeWidth="6" />
    </>
  ),
  cloud,
  boat: (
    <>
      <path d="M0 7V-55" stroke="#945434" strokeWidth="6" />
      <path d="M-6 -51L-49 -2H-6Z" fill="#fffcdb" />
      <path d="M5 -40L41 -2H5Z" fill="#ff9f4e" />
      {hull}
    </>
  ),
  hull,
  buoy: (
    <>
      <circle r="36" fill="#fff" stroke="#dc563e" strokeWidth="15" />
      <circle r="15" fill="#539fce" />
    </>
  ),
  rock: (
    <path
      d="M-58 24L-40 -16L-6 -33L34 -24L57 24Z"
      fill="#8493a2"
      stroke="#58677a"
      strokeWidth="5"
    />
  ),
  sand: (
    <path
      d="M-60 25Q0 -67 60 25Z"
      fill="#ffda7c"
      stroke="#bf8027"
      strokeWidth="5"
    />
  ),
  soil: (
    <ellipse rx="53" ry="24" fill="#633c2c" stroke="#ba7951" strokeWidth="9" />
  ),
  kernel: (
    <ellipse
      rx="22"
      ry="40"
      transform="rotate(35)"
      fill="#dc8b36"
      stroke="#824a1d"
      strokeWidth="6"
    />
  ),
  branch: (
    <path
      d="M-46 20L30 0L51 -22M-13 9L-25 -18"
      stroke="#84461b"
      strokeWidth="14"
      strokeLinecap="round"
      fill="none"
    />
  ),
  plant: (
    <>
      <path d="M0 49V-17" stroke="#29682e" strokeWidth="6" />
      <path
        d="M0 16Q-54 19 -49 -29Q-5 -29 0 16M0 0Q-1 -52 48 -47Q49 -2 0 0"
        fill="#4aab41"
      />
    </>
  ),
  bird: (
    <>
      <path d="M-20 4L-56 -12L-37 22Z" fill="#2f73ba" />
      <circle r="36" fill="#51bdf2" />
      <circle cx="13" cy="-10" r="5" fill="#26314f" />
      <path d="M32 -9L55 2L32 8" fill="#ffac16" />
      <ellipse cx="-16" cy="9" rx="21" ry="12" fill="#366ac7" />
    </>
  ),
  thorn: (
    <path
      d="M-44 36L-55 -16L-30 1L-20 -42L0 3L23 -34L33 3L54 -8L40 36Z"
      fill="#537743"
      stroke="#395631"
      strokeWidth="4"
    />
  ),
  can: (
    <>
      <circle
        r="27"
        cx="-29"
        cy="-5"
        stroke="#307eb3"
        strokeWidth="9"
        fill="none"
      />
      <path
        d="M-33 -26H22V1L47 -30L57 -23L20 32H-33Z"
        fill="#54bdf0"
        stroke="#2377ad"
        strokeWidth="4"
      />
      <Bloom x={-7} s={0.86} />
    </>
  ),
  purse: (
    <>
      <path
        fill="#aa6433"
        stroke="#7b401c"
        strokeWidth="4"
        d="M-17 -26L-32 -48H32L17 -26C92 67 -92 67 -17 -26"
      />
      <circle cy="9" r="16" fill="#ffd758" />
    </>
  ),
};
export function Sprite({ art, happy = false }) {
  const Icon = {
    heart: Heart,
    prints: Footprints,
    wind: Wind,
    wave: Waves,
    bandage: Bandage,
  }[art];
  const person = !!coats[art];
  const sheep = art.startsWith("sheep");
  return (
    <svg aria-hidden="true" viewBox="-64 -64 128 128">
      {Icon ? (
        <Icon
          x="-46"
          y="-46"
          width="92"
          height="92"
          color={
            {
              heart: "#cb3859",
              wave: "#176996",
              wind: "#5c8cb0",
              prints: "#875336",
              bandage: "#ae5b35",
            }[art]
          }
          fill={
            { heart: "#ff7496", bandage: "#ffe5a8", prints: "#c68946" }[art] ||
            "none"
          }
        />
      ) : person ? (
        <g
          transform={
            art === "injured"
              ? "rotate(-70) translate(0 -17) scale(.58)"
              : "translate(0 -19) scale(.6)"
          }
        >
          <Person
            robe={coats[art]}
            beard={!["rose", "blue", "gold", "sad"].includes(art)}
            mood={
              happy || art === "sleep"
                ? 1
                : ["injured", "sad"].includes(art)
                  ? 2
                  : 0
            }
          />
          {art === "pastor" && (
            <path
              d="M74 127V-13q0 -34 -20 -25"
              stroke="#884426"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
            />
          )}
          {art === "sleep" && (
            <text x="43" y="-42" fontSize="34" fill="#243450">
              Zz
            </text>
          )}
        </g>
      ) : sheep ? (
        <>
          <Sheep mood={happy ? 1 : 0} />
          <path
            d="M-24 35Q0 48 24 35"
            stroke={colors[+art.slice(-1)]}
            strokeWidth="9"
            fill="none"
          />
          <circle cy="44" r="6" fill="#ffbe37" />
        </>
      ) : (
        shapes[art]
      )}
    </svg>
  );
}
export function Landscape({ id, step, n, done }) {
  const lake = id === "barco",
    dry = ["viajante", "casa", "filho"].includes(id),
    field = id === "semeador";
  const storm = lake
    ? step === 1
      ? n
      : step === 2
        ? 3
        : step === 3
          ? 3 - n
          : 0
    : id === "casa" && step === 2
      ? n
      : 0;
  const night = id === "filho" && step === 1;
  const road =
    ["viajante", "filho"].includes(id) || (id === "ovelha" && step === 2);
  return (
    <svg
      className="land"
      viewBox="0 0 600 360"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="playSky" x2="0" y2="1">
          <stop stopColor={night ? "#826ba2" : "#83d5ff"} />
          <stop offset="1" stopColor={night ? "#ffca99" : "#fff8cc"} />
        </linearGradient>
        <linearGradient id="playLand" x2="0" y2="1">
          <stop stopColor={lake ? "#83d6e5" : dry ? "#f6d683" : "#bde766"} />
          <stop
            offset="1"
            stopColor={
              lake ? "#358dc2" : field ? "#be7c48" : dry ? "#edae64" : "#7cc95a"
            }
          />
        </linearGradient>
      </defs>
      <path fill="url(#playSky)" d="M0 0h600v360H0z" />
      <circle
        cx={step % 2 ? 475 : 112}
        cy="65"
        r="40"
        fill={night ? "#fff" : "#ffe279"}
      />
      {[20, 301, 480].map((x, i) => (
        <g
          key={x}
          opacity=".8"
          transform={`translate(${x + step * 17} ${50 + (i % 2) * 37}) scale(.9)`}
        >
          {cloud}
        </g>
      ))}
      <path
        fill={dry ? "#daa576" : "#85caa6"}
        d="M0 139Q102 78 201 150Q381 47 600 129V360H0"
      />
      <path
        fill={dry ? "#eabe78" : "#99d579"}
        d="M0 168Q124 204 324 136T600 165V360H0"
      />
      <path
        fill="url(#playLand)"
        d={lake ? "M0 119H600V360H0Z" : "M0 165Q177 129 331 176T600 149V360H0Z"}
      />
      {field && <path fill="#b97844" d="M0 214Q318 190 600 224V360H0Z" />}
      {road && (
        <path
          fill="#ffe4ac"
          d="M0 306Q174 290 324 180T523 141Q398 148 330 234T167 360H0"
        />
      )}
      {!lake &&
        [17, 579].map((x, i) => (
          <g
            key={x}
            transform={`translate(${x} ${180 + i * 14}) scale(${step % 2 === i ? 0.82 : 0.54})`}
          >
            <Tree />
          </g>
        ))}
      {lake &&
        [0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={
              `M-60 ${152 + i * 48}` +
              ("q30 -" + (8 + storm * 6) + " 60 0t60 0").repeat(6)
            }
            stroke="#dcfeff"
            strokeWidth="5"
            opacity=".55"
            fill="none"
          />
        ))}
      {!lake &&
        Array.from({ length: 27 }, (_, i) => (
          <Bloom
            key={i}
            x={(i * 83) % 600}
            y={i % 3 ? 315 + ((i * 27) % 48) : 177 + ((i * 9) % 61)}
            s={0.2 + (i % 4) * 0.1}
            color={["#fffbea", "#ffac87", "#ffed85"][i % 3]}
          />
        ))}
      <rect width="600" height="360" fill="#253e66" opacity={storm * 0.18} />
      {Array.from({ length: storm * 18 }, (_, i) => (
        <path
          key={i}
          stroke="#fff"
          opacity=".65"
          strokeWidth="2"
          d={`M${(i * 113) % 604} ${(i * 63) % 345}l-7 15`}
        />
      ))}
      {lake && step === 3 && done && (
        <path
          d="M150 134A154 135 0 0 1 458 134"
          stroke="#ffe896"
          fill="none"
          strokeWidth="18"
        />
      )}
    </svg>
  );
}
