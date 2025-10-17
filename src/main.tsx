import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import App from "./App";
import { useUIStore } from "./store/uiStore";

const queryClient = new QueryClient();

// eslint-disable-next-line react-refresh/only-export-components
function InitTheme() {
  const darkMode = useUIStore((s) => s.darkMode);
  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);
  return null;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <InitTheme />
      <App />
    </QueryClientProvider>
  </StrictMode>
);
