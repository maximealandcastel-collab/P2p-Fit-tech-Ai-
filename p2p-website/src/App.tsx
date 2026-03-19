import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { lazy, Suspense } from "react";

const Home = lazy(() => import("@/pages/Home"));
const PlatformPage = lazy(() => import("@/pages/PlatformPage"));
const FeaturesPage = lazy(() => import("@/pages/FeaturesPage"));
const CoachAppPage = lazy(() => import("@/pages/CoachAppPage"));
const ClientAppPage = lazy(() => import("@/pages/ClientAppPage"));
const SignInPage = lazy(() => import("@/pages/SignInPage"));
const NotFound = lazy(() => import("@/pages/not-found"));

const queryClient = new QueryClient();

function Router() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black" />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/platform" component={PlatformPage} />
        <Route path="/features" component={FeaturesPage} />
        <Route path="/coach-app" component={CoachAppPage} />
        <Route path="/client-app" component={ClientAppPage} />
        <Route path="/sign-in" component={SignInPage} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
