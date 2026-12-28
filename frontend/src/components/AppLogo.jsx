export const APP_NAME = "ZestIz";

export function AppLogo({ className = "", size = 32, alt = APP_NAME }) {
  return (
    <span
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      style={{ width: size, height: size }}
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[10px] border border-white/10 bg-[#080808] ${className}`}
    >
      <img src="/zestiz-icon.png" alt="" className="size-full object-contain" draggable="false" />
    </span>
  );
}
