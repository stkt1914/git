import { Layers3 } from "lucide-react";

import { CATEGORY_FILTERS, CATEGORY_VISUALS } from "@/data/category-config";
import { useLanguage } from "@/i18n/language-provider";
import { getCategoryLabel } from "@/i18n/messages";
import { cn } from "@/lib/cn";
import type { NewsCategoryFilter } from "@/types/news";

interface CategoryPanelProps {
  open: boolean;
  selected: NewsCategoryFilter;
  onSelect: (category: NewsCategoryFilter) => void;
}

export function CategoryPanel({
  open,
  selected,
  onSelect,
}: CategoryPanelProps) {
  const { language, t } = useLanguage();

  return (
    <div
      aria-hidden={!open}
      className={cn(
        "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
        open
          ? "grid-rows-[1fr] opacity-100"
          : "pointer-events-none grid-rows-[0fr] opacity-0",
      )}
      data-testid="category-panel"
    >
      <div className="min-h-0 overflow-hidden">
        <div className="paper-panel mt-2 rounded-[22px] p-3.5">
          <div className="mb-2.5 flex items-center justify-between px-0.5">
            <div className="flex items-center gap-2 text-xs font-medium text-stone-600">
              <Layers3 aria-hidden="true" className="size-3.5" />
              {t("allTypes")}
            </div>
            <span className="text-[10px] tracking-[0.16em] text-stone-600 uppercase">
              {t("categoriesCount")}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORY_FILTERS.map((category) => {
              const isAll = category === "全部";
              const visual = isAll ? null : CATEGORY_VISUALS[category];
              const active = selected === category;

              return (
                <button
                  key={category}
                  type="button"
                  className={cn(
                    "flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition",
                    active
                      ? "border-red-800 bg-red-50 text-red-800"
                      : "border-stone-300 bg-stone-100 text-stone-600 hover:bg-stone-200 hover:text-stone-900",
                  )}
                  data-testid={`category-${category}`}
                  onClick={() => onSelect(category)}
                  tabIndex={open ? 0 : -1}
                >
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full"
                    style={{
                      backgroundColor:
                        visual?.accent ?? "rgba(255,255,255,0.72)",
                    }}
                  />
                  {getCategoryLabel(category, language)}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
