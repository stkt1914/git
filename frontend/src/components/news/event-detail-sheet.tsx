"use client";

import {
  ChevronRight,
  ExternalLink,
  Languages,
  Network,
  Radio,
  X,
} from "lucide-react";

import { getCategoryVisual } from "@/data/category-config";
import { useDialogDismiss } from "@/hooks/use-dialog-dismiss";
import { useLanguage } from "@/i18n/language-provider";
import { getCategoryLabel } from "@/i18n/messages";
import { formatEventTime, formatLanguageList } from "@/lib/format";
import type { NewsEvent, NewsSource } from "@/types/news";

import { SourceStack } from "./source-stack";

interface EventDetailSheetProps {
  event: NewsEvent;
  events: NewsEvent[];
  onClose: () => void;
  onSelectEvent: (eventId: string) => void;
}

export function EventDetailSheet({
  event,
  events,
  onClose,
  onSelectEvent,
}: EventDetailSheetProps) {
  const { language, t } = useLanguage();
  const visual = getCategoryVisual(event.category);
  const relatedEvents = event.relatedEventIds
    .map((id) => events.find((item) => item.id === id))
    .filter((item): item is NewsEvent => Boolean(item));

  useDialogDismiss(true, onClose);

  return (
    <div
      aria-label={t("eventDetailLabel", { title: event.title })}
      aria-modal="true"
      className="animate-overlay-in fixed inset-0 z-50 flex items-stretch bg-[#01040c]/68 p-2 pt-[max(4rem,calc(env(safe-area-inset-top)+0.75rem))] backdrop-blur-md sm:justify-end sm:p-4"
      data-testid="event-detail"
      role="dialog"
    >
      <button
        type="button"
        aria-label={t("closeEventDetail")}
        className="absolute inset-0 cursor-default"
        onClick={onClose}
        tabIndex={-1}
      />

      <article
        className="event-detail-scroll paper-panel animate-sheet-in relative h-full max-h-full w-full rounded-xl p-5 pb-8 shadow-[0_30px_100px_rgba(0,0,0,0.5)] sm:ml-auto sm:w-[480px] sm:p-6 sm:pb-9"
        key={event.id}
        data-testid="event-detail-scroll"
      >
        <div className="sticky -top-5 z-10 -mx-5 -mt-5 mb-3 flex items-center justify-between border-b border-stone-300 bg-[#faf8f2] px-4 py-2 backdrop-blur-xl sm:-top-6">
          <div className="flex items-center gap-2">
            <span
              className="flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold"
              style={{
                backgroundColor: visual.soft,
                borderColor: `${visual.accent}32`,
                color: visual.accent,
              }}
            >
              <visual.icon className="size-3" strokeWidth={1.8} />
              {getCategoryLabel(event.category, language)}
            </span>
            <span className="rounded-full border border-stone-300 bg-stone-100 px-2.5 py-1 text-[10px] text-red-800">
              {event.isDemo ? t("demoEvent") : t("backendEvent")}
            </span>
          </div>
          <button
            type="button"
            aria-label={t("closeEventDetail")}
            className="grid size-11 place-items-center rounded-full border border-stone-300 bg-stone-100 text-stone-900 transition hover:bg-stone-200 hover:text-stone-900"
            onClick={onClose}
            title={t("close")}
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        </div>

        <h2 className="text-[25px] leading-[1.36] font-semibold text-stone-900">
          {event.title}
        </h2>
        <p className="mt-3 text-[16px] leading-7 text-stone-700">
          {event.summary}
        </p>

        <div className="mt-5 grid grid-cols-3 divide-x divide-stone-300 rounded-[18px] border border-stone-300 bg-stone-100 py-3">
          <DetailMetric value={event.sourceCount} label={t("sources")} />
          <DetailMetric value={event.reportCount} label={t("reports")} />
          <DetailMetric value={event.languages.length} label={t("languages")} />
        </div>

        <div className="mt-6 flex items-center gap-2 border-b border-stone-300 pb-3">
          <Network aria-hidden="true" className="size-4 text-red-800" />
          <h3 className="text-sm font-semibold text-stone-900">
            {t("eventRelations")}
          </h3>
          <span className="ml-auto text-[10px] text-stone-600">
            {t("updated", {
              time: formatEventTime(event.updatedAt, language),
            })}
          </span>
        </div>

        {event.relationSteps.length > 0 ? (
          <ol className="mt-4 space-y-0">
            {event.relationSteps.map((step, index) => (
              <li key={step.id} className="relative flex gap-3 pb-5 last:pb-0">
                {index < event.relationSteps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute top-3 bottom-0 left-[5px] w-px bg-stone-100"
                  />
                )}
                <span
                  aria-hidden="true"
                  className="relative mt-1 size-[11px] shrink-0 rounded-full border-2 border-[#0a1714]"
                  style={{ backgroundColor: visual.accent }}
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-stone-600 tabular-nums">
                      {step.at}
                    </span>
                    <p className="text-xs font-medium text-stone-900">
                      {step.title}
                    </p>
                  </div>
                  <p className="mt-1 text-[13px] leading-6 text-stone-600">
                    {step.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-4 rounded-md border border-stone-300 bg-stone-100 px-3 py-3 text-[13px] leading-6 text-stone-600">
            {t("backendNoRelations")}
          </p>
        )}

        <div className="mt-6 flex items-center gap-2 border-b border-stone-300 pb-3">
          <Radio aria-hidden="true" className="size-4 text-red-800" />
          <h3 className="text-sm font-semibold text-stone-900">
            {t("sourceTrace")}
          </h3>
          <span className="ml-auto text-[10px] text-stone-600">
            {t("sourceCount", { count: event.sourceCount })}
          </span>
        </div>

        {event.sources.length > 0 ? (
          <div className="mt-3 space-y-2">
            {event.sources.map((source) => (
              <SourceTraceItem key={source.id} source={source} />
            ))}
            <p className="px-1 pt-1 text-[11px] leading-4 text-stone-600">
              {event.isDemo ? t("demoNoLinks") : t("rssNotice")}
            </p>
          </div>
        ) : (
          <p className="mt-4 text-[13px] leading-6 text-stone-600">
            {t("noSourceDetails")}
          </p>
        )}

        <div className="mt-6 flex items-center gap-2 border-b border-stone-300 pb-3">
          <Languages aria-hidden="true" className="size-4 text-red-800" />
          <h3 className="text-sm font-semibold text-stone-900">
            {t("relatedEvents")}
          </h3>
          <span className="ml-auto text-[10px] text-stone-600">
            {formatLanguageList(event.languages, language)}
          </span>
        </div>

        {relatedEvents.length > 0 ? (
          <div className="mt-3 space-y-2">
            {relatedEvents.map((relatedEvent) => (
              <button
                key={relatedEvent.id}
                type="button"
                className="flex w-full items-center gap-3 rounded-md border border-stone-300 bg-stone-100 px-3 py-3 text-left transition hover:bg-stone-200"
                onClick={() => onSelectEvent(relatedEvent.id)}
              >
                <SourceStack
                  sources={relatedEvent.sources}
                  sourceCount={relatedEvent.sourceCount}
                />
                <span className="min-w-0 flex-1 truncate text-[11px] text-stone-600">
                  {relatedEvent.title}
                </span>
                <ChevronRight
                  aria-hidden="true"
                  className="size-4 shrink-0 text-stone-600"
                />
              </button>
            ))}
          </div>
        ) : (
          <p className="mt-4 text-[13px] leading-6 text-stone-600">
            {t("noRelatedEvents")}
          </p>
        )}
      </article>
    </div>
  );
}

function SourceTraceItem({ source }: { source: NewsSource }) {
  const { t } = useLanguage();
  const content = (
    <>
      <span className="grid size-8 shrink-0 place-items-center rounded-[11px] border border-stone-300 bg-stone-100 text-[11px] font-semibold text-stone-900">
        {source.shortName}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-medium text-stone-900">
          {source.name}
        </p>
        <p className="mt-0.5 text-[11px] text-stone-600">
          {source.region} · {source.language}
        </p>
      </div>
    </>
  );

  if (source.originalUrl) {
    return (
      <a
        className="flex items-center gap-3 rounded-md border border-stone-300 bg-stone-100 px-3 py-2.5 transition hover:border-stone-300 hover:bg-stone-200"
        href={source.originalUrl}
        rel="noreferrer"
        target="_blank"
      >
        {content}
        <span className="flex shrink-0 items-center gap-1 rounded-full border border-stone-300 bg-stone-100 px-2 py-1 text-[10px] text-red-800">
          {t("original")}
          <ExternalLink aria-hidden="true" className="size-2.5" />
        </span>
      </a>
    );
  }

  return (
    <div className="flex items-center gap-3 rounded-md border border-stone-300 bg-stone-100 px-3 py-2.5">
      {content}
      <span className="shrink-0 rounded-full border border-stone-300 bg-stone-100 px-2 py-0.5 text-[10px] text-red-800">
        {t("demo")}
      </span>
    </div>
  );
}

function DetailMetric({ value, label }: { value: number; label: string }) {
  return (
    <div className="px-2 text-center">
      <p className="text-lg font-semibold text-stone-900 tabular-nums">
        {value}
      </p>
      <p className="mt-0.5 text-[11px] tracking-[0.08em] text-stone-600">
        {label}
      </p>
    </div>
  );
}
