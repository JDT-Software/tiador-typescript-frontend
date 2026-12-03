import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import NotFound from "./not-found";
import ErrorPage from "./error";

describe("404 page", () => {
  it("offers a way home and a way to call", () => {
    render(<NotFound />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("This page doesn't exist");
    expect(screen.getByRole("link", { name: "Go to home page" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Call Kobus" })).toHaveAttribute("href", "tel:+27824335183");
  });
});

describe("error page", () => {
  it("retries, and keeps technical detail off the page", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const retry = vi.fn();
    render(<ErrorPage error={new Error("TypeError: secret stack detail")} retry={retry} />);
    expect(screen.queryByText(/secret stack detail/)).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(retry).toHaveBeenCalledOnce();
  });

  it("copies error details to the clipboard for support", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const user = userEvent.setup();
    render(<ErrorPage error={new Error("boom")} retry={() => {}} />);
    await user.click(screen.getByRole("button", { name: "Copy error details" }));
    expect(JSON.parse(await navigator.clipboard.readText())).toMatchObject({ message: "boom" });
    expect(screen.getByRole("status")).toHaveTextContent("Error details copied");
  });
});
