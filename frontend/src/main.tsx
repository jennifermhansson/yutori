import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "@mantine/core/styles.css";

import { MantineProvider } from "@mantine/core";

import "./index.css";

import App from "./App.tsx";
import { Auth0Provider } from "@auth0/auth0-react";

const domain = "dev-cm28dlds0zm3ogi1.eu.auth0.com";
const clientId = "mXcz9w7D8ibQn9NnuXLA0xdlJqTQjnlx";
const audience = "https://burnoutradar.com/api";

if (!domain || !clientId) {
  throw new Error(
    "Missing Auth0 env vars: set VITE_AUTH0_DOMAIN and VITE_AUTH0_CLIENT_ID.",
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
      <MantineProvider>
        <App />
      </MantineProvider>
    </Auth0Provider>
  </StrictMode>,
);
