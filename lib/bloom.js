// A soft five-lobed bloom (the frangipani's outline, rounded), as a CSS polygon in pixels.
export function lobes(x, y, R, turn = 0, w, h, depth = 0.1, n = 72) {
  if (R <= 0.5) return `polygon(${x}px ${y}px, ${x}px ${y}px, ${x}px ${y}px)`;
  const a0 = (turn * Math.PI) / 180, pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const r = R * (1 + depth * Math.cos(5 * (a - a0)));
    pts.push(`${(x + Math.cos(a) * r).toFixed(1)}px ${(y + Math.sin(a) * r).toFixed(1)}px`);
  }
  return `polygon(${pts.join(',')})`;
}
