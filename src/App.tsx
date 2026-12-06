import React, { Suspense, lazy as reactLazy, useEffect, useRef } from "react";
import { isConstrainedDevice } from "@/lib/device";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Outlet, Route, Routes, useLocation } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import ScrollToTop from "./components/ScrollToTop";
import { SiteHeader } from "./components/SiteHeader";
import { Atmosphere } from "./components/Atmosphere";

const queryClient = new QueryClient();

// A failed page-chunk fetch (stale tab after a deploy) would otherwise throw
// during render and blank the screen. Reload once for the fresh bundle instead.
const lazy = <T extends React.ComponentType<any>>(load: () => Promise<{ default: T }>) =>
  reactLazy(() =>
    load().catch((err) => {
      const last = Number(sessionStorage.getItem("hso-chunk-reload-at") || 0);
      if (Date.now() - last > 10000) {
        sessionStorage.setItem("hso-chunk-reload-at", String(Date.now()));
        window.location.reload();
        return new Promise<{ default: T }>(() => {});
      }
      throw err;
    }),
  );

const Index = lazy(() => import("./pages/Index.tsx"));
const NotFound = lazy(() => import("./pages/NotFound.tsx"));
const Auth = lazy(() => import("./pages/Auth.tsx"));
// The shadcn toaster is only used by the sign-in page (every other toast is
// Sonner's), so it loads with that page instead of in the main bundle.
const AuthToaster = lazy(() => import("@/components/ui/toaster").then((m) => ({ default: m.Toaster })));
const About = lazy(() => import("./pages/About.tsx"));
const Contact = lazy(() => import("./pages/Contact.tsx"));
const Privacy = lazy(() => import("./pages/Privacy.tsx"));
const Terms = lazy(() => import("./pages/Terms.tsx"));
const Submit = lazy(() => import("./pages/Submit.tsx"));
const Volunteer = lazy(() => import("./pages/Volunteer.tsx"));
const Donate = lazy(() => import("./pages/Donate.tsx"));
const Category = lazy(() => import("./pages/Category.tsx"));
const SubHub = lazy(() => import("./pages/SubHub.tsx"));
const OpportunityDetail = lazy(() => import("./pages/OpportunityDetail.tsx"));
const Collections = lazy(() => import("./pages/Collections.tsx"));
const RemoteNationwide = lazy(() => import("./pages/RemoteNationwide.tsx"));
const Deadlines = lazy(() => import("./pages/Deadlines.tsx"));
const NycPrograms = lazy(() => import("./pages/NycPrograms.tsx"));
const SharedCollection = lazy(() => import("./pages/SharedCollection.tsx"));
const Profile = lazy(() => import("./pages/Profile.tsx"));
const Unsubscribe = lazy(() => import("./pages/Unsubscribe.tsx"));
const Guide = lazy(() => import("./pages/Guide.tsx"));
const StateHub = lazy(() => import("./pages/StateHub.tsx"));

function PageFallback() {
  return (
    // Reserve a stable chunk of viewport height so the layout doesn't
    // jump as the lazy route resolves. No skeleton, no flash.
    <div aria-hidden="true" className="min-h-[70vh]" />
  );
}

function WarmRouteCache() {
  useEffect(() => {
    // Pages that pull in the full catalogue are only warmed on larger screens with
    // a decent connection (see isConstrainedDevice).
    const constrained = isConstrainedDevice();
    const warm = () => {
      void import("./pages/About.tsx");
      void import("./pages/Contact.tsx");
      void import("./pages/Privacy.tsx");
      void import("./pages/Submit.tsx");
      void import("./pages/Volunteer.tsx");
      void import("./pages/Donate.tsx");
      void import("./pages/Terms.tsx");
      if (constrained) return;
      void import("./pages/Collections.tsx");
      void import("./pages/Profile.tsx");
      void import("./pages/Category.tsx");
      void import("./pages/Deadlines.tsx");
      void import("./pages/OpportunityDetail.tsx");
    };

    let cancel = () => {};
    const schedule = () => {
      if ("requestIdleCallback" in window) {
        const idleId = window.requestIdleCallback(warm, { timeout: 1800 });
        cancel = () => window.cancelIdleCallback(idleId);
      } else {
        const timeoutId = setTimeout(warm, 650);
        cancel = () => clearTimeout(timeoutId);
      }
    };
    // Warm only after the page has loaded: warming on the first idle moment
    // started these downloads while the current page's own data was still
    // arriving, and on a phone connection they competed with it.
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.removeEventListener("load", schedule);
      cancel();
    };
  }, []);

  return null;
}

/**
 * Fades route content in on navigation — but never on the very first paint.
 *
 * The transition used to run on initial mount too, which meant the page began
 * at opacity 0 and the Largest Contentful Paint waited for the animation. The
 * first render is now unanimated; only subsequent route changes transition.
 */
function RouteTransition({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    isFirstRender.current = false;
  }, []);

  return (
    <div key={location.pathname} className={isFirstRender.current ? undefined : "hso-route-enter"}>
      {children}
    </div>
  );
}

const AppShell = () => {
  return (
    <>
      <Atmosphere />
      <div className="relative z-10">
        <SiteHeader />
        {/* Suspense lives INSIDE the shell so the header stays mounted
            during lazy route loads — no nav flicker on page changes. */}
        <Suspense fallback={<PageFallback />}>
          <RouteTransition>
            <Outlet />
          </RouteTransition>
        </Suspense>
      </div>
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
      <Sonner />
      <BrowserRouter>
        <WarmRouteCache />
        <ScrollToTop />
        <Routes>
          <Route
            path="/auth"
            element={
              <Suspense fallback={<PageFallback />}>
                <Auth />
                <AuthToaster />
              </Suspense>
            }
          />
          <Route element={<AppShell />}>
            <Route path="/" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/submit" element={<Submit />} />
              <Route path="/volunteer" element={<Volunteer />} />
              <Route path="/donate" element={<Donate />} />
              <Route path="/categories/:slug" element={<Category />} />
              <Route path="/categories/:slug/:sub" element={<SubHub />} />
              <Route path="/opportunities/:id" element={<OpportunityDetail />} />
              <Route path="/remote" element={<RemoteNationwide />} />
              <Route path="/deadlines" element={<Deadlines />} />
              <Route path="/nyc-programs-for-high-school-students" element={<NycPrograms />} />
              <Route path="/collections" element={<Collections />} />
              <Route path="/collections/:id" element={<SharedCollection />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/unsubscribe" element={<Unsubscribe />} />
              <Route path="/guides/:slug" element={<Guide />} />
              <Route path="/states/:state" element={<StateHub />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
  </QueryClientProvider>
);

export default App;
