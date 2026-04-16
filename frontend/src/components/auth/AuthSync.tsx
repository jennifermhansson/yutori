import { useEffect, useRef, useState } from "react";
import { syncAuthenticatedUser } from "../../api/users";
import { useAuthenticatedUser } from "../../hooks/useAuthenticatedUser";

export default function AuthSync() {
  const { isAuthenticated, isLoading, accessToken, tokenError } =
    useAuthenticatedUser();

  const hasSyncedRef = useRef(false);
  const [syncError, setSyncError] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated || isLoading || !accessToken) {
      hasSyncedRef.current = false;
      return;
    }

    if (hasSyncedRef.current) return;

    let cancelled = false;

    const runSync = async () => {
      try {
        await syncAuthenticatedUser(accessToken);

        if (cancelled) return;

        hasSyncedRef.current = true;
        setSyncError(null);
      } catch (error: unknown) {
        if (cancelled) return;

        setSyncError(
          error instanceof Error
            ? error.message
            : "Failed to sync authenticated user",
        );
      }
    };

    void runSync();

    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, isLoading, accessToken]);

  const errorMessage = tokenError ?? syncError;

  return errorMessage ? <p>{errorMessage}</p> : null;
}
