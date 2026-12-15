import React, { useState as state, useEffect as effect } from "react";
import { createRoot } from "react-dom/client";
import { get, set, del } from "idb-keyval";
import {
  House,
  BookOpen,
  Sprout,
  Puzzle,
  UserRound,
  Settings,
  Volume2,
  VolumeX,
  Play,
  ChevronRight,
  ArrowLeft,
  Flower2,
  Sun,
  Pause,
  RotateCcw,
  Lock,
  Check,
} from "lucide-react";
import "@fontsource-variable/nunito";
import "@fontsource/fredoka/latin-600.css";
import "./style.css";
import { Scene, Seed, Bloom } from "./art";
import stories from "./data/stories.json";
import { worlds, prayers, flowers, games } from "./data/extras.json";
import { profile, earn, move, page, dayIndex } from "./model";
import Game from "./games";
const tabs = ["Início", "Histórias", "Jardim", "Atividades", "Perfil"],
  icons = [House, BookOpen, Sprout, Puzzle, UserRound];
const voice = window.speechSynthesis;
function Listen({ text, opt }) {
  let [status, S] = state("");
  effect(
    () => () => {
      voice?.cancel();
    },
    [text],
  );
  function start() {
    voice?.cancel();
    if (!voice) return S("Voz indisponível");
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "pt-BR";
    const br = voice
      .getVoices()
      .filter((v) => /^pt[-_]BR/i.test(v.lang) && v.localService);
    if (br.length) u.voice = br[0];
    u.rate = opt.rate;
    u.onend = () => S("");
    u.onerror = (e) => {
      if (!["interrupted", "canceled"].includes(e.error))
        S("Verifique a voz pt-BR do aparelho");
    };
    voice.resume();
    voice.speak(u);
    S("Pausar");
  }
  return (
    <div className="row center">
      <button
        onClick={() => {
          if (status === "Pausar") {
            voice.pause();
            S("Continuar áudio");
          } else if (status === "Continuar áudio") {
            voice.resume();
            S("Pausar");
          } else start();
        }}
      >
        {status === "Pausar" ? <Pause /> : <Volume2 />}
        {status || "Ouvir"}
      </button>
      <button aria-label="Ouvir novamente" onClick={start}>
        <RotateCcw />
      </button>
    </div>
  );
}
let ctx;
function note(f) {
  if (!window.AudioContext) return;
  ctx ??= new AudioContext();
  const o = ctx.createOscillator(),
    g = ctx.createGain();
  o.frequency.value = f;
  g.gain.value = 0.038;
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1);
  o.connect(g).connect(ctx.destination);
  o.start();
  o.stop(ctx.currentTime + 1);
}
function SettingsPanel({ opt, change }) {
  return (
    <section>
      <h2>Acessibilidade</h2>
      {Object.entries({
        quiet: "Modo sensorial",
        still: "Reduzir movimento",
        music: "Música suave",
        fx: "Efeitos sonoros",
        contrast: "Alto contraste",
      }).map(([k, label]) => (
        <label key={k}>
          {label}
          <input
            type="checkbox"
            disabled={opt.quiet && ["music", "fx", "still"].includes(k)}
            checked={
              opt.quiet && ["music", "fx", "still"].includes(k)
                ? k === "still"
                : !!opt[k]
            }
            onChange={() => change({ [k]: !opt[k] })}
          />
        </label>
      ))}
      {Object.entries({
        rate: "Velocidade da voz",
        size: "Tamanho do texto",
      }).map(([k, label]) => (
        <label key={k}>
          {label}
          <select
            value={opt[k]}
            onChange={(e) => change({ [k]: +e.target.value })}
          >
            {(k === "rate" ? [0.65, 0.85, 1, 1.2] : [1, 1.15, 1.3]).map((v) => (
              <option key={v} value={v}>
                {v}×
              </option>
            ))}
          </select>
        </label>
      ))}
    </section>
  );
}
function Quiz({ s, win, opt }) {
  const [hint, H] = state(false);
  return (
    <>
      <h2>{s.question}</h2>
      <Listen opt={opt} text={s.question + " " + s.options.join(". ")} />
      {[0, 1, 2].map((i) => {
        const a = (i + s.id.length) % 3;
        return (
          <button
            className="wide"
            key={i}
            onClick={() => (a === 0 ? win() : H(true))}
          >
            {s.options[a]}
          </button>
        );
      })}
      <p role="status">
        {hint &&
          "Vamos pensar juntos? Você pode voltar à história e tentar de novo."}
      </p>
    </>
  );
}
function Garden({ p, save }) {
  let [chosen, C] = state(null);
  const tokens = Object.keys(p.slots);
  function title(t) {
    return t.startsWith("done")
      ? stories.find((s) => "done" + s.id === t)?.reward
      : t.startsWith("games")
        ? "Borboleta de " + games[+t.slice(5)]
        : "Brotinho da missão";
  }
  return (
    <>
      <h1>Meu jardim da fé</h1>
      <p aria-live="polite">
        {chosen
          ? title(chosen) + " • Toque em outro lugar para mover."
          : tokens.length
            ? "Escolha uma conquista para mudar de lugar."
            : "Seu terreno está pronto! Termine uma história para ganhar uma flor."}
      </p>
      <div className="garden">
        <Scene id="garden" />
        <div className="plots">
          {Array.from({ length: Math.max(30, tokens.length + 1) }, (_, i) => {
            let t = tokens.find((k) => p.slots[k] === i);
            return (
              <button
                key={i}
                disabled={!chosen && !t}
                aria-label={(t ? title(t) : "Plantar") + " posição " + (i + 1)}
                className={chosen && t === chosen ? "chosen" : ""}
                onClick={() => {
                  if (chosen) {
                    save(move(p, chosen, i));
                    C(null);
                  } else C(t);
                }}
              >
                {t?.startsWith("done") ? (
                  <svg viewBox="-20 -20 40 55">
                    <path
                      fill="#29753c"
                      d="M0 34Q-24 14 0 24Q22 12 0 34M-2 30V0H2V30"
                    />
                    <Bloom
                      color={
                        flowers[
                          stories.findIndex((s) => "done" + s.id === t) % 10
                        ]
                      }
                    />
                  </svg>
                ) : t ? (
                  t.startsWith("games") ? (
                    "🦋"
                  ) : (
                    "🌱"
                  )
                ) : chosen ? (
                  "+"
                ) : (
                  ""
                )}
              </button>
            );
          })}
        </div>
      </div>
      <section>
        {tokens.map((t) => (
          <p key={t}>{title(t)}</p>
        ))}
        <b>{tokens.length} conquistas</b>
      </section>
    </>
  );
}
const initial = () => ({
  profiles: [profile()],
  index: 0,
  opt: { size: 1, rate: 0.85, fx: true },
  start: dayIndex(),
});
function App({ data, error }) {
  const [db, D] = state(data),
    [route, R] = state(0),
    [s, T] = state(stories[0]),
    [step, P] = state(0),
    [game, G] = state(0),
    [prayer, A] = state(0),
    [fact, F] = state(false),
    [warn, W] = state(error),
    [name, N] = state(""),
    [gate, B] = state(""),
    [num, U] = state(12);
  let { profiles, index, opt } = db,
    p = profiles[index],
    day = dayIndex(),
    today = stories[Math.abs(day - db.start) % stories.length],
    daily = day % prayers.length;
  effect(() => {
    const timer = setInterval(() => {
      if (dayIndex() !== day) D((d) => ({ ...d }));
    }, 30000);
    return () => clearInterval(timer);
  }, [day]);
  const active =
    route === "read" || route === "reward"
      ? 1
      : route === "game"
        ? 3
        : route === "adult"
          ? 4
          : route;
  function update(changes) {
    const next = { ...db, ...changes };
    D(next);
    return set("garden", next).catch(() => W(true));
  }
  const save = (q) =>
    update({ profiles: profiles.map((x, i) => (i === index ? q : x)) });
  const change = (v) => update({ opt: { ...opt, ...v } });
  function go(r) {
    N("");
    R(r);
    F(false);
    B("");
    U(11 + Math.floor(Math.random() * 16));
    window.scrollTo(0, 0);
    requestAnimationFrame(() => document.querySelector("main")?.focus());
  }
  async function read(book, n = 0) {
    const scene = page(n, book.scenes.length);
    await save({ ...p, last: [book.id, scene] });
    T(book);
    P(scene);
    go("read");
  }
  async function finish() {
    await save({ ...earn(p, "done", s.id), last: null });
    go("reward");
  }
  function pray(i) {
    A(i);
    go("pray");
  }
  effect(() => {
    document.documentElement.style.fontSize = 16 * opt.size + "px";
    document.body.className =
      (opt.contrast ? "contrast " : "") +
      (opt.still || opt.quiet ? "still " : "") +
      (opt.quiet ? "quiet" : "");
    if (opt.music && !opt.quiet) {
      let i = 0;
      const timer = setInterval(() => {
        if (!document.hidden && !voice?.speaking)
          note([262, 330, 392, 494, 440, 392, 330, 294][i++ % 8]);
      }, 1500);
      return () => clearInterval(timer);
    }
  }, [opt]);
  const settings = <SettingsPanel opt={opt} change={change} />;
  const complete = p.done.length,
    mission = p.missions.includes(day),
    last = stories.find((x) => x.id === p.last?.[0]);
  const progress = (
    <>
      <div className="row">
        <h2>Minha jornada</h2>
        <b>
          {complete} de {stories.length} histórias
        </b>
      </div>
      <progress
        max={stories.length}
        value={complete}
        aria-label="Histórias concluídas"
      />
    </>
  );
  return (
    <div
      onClick={(e) => {
        if (e.target.closest("button") && opt.fx && !opt.quiet) note(587);
      }}
    >
      <header>
        <div className="row wrap">
          <button className="brand" onClick={() => go(0)}>
            <Sprout size={38} />
            Sementinhas<span>da Fé</span>
          </button>
          <div className="row">
            <button
              aria-label="Efeitos sonoros"
              aria-pressed={!!opt.fx && !opt.quiet}
              onClick={() =>
                opt.quiet ? go("settings") : change({ fx: !opt.fx })
              }
            >
              {opt.fx && !opt.quiet ? <Volume2 /> : <VolumeX />}
            </button>
            <button aria-label="Configurações" onClick={() => go("settings")}>
              <Settings />
            </button>
          </div>
        </div>
      </header>
      <main className="wrap" tabIndex="-1">
        {warn && (
          <p role="alert">
            Não foi possível salvar neste navegador. O progresso pode ser
            perdido.
          </p>
        )}
        {typeof route === "string" && (
          <button
            className="back"
            onClick={() =>
              go(
                route === "reward"
                  ? 1
                  : typeof active === "number"
                    ? active
                    : 0,
              )
            }
          >
            <ArrowLeft /> {tabs[active] || "Início"}
          </button>
        )}
        {route === 0 && (
          <>
            <div className="row greeting">
              <Seed />
              <div>
                <h1>Olá, {p.name === "Visitante" ? "amiguinho" : p.name}!</h1>
                <span>Vamos aprender com Jesus hoje?</span>
              </div>
              <button onClick={() => go(2)}>
                <Flower2 />
                {complete} {complete === 1 ? "flor" : "flores"}
              </button>
            </div>
            <div className="hero">
              <Scene hero id={today.art} />
              <div className="copy">
                <b className="tag">
                  <Sun size={19} /> Historinha do dia
                </b>
                <h1>{today.title}</h1>
                <button
                  className="primary"
                  onClick={() => read(today, last === today ? p.last[1] : 0)}
                >
                  <Play fill="currentColor" size={20} />
                  {last === today ? "Continuar" : "Começar história"}
                </button>
              </div>
            </div>
            {last && last !== today && (
              <button className="wide" onClick={() => read(last, p.last[1])}>
                Continuar • {last.title}
                <ChevronRight />
              </button>
            )}
            <h2 className="explore">Para hoje</h2>
            <div className="cards">
              {[
                [
                  "Missão de bondade",
                  mission ? "Concluída" : "Um gesto de carinho",
                  "💝",
                  () => go("mission"),
                ],
                ["Oração do dia", prayers[daily][0], "🙏", () => pray(daily)],
                [
                  "Meu jardim",
                  Object.keys(p.slots).length + " conquistas",
                  "🪴",
                  () => go(2),
                ],
              ].map(([title, sub, pic, click]) => (
                <button key={title} onClick={click}>
                  <i>{pic}</i>
                  <div>
                    {title}
                    <small>{sub}</small>
                  </div>
                  <ChevronRight />
                </button>
              ))}
            </div>
            <button className="journey" onClick={() => go(1)}>
              {progress}
            </button>
            <footer>Pequenas histórias, grandes ensinamentos.</footer>
          </>
        )}
        {route === 1 && (
          <>
            {progress}
            {worlds.map((w, i) => (
              <section key={w}>
                <b>Mundo {i + 1}</b>
                <h2>{w}</h2>
                {stories
                  .filter((x) => x.world === i)
                  .map((x) => (
                    <button
                      className="wide"
                      key={x.id}
                      onClick={() => read(x, last === x ? p.last[1] : 0)}
                    >
                      <Scene id={x.art} />
                      <div>
                        {x.title}
                        <small>
                          {x.age} anos • {x.value}
                        </small>
                      </div>
                      {p.done.includes(x.id) ? (
                        <Check aria-label="Concluída" />
                      ) : (
                        <ChevronRight />
                      )}
                    </button>
                  ))}
              </section>
            ))}
          </>
        )}
        {route === "read" && (
          <section className="reader">
            <h1>{s.title}</h1>
            <small>
              {s.ref} • {s.age} anos • {s.goal}
            </small>
            {step < s.scenes.length ? (
              <>
                <button
                  className="picture"
                  aria-label="Descobrir curiosidade"
                  onClick={() => F(!fact)}
                >
                  <Scene id={s.art} step={step} />
                  <span>?</span>
                </button>
                {fact && <p>{s.fact}</p>}
                <h2 aria-live="polite">{s.scenes[step]}</h2>
                <Listen key={step} text={s.scenes[step]} opt={opt} />
              </>
            ) : (
              <Quiz s={s} win={finish} opt={opt} />
            )}
            <div className="row">
              <button disabled={!step} onClick={() => read(s, step - 1)}>
                <ArrowLeft />
                Voltar
              </button>
              <b>
                {step + 1}/{s.scenes.length + 1}
              </b>
              {step < s.scenes.length && (
                <button className="primary" onClick={() => read(s, step + 1)}>
                  Avançar
                  <ChevronRight />
                </button>
              )}
            </div>
          </section>
        )}
        {route === "reward" && (
          <section className="center">
            <Seed mood={1} />
            <h1>Você cultivou a {s.reward}!</h1>
            <p>{s.reflection}</p>
            <Listen opt={opt} text={s.reflection + " " + s.mission} />
            <h2>Missão de bondade</h2>
            <p>{s.mission}</p>
            <button className="primary" onClick={() => go(2)}>
              Ver meu jardim
            </button>
          </section>
        )}
        {route === 2 && <Garden p={p} save={save} />}
        {route === "mission" && (
          <section className="center">
            <Seed mood={mission ? 1 : 0} />
            <h1>Missão de bondade</h1>
            <h2>{today.mission}</h2>
            <p>Faça se quiser, no seu tempo.</p>
            <Listen text={today.mission} opt={opt} />
            <button
              className="primary"
              onClick={() => (mission ? go(2) : save(earn(p, "missions", day)))}
            >
              {mission ? "Brotinho plantado! Ver jardim" : "Já fiz!"}
            </button>
          </section>
        )}
        {route === "pray" && (
          <>
            <section className="center">
              <i>{prayers[prayer][1]}</i>
              <h1>{prayers[prayer][0]}</h1>
              <h2>{prayers[prayer][2]}</h2>
              <Listen key={prayer} text={prayers[prayer][2]} opt={opt} />
            </section>
            <h2>Orações</h2>
            {prayers.map(([t, pic], i) => (
              <button key={t} className="wide" onClick={() => pray(i)}>
                {pic} {t}
              </button>
            ))}
          </>
        )}
        {route === 3 && (
          <>
            <h1>Atividades</h1>
            {games.map((g, i) => (
              <button
                className="wide"
                key={g}
                onClick={() => {
                  G(i);
                  go("game");
                }}
              >
                {["😊", "🃏", "🎨", "🧩", "📖", "🔗", "👤", "💛", "🔎"][i]} {g}
                {p.games.includes(i) ? <Check /> : <ChevronRight />}
              </button>
            ))}
            <button className="wide" onClick={() => pray(daily)}>
              🙏 Orações
            </button>
          </>
        )}
        {route === "game" && (
          <Game
            id={game}
            read={read}
            win={() => save(earn(p, "games", game))}
          />
        )}
        {route === "settings" && settings}
        {route === 4 && (
          <>
            <h1>Meu perfil</h1>
            <section>
              {profiles.map((x, i) => (
                <button
                  className="wide"
                  key={i}
                  onClick={() => update({ index: i })}
                >
                  <UserRound />
                  {x.name}
                  {i === index && <Check />}
                </button>
              ))}
              {progress}
            </section>
            {settings}
            <section>
              <h2>
                <Lock /> Área dos responsáveis
              </h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (+gate === num * 7) go("adult");
                  else B("");
                }}
              >
                <label>
                  Quanto é {num} × 7?
                  <input
                    type="number"
                    required
                    value={gate}
                    onChange={(e) => B(e.target.value)}
                  />
                </label>
                <button>Entrar</button>
              </form>
            </section>
          </>
        )}
        {route === "adult" && (
          <>
            <section>
              <h1>Responsáveis • {p.name}</h1>
              {progress}
              {stories
                .filter((x) => p.done.includes(x.id))
                .map((x) => (
                  <p key={x.id}>
                    {x.title} • {x.value}
                  </p>
                ))}
              <p>
                Atividades realizadas •{" "}
                {p.games.map((i) => games[i]).join(", ") || "Nenhuma"}
              </p>
              <p>Missões • {p.missions.length}</p>
              <p>
                Notificações desativadas. Este aplicativo não envia alertas.
              </p>
            </section>
            {settings}
            <section>
              <h2>Perfis neste dispositivo</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (name.trim()) {
                    update({
                      profiles: [...profiles, profile(name.trim())],
                      index: profiles.length,
                    });
                    N("");
                    go(4);
                  }
                }}
              >
                <label>
                  Apelido
                  <input
                    maxLength="15"
                    required
                    value={name}
                    onChange={(e) => N(e.target.value)}
                  />
                </label>
                <button>Criar perfil</button>
              </form>
              <button
                className="wide"
                onClick={() => {
                  if (confirm("Apagar o perfil atual e suas conquistas?")) {
                    update({
                      index: 0,
                      profiles:
                        profiles.length === 1
                          ? [profile()]
                          : profiles.filter((_, j) => j !== index),
                    });
                    go(4);
                  }
                }}
              >
                Apagar perfil atual
              </button>
              <button
                className="wide"
                onClick={async () => {
                  if (
                    confirm(
                      "Excluir todos os perfis, progresso e preferências?",
                    )
                  ) {
                    await del("garden");
                    location.reload();
                  }
                }}
              >
                Excluir todos os dados pessoais
              </button>
            </section>
          </>
        )}
      </main>
      <nav aria-label="Principal">
        <div>
          {tabs.map((t, i) => {
            const Icon = icons[i];
            return (
              <button
                key={t}
                aria-current={i === active ? "page" : undefined}
                onClick={() => go(i)}
              >
                <Icon />
                {t}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
const root = createRoot(document.querySelector("#root"));
get("garden")
  .then((data) => {
    let d = data || initial();
    if (!data)
      set("garden", d).catch(() =>
        root.render(<App key="error" data={d} error />),
      );
    root.render(<App data={d} />);
  })
  .catch(() => root.render(<App data={initial()} error />));
if (import.meta.env.PROD && "serviceWorker" in navigator)
  navigator.serviceWorker.register("/sw.js");
