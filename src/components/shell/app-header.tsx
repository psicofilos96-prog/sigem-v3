import Link from "next/link";

export function AppHeader() {
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex w-full max-w-5xl items-center gap-3 px-4 py-3">
        <Link
          href="/"
          className="rounded-md text-lg font-semibold text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          SIGEM
        </Link>
        <span className="hidden text-sm text-muted-foreground sm:inline">
          Secretaria Municipal de Educação de Itaperuna
        </span>
      </div>
    </header>
  );
}
