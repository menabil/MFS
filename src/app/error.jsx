"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function ErrorBoundary({ error, reset }) {
  useEffect(() => {
    console.error("Application Error:", error);
  }, [error]);

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="text-base font-semibold text-red-500">Error</p>
      <h1 className="text-3xl font-bold tracking-tight text-white">
        Something went wrong
      </h1>
      <p className="max-w-md text-base text-white/60">
        An unexpected error occurred. You can try reloading the page.
      </p>
      <div className="mt-4 flex flex-wrap justify-center gap-4">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-full bg-brand px-6 py-3 font-semibold text-white transition hover:bg-brand/90"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="rounded-full border border-white/20 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
