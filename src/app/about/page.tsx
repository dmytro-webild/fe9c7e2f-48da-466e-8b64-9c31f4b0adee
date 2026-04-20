"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterMedia from '@/components/sections/footer/FooterMedia';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import TeamCardEleven from '@/components/sections/team/TeamCardEleven';
import TextAbout from '@/components/sections/about/TextAbout';

export default function AboutPage() {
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
              { name: "Home", id: "/" },
              { name: "Services", id: "/services" },
              { name: "About", id: "/about" },
              { name: "Contact", id: "/contact" },
            ]}
            brandName="Local Rank Experts"
          />
        </div>

        <div id="about-text" data-section="about-text">
            <TextAbout
            useInvertedBackground={false}
            title="Local Rank Experts is a Calgary-based agency focused exclusively on Google Business Profile and local search. Founded by a former pro hockey player, we operate on discipline, detail, and data-driven results. No fluff, just rankings."
          />
        </div>

        <div id="about-team" data-section="about-team">
            <TeamCardEleven
            animationType="slide-up"
            textboxLayout="default"
            useInvertedBackground={true}
            groups={[
              {
                id: "g1",                groupTitle: "Founder",                members: [
                  {
                    id: "m1",                    title: "Tyler Wong",                    subtitle: "Founder",                    detail: "9 years as a pro hockey player taught me that preparation and execution win. I built Local Rank Experts on that same standard — every client gets a fully optimized profile, transparent reporting, and someone who actually cares about the result.",                    imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CVsKYOORG1QTC0iM3LA3BfvJY3/uploaded-1776707206107-w3hmpydo.jpg",                    imageAlt: "Icon of a business profile dashboard construction tool. Clean professional vector icon, minimalist, "
                  },
                ],
              },
            ]}
            title="About Us "
            description="We are a small, focused agency where you get direct access to the experts doing the work."
          />
        </div>

        <div id="footer" data-section="footer">
            <FooterMedia
            imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CVsKYOORG1QTC0iM3LA3BfvJY3/clean-modern-abstract-background-with-te-1776696827623-ef39d5b1.png"
            logoText="Local Rank Experts"
            columns={[
              {
                title: "Navigation",                items: [
                  { label: "Home", href: "/" },
                  { label: "Services", href: "/services" },
                  { label: "About", href: "/about" },
                  { label: "Contact", href: "/contact" },
                ],
              },
              {
                title: "Contact",                items: [
                  { label: "tyler@localrankexperts.ca", href: "mailto:tyler@localrankexperts.ca" },
                  { label: "(403) 850-8568", href: "tel:+14038508568" },
                  { label: "localrankexperts.ca", href: "https://localrankexperts.ca" },
                ],
              },
            ]}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}