"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AdminPage() {
  const [message, setMessage] = useState("Checking administrator access...");
  const [email, setEmail] = useState("");

  useEffect(() => {
    async function checkAdmin() {
      const { data: sessionData, error: sessionError } =
        await supabase.auth.getSession();

      const session = sessionData.session;

      if (sessionError || !session) {
        window.location.href = "/login";
        return;
      }

      const { data, error } = await supabase
        .from("admin_users")
        .select("user_id, role")
        .eq("user_id", session.user.id)
        .maybeSingle();

      if (error) {
        setMessage("Database error: " + error.message);
        return;
      }

      if (!data || data.role !== "admin") {
        setMessage("Administrator access not recognised.");
        return;
      }

      setEmail(session.user.email ?? "");
      setMessage("Welcome! Your administrator access is confirmed.");
    }

    checkAdmin();
  }, []);

  return (
    <main style={{ maxWidth: 900, margin: "50px auto", padding: 24 }}>
      <h1>DATAPAPA Admin Dashboard</h1>
      <p>{message}</p>
      {email && <p>Signed in as: {email}</p>}
    </main>
  );
}