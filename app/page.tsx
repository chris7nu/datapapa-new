 
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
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

export default function Home() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPackages() {
      const { data } = await supabase
        .from("packages")
        .select("id, network, bundle_gb, price, is_active")
        .eq("is_active", true)
        .order("bundle_gb", { ascending: true });

      setPackages(data || []);
      setLoading(false);
    }

    loadPackages();
  }, []);

  return (
    <main style={{ fontFamily: "Arial, sans-serif", color: "#172033", background: "#f7f8fc", minHeight: "100vh" }}>
      <header style={{ background: "#101827", color: "white", padding: "20px 6%", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 15 }}>
        <h2 style={{ margin: 0, fontSize: 25 }}>DATAPAPA</h2>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Link href="/login" style={{ color: "white", textDecoration: "none", padding: "10px 15px" }}>Login</Link>
          <Link href="/signup" style={{ background: "#f4c400", color: "#111827", textDecoration: "none", padding: "11px 16px", borderRadius: 8, fontWeight: "bold" }}>Create Account</Link>
        </div>
      </header>

      <section style={{ textAlign: "center", padding: "65px 20px 45px" }}>
        <p style={{ color: "#b58a00", fontWeight: "bold", letterSpacing: 2 }}>WELCOME TO DATAPAPA</p>
        <h1 style={{ fontSize: "clamp(36px, 7vw, 58px)", margin: "12px 0", color: "#101827" }}>Data Made Affordable</h1>
        <p style={{ color: "#667085", fontSize: 17, maxWidth: 550, margin: "0 auto 25px" }}>
          Get affordable data bundles with a simple and convenient ordering experience.
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
          <Link href="/signup" style={{ background: "#f4c400", color: "#111827", padding: "14px 23px", borderRadius: 9, textDecoration: "none", fontWeight: "bold" }}>Create Account</Link>
          <Link href="/checkout" style={{ background: "#101827", color: "white", padding: "14px 23px", borderRadius: 9, textDecoration: "none", fontWeight: "bold" }}>Buy as Guest</Link>
        </div>
        <p style={{ marginTop: 17, color: "#667085" }}>
          Already have an account? <Link href="/login" style={{ color: "#111827", fontWeight: "bold" }}>Login here</Link>
        </p>
      </section>

      <section style={{ padding: "25px 6% 60px", maxWidth: 1100, margin: "auto" }}>
        <h2 style={{ textAlign: "center", marginBottom: 25 }}>Choose Your Network</h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 15 }}>
          {networks.map((network) => (
            <div key={network.name} style={{ background: "white", padding: 22, borderRadius: 13, textAlign: "center", boxShadow: "0 3px 12px #0000000c" }}>
              <span style={{ display: "inline-block", width: 13, height: 13, borderRadius: "50%", background: network.color, marginRight: 8 }} />
              <strong>{network.name === "AT" ? "AirtelTigo" : network.name}</strong>
            </div>
          ))}
        </div>

        <h2 style={{ textAlign: "center", margin: "45px 0 25px" }}>Available Data Bundles</h2>

        {loading ? (
          <p style={{ textAlign: "center" }}>Loading available bundles...</p>
        ) : packages.length === 0 ? (
          <p style={{ textAlign: "center" }}>No active bundles available at the moment.</p>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 }}>
            {packages.map((item) => (
              <div key={item.id} style={{ background: "white", borderRadius: 13, padding: 20, boxShadow: "0 3px 12px #0000000c", textAlign: "center" }}>
                <p style={{ color: "#667085", margin: "0 0 8px" }}>{item.network === "AT" ? "AirtelTigo" : item.network}</p>
                <h2 style={{ fontSize: 32, margin: "5px 0" }}>{item.bundle_gb}GB</h2>
                <h3 style={{ fontSize: 23, margin: "8px 0 18px" }}>GH₵{Number(item.price).toFixed(2)}</h3>
                <Link href="/checkout" style={{ display: "block", background: "#101827", color: "white", padding: 12, borderRadius: 8, textDecoration: "none", fontWeight: "bold" }}>Buy Now</Link>
              </div>
            ))}
          </div>
        )}
      </section>

      <footer style={{ background: "#101827", color: "white", textAlign: "center", padding: 25 }}>
        <strong>DATAPAPA</strong>
        <p style={{ color: "#cbd5e1" }}>Data Made Affordable.</p>
        <p style={{ color: "#cbd5e1", fontSize: 13 }}>Affordable data. Convenient service.</p>
      </footer>
    </main>
  );
}
