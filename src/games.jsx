import React, { useState } from "react";
import { games, feelings } from "./data/extras.json";
import stories from "./data/stories.json";
import Listen from "./Listen";
import instructions from "./data/instructions.json";
import { Seed, Scene } from "./art";
export default function Game({ id, read, win, opt }) {
  const [level, L] = useState(0),
    [round, R] = useState(0);
  return (
    <section className="center">
      <h1>{games[id]}</h1>
      {id !== 0 && (
        <div className="row center">
          {["Fácil", "Desafio"].map((l, i) => (
            <button key={l} aria-pressed={level === i} onClick={() => L(i)}>
              {l}
            </button>
          ))}
        </div>
      )}
      <Round
        key={level + "-" + round}
        {...{ id, level, read, win, opt }}
        reset={() => R(round + 1)}
      />
    </section>
  );
}
function Round({ id, level, read, win, reset, opt }) {
  const text = instructions[id][level] ?? instructions[id][0];
  const narration = <Listen text={text} opt={opt} label="Ouvir instruções" />;
  const [picked, P] = useState([]),
    [result, S] = useState(false),
    [hint, H] = useState(""),
    [color, C] = useState("#ff7c66"),
    [paint, A] = useState({}),
    [sel, F] = useState(null);
  const n = level ? 4 : 3;
  const [deck] = useState(() =>
    Array.from({ length: n * 2 }, (_, i) => i % n).sort(
      () => Math.random() - 0.5,
    ),
  );
  function finish() {
    win();
    S(true);
  }
  function retry() {
    H("Vamos tentar outra vez?");
  }
  if (result && id !== 0)
    return (
      <>
        <Seed mood={1} />
        <h2>Uma borboleta para o seu jardim!</h2>
        <button onClick={reset}>Brincar de novo</button>
      </>
    );
  if (id === 0)
    return (
      <>
        <h2>{text}</h2>
        {narration}
        <div className="choices">
          {feelings.map(([t, , m], i) => (
            <button
              key={i}
              aria-pressed={sel === i}
              onClick={() => {
                F(i);
                if (!result) finish();
              }}
            >
              <Seed mood={m} />
              {t}
            </button>
          ))}
        </div>
        {sel !== null && (
          <>
            <p>
              {feelings[sel][1]} Tudo bem sentir isso. Você pode falar sobre
              isso com alguém de confiança.
            </p>
            <button onClick={() => read(stories[feelings[sel][3]])}>
              Ler {stories[feelings[sel][3]].title}
            </button>
          </>
        )}
      </>
    );
  const book = stories[level ? 6 : 0];
  const [q, ...answers] =
    {
      5: level
        ? [
            "🌱 O que ajuda a planta a crescer?",
            "💧 Água",
            "🧸 Urso",
            "🧵 Linha",
          ]
        : ["🐑 Quem cuida da ovelha?", "Pastor", "Pescador", "Padeiro"],
      6: level
        ? [
            "Subi na árvore para ver Jesus. Quem sou eu?",
            "Zaqueu",
            "O viajante",
            "O pastor",
          ]
        : [
            "Acalmei o vento no lago. Quem sou eu?",
            "Jesus",
            "Zaqueu",
            "O semeador",
          ],
      7: level
        ? [
            "Um colega ficou de fora da roda. O que fazer?",
            "Convidar para entrar",
            "Virar de costas",
            "Esconder a bola",
          ]
        : [
            "Como cuidar dos brinquedos?",
            "Guardar depois de usar",
            "Deixar na chuva",
            "Pisar neles",
          ],
      8: level
        ? ["O que o menino repartiu com Jesus?", "🍞 🐟", "🍇 🍎", "🥛 🍯"]
        : ["Qual é a ovelhinha?", "🐑", "🐕", "🐈"],
    }[id] || [];
  return (
    <>
      {id <= 4 && (
        <>
          <p>{text}</p>
          {narration}
        </>
      )}
      {id === 1 && (
        <>
          <div className="choices">
            {deck.map((v, i) => (
              <button
                key={i}
                disabled={picked.includes(i) || sel === i}
                onClick={() => {
                  if (sel === null) {
                    F(i);
                    H("");
                    return;
                  }
                  if (deck[sel] === v) {
                    P([...picked, i, sel]);
                    if (picked.length + 2 === deck.length) finish();
                    F(null);
                  } else {
                    retry();
                    F(i);
                  }
                }}
              >
                {picked.includes(i) || sel === i
                  ? ["🐑", "🌱", "🦋", "🌻"][v]
                  : "? " + (i + 1)}
              </button>
            ))}
          </div>
        </>
      )}
      {id === 2 && (
        <>
          {["#ff7c66", "#8869c6", "#77bf44", "#5baadd"].map((c, i) => (
            <button
              key={c}
              aria-label={["Coral", "Roxo", "Verde", "Azul"][i]}
              aria-pressed={c === color}
              style={{ background: c }}
              onClick={() => C(c)}
            >
              {color === c ? "✓" : " "}
            </button>
          ))}
          <div className="paint">
            {Array.from({ length: n * 2 }, (_, i) => (
              <button
                key={i}
                aria-label={"Pétala " + (i + 1)}
                style={{
                  background: paint[i] || "white",
                  transform:
                    "rotate(" + (i * 180) / n + "deg) translateY(-70px)",
                }}
                onClick={() => A({ ...paint, [i]: color })}
              />
            ))}
          </div>
          <button disabled={Object.keys(paint).length < n * 2} onClick={finish}>
            Finalizar
          </button>
        </>
      )}
      {id === 3 && (
        <>
          <div className="puzzle">
            {[0, 1, 2, 3].map((i) => (
              <button
                disabled={picked.includes(i)}
                key={i}
                onClick={() => {
                  let v = [2, 0, 3, 1][i];
                  if (v !== picked.length) return retry();
                  H("");
                  P([...picked, i]);
                  if (picked.length === 3) finish();
                }}
              >
                <Scene id={book.art} />
              </button>
            ))}
          </div>
          <div className="assembled">
            <Scene id={book.art} />
            {[0, 1, 2, 3].map(
              (i) =>
                i >= picked.length && (
                  <span
                    key={i}
                    style={{
                      left: (i % 2) * 50 + "%",
                      top: Math.floor(i / 2) * 50 + "%",
                    }}
                  >
                    {i + 1}
                  </span>
                ),
            )}
          </div>
        </>
      )}
      {id === 4 && (
        <>
          {[2, 0, 3, 1].map((i) => (
            <button
              className="wide"
              disabled={picked.includes(i)}
              key={i}
              onClick={() => {
                if (i !== picked.length) return retry();
                H("");
                P([...picked, i]);
                if (i === 3) finish();
              }}
            >
              {book.scenes[i]}
            </button>
          ))}
        </>
      )}
      {q && (
        <>
          <h2>{q}</h2>
          {narration}
          {[1, 2, 0].slice(level ? 0 : 1).map((i) => (
            <button
              className="wide"
              key={i}
              onClick={() => (i ? retry() : finish())}
            >
              {answers[i]}
            </button>
          ))}
        </>
      )}
      <p role="status">{hint}</p>
      <button onClick={reset}>Recomeçar</button>
    </>
  );
}
