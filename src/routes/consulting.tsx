import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import React from "react";
import { supabase } from "@/integrations/supabase/client";
import { FilmGrain } from "@/components/FilmGrain";
import { CustomCursor } from "@/components/CustomCursor";
import { TopNav } from "@/components/TopNav";
import { Reveal } from "@/components/Reveal";
import { AvanaLogo } from "@/components/AvanaLogo";
import { ConsultingCallModal } from "@/components/ConsultingCallModal";
import { GOLD, WARM_GREY, CANVAS, FOREGROUND, FONT_SANS } from "@/lib/tokens";
import { EASE_SULTRY, DUR_SLOW } from "@/lib/motion";
import { notifyLead, notifHtml, row, confirmSubmitter, consultingConfirmationEmail } from "@/lib/notify";

// ── Constants ────────────────────────────────────────────────────────────────

const ARCHIVO = "'Archivo', Arial, Helvetica, sans-serif";

const GOLD_GRADIENT =
  "linear-gradient(135deg, #6B4F18 0%, #B8902E 30%, #E8C36A 50%, #D4AF37 70%, #8C6D1F 100%)";

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.6'/></svg>\")";

const EYEBROW: React.CSSProperties = {
  fontFamily: FONT_SANS,
  fontSize: "0.7rem",
  letterSpacing: "0.38em",
  textTransform: "uppercase",
  color: GOLD,
};

const LABEL_STYLE: React.CSSProperties = {
  display: "block",
  fontFamily: FONT_SANS,
  fontSize: "0.62rem",
  letterSpacing: "0.32em",
  textTransform: "uppercase",
  color: GOLD,
  marginBottom: "6px",
};

const INPUT_BASE: React.CSSProperties = {
  width: "100%",
  background: "transparent",
  border: "none",
  borderBottom: "1px solid rgba(74,69,64,0.2)",
  padding: "14px 0",
  fontFamily: FONT_SANS,
  fontSize: "1rem",
  color: WARM_GREY,
  outline: "none",
  borderRadius: 0,
};

// ── Data ─────────────────────────────────────────────────────────────────────

const EXPERTISE: Array<{
  n: string;
  title: string;
  lead: string;
  body: string;
  focus: string[];
}> = [
  {
    n: "01",
    title: "Brand Strategy & Positioning",
    lead: "A beautiful brand is not necessarily a commercially viable business.",
    body: "From defining who your brand is and where it belongs in the market to identifying your customer, competitive landscape and commercial opportunities, I help establish the strategic foundation that informs everything that follows.",
    focus: [
      "Brand positioning and differentiation",
      "Brand identity and creative direction",
      "Competitive and market analysis",
      "Customer definition",
      "Brand development and repositioning",
      "Go-to-market strategy",
    ],
  },
  {
    n: "02",
    title: "Global Wholesale & Distribution",
    lead: "Getting your brand into the right rooms, and knowing which rooms aren't worth entering.",
    body: "With over 16 years of industry experience, I understand how buyers think, how retail relationships are built and what makes a brand commercially attractive.",
    focus: [
      "Wholesale readiness and strategy",
      "Buyer and retailer targeting",
      "International distribution",
      "Pricing and margin architecture",
      "Wholesale sales materials",
      "Trade show and seasonal sales strategy",
      "Retail relationship development",
    ],
  },
  {
    n: "03",
    title: "International Market Expansion",
    lead: "Entering a new market requires more than finding a distributor.",
    body: "I help brands understand where they belong, which opportunities are commercially viable and how to approach international growth with intention.",
    focus: [
      "Market entry and expansion strategy",
      "International market positioning",
      "Geographic opportunity assessment",
      "Distribution models",
      "Strategic retail partnerships",
      "Market-specific commercial planning",
    ],
  },
  {
    n: "04",
    title: "Commercial & Business Strategy",
    lead: "Creativity builds desire. Commercial strategy builds the business behind it.",
    body: "I work with founders to identify revenue opportunities, evaluate existing business models and make better decisions about how their brands operate and grow.",
    focus: [
      "Business model development",
      "Revenue diversification",
      "Pricing and profitability",
      "Commercial audits",
      "Sales channel strategy",
      "Growth planning",
      "Strategic business development",
    ],
  },
  {
    n: "05",
    title: "Product & Collection Strategy",
    lead: "Product that earns its price.",
    body: "I approach collection development through both a creative and commercial lens, helping brands understand what deserves a place in their assortment, what is missing and what their market is actually asking for.",
    focus: [
      "Collection audits and direction",
      "Assortment architecture",
      "Product positioning",
      "Seasonal development",
      "Product pricing",
      "Commercial merchandising",
      "Sourcing and production strategy",
    ],
  },
  {
    n: "06",
    title: "DTC & Ecommerce Strategy",
    lead: "A beautiful online store means very little if it doesn't convert.",
    body: "I help brands evaluate the relationship between their digital presence, product offering, customer experience and commercial performance.",
    focus: [
      "Direct-to-consumer strategy",
      "Shopify and ecommerce audits",
      "Product catalog and merchandising",
      "Customer experience",
      "Conversion opportunities",
      "Digital sales strategy",
      "Ecommerce positioning",
    ],
  },
  {
    n: "07",
    title: "Creative & Art Direction",
    lead: "Imagery is not simply an expression of a brand. It is one of its most important commercial assets.",
    body: "I help businesses develop a visual direction that communicates their identity, strengthens their positioning and works across wholesale, retail and digital channels.",
    focus: [
      "Campaign concepts",
      "Creative and photographic direction",
      "Brand storytelling",
      "Lookbook and campaign strategy",
      "Creative production",
      "Visual positioning",
      "AI-assisted creative exploration",
    ],
  },
  {
    n: "08",
    title: "Luxury Retail & Hospitality Strategy",
    lead: "Some of the most interesting opportunities in fashion exist beyond traditional retail.",
    body: "I work with brands and luxury hospitality businesses to identify opportunities across resort retail, exclusive collections, destination-led experiences, private label and strategic collaborations.",
    focus: [
      "Luxury resort retail",
      "Hotel boutique strategy",
      "Private label collections",
      "Brand and hospitality collaborations",
      "Exclusive capsule collections",
      "Pop-up concepts",
      "Retail assortment development",
    ],
  },
];

const TECH_FOCUS = [
  "Fashion technology and AI strategy",
  "AI readiness and opportunity assessments",
  "Emerging business models",
  "Creative and product innovation",
  "Wholesale and retail technology",
  "Digital transformation",
  "Technology evaluation and adoption strategy",
  "Strategic technology partnerships",
  "Fashion industry advisory for technology companies",
];

const WAYS: Array<{ title: string; body: string; note?: string; book?: boolean }> = [
  {
    title: "Strategic Consultation",
    body: "A focused, 60-minute working session designed to evaluate your business, discuss opportunities and identify the most meaningful next steps.",
    note: "$500, credited in full toward a subsequent engagement.",
    book: true,
  },
  {
    title: "Brand & Commercial Audits",
    body: "An in-depth assessment of your existing brand, positioning, product offering, pricing, distribution and commercial opportunities, with actionable strategic recommendations.",
  },
  {
    title: "Project-Based Consulting",
    body: "Defined strategic engagements focused on specific business objectives, including brand development, market entry, wholesale readiness, collection strategy or new commercial opportunities.",
  },
  {
    title: "Ongoing Strategic Advisory",
    body: "An ongoing relationship providing founders and businesses with access to experienced strategic guidance, commercial perspective and industry expertise. Designed for businesses that benefit from an independent strategic partner without requiring a full-time executive.",
  },
  {
    title: "Industry Advisory & Collaboration",
    body: "Available for select fashion technology advisory, industry collaborations, research partnerships, speaking engagements and panel discussions.",
  },
];

const AREAS = [
  "Brand Strategy & Positioning",
  "Global Wholesale & Distribution",
  "International Market Expansion",
  "Commercial & Business Strategy",
  "Product & Collection Strategy",
  "DTC & Ecommerce",
  "Creative & Art Direction",
  "Luxury Retail & Hospitality",
  "Technology & Innovation",
  "White-Glove Product Development",
  "Ongoing Strategic Advisory",
  "Industry Collaboration & Speaking",
  "Other",
];

const ENGAGEMENT_TYPES = [
  "Strategic consultation",
  "Defined project",
  "Ongoing advisory",
  "Wholesale representation",
  "Industry collaboration",
  "Not sure yet",
];

// ── Zod schema ────────────────────────────────────────────────────────────────

const schema = z.object({
  first_name: z.string().trim().min(1, "First name is required").max(120),
  last_name: z.string().trim().min(1, "Last name is required").max(120),
  whatsapp: z
    .string()
    .trim()
    .regex(
      /^\+[0-9][0-9\s\-().]{5,28}$/,
      "Include your country code, e.g. +44 7700 900000"
    ),
  email: z.string().trim().email("Enter a valid email address").max(254),
  brand_name: z.string().trim().min(1, "Brand or company name is required").max(200),
  website: z.string().trim().min(1, "Website, Instagram or LinkedIn is required").max(500),
  message: z.string().trim().max(2000).optional(),
});

// ── Route ─────────────────────────────────────────────────────────────────────

const PAGE_TITLE = "Fashion Business Consulting & Brand Strategy | AVANA";
const PAGE_DESCRIPTION =
  "Fashion industry consulting with Amanda Van As. Brand strategy, global wholesale, market expansion, product development and fashion technology. Over 16 years of industry experience.";

const CONSULTING_SCHEMA = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "AVANA Fashion Business Consulting",
  "url": "https://avanashowroom.com/consulting",
  "description": PAGE_DESCRIPTION,
  "areaServed": "Worldwide",
  "serviceType": [
    "Fashion brand strategy",
    "Wholesale consulting",
    "International fashion distribution",
    "Fashion market expansion",
    "Fashion product development",
    "Luxury hospitality retail consulting",
    "Fashion technology consulting",
  ],
  "founder": {
    "@type": "Person",
    "name": "Amanda Van As",
    "jobTitle": "Fashion Industry Consultant and Brand Strategist",
    "url": "https://avanashowroom.com/meet-the-founder"
  },
  "parentOrganization": {
    "@type": "Organization",
    "name": "AVANA Showroom",
    "url": "https://avanashowroom.com"
  }
});

export const Route = createFileRoute("/consulting")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { name: "robots", content: "index, follow" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://avanashowroom.com/consulting" },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:image", content: "https://avanashowroom.com/consulting-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "twitter:image", content: "https://avanashowroom.com/consulting-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://avanashowroom.com/consulting" }],
  }),
  component: ConsultingPage,
});

// ── Page ──────────────────────────────────────────────────────────────────────

const GOLD_DIVIDER = (
  <div
    aria-hidden
    style={{
      position: "relative",
      zIndex: 10,
      height: 160,
      marginTop: -80,
      marginBottom: -80,
      background: "linear-gradient(to bottom, transparent 0%, rgba(184,144,46,0.12) 40%, rgba(184,144,46,0.16) 50%, rgba(184,144,46,0.12) 60%, transparent 100%)",
      pointerEvents: "none",
    }}
  />
);

function ConsultingPage() {
  const formRef = React.useRef<HTMLElement>(null);
  const [consultOpen, setConsultOpen] = useState(false);

  const openConsult = (e: React.MouseEvent) => {
    e.preventDefault();
    setConsultOpen(true);
  };

  return (
    <div className="relative min-h-screen" style={{ backgroundColor: CANVAS, paddingTop: "108px" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: CONSULTING_SCHEMA }} />
      <FilmGrain />
      <CustomCursor />
      <TopNav showAtEnds background="color-mix(in oklab, #DDDBD7 85%, transparent)" />
      <main>
        <HeroSection onBook={openConsult} />
        <CredibilitySection />
        {GOLD_DIVIDER}
        <ExpertiseSection />
        <TechnologySection />
        <WaysSection onBook={openConsult} />
        <WhiteGloveSection />
        <RepresentationBand />
        <IntakeFormSection ref={formRef} />
      </main>
      <ConsultingCallModal open={consultOpen} onClose={() => setConsultOpen(false)} />
    </div>
  );
}

// Shared intro copy for the desktop and mobile hero layouts. The mobile headline is a
// <p> so the page keeps a single crawlable h2 for it (desktop block is in the DOM too).
const HERO_P: React.CSSProperties = { fontFamily: FONT_SANS, fontSize: "1.02rem", lineHeight: 1.85, color: WARM_GREY, margin: "0 0 1rem" };

function HeroCopy({ onBook, mobile = false }: { onBook: (e: React.MouseEvent) => void; mobile?: boolean }) {
  const Headline = mobile ? "p" : "h2";
  return (
    <>
      <Reveal delay={0.06}>
        <p style={{ ...EYEBROW, marginBottom: "1rem" }}>The Business of Fashion</p>
      </Reveal>
      <Reveal delay={0.1}>
        <Headline
          style={{
            fontFamily: ARCHIVO,
            fontWeight: 800,
            fontSize: mobile ? "clamp(1.7rem,7vw,2.3rem)" : "clamp(1.9rem,3.4vw,2.8rem)",
            letterSpacing: "-0.025em",
            lineHeight: 1.05,
            color: FOREGROUND,
            margin: "0 0 1.25rem",
          }}
        >
          Building brands. Expanding markets. Shaping what's next.
        </Headline>
      </Reveal>
      <Reveal delay={0.14}>
        <div aria-hidden style={{ width: 62, height: 2, background: GOLD, margin: "0 0 1.75rem" }} />
      </Reveal>
      <Reveal delay={0.2}>
        <div>
          <p style={HERO_P}>I'm Amanda Van As, fashion industry consultant, entrepreneur and founder of AVANA Showroom.</p>
          <p style={HERO_P}>For over 16 years, I've worked across the global fashion industry, from buying, product development and creative direction to international wholesale, commercial strategy and brand growth.</p>
          <p style={HERO_P}>With more than $15 million in cumulative wholesale sales, my approach combines creative intuition, commercial intelligence and a deep understanding of how the fashion industry actually operates.</p>
          <p style={HERO_P}>I work with founders, established brands, retailers, luxury hospitality businesses and technology companies seeking strategic direction, new commercial opportunities and a different perspective on the evolving business of fashion.</p>
          <p style={HERO_P}>My engagements are selective, highly personal and tailored to the business in front of me.</p>
          <p style={{ ...HERO_P, color: FOREGROUND, fontWeight: 700, margin: "0 0 2rem" }}>Real industry experience. Commercial perspective. Forward-thinking strategy.</p>
        </div>
      </Reveal>
      <Reveal delay={0.26}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "1.25rem 2rem" }}>
          <a href="#book" onClick={onBook} style={PRIMARY_BTN} {...goldHover}>
            Book a Strategic Consultation
          </a>
          <a href="#expertise" className="gold-link type-caption" style={{ color: GOLD }}>
            Explore My Expertise
          </a>
        </div>
      </Reveal>
    </>
  );
}

// ── 1. HERO ───────────────────────────────────────────────────────────────────

function HeroSection({ onBook }: { onBook: (e: React.MouseEvent) => void }) {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{
        backgroundColor: CANVAS,
        borderBottom: "1px solid rgba(184,144,46,0.15)",
      }}
    >
      {/* Grain */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-multiply"
        style={{ backgroundImage: GRAIN }}
      />

      {/* sr-only h1: single crawlable/accessible heading at all viewports */}
      <h1 className="sr-only">Fashion business consulting and brand strategy with Amanda Van As</h1>

      {/* ── Desktop: two-column grid ── */}
      <div
        className="hidden md:grid relative w-full"
        style={{
          gridTemplateColumns: "1.1fr 0.9fr",
          alignItems: "center",
        }}
      >
        {/* Left column */}
        <div
          className="relative flex items-center px-16"
          style={{ paddingTop: "4rem", paddingBottom: "4rem" }}
        >
          {/* Section marker: 01 / tick / THE FOUNDER */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              marginRight: "2.5rem",
              flexShrink: 0,
            }}
          >
            <Reveal delay={0.05}>
              <span
                style={{
                  fontFamily: ARCHIVO,
                  fontWeight: 800,
                  fontSize: "clamp(2.4rem,5vw,3.6rem)",
                  lineHeight: 1,
                  color: GOLD,
                  display: "block",
                }}
              >
                01
              </span>
            </Reveal>

            <Reveal delay={0.1}>
              <div
                aria-hidden
                style={{
                  width: 1,
                  height: 54,
                  background: `rgba(10,10,10,0.18)`,
                  margin: "10px 0",
                }}
              />
            </Reveal>

            <Reveal delay={0.13}>
              <span
                aria-hidden
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: "0.58rem",
                  letterSpacing: "0.34em",
                  textTransform: "uppercase",
                  color: "#A8A29A",
                  writingMode: "vertical-rl",
                  transform: "rotate(180deg)",
                  display: "block",
                  userSelect: "none",
                }}
              >
                The Founder
              </span>
            </Reveal>
          </div>

          {/* Copy block */}
          <div style={{ flex: 1, maxWidth: "36rem" }}>
            <HeroCopy onBook={onBook} />
          </div>
        </div>

        {/* Right column — portrait, height driven by image */}
        <div className="relative" style={{ alignSelf: "stretch" }}>
          <motion.img
            src="/consulting-image.png"
            alt="Amanda, founder of AVANA"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: DUR_SLOW * 1.2, ease: EASE_SULTRY, delay: 0.18 }}
            style={{
              display: "block",
              width: "100%",
              height: "auto",
            }}
          />
          {/* Left-edge fade into canvas */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              bottom: 0,
              width: "100px",
              background: `linear-gradient(to right, ${CANVAS}, transparent)`,
              pointerEvents: "none",
            }}
          />

        </div>
      </div>

      {/* ── Mobile: stacked ── */}
      <div className="md:hidden relative w-full flex flex-col">
        {/* Portrait — full image, no crop */}
        <div className="relative w-full">
          <motion.img
            src="/consulting-image.png"
            alt="Amanda, founder of AVANA"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: DUR_SLOW, ease: EASE_SULTRY, delay: 0.1 }}
            style={{
              display: "block",
              width: "100%",
              height: "auto",
            }}
          />
          {/* Bottom fade into canvas */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: 60,
              background: `linear-gradient(to bottom, transparent, ${CANVAS})`,
              pointerEvents: "none",
            }}
          />
        </div>

        {/* Copy block */}
        <div className="px-8 pt-6 pb-12">
          {/* Horizontal marker row */}
          <Reveal delay={0.05}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.5rem" }}>
              <span
                style={{
                  fontFamily: ARCHIVO,
                  fontWeight: 800,
                  fontSize: "1.8rem",
                  lineHeight: 1,
                  color: GOLD,
                }}
              >
                01
              </span>
              <div aria-hidden style={{ width: 24, height: 1, background: "rgba(10,10,10,0.18)" }} />
              <span
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: "0.58rem",
                  letterSpacing: "0.34em",
                  textTransform: "uppercase",
                  color: "#A8A29A",
                }}
              >
                The Founder
              </span>
            </div>
          </Reveal>

          <HeroCopy onBook={onBook} mobile />
        </div>
      </div>
    </section>
  );
}

// ── Shared section styles ─────────────────────────────────────────────────────

const SECTION_H2: React.CSSProperties = {
  fontFamily: ARCHIVO,
  fontWeight: 800,
  fontSize: "clamp(1.5rem, 2.8vw, 2.4rem)",
  letterSpacing: "-0.02em",
  lineHeight: 1.1,
  color: FOREGROUND,
  margin: "0 0 1.25rem",
};

const BODY_P: React.CSSProperties = {
  fontFamily: FONT_SANS,
  fontSize: "clamp(0.92rem, 1.05vw, 1rem)",
  lineHeight: 1.85,
  color: WARM_GREY,
  margin: "0 0 1rem",
};

const FOCUS_LABEL: React.CSSProperties = {
  fontFamily: FONT_SANS,
  fontSize: "0.6rem",
  letterSpacing: "0.32em",
  textTransform: "uppercase",
  color: GOLD,
  margin: "0 0 0.6rem",
};

function FocusList({ items, color = WARM_GREY }: { items: string[]; color?: string }) {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1.5" style={{ listStyle: "none", padding: 0, margin: 0 }}>
      {items.map((item) => (
        <li
          key={item}
          style={{
            fontFamily: FONT_SANS,
            fontSize: "0.86rem",
            lineHeight: 1.6,
            color,
            paddingLeft: "1rem",
            position: "relative",
          }}
        >
          <span aria-hidden style={{ position: "absolute", left: 0, top: "0.72em", width: 6, height: 1, background: GOLD }} />
          {item}
        </li>
      ))}
    </ul>
  );
}

const PRIMARY_BTN: React.CSSProperties = {
  display: "inline-block",
  fontFamily: FONT_SANS,
  fontSize: "0.72rem",
  fontWeight: 700,
  letterSpacing: "0.24em",
  textTransform: "uppercase",
  color: FOREGROUND,
  background: GOLD,
  border: "none",
  padding: "15px 30px",
  cursor: "pointer",
  textDecoration: "none",
  transition: "background 0.25s ease",
};

const goldHover = {
  onMouseEnter: (e: React.MouseEvent<HTMLElement>) => { e.currentTarget.style.background = "#E8C36A"; },
  onMouseLeave: (e: React.MouseEvent<HTMLElement>) => { e.currentTarget.style.background = GOLD; },
};

// ── 2. EXPERIENCE & COMMERCIAL CREDIBILITY ───────────────────────────────────

const STATS = [
  { value: "16+ Years", label: "Fashion industry experience" },
  { value: "$15M+", label: "Cumulative wholesale sales" },
  { value: "Global Network", label: "International retail, distribution and hospitality relationships" },
];

const RELATIONSHIPS = ["NET-A-PORTER", "Revolve", "Selfridges", "Bloomingdale's", "One&Only"];

function CredibilitySection() {
  return (
    <section className="relative w-full" style={{ backgroundColor: CANVAS }}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-multiply"
        style={{ backgroundImage: GRAIN }}
      />
      <div className="relative mx-auto max-w-[1140px] px-8 py-14 md:px-16 md:py-20">
        <Reveal delay={0}>
          <p style={EYEBROW} className="mb-10">Experience</p>
        </Reveal>

        <div
          className="grid grid-cols-1 md:grid-cols-3"
          style={{ borderTop: "1px solid rgba(184,144,46,0.2)", borderBottom: "1px solid rgba(184,144,46,0.2)" }}
        >
          {STATS.map((s, i) => (
            <Reveal key={s.value} delay={0.06 * i} className="h-full">
              <div
                className={`h-full py-8 md:py-10 md:px-8 ${i > 0 ? "border-t md:border-t-0 md:border-l" : ""} ${i === 0 ? "md:pl-0" : ""}`}
                style={{ borderColor: "rgba(184,144,46,0.2)" }}
              >
                <p
                  style={{
                    fontFamily: ARCHIVO,
                    fontWeight: 800,
                    fontSize: "clamp(1.7rem, 3vw, 2.5rem)",
                    letterSpacing: "-0.02em",
                    lineHeight: 1,
                    textTransform: "uppercase",
                    background: GOLD_GRADIENT,
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    margin: "0 0 0.75rem",
                  }}
                >
                  {s.value}
                </p>
                <p style={{ fontFamily: FONT_SANS, fontSize: "0.86rem", lineHeight: 1.6, color: WARM_GREY, margin: 0, maxWidth: "26ch" }}>
                  {s.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div>
            <Reveal delay={0.05}>
              <p style={{ ...BODY_P, maxWidth: "62ch", marginLeft: "auto", marginRight: "auto" }}>
                My experience spans the entire fashion business lifecycle, from identifying a market opportunity and developing a collection to establishing its pricing, positioning, distribution and long-term commercial strategy.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p style={{ ...BODY_P, maxWidth: "62ch", marginLeft: "auto", marginRight: "auto" }}>
                Throughout my career, I've worked with emerging designers, established fashion businesses, international retailers and luxury hospitality destinations.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p style={{ ...FOCUS_LABEL, marginTop: "2rem" }}>Selected retail and hospitality relationships</p>
              <p
                style={{
                  fontFamily: ARCHIVO,
                  fontWeight: 700,
                  fontSize: "clamp(0.85rem, 1.2vw, 1rem)",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: FOREGROUND,
                  lineHeight: 1.6,
                  margin: 0,
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  rowGap: "0.4rem",
                }}
              >
                {RELATIONSHIPS.map((r, i) => (
                  <span key={r} style={{ whiteSpace: "nowrap" }}>
                    {r}
                    {i < RELATIONSHIPS.length - 1 && <span aria-hidden style={{ color: GOLD, margin: "0 0.75em" }}>·</span>}{" "}
                  </span>
                ))}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── 3. CONSULTING EXPERTISE ──────────────────────────────────────────────────

function ExpertiseSection() {
  return (
    <section id="expertise" className="relative w-full scroll-mt-28" style={{ backgroundColor: CANVAS }}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-multiply"
        style={{ backgroundImage: GRAIN }}
      />

      <div className="relative mx-auto max-w-[1140px] px-8 py-12 md:px-16 md:py-20">
        <Reveal delay={0}>
          <h2 style={{ ...EYEBROW, fontWeight: 400, margin: 0 }} className="mb-10">Consulting Expertise</h2>
        </Reveal>

        <div>
          {EXPERTISE.map((o, i) => (
            <Reveal key={o.n} delay={0.04 * i}>
              <div
                className="grid grid-cols-1 gap-4 md:grid-cols-[0.35fr_1fr] md:gap-12"
                style={{
                  borderTop: i === 0 ? "1px solid rgba(184,144,46,0.2)" : undefined,
                  borderBottom: "1px solid rgba(184,144,46,0.2)",
                  padding: "2rem 0",
                }}
              >
                <div className="flex items-baseline gap-3 md:block">
                  <span
                    className="md:mb-2.5 md:block"
                    style={{ fontFamily: ARCHIVO, fontWeight: 700, fontSize: "0.65rem", letterSpacing: "0.25em", color: GOLD }}
                  >
                    {o.n}
                  </span>
                  <h3
                    style={{
                      fontFamily: ARCHIVO,
                      fontWeight: 800,
                      fontSize: "1.1rem",
                      letterSpacing: "-0.01em",
                      lineHeight: 1.2,
                      color: FOREGROUND,
                      margin: 0,
                    }}
                  >
                    {o.title}
                  </h3>
                </div>
                <div>
                  <p
                    style={{
                      fontFamily: ARCHIVO,
                      fontWeight: 600,
                      fontSize: "1.02rem",
                      lineHeight: 1.5,
                      color: FOREGROUND,
                      margin: "0 0 0.75rem",
                    }}
                  >
                    {o.lead}
                  </p>
                  <p style={{ ...BODY_P, fontSize: "0.95rem", margin: "0 0 1.25rem" }}>{o.body}</p>
                  <p style={FOCUS_LABEL}>Areas of focus</p>
                  <FocusList items={o.focus} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── 4. TECHNOLOGY & INNOVATION ───────────────────────────────────────────────

function TechnologySection() {
  const BG = "#1C1813";
  const HEAD = "#F7F4EF";
  const BODY = "rgba(247,244,239,0.68)";

  return (
    <section id="technology" className="relative w-full scroll-mt-28" style={{ backgroundColor: BG }}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{ backgroundImage: GRAIN }}
      />

      <div className="relative mx-auto max-w-[1140px] px-8 py-14 md:px-16 md:py-24">
        <Reveal delay={0}>
          <span
            style={{
              display: "inline-block",
              fontFamily: FONT_SANS,
              fontSize: "0.6rem",
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color: GOLD,
              border: "1px solid rgba(184,144,46,0.35)",
              padding: "5px 12px",
              marginBottom: "1.75rem",
            }}
          >
            The Future of Fashion
          </span>
        </Reveal>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-20">
          <div>
            <Reveal delay={0.04}>
              <h2 style={{ ...SECTION_H2, color: HEAD }}>Where creativity, commerce and technology converge.</h2>
            </Reveal>
            <Reveal delay={0.08}>
              <div>
                <p style={{ ...BODY_P, color: BODY }}>The fashion industry is undergoing a fundamental transformation.</p>
                <p style={{ ...BODY_P, color: BODY }}>
                  Artificial intelligence, emerging technologies and evolving business models are reshaping how brands are created, operated, marketed and brought to market.
                </p>
                <p style={{ ...BODY_P, color: BODY }}>
                  My interest lies in what these changes mean for the business of fashion: where technology creates genuine commercial value, where traditional systems are no longer serving the industry and where entirely new opportunities are emerging.
                </p>
                <p style={{ ...BODY_P, color: BODY }}>
                  With a background in international wholesale, brand development, product strategy and commercial operations, I approach innovation through the realities of the industry rather than technology in isolation.
                </p>
                <p style={{ ...BODY_P, color: BODY, margin: 0 }}>
                  I work with fashion businesses, founders and technology companies exploring how to build better products, smarter businesses and more effective ways of connecting with global markets.
                </p>
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal delay={0.1}>
              <div style={{ borderTop: "1px solid rgba(184,144,46,0.18)", paddingTop: "1.5rem" }}>
                <p style={FOCUS_LABEL}>Areas of focus</p>
                <FocusList items={TECH_FOCUS} color={BODY} />
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div style={{ borderTop: "1px solid rgba(184,144,46,0.18)", paddingTop: "1.5rem", marginTop: "2rem" }}>
                <p
                  style={{
                    fontFamily: ARCHIVO,
                    fontWeight: 700,
                    fontSize: "clamp(1.05rem, 1.5vw, 1.25rem)",
                    lineHeight: 1.4,
                    color: HEAD,
                    margin: "0 0 1.75rem",
                  }}
                >
                  Technology should strengthen a business, not become the business.
                </p>
                <a href="#book" style={PRIMARY_BTN} {...goldHover}>
                  Explore Advisory & Collaboration Opportunities
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── 5. WAYS TO WORK TOGETHER ─────────────────────────────────────────────────

function WaysSection({ onBook }: { onBook: (e: React.MouseEvent) => void }) {
  return (
    <section id="ways-to-work" className="relative w-full scroll-mt-28" style={{ backgroundColor: CANVAS }}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-multiply"
        style={{ backgroundImage: GRAIN }}
      />

      <div className="relative mx-auto max-w-[1140px] px-8 py-14 md:px-16 md:py-24">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[0.35fr_1fr] md:gap-12">
          <div>
            <Reveal delay={0}>
              <p style={EYEBROW} className="mb-4">Ways to Work Together</p>
            </Reveal>
            <Reveal delay={0.04}>
              <h2 style={SECTION_H2}>Expertise, on your terms.</h2>
            </Reveal>
          </div>
          <div>
            <Reveal delay={0.08}>
              <p style={{ ...BODY_P, margin: "0 0 2rem" }}>
                Every business is at a different stage. My consulting engagements are structured around what you actually need, whether that is an experienced outside perspective, a defined commercial strategy or ongoing strategic guidance.
              </p>
            </Reveal>

            {WAYS.map((w, i) => (
              <Reveal key={w.title} delay={0.04 * i}>
                <div
                  style={{
                    borderTop: "1px solid rgba(184,144,46,0.2)",
                    borderBottom: i === WAYS.length - 1 ? "1px solid rgba(184,144,46,0.2)" : undefined,
                    padding: "1.6rem 0",
                  }}
                >
                  <h3
                    style={{
                      fontFamily: ARCHIVO,
                      fontWeight: 800,
                      fontSize: "1.02rem",
                      letterSpacing: "-0.01em",
                      color: FOREGROUND,
                      margin: "0 0 0.5rem",
                    }}
                  >
                    {w.title}
                  </h3>
                  <p style={{ ...BODY_P, fontSize: "0.95rem", margin: w.note ? "0 0 0.75rem" : 0 }}>{w.body}</p>
                  {w.note && (
                    <p style={{ fontFamily: FONT_SANS, fontSize: "0.9rem", fontWeight: 700, color: FOREGROUND, margin: w.book ? "0 0 1rem" : 0 }}>
                      {w.note}
                    </p>
                  )}
                  {w.book && (
                    <a href="#book" onClick={onBook} className="gold-link type-caption" style={{ color: GOLD }}>
                      Book a Strategic Consultation
                    </a>
                  )}
                </div>
              </Reveal>
            ))}

            <Reveal delay={0.1}>
              <p
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: "0.7rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "rgba(74,69,64,0.6)",
                  margin: "1.75rem 0 0",
                  lineHeight: 1.7,
                }}
              >
                All engagements beyond the initial consultation are individually scoped.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── 4. WHITE-GLOVE CREATIVE (CAPSTONE) ───────────────────────────────────────

function WhiteGloveSection() {
  const PANEL_BG = CANVAS;
  const CREAM_WG = FOREGROUND;
  const CREAM_DIM_WG = WARM_GREY;
  const CREAM_MUTED_WG = "rgba(74,69,64,0.5)";

  const markerStyle: React.CSSProperties = {
    fontFamily: FONT_SANS,
    fontSize: "0.6rem",
    letterSpacing: "0.38em",
    textTransform: "uppercase",
    color: GOLD,
    marginBottom: "1.75rem",
  };

  const blockStyle: React.CSSProperties = {
    borderTop: "1px solid rgba(184,144,46,0.2)",
    paddingTop: "1.4rem",
    marginTop: "1.4rem",
  };

  const blockLabelStyle: React.CSSProperties = {
    fontFamily: ARCHIVO,
    fontWeight: 700,
    fontSize: "0.7rem",
    letterSpacing: "0.22em",
    textTransform: "uppercase",
    color: GOLD,
    marginBottom: "0.45rem",
  };

  const blockBodyStyle: React.CSSProperties = {
    fontFamily: FONT_SANS,
    fontSize: "0.92rem",
    lineHeight: 1.8,
    color: CREAM_DIM_WG,
    margin: 0,
  };

  return (
    <section
      id="white-glove"
      className="relative w-full overflow-hidden scroll-mt-28"
      style={{ backgroundColor: PANEL_BG }}
    >
      {/* Grain on light */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-multiply"
        style={{ backgroundImage: GRAIN }}
      />

      {/* Top gold rule */}
      <div
        aria-hidden
        style={{
          height: 1,
          background: "linear-gradient(to right, transparent, rgba(184,144,46,0.55) 30%, rgba(232,195,106,0.7) 50%, rgba(184,144,46,0.55) 70%, transparent)",
        }}
      />

      <div className="relative mx-auto max-w-[1140px] px-8 py-14 md:px-16 md:py-24">
        <Reveal delay={0}>
          <p style={markerStyle}>White-Glove Creative</p>
        </Reveal>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-20">
          {/* Left: headline + lead + closing + CTA */}
          <div>
            <Reveal delay={0.04}>
              <h2
                style={{
                  fontFamily: ARCHIVO,
                  fontWeight: 800,
                  fontSize: "clamp(1.6rem, 3vw, 2.7rem)",
                  letterSpacing: "-0.02em",
                  lineHeight: 1.08,
                  color: CREAM_WG,
                  margin: "0 0 1.5rem",
                }}
              >
                From concept to collection.
              </h2>
            </Reveal>

            <Reveal delay={0.09}>
              <div>
                <p style={{ ...BODY_P, color: CREAM_DIM_WG }}>
                  For businesses seeking more than strategic direction, I take on a select number of creative and product development engagements.
                </p>
                <p style={{ ...BODY_P, color: CREAM_DIM_WG }}>
                  From initial concept, positioning and assortment development through design, sourcing, sampling and production, I bring both a creative eye and the commercial experience needed to develop product with purpose.
                </p>
                <p style={{ ...BODY_P, color: CREAM_DIM_WG, margin: "0 0 1.75rem" }}>
                  Whether you're expanding an existing brand, launching a new collection, creating a private label offering or bringing a new business concept to life, the objective is the same: beautiful product with a reason to exist and a market to serve.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <p
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: "0.72rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: CREAM_MUTED_WG,
                  margin: "0 0 2rem",
                }}
              >
                Selectively undertaken. Individually scoped.
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <a href="#book" style={PRIMARY_BTN} {...goldHover}>
                Discuss Your Project
              </a>
            </Reveal>
          </div>

          {/* Right: three pillars */}
          <div>
            <Reveal delay={0.07}>
              <div style={{ ...blockStyle, marginTop: 0, borderTop: "none", paddingTop: 0 }}>
                <p style={blockLabelStyle}>For Established Brands</p>
                <p style={blockBodyStyle}>
                  Collection development, new product categories, creative direction and commercially driven product innovation.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.13}>
              <div style={blockStyle}>
                <p style={blockLabelStyle}>For Founders & Creators</p>
                <p style={blockBodyStyle}>
                  Translating an idea, audience or personal brand into a considered, commercially viable product offering.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.19}>
              <div style={blockStyle}>
                <p style={blockLabelStyle}>Private Label & Hospitality</p>
                <p style={blockBodyStyle}>
                  Bespoke product development, exclusive collections and branded merchandise for luxury hospitality businesses, resorts and retailers.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Bottom gold rule */}
      <div
        aria-hidden
        style={{
          height: 1,
          background: "linear-gradient(to right, transparent, rgba(184,144,46,0.55) 30%, rgba(232,195,106,0.7) 50%, rgba(184,144,46,0.55) 70%, transparent)",
        }}
      />
    </section>
  );
}

// ── 5. BRAND REPRESENTATION BAND ─────────────────────────────────────────────

function RepresentationBand() {
  return (
    <section
      id="representation"
      className="relative w-full overflow-hidden scroll-mt-28"
      style={{ backgroundColor: FOREGROUND }}
    >
      {/* Subtle grain on dark */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: GRAIN }}
      />

      <div className="relative mx-auto max-w-[1140px] px-8 py-12 md:px-16 md:py-20">
        <div className="flex items-center justify-between gap-12">
          {/* Left: content */}
          <div style={{ flex: 1 }}>
            <Reveal delay={0}>
              <p
                style={{
                  ...EYEBROW,
                  color: "rgba(184,144,46,0.85)",
                  marginBottom: "1.5rem",
                }}
              >
                Beyond Consulting
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <h2
                style={{
                  fontFamily: ARCHIVO,
                  fontWeight: 800,
                  fontSize: "clamp(1.4rem, 2.5vw, 2.4rem)",
                  letterSpacing: "-0.02em",
                  lineHeight: 1.1,
                  color: "#F7F4EF",
                  margin: "0 0 1.25rem",
                }}
              >
                International Brand Representation
              </h2>
            </Reveal>

            <Reveal delay={0.15}>
              <div style={{ marginBottom: "2rem" }}>
                <p style={{ fontFamily: FONT_SANS, fontSize: "clamp(0.9rem, 1.1vw, 1rem)", lineHeight: 1.85, color: "rgba(247,244,239,0.72)", maxWidth: "66ch", margin: "0 0 1rem" }}>
                  Through AVANA Showroom, we represent a curated portfolio of distinctive fashion and resortwear brands across international wholesale markets.
                </p>
                <p style={{ fontFamily: FONT_SANS, fontSize: "clamp(0.9rem, 1.1vw, 1rem)", lineHeight: 1.85, color: "rgba(247,244,239,0.72)", maxWidth: "66ch", margin: "0 0 1rem" }}>
                  Our focus is on strategic retail placement, long-term buyer relationships and distribution that protects the integrity and positioning of each brand.
                </p>
                <p style={{ fontFamily: FONT_SANS, fontSize: "clamp(0.9rem, 1.1vw, 1rem)", lineHeight: 1.85, color: "rgba(247,244,239,0.72)", maxWidth: "66ch", margin: "0 0 1rem" }}>
                  Representation is selective and based on commercial readiness, market opportunity and alignment with our portfolio.
                </p>
                <p style={{ ...{ fontFamily: FONT_SANS, fontSize: "clamp(0.9rem, 1.1vw, 1rem)", lineHeight: 1.85, color: "rgba(247,244,239,0.72)", maxWidth: "66ch", margin: "0 0 1rem" }, color: "#F7F4EF", margin: 0 }}>
                  Consulting engagements are available independently of showroom representation.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.22}>
              <a
                href="/become-a-retailer"
                className="gold-link type-caption"
                style={{ color: GOLD }}
              >
                Apply for Representation
              </a>
            </Reveal>
          </div>

          {/* Right: AVANA logo */}
          <div className="hidden md:flex items-center justify-center" style={{ flexShrink: 0 }}>
            <Reveal delay={0.18}>
              <AvanaLogo style={{ width: 286, opacity: 0.85 }} />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── 4. INTAKE FORM ────────────────────────────────────────────────────────────

const IntakeFormSection = React.forwardRef<HTMLElement>((_, ref) => {
  const [values, setValues] = useState<Record<string, string>>({
    first_name: "",
    last_name: "",
    whatsapp: "",
    email: "",
    brand_name: "",
    website: "",
    message: "",
  });
  const [selectedAreas, setSelectedAreas] = useState<string[]>([]);
  const [engagement, setEngagement] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [field]: e.target.value }));

  const toggleArea = (area: string) =>
    setSelectedAreas((prev) =>
      prev.includes(area) ? prev.filter((a) => a !== area) : [...prev, area]
    );

  const inputStyle = (field: string): React.CSSProperties => ({
    ...INPUT_BASE,
    borderBottomColor: focusedField === field ? GOLD : "rgba(74,69,64,0.2)",
    transition: "border-color 0.3s ease",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your details.");
      return;
    }

    setSubmitting(true);

    const { data } = parsed;
    const { error: dbError } = await supabase
      .from("consulting_intake")
      .insert({
        first_name: data.first_name,
        last_name: data.last_name,
        whatsapp: data.whatsapp,
        email: data.email,
        brand_name: data.brand_name,
        website: data.website,
        areas: selectedAreas.length > 0 ? selectedAreas.join(", ") : null,
        // No dedicated column yet: preferred engagement is stored as a labelled first line of
        // `message`. To split it out later, add an engagement_type text column and write it here.
        message: [engagement ? `Preferred engagement: ${engagement}` : null, data.message || null]
          .filter(Boolean)
          .join("\n\n") || null,
      });

    setSubmitting(false);

    if (dbError) {
      // NOTE: no UNIQUE(email) on consulting_intake yet, so 23505 path is currently unreachable
      if (dbError.code === "23505") {
        setError("An intake from this email already exists.");
      } else {
        setError("Something went wrong. Please try again.");
      }
      try {
        await notifyLead({
          data: {
            subject: `Consulting intake FAILED — ${data.brand_name}`,
            html: notifHtml('Consulting Intake — Insert Failed', 'consulting', [
              row('Name', `${data.first_name} ${data.last_name}`),
              row('Brand', data.brand_name),
              row('Email', data.email),
              row('WhatsApp', data.whatsapp),
              row('Website', data.website),
              row('Focus Areas', selectedAreas.length > 0 ? selectedAreas.join(', ') : null),
              row('Preferred Engagement', engagement),
              row('Message', data.message || null),
              row('Error', dbError.message),
            ]),
          },
        })
      } catch { /* alert failure must never block */ }
      return;
    }

    try {
      await notifyLead({
        data: {
          subject: `New Consulting Intake — ${data.brand_name}`,
          html: notifHtml('New Consulting Intake', 'consulting', [
            row('Name', `${data.first_name} ${data.last_name}`),
            row('Brand', data.brand_name),
            row('Email', data.email),
            row('WhatsApp', data.whatsapp),
            row('Website', data.website || null),
            row('Focus Areas', selectedAreas.length > 0 ? selectedAreas.join(', ') : null),
            row('Preferred Engagement', engagement),
            row('Message', data.message || null),
          ]),
        },
      })
    } catch (e) {
      console.error('[email] notify failed:', e)
    }

    try {
      const areas = selectedAreas.length > 0 ? selectedAreas.join(', ') : null
      const { html, text } = consultingConfirmationEmail(data.first_name, areas)
      await confirmSubmitter({
        data: { to: data.email, subject: 'I received your note', html, text },
      })
    } catch (e) {
      console.error('[email] consulting confirmation failed:', e)
    }

    setDone(true);

  };

  return (
    <section
      id="book"
      ref={ref}
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: CANVAS }}
    >
      {/* Grain */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-multiply"
        style={{ backgroundImage: GRAIN }}
      />

      {/* Top hairline */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background: "linear-gradient(to right, transparent, rgba(184,144,46,0.3), transparent)",
        }}
      />

      <div className="relative mx-auto max-w-[900px] px-8 py-12 md:px-16 md:py-20">
        <Reveal delay={0}>
          <p style={EYEBROW} className="mb-4">
            By Application
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <h2
            style={{
              fontFamily: ARCHIVO,
              fontWeight: 800,
              fontSize: "clamp(1.4rem, 2.5vw, 2.4rem)",
              letterSpacing: "-0.02em",
              lineHeight: 1.08,
              color: FOREGROUND,
              margin: "0 0 0.5rem",
            }}
          >
            Let's talk business.
          </h2>
        </Reveal>

        <Reveal delay={0.12}>
          <h3
            style={{
              fontFamily: FONT_SANS,
              fontSize: "0.78rem",
              fontWeight: 700,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: GOLD,
              margin: "0 0 1.5rem",
            }}
          >
            Book a Strategic Consultation
          </h3>
        </Reveal>

        <Reveal delay={0.16}>
          <div style={{ margin: "0 0 2.5rem" }}>
            <p style={{ ...BODY_P, fontSize: "0.95rem" }}>
              A focused, 60-minute working session to evaluate your business, explore opportunities and identify your next strategic move.
            </p>
            <p style={{ ...BODY_P, fontSize: "0.95rem" }}>
              I review your business before we speak, so our time together is spent on meaningful discussion rather than introductions.
            </p>
            <p style={{ ...BODY_P, fontSize: "0.95rem", color: FOREGROUND, fontWeight: 700 }}>
              The consultation fee is $500, credited in full toward a subsequent consulting engagement.
            </p>
            <p style={{ ...BODY_P, fontSize: "0.95rem", margin: 0 }}>
              Every application is reviewed personally.
            </p>
          </div>
        </Reveal>

        {done ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DUR_SLOW, ease: EASE_SULTRY }}
            className="py-16"
          >
            <p
              style={{
                fontFamily: FONT_SANS,
                fontSize: "0.62rem",
                letterSpacing: "0.4em",
                textTransform: "uppercase",
                color: GOLD,
                margin: "0 0 16px",
              }}
            >
              Intake received
            </p>
            <p
              style={{
                fontFamily: ARCHIVO,
                fontWeight: 700,
                fontSize: "clamp(1.25rem, 2.2vw, 2.2rem)",
                letterSpacing: "-0.015em",
                color: FOREGROUND,
                margin: 0,
              }}
            >
              I'll be in touch.
            </p>
            <p
              className="mt-6"
              style={{
                fontFamily: FONT_SANS,
                fontSize: "0.95rem",
                lineHeight: 1.8,
                color: WARM_GREY,
                maxWidth: "44ch",
              }}
            >
              Every intake is reviewed personally. You'll hear from me directly
              on WhatsApp once I've had a look at your brand.
            </p>
          </motion.div>
        ) : (
          <Reveal delay={0.2}>
            <form onSubmit={handleSubmit} noValidate>
              {/* Row 1: First / Last name */}
              <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-x-12">
                <FieldBlock
                  id="first_name"
                  label="First Name"
                  required
                  type="text"
                  autoComplete="given-name"
                  value={values.first_name}
                  onChange={update("first_name")}
                  onFocus={() => setFocusedField("first_name")}
                  onBlur={() => setFocusedField(null)}
                  inputStyle={inputStyle("first_name")}
                />
                <FieldBlock
                  id="last_name"
                  label="Last Name"
                  required
                  type="text"
                  autoComplete="family-name"
                  value={values.last_name}
                  onChange={update("last_name")}
                  onFocus={() => setFocusedField("last_name")}
                  onBlur={() => setFocusedField(null)}
                  inputStyle={inputStyle("last_name")}
                />
              </div>

              {/* Row 2: WhatsApp / Email */}
              <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-x-12">
                <FieldBlock
                  id="whatsapp"
                  label="WhatsApp"
                  required
                  type="tel"
                  autoComplete="tel"
                  placeholder="+1 604 555 0123"
                  hint="Include country code"
                  value={values.whatsapp}
                  onChange={update("whatsapp")}
                  onFocus={() => setFocusedField("whatsapp")}
                  onBlur={() => setFocusedField(null)}
                  inputStyle={inputStyle("whatsapp")}
                />
                <FieldBlock
                  id="email"
                  label="Email"
                  required
                  type="email"
                  autoComplete="email"
                  placeholder="you@yourbrand.com"
                  value={values.email}
                  onChange={update("email")}
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  inputStyle={inputStyle("email")}
                />
              </div>

              {/* Row 3: Brand Name / Website */}
              <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-x-12">
                <FieldBlock
                  id="brand_name"
                  label="Brand / Company Name"
                  required
                  type="text"
                  autoComplete="organization"
                  value={values.brand_name}
                  onChange={update("brand_name")}
                  onFocus={() => setFocusedField("brand_name")}
                  onBlur={() => setFocusedField(null)}
                  inputStyle={inputStyle("brand_name")}
                />
                <FieldBlock
                  id="website"
                  label="Website / Instagram / LinkedIn"
                  type="text"
                  autoComplete="url"
                  placeholder="yourbrand.com, @yourbrand or LinkedIn URL"
                  value={values.website}
                  onChange={update("website")}
                  onFocus={() => setFocusedField("website")}
                  onBlur={() => setFocusedField(null)}
                  inputStyle={inputStyle("website")}
                  required
                />
              </div>

              {/* Areas of interest */}
              <div className="mt-10">
                <span style={LABEL_STYLE}>Areas of interest</span>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "0.5rem" }}>
                  {AREAS.map((area) => {
                    const active = selectedAreas.includes(area);
                    return (
                      <button
                        key={area}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleArea(area)}
                        style={{
                          minHeight: 44,
                          padding: "8px 16px",
                          fontFamily: FONT_SANS,
                          fontSize: "0.72rem",
                          letterSpacing: "0.14em",
                          textTransform: "uppercase",
                          border: active ? "1px solid " + GOLD : "1px solid rgba(74,69,64,0.25)",
                          background: active ? "rgba(184,144,46,0.08)" : "transparent",
                          color: active ? GOLD : WARM_GREY,
                          borderRadius: 0,
                          cursor: "pointer",
                          transition: "all 0.25s ease",
                        }}
                      >
                        {area}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Preferred engagement (single choice, optional) */}
              <div className="mt-10" role="radiogroup" aria-labelledby="engagement-label">
                <span id="engagement-label" style={LABEL_STYLE}>
                  Preferred type of engagement
                  <span style={{ opacity: 0.5, marginLeft: "0.5em", letterSpacing: "0.1em" }}>optional</span>
                </span>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "0.5rem" }}>
                  {ENGAGEMENT_TYPES.map((t) => {
                    const active = engagement === t;
                    return (
                      <button
                        key={t}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setEngagement(active ? null : t)}
                        style={{
                          minHeight: 44,
                          padding: "8px 16px",
                          fontFamily: FONT_SANS,
                          fontSize: "0.72rem",
                          letterSpacing: "0.14em",
                          textTransform: "uppercase",
                          border: active ? "1px solid " + GOLD : "1px solid rgba(74,69,64,0.25)",
                          background: active ? "rgba(184,144,46,0.08)" : "transparent",
                          color: active ? GOLD : WARM_GREY,
                          borderRadius: 0,
                          cursor: "pointer",
                          transition: "all 0.25s ease",
                        }}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Message */}
              <div className="mt-10">
                <label htmlFor="message" style={LABEL_STYLE}>
                  Tell me about your business, what you're building and where you need strategic direction
                  <span style={{ opacity: 0.5, marginLeft: "0.5em", letterSpacing: "0.1em" }}>optional</span>
                </label>
                <textarea
                  id="message"
                  value={values.message}
                  onChange={update("message")}
                  onFocus={() => setFocusedField("message")}
                  onBlur={() => setFocusedField(null)}
                  rows={4}
                  style={{
                    ...INPUT_BASE,
                    resize: "vertical",
                    borderBottom: "none",
                    border: `1px solid ${focusedField === "message" ? GOLD : "rgba(74,69,64,0.2)"}`,
                    padding: "12px 14px",
                    transition: "border-color 0.3s ease",
                  }}
                />
              </div>

              {/* Error */}
              {error && (
                <p
                  role="alert"
                  className="mt-8"
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: "0.82rem",
                    color: "#B0341E",
                  }}
                >
                  {error}
                </p>
              )}

              {/* Submit */}
              <div className="mt-14">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-block px-10 py-4"
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: "0.72rem",
                    letterSpacing: "0.32em",
                    textTransform: "uppercase",
                    color: FOREGROUND,
                    background: GOLD_GRADIENT,
                    backgroundSize: "200% 100%",
                    backgroundPosition: "0% 50%",
                    border: "none",
                    cursor: submitting ? "wait" : "pointer",
                    opacity: submitting ? 0.6 : 1,
                    borderRadius: 0,
                    transition:
                      "background-position 0.9s cubic-bezier(0.22,1,0.36,1), opacity 0.3s",
                    minHeight: 44,
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundPosition = "100% 50%")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundPosition = "0% 50%")
                  }
                >
                  {submitting ? "Submitting..." : "Submit application"}
                </button>
              </div>

              <p
                className="mt-10 text-center"
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: "0.78rem",
                  letterSpacing: "0.06em",
                  color: "#A8A29A",
                  lineHeight: 1.7,
                }}
              >
                Every intake is reviewed personally.<br />I'll be in touch within 48 hours.
              </p>
            </form>
          </Reveal>
        )}
      </div>
    </section>
  );
});

IntakeFormSection.displayName = "IntakeFormSection";

// ── Field block helper ────────────────────────────────────────────────────────

interface FieldBlockProps {
  id: string;
  label: string;
  required?: boolean;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  hint?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  inputStyle: React.CSSProperties;
}

function FieldBlock({
  id,
  label,
  required,
  type = "text",
  autoComplete,
  placeholder,
  hint,
  value,
  onChange,
  onFocus,
  onBlur,
  inputStyle,
}: FieldBlockProps) {
  return (
    <div>
      <label htmlFor={id} style={LABEL_STYLE}>
        {label}
        {!required && (
          <span style={{ opacity: 0.5, marginLeft: "0.5em", letterSpacing: "0.1em" }}>
            optional
          </span>
        )}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        style={inputStyle}
        maxLength={type === "email" ? 254 : 500}
      />
      {hint && (
        <p
          style={{
            fontFamily: FONT_SANS,
            fontSize: "0.65rem",
            letterSpacing: "0.08em",
            color: "#A8A29A",
            margin: "6px 0 0",
          }}
        >
          {hint}
        </p>
      )}
    </div>
  );
}
