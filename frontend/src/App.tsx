import { useAuth0 } from '@auth0/auth0-react';
import { useEffect, useState } from 'react';
import { syncAuthenticatedUser } from './api/users';

function App() {
  const {
    isAuthenticated,
    isLoading,
    user,
    error,
    loginWithRedirect,
    logout,
    getAccessTokenSilently,
  } = useAuth0();
  const [syncError, setSyncError] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) return;

    let cancelled = false;

    const syncUser = async () => {
      setIsSyncing(true);

      try {
        const accessToken = await getAccessTokenSilently({
          authorizationParams: {
            audience: 'https://burnoutradar.com/api',
            scope: 'openid profile email',
          },
        });

        await syncAuthenticatedUser(accessToken);

        if (!cancelled) {
          setSyncError(null);
        }
      } catch (error) {
        if (!cancelled) {
          setSyncError(
            error instanceof Error ? error.message : 'Failed to sync user',
          );
        }
      } finally {
        if (!cancelled) {
          setIsSyncing(false);
        }
      }
    };

    void syncUser();
    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, getAccessTokenSilently]);

  if (isLoading) return <div>Loading...</div>;

  if (error) {
    return (
      <main className="app-container">
        <p>Something went wrong: {error.message}</p>
      </main>
    );
  }

  if (!isAuthenticated) {
    return (
      <main className="app-container">
        <button onClick={() => loginWithRedirect()}>Log in</button>
      </main>
    );
  }

  return (
    <main className="app-container">
      <h1>Welcome{user?.name ? `, ${user.name}` : ''}</h1>
      <button
        onClick={() =>
          logout({ logoutParams: { returnTo: window.location.origin } })
        }
      >
        Log out
      </button>
      {isSyncing ? <p>Syncing user...</p> : null}
      {syncError ? <p>Could not sync user: {syncError}</p> : null}
    </main>
  );
}

export default App;
