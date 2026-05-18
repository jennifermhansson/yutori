import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ColorSchemeContext, { type ColorScheme } from "./context/ColorSchemeContext.tsx";
import "@mantine/core/styles.css";
import "@mantine/dates/styles.css";
import "@mantine/notifications/styles.css";

import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import "./index.css";

import App from "./App.tsx";
import { Auth0Provider } from "@auth0/auth0-react";

const domain = import.meta.env.VITE_AUTH0_DOMAIN;
const clientId = import.meta.env.VITE_AUTH0_CLIENT_ID;
const audience = "https://burnoutradar.com/api";

if (!domain || !clientId) {
  throw new Error(
    "Missing Auth0 env vars: set VITE_AUTH0_DOMAIN and VITE_AUTH0_CLIENT_ID.",
  );
}

const queryClient = new QueryClient();

function Root() {
  const [colorScheme, setColorScheme] = useState<ColorScheme>("light");

  return (
    <ColorSchemeContext.Provider value={{ colorScheme, setColorScheme }}>
      <MantineProvider forceColorScheme={colorScheme}>
        <App />
      </MantineProvider>
    </ColorSchemeContext.Provider>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Auth0Provider
      domain={domain}
      clientId={clientId}
      cacheLocation="localstorage"
      useRefreshTokens
      authorizationParams={{
        redirect_uri: `${window.location.origin}/dashboard`,
        audience,
      }}
    >
      <QueryClientProvider client={queryClient}>
        <MantineProvider>
          <Notifications />
          <App />
        </MantineProvider>
      </QueryClientProvider>
    </Auth0Provider>
  </StrictMode>,
);
