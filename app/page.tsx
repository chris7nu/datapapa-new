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

          Your connection matters. Let DATAPAPA keep you connected.
        </p>
      </section>

      <footer className="footer">
        <div className="footer-brand">DATAPAPA</div>
        <p>Data Made Affordable.</p>
        <small>© {new Date().getFullYear()} DATAPAPA. All rights reserved.</small>
      </footer>

      <style jsx>{`
        .site {
          min-height: 100vh;
          background: #ffffff;
          color: #172033;
          font-family: Arial, Helvetica, sans-serif;
        }

        .header {
          height: 82px;
          padding: 0 7%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #101827;
        }

        .logo {
          color: #ffffff;
          font-size: 25px;
          font-weight: 900;
          letter-spacing: 2px;
          text-decoration: none;
        }

        .logo span {
          color: #f4c400;
        }

        .logo small {
          display: block;
          font-size: 8px;
          letter-spacing: 3px;
          color: #aab4c5;
          margin-top: 4px;
        }

        .header-login {
          color: white;
          text-decoration: none;
          border: 1px solid #526071;
          padding: 10px 22px;
          border-radius: 7px;
          font-size: 14px;
        }

        .hero {
          min-height: 550px;
          padding: 65px 9%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 40px;
          background:
            radial-gradient(circle at 85% 30%, #26354b 0%, transparent 35%),
            linear-gradient(120deg, #101827, #18263b);
          color: white;
          overflow: hidden;
        }

        .hero-content {
          max-width: 570px;
          position: relative;
          z-index: 2;
        }

        .eyebrow {
          color: #f4c400;
          font-size: 12px;
          letter-spacing: 3px;
          font-weight: bold;
          margin-bottom: 25px;
        }

        .eyebrow span {
          display: inline-block;
          width: 22px;
          height: 2px;
          background: #f4c400;
          vertical-align: middle;
          margin-right: 8px;
        }

        h1 {
          font-size: clamp(48px, 7vw, 76px);
          line-height: 1.08;
          letter-spacing: -3px;
          margin: 0;
          font-weight: 800;
        }

        h1 em {
          font-family: Georgia, serif;
          font-weight: 400;
          font-style: italic;
          color: #f4c400;
          letter-spacing: -2px;
        }

        .description {
          max-width: 460px;
          color: #c4ccda;
          font-size: 16px;
          line-height: 1.8;
          margin: 25px 0 30px;
        }

        .buy-button {
          display: flex;
          width: 100%;
          max-width: 330px;
          box-sizing: border-box;
          justify-content: space-between;
          align-items: center;
          background: #f4c400;
          color: #101827;
          text-decoration: none;
          font-weight: 900;
          font-size: 17px;
          letter-spacing: 1.5px;
          padding: 19px 24px;
          border-radius: 9px;
          box-shadow: 0 10px 30px #00000035;
          transition: 0.2s;
        }

        .buy-button:hover {
          background: #ffda35;
          transform: translateY(-2px);
        }

        .buy-button span {
          font-size: 25px;
        }

        .guest-note {
          color: #aab4c5;
          font-size: 12px;
          margin: 12px 0 28px;
        }

        .account-options {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          font-size: 13px;
          color: #aab4c5;
        }

        .account-options a {
          color: white;
          font-weight: bold;
          text-decoration: none;
        }

        .account-options a:hover {
          color: #f4c400;
        }

        .separator {
          color: #657187;
        }

        .hero-decoration {
          position: relative;
          width: 390px;
          height: 350px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .circle {
          position: absolute;
          border: 1px solid #ffffff17;
          border-radius: 50%;
        }

        .circle-one {
          width: 340px;
          height: 340px;
        }

        .circle-two {
          width: 260px;
          height: 260px;
          border-color: #f4c40035;
        }

        .floating-card {
          position: relative;
          width: 265px;
          padding: 28px;
          background: linear-gradient(145deg, #ffffff, #e9edf4);
          border-radius: 17px;
          color: #101827;
          box-shadow: 0 25px 65px #00000055;
          transform: rotate(-5deg);
        }

        .signal-icon {
          width: 43px;
          height: 43px;
          display: grid;
          place-items: center;
          background: #f4c400;
          border-radius: 10px;
          font-size: 30px;
          font-weight: bold;
        }

        .floating-card p {
          font-size: 9px;
          font-weight: bold;
          letter-spacing: 2px;
          color: #7a8495;
          margin-top: 25px;
        }

        .floating-card h3 {
          font-size: 25px;
          line-height: 1.3;
          margin: 12px 0 22px;
        }

        .card-line {
          height: 3px;
          width: 55px;
          background: #f4c400;
          margin-bottom: 15px;
        }

        .floating-card small {
          font-size: 8px;
          color: #7a8495;
          letter-spacing: 1px;
        }

        .networks-section {
          padding: 45px 20px;
          text-align: center;
          background: #ffffff;
        }

        .network-heading {
          color: #8992a2;
          font-size: 11px;
          font-weight: bold;
          letter-spacing: 2px;
          margin-bottom: 25px;
        }

        .network-list {
          display: flex;
          justify-content: center;
          align-items: center;
          flex-wrap: wrap;
          gap: 45px;
        }

        .network-item {
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: bold;
          font-size: 17px;
          color: #253047;
        }

        .network-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
        }

        .bottom-message {
          background: #f5f7fa;
          padding: 45px 20px;
          text-align: center;
        }

        .bottom-message h2 {
          font-family: Georgia, serif;
          font-size: 27px;
          margin: 0 0 12px;
          color: #101827;
        }

        .bottom-message p {
          color: #737e90;
          font-size: 14px;
        }

        .footer {
          background: #101827;
          color: white;
          text-align: center;
          padding: 30px 15px;
        }

        .footer-brand {
          font-weight: 900;
          letter-spacing: 3px;
          font-size: 20px;
        }

        .footer p {
          color: #c4ccda;
          font-size: 13px;
        }

        .footer small {
          color: #8490a3;
          font-size: 11px;
        }

        @media (max-width: 800px) {
          .hero {
            padding: 65px 7%;
            min-height: auto;
          }

          .hero-decoration {
            display: none;
          }

          .hero-content {
            width: 100%;
          }
        }

        @media (max-width: 480px) {
          .header {
            height: 72px;
            padding: 0 5%;
          }

          .logo {
            font-size: 21px;
          }

          .hero {
            padding: 65px 7% 55px;
          }

          h1 {
            font-size: 51px;
            letter-spacing: -2px;
          }

          .description {
            font-size: 14px;
          }

          .buy-button {
            max-width: none;
          }

          .network-list {
            gap: 22px;
          }

          .network-item {
            font-size: 14px;
          }
        }
      `}</style>
    </main>
  );
}
