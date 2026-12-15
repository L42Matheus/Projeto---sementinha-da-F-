import test from "node:test";
import assert from "node:assert/strict";
import { profile, earn, move, page, dayIndex } from "../src/model.js";
import stories from "../src/data/stories.json" with { type: "json" };
test("catálogo com referências, perguntas e identificadores únicos", () => {
  assert.ok(stories.length >= 10);
  assert.equal(new Set(stories.map((x) => x.id)).size, stories.length);
  for (const x of stories) {
    assert.equal(x.options.length, 3);
    assert.ok(x.scenes.length && x.reward && x.ref && x.question);
  }
});
test("releituras preservam conquistas e progresso", () => {
  let p = profile();
  for (let s of stories) p = earn(p, "done", s.id);
  assert.equal(p.done.length, stories.length);
  assert.equal(earn(p, "done", "ovelha"), p);
  assert.equal(profile().done.length, 0);
});
test("troca de lugar preserva duas recompensas", () => {
  const p = earn(earn(profile(), "done", "ovelha"), "games", 2);
  assert.deepEqual(move(p, "games2", 0).slots, { games2: 0, doneovelha: 1 });
  assert.equal(p.slots.games2, 1);
});
test("limites da leitura incluem a pergunta", () => {
  assert.equal(page(-1, 4), 0);
  assert.equal(page(8, 4), 4);
});
test("uma missão por dia local", () => {
  const d = dayIndex(new Date(2026, 11, 15, 23));
  assert.equal(dayIndex(new Date(2026, 11, 16)), d + 1);
  const p = earn(profile(), "missions", d);
  assert.equal(earn(p, "missions", d), p);
});
