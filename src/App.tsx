import { Outlet } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider } from "react-redux";
import { store } from "./stores";

const queryClient = new QueryClient();

export const App = () => (
  <Provider store={store}>
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  </Provider>
);
