import { useEffect, useState } from "react";

export type Route = "home" | "contact";

function parseHash(): Route {
  const h = window.location.hash.replace(/^#/, "");
  return h.startsWith("/contact") ? "contact" : "home";
}

/** Lightweight hash-based router so the Contact page lives at #/contact. */
export function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(() =>
    typeof window === "undefined" ? "home" : parseHash()
  );

  useEffect(() => {
    const onChange = () => setRoute(parseHash());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return route;
}
