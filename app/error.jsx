"use client";

import { useEffect } from "react";
import Button from "@/components/ui/Button";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container-page py-32 text-center">
      <p className="font-mono text-sm text-bad">Error</p>
      <h1 className="mt-3 font-display text-3xl font-medium text-ink dark:text-ink-light">
        Something went wrong
      </h1>
      <p className="mt-3 text-ink-dim dark:text-ink-lightDim">
        An unexpected error occurred while loading this page.
      </p>
      <div className="mt-7">
        <Button onClick={reset}>Try again</Button>
      </div>
    </div>
  );
}
