import { useAuth0 } from '@auth0/auth0-react';
import { useEffect, useState } from 'react';
import { syncAuthenticatedUser } from '../api/users'; 

const Dashboard = () => {
  const { isAuthenticated, isLoading, user, error, getAccessTokenSilently } = useAuth0();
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
        if (!cancelled) setSyncError(null);
      } catch (err) {
        if (!cancelled) setSyncError(err instanceof Error ? err.message : 'Misslyckades att synka användare');
      } finally {
        if (!cancelled) setIsSyncing(false);
      }
    };

    void syncUser();
    return () => { cancelled = true; };
  }, [isAuthenticated, getAccessTokenSilently]);

  if (isLoading) return <div>Laddar...</div>;
  if (error) return <p>Något gick fel: {error.message}</p>;
  
  if (!isAuthenticated) return <p>Du måste logga in för att se denna sida.</p>;

  return (
    <div>
      <h1>Välkommen tillbaka{user?.name ? `, ${user.name}` : ''}</h1>
      {isSyncing ? <p>Synkar data...</p> : null}
      {syncError ? <p style={{ color: 'red' }}>{syncError}</p> : null}
      
      <p>Här kommer er dashboard att ligga framöver.</p>
    </div>
  );
};

export default Dashboard