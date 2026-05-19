import { useAuthenticatedUser } from "../hooks/useAuthenticatedUser";
import { HealthOverviewContainer } from "../features/daily-check-in/components/HealthOverviewContainer";
import QuoteContainer from "../features/daily-check-in/components/QuoteContainer";
import { Badge, Loader, Title } from "@mantine/core";
import { Icons } from "../components/ui/iconsLibrary";
import InsightsContainer from "../features/insights/components/InsightsContainer";
import { useDailyCheckInPrompt } from "../features/daily-check-in/hooks/useDailyCheckInPrompt";
import { useNavigate } from "react-router-dom";
import DailyCheckInPromptModal from "../features/daily-check-in/components/DailyCheckInPromptModal";
import { useDailyCheckIn } from "../features/daily-check-in/hooks/useDailyCheckIn";
import { useState } from "react";
import { toApiDate } from "../features/daily-check-in/utils/dateFormatter";

export default function Dashboard() {
  const { accessToken, isAuthenticated, isLoading, user } =
    useAuthenticatedUser();

  const { isPromptDismissed, dismissPrompt } = useDailyCheckInPrompt();
  const navigate = useNavigate();

  const [selectedDate] = useState(() => toApiDate(new Date()));

  const { dailyCheckIn, isLoading: isCheckInLoading } = useDailyCheckIn({
    accessToken: accessToken || "",
    date: selectedDate,
  });

  if (isLoading) return <Loader color="var(--color-focus)" />;

  if (!isAuthenticated || !accessToken) return <p>You have to login</p>;

  return (
    <>
    {!dailyCheckIn && !isPromptDismissed && !isCheckInLoading && (
        <DailyCheckInPromptModal
          isOpen={true}
          onClose={dismissPrompt}
          onRegister={() => navigate("/daily-check-in-wizard")}
        />
      )}

      <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <div className="flex flex-col gap-8">
          <header className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Icons.Bird className="h-7 w-7 text-var(--color-focus)" />
              <p className="font-semibold text-var(--color-text)">
                Burnout Radar
              </p>
            </div>

            <Badge variant="light">{user?.name}</Badge>
          </header>

          <section>
            <p className="text-sm text-slate-500">Welcome back</p>
            <Title order={1} className="text-3xl font-bold">
              My page
            </Title>
          </section>

          <section className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(320px,1fr)]">
            <div className="flex flex-col gap-6">
              <HealthOverviewContainer accessToken={accessToken} />
              <InsightsContainer />
            </div>

            <aside className="flex flex-col gap-6">
              <QuoteContainer />
            </aside>
          </section>
        </div>
      </main>
    </>
  );
}
