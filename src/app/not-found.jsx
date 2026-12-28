import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="text-base font-semibold text-brand">404</p>
      <h1 className="text-3xl font-bold tracking-tight text-white">
        Page not found
      </h1>
      <p className="max-w-md text-base text-white/60">
        The page you are looking for does not exist.
      </p>
      <Link
        href="/"
        className="mt-4 rounded-full bg-brand px-6 py-3 font-semibold text-white transition hover:bg-brand/90"
      >
        Back to Home
      </Link>
    </div>
  );
}
