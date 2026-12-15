import React, { useState, useRef, useEffect } from "react";
import { RotateCcw, Lightbulb, Check, Volume2, Pause } from "lucide-react";
import { stages } from "./stage";
import { Seed } from "./art";
import { Landscape, Sprite } from "./PlayArt";
import instructions from "./data/scenes.json";
import clips from "./data/audio.json";
import Listen from "./Listen";
import "./play.css";

function placement(a) {
  return { left: a.x + "%", top: a.y + "%", width: a.size + "%" };
}
function Prop({ a }) {
  return (
    <div className="prop" style={placement(a)}>
      <Sprite art={a.art} />
    </div>
  );
}
function outcome(key, a, i, n, done) {
  const v = (x, y, size = a.size, art = a.art) => ({ x, y, size, art });
  switch (key) {
    case "criancas1":
      return v(i ? 86 : 14, 53);
    case "pastor0":
      return i ? v(60, 39, 22) : v(48, 62, 27, "open");
    case "pastor2":
      return i ? v(82 - i * 18, 54 + i * 4, 16) : a;
    case "viajante1":
      return v(108, 41);
    case "paes0":
      return v(a.x, 74, 17);
    case "paes1":
      return v(17 + i * 11, 91, 10);
    case "zaqueu2":
      return i ? v(52, 68, 22) : a;
    case "barco1":
    case "casa2":
      return v(a.x, 15, 19);
    case "barco2":
      return i === 2 ? v(50, 43, 22, "jesus") : a;
    case "barco3":
      return i ? v(a.x, 75, 7) : a;
    case "semeador1":
      return v(a.x, 71);
    case "semeador2":
      return v(a.x, 74, 15, "kernel");
    case "casa0":
      return v(50, [60, 45, 32][i], 30);
    default:
      return a;
  }
}
function landed(key, a, b, index) {
  const shift = (x, y, size = a.size, art = a.art) => ({ x, y, size, art });
  switch (key) {
    case "ovelha3":
      return shift(63, 62);
    case "criancas0":
      return shift(62 + index * 27, 66, 17);
    case "criancas3":
      return shift(b.x, 35, 12);
    case "pastor3":
      return shift(63 + index * 19, 61, 15);
    case "viajante2":
      return shift(78, 63, 13);
    case "paes2":
      return shift(b.x, 72, 12);
    case "paes3":
      return shift(74 + index * 7, 50, 10);
    case "zaqueu3":
      return shift(71 + index * 9, 72, 9);
    case "filho3":
      return shift(65, 62);
    case "semeador0":
      return shift(b.x, 65, 18, "plant");
    default:
      return shift(b.x, b.y);
  }
}
export default function Play({ s, step, opt, collect, earned }) {
  const game = stages[s.id][step],
    key = s.id + step;
  const [task, success] = instructions[s.id][step];
  const [hit, H] = useState([]),
    [miss, M] = useState([]),
    [selected, S] = useState(null),
    [hint, B] = useState(""),
    [drag, D] = useState(null),
    [lit, L] = useState(false);
  const [reading, R] = useState(false);
  const alreadyHad = useRef(earned);
  const area = useRef(null),
    pointer = useRef(null),
    speaker = useRef(null),
    names = useRef(null);
  useEffect(() => {
    const tip = speaker.current,
      name = names.current;
    return () => {
      tip?.pause();
      name?.pause();
    };
  }, []);
  function announce(name) {
    if (
      !opt.fx ||
      opt.quiet ||
      !names.current ||
      document.querySelector(".narration audio:not([hidden])")?.paused === false
    )
      return;
    const audio = names.current;
    speaker.current.pause();
    audio.src = clips["Meu nome é " + name + "!"];
    audio.playbackRate = opt.rate;
    audio.play().catch(() => {});
  }
  const { things, targets = [], mode } = game;
  const n = hit.length,
    total = game.goal ?? (mode === "find" ? 1 : things.length),
    done = n === total;
  const isMove = mode === "move",
    repeats = mode === "repeat";
  const waiting = (i) =>
    !done && !miss.includes(i) && (repeats || !hit.includes(i));
  const targetFree = (j) =>
    targets.length === 1 || !hit.some((pair) => pair.to === j);
  const next =
    mode === "find"
      ? game.correct
      : repeats
        ? 0
        : things.findIndex((_, i) =>
            isMove ? !hit.some((pair) => pair.from === i) : waiting(i),
          );
  function reset() {
    H([]);
    M([]);
    S(null);
    B("");
    L(false);
    D(null);
    pointer.current = null;
  }
  function add(value, msg = "") {
    if (done) return;
    H([...hit, value]);
    B(msg);
    S(null);
    L(false);
    if (n + 1 === total) {
      speaker.current.pause();
      collect();
    }
  }
  function pick(i) {
    if (isMove) {
      S(i === selected ? null : i);
      B("");
      return;
    }
    if (mode === "find" && game.correct !== i) {
      M([...miss, i]);
      B(
        game.reveal ? "Vamos procurar em outro lugar?" : "Tente o outro lugar.",
      );
      return;
    }
    if (mode === "steps" && i !== n) {
      L(true);
      B("Primeiro, toque no número " + (n + 1) + ".");
      return;
    }
    if (game.names) announce(game.names[i]);
    add(i, game.names?.[i] ? "Meu nome é " + game.names[i] + "!" : "");
  }
  function drop(i, j) {
    if (i == null) {
      B("Escolha o que você quer levar primeiro.");
      L(true);
      return;
    }
    if (!targetFree(j) || hit.some((pair) => pair.from === i)) return;
    add({ from: i, to: j });
  }
  function down(e, i) {
    if (!isMove || !e.isPrimary || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointer.current = { i, x: e.clientX, y: e.clientY, moved: false };
  }
  function move(e) {
    const p = pointer.current;
    if (!p || !e.isPrimary) return;
    if (!p.moved && Math.hypot(e.clientX - p.x, e.clientY - p.y) < 7) return;
    p.moved = true;
    const r = area.current.getBoundingClientRect();
    D({
      i: p.i,
      x: (100 * (e.clientX - r.left)) / r.width,
      y: (100 * (e.clientY - r.top)) / r.height,
    });
  }
  const ignore = useRef(false);
  function up(e) {
    const p = pointer.current;
    if (!p || !e.isPrimary) return;
    pointer.current = null;
    D(null);
    if (!p.moved) return;
    ignore.current = true;
    const idx = [...area.current.querySelectorAll(".destinationSpot")].find(
      (el) => {
        const r = el.getBoundingClientRect();
        return (
          !el.disabled &&
          e.clientX >= r.left - 6 &&
          e.clientX <= r.right + 6 &&
          e.clientY >= r.top - 6 &&
          e.clientY <= r.bottom + 6
        );
      },
    );
    if (idx) drop(p.i, Number(idx.dataset.to));
    else {
      S(p.i);
      B("Agora toque no destino destacado.");
    }
  }
  const moving = drag?.i ?? selected;
  const message = done
    ? success
    : hint || (moving !== null ? "Agora toque no destino destacado." : task);
  const decor = game.decor?.(n, done, hit) || [];
  function explain() {
    const a = speaker.current;
    if (!a.paused) {
      a.pause();
      return;
    }
    for (const other of document.querySelectorAll("audio"))
      if (other !== a) other.pause();
    a.playbackRate = opt.rate;
    a.play().catch(() => B(task));
  }
  return (
    <div className="playGrid">
      <div
        className={"playField " + key}
        ref={area}
        role="group"
        aria-label={task}
      >
        <Landscape id={s.id} step={step} n={n} done={done} />
        {[...(game.extra || []), ...decor].map((a, i) => (
          <Prop key={i} a={a} />
        ))}
        {targets.map((a, j) => (
          <button
            className={
              "piece destinationSpot " +
              (moving !== null && targetFree(j) ? "lit" : "")
            }
            key={j}
            data-to={j}
            style={placement(a)}
            onClick={() => drop(selected, j)}
            disabled={done || !targetFree(j)}
            aria-label={a.label}
          >
            <Sprite art={a.art} happy={done} />
          </button>
        ))}
        {things.map((a, i) => {
          const pair = isMove && hit.find((h) => h.from === i);
          const used =
            pair || (!isMove && hit.includes(i) && (!repeats || done));
          const wrong = miss.includes(i);
          const current =
            drag?.i === i
              ? { ...a, x: drag.x, y: drag.y }
              : pair
                ? landed(key, a, targets[pair.to], i)
                : wrong && game.empty
                  ? { ...a, art: game.empty, size: 12 }
                  : used && game.reveal
                    ? { ...a, art: game.reveal, size: 22 }
                    : used
                      ? outcome(key, a, i, n, done)
                      : a;
          const focus = (lit && next === i) || selected === i;
          const number =
            mode === "steps" && !used
              ? i + 1
              : game.names && used
                ? game.names[i]
                : used && key === "ovelha0"
                  ? hit.indexOf(i) + 1
                  : null;
          return (
            <button
              key={"thing" + i}
              data-item={i}
              className={[
                "piece",
                "action",
                focus ? "lit" : "",
                isMove ? "movable" : "",
                used ? "resolved" : "",
                used && ["prints", "buoy", "branch"].includes(a.art)
                  ? "faded"
                  : "",
                wrong ? "missed" : "",
                drag?.i === i ? "dragging" : "",
              ].join(" ")}
              aria-label={
                (mode === "steps" ? i + 1 + ". " : "") +
                a.label +
                (game.names && used ? " " + game.names[i] : "")
              }
              style={placement(current)}
              disabled={done || !!used || wrong}
              onPointerDown={(e) => {
                ignore.current = false;
                down(e, i);
              }}
              onPointerMove={move}
              onPointerUp={up}
              onPointerCancel={() => {
                pointer.current = null;
                D(null);
              }}
              onClick={(e) => {
                if (ignore.current && e.detail) {
                  ignore.current = false;
                  return;
                }
                pick(i);
              }}
            >
              <Sprite
                key={repeats ? n : 0}
                art={current.art}
                happy={!!used && !wrong}
              />
              {number && <span className="pieceTag">{number}</span>}
              {!number &&
                used &&
                mode !== "steps" &&
                !isMove &&
                !game.reveal &&
                !["casa0", "viajante1", "barco3"].includes(key) && (
                  <span className="tick">
                    <Check size={15} />
                  </span>
                )}
            </button>
          );
        })}
      </div>
      <div className="playSide">
        <h2>{s.scenes[step]}</h2>
        <Listen text={s.scenes[step]} opt={opt} />
        <div className={"missionBox " + (done ? "success" : "")}>
          <div className="missionTop">
            <Seed mood={done ? 1 : 0} />
            <b>
              {done
                ? alreadyHad.current
                  ? "Muito bem!"
                  : "Conseguiu!"
                : "Sua vez!"}
            </b>
            <span>{done ? "🌱 Semente" : n + " / " + total}</span>
          </div>
          <p aria-live="polite">{message}</p>
          <div className="missionButtons">
            {game.names && <audio ref={names} />}
            <audio
              ref={speaker}
              src={clips[task]}
              preload="auto"
              onPlay={() => R(true)}
              onPause={() => R(false)}
              onEnded={() => R(false)}
            />
            {done ? (
              <button onClick={reset}>
                <RotateCcw size={18} />
                Jogar de novo
              </button>
            ) : (
              <>
                <button onClick={explain}>
                  {reading ? <Pause size={18} /> : <Volume2 size={18} />}
                  {reading ? "Pausar dica" : "Ouvir dica"}
                </button>
                <button
                  onClick={() => {
                    L(true);
                    B(moving !== null ? "Toque no destino destacado." : task);
                  }}
                >
                  <Lightbulb size={18} />
                  Pista
                </button>
              </>
            )}
          </div>
        </div>
        <details>
          <summary>Curiosidade</summary>
          <p>{s.fact}</p>
        </details>
      </div>
    </div>
  );
}
