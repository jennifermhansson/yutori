import { useEffect, useState } from "react";
import type { DailyCheckInFormData } from "../../types/dailyCheckin";
import DailyCheckInForm from "./DailyCheckInForm";
import { getTodayDailyReport } from "../../api/dailyReport";

interface DailyCheckInWidgetProps {
  accessToken: string;
}

export const DailyCheckInWidget = ({
  accessToken,
}: DailyCheckInWidgetProps) => {
  const [report, setReport] = useState<DailyCheckInFormData | null>(null);
  const [loadingReport, setLoadingReport] = useState(true);
  const [viewMode, setViewMode] = useState<"view" | "create" | "edit">("view");

  useEffect(() => {
    async function fetchReport() {
      try {
        setReport(await getTodayDailyReport(accessToken));
      } catch (error) {
        console.error(error);
      } finally {
        setLoadingReport(false);
      }
    }

    void fetchReport();
  }, [accessToken]);

  if (loadingReport) return <p>Loading...</p>;

  // CREATE MODE
  if (viewMode === "create") {
    return (
      <div>
        <DailyCheckInForm
          accessToken={accessToken}
          mode="create"
          onSuccess={(data) => {
            setReport(data);
            setViewMode("view");
          }}
        />
        <button onClick={() => setViewMode("view")}>Cancel</button>
      </div>
    );
  }

  // EDIT MODE
  if (viewMode === "edit") {
    return (
      <div>
        <DailyCheckInForm
          accessToken={accessToken}
          initialData={report ?? undefined}
          mode="edit"
          onSuccess={(data) => {
            setReport(data);
            setViewMode("view");
          }}
        />
        <button onClick={() => setViewMode("view")}>Cancel</button>
      </div>
    );
  }

  // VIEW MODE

  // No report and encorage to fill the daylyreport
  if (!report) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
        <div className="bg-white w-52 max-w-sm rounded-xl p-7 text-center shadow-xl shadow-black/30">
          <p className="mb-4 text-s text-main">
            You haven't created <br />a report for today!
          </p>

          <button
            className="rounded-lg bg-primary px-3 py-3 font-semibold text-inverted shadow-sm transition hover:bg-primary-hover mx-auto"
            onClick={() => setViewMode("create")}
          >
            Register your day
          </button>
        </div>
      </div>
    );
  }

  // Report finns
  return (
    <div>
      <h2>Todays report</h2>

      <ul>
        <li>Sleep: {report.sleepHours}h</li>
        <li>Rating: {report.sleepRating}</li>
        <li>Walked: {report.didWalk ? "Yes" : "No"}</li>
        <li>Workout: {report.didWorkout ? "Yes" : "No"}</li>
        <li>Reflection: {report.didReflection ? "Yes" : "No"}</li>
        <li>Sick: {report.isSick ? "Yes" : "No"}</li>
      </ul>

      <button onClick={() => setViewMode("edit")}>Edit today's check-in</button>
    </div>
  );
};
