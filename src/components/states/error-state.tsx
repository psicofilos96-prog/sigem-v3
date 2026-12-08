import type { ReactNode } from "react";

type ErrorStateProps = {
  title?: string;
  description?: string;
  action?: ReactNode;
};

export function ErrorState({
  title = "Algo deu errado",
  description = "Não foi possível carregar esta tela. Tente novamente.",
  action,
}: ErrorStateProps) {
  return (
    <section
      role="alert"
      className="flex flex-col items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/5 p-6"
    >
      <h2 className="text-lg font-semibold text-destructive">{title}</h2>
      <p className="text-sm text-foreground">{description}</p>
      {action ? <div className="pt-2">{action}</div> : null}
    </section>
  );
}
