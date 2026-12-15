// Archived Dec 2026 from src/routes/consulting.tsx: the "06 AI Strategy" offering and the
// "Bring AI in-house" AIProgramSection. Not imported anywhere. Restore by copying back into
// consulting.tsx (it relies on that file's constants: ARCHIVO, GRAIN, GOLD, FOREGROUND, etc.).
// The full original file is also in git tag `pre-repositioning-2027`.
//   {
//     n: "06",
//     title: "AI Strategy",
//     body: "The AI layer your brand doesn't know it needs yet. From AI executives to full workflow automation. If you're ready to build the system, the full picture is at AI by AVANA.",
//     linkTo: "/ai-by-avana",
//     linkLabel: "See AI by AVANA",
//   },

// ── 3. AI IMPLEMENTATION PROGRAM ─────────────────────────────────────────────

function AIProgramSection({ onBook }: { onBook: (e: React.MouseEvent) => void }) {
  const AI_BG = "#1C1813";
  const AI_HEAD = "#F7F4EF";
  const AI_BODY = "rgba(247,244,239,0.68)";
  const AI_MUTED = "rgba(247,244,239,0.42)";
  const AI_CANVAS = CANVAS;

  const pillStyle: React.CSSProperties = {
    display: "inline-block",
    fontFamily: FONT_SANS,
    fontSize: "0.6rem",
    letterSpacing: "0.32em",
    textTransform: "uppercase",
    color: GOLD,
    border: "1px solid rgba(184,144,46,0.35)",
    padding: "5px 12px",
    marginBottom: "1.75rem",
  };

  const blockStyle: React.CSSProperties = {
    borderTop: "1px solid rgba(184,144,46,0.18)",
    paddingTop: "1.5rem",
    marginTop: "1.5rem",
  };

  const blockLabelStyle: React.CSSProperties = {
    fontFamily: ARCHIVO,
    fontWeight: 700,
    fontSize: "0.72rem",
    letterSpacing: "0.22em",
    textTransform: "uppercase",
    color: AI_HEAD,
    marginBottom: "0.5rem",
  };

  const blockBodyStyle: React.CSSProperties = {
    fontFamily: FONT_SANS,
    fontSize: "0.92rem",
    lineHeight: 1.8,
    color: AI_BODY,
    margin: 0,
  };

  const CTAprimary: React.CSSProperties = {
    display: "inline-block",
    fontFamily: FONT_SANS,
    fontSize: "0.72rem",
    fontWeight: 700,
    letterSpacing: "0.24em",
    textTransform: "uppercase",
    color: FOREGROUND,
    background: GOLD,
    border: "none",
    padding: "14px 28px",
    cursor: "pointer",
    textDecoration: "none",
    transition: "background 0.25s ease",
  };

  const CTAsecondary: React.CSSProperties = {
    fontFamily: FONT_SANS,
    fontSize: "0.8rem",
    color: GOLD,
    textDecoration: "none",
    letterSpacing: "0.06em",
    borderBottom: "1px solid rgba(184,144,46,0.35)",
    paddingBottom: "2px",
    transition: "border-color 0.25s ease",
  };

  return (
    <section
      className="relative w-full"
      style={{ backgroundColor: AI_BG }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{ backgroundImage: GRAIN }}
      />

      <div className="relative mx-auto max-w-[1140px] px-8 py-12 md:px-16 md:py-20">
        <Reveal delay={0}>
          <span style={pillStyle}>A Structured Program</span>
        </Reveal>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-20">
          {/* Left: headline + lead + CTAs */}
          <div>
            <Reveal delay={0.04}>
              <h2
                style={{
                  fontFamily: ARCHIVO,
                  fontWeight: 800,
                  fontSize: "clamp(1.5rem, 2.8vw, 2.4rem)",
                  letterSpacing: "-0.02em",
                  lineHeight: 1.1,
                  color: AI_HEAD,
                  margin: "0 0 1.25rem",
                }}
              >
                Bring AI in-house.<br />With someone who has already done it.
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: "clamp(0.9rem, 1.05vw, 1rem)",
                  lineHeight: 1.85,
                  color: AI_BODY,
                  margin: "0 0 2rem",
                }}
              >
                Not everyone wants their operation run for them.<br />Some founders and teams want the capability inside the building. This is a guided program that teaches you and your team to actually use AI in your business, paired with my oversight while you roll it out, so it sticks instead of stalling after the first week.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <p
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: "0.88rem",
                  fontStyle: "italic",
                  color: AI_BODY,
                  margin: "0 0 2rem",
                }}
              >
                Learn to run it yourself. Or, if you'd rather have a white glove experience, I'll run it for you.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <p
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: "0.72rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: AI_MUTED,
                  margin: "0 0 1.5rem",
                }}
              >
                Custom-scoped by team size and goals.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem", alignItems: "flex-start" }}>
                <button
                  onClick={onBook}
                  style={CTAprimary}
                  onMouseEnter={e => { e.currentTarget.style.background = "#E8C36A"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = GOLD; }}
                >
                  Talk about a program →
                </button>
                <Link
                  to="/ai-by-avana"
                  style={CTAsecondary}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "#E8C36A"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(184,144,46,0.35)"; }}
                >
                  Or see the done-for-you system →
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right: three pillars */}
          <div>
            <Reveal delay={0.06}>
              <div style={blockStyle}>
                <p style={blockLabelStyle}>Train</p>
                <p style={blockBodyStyle}>
                  Practical, hands-on sessions for you or your team: where AI fits in a fashion brand, the workflows worth automating first, and how to actually operate the tools. Built around how fashion works, not generic prompts.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div style={blockStyle}>
                <p style={blockLabelStyle}>Implement</p>
                <p style={blockBodyStyle}>
                  We put it to work on your real store and your real data, not slideware. You build the first workflows with me, not after me.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div style={blockStyle}>
                <p style={blockLabelStyle}>Oversee</p>
                <p style={blockBodyStyle}>
                  I stay on through the rollout. We review what is working, fix what is not, and make sure the team keeps using it after the energy of week one fades.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
