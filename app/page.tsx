 "use client";

import Link from "next/link";

const networks = [
  { name: "MTN", color: "#f4c400" },
  { name: "Telecel", color: "#e53935" },
  { name: "AirtelTigo", color: "#1976d2" },
];

export default function Home() {
  return (
    <main className="site">
      <header className="header">
        <Link href="/" className="logo">
          DATA<span>PAPA</span>
          <small>YOUR DATA. YOUR WAY.</small>
        </Link>

        <Link href="/login" className="header-login">
          Login
        </Link>
      </header>

      <section className="hero">
        <div className="hero-content">
          <div className="eyebrow">
            <span></span> WELCOME TO DATAPAPA
          </div>

          <h1>
            Data Made
            <br />
            <em>Affordable.</em>
          </h1>

          <p className="description">
            Stay connected without spending too much.
            Enjoy a simple, convenient and reliable way
            to purchase your data bundles.
          </p>

          <Link href="/checkout" className="buy-button">
            BUY DATA
            <span>→</span>
          </Link>

          <p className="guest-note">
            No account needed. Buy as a guest.
          </p>

          <div className="account-options">
            <span>New to DATAPAPA?</span>
            <Link href="/signup">Create Account</Link>
            <span className="separator">|</span>
            <Link href="/login">Login</Link>
          </div>
        </div>

        <div className="hero-decoration">
          <div className="circle circle-one"></div>
          <div className="circle circle-two"></div>

          <div className="floating-card">
            <div className="signal-icon">⌁</div>
            <p>STAY CONNECTED</p>
            <h3>More Data.<br />More Possibilities.</h3>
            <div className="card-line"></div>
            <small>DATAPAPA • DATA MADE AFFORDABLE</small>
          </div>
        </div>
      </section>

      <section className="networks-section">
        <p className="network-heading">
          YOUR FAVOURITE NETWORKS, ALL IN ONE PLACE
        </p>

        <div className="network-list">
          {networks.map((network) => (
            <div className="network-item" key={network.name}>
              <span
                className="network-dot"
                style={{ background: network.color }}
              ></span>
              {network.name}
            </div>
          ))}
        </div>
      </section>

      <section className="bottom-message">
        <h2>Simple. Convenient. Affordable.</h2>
        <p>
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
