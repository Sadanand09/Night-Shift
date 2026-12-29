/** Stand-ins for a tester's screen. Only the design system page uses them. */
export function SampleSignIn() {
  return (
    <div aria-hidden className="p-4.5 pb-3.5 text-screen-ink">
      <p className="font-serif text-screen-title font-light">Sign in</p>
      <div className="mt-2.5 h-8.5 rounded-key border border-screen-line bg-paper-bright" />
      <div className="mt-3 flex gap-2">
        <div className="h-8.5 flex-1 rounded-key border border-screen-line bg-paper-bright" />
        <div className="h-8.5 w-24 rounded-key bg-screen-action outline-2 outline-offset-3 outline-skeptic outline-dashed" />
      </div>
      <p className="mt-2.5 -mr-1 ml-auto w-fit rounded-tag bg-skeptic px-1.75 py-0.5 font-mono text-mono font-medium text-ink-amber">
        act: click Sign in
      </p>
    </div>
  );
}

export function SampleCart() {
  return (
    <div aria-hidden className="flex h-full flex-col justify-between p-2.5 pt-3">
      <div className="h-2 w-15 rounded-pill bg-screen-bar" />
      <div className="h-8 rounded-key border border-screen-line bg-paper-bright" />
    </div>
  );
}
