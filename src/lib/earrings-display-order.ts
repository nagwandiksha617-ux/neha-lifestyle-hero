// Presentation only: oxidised silver styles, gold pearl designs, then other styles.
// Keep similar long-drop and chain-jhumka pairs next to one another.
const earringDisplayIds = [
  "blue-stone-oxidised-silver-jhumka-earrings",
  "ruby-red-oxidised-silver-long-jhumka-earrings",
  "emerald-green-oxidised-silver-long-jhumka-earrings",
  "antique-silver-gold-tone-chain-jhumka-earrings",
  "brass-round-motif-chain-jhumka-earrings",
  "brass-lotus-floral-drop-earrings",
  "emerald-green-stone-gold-pearl-jhumka-earrings",
  "peacock-design-pink-green-gold-jhumka-earrings",
  "traditional-green-red-stone-gold-pearl-long-earrings",
  "brass-floral-hoop-jhumka-earrings",
];

const ranks = new Map(earringDisplayIds.map((id, index) => [id, index]));

export function orderEarringsForDisplay<T extends { id: string }>(items: readonly T[]): T[] {
  return [...items].sort((a, b) =>
    (ranks.get(a.id) ?? earringDisplayIds.length) - (ranks.get(b.id) ?? earringDisplayIds.length),
  );
}