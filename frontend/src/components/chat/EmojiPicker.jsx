import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@heroui/react";
import { Clock3, Heart, Leaf, Lightbulb, Plane, Search, Shapes, Smile, Utensils, UsersRound, X } from "lucide-react";
import { EMOJI_BY_VALUE, EMOJI_CATEGORIES } from "../../data/emojiPack";

const RECENTS_KEY = "zestiz-recent-emojis";
const CATEGORY_ICONS = {
  recent: Clock3,
  smile: Smile,
  people: UsersRound,
  nature: Leaf,
  food: Utensils,
  activity: Heart,
  travel: Plane,
  objects: Lightbulb,
  symbols: Shapes,
};

function readRecentEmojis() {
  try {
    const saved = JSON.parse(localStorage.getItem(RECENTS_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter((emoji) => EMOJI_BY_VALUE.has(emoji)).slice(0, 30) : [];
  } catch {
    return [];
  }
}

export function EmojiPicker({ onEmojiSelect }) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("recent");
  const [recentEmojis, setRecentEmojis] = useState(readRecentEmojis);
  const pickerRef = useRef(null);
  const searchRef = useRef(null);

  const categoryTabs = [
    { id: "recent", label: "Frequently used", icon: CATEGORY_ICONS.recent },
    ...EMOJI_CATEGORIES.map((category) => ({
      id: category.id,
      label: category.label,
      icon: CATEGORY_ICONS[category.icon],
    })),
  ];

  const currentCategory = EMOJI_CATEGORIES.find((category) => category.id === activeCategory);
  const visibleEmojis = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (normalizedQuery) {
      return [...EMOJI_BY_VALUE.entries()]
        .filter(([, name]) => name.includes(normalizedQuery))
        .map(([emoji, name]) => [emoji, name]);
    }

    if (activeCategory === "recent") {
      const recentlyUsed = recentEmojis.map((emoji) => [emoji, EMOJI_BY_VALUE.get(emoji)]);
      const suggested = EMOJI_CATEGORIES[0].items.slice(0, 18);
      return recentlyUsed.length ? recentlyUsed : suggested;
    }

    return currentCategory?.items || [];
  }, [activeCategory, currentCategory, query, recentEmojis]);

  useEffect(() => {
    if (!isOpen) return undefined;
    searchRef.current?.focus();

    const handlePointerDown = (event) => {
      if (!pickerRef.current?.contains(event.target)) setIsOpen(false);
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        event.stopPropagation();
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (emoji) => {
    const nextRecent = [emoji, ...recentEmojis.filter((item) => item !== emoji)].slice(0, 30);
    setRecentEmojis(nextRecent);
    try {
      localStorage.setItem(RECENTS_KEY, JSON.stringify(nextRecent));
    } catch {
      // Picker still works when storage is unavailable.
    }
    onEmojiSelect(emoji);
    setIsOpen(false);
    setQuery("");
  };

  return (
    <div className="relative shrink-0" ref={pickerRef}>
      <Button
        type="button"
        variant="ghost"
        size="md"
        isIconOnly
        className={`size-10 rounded-[9px] text-muted hover:text-foreground ${isOpen ? "bg-background text-foreground" : ""}`}
        aria-label="Choose emoji"
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        onPress={() => setIsOpen((open) => !open)}
      >
        <Smile className="size-[19px]" aria-hidden />
      </Button>

      {isOpen ? (
        <section
          className="absolute bottom-[calc(100%+10px)] right-0 z-50 flex h-[min(390px,calc(100dvh-7rem))] w-[min(360px,calc(100vw-1rem))] flex-col overflow-hidden rounded-2xl border border-border bg-overlay text-foreground shadow-[0_18px_50px_-22px_rgba(0,0,0,0.5)]"
          role="dialog"
          aria-label="Emoji picker"
        >
          <div className="flex items-center gap-2 border-b border-border px-3 py-2.5">
            <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-border bg-background px-2.5">
              <Search className="size-4 shrink-0 text-muted" aria-hidden />
              <input
                ref={searchRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search emoji"
                className="h-9 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
                aria-label="Search emoji"
              />
              {query ? <button type="button" aria-label="Clear emoji search" onClick={() => setQuery("")} className="text-muted hover:text-foreground"><X className="size-4" /></button> : null}
            </div>
            <span className="text-[10px] font-medium tabular-nums text-muted">{visibleEmojis.length}</span>
          </div>

          <div className="flex shrink-0 items-center gap-1 overflow-x-auto border-b border-border px-2 py-1.5" role="tablist" aria-label="Emoji categories">
            {categoryTabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-label={label}
                aria-selected={!query && activeCategory === id}
                title={label}
                onClick={() => { setQuery(""); setActiveCategory(id); }}
                className={`flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors ${!query && activeCategory === id ? "bg-accent text-accent-foreground" : "text-muted hover:bg-background hover:text-foreground"}`}
              >
                <Icon className="size-4" aria-hidden />
              </button>
            ))}
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto p-2.5">
            <p className="mb-2 px-1 text-[11px] font-semibold text-muted">
              {query ? `Results for “${query}”` : activeCategory === "recent" && !recentEmojis.length ? "Popular" : categoryTabs.find((category) => category.id === activeCategory)?.label}
            </p>
            {visibleEmojis.length ? (
              <div className="grid grid-cols-8 gap-0.5">
                {visibleEmojis.map(([emoji, name], index) => (
                  <button
                    key={`${emoji}-${index}`}
                    type="button"
                    title={name}
                    aria-label={name}
                    onClick={() => handleSelect(emoji)}
                    className="flex aspect-square items-center justify-center rounded-lg text-[24px] leading-none transition hover:scale-110 hover:bg-surface-secondary focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            ) : (
              <p className="px-1 py-8 text-center text-sm text-muted">No emoji found.</p>
            )}
          </div>
          <div className="border-t border-border px-3 py-2 text-[10px] text-muted">Choose one to add it to your message</div>
        </section>
      ) : null}
    </div>
  );
}
