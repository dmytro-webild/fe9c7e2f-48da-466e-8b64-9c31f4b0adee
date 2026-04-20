"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FeatureCardTwentyFour from '@/components/sections/feature/FeatureCardTwentyFour';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import TextAbout from '@/components/sections/about/TextAbout';
import { LineChart, MapPin, Target } from "lucide-react";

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

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "gradient-bars",
      }}
      title="Calgary's Local SEO Specialists."
      description="We get Calgary home service businesses to the top of Google Maps. That's all we do."
      buttons={[
        {
          text: "Book Your Free GBP Audit",
          href: "/contact",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CVsKYOORG1QTC0iM3LA3BfvJY3/professional-minimalist-illustration-rep-1776696790913-1c019b1b.png"
      imageAlt="Professional, minimalist illustration representing local search and map optimization on a mobile pho"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CVsKYOORG1QTC0iM3LA3BfvJY3/professional-headshot-of-happy-local-bus-1776696843689-8dbd0f04.png",
          alt: "Client review",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CVsKYOORG1QTC0iM3LA3BfvJY3/professional-headshot-of-happy-local-bus-1776696852622-c4912824.png",
          alt: "Client review",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CVsKYOORG1QTC0iM3LA3BfvJY3/professional-headshot-of-happy-local-bus-1776696861443-d531fc32.png",
          alt: "Client review",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CVsKYOORG1QTC0iM3LA3BfvJY3/professional-headshot-of-happy-local-bus-1776696870151-40a7a8f3.png",
          alt: "Client review",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CVsKYOORG1QTC0iM3LA3BfvJY3/professional-headshot-of-happy-local-bus-1776696878966-489c7492.png",
          alt: "Client review",
        },
      ]}
      avatarText="Trusted by 50+ local Calgary businesses"
      marqueeItems={[
        {
          type: "text",
          text: "Calgary SEO",
        },
        {
          type: "text",
          text: "Google Maps Ranking",
        },
        {
          type: "text",
          text: "GBP Audit",
        },
        {
          type: "text",
          text: "Local Citations",
        },
        {
          type: "text",
          text: "Review Management",
        },
      ]}
    />
  </div>

  <div id="problem" data-section="problem">
      <TextAbout
      useInvertedBackground={false}
      title="Most Calgary businesses have a Google Business Profile. Very few have it set up correctly. If you're not showing up in the top 3 results on Google Maps, you're losing customers to competitors who are — regardless of who's actually better."
    />
  </div>

  <div id="services-list" data-section="services-list">
      <FeatureCardTwentyFour
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "GBP Optimization",
          author: "Direct",
          description: "Full audit and strategic setup of your profile for max visibility.",
          tags: [
            "Optimization",
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CVsKYOORG1QTC0iM3LA3BfvJY3/detailed-magnifying-glass-hovering-over--1776696797495-e99d9ec3.png",
        },
        {
          id: "f2",
          title: "Local SEO Management",
          author: "Ongoing",
          description: "Weekly posting, review management, and geo-grid tracking.",
          tags: [
            "Strategy",
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CVsKYOORG1QTC0iM3LA3BfvJY3/icon-of-a-rising-chart-and-gears-profess-1776696803967-25d49a80.png",
        },
        {
          id: "f3",
          title: "Citation Building",
          author: "Technical",
          description: "Building and cleaning up your business listings web-wide.",
          tags: [
            "Foundations",
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CVsKYOORG1QTC0iM3LA3BfvJY3/icon-showing-interconnected-digital-mark-1776696818359-2dd31738.png",
        },
      ]}
      title="What We Do"
      description="Specialized local search services designed to get you found by local customers."
    />
  </div>

  <div id="why-us" data-section="why-us">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "100%",
          title: "Calgary-focused",
          description: "We only work with businesses in the YYC region.",
          icon: MapPin,
        },
        {
          id: "m2",
          value: "Local SEO",
          title: "Specialists",
          description: "No generalist marketing - just local maps.",
          icon: Target,
        },
        {
          id: "m3",
          value: "Live",
          title: "Transparency",
          description: "You see exactly where you rank daily.",
          icon: LineChart,
        },
      ]}
      title="Why Local Rank Experts"
      description="We are Calgary's local SEO specialists."
    />
  </div>

  <div id="cta-banner" data-section="cta-banner">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      tag="FREE AUDIT"
      title="Not sure where you stand on Google Maps?"
      description="Find out for free with a comprehensive GBP audit."
      buttons={[
        {
          text: "Book Your Free GBP Audit",
          href: "/contact",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CVsKYOORG1QTC0iM3LA3BfvJY3/clean-modern-abstract-background-with-te-1776696827623-ef39d5b1.png?_wi=1"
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
