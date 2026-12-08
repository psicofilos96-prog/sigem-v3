// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import HomePage from "@/app/page";
import NotFound from "@/app/not-found";
import { HomeScreen } from "@/components/home/home-screen";
import { AppShell } from "@/components/shell/app-shell";
import { EmptyState, ErrorState, LoadingState } from "@/components/states";
import { Button } from "@/components/ui/button";
import { axeViolations } from "@/test/axe";

afterEach(cleanup);

describe("acessibilidade da tela inicial", () => {
  it("casca + tela inicial não têm violações", async () => {
    const { container, getByRole } = render(
      <AppShell>
        <HomePage />
      </AppShell>,
    );
    expect(getByRole("banner")).toBeTruthy();
    expect(getByRole("main")).toBeTruthy();
    expect(getByRole("heading", { level: 1, name: "Início" })).toBeTruthy();
    expect(
      getByRole("heading", { level: 2, name: "Próxima ação" }),
    ).toBeTruthy();
    expect(
      getByRole("link", { name: "Pular para o conteúdo" }).getAttribute("href"),
    ).toBe("#conteudo");
    expect(await axeViolations(container)).toEqual([]);
  });
});

describe("acessibilidade dos componentes base", () => {
  it.each([
    ["Button", <Button key="b">Salvar</Button>],
    [
      "Button outline desabilitado",
      <Button key="b" variant="outline" disabled>
        Salvar
      </Button>,
    ],
    ["LoadingState", <LoadingState key="l" />],
    [
      "EmptyState",
      <EmptyState key="e" title="Nada aqui" description="Sem registros." />,
    ],
    [
      "ErrorState",
      <ErrorState key="r" action={<Button>Tentar novamente</Button>} />,
    ],
    ["HomeScreen", <HomeScreen key="h" />],
    ["NotFound", <NotFound key="n" />],
  ])("%s não tem violações", async (_, element) => {
    const { container } = render(<main>{element}</main>);
    expect(await axeViolations(container)).toEqual([]);
  });

  it("LoadingState é anunciado como status", () => {
    const { getByRole } = render(<LoadingState />);
    expect(getByRole("status").textContent).toContain("Carregando");
  });

  it("ErrorState é anunciado como alerta", () => {
    const { getByRole } = render(<ErrorState />);
    expect(getByRole("alert")).toBeTruthy();
  });
});
