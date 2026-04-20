import { useEffect, useState } from "react";
import { getTodaysReport } from "../api/getTodaysReport";
import { useAuthenticatedUser } from "../hooks/useAuthenticatedUser";
import type { DailyCheckInFormData } from "../types/dailyCheckin";
import DailyCheckInForm from "../components/dailyCheckIn/DailyCheckInForm";

export default function Dashboard() {
  const { accessToken, isAuthenticated, isLoading } = useAuthenticatedUser();

  const [report, setReport] = useState<DailyCheckInFormData | null>(null);
  const [loadingReport, setLoadingReport] = useState(true);

  const [viewMode, setViewMode] = useState<"view" | "create" | "edit">("view");

  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated || !accessToken) {
      setLoadingReport(false);
      return;
    }

    const token = accessToken;

    async function fetchReport() {
      try {
        const data = await getTodaysReport(token);
        setReport(data);
      } catch (error: unknown) {
        if (
          error instanceof Error &&
          "status" in error &&
          error.status === 404
        ) {
          setReport(null);
        } else {
          console.error(error);
        }
      } finally {
        setLoadingReport(false);
      }
    }

    void fetchReport();
  }, [accessToken, isAuthenticated, isLoading]);

  //  loading state
  if (isLoading || loadingReport) return <p>Laddar...</p>;

  //  CREATE MODE
  if (viewMode === "create") {
    return (
      <div>
        <DailyCheckInForm
          accessToken={accessToken!}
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
          accessToken={accessToken!}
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

  // Ingen report
  if (!report) {
    return (
      <div>
        <p>Finns inget att hämta</p>

        <button onClick={() => setViewMode("create")}>
          Create today’s check-in
        </button>
      </div>
    );
  }

  // Report finns
  return (
    <div>
      <h2>Dagens rapport</h2>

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
}
