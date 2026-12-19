 
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Package = {
  id: string;
  network: string;
  bundle_gb: number;
  price: number;
  is_active: boolean;
};

const networks = [
  { name: "MTN", color: "#f4c400" },
  { name: "Telecel", color: "#e53935" },
  { name: "AT", color: "#1976d2" },
];

export default function CheckoutPage() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [network, setNetwork] = useState("MTN");
  const [bundleId, setBundleId] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadPackages() {
      const { data, error } = await supabase
        .from("packages")
        .select("id, network, bundle_gb, price, is_active")
        .eq("is_active", true)
        .order("bundle_gb", { ascending: true });

      if (error) {
        setMessage("Unable to load packages. Please refresh.");
      } else {
        setPackages(data || []);
      }

      setLoading(false);
    }

    loadPackages();
  }, []);

  const availablePackages = packages.filter(
    item => item.network.toLowerCase() === network.toLowerCase()
  );

  const selectedPackage = availablePackages.find(
    item => item.id === bundleId
  );

  function changeNetwork(value: string) {
    setNetwork(value);
    setBundleId("");
    setMessage("");
  }

 
async function proceedToPayment() {
  setMessage("");

  const cleanPhone = phone.replace(/[\s-]/g, "");

  if (!selectedPackage) {
    setMessage("Please select a data bundle.");
    return;
  }

  if (!/^(\+233|0)\d{9}$/.test(cleanPhone)) {
    setMessage("Enter a valid Ghanaian phone number.");
    return;
  }

  setPaying(true);

  const { data: userData, error: userError } =
    await supabase.auth.getUser();

  if (userError) {
    setMessage("Unable to verify your account. Please try again.");
    setPaying(false);
    return;
  }

  const user = userData.user;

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
  });

  if (error) {
    setMessage("We couldn't create your order: " + error.message);
    setPaying(false);
    return;
  }

  const paymentUrl =
    `https://www.usexharp.io/pay/datapapa-${selectedPackage.bundle_gb}`;

  window.location.assign(paymentUrl);
}
 
  return (
    <main style={{
      minHeight: "100vh",
      background: "#f4f6fa",
      fontFamily: "Arial, sans-serif",
      color: "#171717",
      padding: "25px 16px"
    }}>
      <div style={{ maxWidth: 520, margin: "auto" }}>
        <header style={{
          background: "#fff",
          padding: 20,
          borderRadius: 14,
          marginBottom: 22,
          textAlign: "center"
        }}>
          <h2>DATA<span style={{ color: "#d6a400" }}>PAPA</span></h2>
          <p style={{ color: "#777" }}>Data Made Affordable.</p>
        </header>

        <section style={{
          background: "#fff",
          padding: 25,
          borderRadius: 16,
          border: "1px solid #eee"
        }}>
          <h1 style={{ fontSize: 27, marginBottom: 8 }}>
            Get your data
          </h1>

          <p style={{ color: "#777", marginBottom: 25 }}>
            Choose your network and preferred bundle.
          </p>

          <label style={{ fontWeight: "bold" }}>
            1. Select network
          </label>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: 9,
            margin: "12px 0 25px"
          }}>
            {networks.map(item => (
              <button
                key={item.name}
                onClick={() => changeNetwork(item.name)}
                style={{
                  padding: "15px 5px",
                  borderRadius: 10,
                  border: network === item.name
                    ? `2px solid ${item.color}`
                    : "1px solid #ddd",
                  background: network === item.name ? "#f9fafb" : "white",
                  fontWeight: "bold",
                  cursor: "pointer"
                }}
              >
                {item.name === "AT" ? "AirtelTigo" : item.name}
              </button>
            ))}
          </div>

          <label style={{ fontWeight: "bold" }}>
            2. Choose data bundle
          </label>

          {loading ? (
            <p>Loading packages...</p>
          ) : availablePackages.length === 0 ? (
            <p style={{ color: "#777", margin: "15px 0" }}>
              No active bundles are available for this network.
            </p>
          ) : (
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(2,1fr)",
              gap: 10,
              margin: "12px 0 25px"
            }}>
              {availablePackages.map(item => (
                <button
                  key={item.id}
                  onClick={() => setBundleId(item.id)}
                  style={{
                    padding: 15,
                    borderRadius: 10,
                    border: bundleId === item.id
                      ? "2px solid #171717"
                      : "1px solid #ddd",
                    background: bundleId === item.id ? "#fff8dc" : "white",
                    textAlign: "left",
                    cursor: "pointer"
                  }}
                >
                  <strong style={{ fontSize: 19 }}>
                    {item.bundle_gb}GB
                  </strong>
                  <p style={{ margin: "7px 0 0", color: "#555" }}>
                    GH₵ {Number(item.price).toFixed(2)}
                  </p>
                </button>
              ))}
            </div>
          )}

          <label style={{ fontWeight: "bold" }}>
            3. Recipient's phone number
          </label>

          <input
            type="tel"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            placeholder="e.g. 0241234567"
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: 15,
              border: "1px solid #ddd",
              borderRadius: 10,
              margin: "12px 0 22px",
              fontSize: 16
            }}
          />

          {selectedPackage && (
            <div style={{
              background: "#f4f6fa",
              padding: 16,
              borderRadius: 10,
              marginBottom: 20
            }}>
              <p style={{ color: "#777", fontSize: 13 }}>
                AMOUNT TO PAY
              </p>
              <h2 style={{ margin: "5px 0" }}>
                GH₵ {Number(selectedPackage.price).toFixed(2)}
              </h2>
              <p style={{ color: "#777", fontSize: 13 }}>
                {network === "AT" ? "AirtelTigo" : network} · {selectedPackage.bundle_gb}GB
              </p>
            </div>
          )}

          {message && (
            <p style={{
              color: "#b91c1c",
              background: "#fee2e2",
              padding: 12,
              borderRadius: 8,
              overflowWrap: "anywhere"
            }}>
              {message}
            </p>
          )}

          <button
            onClick={proceedToPayment}
            disabled={loading || paying || !selectedPackage}
            style={{
              width: "100%",
              padding: 17,
              background: "#171717",
              color: "white",
              border: 0,
              borderRadius: 10,
              fontSize: 16,
              fontWeight: "bold",
              cursor: "pointer",
              opacity: loading || paying || !selectedPackage ? 0.5 : 1
            }}
          >
            {paying ? "Preparing payment..." : "PAY NOW"}
          </button>

          <p style={{
            textAlign: "center",
            color: "#888",
            fontSize: 12,
            marginTop: 18
          }}>
            Secure and simple data ordering with DATAPAPA.
          </p>
        </section>
      </div>
    </main>
  );
}
