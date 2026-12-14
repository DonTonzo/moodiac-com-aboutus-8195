import { lazy, Suspense } from 'react';
import { useLanguage } from './components/language';
import { Redirect, Route, Router, Switch, useLocation } from "wouter";
import Home from "./pages/home";
import Pricing from "./pages/pricing";
import About from "./pages/about";
import Work from "./pages/work";
import Project from "./pages/project";
import AiToolkit from "./pages/ai-toolkit";
import DomIntel from "./pages/dom-intel";
import { domIntelPath } from "./lib/dom-intel-copy";
import { CurrencyProvider, Shell, ButtonLink } from "./components/studio";
import { Provider } from "./components/provider";
import { ThemeProvider } from "./components/theme";
import { LanguageProvider } from './components/language';
import { AgentFeedback } from "@runablehq/website-runtime";
import { ServicePage, ServicesHub } from './pages/services';
import { Imprint, Privacy, Terms } from './pages/legal';
import { isSocialPath } from './lib/social-route';

const Social = lazy(() => import('./pages/social/social'));

function App() {
  const [path] = useLocation();
  return (
    <Provider>
      {isSocialPath(path) ? (
        <Suspense fallback={<main aria-busy="true">Loading Moodiac Social…</main>}>
          <Social />
        </Suspense>
      ) : <CurrencyProvider>
        <LanguageProvider>
          <ThemeProvider>
            <LocalizedRoutes />
          </ThemeProvider>
        </LanguageProvider>
      </CurrencyProvider>}
      {/* Do not remove — off by default, activated by parent iframe via postMessage */}
      {import.meta.env.DEV && <AgentFeedback />}
    </Provider>
  );
}

function LocalizedRoutes() {
  const { language, t } = useLanguage();
  return <Router base={`/${language}`}>
          <Shell>
            <Switch>
              <Route path="/" component={Home} />
              <Route path="/services" component={ServicesHub} />
              <Route path="/services/:slug">{(params) => <ServicePage slug={params.slug} />}</Route>
              <Route path="/websites" component={Pricing} />
              <Route path="/creative"><Redirect to={`/services${window.location.search}${window.location.hash}`} replace /></Route>
              <Route path="/work" component={Work} />
              <Route path="/about" component={About} />
              <Route path="/start" component={Project} />
              <Route path="/ai-toolkit" component={AiToolkit} />
              <Route path={domIntelPath} component={DomIntel} />
              <Route path="/imprint" component={Imprint} />
              <Route path="/privacy" component={Privacy} />
              <Route path="/terms" component={Terms} />
              <Route>
                <section className="page-hero container">
                  <h1>{t("Wrong turn.")}<br />{t("Good company.")}</h1>
                  <p>{t("This page doesn’t exist, but your next great website could.")}</p>
                  <ButtonLink to="/">{t("Back to the good stuff")}</ButtonLink>
                </section>
              </Route>
            </Switch>
          </Shell>
  </Router>;
}

export default App;
