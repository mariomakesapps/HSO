import { forwardRef, type ButtonHTMLAttributes } from "react";

/**
 * The signed-in profile button in the site header (desktop). SiteHeader draws
 * it on its own until the menus chunk arrives; HeaderMenus.tsx then wraps the
 * same button as the dropdown trigger, which passes its ref and props through.
 */
export const ProfileButton = forwardRef<HTMLButtonElement, { initial: string } & ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ initial, ...props }, ref) => (
    <button
      ref={ref}
      {...props}
      aria-label="Open profile menu"
      className="hidden h-9 w-9 items-center justify-center rounded-full bg-ink text-sm font-bold text-cream shadow-soft outline-none ring-coral/40 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-coral focus-visible:ring-2 md:inline-flex"
    >
      {initial}
    </button>
  ),
);
ProfileButton.displayName = "ProfileButton";
