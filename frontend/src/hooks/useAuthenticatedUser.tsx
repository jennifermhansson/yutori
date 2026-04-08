import { useAuth0 } from '@auth0/auth0-react';
import { useEffect, useState } from 'react';

export function useAuthenticatedUser() {
  const { user, isAuthenticated, isLoading, getAccessTokenSilently } =
    useAuth0();
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [tokenError, setTokenError] = useState<string | null>(null);

  useEffect(() => {
    if (isAuthenticated && !isLoading) {
      getAccessTokenSilently({
        authorizationParams: {
          audience: 'https://burnoutradar.com/api',
          scope: 'openid profile email',
        },
      })
        .then((token) => {
          setTokenError(null);
          setAccessToken(token);
        })
        .catch((error: unknown) => {
          const message =
            error instanceof Error
              ? error.message
              : 'Failed to get access token';
          setTokenError(message);
          setAccessToken(null);
        });
    }
  }, [isAuthenticated, isLoading, getAccessTokenSilently]);

  return {
    user,
    accessToken,
    tokenError,
    isAuthenticated,
    isLoading,
  };
}
