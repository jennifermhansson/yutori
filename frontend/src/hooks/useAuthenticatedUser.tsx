import { useAuth0 } from "@auth0/auth0-react";
import { useEffect, useState } from "react";

export function useAuthenticatedUser() {
  const { user, isAuthenticated, isLoading, getAccessTokenSilently } =
    useAuth0();

  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [tokenError, setTokenError] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated || isLoading) return;

    let cancelled = false;

    const loadToken = async () => {
      try {
        const token = await getAccessTokenSilently({
          authorizationParams: {
            audience: "https://burnoutradar.com/api",
            scope: "openid profile email",
          },
        });

        if (cancelled) return;

        setAccessToken(token);
        setTokenError(null);
      } catch (error: unknown) {
        if (cancelled) return;

        setAccessToken(null);
        setTokenError(
          error instanceof Error ? error.message : "Failed to get access token",
        );
      }
    };

    void loadToken();

    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, isLoading, getAccessTokenSilently]);

  return {
    user,
    isAuthenticated,
    isLoading,
    accessToken: isAuthenticated ? accessToken : null,
    tokenError: isAuthenticated ? tokenError : null,
  };
}
