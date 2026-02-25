import { useEffect, useRef, useState } from "react";

const steps = [
  {
    number: "01",
    step: 1,
    title: "Competitor analysis and keyword research",
    subtitle: "Gain insights to stay ahead",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" stroke="#4ade80" strokeWidth="2">
        <rect x="6" y="10" width="26" height="20" rx="2" stroke="#4ade80" strokeWidth="2"/>
        <path d="M12 20h14M12 26h8" stroke="#4ade80" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="36" cy="32" r="8" stroke="#4ade80" strokeWidth="2"/>
        <path d="M42 38l4 4" stroke="#4ade80" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    side: "left",
  },
  {
    number: "02",
    step: 2,
    title: "Craft a tailored SEO and digital plan",
    subtitle: "Tailored strategies for your brand.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" stroke="#4ade80" strokeWidth="2">
        <rect x="6" y="8" width="36" height="28" rx="2" stroke="#4ade80" strokeWidth="2"/>
        <path d="M10 30l8-10 8 6 8-12 8 8" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M6 40h36" stroke="#4ade80" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    side: "right",
  },
  {
    number: "03",
    step: 3,
    title: "Optimize your website for search engines",
    subtitle: "Improve rankings & visibility",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" stroke="#4ade80" strokeWidth="2">
        <path d="M24 6C14 6 10 16 10 22c0 4 2 8 6 10v6h16v-6c4-2 6-6 6-10 0-6-4-16-14-16z" stroke="#4ade80" strokeWidth="2"/>
        <path d="M16 38h16" stroke="#4ade80" strokeWidth="2" strokeLinecap="round"/>
        <path d="M18 42h12" stroke="#4ade80" strokeWidth="2" strokeLinecap="round"/>
        <path d="M24 16v10M20 20l4-4 4 4" stroke="#4ade80" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    side: "left",
  },
  {
    number: "04",
    step: 4,
    title: "Focus on long-term success & growth",
    subtitle: "Build sustainable success",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" stroke="#4ade80" strokeWidth="2">
        <circle cx="24" cy="24" r="4" stroke="#4ade80" strokeWidth="2"/>
        <circle cx="10" cy="14" r="3" stroke="#4ade80" strokeWidth="2"/>
        <circle cx="38" cy="14" r="3" stroke="#4ade80" strokeWidth="2"/>
        <circle cx="10" cy="34" r="3" stroke="#4ade80" strokeWidth="2"/>
        <circle cx="38" cy="34" r="3" stroke="#4ade80" strokeWidth="2"/>
        <path d="M13 16l8 6M35 16l-8 6M13 32l8-6M35 32l-8-6" stroke="#4ade80" strokeWidth="2"/>
      </svg>
    ),
    side: "right",
  },
];

export default function HowItWorks() {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const rocketRef = useRef(null);
  const [rocketY, setRocketY] = useState(0);
  const [rocketAngle, setRocketAngle] = useState(45);
  const [visibleCards, setVisibleCards] = useState([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const sectionHeight = section.offsetHeight;
      const windowH = window.innerHeight;

      // How far through the section we've scrolled (0 to 1)
      const progress = Math.max(0, Math.min(1, (-rect.top) / (sectionHeight - windowH)));

      // Rocket moves from top (~8%) to bottom (~92%) of section
      const rocketTopPct = 8 + progress * 84;
      setRocketY(rocketTopPct);

      // Determine angle based on zigzag position
      // Even steps go left→right (angle ~135deg), odd steps go right→left (angle ~45deg)
      const segmentProgress = (progress * 4) % 1;
      const segment = Math.floor(progress * 4);
      const goingRight = segment % 2 === 0;
      const targetAngle = goingRight ? 135 : 45;
      setRocketAngle(targetAngle);

      // Show cards as rocket passes them
      const newVisible = [];
      steps.forEach((_, i) => {
        const threshold = (i + 0.3) / steps.length;
        if (progress >= threshold) newVisible.push(i);
      });
      setVisibleCards(newVisible);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="how-it-works"
      style={{
        minHeight: "250vh",
        background: "linear-gradient(160deg, #071a0f 0%, #0a1f0d 40%, #061208 100%)",
        position: "relative",
        overflow: "hidden",
        fontFamily: "'Syne', sans-serif",
      }}
    >
      {/* Background grid dots */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "radial-gradient(circle, rgba(74,222,128,0.07) 1px, transparent 1px)",
        backgroundSize: "32px 32px",
        pointerEvents: "none",
      }} />

      {/* Decorative blobs */}
      <div style={{
        position: "absolute", top: "10%", right: "5%", width: 300, height: 300,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(74,222,128,0.08) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: "20%", left: "3%", width: 200, height: 200,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(74,222,128,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* Sticky viewport for the animated content */}
      <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden" }}>

        {/* Header */}
        <div style={{ textAlign: "center", paddingTop: "48px", position: "relative", zIndex: 10 }}>
          <h2 style={{
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 800,
            color: "#fff",
            letterSpacing: "-0.02em",
            margin: 0,
          }}>
            How It Work
          </h2>
          <p style={{ color: "#6b7280", fontSize: "1rem", marginTop: 8 }}>
            Our Step-by-Step Marketing Process
          </p>
        </div>

        {/* Main content area */}
        <div style={{ position: "relative", height: "calc(100vh - 140px)", maxWidth: 900, margin: "0 auto", padding: "0 24px" }}>

          {/* SVG zigzag dashed path */}
          <svg
            style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", top: 0, width: "100%", height: "100%", pointerEvents: "none" }}
            viewBox="0 0 600 700"
            preserveAspectRatio="none"
          >
            <defs>
              <marker id="dot" markerWidth="6" markerHeight="6" refX="3" refY="3">
                <circle cx="3" cy="3" r="2" fill="rgba(74,222,128,0.4)" />
              </marker>
            </defs>
            <path
              ref={pathRef}
              d="M 300 20 L 160 175 L 300 175 L 440 350 L 300 350 L 160 525 L 300 525 L 440 690"
              fill="none"
              stroke="rgba(74,222,128,0.25)"
              strokeWidth="2"
              strokeDasharray="8 8"
            />
          </svg>

          {/* Step number circles on the path */}
          {steps.map((step, i) => {
            const yPositions = [175, 350, 525, 700];
            const xPositions = [160, 440, 160, 440];
            const yPct = (yPositions[i] / 700) * 100;
            const xPct = (xPositions[i] / 600) * 100;
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: `${xPct}%`,
                  top: `${yPct}%`,
                  transform: "translate(-50%, -50%)",
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  background: visibleCards.includes(i) ? "#4ade80" : "#1a3020",
                  border: "2px solid #4ade80",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: visibleCards.includes(i) ? "#071a0f" : "#4ade80",
                  fontWeight: 700,
                  fontSize: "0.9rem",
                  transition: "background 0.5s, color 0.5s",
                  zIndex: 10,
                  boxShadow: visibleCards.includes(i) ? "0 0 20px rgba(74,222,128,0.5)" : "none",
                }}
              >
                {step.step}
              </div>
            );
          })}

          {/* Cards */}
          {steps.map((step, i) => {
            const yPositions = [175, 350, 525, 700];
            const yPct = (yPositions[i] / 700) * 100;
            const isLeft = step.side === "left";
            const isVisible = visibleCards.includes(i);
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  top: `${yPct}%`,
                  left: isLeft ? "0%" : "52%",
                  width: "44%",
                  transform: `translateY(-50%) translateX(${isVisible ? 0 : isLeft ? -30 : 30}px)`,
                  opacity: isVisible ? 1 : 0,
                  transition: "opacity 0.6s ease, transform 0.6s ease",
                  transitionDelay: `${i * 0.05}s`,
                }}
              >
                <div style={{
                  background: "rgba(10, 30, 15, 0.85)",
                  border: "1px solid rgba(74,222,128,0.2)",
                  borderRadius: 16,
                  padding: "20px 24px",
                  backdropFilter: "blur(12px)",
                  position: "relative",
                  overflow: "hidden",
                }}>
                  {/* Big number watermark */}
                  <div style={{
                    position: "absolute",
                    right: 12,
                    bottom: -10,
                    fontSize: "4rem",
                    fontWeight: 900,
                    color: "rgba(74,222,128,0.07)",
                    lineHeight: 1,
                    userSelect: "none",
                  }}>
                    {step.number}
                  </div>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                    <div style={{
                      background: "rgba(74,222,128,0.08)",
                      borderRadius: 12,
                      padding: 10,
                      flexShrink: 0,
                    }}>
                      {step.icon}
                    </div>
                    <div>
                      <h3 style={{
                        color: "#fff",
                        fontWeight: 700,
                        fontSize: "1rem",
                        margin: "0 0 6px",
                        lineHeight: 1.3,
                      }}>
                        {step.title}
                      </h3>
                      <p style={{ color: "#4ade80", fontSize: "0.85rem", margin: 0 }}>
                        {step.subtitle}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Rocket */}
          <div
            ref={rocketRef}
            style={{
              position: "absolute",
              left: "50%",
              top: `${rocketY}%`,
              transform: `translate(-50%, -50%) rotate(${rocketAngle}deg)`,
              transition: "top 0.1s linear, transform 0.4s ease",
              zIndex: 20,
              fontSize: "1.8rem",
              filter: "drop-shadow(0 0 12px rgba(74,222,128,0.8))",
            }}
          >
            🚀
          </div>
        </div>
      </div>

      {/* Decorative side elements - left chevron */}
      <div style={{
        position: "fixed",
        left: "4%",
        top: "60%",
        color: "rgba(150,80,220,0.5)",
        fontSize: "2rem",
        fontWeight: 100,
        pointerEvents: "none",
        zIndex: 5,
      }}>
        ›
      </div>
      {/* Decorative side - right slash */}
      <div style={{
        position: "fixed",
        right: "5%",
        top: "35%",
        width: 40,
        height: 6,
        background: "linear-gradient(90deg, #4ade80, #22c55e)",
        borderRadius: 3,
        transform: "rotate(-40deg)",
        pointerEvents: "none",
        zIndex: 5,
        boxShadow: "0 0 12px rgba(74,222,128,0.6)",
      }} />
      <div style={{
        position: "fixed",
        right: "6%",
        bottom: "15%",
        color: "rgba(200,100,255,0.4)",
        fontSize: "2.5rem",
        fontWeight: 100,
        pointerEvents: "none",
        zIndex: 5,
      }}>
        )
      </div>
    </section>
  );
}