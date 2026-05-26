# Yutori Frontend

This is the frontend application for the Yutori project, built with a modern React stack, designed for high performance, accessibility, and a seamless developer experience.

## 🛠 Tech Stack

**Core Framework & Build**

- **React 19:** JS Framework
- **Vite 8:** Project & build tool and dev server for localhost
- **TypeScript:** Static typing for robust code
- **React Router v7:** Application routing

**UI & Styling**

- **Mantine v9:** Comprehensive UI component library (Hooks, Dates, Modals, Notifications, etc.)
- **Tailwind CSS v4:** Utility-first CSS framework
- **Lucide React:** Icon library
- **Recharts & Mantine Charts:** Data visualization

**State Management & Data Fetching**

- **React Query (TanStack v5):** Asynchronous state management and data fetching and cache
- **Mantine Form:** Form state management and validation

**Authentication**

- **Auth0 React SDK:** Secure user authentication and authorization

**Testing**

- **Vitest:** Blazing fast unit testing
- **Cypress:** End-to-End (E2E) testing

---

## 🚀 Available Scripts

In the project directory, you can run the following commands:

### `npm run dev`

Starts the Vite development server with host exposure (`--host`), making it accessible on your local network.

### `npm run build`

Compiles the TypeScript code (`tsc -b`) and bundles the application for production using Vite.

### `npm run preview`

Boots up a local static web server to preview your production build before deploying.

### `npm run lint`

Runs ESLint across the project to catch formatting issues and enforce code quality.

### `npm run test:unit`

Runs the unit tests using Vitest.

### `npm run test:e2e`

Opens or runs the Cypress End-to-End test runner.

### `npm run test:all`

Runs both unit tests (Vitest) and End-to-End tests (Cypress) sequentially.

---

## 🏗 Setup & Installation

1. **Install dependencies:**

   ```bash
   npm install

   ```

2. **Environment Variables:**
   Create a .env file in the root directory based on .env.example. You will need to configure your Auth0 domain and client IDs here.

`VITE_AUTH0_DOMAIN=your_auth0_domain`
`VITE_AUTH0_CLIENT_ID=your_auth0_client_id`

3. **Start the development server:**

```bash
npm run dev
```

4. **Test**

You can read more in the documentation about [Test](./testing.md)
