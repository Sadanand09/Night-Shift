/** A crew member talking. `typing` shows the blinking caret. */
export function SpeechBubble({
  typing,
  children,
}: {
  typing?: boolean;
  children: React.ReactNode;
}) {
  return (
    <p className="glass w-fit max-w-full rounded-control rounded-bl-tag px-3.5 py-1.75 font-serif text-speech">
      {children}
      {typing && (
        <span
          aria-hidden
          className="ml-0.5 animate-caret border-r-2 border-amber"
        />
      )}
    </p>
  );
}
