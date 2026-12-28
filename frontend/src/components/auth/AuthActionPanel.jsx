import { useClerk } from "@clerk/react";
import { Button } from "@heroui/react";
import { ArrowRightIcon } from "lucide-react";
import { AuthCardShell } from "./AuthCardShell";

const AFTER_AUTH = "/";

export function AuthActionPanel() {
  const clerk = useClerk();

  return (
    <section className="flex min-h-[360px] flex-1 items-center px-6 py-10 sm:px-10 md:min-h-0 md:px-12 lg:px-16">
      <AuthCardShell>
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">YOUR ACCOUNT</p>
        <h2 className="mt-3 font-serif text-[2rem] leading-tight tracking-[-0.04em] sm:text-[2.35rem]">Welcome back.</h2>
        <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
          Sign in to pick up your conversations and see what your friends have shared.
        </p>

        <Button
          fullWidth
          size="lg"
          variant="primary"
          className="mt-8 h-12 justify-between rounded-[9px] px-4 text-sm font-semibold shadow-none"
          onPress={() => {
            clerk.openSignIn({ fallbackRedirectUrl: AFTER_AUTH, forceRedirectUrl: AFTER_AUTH });
          }}
        >
          Continue to sign in
          <ArrowRightIcon className="size-4" aria-hidden />
        </Button>

        <p className="mt-5 border-t border-border pt-4 text-[11px] leading-5 text-muted">
          Use the same account you use for ZestIz on your other devices.
        </p>
      </AuthCardShell>
    </section>
  );
}
