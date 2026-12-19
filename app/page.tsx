 
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const networks = [
  { name: "MTN", color: "#f4c400", note: "Fast and reliable bundles" },
  { name: "Telecel", color: "#e53935", note: "Stay connected for less" },
  { name: "AT", color: "#1976d2", note: "Affordable data options" },
];

type Package = {
  id: string;
  network: string;
  bundle_gb: number;
  price: number;
  is_active: boolean;
};

export default function Home() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPackages() {
      const { data, error } = await supabase
        .from("packages")
        .select("id, network, bundle_gb, price, is_active")
        .eq("is_active", true)
        .order("bundle_gb", { ascending: true });

      if (error) {
        setError("Unable to load data packages. Please try again later.");
      } else {
        setPackages(data || []);
      }

      setLoading(false);
    }

    loadPackages();
  }, []);

  return (
    <main style={{ fontFamily: "Arial, sans-serif", color: "#171717" }}>
      <header style={{
        padding: "22px 6%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 15,
        background: "#fff",
        borderBottom: "1px solid #eee"
      }}>
        <h2>DATA<span style={{ color: "#d6a400" }}>PAPA</span></h2>
        <nav style={{ display: "flex", gap: 18 }}>
          <a href="#networks">Networks</a>
          <a href="#packages">Packages</a>
          <a href="/login">Admin</a>
        </nav>
      </header>

      <section style={{
        padding: "85px 7%",
        background: "#fff",
        minHeight: 350
      }}>
        <p style={{ color: "#a47b00", fontWeight: "bold" }}>
          YOUR DATA. YOUR WAY.
        </p>

        <h1 style={{
          fontSize: "clamp(42px, 7vw, 68px)",
          maxWidth: 700,
          margin: "15px 0"
        }}>
          Data Made <span style={{ color: "#d6a400" }}>Affordable.</span>
        </h1>

        <p style={{ color: "#666", fontSize: 18, lineHeight: 1.7 }}>
          Get connected with affordable data bundles from your
          preferred network. Simple ordering, clear prices and
          dependable service.
        </p>

        <a href="#networks" style={{
          display: "inline-block",
          background: "#171717",
          color: "white",
          padding: "15px 24px",
          borderRadius: 10,
          textDecoration: "none",
          marginTop: 15
        }}>
          Explore data bundles
        </a>
      </section>

      <section id="networks" style={{ padding: "45px 6%" }}>
        <h2>Choose your network</h2>
        <p style={{ color: "#777" }}>Select your preferred network.</p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
          gap: 16
        }}>
          {networks.map(network => (
            <a key={network.name} href={`#${network.name}`}
              style={{
                background: "white",
                border: "1px solid #eee",
                borderRadius: 16,
                padding: 22,
                textDecoration: "none",
                color: "#171717"
              }}>
              <span style={{
                display: "inline-block",
                width: 13,
                height: 13,
                borderRadius: "50%",
                background: network.color
              }} />
              <h3>{network.name === "AT" ? "AirtelTigo" : network.name}</h3>
              <p style={{ color: "#777" }}>{network.note}</p>
            </a>
          ))}
        </div>
      </section>

      <section id="packages" style={{ padding: "30px 6% 65px" }}>
        <h2>Available data bundles</h2>
        <p style={{ color: "#777" }}>
          Choose your preferred bundle at an affordable price.
        </p>

        {loading && <p>Loading available packages...</p>}

        {error && <p style={{ color: "#c62828" }}>{error}</p>}

        {!loading && !error && packages.length === 0 && (
          <p>No active packages are available at the moment.</p>
        )}

        {networks.map(network => {
          const networkPackages = packages.filter(
            item => item.network.toLowerCase() === network.name.toLowerCase()
          );

          if (networkPackages.length === 0) return null;

          return (
            <div key={network.name} id={network.name} style={{ marginTop: 35 }}>
              <h3 style={{
                borderLeft: `5px solid ${network.color}`,
                paddingLeft: 12
              }}>
                {network.name === "AT" ? "AirtelTigo" : network.name}
              </h3>

              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(145px,1fr))",
                gap: 14
              }}>
                {networkPackages.map(item => (
                  <div key={item.id} style={{
                    background: "white",
                    border: "1px solid #eee",
                    borderRadius: 16,
                    padding: 20
                  }}>
                    <p style={{ color: "#777" }}>DATA BUNDLE</p>

                    <h2 style={{ fontSize: 30, margin: "10px 0" }}>
                      {item.bundle_gb}GB
                    </h2>

                    <h3 style={{ fontSize: 21 }}>
                      GH₵ {Number(item.price).toFixed(2)}
                    </h3>

                    <a href="/login" style={{
                      display: "block",
                      background: "#171717",
                      color: "white",
                      padding: 12,
                      textAlign: "center",
                      borderRadius: 9,
                      textDecoration: "none",
                      marginTop: 15
                    }}>
                      Buy now
                    </a>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      <footer style={{
        background: "#171717",
        color: "white",
        padding: "35px 6%"
      }}>
        <h2>DATAPAPA</h2>
        <p>Data Made Affordable.</p>
        <p>Need help? Contact our official support channel.</p>
        <small>© {new Date().getFullYear()} DATAPAPA. All rights reserved.</small>
      </footer>
    </main>
  );
}
