export default function Loading() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand border-t-transparent" />
      <p className="text-sm font-medium text-white/60">Loading content...</p>
    </div>
  );
}
