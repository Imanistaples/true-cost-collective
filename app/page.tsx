"use client";
"use client";
import React from "react";
import { motion } from "framer-motion";
const stats = [
  { num: "92M", unit: "tons per year", desc: "textile waste generated globally — equivalent to a rubbish truck every second" },
  { num: "~$3", unit: "per day", desc: "average wage for garment workers in Bangladesh, one of fashion's biggest suppliers" },
  { num: "20%", unit: "of water pollution", desc: "caused by textile dyeing and treatment globally" },
  { num: "10%", unit: "of global emissions", desc: "attributed to the fashion industry — more than aviation and shipping combined" },
];

function StatCard() {
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % stats.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const stat = stats[current];

  return (
    <div style={{ background: "var(--bg-card)", border: "0.5px solid var(--pink-border)", borderRadius: "24px", padding: "36px 28px", textAlign: "center" }}>
      <motion.div
        key={current}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p style={{ fontFamily: "var(--font-playfair)", fontSize: "56px", color: "var(--text-dark)", lineHeight: 1, marginBottom: "8px" }}>
          {stat.num}
        </p>
        <p style={{ fontSize: "12px", color: "var(--pink-accent)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "14px" }}>
          {stat.unit}
        </p>
        <p style={{ fontSize: "13px", color: "var(--text-mid)", lineHeight: "1.6", fontWeight: 300 }}>
          {stat.desc}
        </p>
      </motion.div>
      <div style={{ display: "flex", gap: "6px", justifyContent: "center", marginTop: "24px" }}>
        {stats.map((_, i) => (
          <div
            key={i}
            onClick={() => setCurrent(i)}
            style={{ width: "6px", height: "6px", borderRadius: "50%", background: i === current ? "var(--pink-accent)" : "var(--pink-light)", cursor: "pointer", transition: "background 0.3s" }}
          />
        ))}
      </div>
    </div>
  );
}
export default function Home() {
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
        <span style={{ fontFamily: "var(--font-playfair)", fontSize: "17px", color: "var(--text-dark)", letterSpacing: "0.02em" }}>
          True Cost Collective
        </span>
        <div style={{ display: "flex", gap: "28px" }}>
          {["Certifications", "Materials", "Brands", "Take action"].map((link) => (
            <a key={link} href="#" style={{ fontSize: "12px", color: "var(--text-mid)", textDecoration: "none", letterSpacing: "0.06em", textTransform: "uppercase" }}>
              {link}
            </a>
          ))}
        </div>
      </nav>

     {/* HERO */}
      <section style={{ padding: "72px 40px 56px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "40px" }}>
        
        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          style={{ maxWidth: "480px" }}
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            style={{ fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--eyebrow)", marginBottom: "20px" }}
          >
            Independent — no brand sponsorships
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            style={{ fontSize: "clamp(36px, 5vw, 56px)", lineHeight: "1.15", color: "var(--text-dark)", marginBottom: "24px" }}
          >
            Fashion shouldn{"'"}t cost<br />
            <em style={{ color: "var(--pink-accent)" }}>the earth.</em>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            style={{ fontSize: "16px", lineHeight: "1.8", color: "var(--text-mid)", marginBottom: "36px", fontWeight: 300 }}
          >
            An honest, research-backed guide to understanding what your clothes really cost — for the planet, and the people who made them.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.5 }}
            style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}
          >
            <button style={{ background: "var(--text-dark)", color: "var(--bg)", border: "none", padding: "12px 28px", borderRadius: "40px", fontSize: "13px", letterSpacing: "0.04em", cursor: "pointer" }}>
              Start here
            </button>
            <button style={{ background: "transparent", color: "var(--text-dark)", border: "0.5px solid var(--pink-btn-border)", padding: "12px 28px", borderRadius: "40px", fontSize: "13px", letterSpacing: "0.04em", cursor: "pointer" }}>
              Browse certifications
            </button>
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE — STAT CARD */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          style={{ flexShrink: 0, width: "280px" }}
        >
          <StatCard />
        </motion.div>

      </section>

      {/* DIVIDER */}
      <hr style={{ border: "none", borderTop: "0.5px solid var(--pink-border)", margin: "0 40px" }} />

      {/* CARDS SECTION */}
    {/* CARDS SECTION */}
      <section style={{ padding: "40px" }}>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--eyebrow)", marginBottom: "20px" }}
        >
          Explore the guide
        </motion.p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "12px" }}>
          {[
            { title: "Certifications", desc: "What those logos actually mean — and which ones matter" },
            { title: "Materials", desc: "Polyester, cotton, wool — the real environmental story" },
            { title: "Brand guide", desc: "How to research a brand — and where to actually shop" },
            { title: "Supply chains", desc: "Who makes your clothes, and under what conditions" },
            { title: "Take action", desc: "Small shifts that actually make a difference" },
          ].map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4, borderColor: "var(--pink-btn-border)" }}
              style={{
                background: "var(--bg-card)",
                border: "0.5px solid var(--pink-border)",
                borderRadius: "16px",
                padding: "24px 20px",
                cursor: "pointer",
              }}
            >
              <div style={{ width: "32px", height: "32px", borderRadius: "50%", background: "var(--pink-light)", marginBottom: "14px" }} />
              <p style={{ fontFamily: "var(--font-playfair)", fontSize: "15px", color: "var(--text-dark)", marginBottom: "6px" }}>
                {card.title}
              </p>
              <p style={{ fontSize: "12px", color: "var(--text-light)", lineHeight: "1.5", fontWeight: 300 }}>
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* STAMP */}
      <div style={{ padding: "0 40px 48px" }}>
        <span style={{ background: "var(--pink-light)", borderRadius: "40px", display: "inline-block", padding: "6px 16px", fontSize: "11px", color: "#72243E", letterSpacing: "0.06em" }}>
          Last reviewed: May 2026 — independently maintained
        </span>
      </div>

    </main>
  );
}