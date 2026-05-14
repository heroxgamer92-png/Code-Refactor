import { useEffect } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { I18nProvider } from "@/lib/i18n/I18nProvider";
import { usePageTracking } from "@/lib/analytics";
import { HomePage } from "@/pages/HomePage";
import { NotebookLMPage } from "@/pages/NotebookLMPage";
import { AboutPage } from "@/pages/AboutPage";
import { ContactPage } from "@/pages/ContactPage";
import { PrivacyPage } from "@/pages/PrivacyPage";
import { TermsPage } from "@/pages/TermsPage";
import { AdminPage } from "@/pages/AdminPage";
import { NotFound } from "@/pages/NotFound";

function applyStoredTheme() {
  try {
    const stored = localStorage.getItem("theme");
    if (stored === "dark") {
      document.documentElement.classList.add("dark");
    } else if (!stored && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      document.documentElement.classList.add("dark");
    }
  } catch {}
}

function Router() {
  useEffect(() => { applyStoredTheme(); }, []);
  usePageTracking();

  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/notebooklm-guide" component={NotebookLMPage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/privacy" component={PrivacyPage} />
      <Route path="/terms" component={TermsPage} />
      {/* Hidden admin panel — not linked publicly */}
      <Route path="/zm-admin" component={AdminPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <I18nProvider>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <Router />
      </WouterRouter>
    </I18nProvider>
  );
}

export default App;
