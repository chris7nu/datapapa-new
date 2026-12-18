
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AdminPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("Checking access...");

  useEffect(() => {
    async function checkAdmin() {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        window.location.href = "/login";
        return;
      }

      const { data, error } = await supabase
        .from("admin_users")
        .select("role")
        .eq("user_id", user.id)
        .maybeSingle();

      if (error || !data) {
        setStatus("You do not have administrator access.");
        return;
      }

      setEmail(user.email || "");
      setStatus("Administrator access confirmed.");
    }

    checkAdmin();
  }, []);

  async function signOut() {
    await supabase.auth.signOut();
    window.location.href = "/login";
  }

  const sections = [
    "Manage Packages",
    "Manage Orders",
    "Manage Customers",
    "Website Content",
    "Announcements",
    "Site Settings"
  ];

  return (
    <main style={{
      maxWidth: 1100,
      margin: "auto",
      padding: 25,
      fontFamily: "Arial"
    }}>
      <header style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <h2>DATAPAPA ADMIN</h2>
        <button onClick={signOut}>Sign out</button>
      </header>

      <h1 style={{ marginTop: 45 }}>Dashboard</h1>
      <p>{status}</p>

      {email && <p>Welcome, {email}</p>}

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
        gap: 16,
        marginTop: 30
      }}>
        {sections.map(section => (
          <div key={section} style={{
            background: "white",
            padding: 25,
            border: "1px solid #eee",
            borderRadius: 15
          }}>
            <h3>{section}</h3>
            <p style={{color:"#777"}}>
              Management section
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}
