import { chromium } from "playwright";
import assert from "node:assert/strict";
import { stages } from "../src/stage.js";
import books from "../src/data/stories.json" with { type: "json" };
process.env.PORT = "4187";
process.env.HOST = "127.0.0.1";
const server = process.env.URL ? null : (await import("../server.js")).default;
const b = await chromium.launch({ channel: "chrome" });
try {
  const p = await b.newPage({ viewport: { width: 375, height: 812 } });
  p.setDefaultTimeout(12000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto(process.env.URL || "http://127.0.0.1:4187");
  await p.locator(".hero").waitFor();
  await p.evaluate(() => navigator.serviceWorker.ready);
  await p.context().setOffline(true);
  const click = (s) => p.getByText(s, { exact: true }).first().click();
  for (const s of books) {
    await p.locator("nav").getByText("Mapa").click();
    await p.locator(".worlds button").nth(s.world).click();
    await p.locator(".stage").filter({ hasText: s.title }).click();
    for (const [i, g] of stages[s.id].entries()) {
      const board = p.locator(".playField");
      await board.waitFor();
      await p.getByText(s.scenes[i], { exact: true }).waitFor();
      assert.equal(
        await p.locator(".missionButtons audio").last().getAttribute("src"),
        "/audio/cena-" + s.id + "-" + i + ".mp3",
      );
      assert.ok(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      const things = p.locator(".action"),
        targets = p.locator(".destinationSpot");
      if (s.id === "pastor" && i === 1) {
        await click("Ouvir dica");
        await p.waitForFunction(
          () =>
            document.querySelector(".missionButtons audio[src]").currentTime >
            0.05,
        );
        await click("Pausar dica");
        await click("Pista");
        await p.locator(".piece.lit").press("Enter");
        await p.waitForFunction(
          () =>
            document.querySelector('audio[src*="cena-nome"]').currentTime >
            0.05,
        );
        await things.nth(1).press("Enter");
        await things.nth(2).press("Enter");
        await p.locator(".success").waitFor();
        assert.deepEqual(await p.locator(".pieceTag").allTextContents(), [
          "Mel",
          "Floquinho",
          "Lua",
        ]);
        if (process.env.SHOTS)
          await p.screenshot({ path: process.env.SHOTS + "/names.png" });
        await click("Jogar de novo");
      }
      if (process.env.SHOTS) {
        await board.screenshot({
          path: process.env.SHOTS + "/" + s.id + i + ".png",
        });
        if (s.id === "pastor" && i === 1) {
          await p.screenshot({ path: process.env.SHOTS + "/mobile.png" });
          await p.setViewportSize({ width: 1280, height: 800 });
          await p.screenshot({ path: process.env.SHOTS + "/desktop.png" });
          await p.setViewportSize({ width: 375, height: 812 });
        }
      }
      if (g.mode === "find") {
        await things.nth((g.correct + 1) % g.things.length).click();
        await things.nth(g.correct).click();
      } else if (g.mode === "move") {
        for (let j = 0; j < g.things.length; j++) {
          const src = things.nth(j),
            dest = targets.nth(j % g.targets.length);
          if (j === 0) await src.dragTo(dest);
          else {
            await src.click();
            await dest.click();
          }
        }
      } else {
        if (g.mode === "steps") {
          await things.nth(1).click();
          await p.locator(".lit").waitFor();
        }
        for (let j = 0; j < (g.goal || g.things.length); j++)
          await things.nth(g.goal ? 0 : j).click();
      }
      await p.locator(".success").waitFor();
      if (process.env.SHOTS) {
        await p.waitForTimeout(620);
        await board.screenshot({
          path: process.env.SHOTS + "/end-" + s.id + i + ".png",
        });
      }
      await p.locator(".controls .primary").waitFor();
      await click("Avançar");
    }
    await click(s.options[0]);
    await click("Ver meu jardim");
    console.log(s.title, "OK");
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
  server?.close();
}
