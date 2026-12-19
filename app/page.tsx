 
import Link from "next/link";

const whatsappChannel =
  "https://whatsapp.com/channel/0029Vb6PlWg42DcXKDBL1a0D";

export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#f5f6f8",
      color: "#17191f",
      fontFamily: "Arial, Helvetica, sans-serif"
    }}>

      {/* HEADER */}
      <header style={{
        background: "#ffffff",
        padding: "15px 6%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 15,
        borderBottom: "1px solid #eeeeee"
      }}>
        <Link href="/" style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          textDecoration: "none",
          color: "#17191f"
        }}>
          <img
            src="/datapapa-logo.jpg"
            alt="DATAPAPA logo"
            style={{
              width: 65,
              height: 55,
              objectFit: "contain"
            }}
          />
          <strong style={{
            fontSize: 24,
            fontWeight: 900,
            letterSpacing: -1
          }}>
            DATA<span style={{ color: "#e5aa00" }}>PAPA</span>
          </strong>
        </Link>

        <a
          href={whatsappChannel}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            background: "#f5c400",
            color: "#17191f",
            textDecoration: "none",
            padding: "13px 19px",
            borderRadius: 9,
            fontWeight: "bold",
            fontSize: 13
          }}
        >
          Join our WhatsApp channel ↗
        </a>
      </header>

      {/* HERO */}
      <section style={{
        padding: "65px 20px 55px",
        display: "flex",
        justifyContent: "center"
      }}>
        <div style={{
          width: "100%",
          maxWidth: 680,
          background: "#ffffff",
          borderRadius: 22,
          padding: "48px 35px",
          textAlign: "center",
          boxShadow: "0 12px 40px rgba(16,24,39,0.06)"
        }}>

          <p style={{
            color: "#a47c00",
            fontWeight: "bold",
            fontSize: 12,
            letterSpacing: 3,
            marginBottom: 18
          }}>
            AFFORDABLE DATA. CONVENIENT SERVICE.
          </p>

          <h1 style={{
            fontSize: "clamp(35px, 7vw, 49px)",
            lineHeight: 1.15,
            letterSpacing: -1.8,
            margin: "0 0 18px",
            fontWeight: 800,
            color: "#17191f"
          }}>
            Data Made
            <br />
            <span style={{ color: "#d6a400" }}>
              Affordable.
            </span>
          </h1>

          <p style={{
            maxWidth: 450,
            margin: "0 auto 32px",
            color: "#737987",
            fontSize: 15,
            lineHeight: 1.8
          }}>
            Get affordable data bundles on MTN, Telecel
            and AirtelTigo with a simple and convenient
            ordering experience.
          </p>

          {/* BUY DATA */}
          <Link href="/checkout" style={{
            display: "block",
            background: "#f5c400",
            color: "#17191f",
            padding: "19px 20px",
            borderRadius: 11,
            fontWeight: 900,
            fontSize: 18,
            letterSpacing: 1,
            textDecoration: "none",
            boxShadow: "0 5px 14px rgba(213,166,0,0.20)"
          }}>
            BUY DATA　 →
          </Link>

          <p style={{
            color: "#9298a3",
            fontSize: 12,
            margin: "12px 0 27px"
          }}>
            Buy as a guest. No account required.
          </p>

          {/* ACCOUNT BUTTONS */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 12
          }}>
            <Link href="/signup" style={{
              background: "#17191f",
              color: "#ffffff",
              padding: "16px 8px",
              borderRadius: 9,
              textDecoration: "none",
              fontWeight: "bold",
              fontSize: 13
            }}>
              CREATE ACCOUNT
            </Link>

            <Link href="/login" style={{
              background: "#ffffff",
              color: "#17191f",
              padding: "15px 8px",
              border: "1px solid #d9dce2",
              borderRadius: 9,
              textDecoration: "none",
              fontWeight: "bold",
              fontSize: 13
            }}>
              LOGIN
            </Link>
          </div>
        </div>
      </section>

      {/* NETWORKS */}
      <section style={{
        background: "#ffffff",
        padding: "30px 20px",
        textAlign: "center"
      }}>
        <p style={{
          color: "#858b96",
          fontSize: 11,
          fontWeight: "bold",
          letterSpacing: 2,
          marginBottom: 22
        }}>
          NETWORKS WE SUPPORT
        </p>

        <div style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 35
        }}>
          <strong style={{ color: "#222222" }}>MTN</strong>
          <strong style={{ color: "#e53935" }}>Telecel</strong>
          <strong style={{ color: "#1976d2" }}>AirtelTigo</strong>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        background: "#17191f",
        color: "#ffffff",
        textAlign: "center",
        padding: "24px 15px",
        fontSize: 12
      }}>
        <span style={{ color: "#f5c400", fontWeight: "bold" }}>
          DATAPAPA
        </span>
        <p style={{ color: "#aeb4bf", marginBottom: 0 }}>
          © {new Date().getFullYear()} DATAPAPA. All rights reserved.
        </p>
      </footer>

    </main>
  );
}
