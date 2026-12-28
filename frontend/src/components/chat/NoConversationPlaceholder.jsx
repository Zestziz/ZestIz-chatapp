import { ArrowRightIcon, MessageCircleIcon } from "lucide-react";
import { useChatStore } from "../../store/useChatStore";

export function NoConversationPlaceholder() {
  const setSidebarTab = useChatStore((state) => state.setSidebarTab);

  return (
    <main className="relative flex min-h-48 flex-1 items-center justify-center overflow-hidden bg-background px-5 py-12 sm:px-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-border/70" aria-hidden />
      <div className="relative z-1 flex max-w-md flex-col items-start text-left">
        <div className="mb-6 flex size-12 items-center justify-center rounded-[12px] border border-border bg-surface text-accent" aria-hidden>
          <MessageCircleIcon className="size-5" strokeWidth={1.7} />
        </div>
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">A little room to talk</p>
        <h2 className="max-w-sm font-serif text-3xl leading-[1.12] tracking-[-0.04em] sm:text-[2.6rem]">
          Make space for a good conversation.
        </h2>
        <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
          Choose a person from your list to pick up where you left off, or meet someone new.
        </p>
        <button
          type="button"
          className="mt-6 inline-flex min-h-10 items-center gap-2 rounded-[8px] bg-accent px-4 text-sm font-semibold text-accent-foreground transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          onClick={() => setSidebarTab("users")}
        >
          Browse people
          <ArrowRightIcon className="size-4" aria-hidden />
        </button>
      </div>
    </main>
  );
}
