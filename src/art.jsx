import React from "react";
const ink = "#492d2b";
export function Face({ mood = 0 }) {
  return (
    <g fill={ink}>
      {[-1, 1].map((s) => (
        <g key={s} transform={"scale(" + s + " 1)"}>
          <ellipse cx="22" cy="7" rx="7" ry="4" fill="#ff9281" />
          {mood === 1 ? (
            <path
              d="M9 0q5 -8 10 0"
              stroke={ink}
              fill="none"
              strokeWidth="3"
              strokeLinecap="round"
            />
          ) : (
            <>
              <ellipse cx="14" rx="3.8" ry="5" />
              <circle cx="15" cy="-2" r="1.4" fill="white" />
            </>
          )}
          {mood === 3 && <path d="M9 -7l10 -5" stroke={ink} strokeWidth="3" />}
        </g>
      ))}
      <path
        d={
          mood === 2 || mood === 3
            ? "M-6 12q6 -8 12 0"
            : mood === 4
              ? "M-3 9a3 4 0 1 0 6 0a3 4 0 1 0 -6 0"
              : "M-6 6q6 8 12 0Z"
        }
        stroke={ink}
        strokeWidth="2.5"
        fill={mood === 2 || mood === 3 ? "none" : ink}
        strokeLinecap="round"
      />
    </g>
  );
}
export function Seed({ mood = 0 }) {
  return (
    <svg viewBox="-60 -78 120 132" role="img" aria-label="Sementinha">
      <path
        d="M-18 28l-3 16m36 -16l5 16M-29 15Q-50 15 -51 -2M30 16Q49 14 48 6"
        stroke="#884524"
        fill="none"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M0 -40C-52 -23 -50 39 0 39S50 -22 0 -40"
        fill="#d67737"
        stroke="#934922"
        strokeWidth="3"
      />
      <path d="M0 -38C-45 -18 -45 32 -2 32S40 -18 0 -38" fill="#ffb858" />
      <path
        d="M-24 -9q1 -6 9 -11"
        stroke="#ffdf96"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M0 -35Q-1 -58 20 -64"
        stroke="#398044"
        strokeWidth="5"
        fill="none"
      />
      <path d="M1 -46Q8 -78 43 -71Q38 -40 1 -46" fill="#4da343" />
      <path d="M0 -43Q-8 -68 -37 -61Q-31 -35 0 -43" fill="#86c339" />
      <g transform="translate(0 5)">
        <Face mood={mood} />
      </g>
    </svg>
  );
}
function Person({ robe = "#fff9e6", beard = true, mood = 0 }) {
  return (
    <g>
      <path
        fill="#683423"
        d="M-52 -12Q-49 -69 4 -64Q54 -65 55 -4L61 47Q4 80 -59 47Z"
      />
      <path
        fill={robe}
        stroke="#ce9c65"
        strokeWidth="2"
        d="M-53 133Q-50 31 -15 24H17Q52 33 55 133Z"
      />
      <path fill="#da6440" d="M17 25Q10 69 -48 94L-56 126Q25 82 41 40Z" />
      <path
        d="M-28 50Q-37 70 -62 71M32 48Q41 67 54 70"
        stroke={robe}
        strokeWidth="25"
        fill="none"
        strokeLinecap="round"
      />
      <g fill="#f5ae77">
        <circle cx="-65" cy="71" r="10" />
        <circle cx="57" cy="70" r="10" />
        <rect x="-41" y="-41" width="82" height="78" rx="32" />
      </g>
      <path
        d="M-45 0Q-20 -7 -7 -38Q10 -10 45 -10Q40 -59 0 -59Q-52 -58 -45 0"
        fill="#703725"
      />
      {beard && (
        <path
          d="M-41 2Q-21 37 0 19Q20 36 41 0Q41 51 0 52Q-45 52 -41 2"
          fill="#743925"
        />
      )}
      <g transform="translate(0 5) scale(1.25)">
        <Face mood={mood} />
      </g>
    </g>
  );
}
function Sheep({ mood }) {
  return (
    <g>
      <path
        d="M-29 35v24M20 35v24"
        stroke="#69412b"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <ellipse cy="12" rx="51" ry="43" fill="#eac69e" />
      {Array.from({ length: 12 }, (_, i) => (
        <circle
          key={i}
          cx={39 * Math.cos(i * 0.524)}
          cy={33 * Math.sin(i * 0.524) + 5}
          r="17"
          fill="#fff9e9"
        />
      ))}
      <g fill="#ae653c">
        <ellipse cx="-43" cy="-4" rx="19" ry="10" transform="rotate(-20)" />
        <ellipse cx="43" cy="-4" rx="19" ry="10" transform="rotate(20)" />
      </g>
      <rect x="-35" y="-31" width="70" height="67" rx="31" fill="#ffca91" />
      <Face mood={mood} />
      {[-22, 0, 22].map((x) => (
        <circle key={x} cx={x} cy={x ? -25 : -32} r="16" fill="#fffdf5" />
      ))}
    </g>
  );
}
export function Bloom({ color = "#fff", x = 0, y = 0, s = 1 }) {
  return (
    <g transform={"translate(" + x + " " + y + ") scale(" + s + ")"}>
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <ellipse
          key={a}
          cy="-9"
          rx="6"
          ry="9"
          fill={color}
          transform={"rotate(" + a + ")"}
        />
      ))}
      <circle r="6" fill="#ffaf22" />
    </g>
  );
}
function Tree() {
  return (
    <g>
      <path fill="#995736" d="M-12 0L-7 -102H6L13 0" />
      <g fill="#619e49">
        <circle cy="-110" r="57" />
        <circle cx="-34" cy="-88" r="39" />
        <circle cx="40" cy="-91" r="38" />
      </g>
      <circle cy="-123" cx="-12" r="46" fill="#8ac54e" />
    </g>
  );
}
export function Scene({ id = "ovelha", step = 3, hero = false }) {
  let storm =
      (id === "barco" && step > 0 && step < 3) || (id === "casa" && step === 2),
    sheep = ["ovelha", "pastor"].includes(id),
    solo = id === "ovelha" && step === 1,
    home = ["filho", "casa", "viajante"].includes(id),
    garden = id === "garden";
  return (
    <svg
      className="scene"
      role="img"
      aria-label={
        id === "moeda"
          ? [
              "Mulher contando nove moedas de prata",
              "Mulher com lamparina e vassoura",
              "Uma moeda brilha no chão",
              "Vizinhas comemorando juntas",
            ][step]
          : id === "mostarda"
            ? [
                "Jesus mostra uma semente de mostarda",
                "Uma pequena muda no campo",
                "Uma grande árvore",
                "Pássaros nos galhos da árvore",
              ][step]
            : garden
              ? "Colinas verdes e flores"
              : sheep
                ? "Ovelhinha nas colinas" + (solo ? "" : " com seu pastor")
                : storm
                  ? "Barco entre ondas"
                  : "Paisagem da história"
      }
      viewBox={hero ? "0 0 1000 326" : "460 0 540 326"}
      preserveAspectRatio="xMaxYMid slice"
    >
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor={storm ? "#697898" : "#9cdef7"} />
          <stop offset="1" stopColor="#fffad5" />
        </linearGradient>
        <linearGradient id="mist">
          <stop stopColor="#e0f6fc" />
          <stop offset=".35" stopColor="#e0f6fc" stopOpacity=".96" />
          <stop offset=".64" stopColor="#e0f6fc" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="1000" height="330" fill="url(#sky)" />
      {!storm && <circle cx="599" cy="72" r="42" fill="#ffdc74" />}
      {[430, 630, 867].map((x, i) => (
        <path
          key={x}
          transform={"translate(" + x + " " + [72, 114, 68][i] + ")"}
          fill="#fff"
          opacity=".85"
          d="M0 0q0 -26 25 -23a33 33 0 0 1 64 5q34 -7 34 18Z"
        />
      ))}
      <path
        fill="#89c6a5"
        d="M0 244Q200 98 400 200Q530 98 700 200Q900 50 1000 177V330H0"
      />
      <path fill="#b6d961" d="M0 242Q242 130 550 203T1000 166V330H0" />
      <g transform="translate(965 213) scale(1.3)">
        <Tree />
      </g>
      <g transform="translate(512 209) scale(.53)">
        <Tree />
      </g>
      <path
        fill={id === "barco" ? "#5fa9cb" : "#8bc654"}
        d="M0 260Q392 303 665 223T1000 239V330H0"
      />
      {home && (
        <g
          transform={
            id === "casa"
              ? "translate(765 152)"
              : "translate(575 166) scale(.65)"
          }
        >
          <ellipse cy="92" rx="95" ry="24" fill="#757979" />
          <path fill="#ffe0a0" d="M-68 89V0H68V89" />
          <path fill="#b64a29" d="M-90 4L0 -75L90 4" />
          <rect x="-18" y="29" width="36" height="60" rx="12" fill="#945139" />
        </g>
      )}
      {id === "casa" && step < 3 && (
        <g
          transform={
            "translate(575 195) rotate(" +
            (step === 2 ? -24 : 0) +
            ") scale(.57)"
          }
        >
          <path fill="#fff0c0" d="M-68 89V0H68V89" />
          <path fill="#b64a29" d="M-90 4L0 -75L90 4" />
          <rect x="-18" y="29" width="36" height="60" rx="12" fill="#945139" />
        </g>
      )}
      {sheep &&
        step === 0 &&
        [0, 1, 2].map((i) => (
          <g
            key={i}
            transform={"translate(" + (530 + i * 52) + " 175) scale(.42)"}
          >
            <Sheep />
          </g>
        ))}
      {id === "moeda" && (
        <g>
          <rect x="455" width="550" height="326" fill="#ffe1ac" />
          <path d="M455 238H1000V330H455Z" fill="#ca8356" />
          <rect
            x="512"
            y="30"
            width="130"
            height="135"
            rx="60"
            fill="#a2dcee"
            stroke="#995634"
            strokeWidth="10"
          />
          <path d="M577 30V165M510 104H647" stroke="#995634" strokeWidth="8" />
          <g transform="translate(780 118) scale(1.18)">
            <Person beard={false} robe="#bc9be9" mood={[4, 0, 1, 1][step]} />
          </g>
          {step === 0 && (
            <g>
              <rect
                x="493"
                y="191"
                width="204"
                height="103"
                rx="15"
                fill="#905033"
              />
              {Array.from({ length: 9 }, (_, i) => (
                <circle
                  key={i}
                  cx={520 + (i % 5) * 37}
                  cy={219 + Math.floor(i / 5) * 45}
                  r="15"
                  fill="#f5faFF"
                  stroke="#96a2ae"
                  strokeWidth="4"
                />
              ))}
            </g>
          )}
          {step === 1 && (
            <>
              <text x="625" y="217" fontSize="80">
                🪔
              </text>
              <text x="838" y="277" fontSize="124">
                🧹
              </text>
            </>
          )}
          {step === 2 && (
            <g transform="translate(647 268)">
              <circle r="45" fill="#ffe178" />
              <circle r="31" stroke="#8194ac" strokeWidth="5" fill="white" />
              <text x="-70" y="-21" fontSize="51">
                ✨
              </text>
            </g>
          )}
          {step === 3 &&
            [632, 922].map((x, i) => (
              <g key={x} transform={"translate(" + x + " 156) scale(.93)"}>
                <Person
                  beard={false}
                  robe={i ? "#f6ba4c" : "#79d8ca"}
                  mood={1}
                />
              </g>
            ))}
        </g>
      )}
      {id === "mostarda" && (
        <g>
          <g transform="translate(650 136) scale(1.1)">
            <Person robe={step ? "#ffe2a8" : "#fff"} mood={step > 1 ? 1 : 0} />
          </g>
          {step === 0 ? (
            <g>
              <circle
                cx="774"
                cy="154"
                r="53"
                fill="#fff8db"
                stroke="#d9a351"
                strokeWidth="4"
              />
              <circle cx="774" cy="154" r="12" fill="#bd771c" />
            </g>
          ) : step === 1 ? (
            <text x="731" y="263" fontSize="78">
              🌱
            </text>
          ) : (
            <g transform="translate(826 276) scale(1.46)">
              <Tree />
            </g>
          )}
          {step === 3 && (
            <>
              <text x="755" y="157" fontSize="61">
                🐦
              </text>
              <text x="840" y="119" fontSize="59">
                🪺
              </text>
            </>
          )}
        </g>
      )}
      {!garden && id !== "moeda" && id !== "mostarda" && (
        <>
          <ellipse
            cx="751"
            cy="279"
            rx="165"
            ry="16"
            fill="#416634"
            opacity=".24"
          />
          {!solo && id !== "casa" && (
            <g
              transform={
                step === 2
                  ? "translate(728 120) rotate(7) scale(1.16)"
                  : "translate(798 116) rotate(7) scale(1.22)"
              }
            >
              <Person mood={step === 3 ? 1 : 0} />
            </g>
          )}
          {sheep && !solo && (
            <path
              d="M870 282L898 98q6 -47 -32 -36q-18 6 -12 26"
              fill="none"
              stroke="#925230"
              strokeWidth="12"
              strokeLinecap="round"
            />
          )}
          {sheep ? (
            <g
              transform={
                solo
                  ? "translate(734 221)"
                  : "translate(654 211) rotate(-9) scale(1.18)"
              }
            >
              <Sheep mood={solo ? 2 : 0} />
            </g>
          ) : id === "zaqueu" && step !== 0 && step !== 3 ? (
            <g transform="translate(612 242)">
              <Tree />
              <g transform="translate(0 -103) scale(.5)">
                <Person robe="#a1cae6" />
              </g>
            </g>
          ) : (
            id !== "casa" && (
              <g
                transform={
                  "translate(" +
                  [565, 606, 630, 669][step] +
                  " " +
                  (step === 1 ? 175 : 189) +
                  ") rotate(" +
                  (id === "viajante" && step < 2 ? -65 : 0) +
                  ") scale(.7)"
                }
              >
                <Person
                  beard={["filho", "viajante", "barco"].includes(id)}
                  robe="#98caed"
                  mood={storm ? 4 : step === 3 ? 1 : 0}
                />
              </g>
            )
          )}
          {id === "paes" && (
            <text x="625" y="271" fontSize="65">
              {["👥", "🍞 🐟", "🧺 🐟", "🧺 🧺 🧺"][step]}
            </text>
          )}
          {id === "barco" && (
            <path fill="#974c2a" d="M529 216Q720 250 919 216L860 288H600Z" />
          )}
          {id === "semeador" && (
            <text x="570" y="300" fontSize="55">
              {["🌰", "🐦", "🪨", "🌱 🌱 🌱"][step]}
            </text>
          )}
        </>
      )}
      {storm
        ? Array.from({ length: 30 }, (_, i) => (
            <path
              key={i}
              stroke="#fff"
              d={"M" + (460 + i * 19) + " " + ((i * 89) % 260) + "l-9 23"}
            />
          ))
        : id !== "barco" &&
          id !== "moeda" &&
          Array.from({ length: 41 }, (_, i) => {
            let x = 430 + i * 15,
              y = 235 + ((i * 47) % 100);
            return x > 584 && x < 890 && y < 295 ? null : (
              <g key={i}>
                <path
                  d={"M" + x + " " + y + "q-6 8 0 20q3 -12 12 -13"}
                  fill="#539941"
                />
                <Bloom
                  x={x}
                  y={y}
                  color={["#fff9e1", "#ffda4e", "#ff9280"][i % 3]}
                  s={0.23 + (i % 4) * 0.13}
                />
              </g>
            );
          })}
      {hero && <rect width="1000" height="330" fill="url(#mist)" />}
    </svg>
  );
}
