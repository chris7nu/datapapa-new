"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AdminPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("Checking access...");

  useEffect(() => {
    async function checkAdmin() {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        window.location.href = "/login";
        return;
      }

      const { data, error } = await supabase
        .from("admin_users")
        .select("user_id")
        .eq("user_id", user.id)
        .maybeSingle();

      if (error || !data) {
        setMessage("You do not have administrator access.");
        return;
      }

      setEmail(user.email ?? "");
      setMessage("Welcome to your DATAPAPA administration dashboard.");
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
