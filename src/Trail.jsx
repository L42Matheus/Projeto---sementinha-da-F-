import React, { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Check, Map } from "lucide-react";
import { Seed, Scene } from "./art";
import { medals } from "./model";
import quests from "./data/quests.json";
import books from "./data/stories.json";
import { worlds } from "./data/extras.json";
export const prizes = ["🌳", "🐦", "🌈", "🏡", "🪺"];
export const prizeNames = [
  "Árvore do amor",
  "Passarinho da bondade",
  "Arco-íris da paz",
  "Casa da esperança",
  "Ninho do acolhimento",
];
export function Stars({ p, s }) {
  const earned = medals(p, s);
  return (
    <span
      className="stars"
      aria-label={earned.filter(Boolean).length + " de 3 estrelas"}
    >
      {earned.map((on, i) => (
        <Star
          key={i}
          size={22}
          fill={on ? "#ffca33" : "#fff"}
          stroke={on ? "#a86108" : "#87837c"}
        />
      ))}
    </span>
  );
}
export function Trail({ p, next, read, start }) {
  const [w, W] = useState(start);
  const stages = books.filter((s) => s.world === w);
  const done = stages.every((s) => p.done.includes(s.id));
  const count = books.flatMap((s) => medals(p, s)).filter(Boolean).length;
  return (
    <div className="trail">
      <div className="row">
        <h1>Mapa da aventura</h1>
        <b className="tag">
          ⭐ {count}/{books.length * 3}
        </b>
      </div>
      <div className="worlds">
        {worlds.map((name, i) => (
          <button key={name} aria-pressed={w === i} onClick={() => W(i)}>
            <span>{["🌿", "🌻", "🌊", "🌷", "✨"][i]}</span>Mundo {i + 1}
          </button>
        ))}
      </div>
      <div className={"meadow zone" + w}>
        <h2>{worlds[w]}</h2>
        <div className="path">
          <svg
            className="road"
            viewBox="0 0 320 390"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M80 65 C80 135 240 122 240 195 S80 250 80 325"
              fill="none"
              stroke="#fff7ce"
              strokeWidth="34"
            />
            <path
              d="M80 65 C80 135 240 122 240 195 S80 250 80 325"
              fill="none"
              stroke="#eab574"
              strokeWidth="5"
              strokeDasharray="4 11"
              strokeLinecap="round"
            />
          </svg>
          <div className="guide">
            <Seed mood={done ? 1 : 0} />
          </div>
          <div className="plants" aria-hidden="true">
            🌷🌳
          </div>
          {stages.map((s, i) => (
            <button
              className={
                "stage " +
                (s === next ? "current " : "") +
                (p.done.includes(s.id) ? "cleared" : "")
              }
              key={s.id}
              onClick={() => read(s, p.last?.[0] === s.id ? p.last[1] : 0)}
            >
              <span className="island">
                <span className="symbol" aria-hidden="true">
                  {[
                    "🐑",
                    "🧒🏽",
                    "🔔",
                    "🩹",
                    "🍞",
                    "🌳",
                    "⛵",
                    "🏡",
                    "🌱",
                    "🪨",
                    "🪙",
                    "🐦",
                  ][books.indexOf(s)] || "📖"}
                </span>
                <b>
                  {p.done.includes(s.id) ? (
                    <Check size={18} />
                  ) : (
                    books.indexOf(s) + 1
                  )}
                </b>
              </span>
              <span className="stageName">{s.title}</span>
              <Stars p={p} s={s} />
            </button>
          ))}
          {stages.length === 2 && (
            <div className="stage trophy">
              {prizes[w]}
              <small>{prizeNames[w]}</small>
            </div>
          )}
        </div>
        <div className="destination">
          {prizes[w]}{" "}
          {done
            ? prizeNames[w] + " no jardim!"
            : "Complete este mundo e ganhe " + prizeNames[w] + "."}
        </div>
      </div>
      <p>
        Ganhe estrelas respondendo à pergunta, encontrando as sementes e
        vencendo o desafio de cada fase.
      </p>
    </div>
  );
}
export function Challenge({ s, win, back }) {
  const [prompt, target, ...others] = quests[s.id] || quests.semeador;
  const label = others.pop();
  const n = s.id === "paes" ? 5 : 3;
  const [items] = useState(() => {
    let deck = Array(n)
      .fill(target)
      .concat(others.slice(0, 9 - n));
    while (deck.length < 9) deck.push(others[0]);
    for (let i = deck.length - 1; i > 0; i--) {
      let j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck;
  });
  const [found, F] = useState([]),
    [hint, H] = useState("");
  return (
    <section className="center">
      <Seed />
      <h2>{prompt}</h2>
      <b>
        {target} {found.length} de {n}
      </b>
      <div className="hunt">
        {items.map((item, i) => (
          <button
            key={i}
            aria-label={(item === target ? label : item) + " " + (i + 1)}
            disabled={found.includes(i)}
            onClick={() => {
              if (item !== target) {
                H("Procure mais um igual a " + target);
                return;
              }
              F([...found, i]);
              H("Você achou!");
              if (found.length + 1 === n) win();
            }}
          >
            {found.includes(i) ? "⭐" : item}
          </button>
        ))}
      </div>
      <p role="status">{hint}</p>
      <button onClick={back}>Voltar à conquista</button>
    </section>
  );
}
export function Discovery({ s, p, step, catchSeed }) {
  const found = p.seeds?.[s.id] || [];
  const got = found.includes(step);
  const [x, y] = [
    [18, 24],
    [79, 75],
    [23, 76],
    [72, 19],
  ][(step + books.indexOf(s)) % 4];
  return (
    <>
      <div className="picture">
        <Scene id={s.art} step={step} />
        <button
          className="hiddenSeed"
          disabled={got}
          aria-label={got ? "Semente encontrada" : "Colher semente"}
          onClick={catchSeed}
          style={{ left: x + "%", top: y + "%" }}
        >
          {got ? "✓" : "🌱"}
        </button>
      </div>
      <div className="row task" aria-live="polite">
        {got ? "Você encontrou!" : "Toque no brotinho da cena."}
        <b>
          🌱 {found.length}/{s.scenes.length}
        </b>
      </div>
      {got && step === 0 && <small>{s.fact}</small>}
    </>
  );
}
