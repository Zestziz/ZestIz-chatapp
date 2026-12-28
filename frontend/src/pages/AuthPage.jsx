import  { AuthActionPanel }  from "../components/auth/AuthActionPanel"
import AuthHeader from "../components/auth/AuthHeader"
import { AuthHeroPanel }  from "../components/auth/AuthHeroPanel"
import { useWallpaper } from "../context/wallpaper"

function AuthPage() {
  const { frameStyle } = useWallpaper();

  return (
    <div className="box-border flex min-h-dvh flex-col bg-background p-0 text-foreground sm:items-center sm:justify-center sm:p-5" style={frameStyle}>
      <div className="mx-auto flex min-h-dvh w-full max-w-[1120px] flex-1 flex-col overflow-hidden bg-surface sm:min-h-[min(760px,calc(100dvh-2.5rem))] sm:flex-none sm:rounded-[16px] sm:border sm:border-border sm:shadow-[0_14px_48px_-30px_rgba(30,38,30,0.28)]">
        <AuthHeader />

       <main className="relative flex flex-1 flex-col overflow-y-auto md:flex-row md:overflow-hidden">
          <AuthHeroPanel />
          <AuthActionPanel />
       </main>
      </div>
    </div>
  )
}

export default AuthPage
