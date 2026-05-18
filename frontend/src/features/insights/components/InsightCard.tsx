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
    <div
      className="rounded-[2rem] border p-6 shadow-[var(--shadow-soft)]"
      style={{
        background: "var(--color-surface)",
        borderColor: "var(--color-base)",
      }}
    >
      <div className="flex items-start gap-6">
        <div
          className="flex h-16 w-16 items-center justify-center rounded-2xl"
          style={{
            backgroundColor: "#fff",
            color: theme.icon,
          }}
        >
          <Icon size={32} />
        </div>

        <div className="flex flex-col gap-2.5">
          <h3
            className="text-xl font-bold"
            style={{ color: "var(--color-main)" }}
          >
            {insight.title}
          </h3>

          <p
            className="text-base leading-relaxed"
            style={{ color: "var(--color-muted)" }}
          >
            {insight.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {insight.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md px-2.5 py-1 text-xs font-semibold"
                style={{
                  color: "#fff",
                  background: "var(--icon-health)",
                  border: "1px solid rgba(0,0,0,0.06)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
