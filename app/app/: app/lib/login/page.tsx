"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function signIn(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    setBusy(false);

    if (error) {
      setMessage(error.message);
    } else {
      window.location.href = "/admin";
    }
  }

  return (
    <main style={{
      minHeight: "100vh",
      display: "grid",
      placeItems: "center",
      padding: 20,
      fontFamily: "Arial"
    }}>
      <form onSubmit={signIn} style={{
        width: "100%",
        maxWidth: 420,
        padding: 28,
        border: "1px solid #eee",
        borderRadius: 18,
        background: "white"
      }}>
        <h2>DATAPAPA</h2>
        <h1>Admin Login</h1>
        <p>Sign in to manage your website.</p>

        <label>Email address</label>
        <input
          type="email"
          required
          value={email}
          onChange={e => setEmail(e.target.value)}
          style={{width:"100%",padding:13,margin:"10px 0 20px"}}
        />

        <label>Password</label>
        <input
          type="password"
          required
          value={password}
          onChange={e => setPassword(e.target.value)}
          style={{width:"100%",padding:13,margin:"10px 0 20px"}}
        />

        <button disabled={busy} style={{
          width:"100%",
          padding:14,
          background:"#171717",
          color:"white",
          border:0,
          borderRadius:10
        }}>
          {busy ? "Signing in..." : "Sign in"}
        </button>

        {message && <p style={{color:"red"}}>{message}</p>}
      </form>
    </main>
  );
}
