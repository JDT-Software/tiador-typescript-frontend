import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { IconButton } from "./IconButton";

describe("IconButton", () => {
  it("is named by aria-label and has a tooltip with the same label", () => {
    render(<IconButton label="Open menu" icon={<svg />} onClick={() => {}} />);
    const button = screen.getByRole("button", { name: "Open menu" });
    expect(screen.getByRole("tooltip")).toHaveTextContent("Open menu");
    expect(button).not.toHaveAttribute("title");
    expect(button).not.toHaveAttribute("aria-describedby");
  });

  it("shows the shortcut in a kbd and describes the button with it", () => {
    render(<IconButton label="Close photo" shortcut="Esc" icon={<svg />} onClick={() => {}} />);
    const button = screen.getByRole("button", { name: "Close photo" });
    expect(button).toHaveAccessibleDescription("Esc");
    expect(screen.getByRole("tooltip").querySelector("kbd")).toHaveTextContent("Esc");
  });

  it("hides the tooltip on Escape without losing focus", async () => {
    const onClick = vi.fn();
    render(<IconButton label="Open menu" icon={<svg />} onClick={onClick} />);
    const button = screen.getByRole("button", { name: "Open menu" });
    button.focus();
    await userEvent.keyboard("{Escape}");
    expect(button.parentElement).toHaveAttribute("data-dismissed");
    expect(button).toHaveFocus();
    expect(onClick).not.toHaveBeenCalled();
  });
});
