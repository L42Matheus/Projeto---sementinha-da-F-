import React, { useState, useEffect, useRef } from "react";
import { Pause, Volume2, RotateCcw } from "lucide-react";
import clips from "./data/audio.json";

export function speaking() {
  return (
    !!window.speechSynthesis?.speaking ||
    [...document.querySelectorAll("audio")].some((a) => !a.paused)
  );
}
export default function Listen({ text, opt, label = "Ouvir" }) {
  const [status, setStatus] = useState("Ouvir");
  const audio = useRef(null);
  const src = clips[text];
  useEffect(() => {
    const player = audio.current;
    setStatus("Ouvir");
    return () => {
      player?.pause();
      if (!src) window.speechSynthesis?.cancel();
    };
  }, [text]);
  function play(restart = false) {
    const player = audio.current;
    const voice = window.speechSynthesis;
    const pause = !restart && status === "Pausar";
    if (src) {
      if (pause) {
        player.pause();
        setStatus("Continuar áudio");
        return;
      }
      for (const other of document.querySelectorAll("audio"))
        if (other !== player) other.pause();
      if (restart) player.currentTime = 0;
      player.preservesPitch = true;
      player.playbackRate = opt.rate;
      player.play().catch((e) => {
        if (e.name !== "AbortError") setStatus("Tentar ouvir novamente");
      });
    } else {
      if (!voice) return setStatus("Voz indisponível");
      if (pause) {
        voice.pause();
        setStatus("Continuar áudio");
        return;
      }
      if (!restart && status === "Continuar áudio") voice.resume();
      else {
        voice.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = "pt-BR";
        u.rate = opt.rate;
        u.onend = () => setStatus("Ouvir");
        u.onerror = () => setStatus("Tentar ouvir novamente");
        voice.resume();
        voice.speak(u);
      }
    }
    setStatus("Pausar");
  }
  return (
    <div className="row center narration">
      {src && (
        <audio
          key={src}
          ref={audio}
          src={src}
          preload="auto"
          onPause={(e) => {
            if (!e.currentTarget.ended) setStatus("Continuar áudio");
          }}
          onEnded={() => setStatus("Ouvir")}
        />
      )}
      <button onClick={() => play()}>
        {status === "Pausar" ? <Pause /> : <Volume2 />}
        {status === "Ouvir" ? label : status}
      </button>
      <button aria-label="Ouvir novamente" onClick={() => play(true)}>
        <RotateCcw />
      </button>
      <small className="voice-credit">Narração gerada por IA</small>
    </div>
  );
}
