import { useAuthenticatedUser } from "../hooks/useAuthenticatedUser";
import { HealthOverviewContainer } from "../features/reports/components/HealthOverviewContainer";
import QuoteContainer from "../features/QuoteContainer";
import { Loader } from "@mantine/core";

import InsightsContainer from "../features/insights/components/InsightsContainer";
import CheckInPrompt from "../features/wizard/components/CheckInPrompt";
import { TodaySummaryContainer } from "../features/reports/components/TodaySummaryContainer";

export function Dashboard() {
  const { accessToken, isAuthenticated, isLoading } = useAuthenticatedUser();

  if (isLoading) return <Loader color="var(--icon-color)" />;

  if (!isAuthenticated || !accessToken) return <p>You have to login</p>;

  return (
    <>
      <CheckInPrompt accessToken={accessToken} />

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(320px,1fr)]">
        <div
          className="flex flex-col gap-6"
          data-cy="dashboard-section"
        >
          <HealthOverviewContainer accessToken={accessToken} />
          <TodaySummaryContainer accessToken={accessToken} />
          <InsightsContainer />
        </div>

        <aside className="flex flex-col gap-6">
          <QuoteContainer />
        </aside>
      </section>
    </>
  );
}
