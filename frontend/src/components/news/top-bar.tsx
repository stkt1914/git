import { ChevronDown, Search } from "lucide-react";

import { cn } from "@/lib/cn";
import type { FeedTab } from "@/types/news";

interface TopBarProps {
  activeTab: FeedTab;
  categoryOpen: boolean;
  onTabChange: (tab: FeedTab) => void;
  onSearchOpen: () => void;
}

export function TopBar({
  activeTab,
  categoryOpen,
  onTabChange,
  onSearchOpen,
}: TopBarProps) {
  return (
    <header className="relative flex items-center justify-center">
      <div
        className="liquid-panel flex shrink-0 items-center rounded-full p-1"
        data-testid="feed-tabs"
      >
        <button
          type="button"
          aria-expanded={categoryOpen}
          className={cn(
            "flex h-8 items-center gap-1 rounded-full px-4 text-[13px] font-medium transition",
            activeTab === "recommended"
              ? "bg-white/15 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
              : "text-white/58 hover:text-white",
          )}
          data-testid="tab-recommended"
          onClick={() => onTabChange("recommended")}
        >
          推荐
          <ChevronDown
            aria-hidden="true"
            className={cn(
              "size-3.5 transition-transform duration-300",
              activeTab === "recommended" && categoryOpen && "rotate-180",
            )}
            strokeWidth={2}
          />
        </button>
        <button
          type="button"
          className={cn(
            "h-8 rounded-full px-4 text-[13px] font-medium transition",
            activeTab === "following"
              ? "bg-white/15 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
              : "text-white/58 hover:text-white",
          )}
          data-testid="tab-following"
          onClick={() => onTabChange("following")}
        >
          关注
        </button>
      </div>
      <div className="absolute right-0">
        <button
          type="button"
          aria-label="打开搜索"
          className="liquid-panel grid size-10 place-items-center rounded-full text-white/58 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-200"
          data-testid="open-search"
          onClick={onSearchOpen}
          title="搜索新闻"
        >
          <Search
            aria-hidden="true"
            className="size-[17px]"
            strokeWidth={1.8}
          />
        </button>
      </div>
    </header>
  );
}
