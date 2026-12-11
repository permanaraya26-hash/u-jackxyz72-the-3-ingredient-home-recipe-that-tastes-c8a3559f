// The 3-Ingredient Home Recipe That Tastes Expensive — make.fun entry.
// Writes one recipe line to /output/entry.txt. Deterministic, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

// The line is composed from its three moves so each part stays auditable:
// the char (the elevating trick), the braise (the three cheap ingredients
// meeting), and the payoff (the fine-dining result).
const parts: readonly string[] = [
  "Char cabbage wedges cut-side down 4 min till black-laced",
  "cover-braise 12 min in white miso + butter + a splash of water",
  "glossy, steakhouse-rich, pennies.",
];

function composeLine(moves: readonly string[]): string {
  const [char, braise, payoff] = moves;
  return `${char}, ${braise}: ${payoff}`;
}

function assertGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 160 || text.trim().length === 0) {
    throw new Error(`entry line fails gate: ${chars} chars`);
  }
}

const line = composeLine(parts);
assertGate(line);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
