import { createRoot } from "react-dom/client";
import { QueryClientProvider } from "@tanstack/react-query";
import App from "./App.jsx";
import { AppProvider } from "./context/app/app-context.jsx";
import queryClient from "./query-client/query-client-provider.jsx";

async function prepareApp() {
  const { worker } = await import("./mocks/browser");
  await worker.start({
    onUnhandledRequest: "bypass",
    waitUntilReady: true,
  });
}

prepareApp().then(() => {
  createRoot(document.getElementById("root")).render(
    <QueryClientProvider client={queryClient}>
      <AppProvider>
        <App />
      </AppProvider>
    </QueryClientProvider>,
  );
});
