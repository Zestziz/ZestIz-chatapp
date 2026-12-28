import { APP_NAME } from "../AppLogo";
import { ImageIcon, MessageSquareTextIcon, UsersRoundIcon } from "lucide-react";

export function AuthHeroPanel() {
  return (
    <section className="flex min-h-[34vh] shrink-0 flex-col justify-between bg-background px-6 py-7 sm:px-9 sm:py-9 md:min-h-0 md:w-[54%] md:border-r md:border-border md:px-12 md:py-12 lg:px-16 lg:py-14">
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-muted">MESSAGING FOR YOUR PEOPLE</p>
        <h1 className="mt-5 max-w-xl font-serif text-[clamp(2.15rem,5vw,4.4rem)] leading-[1.04] tracking-[-0.05em]">
          Good conversations deserve a place of their own.
        </h1>
        <p className="mt-4 max-w-md text-sm leading-6 text-muted sm:text-[15px] sm:leading-7">
          {APP_NAME} keeps your one-to-one chats, group plans, and shared moments together.
        </p>
      </div>

      <div className="mt-8 grid gap-3 border-t border-border pt-5 sm:grid-cols-3 md:mt-12 md:grid-cols-1 md:gap-0 md:border-t-0 md:pt-0">
        <div className="flex items-center gap-3 py-1.5 md:border-t md:border-border md:py-3.5">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-surface text-accent"><MessageSquareTextIcon className="size-4" aria-hidden /></span>
          <span className="text-xs font-medium">One-to-one conversations</span>
        </div>
        <div className="flex items-center gap-3 py-1.5 md:border-t md:border-border md:py-3.5">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-surface text-accent"><UsersRoundIcon className="size-4" aria-hidden /></span>
          <span className="text-xs font-medium">Groups that grow with you</span>
        </div>
        <div className="flex items-center gap-3 py-1.5 md:border-t md:border-border md:py-3.5">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-surface text-accent"><ImageIcon className="size-4" aria-hidden /></span>
          <span className="text-xs font-medium">Photos and voice notes</span>
        </div>
      </div>
    </section>
  );
}
