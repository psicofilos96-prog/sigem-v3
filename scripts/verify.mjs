// Checagem local única: tipagem, lint, formatação, testes e build, em sequência.
// Para na primeira etapa que falhar e devolve código de saída diferente de zero.
import { spawnSync } from "node:child_process";

const steps = [
  ["Tipos de rotas (next typegen)", "npx", ["next", "typegen"]],
  ["Tipagem (tsc)", "npx", ["tsc", "--noEmit"]],
  ["Lint (eslint)", "npx", ["eslint", "--max-warnings=0", "."]],
  ["Formatação (prettier)", "npx", ["prettier", "--check", "."]],
  ["Testes (vitest)", "npx", ["vitest", "run"]],
  ["Build (next build)", "npx", ["next", "build"]],
];

for (const [label, command, args] of steps) {
  console.log(`\n▶ ${label}`);
  const result = spawnSync(command, args, { stdio: "inherit" });
  if (result.status !== 0) {
    console.error(`\n✖ Falhou: ${label}`);
    process.exit(result.status ?? 1);
  }
  console.log(`✔ ${label}`);
}

console.log("\n✔ verify concluído sem erros");
