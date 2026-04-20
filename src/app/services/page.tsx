"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterMedia from '@/components/sections/footer/FooterMedia';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import TextAbout from '@/components/sections/about/TextAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="largeSizeMediumTitles"
        background="aurora"
        cardStyle="subtle-shadow"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="solid"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "/",
        },
        {
          name: "Services",
          id: "/services",
        },
        {
          name: "About",
          id: "/about",
        },
        {
          name: "Contact",
          id: "/contact",
        },
      ]}
      brandName="Local Rank Experts"
    />
  </div>

  <div id="sv-intro" data-section="sv-intro">
      <TextAbout
      useInvertedBackground={false}
      title="We specialize in one thing: getting Calgary businesses found on Google Maps."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardOne
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "audit",
          badge: "Free",
          price: "$0",
          subtitle: "GBP Audit",
          features: [
            "In-depth profile audit",
            "Ranking feedback",
            "Actionable improvement list",
          ],
        },
        {
          id: "setup",
          badge: "Starting",
          price: "$300",
          subtitle: "GBP Setup",
          features: [
            "New profile setup",
            "Verification Support",
            "Category alignment",
          ],
        },
        {
          id: "manage",
          badge: "Starting",
          price: "$500/mo",
          subtitle: "Monthly Management",
          features: [
            "Weekly posts",
            "Review management",
            "Monthly Geo-Grid Reports",
            "Rank tracking",
          ],
        },
      ]}
      title="Simple, Transparent Pricing "
      description="Professional local SEO pricing packages for home service businesses."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CVsKYOORG1QTC0iM3LA3BfvJY3/clean-modern-abstract-background-with-te-1776696827623-ef39d5b1.png?_wi=2"
      logoText="Local Rank Experts"
      columns={[
        {
          title: "Navigation",
          items: [
            {
              label: "Home",
              href: "/",
            },
            {
              label: "Services",
              href: "/services",
            },
            {
              label: "About",
              href: "/about",
            },
            {
              label: "Contact",
              href: "/contact",
            },
          ],
        },
        {
          title: "Contact",
          items: [
            {
              label: "tyler@localrankexperts.ca",
              href: "mailto:tyler@localrankexperts.ca",
            },
            {
              label: "localrankexperts.ca",
              href: "https://localrankexperts.ca",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
