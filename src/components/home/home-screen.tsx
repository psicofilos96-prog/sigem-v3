import { EmptyState } from "@/components/states";

export function HomeScreen() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold text-foreground">Início</h1>
      <EmptyState
        title="Próxima ação"
        description="Nenhuma ação pendente. Os módulos do SIGEM aparecerão aqui quando forem liberados."
      />
    </div>
  );
}
