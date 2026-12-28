/**
 * Wraps an Avatar with a bottom-right presence dot (online / offline).
 */
export function AvatarWithOnlineIndicator({ isOnline, children, dotClassName = "", onClick }) {
  return (
    <div className="relative inline-flex shrink-0" onClick={onClick} role={onClick ? "button" : undefined} tabIndex={onClick ? 0 : undefined}>
      {children}
      <span
        className={`pointer-events-none absolute bottom-0 right-0 z-10 size-[11px] rounded-full border-2 border-[var(--surface)] ${isOnline ? "bg-success" : "bg-surface-tertiary"} ${dotClassName}`}
        aria-hidden
      />
      <span className="sr-only">{isOnline ? "Online" : "Offline"}</span>
    </div>
  );
}
