"use client";
import { useState, useEffect, useRef, useCallback } from "react";

// ─── CONFIG ───────────────────────────────────────────────────────────
const THEMES = {
  contractor: {
    name: "Elite Roofing Co.",
    tagline: "Protecting What Matters Most",
    subtitle: "Premium roofing solutions trusted by 2,400+ homeowners across County Dublin. Fully insured and committed to excellence.",
    primary: "#f59e0b",
    secondary: "#ef4444",
    accent: "#22c55e",
    industry: "Contractor",
    phone: "(01) 555 0147",
    services: [
      { title: "Roof Replacement", desc: "Complete tear-off and installation with premium materials and lifetime warranty coverage.", icon: "🏠" },
      { title: "Storm Damage Repair", desc: "24/7 emergency response for storm and wind damage. Insurance claim assistance included.", icon: "⛈️" },
      { title: "Commercial Roofing", desc: "Flat roof systems, TPO, EPDM and metal solutions for businesses of all sizes.", icon: "🏢" },
      { title: "Roof Inspections", desc: "Comprehensive 21-point inspection with detailed report and maintenance recommendations.", icon: "🔍" },
      { title: "Gutter Installation", desc: "Seamless aluminum gutters with leaf guards to protect your foundation and landscaping.", icon: "🌧️" },
      { title: "Skylight Installation", desc: "Energy-efficient skylights that bring natural light while maintaining roof integrity.", icon: "☀️" },
    ],
    stats: [{ val: "2,400+", label: "Homes Protected" }, { val: "15+", label: "Years Experience" }, { val: "4.9★", label: "Google Rating" }, { val: "$0", label: "Free Estimates" }],
    testimonials: [
      { name: "Maria G.", text: "They replaced our entire roof in just two days after the winter storms. Professional, fast, and the price was incredibly fair. Couldn't recommend them enough!", rating: 5, location: "Blackrock, Dublin" },
      { name: "James T.", text: "Best roofing company in Dublin, hands down. They handled everything with our insurance company and we didn't have to lift a finger.", rating: 5, location: "Dalkey, Dublin" },
      { name: "Sandra L.", text: "From the initial inspection to the final cleanup, everything was seamless. Our new roof looks incredible and they even helped us pick the perfect colour.", rating: 5, location: "Dundrum, Dublin" },
    ],
    heroImage: "https://images.unsplash.com/photo-1632759145351-1d592919f522?w=1200&auto=format",
    ctaPrimary: "Get Free Estimate",
    ctaSecondary: "Call Now",
    location: "Dublin, Ireland",
    since: "2009",
  },
  luxury: {
    name: "Precision Med Spa",
    tagline: "Unveil Your Radiance",
    subtitle: "Ireland's premier destination for non-surgical aesthetics. Physician-led treatments with natural, stunning results.",
    primary: "#a78bfa",
    secondary: "#ec4899",
    accent: "#fbbf24",
    industry: "Med Spa",
    phone: "(01) 555 0289",
    services: [
      { title: "Botox & Fillers", desc: "Expertly administered injectables for natural-looking rejuvenation and contouring.", icon: "💉" },
      { title: "Laser Treatments", desc: "Advanced laser technology for skin resurfacing, hair removal, and pigmentation correction.", icon: "✨" },
      { title: "Body Sculpting", desc: "Non-invasive fat reduction and muscle toning with CoolSculpting and Emsculpt.", icon: "💎" },
      { title: "Facial Treatments", desc: "Medical-grade facials, chemical peels, and microneedling for flawless skin.", icon: "🌸" },
      { title: "IV Therapy", desc: "Customized vitamin infusions for energy, immunity, and radiant skin from within.", icon: "💧" },
      { title: "PRP Therapy", desc: "Platelet-rich plasma treatments for hair restoration and skin rejuvenation.", icon: "🧬" },
    ],
    stats: [{ val: "8,500+", label: "Treatments Done" }, { val: "12+", label: "Years Experience" }, { val: "4.9★", label: "Google Rating" }, { val: "Board", label: "Certified MDs" }],
    testimonials: [
      { name: "Ashley R.", text: "The results from my treatment were absolutely incredible. Dr. Chen has the most amazing eye for natural beauty. I look refreshed, not overdone!", rating: 5, location: "Ranelagh, Dublin" },
      { name: "Victoria M.", text: "I've been to spas all over Ireland and nothing compares. The facility is gorgeous, the staff is so knowledgeable, and the results speak for themselves.", rating: 5, location: "Galway, Ireland" },
      { name: "Diana K.", text: "Finally found a med spa where I feel completely comfortable. They took the time to understand my goals and created a personalised treatment plan.", rating: 5, location: "Kinsale, Cork" },
    ],
    heroImage: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1200&auto=format",
    ctaPrimary: "Book Consultation",
    ctaSecondary: "Call Now",
    location: "Dublin, Ireland",
    since: "2012",
  },
  professional: {
    name: "Apex Legal Group",
    tagline: "Justice You Can Count On",
    subtitle: "Award-winning solicitors serving Dublin with tenacious representation and compassionate counsel. Free case evaluations.",
    primary: "#0ea5e9",
    secondary: "#1e40af",
    accent: "#f59e0b",
    industry: "Law Firm",
    phone: "(01) 555 0391",
    services: [
      { title: "Personal Injury*", desc: "Tenacious representation for road traffic accidents, workplace injuries, and public liability claims. No win, no fee.*", icon: "⚖️" },
      { title: "Family Law", desc: "Compassionate guidance through separation, custody, and maintenance matters with your family's best interest at heart.", icon: "👨‍👩‍👧" },
      { title: "Criminal Defence", desc: "Vigorous defence of your rights. Drink driving, indictable offences, summary offences. Available 24/7 for emergencies.", icon: "🛡️" },
      { title: "Business Law", desc: "Company formation, contracts, disputes, and compliance for businesses at every stage.", icon: "📋" },
      { title: "Wills & Probate", desc: "Wills, trusts, and probate services to protect your legacy and provide for your loved ones.", icon: "📜" },
      { title: "Immigration", desc: "Visa applications, residency permits, citizenship, and deportation defence with multilingual support.", icon: "🌍" },
    ],
    stats: [{ val: "$45M+", label: "Won for Clients" }, { val: "20+", label: "Years Experience" }, { val: "4.8★", label: "Google Rating" }, { val: "500+", label: "Cases Won" }],
    testimonials: [
      { name: "Robert H.", text: "After my road traffic accident, I didn't know where to turn. Apex Legal got me a settlement that covered all my medical expenses and then some. True professionals.", rating: 5, location: "Rathmines, Dublin" },
      { name: "Priya S.", text: "The solicitors handled my immigration case with such care and expertise. The whole team kept me informed every step of the way. Highly recommend!", rating: 5, location: "Limerick, Ireland" },
      { name: "Marcus J.", text: "They fought hard for my custody case when I felt like giving up. I got the outcome I prayed for. Forever grateful to this firm.", rating: 5, location: "Cork, Ireland" },
    ],
    heroImage: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1200&auto=format",
    ctaPrimary: "Free Case Review",
    ctaSecondary: "Call Now",
    location: "Dublin, Ireland",
    since: "2004",
  },
};

const FAQS = [
  { q: "How quickly can I get started?", a: "We can typically schedule your initial consultation within 24-48 hours. For urgent matters, we offer same-day availability." },
  { q: "What areas do you serve?", a: "We proudly serve Dublin and surrounding counties including Wicklow, Kildare, and Meath. Contact us to confirm service in your specific area." },
  { q: "Do you offer financing options?", a: "Yes! We partner with several financing providers to offer flexible payment plans with competitive rates. We'll find an option that works for your budget." },
  { q: "Are you fully insured and registered?", a: "Absolutely. We are fully insured and registered with all relevant Irish regulatory bodies. All certifications and registration numbers are available upon request for your peace of mind." },
  { q: "What makes you different from competitors?", a: "Our combination of experience, transparent pricing, exceptional customer service, and proven results sets us apart. We treat every client like family." },
  { q: "Do you offer free estimates or consultations?", a: "Yes, we offer completely free, no-obligation consultations. We believe in earning your business through trust and expertise, not pressure." },
];

const PROCESS = [
  { step: "01", title: "Book Consultation", desc: "Schedule your free consultation online or by phone. We'll discuss your needs and goals." },
  { step: "02", title: "Custom Assessment", desc: "Our experts evaluate your situation and create a tailored plan with transparent pricing." },
  { step: "03", title: "Expert Execution", desc: "We deliver exceptional results using proven methods and premium materials." },
  { step: "04", title: "Guaranteed Results", desc: "Enjoy peace of mind with our satisfaction guarantee and ongoing support." },
];

// ─── ANIMATION HOOK ───────────────────────────────────────────────────
function useInView(options = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setIsVisible(true); obs.unobserve(el); }
    }, { threshold: 0.1, ...options });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, isVisible];
}

function Animate({ children, delay = 0, className = "", from = "below" }) {
  const [ref, vis] = useInView();
  const transforms = { below: "translateY(40px)", left: "translateX(-40px)", right: "translateX(40px)", scale: "scale(0.95)" };
  return (
    <div ref={ref} className={className} style={{
      opacity: vis ? 1 : 0,
      transform: vis ? "none" : transforms[from] || transforms.below,
      transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
    }}>{children}</div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────
export default function App() {
  const [themeKey, setThemeKey] = useState("contractor");
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("home");
  const [faqOpen, setFaqOpen] = useState(null);
  const [scrollY, setScrollY] = useState(0);
  const [showExitPopup, setShowExitPopup] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const theme = THEMES[themeKey];

  useEffect(() => {
    const h = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    const h = (e) => { if (e.clientY < 10 && !showExitPopup) setShowExitPopup(true); };
    document.addEventListener("mouseleave", h);
    return () => document.removeEventListener("mouseleave", h);
  }, [showExitPopup]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTestimonialIdx(i => (i + 1) % theme.testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [theme]);

  const scrollTo = (id) => {
    setMenuOpen(false);
    setActiveTab("home");
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const c = {
    primary: theme.primary,
    secondary: theme.secondary,
    accent: theme.accent,
    bg: dark ? "#0a0a0f" : "#fafbff",
    bgAlt: dark ? "#12121a" : "#f0f2f8",
    bgCard: dark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.02)",
    bgGlass: dark ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.7)",
    border: dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)",
    text: dark ? "#f1f5f9" : "#0f172a",
    textMuted: dark ? "#94a3b8" : "#64748b",
    textLight: dark ? "#64748b" : "#94a3b8",
  };

  const navLinks = [
    { label: "Home", id: "hero" },
    { label: "Services", id: "services" },
    { label: "About", id: "about" },
    { label: "Reviews", id: "testimonials" },
    { label: "FAQ", id: "faq" },
    { label: "Contact", id: "contact" },
  ];

  const headerSolid = scrollY > 80;

  return (
    <div style={{ background: c.bg, color: c.text, minHeight: "100vh", fontFamily: "'DM Sans', 'Segoe UI', sans-serif", overflowX: "hidden", transition: "background 0.5s, color 0.5s" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Playfair+Display:wght@400;600;700;800&display=swap" rel="stylesheet" />

      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { overflow-x: hidden; }
        ::selection { background: ${c.primary}44; color: ${c.text}; }
        @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
        @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.5; } }
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes gradientShift { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
        .btn-primary { 
          background: linear-gradient(135deg, ${c.primary}, ${c.secondary}); 
          color: #fff; border: none; padding: 14px 32px; border-radius: 12px; font-weight: 600; 
          font-size: 15px; cursor: pointer; transition: all 0.3s; letter-spacing: 0.02em;
          box-shadow: 0 4px 20px ${c.primary}44;
        }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 30px ${c.primary}55; }
        .btn-secondary { 
          background: transparent; color: ${c.text}; border: 1.5px solid ${c.border}; 
          padding: 14px 32px; border-radius: 12px; font-weight: 600; font-size: 15px; 
          cursor: pointer; transition: all 0.3s; backdrop-filter: blur(10px);
        }
        .btn-secondary:hover { border-color: ${c.primary}; color: ${c.primary}; transform: translateY(-2px); }
        .glass { 
          background: ${c.bgGlass}; 
          backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
          border: 1px solid ${c.border}; border-radius: 16px; 
        }
        .card-hover { transition: all 0.4s cubic-bezier(0.16,1,0.3,1); }
        .card-hover:hover { transform: translateY(-6px); box-shadow: 0 20px 60px ${dark ? 'rgba(0,0,0,0.4)' : 'rgba(0,0,0,0.1)'}; border-color: ${c.primary}44; }
        input, textarea { 
          background: ${c.bgCard}; border: 1.5px solid ${c.border}; border-radius: 12px; 
          padding: 14px 18px; color: ${c.text}; font-size: 15px; width: 100%; 
          font-family: inherit; transition: border-color 0.3s; outline: none;
        }
        input:focus, textarea:focus { border-color: ${c.primary}; }
        input::placeholder, textarea::placeholder { color: ${c.textLight}; }
        @media (max-width: 768px) {
          .hide-mobile { display: none !important; }
          .mobile-only { display: flex !important; }
        }
        @media (min-width: 769px) {
          .mobile-only { display: none !important; }
        }
      `}</style>

      {/* ─── STICKY HEADER ───────────────────────────────────────── */}
      <header style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        padding: "0 24px", height: 72,
        background: headerSolid ? (dark ? "rgba(10,10,15,0.92)" : "rgba(250,251,255,0.92)") : "transparent",
        backdropFilter: headerSolid ? "blur(20px)" : "none",
        borderBottom: headerSolid ? `1px solid ${c.border}` : "1px solid transparent",
        transition: "all 0.4s",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <div style={{ maxWidth: 1200, width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: `linear-gradient(135deg, ${c.primary}, ${c.secondary})`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: "#fff", fontSize: 16 }}>
              {theme.name.charAt(0)}
            </div>
            <span style={{ fontWeight: 700, fontSize: 18, letterSpacing: "-0.02em" }}>{theme.name}</span>
          </div>

          <nav className="hide-mobile" style={{ display: "flex", gap: 32, alignItems: "center" }}>
            {navLinks.map(l => (
              <button key={l.id} onClick={() => scrollTo(l.id)} style={{ background: "none", border: "none", color: c.textMuted, cursor: "pointer", fontSize: 14, fontWeight: 500, fontFamily: "inherit", transition: "color 0.3s", padding: "4px 0" }}
                onMouseEnter={e => e.target.style.color = c.primary} onMouseLeave={e => e.target.style.color = c.textMuted}>
                {l.label}
              </button>
            ))}
            <button className="btn-primary" onClick={() => scrollTo("contact")} style={{ padding: "10px 24px", fontSize: 14 }}>
              {theme.ctaPrimary}
            </button>
          </nav>

          <button className="mobile-only" onClick={() => setMenuOpen(!menuOpen)} style={{
            background: "none", border: "none", color: c.text, cursor: "pointer", width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 5
          }}>
            <span style={{ display: "block", width: 22, height: 2, background: c.text, borderRadius: 2, transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translateY(3.5px)" : "none" }} />
            <span style={{ display: "block", width: 22, height: 2, background: c.text, borderRadius: 2, transition: "all 0.3s", opacity: menuOpen ? 0 : 1 }} />
            <span style={{ display: "block", width: 22, height: 2, background: c.text, borderRadius: 2, transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translateY(-3.5px)" : "none" }} />
          </button>
        </div>
      </header>

      {/* ─── MOBILE MENU ─────────────────────────────────────────── */}
      <div style={{
        position: "fixed", top: 0, left: 0, right: 0, bottom: 0, zIndex: 999,
        background: dark ? "rgba(10,10,15,0.98)" : "rgba(250,251,255,0.98)",
        backdropFilter: "blur(30px)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24,
        opacity: menuOpen ? 1 : 0, pointerEvents: menuOpen ? "all" : "none",
        transition: "opacity 0.4s",
      }}>
        {navLinks.map((l, i) => (
          <button key={l.id} onClick={() => scrollTo(l.id)} style={{
            background: "none", border: "none", color: c.text, cursor: "pointer",
            fontSize: 28, fontWeight: 600, fontFamily: "'Playfair Display', serif",
            transform: menuOpen ? "none" : "translateY(20px)", opacity: menuOpen ? 1 : 0,
            transition: `all 0.5s cubic-bezier(0.16,1,0.3,1) ${i * 0.08}s`,
          }}>{l.label}</button>
        ))}
        <button className="btn-primary" onClick={() => scrollTo("contact")} style={{ marginTop: 16, fontSize: 18, padding: "16px 40px" }}>
          {theme.ctaPrimary}
        </button>
      </div>

      {/* ─── THEME SWITCHER (Demo Control) ────────────────────────── */}
      <div style={{
        position: "fixed", bottom: 90, right: 20, zIndex: 998, display: "flex", flexDirection: "column", gap: 8,
      }}>
        <div className="glass" style={{ padding: "8px", display: "flex", flexDirection: "column", gap: 4, fontSize: 11, fontWeight: 600 }}>
          <span style={{ color: c.textMuted, textAlign: "center", padding: "2px 0", letterSpacing: "0.08em", textTransform: "uppercase" }}>Theme</span>
          {Object.keys(THEMES).map(k => (
            <button key={k} onClick={() => setThemeKey(k)} style={{
              background: themeKey === k ? `linear-gradient(135deg, ${THEMES[k].primary}, ${THEMES[k].secondary})` : "transparent",
              color: themeKey === k ? "#fff" : c.textMuted, border: "none", borderRadius: 8,
              padding: "6px 12px", cursor: "pointer", fontSize: 11, fontWeight: 600, fontFamily: "inherit",
              transition: "all 0.3s", whiteSpace: "nowrap",
            }}>{THEMES[k].industry}</button>
          ))}
          <div style={{ height: 1, background: c.border, margin: "2px 0" }} />
          <button onClick={() => setDark(!dark)} style={{
            background: "transparent", border: "none", cursor: "pointer", fontSize: 16, padding: "4px",
            color: c.textMuted, borderRadius: 8, transition: "all 0.3s",
          }}>{dark ? "☀️" : "🌙"}</button>
        </div>
      </div>

      {/* ─── HERO SECTION ─────────────────────────────────────────── */}
      <section id="hero" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "120px 24px 80px", overflow: "hidden" }}>
        {/* Animated gradient background */}
        <div style={{
          position: "absolute", inset: 0,
          background: `radial-gradient(ellipse 80% 60% at 20% 20%, ${c.primary}18 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 80%, ${c.secondary}15 0%, transparent 60%), radial-gradient(ellipse 50% 40% at 50% 50%, ${c.accent}08 0%, transparent 60%)`,
          animation: "gradientShift 15s ease-in-out infinite",
          backgroundSize: "200% 200%",
        }} />
        {/* Grid pattern */}
        <div style={{
          position: "absolute", inset: 0, opacity: dark ? 0.03 : 0.04,
          backgroundImage: `linear-gradient(${c.text} 1px, transparent 1px), linear-gradient(90deg, ${c.text} 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }} />
        {/* Floating orb */}
        <div style={{
          position: "absolute", top: "20%", right: "10%", width: 300, height: 300,
          borderRadius: "50%", background: `radial-gradient(circle, ${c.primary}22, transparent 70%)`,
          animation: "float 8s ease-in-out infinite", filter: "blur(40px)",
        }} />
        <div style={{
          position: "absolute", bottom: "15%", left: "5%", width: 200, height: 200,
          borderRadius: "50%", background: `radial-gradient(circle, ${c.secondary}18, transparent 70%)`,
          animation: "float 10s ease-in-out infinite 2s", filter: "blur(30px)",
        }} />

        <div style={{ maxWidth: 900, textAlign: "center", position: "relative", zIndex: 1 }}>
          <Animate>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 20px", borderRadius: 50, border: `1px solid ${c.border}`, background: c.bgGlass, backdropFilter: "blur(10px)", marginBottom: 28, fontSize: 13, fontWeight: 500, color: c.textMuted }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: c.accent, animation: "pulse 2s infinite" }} />
              Serving {theme.location} Since {theme.since}
            </div>
          </Animate>

          <Animate delay={0.1}>
            <h1 style={{
              fontFamily: "'Playfair Display', serif", fontWeight: 800,
              fontSize: "clamp(2.8rem, 7vw, 5.5rem)", lineHeight: 1.05, letterSpacing: "-0.03em",
              marginBottom: 24, color: c.text,
            }}>
              {theme.tagline}
            </h1>
          </Animate>

          <Animate delay={0.2}>
            <p style={{ fontSize: "clamp(1rem, 2.2vw, 1.25rem)", lineHeight: 1.7, color: c.textMuted, maxWidth: 640, margin: "0 auto 40px", fontWeight: 400 }}>
              {theme.subtitle}
            </p>
          </Animate>

          <Animate delay={0.3}>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <button className="btn-primary" onClick={() => scrollTo("contact")} style={{ fontSize: 16, padding: "16px 36px" }}>
                {theme.ctaPrimary} →
              </button>
              <a href={`tel:${theme.phone}`} className="btn-secondary" style={{ fontSize: 16, padding: "16px 36px", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8 }}>
                📞 {theme.ctaSecondary}
              </a>
            </div>
          </Animate>

          <Animate delay={0.45}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginTop: 48, flexWrap: "wrap" }}>
              <div style={{ display: "flex", gap: 2 }}>
                {[...Array(5)].map((_, i) => <span key={i} style={{ color: "#fbbf24", fontSize: 18 }}>★</span>)}
              </div>
              <span style={{ color: c.textMuted, fontSize: 14 }}>4.9/5 from 200+ Google Reviews</span>
              <span style={{ color: c.textLight }}>|</span>
              <span style={{ color: c.textMuted, fontSize: 14 }}>Fully Insured</span>
            </div>
          </Animate>
        </div>
      </section>

      {/* ─── SOCIAL PROOF STRIP ───────────────────────────────────── */}
      <section style={{ borderTop: `1px solid ${c.border}`, borderBottom: `1px solid ${c.border}`, padding: "40px 24px", background: c.bgAlt }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 32, textAlign: "center" }}>
          {theme.stats.map((s, i) => (
            <Animate key={i} delay={i * 0.1}>
              <div>
                <div style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)", fontWeight: 800, fontFamily: "'Playfair Display', serif", background: `linear-gradient(135deg, ${c.primary}, ${c.secondary})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                  {s.val}
                </div>
                <div style={{ color: c.textMuted, fontSize: 14, fontWeight: 500, marginTop: 4 }}>{s.label}</div>
              </div>
            </Animate>
          ))}
        </div>
      </section>

      {/* ─── SERVICES ─────────────────────────────────────────────── */}
      <section id="services" style={{ padding: "100px 24px", position: "relative" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <Animate>
            <div style={{ textAlign: "center", marginBottom: 60 }}>
              <span style={{ color: c.primary, fontSize: 13, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase" }}>What We Offer</span>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4.5vw, 3rem)", fontWeight: 700, marginTop: 12, letterSpacing: "-0.02em" }}>Our Services</h2>
              <p style={{ color: c.textMuted, maxWidth: 520, margin: "16px auto 0", lineHeight: 1.7 }}>Comprehensive solutions tailored to your unique needs, delivered with expertise and care.</p>
            </div>
          </Animate>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 20 }}>
            {theme.services.map((s, i) => (
              <Animate key={i} delay={i * 0.08}>
                <div className="glass card-hover" style={{ padding: 32, cursor: "pointer", position: "relative", overflow: "hidden" }}>
                  <div style={{
                    position: "absolute", top: -20, right: -20, width: 100, height: 100, borderRadius: "50%",
                    background: `radial-gradient(circle, ${c.primary}10, transparent 70%)`,
                  }} />
                  <div style={{ fontSize: 36, marginBottom: 16 }}>{s.icon}</div>
                  <h3 style={{ fontSize: 19, fontWeight: 700, marginBottom: 10, letterSpacing: "-0.01em" }}>{s.title}</h3>
                  <p style={{ color: c.textMuted, lineHeight: 1.7, fontSize: 14 }}>{s.desc}</p>
                  <div style={{ marginTop: 20, color: c.primary, fontSize: 14, fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
                    Learn more <span style={{ transition: "transform 0.3s" }}>→</span>
                  </div>
                </div>
              </Animate>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ABOUT / AUTHORITY ─────────────────────────────────────── */}
      <section id="about" style={{ padding: "100px 24px", background: c.bgAlt, position: "relative", overflow: "hidden" }}>
        <div style={{
          position: "absolute", top: 0, right: 0, width: "40%", height: "100%",
          background: `linear-gradient(135deg, ${c.primary}08, ${c.secondary}08)`,
          clipPath: "polygon(30% 0%, 100% 0%, 100% 100%, 0% 100%)",
        }} />
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center", position: "relative" }}>
          <Animate from="left">
            <div>
              <span style={{ color: c.primary, fontSize: 13, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase" }}>Our Story</span>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 700, marginTop: 12, letterSpacing: "-0.02em", lineHeight: 1.15 }}>
                Built on Trust,<br />Driven by Results
              </h2>
              <p style={{ color: c.textMuted, lineHeight: 1.8, marginTop: 20, fontSize: 15 }}>
                For over {2026 - parseInt(theme.since)} years, {theme.name} has been the trusted choice for {theme.location} and beyond. What started as a commitment to excellence has grown into a legacy of outstanding service, with thousands of satisfied clients who have experienced our dedication firsthand.
              </p>
              <p style={{ color: c.textMuted, lineHeight: 1.8, marginTop: 16, fontSize: 15 }}>
                Our team of certified professionals combines cutting-edge techniques with a personal touch that makes every client feel like our only client.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginTop: 32 }}>
                {[
                  { icon: "✓", text: "Fully Insured" },
                  { icon: "✓", text: "Certified Experts" },
                  { icon: "✓", text: "Satisfaction Guaranteed" },
                  { icon: "✓", text: "Transparent Pricing" },
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, fontWeight: 500 }}>
                    <span style={{ color: c.primary, fontWeight: 700, fontSize: 16 }}>{item.icon}</span> {item.text}
                  </div>
                ))}
              </div>
              <button className="btn-primary" onClick={() => scrollTo("contact")} style={{ marginTop: 36 }}>
                {theme.ctaPrimary} →
              </button>
            </div>
          </Animate>
          <Animate from="right" delay={0.2}>
            <div style={{ position: "relative" }}>
              <div className="glass" style={{ padding: 8, borderRadius: 20 }}>
                <div style={{
                  width: "100%", paddingTop: "110%", borderRadius: 14, overflow: "hidden", position: "relative",
                  background: `linear-gradient(135deg, ${c.primary}22, ${c.secondary}22)`,
                }}>
                  <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 12 }}>
                    <div style={{ fontSize: 64 }}>
                      {themeKey === "contractor" ? "🏗️" : themeKey === "luxury" ? "✨" : "⚖️"}
                    </div>
                    <div style={{ color: c.textMuted, fontSize: 14, fontWeight: 500 }}>{theme.name}</div>
                    <div style={{ color: c.textLight, fontSize: 12 }}>Est. {theme.since}</div>
                  </div>
                </div>
              </div>
              {/* Floating badge */}
              <div className="glass" style={{
                position: "absolute", bottom: -16, left: -16, padding: "16px 24px",
                display: "flex", alignItems: "center", gap: 12, boxShadow: `0 8px 30px ${dark ? "rgba(0,0,0,0.3)" : "rgba(0,0,0,0.1)"}`,
              }}>
                <div style={{ fontSize: 28 }}>🏆</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>Top Rated</div>
                  <div style={{ color: c.textMuted, fontSize: 12 }}>{theme.location} {new Date().getFullYear()}</div>
                </div>
              </div>
            </div>
          </Animate>
        </div>
        <style>{`@media(max-width:768px){#about > div > div { grid-template-columns: 1fr !important; }}`}</style>
      </section>

      {/* ─── PROCESS ───────────────────────────────────────────────── */}
      <section style={{ padding: "100px 24px", position: "relative" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <Animate>
            <div style={{ textAlign: "center", marginBottom: 60 }}>
              <span style={{ color: c.primary, fontSize: 13, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase" }}>How It Works</span>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4.5vw, 3rem)", fontWeight: 700, marginTop: 12, letterSpacing: "-0.02em" }}>Simple Process, Exceptional Results</h2>
            </div>
          </Animate>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24, position: "relative" }}>
            {/* Connecting line */}
            <div className="hide-mobile" style={{
              position: "absolute", top: 52, left: "12.5%", right: "12.5%", height: 2,
              background: `linear-gradient(90deg, ${c.primary}44, ${c.secondary}44)`,
            }} />
            {PROCESS.map((p, i) => (
              <Animate key={i} delay={i * 0.12}>
                <div style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
                  <div style={{
                    width: 72, height: 72, borderRadius: "50%", margin: "0 auto 20px",
                    background: `linear-gradient(135deg, ${c.primary}, ${c.secondary})`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 22, fontWeight: 800, color: "#fff",
                    boxShadow: `0 8px 30px ${c.primary}33`,
                  }}>{p.step}</div>
                  <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>{p.title}</h3>
                  <p style={{ color: c.textMuted, lineHeight: 1.7, fontSize: 14 }}>{p.desc}</p>
                </div>
              </Animate>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ──────────────────────────────────────────── */}
      <section id="testimonials" style={{ padding: "100px 24px", background: c.bgAlt, position: "relative", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: 0,
          background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${c.primary}08, transparent 70%)`,
        }} />
        <div style={{ maxWidth: 900, margin: "0 auto", position: "relative" }}>
          <Animate>
            <div style={{ textAlign: "center", marginBottom: 48 }}>
              <span style={{ color: c.primary, fontSize: 13, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase" }}>Testimonials</span>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4.5vw, 3rem)", fontWeight: 700, marginTop: 12, letterSpacing: "-0.02em" }}>What Our Clients Say</h2>
            </div>
          </Animate>

          <Animate delay={0.15}>
            <div className="glass" style={{ padding: "48px 40px", textAlign: "center", position: "relative" }}>
              <div style={{ fontSize: 48, lineHeight: 1, marginBottom: 16, color: c.primary, fontFamily: "'Playfair Display', serif" }}>"</div>
              <div style={{ position: "relative", minHeight: 120 }}>
                {theme.testimonials.map((t, i) => (
                  <div key={i} style={{
                    position: i === testimonialIdx ? "relative" : "absolute",
                    top: 0, left: 0, right: 0,
                    opacity: i === testimonialIdx ? 1 : 0,
                    transform: i === testimonialIdx ? "translateY(0)" : "translateY(10px)",
                    transition: "all 0.6s cubic-bezier(0.16,1,0.3,1)",
                  }}>
                    <p style={{ fontSize: "clamp(1rem, 2.2vw, 1.2rem)", lineHeight: 1.8, color: c.text, fontStyle: "italic", maxWidth: 680, margin: "0 auto" }}>
                      "{t.text}"
                    </p>
                    <div style={{ marginTop: 24 }}>
                      <div style={{ display: "flex", gap: 2, justifyContent: "center", marginBottom: 8 }}>
                        {[...Array(t.rating)].map((_, j) => <span key={j} style={{ color: "#fbbf24", fontSize: 16 }}>★</span>)}
                      </div>
                      <div style={{ fontWeight: 700, fontSize: 15 }}>{t.name}</div>
                      <div style={{ color: c.textMuted, fontSize: 13 }}>{t.location}</div>
                    </div>
                  </div>
                ))}
              </div>
              {/* Dots */}
              <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 32 }}>
                {theme.testimonials.map((_, i) => (
                  <button key={i} onClick={() => setTestimonialIdx(i)} style={{
                    width: i === testimonialIdx ? 24 : 8, height: 8, borderRadius: 4, border: "none", cursor: "pointer",
                    background: i === testimonialIdx ? c.primary : c.border, transition: "all 0.4s",
                  }} />
                ))}
              </div>
            </div>
          </Animate>
        </div>
      </section>

      {/* ─── FAQ ────────────────────────────────────────────────────── */}
      <section id="faq" style={{ padding: "100px 24px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <Animate>
            <div style={{ textAlign: "center", marginBottom: 48 }}>
              <span style={{ color: c.primary, fontSize: 13, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase" }}>FAQ</span>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4.5vw, 3rem)", fontWeight: 700, marginTop: 12, letterSpacing: "-0.02em" }}>Common Questions</h2>
            </div>
          </Animate>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {FAQS.map((f, i) => (
              <Animate key={i} delay={i * 0.06}>
                <div className="glass card-hover" style={{ overflow: "hidden", cursor: "pointer" }} onClick={() => setFaqOpen(faqOpen === i ? null : i)}>
                  <div style={{ padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                    <h3 style={{ fontSize: 16, fontWeight: 600, flex: 1 }}>{f.q}</h3>
                    <span style={{
                      fontSize: 20, fontWeight: 300, color: c.primary,
                      transform: faqOpen === i ? "rotate(45deg)" : "none", transition: "transform 0.3s",
                      flexShrink: 0, width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center",
                    }}>+</span>
                  </div>
                  <div style={{
                    maxHeight: faqOpen === i ? 200 : 0, overflow: "hidden", transition: "max-height 0.4s cubic-bezier(0.16,1,0.3,1)",
                  }}>
                    <p style={{ padding: "0 24px 20px", color: c.textMuted, lineHeight: 1.7, fontSize: 14 }}>{f.a}</p>
                  </div>
                </div>
              </Animate>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CONTACT / CTA ─────────────────────────────────────────── */}
      <section id="contact" style={{ padding: "100px 24px", background: c.bgAlt, position: "relative", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: 0,
          background: `radial-gradient(ellipse 60% 60% at 30% 70%, ${c.primary}12, transparent 60%), radial-gradient(ellipse 50% 50% at 70% 30%, ${c.secondary}10, transparent 60%)`,
        }} />
        <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative" }}>
          <Animate>
            <div style={{ textAlign: "center", marginBottom: 48 }}>
              <span style={{ color: c.primary, fontSize: 13, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase" }}>Get In Touch</span>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 5vw, 3.2rem)", fontWeight: 700, marginTop: 12, letterSpacing: "-0.02em" }}>
                Ready to Get Started?
              </h2>
              <p style={{ color: c.textMuted, maxWidth: 520, margin: "16px auto 0", lineHeight: 1.7 }}>
                Fill out the form below and we'll get back to you within 24 hours. Or call us anytime.
              </p>
            </div>
          </Animate>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "start" }}>
            <Animate from="left">
              <div className="glass" style={{ padding: 36 }}>
                {formSubmitted ? (
                  <div style={{ textAlign: "center", padding: "40px 0" }}>
                    <div style={{ fontSize: 56, marginBottom: 16 }}>✅</div>
                    <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Thank You!</h3>
                    <p style={{ color: c.textMuted }}>We'll be in touch within 24 hours.</p>
                    <button className="btn-secondary" onClick={() => setFormSubmitted(false)} style={{ marginTop: 20 }}>Send Another</button>
                  </div>
                ) : (
                  <>
                    <div style={{ display: "grid", gap: 16 }}>
                      <input placeholder="Full Name *" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                        <input placeholder="Email *" type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                        <input placeholder="Phone" type="tel" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} />
                      </div>
                      <textarea placeholder="Tell us about your project..." rows={4} value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} style={{ resize: "vertical" }} />
                      <button className="btn-primary" style={{ width: "100%", fontSize: 16 }} onClick={() => { if (formData.name && formData.email) setFormSubmitted(true); }}>
                        {theme.ctaPrimary} →
                      </button>
                      <p style={{ color: c.textLight, fontSize: 12, textAlign: "center" }}>🔒 Your information is secure and never shared.</p>
                    </div>
                  </>
                )}
              </div>
            </Animate>

            <Animate from="right" delay={0.15}>
              <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                <div className="glass" style={{ padding: 28, display: "flex", alignItems: "center", gap: 16 }}>
                  <div style={{ width: 52, height: 52, borderRadius: 14, background: `linear-gradient(135deg, ${c.primary}22, ${c.secondary}22)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>📞</div>
                  <div>
                    <div style={{ fontSize: 13, color: c.textMuted, fontWeight: 500 }}>Call Us</div>
                    <a href={`tel:${theme.phone}`} style={{ fontSize: 18, fontWeight: 700, color: c.text, textDecoration: "none" }}>{theme.phone}</a>
                  </div>
                </div>
                <div className="glass" style={{ padding: 28, display: "flex", alignItems: "center", gap: 16 }}>
                  <div style={{ width: 52, height: 52, borderRadius: 14, background: `linear-gradient(135deg, ${c.primary}22, ${c.secondary}22)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>📍</div>
                  <div>
                    <div style={{ fontSize: 13, color: c.textMuted, fontWeight: 500 }}>Location</div>
                    <div style={{ fontSize: 16, fontWeight: 600 }}>{theme.location}</div>
                  </div>
                </div>
                <div className="glass" style={{ padding: 28, display: "flex", alignItems: "center", gap: 16 }}>
                  <div style={{ width: 52, height: 52, borderRadius: 14, background: `linear-gradient(135deg, ${c.primary}22, ${c.secondary}22)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>🕐</div>
                  <div>
                    <div style={{ fontSize: 13, color: c.textMuted, fontWeight: 500 }}>Hours</div>
                    <div style={{ fontSize: 15, fontWeight: 600 }}>Mon–Fri: 8AM–6PM</div>
                    <div style={{ fontSize: 13, color: c.textMuted }}>Sat: 9AM–2PM | Sun: Emergency Only</div>
                  </div>
                </div>
                <div className="glass" style={{ padding: 28, display: "flex", alignItems: "center", gap: 16 }}>
                  <div style={{ width: 52, height: 52, borderRadius: 14, background: `linear-gradient(135deg, ${c.primary}22, ${c.secondary}22)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>💬</div>
                  <div>
                    <div style={{ fontSize: 13, color: c.textMuted, fontWeight: 500 }}>Text Us</div>
                    <a href={`sms:${theme.phone}`} style={{ fontSize: 16, fontWeight: 600, color: c.primary, textDecoration: "none" }}>Send a Text →</a>
                  </div>
                </div>
              </div>
            </Animate>
          </div>
        </div>
        <style>{`@media(max-width:768px){#contact > div > div:last-child { grid-template-columns: 1fr !important; }}`}</style>
      </section>

      {/* ─── FOOTER ────────────────────────────────────────────────── */}
      <footer style={{ padding: "60px 24px 100px", borderTop: `1px solid ${c.border}` }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 40, marginBottom: 48 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: `linear-gradient(135deg, ${c.primary}, ${c.secondary})`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: "#fff", fontSize: 16 }}>
                  {theme.name.charAt(0)}
                </div>
                <span style={{ fontWeight: 700, fontSize: 18 }}>{theme.name}</span>
              </div>
              <p style={{ color: c.textMuted, fontSize: 14, lineHeight: 1.7 }}>
                Proudly serving {theme.location} and surrounding areas since {theme.since}. Fully insured and committed to your satisfaction.
              </p>
            </div>
            <div>
              <h4 style={{ fontWeight: 700, marginBottom: 16, fontSize: 15 }}>Services</h4>
              {theme.services.slice(0, 4).map((s, i) => (
                <div key={i} style={{ color: c.textMuted, fontSize: 14, marginBottom: 10, cursor: "pointer" }}
                  onMouseEnter={e => e.target.style.color = c.primary} onMouseLeave={e => e.target.style.color = c.textMuted}>
                  {s.title}
                </div>
              ))}
            </div>
            <div>
              <h4 style={{ fontWeight: 700, marginBottom: 16, fontSize: 15 }}>Company</h4>
              {["About Us", "Reviews", "FAQ", "Contact", "Privacy Policy", "Terms of Service"].map((l, i) => (
                <div key={i} style={{ color: c.textMuted, fontSize: 14, marginBottom: 10, cursor: "pointer" }}
                  onMouseEnter={e => e.target.style.color = c.primary} onMouseLeave={e => e.target.style.color = c.textMuted}>
                  {l}
                </div>
              ))}
            </div>
            <div>
              <h4 style={{ fontWeight: 700, marginBottom: 16, fontSize: 15 }}>Contact</h4>
              <div style={{ color: c.textMuted, fontSize: 14, marginBottom: 10 }}>📞 {theme.phone}</div>
              <div style={{ color: c.textMuted, fontSize: 14, marginBottom: 10 }}>📍 {theme.location}</div>
              <div style={{ color: c.textMuted, fontSize: 14, marginBottom: 10 }}>🕐 Mon–Fri 8AM–6PM</div>
              <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
                {["f", "in", "g", "y"].map((icon, i) => (
                  <div key={i} style={{
                    width: 36, height: 36, borderRadius: 10, border: `1px solid ${c.border}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 13, fontWeight: 700, color: c.textMuted, cursor: "pointer",
                    transition: "all 0.3s",
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = c.primary; e.currentTarget.style.color = c.primary; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = c.border; e.currentTarget.style.color = c.textMuted; }}>
                    {icon}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ borderTop: `1px solid ${c.border}`, paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
            <span style={{ color: c.textLight, fontSize: 13 }}>© {new Date().getFullYear()} {theme.name}. All rights reserved.</span>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              {["Fully Insured", "CIF Member", "SEAI Registered", "RECI Certified"].map((badge, i) => (
                <span key={i} style={{ color: c.textLight, fontSize: 12, padding: "4px 10px", border: `1px solid ${c.border}`, borderRadius: 6 }}>{badge}</span>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* ─── MOBILE BOTTOM CTA BAR ─────────────────────────────────── */}
      <div className="mobile-only" style={{
        position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 997,
        padding: "12px 16px", display: "flex", gap: 10,
        background: dark ? "rgba(10,10,15,0.95)" : "rgba(250,251,255,0.95)",
        backdropFilter: "blur(20px)", borderTop: `1px solid ${c.border}`,
      }}>
        <a href={`tel:${theme.phone}`} className="btn-secondary" style={{
          flex: 1, textAlign: "center", fontSize: 14, padding: "12px 16px",
          textDecoration: "none", display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
        }}>📞 Call</a>
        <button className="btn-primary" onClick={() => scrollTo("contact")} style={{ flex: 2, fontSize: 14, padding: "12px 16px" }}>
          {theme.ctaPrimary}
        </button>
      </div>

      {/* ─── EXIT INTENT POPUP ──────────────────────────────────────── */}
      {showExitPopup && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 2000,
          background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)",
          display: "flex", alignItems: "center", justifyContent: "center", padding: 24,
        }} onClick={() => setShowExitPopup(false)}>
          <div className="glass" style={{
            maxWidth: 480, width: "100%", padding: 48, textAlign: "center",
            background: dark ? "rgba(18,18,26,0.98)" : "rgba(255,255,255,0.98)",
            boxShadow: `0 24px 80px rgba(0,0,0,0.3)`,
          }} onClick={e => e.stopPropagation()}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>⏳</div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 700, marginBottom: 12 }}>Wait — Don't Leave Yet!</h3>
            <p style={{ color: c.textMuted, marginBottom: 28, lineHeight: 1.7 }}>
              Get a free consultation and 10% off your first service. Limited time offer for {theme.location} clients.
            </p>
            <button className="btn-primary" style={{ width: "100%", fontSize: 16, padding: "16px 32px", marginBottom: 12 }} onClick={() => { setShowExitPopup(false); scrollTo("contact"); }}>
              Claim My Free Consultation
            </button>
            <button onClick={() => setShowExitPopup(false)} style={{ background: "none", border: "none", color: c.textLight, cursor: "pointer", fontSize: 13, fontFamily: "inherit", marginTop: 8 }}>
              No thanks, I'll pass on the savings
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
