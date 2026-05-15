import { useEffect, useState, useCallback } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { I18nProvider } from "@/lib/i18n/I18nProvider";
import { AuthProvider, useAuth } from "@/lib/auth/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { WelcomePopup } from "@/components/WelcomePopup";
import { usePageTracking } from "@/lib/analytics";
import { HomePage } from "@/pages/HomePage";
import { NotebookLMPage } from "@/pages/NotebookLMPage";
import { AboutPage } from "@/pages/AboutPage";
import { ContactPage } from "@/pages/ContactPage";
import { PrivacyPage } from "@/pages/PrivacyPage";
import { TermsPage } from "@/pages/TermsPage";
import { AdminPage } from "@/pages/AdminPage";
import { NotFound } from "@/pages/NotFound";
import { LoginPage } from "@/pages/LoginPage";
import { SignupPage } from "@/pages/SignupPage";
import { DashboardPage } from "@/pages/DashboardPage";
import { AIAssistantPage } from "@/pages/AIAssistantPage";
import { FlashcardsPage } from "@/pages/FlashcardsPage";
import { FocusModePage } from "@/pages/FocusModePage";
import { ForumPage } from "@/pages/ForumPage";
import { ToolsPage } from "@/pages/ToolsPage";

function applyStoredTheme() {
  try {
    const stored = localStorage.getItem("theme");
    if (stored === "dark") { document.documentElement.classList.add("dark"); }
    else if (!stored && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      document.documentElement.classList.add("dark");
    }
  } catch {}
}

interface WelcomeState { show: boolean; isNew: boolean; isOwner: boolean; userName: string; }

function Router() {
  const { user } = useAuth();
  const [welcome, setWelcome] = useState<WelcomeState | null>(null);

  useEffect(() => { applyStoredTheme(); }, []);
  usePageTracking();

  /* Check sessionStorage for pending welcome popup */
  useEffect(() => {
    if (!user) return;
    try {
      const raw = sessionStorage.getItem("zm_welcome");
      if (!raw) return;
      const data = JSON.parse(raw) as WelcomeState;
      sessionStorage.removeItem("zm_welcome");
      if (data.show) setWelcome(data);
    } catch {}
  }, [user]);

  const closeWelcome = useCallback(() => setWelcome(null), []);

  return (
    <>
      {welcome && (
        <WelcomePopup
          isOwner={welcome.isOwner}
          isNew={welcome.isNew}
          userName={welcome.userName}
          onClose={closeWelcome}
        />
      )}

      <Switch>
        {/* Public routes */}
        <Route path="/" component={HomePage} />
        <Route path="/notebooklm-guide" component={NotebookLMPage} />
        <Route path="/about" component={AboutPage} />
        <Route path="/contact" component={ContactPage} />
        <Route path="/privacy" component={PrivacyPage} />
        <Route path="/terms" component={TermsPage} />
        <Route path="/login" component={LoginPage} />
        <Route path="/signup" component={SignupPage} />

        {/* Public platform pages (can view without account, some features require auth) */}
        <Route path="/forum" component={ForumPage} />

        {/* Protected routes — require login */}
        <Route path="/dashboard">
          <ProtectedRoute component={DashboardPage} />
        </Route>
        <Route path="/ai-assistant">
          <ProtectedRoute component={AIAssistantPage} />
        </Route>
        <Route path="/flashcards">
          <ProtectedRoute component={FlashcardsPage} />
        </Route>
        <Route path="/focus">
          <ProtectedRoute component={FocusModePage} />
        </Route>
        <Route path="/tools">
          <ProtectedRoute component={ToolsPage} />
        </Route>

        {/* Owner-only admin panel */}
        <Route path="/zm-admin" component={AdminPage} />

        <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  return (
    <I18nProvider>
      <AuthProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
      </AuthProvider>
    </I18nProvider>
  );
}

export default App;
