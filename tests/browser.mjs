import clips from "../src/data/audio.json" with { type: "json" };
import { chromium } from "playwright";
import assert from "node:assert/strict";
process.env.PORT = "4176";
process.env.HOST = "127.0.0.1";
const server = process.env.URL ? null : (await import("../server.js")).default;
const b = await chromium.launch({ channel: "chrome" });
try {
  const p = await b.newPage({ viewport: { width: 375, height: 830 } });
  p.setDefaultTimeout(10000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto(process.env.URL || "http://127.0.0.1:4176");
  await p.waitForSelector(".hero");
  await p.evaluate(() => navigator.serviceWorker.ready);
  const click = (s) => p.getByText(s, { exact: true }).first().click();
  async function hearInstruction(path) {
    await click("Ouvir instruções");
    await p.waitForFunction(
      () => document.querySelector("audio").currentTime > 0.1,
    );
    assert.equal(
      await p.locator("audio").getAttribute("src"),
      "/audio/" + path + ".mp3",
    );
    await click("Pausar");
    await click("Continuar áudio");
    await p.getByLabel("Ouvir novamente").click();
  }
  await click("Mapa");
  await p.locator(".stage.current").click();
  await click("Ouvir");
  await p.waitForFunction(
    () => document.querySelector("audio").currentTime > 0.1,
  );
  await click("Pausar");
  await click("Continuar áudio");
  await p.getByLabel("Ouvir novamente").click();
  for (let i = 0; i < 3; i++) await p.locator(".action").nth(i).click();
  await click("Avançar");
  await p.getByText("2/5", { exact: true }).waitFor();
  await p.reload();
  await click("Continuar");
  await p.getByText("2/5", { exact: true }).waitFor();
  for (let i = 0; i < 3; i++) {
    await p.getByText(i + 2 + "/5", { exact: true }).waitFor();
    if (i === 0) await p.getByLabel("Arbusto 2").click();
    if (i === 1)
      for (let n = 0; n < 3; n++) await p.locator(".action").nth(n).click();
    if (i === 2) {
      await p.locator(".action").click();
      await p.locator(".destinationSpot").click();
    }
    await p.locator(".success").waitFor();
    await click("Avançar");
  }
  await click("Foi dormir");
  await p.getByText(/pensar juntos/).waitFor();
  await click("Foi procurar a ovelha");
  await p.getByText("Jogar desafio", { exact: false }).click();
  for (let i = 0; i < 3; i++)
    await p
      .getByLabel(/^ovelha /)
      .filter({ visible: true })
      .nth(i)
      .click();
  await p.getByLabel("3 de 3 estrelas").waitFor();
  await click("Ver meu jardim");
  await p.locator(".plots button:enabled").first().click();
  await p.locator(".plots button").nth(3).click();
  await p.waitForFunction(async () => {
    const db = await new Promise((resolve) => {
      const r = indexedDB.open("keyval-store");
      r.onsuccess = () => resolve(r.result);
    });
    const r = db.transaction("keyval").objectStore("keyval").get("garden");
    return new Promise(
      (resolve) =>
        (r.onsuccess = () => {
          db.close();
          resolve(r.result.profiles[0].slots.doneovelha === 3);
        }),
    );
  });
  await p.context().setOffline(true);
  // Exercise the service worker with every narration, including range requests.
  const broken = await p.evaluate(async (paths) => {
    const context = new OfflineAudioContext(1, 1, 44100);
    const failures = [];
    for (const path of paths) {
      try {
        const response = await fetch(path);
        const track = await context.decodeAudioData(
          await response.arrayBuffer(),
        );
        if (
          track.duration < 1 ||
          track.duration > 30 ||
          !track.getChannelData(0).some((v) => Math.abs(v) > 0.05)
        )
          failures.push(path);
      } catch {
        failures.push(path);
      }
    }
    const range = await fetch(paths[0], { headers: { Range: "bytes=0-31" } });
    if (range.status !== 206 || (await range.arrayBuffer()).byteLength !== 32)
      failures.push("range");
    return failures;
  }, Object.values(clips));
  assert.deepEqual(broken, []);

  await p.reload();
  await click("Jogar fase");
  await click("Ouvir");
  await p.waitForFunction(
    () => document.querySelector("audio").currentTime > 0.1,
  );
  await click("Mapa");
  await click("Jardim");
  await p.locator(".plots button").nth(3).click();
  await click("Atividades");
  for (let id = 0; id < 9; id++) {
    await p.locator(".arcade button").nth(id).click();
    await hearInstruction("jogo-" + id + "-0");
    if (id !== 0) {
      await click("Desafio");
      await hearInstruction("jogo-" + id + "-" + (id >= 5 ? 1 : 0));
    }
    await p.locator("nav").getByText("Atividades").click();
  }
  await p.getByText("Quebra-cabeça").click();
  for (let i of [1, 3, 0, 2]) await p.locator(".puzzle button").nth(i).click();
  await click("Brincar de novo");
  await click("Perfil");
  const answer = await p
    .locator("label")
    .filter({ hasText: "Quanto" })
    .innerText();
  await p
    .locator("input[type=number]")
    .fill(String(Number(answer.match(/\d+/)[0]) * 7));
  await click("Entrar");
  await p.locator("input[maxlength]").fill("Sol");
  await click("Criar perfil");
  await click("Início");
  await p.getByText("Olá, Sol!").waitFor();
  assert.equal(await p.locator(".score").innerText(), "0");
  assert.deepEqual(errors, []);
  console.log(
    "OK • leitura, retomada, pergunta, jardim, modo offline, jogo e perfis",
  );
} finally {
  await b.close();
  server?.close();
}
