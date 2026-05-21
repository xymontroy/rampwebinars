import { useState, useEffect, useRef } from "react";

const ACCENT = "#E4F222";
const BLACK = "#000000";
const DARK = "#0A0A0A";
const DARK2 = "#111111";
const DARK3 = "#1A1A1A";
const GRAY = "#888888";
const WHITE = "#FFFFFF";

// ─── Countdown Hook ───
function useCountdown(targetDate) {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, new Date(targetDate) - new Date());
      setTime({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);
  return time;
}

// ─── Intersection Observer Hook ───
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

// ─── Logo Component ───
function Logo({ size = 32 }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
        <rect x="2" y="14" width="28" height="20" rx="3" stroke={ACCENT} strokeWidth="2.5" fill="none" />
        <polygon points="36,18 46,12 46,36 36,30" fill={ACCENT} opacity="0.9" />
        <circle cx="16" cy="24" r="4" fill={ACCENT} opacity="0.6" />
        <rect x="8" y="8" width="6" height="6" rx="1" fill={ACCENT} opacity="0.35" />
        <path d="M14 8 L14 14" stroke={ACCENT} strokeWidth="1.5" opacity="0.35" />
      </svg>
      <span style={{ fontSize: size * 0.6, fontFamily: "'Poppins', sans-serif", fontWeight: 800, color: WHITE, letterSpacing: -1 }}>
        Ramp<span style={{ color: ACCENT }}>Webinars</span>
      </span>
    </div>
  );
}

// ─── Section Wrapper ───
function Section({ children, id, style = {} }) {
  const [ref, visible] = useInView(0.08);
  return (
    <section
      ref={ref}
      id={id}
      style={{
        padding: "100px 24px",
        maxWidth: 1280,
        margin: "0 auto",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: "opacity 0.8s cubic-bezier(.22,1,.36,1), transform 0.8s cubic-bezier(.22,1,.36,1)",
        ...style,
      }}
    >
      {children}
    </section>
  );
}

// ─── Section Title ───
function SectionTitle({ tag, title, subtitle }) {
  return (
    <div style={{ textAlign: "center", marginBottom: 60 }}>
      {tag && (
        <span style={{
          display: "inline-block", fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase",
          color: ACCENT, border: `1px solid ${ACCENT}33`, borderRadius: 100, padding: "6px 18px", marginBottom: 16,
          fontFamily: "'DM Sans', sans-serif",
        }}>{tag}</span>
      )}
      <h2 style={{
        fontSize: "clamp(28px, 4vw, 48px)", fontFamily: "'Poppins', sans-serif", fontWeight: 800,
        color: WHITE, margin: "12px 0 16px", lineHeight: 1.15, letterSpacing: -1,
      }}>{title}</h2>
      {subtitle && (
        <p style={{ fontSize: 17, color: GRAY, maxWidth: 600, margin: "0 auto", lineHeight: 1.65, fontFamily: "'DM Sans', sans-serif" }}>{subtitle}</p>
      )}
    </div>
  );
}

// ─── Button ───
function Btn({ children, variant = "primary", style = {}, onClick }) {
  const [hov, setHov] = useState(false);
  const base = variant === "primary"
    ? { background: ACCENT, color: BLACK, border: "none", boxShadow: hov ? `0 0 30px ${ACCENT}55` : "none" }
    : { background: "transparent", color: WHITE, border: `1.5px solid ${ACCENT}66` };
  return (
    <button
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      onClick={onClick}
      style={{
        padding: "14px 32px", borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: "pointer",
        fontFamily: "'DM Sans', sans-serif", letterSpacing: 0.5, transition: "all 0.3s",
        transform: hov ? "translateY(-2px)" : "none",
        ...base, ...style,
      }}
    >
      {children}
    </button>
  );
}

// ─── Glow Dot ───
function GlowDot({ top, left, size = 300, opacity = 0.12 }) {
  return (
    <div style={{
      position: "absolute", top, left, width: size, height: size, borderRadius: "50%",
      background: `radial-gradient(circle, ${ACCENT}${Math.round(opacity * 255).toString(16).padStart(2, "0")} 0%, transparent 70%)`,
      pointerEvents: "none", filter: "blur(40px)",
    }} />
  );
}

// ═══════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════
export default function RampWebinarsLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [archiveFilter, setArchiveFilter] = useState("All");
  const [activeSection, setActiveSection] = useState("hero");
  const countdown = useCountdown("2026-06-15T14:00:00");

  const navLinks = [
    { label: "Home", id: "hero" },
    { label: "Events", id: "events" },
    { label: "Archive", id: "archive" },
    { label: "Why Attend", id: "why-attend" },
    { label: "Testimonials", id: "testimonials" },
    { label: "Speakers", id: "speakers" },
    { label: "Register", id: "register" },
  ];

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const navHeight = 72;
      const top = el.getBoundingClientRect().top + window.pageYOffset - navHeight;
      window.scrollTo({ top, behavior: "smooth" });
    }
    setMenuOpen(false);
  };

  useEffect(() => {
    const onScroll = () => {
      setScrollY(window.scrollY);
      const sectionIds = ["hero", "events", "archive", "why-attend", "testimonials", "speakers", "register"];
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    const id = setInterval(() => setTestimonialIdx(i => (i + 1) % testimonials.length), 5000);
    return () => clearInterval(id);
  }, []);

  // ─── DATA ───
  const upcomingWebinars = [
    { title: "AI-Powered Product Design", speaker: "Sarah Chen", date: "Jun 20, 2026 · 2:00 PM EST", desc: "Explore how generative AI is reshaping modern product design workflows and team collaboration.", tag: "Design", color: "#E4F222" },
    { title: "Scaling SaaS Infrastructure", speaker: "Marcus Wright", date: "Jun 25, 2026 · 11:00 AM EST", desc: "Deep dive into cloud-native architectures that handle millions of concurrent users.", tag: "Engineering", color: "#22F2C4" },
    { title: "Future of Remote Leadership", speaker: "Aisha Patel", date: "Jul 02, 2026 · 3:00 PM EST", desc: "Strategies for building high-performance distributed teams across time zones.", tag: "Leadership", color: "#F27222" },
  ];

  const pastWebinars = [
    { title: "Zero Trust Security in 2026", speaker: "David Kim", category: "Security", views: "12.4K", duration: "58 min" },
    { title: "Data Mesh Architecture", speaker: "Elena Rossi", category: "Engineering", views: "9.8K", duration: "45 min" },
    { title: "Design Systems at Scale", speaker: "Tom Nakamura", category: "Design", views: "15.1K", duration: "62 min" },
    { title: "Fundraising Masterclass", speaker: "Lisa Hernandez", category: "Business", views: "22.3K", duration: "74 min" },
    { title: "MLOps Best Practices", speaker: "Raj Gupta", category: "Engineering", views: "8.2K", duration: "51 min" },
    { title: "Brand Strategy Workshop", speaker: "Claire Dupont", category: "Design", views: "11.7K", duration: "66 min" },
  ];

  const benefits = [
    { icon: "🎤", title: "Expert Speakers", desc: "Learn from industry leaders and pioneers shaping the future of technology." },
    { icon: "💡", title: "Industry Insights", desc: "Access cutting-edge research, trends, and actionable strategies." },
    { icon: "🎯", title: "Live Q&A Sessions", desc: "Engage directly with speakers during interactive live sessions." },
    { icon: "📜", title: "Free Certificates", desc: "Earn verified certificates of completion for every attended session." },
    { icon: "🤝", title: "Networking", desc: "Connect with professionals and build meaningful industry relationships." },
    { icon: "📦", title: "Free Resources", desc: "Download exclusive slide decks, templates, and reference materials." },
  ];

  const testimonials = [
    { name: "Jessica Moore", role: "VP Product, Stripe", text: "RampWebinars transformed how our team stays current with industry trends. The quality of speakers is unmatched.", avatar: "JM" },
    { name: "Alex Turner", role: "CTO, Notion", text: "The platform is incredibly polished. We've hosted 30+ internal webinars and the experience has been seamless.", avatar: "AT" },
    { name: "Priya Sharma", role: "Head of Design, Figma", text: "Every session I've attended delivered real, actionable insights. This is the gold standard for webinar platforms.", avatar: "PS" },
    { name: "Daniel Okafor", role: "Engineering Lead, Vercel", text: "The archive feature alone is worth it. Being able to revisit past sessions has been a game-changer for onboarding.", avatar: "DO" },
  ];

  const speakers = [
    { name: "Sarah Chen", title: "Design Director, Google", specialty: "AI & Design" },
    { name: "Marcus Wright", title: "Principal Engineer, AWS", specialty: "Cloud Architecture" },
    { name: "Aisha Patel", title: "CEO, RemoteFirst", specialty: "Remote Leadership" },
    { name: "David Kim", title: "CISO, Cloudflare", specialty: "Cybersecurity" },
  ];

  const archiveCategories = ["All", "Engineering", "Design", "Security", "Business"];
  const filteredArchive = archiveFilter === "All" ? pastWebinars : pastWebinars.filter(w => w.category === archiveFilter);

  return (
    <div style={{ background: BLACK, color: WHITE, fontFamily: "'DM Sans', sans-serif", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&family=DM+Sans:ital,wght@0,400;0,500;0,700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: ${BLACK}; }
        ::selection { background: ${ACCENT}; color: ${BLACK}; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: ${DARK}; }
        ::-webkit-scrollbar-thumb { background: ${ACCENT}44; border-radius: 3px; }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
        @keyframes slideIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes livePulse { 0%, 100% { box-shadow: 0 0 0 0 #ff444466; } 50% { box-shadow: 0 0 0 8px #ff444400; } }
        @keyframes gridMove { 0% { transform: translate(0,0); } 100% { transform: translate(40px, 40px); } }
        @keyframes glowPulse { 0%, 100% { opacity: 0.08; } 50% { opacity: 0.18; } }
      `}</style>

      {/* ═══ NAV ═══ */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrollY > 50 ? `${BLACK}EE` : `${BLACK}CC`,
        backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
        borderBottom: `1px solid ${scrollY > 50 ? ACCENT + "18" : ACCENT + "08"}`,
        transition: "all 0.4s ease",
        padding: "0 32px",
        height: 72,
      }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", height: "100%" }}>
          <div onClick={() => scrollToSection("hero")} style={{ cursor: "pointer" }}>
            <Logo size={28} />
          </div>

          {/* Desktop Nav */}
          <div className="desktop-nav" style={{ display: "flex", gap: 6, alignItems: "center" }}>
            {navLinks.map(link => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  style={{
                    background: isActive ? `${ACCENT}15` : "transparent",
                    border: "none",
                    color: isActive ? ACCENT : GRAY,
                    fontSize: 13,
                    fontWeight: isActive ? 700 : 500,
                    fontFamily: "'DM Sans', sans-serif",
                    letterSpacing: 0.3,
                    padding: "8px 16px",
                    borderRadius: 8,
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    position: "relative",
                  }}
                  onMouseEnter={e => { if (!isActive) { e.target.style.color = WHITE; e.target.style.background = `${ACCENT}0A`; } }}
                  onMouseLeave={e => { if (!isActive) { e.target.style.color = GRAY; e.target.style.background = "transparent"; } }}
                >
                  {link.label}
                  {isActive && (
                    <span style={{
                      position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)",
                      width: 18, height: 2, borderRadius: 2, background: ACCENT,
                    }} />
                  )}
                </button>
              );
            })}
            <div style={{ width: 1, height: 24, background: `${ACCENT}15`, margin: "0 8px" }} />
            <Btn onClick={() => scrollToSection("register")} style={{ padding: "9px 22px", fontSize: 12 }}>Get Started</Btn>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              display: "none", background: "none", border: "none", cursor: "pointer",
              flexDirection: "column", gap: 5, padding: 8,
            }}
            className="mobile-menu-btn"
          >
            <span style={{
              width: 22, height: 2, background: ACCENT, borderRadius: 2, transition: "all 0.3s",
              transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none",
            }} />
            <span style={{
              width: 22, height: 2, background: ACCENT, borderRadius: 2, transition: "all 0.3s",
              opacity: menuOpen ? 0 : 1,
            }} />
            <span style={{
              width: 22, height: 2, background: ACCENT, borderRadius: 2, transition: "all 0.3s",
              transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none",
            }} />
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        <div style={{
          position: "absolute", top: 72, left: 0, right: 0,
          background: `${BLACK}F5`, backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)",
          borderBottom: `1px solid ${ACCENT}15`,
          maxHeight: menuOpen ? 600 : 0, overflow: "hidden",
          transition: "max-height 0.4s cubic-bezier(.22,1,.36,1)",
        }}>
          <div style={{ padding: "12px 24px 20px", display: "flex", flexDirection: "column", gap: 4 }}>
            {navLinks.map(link => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  style={{
                    background: isActive ? `${ACCENT}15` : "transparent",
                    border: "none", textAlign: "left",
                    color: isActive ? ACCENT : GRAY,
                    fontSize: 15, fontWeight: isActive ? 700 : 500,
                    fontFamily: "'DM Sans', sans-serif",
                    padding: "14px 16px", borderRadius: 10, cursor: "pointer",
                    transition: "all 0.3s",
                    borderLeft: isActive ? `3px solid ${ACCENT}` : "3px solid transparent",
                  }}
                >
                  {link.label}
                </button>
              );
            })}
            <div style={{ padding: "8px 16px 0" }}>
              <Btn onClick={() => scrollToSection("register")} style={{ width: "100%", padding: "14px", fontSize: 14 }}>Get Started</Btn>
            </div>
          </div>
        </div>
      </nav>

      <style>{`
        @media (max-width: 900px) {
          .mobile-menu-btn { display: flex !important; }
          .desktop-nav { display: none !important; }
        }
        @media (min-width: 901px) {
          .mobile-menu-btn { display: none !important; }
        }
      `}</style>

      {/* ═══ FEATURED EVENT BANNER ═══ */}
      <div style={{
        position: "relative", overflow: "hidden",
        background: `linear-gradient(135deg, ${DARK} 0%, ${BLACK} 50%, ${DARK2} 100%)`,
        borderBottom: `1px solid ${ACCENT}15`,
        paddingTop: 80,
      }}>
        <GlowDot top="-100px" left="60%" size={500} opacity={0.08} />
        <div style={{
          maxWidth: 1280, margin: "0 auto", padding: "40px 32px 32px",
          display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 24,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 8, background: "#ff444422",
              padding: "6px 14px", borderRadius: 100, border: "1px solid #ff444444",
            }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#ff4444", animation: "livePulse 2s infinite" }} />
              <span style={{ fontSize: 11, fontWeight: 700, color: "#ff6666", letterSpacing: 1, textTransform: "uppercase" }}>Live Now</span>
            </div>
            <div>
              <p style={{ fontSize: 15, fontWeight: 700, color: WHITE }}>Enterprise AI Summit 2026</p>
              <p style={{ fontSize: 12, color: GRAY }}>Dr. Maya Rodriguez · Happening right now</p>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <div style={{ textAlign: "center" }}>
              <p style={{ fontSize: 10, color: GRAY, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 4 }}>Next Event In</p>
              <div style={{ display: "flex", gap: 8 }}>
                {[
                  { v: countdown.days, l: "D" },
                  { v: countdown.hours, l: "H" },
                  { v: countdown.minutes, l: "M" },
                  { v: countdown.seconds, l: "S" },
                ].map((t, i) => (
                  <div key={i} style={{
                    background: DARK3, borderRadius: 8, padding: "8px 12px", minWidth: 44, textAlign: "center",
                    border: `1px solid ${ACCENT}15`,
                  }}>
                    <span style={{ fontSize: 18, fontWeight: 800, color: ACCENT, fontFamily: "'Poppins', sans-serif" }}>
                      {String(t.v).padStart(2, "0")}
                    </span>
                    <span style={{ fontSize: 9, color: GRAY, marginLeft: 2 }}>{t.l}</span>
                  </div>
                ))}
              </div>
            </div>
            <Btn onClick={() => scrollToSection("events")} style={{ padding: "10px 20px", fontSize: 12 }}>Join Live →</Btn>
          </div>
        </div>
      </div>

      {/* ═══ HERO ═══ */}
      <div id="hero" style={{ position: "relative", overflow: "hidden", paddingTop: 40 }}>
        {/* Grid Background */}
        <div style={{
          position: "absolute", inset: 0, opacity: 0.03,
          backgroundImage: `linear-gradient(${ACCENT} 1px, transparent 1px), linear-gradient(90deg, ${ACCENT} 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }} />
        <GlowDot top="10%" left="-5%" size={600} opacity={0.06} />
        <GlowDot top="30%" left="70%" size={400} opacity={0.08} />

        <Section style={{ paddingTop: 80, paddingBottom: 100, textAlign: "center", position: "relative" }}>
          <div style={{ animation: "slideIn 1s ease-out" }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8, background: `${ACCENT}0D`,
              border: `1px solid ${ACCENT}22`, borderRadius: 100, padding: "8px 20px", marginBottom: 28,
            }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: ACCENT }} />
              <span style={{ fontSize: 12, color: ACCENT, fontWeight: 600, letterSpacing: 1 }}>THE FUTURE OF WEBINAR EVENTS</span>
            </div>
          </div>

          <h1 style={{
            fontSize: "clamp(40px, 7vw, 82px)", fontFamily: "'Poppins', sans-serif", fontWeight: 800,
            lineHeight: 1.05, letterSpacing: -2, color: WHITE, maxWidth: 900, margin: "0 auto 24px",
            animation: "slideIn 1s ease-out 0.15s both",
          }}>
            Where Industry<br />
            <span style={{ color: ACCENT }}>Leaders</span> Connect
          </h1>

          <p style={{
            fontSize: 18, color: GRAY, maxWidth: 560, margin: "0 auto 40px", lineHeight: 1.7,
            animation: "slideIn 1s ease-out 0.3s both",
          }}>
            The premier platform for live webinars, expert-led sessions, and on-demand knowledge. Join thousands of professionals learning from the best.
          </p>

          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", animation: "slideIn 1s ease-out 0.45s both" }}>
            <Btn onClick={() => scrollToSection("register")}>Register Now</Btn>
            <Btn variant="outline" onClick={() => scrollToSection("events")}>Explore Webinars ↓</Btn>
          </div>

          {/* Stats */}
          <div style={{
            display: "flex", justifyContent: "center", gap: 48, marginTop: 72, flexWrap: "wrap",
            animation: "slideIn 1s ease-out 0.6s both",
          }}>
            {[
              { num: "240+", label: "Webinars Hosted" },
              { num: "50K+", label: "Global Attendees" },
              { num: "180+", label: "Expert Speakers" },
              { num: "98%", label: "Satisfaction Rate" },
            ].map((s, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 32, fontWeight: 800, fontFamily: "'Poppins', sans-serif", color: ACCENT }}>{s.num}</div>
                <div style={{ fontSize: 12, color: GRAY, marginTop: 4, letterSpacing: 0.5 }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Abstract Visual */}
          <div style={{ marginTop: 80, position: "relative", display: "flex", justifyContent: "center" }}>
            <div style={{
              width: "100%", maxWidth: 800, height: 340, borderRadius: 20,
              background: `linear-gradient(145deg, ${DARK2} 0%, ${DARK3} 100%)`,
              border: `1px solid ${ACCENT}15`, position: "relative", overflow: "hidden",
            }}>
              {/* Simulated webinar UI */}
              <div style={{ position: "absolute", top: 16, left: 16, display: "flex", gap: 6 }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ff5f57" }} />
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ffbd2e" }} />
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#28ca42" }} />
              </div>
              <div style={{
                position: "absolute", top: 50, left: 30, right: 30, bottom: 20,
                borderRadius: 12, background: `linear-gradient(160deg, ${BLACK} 0%, ${DARK2} 100%)`,
                border: `1px solid ${ACCENT}10`, display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <div style={{ textAlign: "center" }}>
                  <svg width="60" height="60" viewBox="0 0 60 60">
                    <circle cx="30" cy="30" r="28" stroke={ACCENT} strokeWidth="2" fill="none" opacity="0.3" />
                    <polygon points="24,18 24,42 44,30" fill={ACCENT} opacity="0.8" />
                  </svg>
                  <p style={{ color: GRAY, fontSize: 13, marginTop: 12 }}>Live Webinar Preview</p>
                </div>
              </div>
              {/* Floating elements */}
              <div style={{
                position: "absolute", bottom: 40, right: 40, background: `${ACCENT}15`,
                border: `1px solid ${ACCENT}25`, borderRadius: 12, padding: "10px 16px",
                animation: "float 4s ease-in-out infinite",
              }}>
                <span style={{ fontSize: 11, color: ACCENT, fontWeight: 600 }}>🔴 847 watching live</span>
              </div>
              <div style={{
                position: "absolute", top: 70, right: 50, background: `${DARK3}`,
                border: `1px solid ${ACCENT}15`, borderRadius: 10, padding: "8px 14px",
                animation: "float 5s ease-in-out infinite 1s",
              }}>
                <span style={{ fontSize: 10, color: GRAY }}>💬 Q&A Active</span>
              </div>
            </div>
          </div>
        </Section>
      </div>

      {/* ═══ UPCOMING WEBINARS ═══ */}
      <div id="events" style={{ background: DARK, borderTop: `1px solid ${ACCENT}08`, borderBottom: `1px solid ${ACCENT}08` }}>
        <Section>
          <SectionTitle tag="Upcoming Events" title="Don't Miss Out" subtitle="Register for our upcoming live webinars and learn from industry experts." />

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
            {upcomingWebinars.map((w, i) => (
              <WebinarCard key={i} webinar={w} index={i} />
            ))}
          </div>
        </Section>
      </div>

      {/* ═══ PAST WEBINAR ARCHIVE ═══ */}
      <div id="archive">
        <Section>
          <SectionTitle tag="Archive" title="Revisit Past Sessions" subtitle="Access our library of recorded webinars, highlights, and curated resources." />

          <div style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 40, flexWrap: "wrap" }}>
            {archiveCategories.map(c => (
              <button key={c} onClick={() => setArchiveFilter(c)} style={{
                padding: "8px 20px", borderRadius: 100, fontSize: 13, fontWeight: 600, cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif", transition: "all 0.3s", border: "none",
                background: archiveFilter === c ? ACCENT : DARK3,
                color: archiveFilter === c ? BLACK : GRAY,
              }}>{c}</button>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
            {filteredArchive.map((w, i) => (
              <ArchiveCard key={w.title} webinar={w} index={i} />
            ))}
          </div>
        </Section>
      </div>

      {/* ═══ WHY ATTEND ═══ */}
      <div id="why-attend" style={{ background: DARK, borderTop: `1px solid ${ACCENT}08`, borderBottom: `1px solid ${ACCENT}08` }}>
        <Section>
          <SectionTitle tag="Why RampWebinars" title="Built for Professionals" subtitle="Every detail designed to maximize your learning and networking experience." />

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
            {benefits.map((b, i) => (
              <BenefitCard key={i} benefit={b} index={i} />
            ))}
          </div>
        </Section>
      </div>

      {/* ═══ TESTIMONIALS ═══ */}
      <div id="testimonials">
      <Section>
        <SectionTitle tag="Testimonials" title="Trusted by Industry Leaders" subtitle="Hear what professionals from top companies say about RampWebinars." />

        <div style={{ maxWidth: 700, margin: "0 auto", position: "relative" }}>
          {testimonials.map((t, i) => (
            <div key={i} style={{
              opacity: testimonialIdx === i ? 1 : 0,
              transform: testimonialIdx === i ? "scale(1)" : "scale(0.95)",
              position: testimonialIdx === i ? "relative" : "absolute",
              top: 0, left: 0, right: 0,
              transition: "all 0.6s cubic-bezier(.22,1,.36,1)",
              pointerEvents: testimonialIdx === i ? "auto" : "none",
            }}>
              <div style={{
                background: DARK2, borderRadius: 20, padding: 48, textAlign: "center",
                border: `1px solid ${ACCENT}10`,
              }}>
                <div style={{
                  width: 56, height: 56, borderRadius: "50%", background: `${ACCENT}15`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  margin: "0 auto 20px", border: `2px solid ${ACCENT}30`,
                }}>
                  <span style={{ fontSize: 18, fontWeight: 800, color: ACCENT, fontFamily: "'Poppins', sans-serif" }}>{t.avatar}</span>
                </div>
                <p style={{ fontSize: 18, lineHeight: 1.7, color: "#ccc", marginBottom: 24, fontStyle: "italic" }}>"{t.text}"</p>
                <p style={{ fontWeight: 700, color: WHITE, fontSize: 15 }}>{t.name}</p>
                <p style={{ color: GRAY, fontSize: 13, marginTop: 4 }}>{t.role}</p>
              </div>
            </div>
          ))}

          <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 24 }}>
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setTestimonialIdx(i)} style={{
                width: testimonialIdx === i ? 24 : 8, height: 8, borderRadius: 100, border: "none",
                background: testimonialIdx === i ? ACCENT : `${ACCENT}33`, cursor: "pointer",
                transition: "all 0.3s",
              }} />
            ))}
          </div>
        </div>
      </Section>
      </div>

      {/* ═══ SPEAKERS ═══ */}
      <div id="speakers" style={{ background: DARK, borderTop: `1px solid ${ACCENT}08`, borderBottom: `1px solid ${ACCENT}08` }}>
        <Section>
          <SectionTitle tag="Featured Speakers" title="Learn from the Best" subtitle="World-class experts sharing insights from the forefront of technology." />

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 24 }}>
            {speakers.map((s, i) => (
              <SpeakerCard key={i} speaker={s} index={i} />
            ))}
          </div>
        </Section>
      </div>

      {/* ═══ REGISTRATION CTA ═══ */}
      <div id="register" style={{ position: "relative", overflow: "hidden" }}>
        <GlowDot top="20%" left="10%" size={500} opacity={0.1} />
        <GlowDot top="40%" left="70%" size={400} opacity={0.08} />
        <Section style={{ textAlign: "center" }}>
          <div style={{
            background: `linear-gradient(145deg, ${DARK2} 0%, ${DARK3} 100%)`,
            border: `1px solid ${ACCENT}20`, borderRadius: 28, padding: "80px 48px",
            position: "relative", overflow: "hidden",
          }}>
            <div style={{
              position: "absolute", inset: 0, opacity: 0.02,
              backgroundImage: `radial-gradient(${ACCENT} 1px, transparent 1px)`,
              backgroundSize: "20px 20px",
            }} />
            <div style={{ position: "relative" }}>
              <span style={{
                display: "inline-block", fontSize: 11, fontWeight: 700, letterSpacing: 3,
                color: ACCENT, marginBottom: 20, textTransform: "uppercase",
              }}>READY TO LEVEL UP?</span>
              <h2 style={{
                fontSize: "clamp(32px, 5vw, 52px)", fontFamily: "'Poppins', sans-serif", fontWeight: 800,
                lineHeight: 1.1, letterSpacing: -1, color: WHITE, marginBottom: 20,
              }}>
                Join <span style={{ color: ACCENT }}>50,000+</span> Professionals
              </h2>
              <p style={{ fontSize: 17, color: GRAY, maxWidth: 500, margin: "0 auto 36px", lineHeight: 1.7 }}>
                Get instant access to upcoming live events, exclusive recordings, and a thriving community of innovators.
              </p>
              <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                <Btn onClick={() => scrollToSection("register")} style={{ padding: "16px 40px", fontSize: 15 }}>Register for Free →</Btn>
                <Btn variant="outline" onClick={() => scrollToSection("events")} style={{ padding: "16px 40px", fontSize: 15 }}>View Schedule</Btn>
              </div>
              <p style={{ fontSize: 12, color: `${GRAY}88`, marginTop: 16 }}>No credit card required · Cancel anytime</p>
            </div>
          </div>
        </Section>
      </div>

      {/* ═══ FOOTER ═══ */}
      <footer style={{ borderTop: `1px solid ${ACCENT}10`, padding: "60px 24px 32px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 40, marginBottom: 48 }}>
            <div>
              <Logo size={26} />
              <p style={{ color: GRAY, fontSize: 13, marginTop: 16, lineHeight: 1.7, maxWidth: 260 }}>
                The premier platform for live webinars, expert sessions, and on-demand professional learning.
              </p>
              <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
                {["𝕏", "in", "▶", "📘"].map((icon, i) => (
                  <div key={i} style={{
                    width: 36, height: 36, borderRadius: 10, background: DARK3, display: "flex",
                    alignItems: "center", justifyContent: "center", fontSize: 14, cursor: "pointer",
                    border: `1px solid ${ACCENT}10`, color: GRAY, transition: "all 0.3s",
                  }}>{icon}</div>
                ))}
              </div>
            </div>
            {[
              { title: "Platform", links: ["Upcoming Events", "Archive", "Speakers", "Pricing"] },
              { title: "Company", links: ["About Us", "Careers", "Blog", "Press"] },
              { title: "Support", links: ["Help Center", "Contact", "Privacy", "Terms"] },
            ].map((col, i) => (
              <div key={i}>
                <h4 style={{ fontSize: 13, fontWeight: 700, color: WHITE, marginBottom: 16, letterSpacing: 0.5 }}>{col.title}</h4>
                {col.links.map(l => (
                  <a key={l} href="#" style={{
                    display: "block", color: GRAY, fontSize: 13, textDecoration: "none",
                    marginBottom: 10, transition: "color 0.3s",
                  }}
                    onMouseEnter={e => e.target.style.color = ACCENT}
                    onMouseLeave={e => e.target.style.color = GRAY}
                  >{l}</a>
                ))}
              </div>
            ))}
          </div>

          {/* Newsletter */}
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 20,
            padding: "24px 0", borderTop: `1px solid ${ACCENT}08`, borderBottom: `1px solid ${ACCENT}08`,
            marginBottom: 32,
          }}>
            <div>
              <p style={{ fontSize: 15, fontWeight: 700, color: WHITE }}>Stay in the loop</p>
              <p style={{ fontSize: 12, color: GRAY, marginTop: 4 }}>Get notified about upcoming webinars and exclusive content.</p>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <input placeholder="your@email.com" style={{
                padding: "12px 18px", borderRadius: 10, border: `1px solid ${ACCENT}20`, background: DARK3,
                color: WHITE, fontSize: 13, fontFamily: "'DM Sans', sans-serif", width: 240, outline: "none",
              }} />
              <Btn style={{ padding: "12px 24px", fontSize: 13 }}>Subscribe</Btn>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <p style={{ fontSize: 12, color: `${GRAY}88` }}>© 2026 RampWebinars. All rights reserved.</p>
            <p style={{ fontSize: 12, color: `${GRAY}88` }}>Designed with precision for the modern enterprise.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ─── Webinar Card ───
function WebinarCard({ webinar, index }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: DARK2, borderRadius: 20, overflow: "hidden", border: `1px solid ${hov ? ACCENT + "33" : ACCENT + "10"}`,
        transition: "all 0.4s cubic-bezier(.22,1,.36,1)",
        transform: hov ? "translateY(-6px)" : "none",
        boxShadow: hov ? `0 20px 60px ${BLACK}88, 0 0 40px ${ACCENT}08` : "none",
        animationDelay: `${index * 0.1}s`,
      }}
    >
      {/* Thumbnail area */}
      <div style={{
        height: 160, background: `linear-gradient(135deg, ${BLACK} 0%, ${DARK3} 100%)`,
        position: "relative", display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <svg width="48" height="48" viewBox="0 0 48 48" opacity={0.4}>
          <circle cx="24" cy="24" r="22" stroke={webinar.color} strokeWidth="1.5" fill="none" />
          <polygon points="20,14 20,34 36,24" fill={webinar.color} opacity="0.6" />
        </svg>
        <span style={{
          position: "absolute", top: 14, left: 14, background: `${webinar.color}22`,
          color: webinar.color, fontSize: 10, fontWeight: 700, padding: "4px 12px",
          borderRadius: 100, border: `1px solid ${webinar.color}33`, letterSpacing: 0.5,
        }}>{webinar.tag}</span>
      </div>
      <div style={{ padding: "24px 24px 28px" }}>
        <h3 style={{ fontSize: 18, fontWeight: 700, color: WHITE, marginBottom: 8, fontFamily: "'Poppins', sans-serif", lineHeight: 1.3 }}>{webinar.title}</h3>
        <p style={{ fontSize: 13, color: ACCENT, fontWeight: 600, marginBottom: 8 }}>{webinar.speaker}</p>
        <p style={{ fontSize: 12, color: GRAY, marginBottom: 12 }}>{webinar.date}</p>
        <p style={{ fontSize: 13, color: `${GRAY}CC`, lineHeight: 1.6, marginBottom: 20 }}>{webinar.desc}</p>
        <Btn style={{ width: "100%", padding: "12px", fontSize: 13, borderRadius: 10 }}>Reserve Your Spot →</Btn>
      </div>
    </div>
  );
}

// ─── Archive Card ───
function ArchiveCard({ webinar, index }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: DARK2, borderRadius: 16, padding: 24, border: `1px solid ${hov ? ACCENT + "22" : ACCENT + "08"}`,
        transition: "all 0.3s", transform: hov ? "translateY(-3px)" : "none",
        display: "flex", flexDirection: "column", justifyContent: "space-between",
      }}
    >
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
          <span style={{
            fontSize: 10, fontWeight: 700, color: ACCENT, background: `${ACCENT}11`,
            padding: "3px 10px", borderRadius: 100, letterSpacing: 0.5,
          }}>{webinar.category}</span>
          <span style={{ fontSize: 11, color: GRAY }}>{webinar.duration}</span>
        </div>
        <h4 style={{ fontSize: 16, fontWeight: 700, color: WHITE, marginBottom: 6, fontFamily: "'Poppins', sans-serif" }}>{webinar.title}</h4>
        <p style={{ fontSize: 13, color: GRAY, marginBottom: 4 }}>{webinar.speaker}</p>
        <p style={{ fontSize: 11, color: `${GRAY}88` }}>👁 {webinar.views} views</p>
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
        <Btn style={{ flex: 1, padding: "10px", fontSize: 12, borderRadius: 8 }}>▶ Watch Replay</Btn>
        <Btn variant="outline" style={{ padding: "10px 14px", fontSize: 12, borderRadius: 8 }}>↓</Btn>
      </div>
    </div>
  );
}

// ─── Benefit Card ───
function BenefitCard({ benefit, index }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: hov ? DARK3 : DARK2, borderRadius: 16, padding: 32, border: `1px solid ${hov ? ACCENT + "22" : ACCENT + "08"}`,
        transition: "all 0.3s",
      }}
    >
      <div style={{
        width: 48, height: 48, borderRadius: 12, background: `${ACCENT}0D`, display: "flex",
        alignItems: "center", justifyContent: "center", fontSize: 22, marginBottom: 18,
        border: `1px solid ${ACCENT}15`,
      }}>{benefit.icon}</div>
      <h4 style={{ fontSize: 16, fontWeight: 700, color: WHITE, marginBottom: 8, fontFamily: "'Poppins', sans-serif" }}>{benefit.title}</h4>
      <p style={{ fontSize: 13, color: GRAY, lineHeight: 1.65 }}>{benefit.desc}</p>
    </div>
  );
}

// ─── Speaker Card ───
function SpeakerCard({ speaker, index }) {
  const [hov, setHov] = useState(false);
  const initials = speaker.name.split(" ").map(n => n[0]).join("");
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: DARK2, borderRadius: 20, padding: 32, textAlign: "center",
        border: `1px solid ${hov ? ACCENT + "30" : ACCENT + "08"}`, transition: "all 0.4s",
        transform: hov ? "translateY(-4px)" : "none",
      }}
    >
      <div style={{
        width: 80, height: 80, borderRadius: "50%", background: `linear-gradient(135deg, ${ACCENT}22 0%, ${ACCENT}08 100%)`,
        display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px",
        border: `2px solid ${hov ? ACCENT + "44" : ACCENT + "20"}`, transition: "all 0.4s",
        fontSize: 24, fontWeight: 800, color: ACCENT, fontFamily: "'Poppins', sans-serif",
      }}>{initials}</div>
      <h4 style={{ fontSize: 17, fontWeight: 700, color: WHITE, fontFamily: "'Poppins', sans-serif", marginBottom: 4 }}>{speaker.name}</h4>
      <p style={{ fontSize: 12, color: GRAY, marginBottom: 8 }}>{speaker.title}</p>
      <span style={{
        display: "inline-block", fontSize: 10, fontWeight: 700, color: ACCENT,
        background: `${ACCENT}0D`, padding: "4px 12px", borderRadius: 100,
        border: `1px solid ${ACCENT}15`, letterSpacing: 0.5,
      }}>{speaker.specialty}</span>
    </div>
  );
}
