import { APP_NAME } from "./AppLogo";

const PageLoader = () => (
  <main className="flex min-h-dvh items-center justify-center bg-[#080808] px-6 text-white" role="status" aria-live="polite">
    <div className="flex flex-col items-center text-center">
      <img src="/zestiz-wordmark-white.png" alt={APP_NAME} className="w-36 select-none sm:w-40" draggable="false" />
      <div className="mt-8 flex h-1 items-center gap-1.5" aria-hidden="true">
        <span className="size-1 rounded-full bg-white/45 animate-pulse [animation-delay:-0.2s]" />
        <span className="size-1 rounded-full bg-white/75 animate-pulse [animation-delay:-0.1s]" />
        <span className="size-1 rounded-full bg-white animate-pulse" />
      </div>
      <p className="mt-3 text-xs text-white/55">Getting your chats ready</p>
      <span className="sr-only">Loading {APP_NAME}</span>
    </div>
  </main>
);

export default PageLoader;
