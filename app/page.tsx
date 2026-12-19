 "use client";

import Link from "next/link";

const networks = [
  { name: "MTN", color: "#f4c400" },
  { name: "Telecel", color: "#e53935" },
  { name: "AirtelTigo", color: "#1976d2" },
];

export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#f7f8fc",
      color: "#172033",
      fontFamily: "Arial, Helvetica, sans-serif"
    }}>
      <header className="header">
        <Link href="/" style={{
          textDecoration: "none",
          color: "#ffffff",
          fontSize: 29,
          fontWeight: 900,
          letterSpacing: 2
        }}>
          DATA<span style={{ color: "#f4c400" }}>PAPA</span>
        </Link>

        <span style={{
          color: "#cbd5e1",
          fontSize: 11,
          letterSpacing: 2
        }}>
          DATA MADE AFFORDABLE
        </span>
      </header>

      <section className="hero">
        <div style={{ maxWidth: 650, width: "100%" }}>
          <p style={{
            color: "#f4c400",
            fontWeight: "bold",
            fontSize: 12,
            letterSpacing: 3,
            marginBottom: 22
          }}>
            WELCOME TO DATAPAPA
          </p>

          <h1 style={{
            fontSize: "clamp(38px, 5vw, 54px)",
            lineHeight: 1.18,
            letterSpacing: "-1.5px",
            margin: "0 0 20px",
            color: "#ffffff",
            fontWeight: 800
          }}>
            Data Made
            <br />
            <span style={{
              color: "#f4c400",
              fontFamily: "Georgia, serif",
              fontWeight: 400,
              fontStyle: "italic"
            }}>
              Affordable.
            </span>
          </h1>

          <p style={{
            color: "#cbd5e1",
            fontSize: 15,
            lineHeight: 1.8,
            maxWidth: 490,
            marginBottom: 30
          }}>
            Stay connected without spending too much.
            Enjoy affordable data and a simple, convenient
            purchasing experience with DATAPAPA.
          </p>

          <Link href="/checkout" style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 15,
            width: "100%",
            maxWidth: 360,
            boxSizing: "border-box",
            padding: "18px 25px",
            borderRadius: 9,
            backgroundColor: "#f4c400",
            color: "#101827",
            textDecoration: "none",
            fontWeight: 900,
            fontSize: 18,
            letterSpacing: 1.5,
            boxShadow: "0 7px 22px #00000035"
          }}>
            BUY DATA <span style={{ fontSize: 23 }}>→</span>
          </Link>

          <p style={{
            color: "#aab4c5",
            fontSize: 12,
            marginTop: 10,
            marginBottom: 25
          }}>
            Buy as a guest. No account required.
          </p>

          <div className="account-buttons">
            <Link href="/signup" style={{
              backgroundColor: "#ffffff",
              color: "#101827",
              padding: "13px 20px",
              borderRadius: 8,
              fontWeight: "bold",
              fontSize: 14,
              textDecoration: "none",
              textAlign: "center"
            }}>
              CREATE ACCOUNT
            </Link>

            <Link href="/login" style={{
              backgroundColor: "transparent",
              color: "#ffffff",
              padding: "12px 25px",
              border: "1px solid #ffffff",
              borderRadius: 8,
              fontWeight: "bold",
              fontSize: 14,
              textDecoration: "none",
              textAlign: "center"
            }}>
              LOGIN
            </Link>
          </div>
        </div>
      </section>

      <section style={{
        background: "#ffffff",
        padding: "40px 20px",
        textAlign: "center"
      }}>
        <p style={{
          fontSize: 11,
          letterSpacing: 2,
          fontWeight: "bold",
          color: "#7b8494",
          marginBottom: 25
        }}>
          YOUR FAVOURITE NETWORKS
        </p>

        <div className="networks">
          {networks.map((network) => (
            <div key={network.name} style={{
              display: "flex",
              alignItems: "center",
              gap: 9,
              fontWeight: "bold",
              fontSize: 16,
              color: "#172033"
            }}>
              <span style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: network.color
              }} />
              {network.name}
            </div>
          ))}
        </div>
      </section>

      <section style={{
        padding: "42px 20px",
        textAlign: "center",
        background: "#f7f8fc"
      }}>
        <h2 style={{
          fontFamily: "Georgia, serif",
          fontSize: 25,
          color: "#101827",
          marginBottom: 10
        }}>
          Stay Connected. Spend Less.
        </h2>

        <p style={{
          color: "#667085",
          fontSize: 14
        }}>
          DATAPAPA makes staying connected easier.
        </p>
      </section>

      <footer style={{
        background: "#101827",
        color: "#ffffff",
        textAlign: "center",
        padding: "28px 15px"
      }}>
        <strong style={{
          fontSize: 21,
          letterSpacing: 2
        }}>
          DATA<span style={{ color: "#f4c400" }}>PAPA</span>
        </strong>

        <p style={{ color: "#cbd5e1", fontSize: 13 }}>
          Data Made Affordable.
        </p>

        <small style={{ color: "#8995a8", fontSize: 11 }}>
          © {new Date().getFullYear()} DATAPAPA. All rights reserved.
        </small>
      </footer>

      <style jsx>{`
        .header {
          background: #101827;
          min-height: 85px;
          padding: 15px 7%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          flex-wrap: wrap;
        }

        .hero {
          background:
            radial-gradient(circle at 85% 20%, #263750, transparent 40%),
            #101827;
          padding: 75px 9%;
          display: flex;
          justify-content: center;
        }

        .account-buttons {
          display: flex;
          gap: 13px;
          flex-wrap: wrap;
          align-items: center;
        }

        .networks {
          display: flex;
          justify-content: center;
          align-items: center;
          flex-wrap: wrap;
          gap: 45px;
        }

        @media (max-width: 480px) {
          .header {
            padding: 17px 6%;
            min-height: 75px;
          }

          .hero {
            padding: 55px 7% 60px;
          }

          .account-buttons {
            display: grid;
            grid-template-columns: 1fr 1fr;
          }

          .networks {
            gap: 23px;
          }
        }
      `}</style>
    </main>
  );
}
