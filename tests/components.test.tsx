import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ContactCard } from "@/components/ui/ContactCard";
import { Footer } from "@/components/layout/Footer";

describe("Developer Branding Components", () => {
  it("renders ContactCard with clickable email and phone links", () => {
    render(<ContactCard />);
    expect(screen.getByText("Prashant Kumar")).toBeInTheDocument();

    const emailLink = screen.getByRole("link", {
      name: /developer\.prashant\.kumar@gmail\.com/i,
    });
    expect(emailLink).toHaveAttribute(
      "href",
      "mailto:developer.prashant.kumar@gmail.com"
    );

    const phoneLink = screen.getByRole("link", {
      name: /\+91 8102985206/i,
    });
    expect(phoneLink).toHaveAttribute("href", "tel:+918102985206");
  });

  it("renders Footer with required credit and contact links", () => {
    render(<Footer />);
    expect(
      screen.getByText("Designed & Developed by Prashant Kumar")
    ).toBeInTheDocument();
  });
});
