import { useState } from "react";
import {
  getTodayDateKey,
  toApiDate,
} from "../features/daily-check-in/utils/dateFormatter";
import { useAuthenticatedUser } from "../hooks/useAuthenticatedUser";
import { useNavigate } from "react-router-dom";
import { Loader } from "@mantine/core";
import MonthlyCalendar from "../features/daily-check-in/components/MonthlyCalendar";
import { useBurnoutScoreData } from "../features/daily-check-in/hooks/useBurnoutScoreData";
import { Icons } from "../components/ui/iconsLibrary";

const CalendarPage = () => {
  const [selectedDate, setSelectedDate] = useState(getTodayDateKey());
  const { accessToken, isLoading, tokenError } = useAuthenticatedUser();
  const navigate = useNavigate();
  const { checkIns } = useBurnoutScoreData("30d", accessToken ?? "");
  const checkInDates = checkIns.map((c) => toApiDate(c.checkInDate));

  if (isLoading) return <Loader color="var(--color-primary)" />;
  if (tokenError) return <p>{tokenError}</p>;

  function handleDateChange(date: string) {
    setSelectedDate(date);
    navigate(`/daily-check-in/${date}`);
  }
  return (
    <div>
      <div className="mx-auto mb-6 max-w-[560px] px-1">
        <div
          className="flex flex-col gap-5 rounded-2xl border border-[var(--color-muted)] bg-[var(--color-surface)] p-7"
          style={{ boxShadow: "var(--shadow-soft)" }}
        >
          <div className="flex items-center justify-center gap-2">
            <h2
              className="text-3xl font-bold"
              style={{ color: "var(--color-main)" }}
            >
              Overview
            </h2>
            <Icons.Calendar
              size={24}
              style={{ color: "var(--icon-health)" }}
            />
          </div>

          <p className="text-sm leading-7 text-[var(--color-muted)]">
            Explore your past check-ins, revisit difficult days, and notice
            moments of balance along the way.
          </p>
          <MonthlyCalendar
            value={selectedDate}
            onChange={handleDateChange}
            checkInDates={checkInDates}
          />
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;
