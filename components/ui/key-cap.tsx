export function KeyCap({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="inline-flex h-6 min-w-6 items-center justify-center rounded-key border border-stroke bg-layer px-1.5 font-sans text-mono font-semibold shadow-key">
      {children}
    </kbd>
  );
}
