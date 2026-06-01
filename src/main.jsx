import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import App from "./App.jsx";
import { AppProvider } from "./context/app/app-context.jsx";
import queryClient from "./query-client/query-client-provider.jsx";

// Import the MSW worker
import { worker } from "./mocks/browser";
// Start the mocking service worker
async function prepareApp() {
  await worker.start({
    onUnhandledRequest: "bypass",
    waitUntilReady: true, // این مهمه!
  });
}

prepareApp().then(() => {
  createRoot(document.getElementById("root")).render(
    <QueryClientProvider client={queryClient}>
      <AppProvider>
        <App />
      </AppProvider>
      {/* <ReactQueryDevtools initialIsOpen={false} /> */}
    </QueryClientProvider>,
  );
});
