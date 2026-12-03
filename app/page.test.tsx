import { describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import HomePage from "./page";
import { SERVICES, STATS } from "@/lib/data";
import { localBusinessJsonLd } from "@/lib/structuredData";

// Motion is visual only; jsdom has no layout for ScrollTrigger to measure.
vi.mock("@/lib/motion", () => ({ initMotion: () => () => {} }));

describe("HomePage", () => {
  it("has one real h1 (text, not an image)", () => {
    render(<HomePage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/clean water/i);
  });

  it("lists every service", () => {
    render(<HomePage />);
    const section = screen.getByRole("region", { name: /drilling, testing/i });
    const list = within(section).getAllByRole("list")[0];
    expect(within(list).getAllByRole("heading", { level: 3 })).toHaveLength(SERVICES.length);
  });

  it("shows final stat values without JavaScript animation", () => {
    render(<HomePage />);
    for (const stat of STATS) expect(screen.getByText(stat.display)).toBeInTheDocument();
  });

  it("offers a call and a WhatsApp link for each contact", () => {
    render(<HomePage />);
    expect(screen.getByRole("link", { name: "Call Kobus" })).toHaveAttribute("href", "tel:+27824335183");
    expect(screen.getByRole("link", { name: "Message Kobus on WhatsApp" })).toHaveAttribute(
      "href",
      expect.stringMatching(/^https:\/\/wa\.me\/27824335183\?text=Hi%20Kobus/),
    );
    expect(screen.getAllByRole("link", { name: /^message \w+ on whatsapp$/i })).toHaveLength(2);
  });
});

describe("structured data", () => {
  it("makes no rating claim", () => {
    expect(localBusinessJsonLd()).not.toHaveProperty("aggregateRating");
  });
});
