import { useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth/AuthContext";

interface ProtectedRouteProps {
  component: React.ComponentType;
  ownerOnly?: boolean;
}

export function ProtectedRoute({ component: Component, ownerOnly = false }: ProtectedRouteProps) {
  const { user, loading, isOwner } = useAuth();
  const [, navigate] = useLocation();

  useEffect(() => {
    if (loading) return;
    if (!user) { navigate("/login"); return; }
    if (ownerOnly && !isOwner) { navigate("/"); return; }
  }, [user, loading, isOwner, ownerOnly, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <svg className="w-10 h-10 animate-spin text-[var(--gold)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="10" strokeOpacity="0.2" />
            <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
          </svg>
          <p className="text-sm text-muted-foreground">Loading…</p>
        </div>
      </div>
    );
  }

  if (!user) return null;
  if (ownerOnly && !isOwner) return null;
  return <Component />;
}
