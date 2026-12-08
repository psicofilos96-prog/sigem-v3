"use client";

import { ErrorState } from "@/components/states";
import { Button } from "@/components/ui/button";

export default function ErrorPage({
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <ErrorState
      action={
        <Button type="button" variant="outline" onClick={() => retry()}>
          Tentar novamente
        </Button>
      }
    />
  );
}
