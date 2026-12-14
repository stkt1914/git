"use client";

import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";

import { ChevronRight, Search, X } from "lucide-react";

import { getCategoryVisual } from "@/data/category-config";
import { useDialogDismiss } from "@/hooks/use-dialog-dismiss";
import { useLanguage } from "@/i18n/language-provider";
import { getCategoryLabel, getSuggestedKeywords } from "@/i18n/messages";
import { formatEventTime } from "@/lib/format";
import type { FeedMode, NewsEvent } from "@/types/news";

interface SearchSheetProps {
  events: NewsEvent[];
  mode: FeedMode;
  onClose: () => void;
  onSelectEvent: (eventId: string) => void;
}

const SEARCH_ALIASES: Record<string, string[]> = {
  energy: ["能源"],
  chips: ["芯片", "半导体"],
  "supply chain": ["供应链"],
  maritime: ["海上"],
};

export function SearchSheet({
  events,
  mode,
  onClose,
  onSelectEvent,
}: SearchSheetProps) {
  const { language, t } = useLanguage();
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const inputRef = useRef<HTMLInputElement>(null);
  useDialogDismiss(true, onClose);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const filteredEvents = useMemo(() => {
    const keyword = deferredQuery
      .trim()
      .toLocaleLowerCase(language === "en" ? "en-US" : "zh-CN");
    if (!keyword) {
      return events;
    }

    const aliases = SEARCH_ALIASES[keyword] ?? [];

    return events.filter((event) => {
      const searchable = [
        event.title,
        event.summary,
        event.category,
        getCategoryLabel(event.category, language),
        ...event.tags,
        ...event.sources.map((source) => source.name),
      ]
        .join(" ")
        .toLocaleLowerCase(language === "en" ? "en-US" : "zh-CN");

      return (
        searchable.includes(keyword) ||
        aliases.some((alias) => searchable.includes(alias))
      );
    });
  }, [deferredQuery, events, language]);

  function handleSelect(eventId: string) {
    onSelectEvent(eventId);
  }

  return (
    <div
      aria-label={t("searchDialogLabel")}
      aria-modal="true"
      className="animate-overlay-in fixed inset-0 z-50 bg-[#030c1c]/70 p-3 pt-[max(4.5rem,calc(env(safe-area-inset-top)+1rem))] backdrop-blur-md sm:p-6 sm:pt-20"
      data-testid="search-sheet"
      role="dialog"
    >
      <button
        type="button"
        aria-label={t("closeSearch")}
        className="absolute inset-0 cursor-default"
        onClick={onClose}
        tabIndex={-1}
      />

      <div className="paper-panel animate-sheet-in relative mx-auto flex max-h-[min(72vh,620px)] w-full max-w-2xl flex-col rounded-xl p-3 shadow-[0_30px_90px_rgba(0,0,0,0.4)]">
        <div className="flex items-center gap-2.5 rounded-[18px] border border-stone-300 bg-stone-100 px-3">
          <Search
            aria-hidden="true"
            className="size-[18px] shrink-0 text-stone-600"
          />
          <input
            ref={inputRef}
            type="search"
            className="h-12 min-w-0 flex-1 bg-transparent text-base text-stone-900 outline-none placeholder:text-stone-600"
            placeholder={t("searchPlaceholder")}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <button
            type="button"
            aria-label={t("closeSearch")}
            className="grid size-10 shrink-0 place-items-center rounded-[11px] text-stone-600 transition hover:bg-stone-200 hover:text-stone-900"
            onClick={onClose}
            title={t("close")}
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        </div>

        <div className="flex scrollbar-none items-center gap-2 overflow-x-auto px-1 py-3">
          <span className="shrink-0 text-xs text-stone-600">
            {t("suggested")}
          </span>
          {getSuggestedKeywords(language).map((keyword) => (
            <button
              key={keyword}
              type="button"
              className="shrink-0 rounded-full border border-stone-300 bg-stone-100 px-2.5 py-1.5 text-xs text-stone-900 transition hover:bg-stone-200 hover:text-stone-900"
              onClick={() => setQuery(keyword)}
            >
              {keyword}
            </button>
          ))}
          <span className="ml-auto shrink-0 text-xs text-stone-600 tabular-nums">
            {t("eventsCount", { count: filteredEvents.length })}
          </span>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          {filteredEvents.length > 0 ? (
            <div className="space-y-1.5 pb-1">
              {filteredEvents.map((event) => {
                const visual = getCategoryVisual(event.category);

                return (
                  <button
                    key={event.id}
                    type="button"
                    className="group flex w-full items-center gap-3 rounded-[17px] border border-transparent px-2.5 py-2.5 text-left transition hover:border-stone-300 hover:bg-stone-200"
                    data-testid="search-result"
                    onClick={() => handleSelect(event.id)}
                  >
                    <span
                      aria-hidden="true"
                      className="grid size-9 shrink-0 place-items-center rounded-[13px] border border-stone-300"
                      style={{ backgroundColor: visual.soft }}
                    >
                      <visual.icon
                        className="size-4"
                        style={{ color: visual.accent }}
                        strokeWidth={1.6}
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="mb-1 flex items-center gap-1.5 text-[11px]">
                        <span style={{ color: visual.accent }}>
                          {getCategoryLabel(event.category, language)}
                        </span>
                        <span className="rounded-full border border-stone-300 bg-stone-100 px-1.5 py-0.5 text-red-800">
                          {event.isDemo
                            ? t("demo")
                            : mode === "snapshot"
                              ? t("snapshot")
                              : t("api")}
                        </span>
                        <span className="text-stone-600">
                          {formatEventTime(event.publishedAt, language)}
                        </span>
                      </span>
                      <span className="line-clamp-2 text-sm font-medium text-stone-900 group-hover:text-stone-900">
                        {event.title}
                      </span>
                      <span className="mt-1 block truncate text-[11px] text-stone-600">
                        {event.sources.length > 0
                          ? event.sources
                              .map((source) => source.name)
                              .join(" · ")
                          : t("sourceCount", { count: event.sourceCount })}
                      </span>
                    </span>
                    <ChevronRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-stone-600 transition group-hover:translate-x-0.5 group-hover:text-stone-600"
                    />
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="grid min-h-40 place-items-center px-6 text-center">
              <div>
                <p className="text-sm font-medium text-stone-600">
                  {t("noResults")}
                </p>
                <p className="mt-1 text-xs text-stone-600">
                  {t("noResultsHint")}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
