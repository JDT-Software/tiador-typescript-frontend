import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Header } from "./Header";

/** Pretends the viewport is phone-sized (drawer) or desktop. */
function mockViewport(isDrawer: boolean) {
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({ matches: isDrawer, addEventListener: vi.fn(), removeEventListener: vi.fn() })),
  );
}

afterEach(() => vi.unstubAllGlobals());

describe("Header on a phone", () => {
  beforeEach(() => mockViewport(true));

  it("keeps the closed drawer out of reach", () => {
    render(<Header />);
    expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute("aria-expanded", "false");
    expect(document.getElementById("site-nav")).toHaveAttribute("inert");
  });

  it("opens the menu and moves focus into it", async () => {
    render(<Header />);
    await userEvent.click(screen.getByRole("button", { name: "Open menu" }));
    expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute("aria-expanded", "true");
    expect(document.getElementById("site-nav")).not.toHaveAttribute("inert");
    expect(screen.getByRole("link", { name: "Services" })).toHaveFocus();
  });

  it("closes on Escape and returns focus to the menu button", async () => {
    render(<Header />);
    const toggle = screen.getByRole("button", { name: "Open menu" });
    await userEvent.click(toggle);
    await userEvent.keyboard("{Escape}");
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle).toHaveFocus();
  });

  it("keeps Tab inside the open drawer", async () => {
    render(<Header />);
    await userEvent.click(screen.getByRole("button", { name: "Open menu" }));
    screen.getByRole("link", { name: "Get a quote" }).focus();
    await userEvent.tab();
    expect(screen.getByRole("button", { name: "Close menu" })).toHaveFocus();
    await userEvent.tab({ shift: true });
    expect(screen.getByRole("link", { name: "Get a quote" })).toHaveFocus();
  });

  it("closes when a link is chosen", async () => {
    render(<Header />);
    await userEvent.click(screen.getByRole("button", { name: "Open menu" }));
    await userEvent.click(screen.getByRole("link", { name: "Gallery" }));
    expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute("aria-expanded", "false");
  });
});

describe("Header on desktop", () => {
  beforeEach(() => mockViewport(false));

  it("shows the nav links and quote button without a drawer", () => {
    render(<Header />);
    expect(document.getElementById("site-nav")).not.toHaveAttribute("inert");
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "/#contact");
    expect(screen.getByRole("link", { name: "Get a quote" })).toHaveAttribute("href", "/#contact");
  });
});
