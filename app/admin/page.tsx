
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const sections = [
  { id: "overview", label: "Overview", icon: "▦" },
  { id: "packages", label: "Data Packages", icon: "▤" },
  { id: "orders", label: "Orders", icon: "🛒" },
  { id: "customers", label: "Customers", icon: "♙" },
  { id: "announcements", label: "Announcements", icon: "📢" },
  { id: "settings", label: "Website Settings", icon: "⚙" },
];

export default function AdminPage() {
  const [active, setActive] = useState("overview");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function checkAdmin() {
      const { data: { session } } = await supabase.auth.getSession();

      if (!session) {
        window.location.href = "/login";
        return;
      }

      const { data, error } = await supabase
        .from("admin_users")
        .select("user_id, role")
        .eq("user_id", session.user.id)
        .maybeSingle();

      if (error || !data || data.role !== "admin") {
        setError(error?.message || "Administrator access denied.");
        setLoading(false);
        return;
      }

      setEmail(session.user.email || "");
      setLoading(false);
    }

    checkAdmin();
  }, []);

  async function logout() {
    await supabase.auth.signOut();
    window.location.href = "/login";
  }

  if (loading) {
    return <main style={{ padding: 40 }}>Checking administrator access...</main>;
  }

  if (error) {
    return <main style={{ padding: 40 }}>Access error: {error}</main>;
  }

  const current = sections.find((s) => s.id === active);

  return (
    <div style={{ minHeight: "100vh", background: "#f4f6fa", color: "#172033", fontFamily: "Arial, sans-serif" }}>
      <header style={{ background: "#111827", color: "white", padding: "18px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 23 }}>DATAPAPA</h2>
          <small style={{ color: "#cbd5e1" }}>Administration Centre</small>
        </div>
        <button onClick={logout} style={{ background: "#374151", color: "white", border: 0, padding: "11px 17px", borderRadius: 8 }}>
          Sign out
        </button>
      </header>

      <div style={{ display: "flex", minHeight: "calc(100vh - 75px)", flexWrap: "wrap" }}>
        <aside style={{ background: "#fff", width: 230, padding: 18, borderRight: "1px solid #e5e7eb" }}>
          <p style={{ color: "#64748b", fontSize: 12, fontWeight: "bold" }}>MAIN MENU</p>
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActive(section.id)}
              style={{
                display: "block",
                width: "100%",
                textAlign: "left",
                padding: "13px 12px",
                marginBottom: 6,
                border: 0,
                borderRadius: 8,
                background: active === section.id ? "#fff3c4" : "transparent",
                color: "#172033",
                fontWeight: active === section.id ? "bold" : "normal",
                cursor: "pointer",
              }}
            >
              {section.icon} &nbsp; {section.label}
            </button>
          ))}
        </aside>

        <main style={{ flex: 1, minWidth: 280, padding: 26 }}>
          <p style={{ color: "#64748b", fontSize: 13 }}>DATAPAPA / {current?.label}</p>
          <h1 style={{ fontSize: 27, marginBottom: 8 }}>{current?.label}</h1>
          <p style={{ color: "#64748b", marginBottom: 28 }}>
            Welcome back, Administrator.
          </p>

          {active === "overview" && (
            <>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))", gap: 16 }}>
                {[
                  ["Total Orders", "—"],
                  ["Total Revenue", "GH₵ —"],
                  ["Customers", "—"],
                  ["Pending Orders", "—"],
                ].map(([label, value]) => (
                  <div key={label} style={{ background: "white", padding: 22, borderRadius: 12, border: "1px solid #e5e7eb" }}>
                    <p style={{ color: "#64748b", fontSize: 13 }}>{label}</p>
                    <h2 style={{ fontSize: 27, margin: "12px 0 0" }}>{value}</h2>
                  </div>
                ))}
              </div>

              <div style={{ background: "white", padding: 22, borderRadius: 12, marginTop: 24, border: "1px solid #e5e7eb" }}>
                <h3>Administrator Account</h3>
                <p style={{ color: "#64748b", marginTop: 10 }}>{email}</p>
                <p style={{ color: "#15803d", marginTop: 8 }}>Administrator access confirmed</p>
              </div>
            </>
          )}

          {active !== "overview" && (
            <div style={{ background: "white", padding: 25, borderRadius: 12, border: "1px solid #e5e7eb" }}>
              <h3>{current?.label}</h3>
              <p style={{ color: "#64748b", marginTop: 12 }}>
                This management module is being prepared. Its database functions will be connected next.
              </p>
            </div>
          )}

          <footer style={{ marginTop: 45, color: "#94a3b8", fontSize: 12 }}>
            DATAPAPA Administration Centre
          </footer>
        </main>
      </div>
    </div>
  );
}
