import { createRoot } from "react-dom/client";
import "./index.css";
import NoteHiveRouter from "./router/NoteHiveRouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "./contexts/authContext";
const queryClient = new QueryClient();
createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <NoteHiveRouter />
    </AuthProvider>
  </QueryClientProvider>,
);
