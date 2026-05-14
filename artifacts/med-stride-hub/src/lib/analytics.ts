import { useEffect } from "react";
import { useLocation } from "wouter";

function getOrCreateSession(): string {
  try {
    let id = sessionStorage.getItem("zm_session");
    if (!id) {
      id = typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : Math.random().toString(36).slice(2);
      sessionStorage.setItem("zm_session", id);
    }
    return id;
  } catch {
    return "unknown";
  }
}

export function usePageTracking() {
  const [location] = useLocation();

  useEffect(() => {
    const sessionId = getOrCreateSession();
    fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sessionId,
        page: location,
        referrer: typeof document !== "undefined" ? document.referrer : "",
      }),
      keepalive: true,
    }).catch(() => {});
  }, [location]);
}
