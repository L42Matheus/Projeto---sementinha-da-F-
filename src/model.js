export function profile(name = "Visitante") {
  return { name, done: [], games: [], missions: [], slots: {}, last: null };
}
export function earn(p, key, id) {
  if (p[key].includes(id)) return p;
  const token = key + id;
  let position = 0;
  while (Object.values(p.slots).includes(position)) position++;
  return {
    ...p,
    [key]: [...p[key], id],
    slots: { ...p.slots, [token]: position },
  };
}
export function move(p, key, n) {
  let slots = { ...p.slots },
    other = Object.keys(slots).find((k) => slots[k] === n);
  if (other) slots[other] = slots[key];
  slots[key] = n;
  return { ...p, slots };
}
export function page(step, count) {
  return Math.min(count, Math.max(0, step));
}
export function dayIndex(date = new Date()) {
  return (
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000
  );
}
