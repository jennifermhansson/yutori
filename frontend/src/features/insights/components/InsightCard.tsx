import { insightIconMap } from "../../../components/ui/iconsLibrary";
import type { Insight } from "../types/insights";
import { insightTheme } from "../utils/insightsTheme";

type Props = {
  insight: Insight;
};

export function InsightCard({ insight }: Props) {
  const Icon = insightIconMap[insight.icon];
  const theme = insightTheme[insight.category];

  return (
    <article
      className="flex gap-4 p-4 border"
      style={{
        background: "var(--card-bg)",
        borderColor: "var(--card-border)",
        borderRadius: "var(--card-border-radius)",
      }}
    >
      <div
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl"
        style={{
          background: "var(--card-bg)",
          color: theme.icon,
        }}
      >
        <Icon size={22} />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3
            className="font-semibold"
            style={{ color: "var( --text-main-color)" }}
          >
            {insight.title}
          </h3>

          {insight.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="rounded-full px-2 py-0.5 text-xs font-medium"
              style={{
                background: "var(--taps-bg-color-hover)",
                color: "var(--text-accent-color)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <p
          className="mt-1 text-sm leading-6"
          style={{ color: "var(--text-main-color)" }}
        >
          {insight.description}
        </p>
      </div>
    </article>
  );
}
