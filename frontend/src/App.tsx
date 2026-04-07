import { useAuth0 } from '@auth0/auth0-react';
import LogoutButton from './components/login/LogoutButton';
import LoginButton from './components/login/LoginButton';
import { useAuthenticatedUser } from './hooks/useAuthenticatedUser';

function App() {
  const { isAuthenticated, isLoading, error } = useAuth0();

  const { user, accessToken } = useAuthenticatedUser();

  if (isLoading) return <div>Loading...</div>;

  if (isLoading) {
    return (
      <div className="app-container">
        <div className="loading-state">
          <div className="loading-text">Loading...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-container">
        <div className="error-state">
          <div className="error-title">Oops!</div>
          <div className="error-message">Something went wrong</div>
          <div className="error-sub-message">{error.message}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <h1 className="main-title">Hello Olives</h1>

      {isAuthenticated ? (
        <div className="logged-in-section">
          <div className="logged-in-message">
            ✅ Successfully authenticated!
          </div>
          <div>
            <h1>Welcome, {user?.name}</h1>
            <p>Access Token: {accessToken}</p>
          </div>

          <LogoutButton />
        </div>
      ) : (
        <div className="action-card">
          <p className="action-text">
            Get started by signing in to your account
          </p>
          <LoginButton />
        </div>
      )}
    </div>
  );
}

export default App;
