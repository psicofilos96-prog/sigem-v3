import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SIGEM",
  description:
    "Sistema Integrado de Gestão Escolar Municipal — Secretaria Municipal de Educação de Itaperuna/RJ",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
