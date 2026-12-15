// Positions and widths are percentages of the illustrated play area.
const item = (art, x, y, size, label, after) => ({
  art,
  x,
  y,
  size,
  label,
  after,
});
const actor = (art, x, y, size = 23) => item(art, x, y, size);
const trio = (art, label, y = 69, size = 19) =>
  [19, 50, 81].map((x, i) => item(art, x, y, size, label + " " + (i + 1)));
const sheep = (x, y, i) => item("sheep" + i, x, y, 19, "Ovelha " + (i + 1));
const spots = [
  [18, 69],
  [50, 61],
  [82, 69],
];
const flock = () => spots.map(([x, y], i) => sheep(x, y, i));
const kids = () =>
  ["rose", "blue", "gold"].map((a, i) =>
    item(a, spots[i][0], 62, 22, "Criança " + (i + 1)),
  );

const pastor = actor("pastor", 78, 46, 32);
const home = actor("home", 82, 40, 26);
const road = [
  [29, 78],
  [49, 60],
  [70, 44],
];
const moves = (things, targets) => ({ mode: "move", things, targets });
const follow = (kind, path = road, marker = "prints") => ({
  mode: "steps",
  things: path.map(([x, y], i) => item(marker, x, y, 14, "Passo " + (i + 1))),
  decor: (n) => [
    actor(kind, ...[[11, 58], ...path][n], kind === "boat" ? 24 : 19),
  ],
});
const steps = (...things) => ({ mode: "steps", things });
const repeat = (thing, n, decor) => ({
  mode: "repeat",
  things: [thing],
  goal: n,
  decor,
});
const choose = (correct, ...things) => ({ mode: "find", things, correct });
const all = (things, decor) => ({ mode: "all", things, decor });
const shift = (a, x, y, size = a.size) => ({ ...a, x, y, size });
const sky = () => trio("cloud", "Nuvem", 22, 22);
const shelter = actor("fence", 73, 64, 44);
const basket = item("basket", 81, 56, 29, "Cesto");

const bread = () => trio("bread", "Pão", 79, 15);
const tools = () => [
  item("rock", 18, 72, 22, "Pedra"),
  item("thorn", 52, 60, 22, "Espinhos"),
  item("rock", 82, 73, 19, "Pedra pequena"),
];
const gate = item("gate", 48, 62, 27, "Porteira", "open");
const animalNames = ["Mel", "Floquinho", "Lua"];
export { animalNames };
export const stages = {
  ovelha: [
    all(flock(), () => [actor("pastor", 50, 30, 18)]),
    {
      ...choose(1, ...trio("bush", "Arbusto", 65, 28)),
      reveal: "sheep0",
      empty: "bloom",
    },
    { ...follow("pastor"), extra: [actor("bush", 87, 42, 24)] },
    moves([sheep(20, 72, 0)], [{ ...pastor, label: "Pastor" }]),
  ],
  criancas: [
    moves(
      kids()
        .slice(0, 2)
        .map((a, i) => shift(a, 14 + i * 28, 70, 20)),
      [item("jesus", 78, 49, 32, "Jesus")],
    ),
    all(
      [
        item("man", 35, 52, 25, "Amigo à esquerda"),
        item("sage", 65, 52, 25, "Amigo à direita"),
      ],
      () => [actor("jesus", 50, 29, 17), actor("rose", 49, 79, 14)],
    ),
    all([item("jesus", 50, 44, 31, "Jesus")], (n) => [
      actor("blue", n ? 35 : 12, 68, 19),
      actor("rose", n ? 65 : 88, 68, 19),
    ]),
    moves(trio("heart", "Coração", 19, 13), kids()),
  ],
  pastor: [
    {
      ...steps(gate, item("pastor", 19, 52, 27, "Pastor")),
      extra: [actor("rail", 75, 62, 30), actor("sheep2", 79, 44, 15)],
    },
    {
      ...all(flock(), () => [
        actor("pastor", 50, 20, 17),
        actor("rail", 18, 43, 29),
        actor("rail", 82, 43, 29),
      ]),
      names: animalNames,
    },
    {
      ...steps(
        item("pastor", 83, 45, 28, "Pastor"),
        ...flock().map((a, i) => shift(a, 53 - i * 20, 72, 15)),
      ),
    },
    moves(
      [sheep(15, 38, 1), sheep(24, 78, 2)],
      [{ ...shelter, label: "Cercado" }],
    ),
  ],
  viajante: [
    choose(
      1,
      item("man", 20, 56, 25, "Homem em pé"),
      item("injured", 51, 69, 29, "Viajante ferido"),
      item("sage", 81, 52, 25, "Pessoa em pé"),
    ),
    all(
      [
        item("man", 22, 45, 22, "Primeiro viajante"),
        item("sage", 58, 43, 23, "Segundo viajante"),
      ],
      () => [actor("injured", 69, 80, 24)],
    ),
    {
      ...moves(
        [item("bandage", 24, 74, 20, "Curativo")],
        [item("injured", 73, 66, 34, "Viajante")],
      ),
      extra: [actor("sage", 29, 36, 23)],
    },
    { ...follow("sage"), extra: [home] },
  ],
  paes: [
    all(kids(), () => [actor("jesus", 50, 25, 16)]),
    all(
      [
        ...[12, 31, 50, 69, 88].map((x, i) =>
          item("bread", x, 71, 15, "Pão " + (i + 1)),
        ),
        item("fish", 25, 36, 17, "Peixe azul"),
        item("fish", 75, 36, 17, "Peixe pequeno"),
      ],
      () => [actor("gold", 50, 32, 21)],
    ),
    moves(trio("bread", "Pão", 20, 16), kids()),
    moves(
      bread().map((a, i) => shift(a, 14 + i * 20, 74, 15)),
      [basket],
    ),
  ],
  zaqueu: [
    {
      ...choose(
        2,
        ...kids().map((a, i) => ({
          ...a,
          art: ["man", "sage", "blue"][i],
          size: 26,
          label: "Pessoa " + (i + 1),
        })),
      ),
      reveal: "zac",
      empty: "heart",
    },
    {
      ...follow(
        "zac",
        [
          [33, 74],
          [52, 51],
          [64, 25],
        ],
        "branch",
      ),
      extra: [actor("tree", 55, 46, 54)],
    },
    {
      ...steps(
        item("jesus", 26, 56, 28, "Jesus"),
        item("zac", 73, 27, 18, "Zaqueu"),
      ),
      extra: [actor("tree", 74, 49, 55)],
    },
    {
      ...moves(
        trio("coin", "Moeda", 70, 14).map((a, i) => shift(a, 12 + i * 19, 73)),
        [item("blue", 80, 55, 25, "Família")],
      ),
      extra: [actor("zac", 32, 34, 21)],
    },
  ],
  barco: [
    follow(
      "boat",
      [
        [34, 53],
        [56, 76],
        [82, 54],
      ],
      "buoy",
    ),
    all(sky(), () => [actor("boat", 50, 66, 40)]),
    {
      ...steps(
        item("blue", 30, 48, 18, "Primeiro amigo"),
        item("gold", 69, 48, 18, "Segundo amigo"),
        item("sleep", 50, 48, 18, "Jesus"),
      ),
      extra: [actor("hull", 50, 59, 59)],
    },
    {
      ...steps(
        item("jesus", 50, 38, 25, "Jesus"),
        item("wave", 17, 78, 23, "Onda à esquerda"),
        item("wave", 82, 78, 23, "Onda à direita"),
      ),
      extra: [actor("hull", 50, 53, 42)],
    },
  ],
  filho: [
    { ...follow("blue"), extra: [home] },
    repeat(item("purse", 68, 70, 26, "Bolsa"), 3, (n) => [
      actor(n === 3 ? "sad" : "blue", 29, 51, 29),
      ...Array.from({ length: 3 - n }, (_, i) =>
        actor("coin", 52 + i * 15, 33, 11),
      ),
    ]),
    {
      ...choose(
        0,
        item("home", 18, 39, 26, "Casa"),
        item("tree", 81, 39, 26, "Árvore"),
      ),
      decor: (n, done) => [actor("blue", done ? 30 : 50, 70, 20)],
    },
    {
      ...moves(
        [item("blue", 19, 66, 22, "Filho")],
        [item("father", 76, 54, 30, "Pai")],
      ),
      extra: [actor("home", 84, 28, 19)],
    },
  ],
  semeador: [
    moves(trio("kernel", "Semente", 27, 13), trio("soil", "Buraco", 73, 21)),
    all(trio("bird", "Pássaro", 26, 20), (_, done, hit) =>
      [19, 50, 81].flatMap((x, i) =>
        hit.includes(i) ? [] : [actor("kernel", x, 76, 10)],
      ),
    ),
    all(tools()),
    repeat(item("can", 23, 50, 29, "Regador"), 3, (n) => [
      actor(
        ["soil", "plant", "plant", "fruit"][n],
        66,
        [81, 72, 61, 48][n],
        [25, 19, 33, 52][n],
      ),
    ]),
  ],
  casa: [
    steps(
      item("base", 20, 70, 21, "Base"),
      item("wall", 50, 69, 23, "Paredes"),
      item("roof", 80, 66, 23, "Telhado"),
    ),
    {
      ...choose(
        1,
        item("sand", 23, 72, 32, "Areia"),
        item("rock", 76, 72, 33, "Rocha"),
      ),
      decor: (n, done) => [actor("home", done ? 76 : 50, done ? 46 : 28, 24)],
    },
    all(sky(), (n, done) => [
      actor("sand", 50, 82, 47),
      actor(done ? "fallen" : "home", 50, done ? 72 : 60, 31),
    ]),
    repeat(item("wind", 21, 33, 24, "Vento"), 3, (n) => [
      actor("rock", 66, 79, 43),
      actor("home", 66, 49, 35),
      ...Array.from({ length: n }, (_, i) =>
        actor("wind", 27 + i * 9, 56 + i * 9, 15),
      ),
    ]),
  ],
};
