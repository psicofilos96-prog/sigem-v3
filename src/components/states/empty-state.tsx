import type { ReactNode } from "react";

type EmptyStateProps = {
  title: string;
  description?: string;
  action?: ReactNode;
  headingLevel?: "h1" | "h2";
};

export function EmptyState({
  title,
  description,
  action,
  headingLevel = "h2",
}: EmptyStateProps) {
  const Heading = headingLevel;
  return (
    <section className="flex flex-col items-start gap-2 rounded-lg border border-dashed border-border p-6">
      <Heading className="text-lg font-semibold text-foreground">
        {title}
      </Heading>
      {description ? (
        <p className="text-sm text-muted-foreground">{description}</p>
      ) : null}
      {action ? <div className="pt-2">{action}</div> : null}
    </section>
  );
}
