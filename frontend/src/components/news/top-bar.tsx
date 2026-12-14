import { ChevronDown, Search } from "lucide-react";

import { useLanguage } from "@/i18n/language-provider";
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
  const { language, t, toggleLanguage } = useLanguage();

  return (
    <header className="grid grid-cols-[2.5rem_minmax(0,1fr)_2.5rem] items-center gap-1">
      <button
        type="button"
        aria-label={t("languageSwitchLabel")}
        className="tool"
        data-testid="language-toggle"
        onClick={toggleLanguage}
        title={t("languageSwitchTitle")}
      >
        {language === "zh" ? "EN" : "中文"}
      </button>
      <div
        className="feed-tabs flex min-w-0 items-center justify-self-center p-1"
        data-testid="feed-tabs"
      >
        <button
          type="button"
          aria-pressed={activeTab === "recommended"}
          aria-expanded={categoryOpen}
          className={cn(
            "flex h-10 items-center gap-1 rounded-full px-3 text-[15px] font-medium transition [html[lang=en]_&]:text-[13px]",
            activeTab === "recommended" ? "text-red-800" : "text-stone-500",
          )}
          data-testid="tab-recommended"
          onClick={() => onTabChange("recommended")}
        >
          {t("recommended")}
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
            "h-10 rounded-full px-3 text-[15px] font-medium transition [html[lang=en]_&]:text-[13px]",
            activeTab === "following" ? "text-red-800" : "text-stone-500",
          )}
          aria-pressed={activeTab === "following"}
          data-testid="tab-following"
          onClick={() => onTabChange("following")}
        >
          {t("following")}
        </button>
      </div>
      <button
        type="button"
        aria-label={t("openSearch")}
        className="tool"
        data-testid="open-search"
        onClick={onSearchOpen}
        title={t("searchNews")}
      >
        <Search aria-hidden="true" className="size-[22px]" strokeWidth={1.8} />
      </button>
    </header>
  );
}
