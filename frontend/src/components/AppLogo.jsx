export const APP_NAME = "ZestIz";

export function AppLogo({ className = "", size = 32, alt = APP_NAME }) {
  return (
    <span
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      style={{ width: size, height: size }}
      className={`inline-flex shrink-0 items-center justify-center rounded-[10px] bg-accent text-accent-foreground ${className}`}
    >
      <svg className="size-[68%]" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M25.8 14.9a10 10 0 0 1-10 10c-1.6 0-3.1-.36-4.45-1.03L6 25l1.15-4.7a9.95 9.95 0 0 1-1.35-5.4 10 10 0 1 1 20 0Z" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round" />
        <path d="m16 7.8 1.38 3.53 3.52 1.37-3.52 1.38L16 17.6l-1.38-3.52-3.52-1.38 3.52-1.37L16 7.8Z" fill="#D7FF62" />
        <circle cx="22.8" cy="20.5" r="1.1" fill="#D7FF62" />
      </svg>
    </span>
  );
}
