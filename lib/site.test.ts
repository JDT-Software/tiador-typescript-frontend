import { describe, expect, it } from "vitest";
import { formatPhone, telHref, toInternational, whatsAppHref } from "./site";

describe("phone helpers", () => {
  it("converts a local number to +27", () => {
    expect(toInternational("0824335183")).toBe("+27824335183");
    expect(toInternational("072 541 7230")).toBe("+27725417230");
  });

  it("formats a number for reading", () => {
    expect(formatPhone("0824335183")).toBe("082 433 5183");
  });

  it("builds tel and WhatsApp links", () => {
    expect(telHref("0824335183")).toBe("tel:+27824335183");
    expect(whatsAppHref("0725417230")).toBe("https://wa.me/27725417230");
  });
});
