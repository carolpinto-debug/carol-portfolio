import { useEffect, useState } from "react";

// A tiny router: real paths such as /work/docuproof, handled with the History API.
export const navigate = (to) => {
  history.pushState({}, "", to);
  window.dispatchEvent(new PopStateEvent("popstate"));
};

export function usePath() {
  const [path, setPath] = useState(() => location.pathname);
  useEffect(() => {
    const on = () => setPath(location.pathname);
    window.addEventListener("popstate", on);
    return () => window.removeEventListener("popstate", on);
  }, []);
  return path;
}
