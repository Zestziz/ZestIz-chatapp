import { APP_NAME, AppLogo } from "../AppLogo"
import { ThemePresetPicker }from "../ThemePresetPicker"
import { ThemeToggle } from "../ThemeToggle"
import { WallpaperPicker } from "../WallpaperPicker"

function AuthHeader() {
  return (
    <header className="relative z-10 flex shrink-0 items-center gap-3 border-b border-border bg-surface px-4 py-3 sm:px-6">
        <div className="flex min-w-0 flex-1 items-center gap-3">
        <AppLogo size={32} className="rounded-[8px]" alt="" />

        <div className="min-w-0">
          <p className="truncate text-sm font-semibold leading-tight tracking-[-0.02em]">{APP_NAME}</p>
          <p className="mt-0.5 truncate text-[11px] text-muted">Messages for your people</p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1 rounded-[9px] border border-border bg-background p-0.5">
        <WallpaperPicker />

        <ThemePresetPicker />

        <ThemeToggle />
      </div>

    </header>
  )
}

export default AuthHeader
