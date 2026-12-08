import axe from "axe-core";

/**
 * Roda o axe-core sobre um elemento renderizado e devolve as violações
 * em formato legível. Regras WCAG 2.0/2.1/2.2 A e AA.
 * Contraste de cor é desligado porque o jsdom não calcula estilos;
 * contraste fica registrado como pendência em docs/STATUS.md.
 */
export async function axeViolations(container: Element) {
  const result = await axe.run(container, {
    runOnly: {
      type: "tag",
      values: [
        "wcag2a",
        "wcag2aa",
        "wcag21a",
        "wcag21aa",
        "wcag22aa",
        "best-practice",
      ],
    },
    rules: { "color-contrast": { enabled: false }, region: { enabled: false } },
  });
  return result.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.length})`);
}
