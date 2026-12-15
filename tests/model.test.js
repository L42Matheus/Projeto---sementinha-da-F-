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

import { collect, medals, award } from "../src/model.js";
import clips from "../src/data/audio.json" with { type: "json" };
import extras from "../src/data/extras.json" with { type: "json" };
import { statSync } from "node:fs";
test("estrelas e prêmio de mundo sem duplicação", () => {
  const s = stories[0];
  let p = profile();
  for (const i of [0, 0, 1, 2, 3]) p = collect(p, s, i);
  assert.deepEqual(medals(p, s), [false, true, false]);
  for (const x of stories.filter((x) => x.world === 0))
    p = award(p, x, stories);
  assert.deepEqual(award(p, s, stories).worlds, [0]);
  assert.deepEqual(medals({ ...p, bonus: [s.id] }, s), [true, true, true]);
});
test("catálogo narrado completo na ordem das opções", () => {
  const lines = extras.prayers.map((x) => x[2]);
  for (const s of stories)
    lines.push(
      ...s.scenes,
      s.mission,
      s.reflection + " " + s.mission,
      s.question +
        " " +
        s.options.map((_, i) => s.options[(s.id.length + i) % 3]).join(". ") +
        ".",
    );
  for (const line of lines)
    assert.ok(
      clips[line] && statSync("public" + clips[line]).size > 3000,
      line,
    );
});
import instructions from "../src/data/instructions.json" with { type: "json" };
import quests from "../src/data/quests.json" with { type: "json" };
test("todas as atividades e desafios têm instruções gravadas", () => {
  assert.equal(instructions.length, extras.games.length);
  for (const [id, lines] of instructions.entries()) {
    assert.equal(lines.length, id >= 5 ? 2 : 1);
    for (const line of lines)
      assert.ok(statSync("public" + clips[line]).size > 3000);
  }
  for (const s of stories)
    assert.ok(statSync("public" + clips[quests[s.id][0]]).size > 3000);
});

import { stages, animalNames } from "../src/stage.js";
import scenes from "../src/data/scenes.json" with { type: "json" };
test("há uma tarefa narrada por cena e as três ovelhas têm voz", () => {
  for (const book of stories) {
    const tasks = stages[book.id];
    assert.equal(tasks.length, book.scenes.length);
    for (const [i, t] of tasks.entries()) {
      assert.ok(t.things.every((a) => a.label && a.art));
      if (t.mode === "move")
        assert.ok(
          t.targets.length === 1 || t.targets.length >= t.things.length,
        );
      if (t.mode === "find") assert.ok(t.things[t.correct]);
      const [task, success] = scenes[book.id][i];
      assert.ok(success && statSync("public" + clips[task]).size > 3000);
    }
  }
  for (const name of animalNames)
    assert.ok(
      statSync("public" + clips["Meu nome é " + name + "!"]).size > 3000,
    );
});
