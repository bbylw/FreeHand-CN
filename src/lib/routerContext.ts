import { createContext, useContext } from "react";

export interface RouteState {
  pathname: string;
  hash: string;
  page: "home" | "docs";
  docSlug: string;
}

export interface RouterContextValue {
  route: RouteState;
  navigate: (to: string) => void;
}

export const RouterContext = createContext<RouterContextValue | null>(null);

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error("useRouter must be used inside RouterProvider");
  }
  return ctx;
}
