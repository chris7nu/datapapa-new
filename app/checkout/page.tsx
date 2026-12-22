 
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Package = {
  id: string;
  network: string;
  bundle_gb: number;
  price: number;
  is_active: boolean;
};

type Tab = "home" | "orders" | "wallet" | "profile";

const networks = [
  { name: "MTN", label: "MTN", color: "#F5C400", text: "#171717" },
  { name: "AT", label: "AirtelTigo", color: "#1976D2", text: "#ffffff" },
  { name: "Telecel", label: "Telecel", color: "#E52435", text: "#ffffff" },
];

const navItems: {
  id: Tab | "buy";
  label: string;
  symbol: string;
}[] = [
  { id: "home", label: "Home", symbol: "⌂" },
  { id: "buy", label: "Buy", symbol: "⌁" },
  { id: "orders", label: "Orders", symbol: "▣" },
  { id: "wallet", label: "Wallet", symbol: "▤" },
  { id: "profile", label: "Profile", symbol: "♙" },
];

export default function CheckoutPage() {
  const router = useRouter();

  const [packages, setPackages] = useState<Package[]>([]);
  const [network, setNetwork] = useState("MTN");
  const [bundleId, setBundleId] = useState("");
  const [phone, setPhone] = useState("");
  const [step, setStep] = useState<"network" | "packages">("network");
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [message, setMessage] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    async function initialize() {
      const { data } = await supabase.auth.getSession();
      setIsLoggedIn(!!data.session?.user);

      const { data: packageData, error } = await supabase
        .from("packages")
        .select("id, network, bundle_gb, price, is_active")
        .eq("is_active", true)
        .order("bundle_gb", { ascending: true });

      if (error) {
        setMessage("Unable to load packages. Please refresh.");
      } else {
        setPackages(packageData || []);
      }

      setLoading(false);
    }

    initialize();
  }, []);

  const availablePackages = packages.filter(
    item => item.network.toLowerCase() === network.toLowerCase()
  );

  const selectedPackage = availablePackages.find(
    item => item.id === bundleId
  );

  const currentNetwork = networks.find(item => item.name === network);

  function changeNetwork(value: string) {
    setNetwork(value);
    setBundleId("");
    setPhone("");
    setMessage("");
    setStep("packages");
  }

  function goBack() {
    setStep("network");
    setBundleId("");
    setMessage("");
  }

  function openConfirmation(id: string) {
    setBundleId(id);
    setPhone("");
    setMessage("");
    setShowConfirm(true);
  }

 
async function proceedToPayment() {
  setMessage("");

  const cleanPhone = phone.replace(/[\s-]/g, "");

  if (!selectedPackage) {
    setMessage("Please select a data bundle.");
    return;
  }

  if (!/^(\+233|0)\d{9}$/.test(cleanPhone)) {
    setMessage("Please enter a valid Ghanaian phone number.");
    return;
  }

  setPaying(true);

  const { data: sessionData, error: sessionError } =
    await supabase.auth.getSession();

  if (sessionError) {
    setMessage("Unable to continue checkout. Please try again.");
    setPaying(false);
    return;
  }

  const user = sessionData.session?.user ?? null;

  const savedReferralCode = localStorage.getItem(
    "datapapa_referral_code"
  );

  const referralCode =
    savedReferralCode &&
    /^DP[A-Z0-9]{8}$/.test(savedReferralCode)
      ? savedReferralCode
      : null;

  const notificationToken = crypto.randomUUID();

  const { error } = await supabase.from("orders").insert({
    user_id: user?.id || null,
    customer_name: null,
    phone: cleanPhone,
    network: selectedPackage.network,
    bundle_gb: selectedPackage.bundle_gb,
    amount: selectedPackage.price,
    payment_status: "pending",
    delivery_status: "pending",
    payment_reference: null,
    referral_code: referralCode,
    notification_token: notificationToken,
  });

  if (error) {
    setMessage("We couldn't create your order: " + error.message);
    setPaying(false);
    return;
  }

  try {
    await fetch("/api/order-created", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ notificationToken }),
    });
  } catch (notificationError) {
    console.error(
      "Order notification request failed:",
      notificationError
    );
  }

  const paymentUrl =
    `https://www.usexharp.io/pay/datapapa-${selectedPackage.bundle_gb}`;

  window.location.assign(paymentUrl);
}

  const pageBackground =
    step === "network" ? "#F4F5F7" : "#080F2D";

  return (
    <main
      style={{
        minHeight: "100vh",
        background: pageBackground,
        color: step === "network" ? "#17191F" : "#FFFFFF",
        fontFamily: "Arial, Helvetica, sans-serif",
        padding: "20px 18px 120px",
        boxSizing: "border-box",
        transition: "background 0.25s ease",
      }}
    >
      <style>{`
        * { box-sizing: border-box; }
        button, input { font: inherit; }
        button { cursor: pointer; }
        .dp-checkout-nav {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 100;
          background: #111a2d;
          border-top: 1px solid rgba(255,255,255,.1);
          padding: 9px 5px calc(9px + env(safe-area-inset-bottom));
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          box-shadow: 0 -5px 20px rgba(0,0,0,.12);
        }
        .dp-checkout-nav button {
          border: 0;
          background: transparent;
          color: #aeb8ca;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          padding: 5px 1px;
          font-size: 11px;
        }
        .dp-checkout-nav button.active { color: #e7c77f; }
        .dp-checkout-nav .symbol { font-size: 23px; line-height: 25px; }
        @media (max-width: 430px) {
          .dp-checkout-nav button { font-size: 10px; }
        }
      `}</style>

      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        {/* HEADER */}
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            marginBottom: 30,
          }}
        >
          <div>
            <div
              style={{
                fontSize: 23,
                fontWeight: 900,
                letterSpacing: "-1px",
                color: step === "network" ? "#17191F" : "#FFFFFF",
              }}
            >
              DATA<span style={{ color: "#D6A900" }}>PAPA</span>
            </div>
            <div
              style={{
                fontSize: 10,
                letterSpacing: 2,
                fontWeight: 800,
                color: step === "network" ? "#A18436" : "#C8A84E",
              }}
            >
              DATA MADE AFFORDABLE
            </div>
          </div>

          <button
            onClick={() => router.push(isLoggedIn ? "/account" : "/")}
            style={{
              border: "1px solid",
              borderColor: step === "network" ? "#dedbd4" : "#34405f",
              borderRadius: 30,
              background: step === "network" ? "white" : "#172147",
              color: step === "network" ? "#17191F" : "white",
              padding: "11px 16px",
              fontSize: 13,
              fontWeight: 800,
            }}
          >
            ← Back
          </button>
        </header>

        {/* NETWORK SELECTION */}
        {step === "network" && (
          <section>
            <div style={{ textAlign: "center", marginBottom: 45 }}>
              <p
                style={{
                  color: "#9B812E",
                  fontSize: 12,
                  fontWeight: 800,
                  letterSpacing: 3,
                  marginBottom: 20,
                }}
              >
                DATAPAPA DATA STORE
              </p>

              <h1
                style={{
                  fontSize: "clamp(32px, 7vw, 48px)",
                  letterSpacing: "-1.5px",
                  margin: "0 0 15px",
                }}
              >
                Choose Your Network
              </h1>

              <p
                style={{
                  color: "#777D88",
                  fontSize: 16,
                  lineHeight: 1.7,
                  maxWidth: 500,
                  margin: "0 auto",
                }}
              >
                Select your preferred network to explore available data
                bundles.
              </p>
            </div>

            <div style={{ display: "grid", gap: 16 }}>
              {networks.map(item => (
                <button
                  key={item.name}
                  onClick={() => changeNetwork(item.name)}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    padding: "27px 30px",
                    minHeight: 145,
                    border: "none",
                    borderRadius: 23,
                    background: item.color,
                    color: item.text,
                    boxShadow: "0 10px 25px rgba(0,0,0,0.07)",
                  }}
                >
                  <span
                    style={{
                      display: "block",
                      fontSize: 27,
                      fontWeight: 900,
                      marginBottom: 16,
                    }}
                  >
                    {item.label}
                  </span>

                  <span style={{ fontSize: 15, fontWeight: 700 }}>
                    Explore {item.label} bundles →
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* PACKAGE SELECTION */}
        {step === "packages" && (
          <section>
            <button
              onClick={goBack}
              style={{
                border: "none",
                borderRadius: 30,
                background: "#F5C400",
                color: "#171717",
                padding: "13px 22px",
                fontWeight: 800,
                fontSize: 14,
                marginBottom: 35,
              }}
            >
              ← Back to all networks
            </button>

            <div style={{ marginBottom: 42 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 12,
                  flexWrap: "wrap",
                  marginBottom: 20,
                }}
              >
                <p
                  style={{
                    fontSize: 12,
                    letterSpacing: 3,
                    fontWeight: 800,
                    color: "#D4D9E9",
                    margin: 0,
                  }}
                >
                  PICK YOUR PACKAGE
                </p>

                <span
                  style={{
                    padding: "10px 17px",
                    borderRadius: 30,
                    background: "#172147",
                    color: "#FFFFFF",
                    fontSize: 12,
                    fontWeight: 800,
                    border: "1px solid #29345F",
                  }}
                >
                  <span style={{ color: "#35C58B" }}>●</span>{" "}
                  {currentNetwork?.label.toUpperCase()} DATA
                </span>
              </div>

              <h1
                style={{
                  fontSize: "clamp(34px, 7vw, 48px)",
                  letterSpacing: "-1.5px",
                  margin: "0 0 13px",
                }}
              >
                Buy data bundles
              </h1>

              <p
                style={{
                  color: "#B9C2DC",
                  fontSize: 16,
                  lineHeight: 1.6,
                  margin: 0,
                }}
              >
                Choose a package and continue to its fixed-amount
                payment page.
              </p>
            </div>

            {loading ? (
              <p style={{ color: "#D4D9E9" }}>Loading packages...</p>
            ) : availablePackages.length === 0 ? (
              <div
                style={{
                  background: "#151F43",
                  padding: 25,
                  borderRadius: 18,
                  color: "#D4D9E9",
                }}
              >
                No active bundles are available for this network.
              </div>
            ) : (
              <div style={{ display: "grid", gap: 20 }}>
                {availablePackages.map(item => (
                  <div
                    key={item.id}
                    style={{
                      background: "#151F43",
                      border: "1px solid #2A365F",
                      borderRadius: 24,
                      padding: 25,
                      boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 10,
                        marginBottom: 27,
                      }}
                    >
                      <span
                        style={{
                          background: "#27345F",
                          color: "#F5C400",
                          borderRadius: 25,
                          padding: "8px 17px",
                          fontSize: 12,
                          fontWeight: 800,
                        }}
                      >
                        {currentNetwork?.label}
                      </span>

                      <span
                        style={{
                          color: "#62D5A5",
                          fontSize: 13,
                          fontWeight: 700,
                        }}
                      >
                        ● Available
                      </span>
                    </div>

                    <h2
                      style={{
                        fontSize: 43,
                        letterSpacing: "-1.5px",
                        margin: "0 0 14px",
                      }}
                    >
                      {item.bundle_gb}GB
                    </h2>

                    <p
                      style={{
                        color: "#B9C2DC",
                        fontSize: 14,
                        lineHeight: 1.6,
                        margin: "0 0 30px",
                      }}
                    >
                      Delivery after payment confirmation
                    </p>

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 12,
                        flexWrap: "wrap",
                      }}
                    >
                      <strong
                        style={{
                          fontSize: "clamp(23px, 5vw, 31px)",
                          color: "#F5C400",
                        }}
                      >
                        GH₵{Number(item.price).toFixed(2)}
                      </strong>

                      <button
                        onClick={() => openConfirmation(item.id)}
                        style={{
                          border: "none",
                          borderRadius: 40,
                          background: "#F5C400",
                          color: "#171717",
                          padding: "16px 25px",
                          fontSize: 15,
                          fontWeight: 900,
                        }}
                      >
                        Buy now →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {message && !showConfirm && (
          <p style={{ color: "#D9534F", marginTop: 15 }}>{message}</p>
        )}

        <footer
          style={{
            textAlign: "center",
            marginTop: 55,
            color: step === "network" ? "#8B9099" : "#8994B2",
            fontSize: 12,
          }}
        >
          © {new Date().getFullYear()} DATAPAPA. All rights reserved.
        </footer>
      </div>

      {/* CONFIRMATION MODAL */}
      {showConfirm && selectedPackage && (
        <div
          onClick={() => !paying && setShowConfirm(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            background: "rgba(3, 7, 25, 0.78)",
            backdropFilter: "blur(7px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 16,
            overflowY: "auto",
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: 570,
              maxHeight: "92vh",
              overflowY: "auto",
              background: "#FFFFFF",
              color: "#17191F",
              borderRadius: 25,
              padding: "30px 25px",
              position: "relative",
              boxShadow: "0 25px 80px rgba(0,0,0,0.3)",
            }}
          >
            <button
              onClick={() => setShowConfirm(false)}
              disabled={paying}
              style={{
                position: "absolute",
                top: 18,
                right: 18,
                border: "none",
                borderRadius: "50%",
                width: 38,
                height: 38,
                background: "#F1F2F4",
                color: "#555",
                fontSize: 22,
              }}
            >
              ×
            </button>

            <div style={{ textAlign: "center", paddingTop: 8 }}>
              <div
                style={{
                  width: 62,
                  height: 62,
                  borderRadius: 18,
                  background: "#FFF7D9",
                  color: "#9C7B12",
                  display: "grid",
                  placeItems: "center",
                  fontSize: 34,
                  fontWeight: 900,
                  margin: "0 auto 20px",
                }}
              >
                ✓
              </div>

              <p
                style={{
                  color: "#9A811F",
                  fontSize: 11,
                  fontWeight: 900,
                  letterSpacing: 3,
                  marginBottom: 12,
                }}
              >
                YOUR SELECTION
              </p>

              <h2
                style={{
                  fontSize: "clamp(24px, 5vw, 32px)",
                  margin: "0 0 28px",
                }}
              >
                Confirm your package
              </h2>
            </div>

            <div
              style={{
                background: "#FAFAF7",
                border: "1px solid #EAEAE4",
                borderRadius: 17,
                padding: 20,
                marginBottom: 25,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 12,
                  flexWrap: "wrap",
                  paddingBottom: 18,
                  borderBottom: "1px solid #E8E8E2",
                }}
              >
                <span style={{ color: "#858585", fontSize: 14 }}>
                  Data package
                </span>

                <strong style={{ fontSize: 15 }}>
                  {selectedPackage.bundle_gb}GB{" "}
                  {currentNetwork?.label} Data Bundle
                </strong>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 10,
                  flexWrap: "wrap",
                  paddingTop: 18,
                }}
              >
                <span style={{ color: "#858585", fontSize: 14 }}>
                  Fixed payment amount
                </span>

                <strong
                  style={{
                    fontSize: "clamp(24px, 5vw, 34px)",
                    color: "#987A12",
                  }}
                >
                  GH₵{Number(selectedPackage.price).toFixed(2)}
                </strong>
              </div>
            </div>

            <label
              style={{
                display: "block",
                fontSize: 15,
                fontWeight: 800,
                marginBottom: 10,
              }}
            >
              Phone number to receive data
            </label>

            <input
              type="tel"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              placeholder="e.g. 024 123 4567"
              disabled={paying}
              style={{
                width: "100%",
                padding: "17px 16px",
                border: "1px solid #DDDEE2",
                borderRadius: 13,
                outline: "none",
                fontSize: 17,
                fontWeight: 600,
                color: "#17191F",
                background: "#FFFFFF",
              }}
            />

            <p
              style={{
                color: "#999",
                fontSize: 12,
                lineHeight: 1.5,
                margin: "9px 0 20px",
              }}
            >
              Enter the Ghanaian number that should receive this bundle.
            </p>

            {message && (
              <p
                style={{
                  color: "#B42332",
                  background: "#FEEBEC",
                  borderRadius: 10,
                  padding: 12,
                  fontSize: 13,
                  overflowWrap: "anywhere",
                  marginBottom: 18,
                }}
              >
                {message}
              </p>
            )}

            <p
              style={{
                color: "#858585",
                textAlign: "center",
                fontSize: 13,
                lineHeight: 1.6,
                marginBottom: 22,
              }}
            >
              Your payment page is set for this package. You will not need
              to enter the amount.
            </p>

            <button
              onClick={proceedToPayment}
              disabled={paying}
              style={{
                width: "100%",
                border: "none",
                borderRadius: 13,
                padding: 19,
                background: "#F5C400",
                color: "#171717",
                fontSize: 15,
                fontWeight: 900,
                opacity: paying ? 0.7 : 1,
              }}
            >
              {paying ? "PREPARING PAYMENT..." : "CONTINUE TO PAYMENT  ↗"}
            </button>
          </div>
        </div>
      )}

      {/* REGISTERED CUSTOMER BOTTOM NAVIGATION */}
      {isLoggedIn && (
        <nav className="dp-checkout-nav">
          {navItems.map(item => (
            <button
              key={item.id}
              className={item.id === "buy" ? "active" : ""}
              onClick={() => {
                if (item.id === "buy") {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                } else {
                  router.push(
                    item.id === "home"
                      ? "/account"
                      : `/account?tab=${item.id}`
                  );
                }
              }}
            >
              <span className="symbol">{item.symbol}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      )}
    </main>
  );
}
