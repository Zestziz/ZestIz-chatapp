import { MessageCircleIcon } from "lucide-react";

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
      <MessageCircleIcon className="size-[58%]" strokeWidth={1.8} aria-hidden />
    </span>
  );
}
