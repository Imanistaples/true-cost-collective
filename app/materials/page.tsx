"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

function CountUp({ target, suffix = "", duration = 2000 }: { target: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const steps = 60;
    const increment = target / steps;
    const interval = duration / steps;
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, interval);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function Materials() {
  return (
    <main>

      {/* NAV */}
      <nav style={{
        borderBottom: "0.5px solid var(--pink-border)",
        padding: "18px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}>
        <a href="/" style={{ fontFamily: "var(--font-playfair)", fontSize: "17px", color: "var(--text-dark)", letterSpacing: "0.02em", textDecoration: "none" }}>
          True Cost Collective
        </a>
        <div style={{ display: "flex", gap: "28px" }}>
          {["Certifications", "Materials", "Brands", "Take action"].map((link) => (
            <a key={link} href={`/${link.toLowerCase().replace(" ", "-")}`} style={{ fontSize: "12px", color: "var(--text-mid)", textDecoration: "none", letterSpacing: "0.06em", textTransform: "uppercase" }}>
              {link}
            </a>
          ))}
        </div>
      </nav>

      {/* PAGE HERO */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        style={{ padding: "72px 40px 40px", maxWidth: "780px" }}
      >
        <p style={{ fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--eyebrow)", marginBottom: "16px" }}>
          Materials
        </p>
        <h1 style={{ fontSize: "clamp(32px, 5vw, 48px)", lineHeight: "1.2", color: "var(--text-dark)", marginBottom: "24px" }}>
          Not all cotton is created equal.<br />
          <em style={{ color: "var(--pink-accent)" }}>And that{"'"}s just the beginning.</em>
        </h1>
      </motion.section>

      {/* BIG STAT HERO */}
      <section style={{ padding: "80px 40px", textAlign: "center", borderTop: "0.5px solid var(--pink-border)", borderBottom: "0.5px solid var(--pink-border)" }}>
        <p style={{ fontSize: "13px", color: "var(--text-mid)", marginBottom: "16px", fontWeight: 300 }}>
          Every year, the fashion industry produces
        </p>
        <p style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(64px, 12vw, 120px)", color: "var(--pink-accent)", lineHeight: 1, marginBottom: "8px" }}>
          <CountUp target={92} suffix="M" />
        </p>
        <p style={{ fontSize: "20px", color: "var(--text-dark)", marginBottom: "16px" }}>
          tons of textile waste.
        </p>
        <p style={{ fontSize: "14px", color: "var(--text-mid)", fontWeight: 300 }}>
          That{"'"}s the equivalent of a garbage truck of clothes every second.
        </p>
      </section>

      {/* THREE STATS */}
      <section style={{ padding: "80px 40px" }}>
        <p style={{ fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--eyebrow)", marginBottom: "48px", textAlign: "center" }}>
          Not to mention
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "24px", maxWidth: "900px", margin: "0 auto" }}>
          {[
            { target: 2700, suffix: "L", context: "of water to make one cotton t-shirt — that's 2.5 years of drinking water for one person" },
            { target: 20, suffix: "%", context: "of global water pollution comes from textile dyeing and treatment" },
            { target: 1, suffix: "%", context: "of clothing is recycled into new clothing — less than one percent" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              style={{
                background: "var(--bg-card)",
                border: "0.5px solid var(--pink-border)",
                borderRadius: "50%",
                aspectRatio: "1",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "32px",
                textAlign: "center",
              }}
            >
              <p style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(36px, 5vw, 52px)", color: "var(--pink-accent)", lineHeight: 1, marginBottom: "8px" }}>
                <CountUp target={stat.target} suffix={stat.suffix} />
              </p>
              <p style={{ fontSize: "12px", color: "var(--text-mid)", lineHeight: "1.6", fontWeight: 300 }}>
                {stat.context}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* STATEMENT */}
      <section style={{ padding: "80px 40px", textAlign: "center", background: "var(--pink-light)" }}>
        <p style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(28px, 4vw, 48px)", color: "var(--text-dark)", maxWidth: "600px", margin: "0 auto", lineHeight: 1.3 }}>
          The earth pays the price.<br />
          <em style={{ color: "var(--pink-accent)" }}>So do the people making your clothes.</em>
        </p>
      </section>

    </main>
  );
}