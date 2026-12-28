import { AuthActionPanel } from "../components/auth/AuthActionPanel";
import AuthHeader from "../components/auth/AuthHeader";
import { AuthHeroPanel } from "../components/auth/AuthHeroPanel";

function AuthPage() {
  return (
    <div className="flex min-h-dvh w-full flex-col bg-background text-foreground">
      <div className="flex min-h-dvh w-full flex-1 flex-col overflow-hidden bg-surface">
        <AuthHeader />

        <main className="relative flex flex-1 flex-col overflow-y-auto md:flex-row md:overflow-hidden">
          <AuthHeroPanel />
          <AuthActionPanel />
        </main>
      </div>
    </div>
  );
}

export default AuthPage;
