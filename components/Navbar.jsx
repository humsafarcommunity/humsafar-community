import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import EnquiryModal from "./EnquiryModal";

import WhatsAppLogo from "./WhatsAppLogo";

export default function Navbar({ site, isSolid = false }) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Explore" },
    { href: "/packages", label: "Upcoming Tours" },
    { href: "/manali-tour-packages", label: "Manali Tour Packages" },
    { href: "/custom-trips", label: "Custom Trips" },
    { href: "/about", label: "About Us" },
    { href: "/blog", label: "Travel Blog" },
  ];

  const activeHeaderStyle = isScrolled || isSolid;

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          zIndex: 1000,
          padding: activeHeaderStyle ? "12px 24px" : "20px 24px",
          background: activeHeaderStyle ? "rgba(255, 255, 255, 0.98)" : "transparent",
          backdropFilter: activeHeaderStyle ? "blur(14px)" : "none",
          borderBottom: activeHeaderStyle ? "1px solid rgba(0,0,0,0.06)" : "none",
          transition: "all 0.3s ease",
          boxSizing: "border-box"
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
          {/* Logo Section */}
          <Link href="/" prefetch={false} aria-label="Humsafar Community home" style={{ textDecoration: "none", zIndex: 1100, display: "block" }}>
            <Image
              src={activeHeaderStyle ? "/logo-full.png" : "/humsafar-logo-white.png"}
              alt="Humsafar Community"
              width={150}
              height={66}
              sizes="150px"
              quality={70}
              loading="eager"
              style={{ display: "block", height: 56, width: "auto", transition: "opacity 0.3s" }}
            />
          </Link>

          {/* Desktop Links */}
          <div style={{ display: "flex", gap: 32, alignItems: "center" }} className="desktop-only">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                prefetch={false}
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: activeHeaderStyle ? "#475569" : "rgba(255,255,255,0.95)",
                  textDecoration: "none",
                  transition: "all 0.2s",
                }}
                className="nav-link"
              >
                {link.label}
              </Link>
            ))}
            {site?.popupEnabled !== false && (
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event("open-enquiry"))}
                style={{
                  background: activeHeaderStyle ? "#fff" : "rgba(255,255,255,0.14)",
                  color: activeHeaderStyle ? "#064e3b" : "#fff",
                  border: activeHeaderStyle ? "2px solid #064e3b" : "2px solid rgba(255,255,255,0.8)",
                  padding: "8px 18px",
                  borderRadius: 12,
                  fontSize: 14,
                  fontWeight: 700,
                  cursor: "pointer",
                  marginLeft: 12,
                  fontFamily: "inherit",
                }}
              >
                Enquire Now
              </button>
            )}
            <a
              href={`https://wa.me/${(site?.whatsapp || '916268496389').toString().replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "#047857",
                color: "#fff",
                padding: "10px 20px",
                borderRadius: 12,
                fontSize: 14,
                fontWeight: 700,
                textDecoration: "none",
                marginLeft: 12,
                boxShadow: "0 4px 14px rgba(16, 185, 129, 0.25)"
              }}
            >
              <WhatsAppLogo size={23} /> WhatsApp
            </a>
          </div>

        </div>
      </nav>

      <EnquiryModal site={site || {}} />

      <style jsx global>{`
        @media (max-width: 960px) {
          .desktop-only { display: none !important; }
        }
      `}</style>
    </>
  );
}
