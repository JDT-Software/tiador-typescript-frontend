import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Gallery } from "./Gallery";
import { GALLERY } from "@/lib/data";

describe("Gallery", () => {
  it("opens the chosen photo in the lightbox", async () => {
    render(<Gallery images={GALLERY} />);
    await userEvent.click(screen.getByRole("button", { name: `View larger: ${GALLERY[1].alt}` }));
    const dialog = document.querySelector("dialog")!;
    expect(dialog.open).toBe(true);
    expect(screen.getByRole("img", { name: GALLERY[1].alt })).toHaveAttribute("src", GALLERY[1].src);
  });

  it("closes the lightbox with the close button", async () => {
    render(<Gallery images={GALLERY} />);
    await userEvent.click(screen.getByRole("button", { name: `View larger: ${GALLERY[0].alt}` }));
    await userEvent.click(screen.getByRole("button", { name: "Close photo" }));
    expect(document.querySelector("dialog")!.open).toBe(false);
    expect(screen.queryByRole("img", { name: GALLERY[0].alt })).not.toBeInTheDocument();
  });
});
