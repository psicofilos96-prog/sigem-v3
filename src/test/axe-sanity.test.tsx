// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { axeViolations } from "./axe";

afterEach(cleanup);

it("o verificador acusa violações reais (controle negativo)", async () => {
  const { container } = render(
    <main>
      <button type="button" />
    </main>,
  );
  expect(await axeViolations(container)).toContainEqual(
    expect.stringMatching(/^button-name/),
  );
});
