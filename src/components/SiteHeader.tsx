import { Suspense, lazy, useEffect, useLayoutEffect, useRef, useState } from "react";
import { isConstrainedDevice } from "@/lib/device";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Bookmark, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useShelfCount } from "@/store/collections";
import { authRedirectHref, localSignOut, useAuthSession } from "@/hooks/useAuthSession";
import { cn } from "@/lib/utils";
import { ProfileButton } from "@/components/HeaderProfileButton";
import { whenPageSettled } from "@/lib/whenPageSettled";
import { toast } from "sonner";

/**
 * The shelf panel is code-split, but the chunk used to start downloading only
 * on the first click — so that click did nothing for a round trip and the
 * panel then appeared with no transition. Prefetching on idle (and again on
 * hover) means the module is already in memory when the button is pressed.
 */
const importCollectionsPanel = () => import("@/components/CollectionsPanel");
const CollectionsPanel = lazy(() =>
  importCollectionsPanel().then((module) => ({ default: module.CollectionsPanel })),
);

/**
 * The signed-in profile menu and the phone menu sheet use Radix dropdown and
 * dialog code (about 70 KB) that no page needs for its first paint. They load
 * as their own chunk on idle, or on first hover, focus or touch of a menu
 * button, so opening a menu is still instant.
 */
const importHeaderMenus = () => import("@/components/HeaderMenus");
const UserMenu = lazy(() => importHeaderMenus().then((m) => ({ default: m.UserMenu })));
const MobileMenu = lazy(() => importHeaderMenus().then((m) => ({ default: m.MobileMenu })));

function useScrolled(threshold = 8) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

const NAV_ITEMS = [
  { to: "/deadlines", label: "Deadlines" },
  { to: "/about", label: "About" },
  { to: "/submit", label: "Submit" },
  { to: "/volunteer", label: "HSO Internships" },
  { to: "/collections", label: "Collections" },
  { to: "/contact", label: "Contact" },
  { to: "/donate", label: "Donate" },
];

/**
 * Desktop nav with an active pill that slides between tabs.
 *
 * Previously each link toggled its own background, so the active state cut
 * instantly from one tab to the next. A single shared indicator measured
 * against the active link travels between them instead, which is what makes
 * a tab bar feel continuous rather than switched.
 */
function DesktopNav({ pathname }: { pathname: string }) {
  const navRef = useRef<HTMLElement>(null);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);

  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const measure = () => {
      // Below the md breakpoint the nav is display:none, so every offset reads
      // 0. Measuring then would park a zero-width pill at the left edge, which
      // would animate out from there on the first desktop render.
      if (!nav.offsetWidth) return;

      const active = nav.querySelector<HTMLElement>('[data-active="true"]');
      if (!active) {
        setPill(null);
        return;
      }
      setPill({ left: active.offsetLeft, width: active.offsetWidth });
    };

    measure();
    // Fonts landing late change link widths, which would leave the pill
    // measured against stale geometry.
    const ro = new ResizeObserver(measure);
    ro.observe(nav);
    void document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [pathname]);

  return (
    <nav
      ref={navRef}
      className="relative hidden items-center justify-center gap-1 rounded-full border border-white/65 bg-card/45 px-1.5 py-1 text-sm font-bold text-foreground/75 shadow-[inset_0_1px_0_hsl(0_0%_100%/0.65)] md:flex"
    >
      {pill && (
        <span
          aria-hidden="true"
          className="hso-nav-indicator"
          style={{
            transform: `translateX(${pill.left}px)`,
            width: pill.width,
            top: 4,
            bottom: 4,
            left: 0,
          }}
        />
      )}
      {NAV_ITEMS.map((item) => {
        const active = pathname === item.to;
        return (
          <Link
            key={item.to}
            to={item.to}
            data-active={active}
            className={cn(
              "relative z-10 rounded-full px-3 py-1.5 transition-colors duration-300",
              active ? "text-cream" : "hover:text-coral",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function SiteHeader() {
  const { session } = useAuthSession();
  const [showShelf, setShowShelf] = useState(false);
  const [shelfPanelLoaded, setShelfPanelLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // The menu sheet mounts on first open and stays mounted for its close animation.
  const [menuMounted, setMenuMounted] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const scrolled = useScrolled();
  const totalSaved = useShelfCount();

  useEffect(() => {
    if (showShelf) setShelfPanelLoaded(true);
  }, [showShelf]);

  useEffect(() => {
    if (menuOpen) setMenuMounted(true);
  }, [menuOpen]);

  // The menus chunk is small: fetch it once the page has settled (well after
  // its first paint), so the first tap on a menu opens it at once.
  useEffect(() => whenPageSettled(() => void importHeaderMenus()), []);

  // Fetch the shelf chunk during idle time so the first open is instant. It
  // includes the full catalogue, so phones and slow connections skip this and
  // load it when the shelf is opened (or hovered/focused) instead.
  useEffect(() => {
    if (isConstrainedDevice()) return;
    return whenPageSettled(() => void importCollectionsPanel());
  }, []);

  const onSignOut = async () => {
    try {
      await localSignOut();
      setMenuOpen(false);
      toast.success("Signed out");
      navigate("/");
    } catch (error: any) {
      toast.error(error.message ?? "Could not sign out");
    }
  };

  const close = () => setMenuOpen(false);
  const goAuth = () => {
    const returnTo = location.pathname + location.search;
    if (returnTo.startsWith("/auth")) {
      navigate("/auth");
      return;
    }
    // authRedirectHref saves the current scroll position so ScrollToTop can
    // restore it after the user finishes signing in.
    navigate(authRedirectHref(returnTo));
  };

  const userEmail = session?.user.email ?? "";
  const userInitial = (userEmail[0] || "?").toUpperCase();

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[100] w-full px-2 pt-2 transition-transform duration-300">
        <div
          className={cn(
            "hso-nav-shell mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-2 overflow-visible rounded-2xl px-4 md:grid md:h-auto md:grid-cols-[1fr_auto_1fr] md:rounded-[1.35rem] md:px-4 md:py-2.5",
            scrolled && "shadow-[inset_0_1px_0_hsl(0_0%_100%/0.76),0_18px_56px_-36px_hsl(var(--ink)/0.58)]",
          )}
        >
          <Link
            to="/"
            aria-label="HSO - High School Opportunity"
            onClick={(e) => {
              // If already on the homepage, prevent navigation noise and just
              // scroll smoothly to the top. Otherwise let the router navigate
              // normally — ScrollToTop will reset position.
              if (location.pathname === "/") {
                e.preventDefault();
                const prefersReduced = window.matchMedia(
                  "(prefers-reduced-motion: reduce)",
                ).matches;
                window.scrollTo({
                  top: 0,
                  left: 0,
                  behavior: prefersReduced ? "auto" : "smooth",
                });
              }
            }}
            className="group flex shrink-0 items-center overflow-visible py-1 font-display text-xl font-black leading-[1.15] tracking-tight sm:text-2xl"
          >
            <span className="text-ink">H</span>
            <span className="hso-reveal hidden md:inline"><span className="hso-reveal-inner text-ink">igh&nbsp;</span></span>
            <span className="text-coral">S</span>
            <span className="hso-reveal hidden md:inline"><span className="hso-reveal-inner text-ink">chool&nbsp;</span></span>
            <span className="text-sage">O</span>
            <span className="hso-reveal hidden md:inline"><span className="hso-reveal-inner text-ink">pportunity</span></span>
          </Link>

          <DesktopNav pathname={location.pathname} />

          <div className="flex shrink-0 items-center justify-end gap-1 md:gap-2">
            <Button onClick={() => setShowShelf((open) => !open)} onPointerEnter={() => void importCollectionsPanel()} onFocus={() => void importCollectionsPanel()} variant="ghost" size="sm" className="group relative hidden rounded-full font-bold md:inline-flex" aria-expanded={showShelf}>
              <Bookmark className="mr-1.5 h-4 w-4" /> My Shelf
              {totalSaved > 0 && (
                <span className="ml-1.5 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-coral px-1.5 text-[10px] font-bold leading-none text-coral-foreground ring-1 ring-coral/20 transition-colors group-hover:bg-cream group-hover:text-coral group-hover:ring-coral/45">
                  {totalSaved}
                </span>
              )}
            </Button>
            <Button onClick={() => setShowShelf((open) => !open)} onPointerEnter={() => void importCollectionsPanel()} onFocus={() => void importCollectionsPanel()} variant="ghost" size="icon" aria-label="My Shelf" aria-expanded={showShelf} className="group relative h-9 w-9 rounded-full md:hidden">
              <Bookmark className="h-[18px] w-[18px]" />
              {totalSaved > 0 && (
                <span className="absolute -right-0.5 -top-0.5 inline-flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-coral px-1 text-[10px] font-bold leading-none text-coral-foreground ring-1 ring-cream">
                  {totalSaved}
                </span>
              )}
            </Button>

            {session && (
              <button
                onClick={() => navigate("/profile")}
                aria-label="Profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink text-xs font-bold text-cream shadow-soft transition-transform hover:-translate-y-0.5 hover:bg-coral md:hidden"
              >
                {userInitial}
              </button>
            )}

            {session ? (
              <Suspense fallback={<ProfileButton initial={userInitial} />}>
                <UserMenu
                  initial={userInitial}
                  email={userEmail}
                  totalSaved={totalSaved}
                  onProfile={() => navigate("/profile")}
                  onShelf={() => setShowShelf(true)}
                  onSignOut={onSignOut}
                />
              </Suspense>
            ) : (
              <Button onClick={goAuth} size="sm" className="hidden rounded-full bg-ink px-5 font-bold text-cream shadow-[0_14px_28px_-22px_hsl(var(--ink)/0.8)] transition-transform hover:-translate-y-0.5 hover:bg-coral active:scale-[0.98] active:translate-y-0 md:inline-flex">
                Sign in
              </Button>
            )}

            {/* Mobile menu */}
            <Button
              ref={menuButton}
              variant="ghost"
              size="icon"
              aria-label="Open menu"
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
              onPointerEnter={() => void importHeaderMenus()}
              onPointerDown={() => void importHeaderMenus()}
              onFocus={() => void importHeaderMenus()}
              className="h-9 w-9 rounded-full md:hidden"
            >
              <Menu className="h-[18px] w-[18px]" />
            </Button>
            {menuMounted && (
              <Suspense fallback={null}>
                <MobileMenu
                  open={menuOpen}
                  onOpenChange={setMenuOpen}
                  returnFocusTo={menuButton}
                  close={close}
                  openShelf={() => setShowShelf(true)}
                  totalSaved={totalSaved}
                  signedIn={!!session}
                  initial={userInitial}
                  email={userEmail}
                  onSignOut={onSignOut}
                  goAuth={goAuth}
                />
              </Suspense>
            )}
          </div>
        </div>
      </header>
      {/* Spacer to offset fixed header height */}
      <div aria-hidden="true" className="h-[72px] md:h-[76px]" />
      {shelfPanelLoaded && (
        <Suspense fallback={null}>
          <CollectionsPanel open={showShelf} onOpenChange={setShowShelf} />
        </Suspense>
      )}
    </>
  );
}
