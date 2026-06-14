import { useEffect, useState, useCallback } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { I18nProvider } from "@/lib/i18n/I18nProvider";
import { AuthProvider, useAuth } from "@/lib/auth/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { WelcomePopup } from "@/components/WelcomePopup";
import { usePageTracking } from "@/lib/analytics";
import { HomePage } from "@/pages/HomePage";
import { AboutPage } from "@/pages/AboutPage";
import { ContactPage } from "@/pages/ContactPage";
import { PrivacyPage } from "@/pages/PrivacyPage";
import { TermsPage } from "@/pages/TermsPage";
import { AdminPage } from "@/pages/AdminPage";
import { NotFound } from "@/pages/NotFound";
import { LoginPage } from "@/pages/LoginPage";
import { SignupPage } from "@/pages/SignupPage";
import { DashboardPage } from "@/pages/DashboardPage";
import { ProfilePage } from "@/pages/ProfilePage";
import { AIAssistantPage } from "@/pages/AIAssistantPage";
import { FlashcardsPage } from "@/pages/FlashcardsPage";
import { FocusModePage } from "@/pages/FocusModePage";
import { ForumPage } from "@/pages/ForumPage";
import { ToolsPage } from "@/pages/ToolsPage";
import { PremiumPage } from "@/pages/PremiumPage";
import { StudyFlowPage } from "@/pages/StudyFlowPage";
import { StudyPlannerPage } from "@/pages/StudyPlannerPage";
import { StudyTwinPage } from "@/pages/StudyTwinPage";
import { ExamPanicPage } from "@/pages/ExamPanicPage";
import { StudyProfilePage } from "@/pages/StudyProfilePage";
import { StudyHistoryPage } from "@/pages/StudyHistoryPage";

interface WelcomeState { show: boolean; isNew: boolean; isOwner: boolean; userName: string; }

function Router() {
  const { user } = useAuth();
  const [welcome, setWelcome] = useState<WelcomeState | null>(null);

  usePageTracking();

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
        <Route path="/premium" component={PremiumPage} />
        <Route path="/about" component={AboutPage} />
        <Route path="/contact" component={ContactPage} />
        <Route path="/privacy" component={PrivacyPage} />
        <Route path="/terms" component={TermsPage} />
        <Route path="/login" component={LoginPage} />
        <Route path="/signup" component={SignupPage} />
        <Route path="/forum" component={ForumPage} />

        {/* Protected platform routes */}
        <Route path="/dashboard"><ProtectedRoute component={DashboardPage} /></Route>
        <Route path="/profile"><ProtectedRoute component={ProfilePage} /></Route>
        <Route path="/ai-assistant"><ProtectedRoute component={AIAssistantPage} /></Route>
        <Route path="/flashcards"><ProtectedRoute component={FlashcardsPage} /></Route>
        <Route path="/focus"><ProtectedRoute component={FocusModePage} /></Route>
        <Route path="/tools"><ProtectedRoute component={ToolsPage} /></Route>
        <Route path="/study-flow"><ProtectedRoute component={StudyFlowPage} /></Route>
        <Route path="/study-planner"><ProtectedRoute component={StudyPlannerPage} /></Route>
        <Route path="/study-twin"><ProtectedRoute component={StudyTwinPage} /></Route>
        <Route path="/exam-panic"><ProtectedRoute component={ExamPanicPage} /></Route>
        <Route path="/study-profile"><ProtectedRoute component={StudyProfilePage} /></Route>
        <Route path="/study-history"><ProtectedRoute component={StudyHistoryPage} /></Route>

        {/* Hidden admin panel */}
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
