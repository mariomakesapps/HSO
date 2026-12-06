import type { RefObject } from "react";
import { Link } from "react-router-dom";
import { Bookmark, LogOut, User as UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ProfileButton } from "@/components/HeaderProfileButton";

/*
 * The site header's two menus, loaded as their own chunk (see SiteHeader.tsx):
 * the signed-in profile dropdown and the phone menu sheet. Markup and classes
 * are unchanged from when they lived in the header.
 */

export function UserMenu({
  initial,
  email,
  totalSaved,
  onProfile,
  onShelf,
  onSignOut,
}: {
  initial: string;
  email: string;
  totalSaved: number;
  onProfile: () => void;
  onShelf: () => void;
  onSignOut: () => void;
}) {
  const userEmail = email;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <ProfileButton initial={initial} />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-56 rounded-2xl border-border/60 bg-cream/95 p-1.5 shadow-editorial backdrop-blur-md"
      >
        <DropdownMenuLabel className="px-2 py-2">
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Signed in</p>
          <p className="mt-0.5 truncate text-sm font-medium text-ink">{userEmail}</p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-border/60" />
        <DropdownMenuItem
          onSelect={onProfile}
          className="cursor-pointer rounded-xl px-2 py-2 focus:bg-coral/10 focus:text-coral"
        >
          <UserIcon className="mr-2 h-4 w-4" /> Profile
        </DropdownMenuItem>
        <DropdownMenuItem
          onSelect={(e) => { e.preventDefault(); onShelf(); }}
          className="cursor-pointer rounded-xl px-2 py-2 focus:bg-coral/10 focus:text-coral"
        >
          <Bookmark className="mr-2 h-4 w-4" /> My Shelf
          {totalSaved > 0 && (
            <span className="ml-auto inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-coral px-1.5 text-[10px] font-bold leading-none text-coral-foreground">
              {totalSaved}
            </span>
          )}
        </DropdownMenuItem>
        <DropdownMenuSeparator className="bg-border/60" />
        <DropdownMenuItem
          onSelect={onSignOut}
          className="cursor-pointer rounded-xl px-2 py-2 text-coral focus:bg-coral/10 focus:text-coral"
        >
          <LogOut className="mr-2 h-4 w-4" /> Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function MobileMenu({
  open,
  onOpenChange,
  returnFocusTo,
  close,
  openShelf,
  totalSaved,
  signedIn,
  initial,
  email,
  onSignOut,
  goAuth,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  returnFocusTo: RefObject<HTMLButtonElement>;
  close: () => void;
  openShelf: () => void;
  totalSaved: number;
  signedIn: boolean;
  initial: string;
  email: string;
  onSignOut: () => void;
  goAuth: () => void;
}) {
  const session = signedIn;
  const userInitial = initial;
  const userEmail = email;
  const setShowShelf = (v: boolean) => v && openShelf();
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="top"
        className="border-b border-border/60 bg-cream/95 backdrop-blur-md p-6"
        // The open button is outside the sheet now, so return focus to it by hand.
        onCloseAutoFocus={(e) => {
          e.preventDefault();
          returnFocusTo.current?.focus();
        }}
      >
        <SheetHeader className="text-left">
          <SheetTitle className="font-display text-xl font-medium text-ink">Menu</SheetTitle>
        </SheetHeader>
        <nav className="mt-4 grid gap-1 text-base font-medium text-ink">
          <Link to="/" onClick={close} className="rounded-xl px-3 py-3 hover:bg-coral/10 hover:text-coral">Home</Link>
          <Link to="/about" onClick={close} className="rounded-xl px-3 py-3 hover:bg-coral/10 hover:text-coral">About</Link>
          <Link to="/submit" onClick={close} className="rounded-xl px-3 py-3 hover:bg-coral/10 hover:text-coral">Submit</Link>
          <Link to="/volunteer" onClick={close} className="rounded-xl px-3 py-3 hover:bg-coral/10 hover:text-coral">HSO Internships</Link>
          <Link to="/deadlines" onClick={close} className="rounded-xl px-3 py-3 hover:bg-coral/10 hover:text-coral">Deadlines</Link>
          <Link to="/collections" onClick={close} className="rounded-xl px-3 py-3 hover:bg-coral/10 hover:text-coral">Collections</Link>
          <Link to="/contact" onClick={close} className="rounded-xl px-3 py-3 hover:bg-coral/10 hover:text-coral">Contact</Link>
          <Link to="/donate" onClick={close} className="rounded-xl px-3 py-3 hover:bg-coral/10 hover:text-coral">Donate</Link>
          <button
            onClick={() => { close(); setShowShelf(true); }}
            className="flex items-center justify-between rounded-xl px-3 py-3 text-left hover:bg-coral/10 hover:text-coral"
          >
            <span className="inline-flex items-center gap-2"><Bookmark className="h-4 w-4" /> My Shelf</span>
            {totalSaved > 0 && (
              <span className="inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-coral px-1.5 text-xs font-bold leading-none text-coral-foreground">
                {totalSaved}
              </span>
            )}
          </button>
        </nav>
        <div className="mt-4 border-t border-border/60 pt-4">
          {session ? (
            <div className="space-y-2">
              <div className="flex items-center gap-3 rounded-xl bg-cream/60 px-3 py-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-coral to-ochre text-sm font-bold text-cream">
                  {userInitial}
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Signed in</p>
                  <p className="truncate text-sm font-medium text-ink">{userEmail}</p>
                </div>
              </div>
              <Link to="/profile" onClick={close} className="flex items-center gap-2 rounded-xl px-3 py-3 text-base font-medium text-ink hover:bg-coral/10 hover:text-coral">
                <UserIcon className="h-4 w-4" /> Profile
              </Link>
              <button onClick={onSignOut} className="flex w-full items-center gap-2 rounded-xl px-3 py-3 text-left text-base font-medium text-coral hover:bg-coral/10">
                <LogOut className="h-4 w-4" /> Sign out
              </button>
            </div>
          ) : (
            <Button onClick={() => { close(); goAuth(); }} className="w-full rounded-xl bg-ink text-cream hover:bg-ink/90">
              Sign in
            </Button>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
