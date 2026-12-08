import Link from "next/link";
import { EmptyState } from "@/components/states";

export default function NotFound() {
  return (
    <EmptyState
      headingLevel="h1"
      title="Página não encontrada"
      description="O endereço acessado não existe."
      action={
        <Link
          href="/"
          className="text-sm text-primary underline underline-offset-4"
        >
          Voltar ao início
        </Link>
      }
    />
  );
}
