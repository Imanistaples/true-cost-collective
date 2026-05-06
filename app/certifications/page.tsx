"use client";
import React from "react";
import { motion } from "framer-motion";

export default function Certifications() {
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
          Certifications
        </p>
        <h1 style={{ fontSize: "clamp(32px, 5vw, 48px)", lineHeight: "1.2", color: "var(--text-dark)", marginBottom: "24px" }}>
          You{"'"}ve seen the logos.<br />
          <em style={{ color: "var(--pink-accent)" }}>But what do they actually mean?</em>
        </h1>
        <p style={{ fontSize: "16px", lineHeight: "1.8", color: "var(--text-mid)", maxWidth: "580px", fontWeight: 300 }}>
          Content coming soon — this page is actively being researched and written.
        </p>
      </motion.section>

    </main>
  );
}