 
"use client";

import Link from "next/link";
import { useEffect } from "react";

const whatsappChannel =
  "https://whatsapp.com/channel/0029Vb6PlWg42DcXKDBL1a0D";

export default function Home() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const referralCode = params.get("ref");

    if (referralCode) {
      const cleanCode = referralCode.trim().toUpperCase();

      if (/^DP[A-Z0-9]{8}$/.test(cleanCode)) {
        localStorage.setItem("datapapa_referral_code", cleanCode);
        document.cookie = `datapapa_referral_code=${cleanCode}; path=/; max-age=2592000; SameSite=Lax; Secure`;
      }
    }
  }, []);

  return (
    <main
      style={{
        minHeight: "100vh",
        boxSizing: "border-box",
        padding: "24px 18px",
        display: "flex",
        flexDirection: "column",
        background:
          "radial-gradient(circle at 15% 15%, #fffaf0 0%, transparent 38%), linear-gradient(120deg, #F5F0E7 0%, #E8D8B8 55%, #D8C18D 100%)",
        color: "#24211c",
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      <header
        style={{
          width: "100%",
          maxWidth: "1100px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
        }}
      >
        <Link
          href="/track-order"
          style={{
            textDecoration: "none",
            color: "#ffffff",
            background: "#292820",
            borderRadius: "30px",
            padding: "11px 16px",
            fontSize: "12px",
            fontWeight: 800,
            whiteSpace: "nowrap",
          }}
        >
          TRACK ORDER ↗
        </Link>

        <a
          href={whatsappChannel}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            textDecoration: "none",
            color: "#29251e",
            border: "1px solid rgba(41,37,30,0.25)",
            borderRadius: "30px",
            padding: "11px 15px",
            fontSize: "12px",
            fontWeight: 600,
            whiteSpace: "nowrap",
          }}
        >
          WhatsApp Channel ↗
        </a>
      </header>

      <div style={{ textAlign: "center", padding: "30px 0 20px" }}>
        <img
          src="/datapapa-logo.jpg"
          alt="DATAPAPA Logo"
          style={{
            width: "clamp(100px, 22vw, 150px)",
            height: "100px",
            objectFit: "contain",
            display: "block",
            margin: "0 auto 8px",
          }}
        />

        <h2
          style={{
            margin: 0,
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontSize: "27px",
            fontWeight: 700,
            letterSpacing: "4px",
            color: "#292820",
          }}
        >
          DATAPAPA
        </h2>
      </div>

      <section
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px 0 45px",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "650px",
            boxSizing: "border-box",
            background: "#ffffff",
            borderRadius: "24px",
            padding: "clamp(28px, 6vw, 54px)",
            textAlign: "center",
            boxShadow: "0 18px 55px rgba(77, 57, 24, 0.13)",
          }}
        >
          <h1
            style={{
              fontFamily: "Georgia, 'Times New Roman', serif",
              fontSize: "clamp(25px, 5vw, 34px)",
              lineHeight: 1.35,
              fontWeight: 500,
              fontStyle: "italic",
              margin: "0 0 18px",
              color: "#292820",
            }}
          >
            Data Made{" "}
            <span style={{ color: "#B58A42" }}>Affordable.</span>
          </h1>

          <p
            style={{
              color: "#77716a",
              fontSize: "15px",
              lineHeight: 1.8,
              maxWidth: "440px",
              margin: "0 auto 30px",
            }}
          >
            Get affordable data bundles on MTN, Telecel and AirtelTigo.
            Simple, convenient and reliable.
          </p>

          <Link
            href="/checkout"
            style={{
              display: "block",
              width: "100%",
              boxSizing: "border-box",
              padding: "17px 20px",
              borderRadius: "12px",
              background: "linear-gradient(120deg, #C69A4B, #A8792D)",
              color: "#ffffff",
              fontWeight: 800,
              fontSize: "16px",
              letterSpacing: "1px",
              textDecoration: "none",
              boxShadow: "0 7px 18px rgba(166, 119, 45, 0.22)",
            }}
          >
            BUY DATA →
          </Link>

          <p
            style={{
              fontSize: "12px",
              color: "#99918a",
              margin: "12px 0 25px",
            }}
          >
            Buy as a guest. No account required.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
              gap: "12px",
            }}
          >
            <Link
              href="/signup"
              style={{
                padding: "14px 10px",
                borderRadius: "11px",
                background: "#292820",
                color: "#ffffff",
                textDecoration: "none",
                fontSize: "13px",
                fontWeight: 700,
              }}
            >
              CREATE ACCOUNT
            </Link>

            <Link
              href="/login"
              style={{
                padding: "14px 10px",
                borderRadius: "11px",
                background: "#ffffff",
                border: "1px solid #292820",
                color: "#292820",
                textDecoration: "none",
                fontSize: "13px",
                fontWeight: 700,
              }}
            >
              LOGIN
            </Link>
          </div>

          <div
            style={{
              marginTop: "30px",
              paddingTop: "22px",
              borderTop: "1px solid #eeeae3",
            }}
          >
            <p
              style={{
                fontSize: "10px",
                fontWeight: 700,
                letterSpacing: "1.5px",
                color: "#a39a8d",
                margin: "0 0 14px",
              }}
            >
              AVAILABLE NETWORKS
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                flexWrap: "wrap",
                gap: "10px",
              }}
            >
              {[
                { name: "MTN", color: "#E5B900" },
                { name: "Telecel", color: "#D94343" },
                { name: "AirtelTigo", color: "#2875B9" },
              ].map((network) => (
                <span
                  key={network.name}
                  style={{
                    padding: "8px 15px",
                    borderRadius: "20px",
                    background: "#f8f7f4",
                    color: network.color,
                    fontSize: "12px",
                    fontWeight: 700,
                  }}
                >
                  {network.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer
        style={{
          textAlign: "center",
          color: "#766b58",
          fontSize: "11px",
          padding: "10px 0",
        }}
      >
        © {new Date().getFullYear()} DATAPAPA. All rights reserved.
      </footer>
    </main>
  );
}
