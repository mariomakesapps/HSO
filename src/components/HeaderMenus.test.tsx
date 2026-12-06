import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { MobileMenu, UserMenu } from "@/components/HeaderMenus";

// The header's menus load as their own chunk; these check they still work as menus.
describe("header menus", () => {
  it("the profile dropdown opens from the profile button and runs its actions", async () => {
    const onProfile = vi.fn();
    const onSignOut = vi.fn();
    render(
      <UserMenu initial="M" email="student@example.com" totalSaved={2} onProfile={onProfile} onShelf={vi.fn()} onSignOut={onSignOut} />,
    );
    const button = screen.getByRole("button", { name: "Open profile menu" });
    expect(button.textContent).toBe("M");
    fireEvent.pointerDown(button, { button: 0, ctrlKey: false });
    expect(await screen.findByText("student@example.com")).toBeTruthy();
    fireEvent.click(screen.getByRole("menuitem", { name: /Profile/ }));
    expect(onProfile).toHaveBeenCalled();
  });

  it("the phone menu sheet lists the site's pages and a sign-in button", () => {
    render(
      <MemoryRouter>
        <MobileMenu
          open
          onOpenChange={vi.fn()}
          returnFocusTo={createRef<HTMLButtonElement>()}
          close={vi.fn()}
          openShelf={vi.fn()}
          totalSaved={0}
          signedIn={false}
          initial="?"
          email=""
          onSignOut={vi.fn()}
          goAuth={vi.fn()}
        />
      </MemoryRouter>,
    );
    const dialog = screen.getByRole("dialog");
    for (const name of ["Home", "About", "Deadlines", "Collections", "Contact"]) {
      expect(dialog.querySelector(`a[href="${name === "Home" ? "/" : `/${name.toLowerCase()}`}"]`)).toBeTruthy();
    }
    expect(screen.getByRole("button", { name: "Sign in" })).toBeTruthy();
  });
});
