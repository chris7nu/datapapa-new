 
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function login(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error || !data.user) {
      setMessage(error?.message || "Unable to sign in.");
      setLoading(false);
      return;
    }

    const { data: admin } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", data.user.id)
      .maybeSingle();

    if (admin) {
      router.push("/admin");
    } else {
      router.push("/account");
    }
  }

  return (
    <main style={{ minHeight: "100vh", background: "#f5f6fa", padding: "35px 16px", fontFamily: "Arial, sans-serif" }}>
      <div style={{ maxWidth: 430, margin: "40px auto", background: "white", padding: 28, borderRadius: 16, boxShadow: "0 5px 25px #00000010" }}>
        <Link href="/" style={{ color: "#64748b", textDecoration: "none" }}>← Back to DATAPAPA</Link>

        <h1 style={{ fontSize: 30, marginTop: 28, marginBottom: 8 }}>Welcome Back</h1>
        <p style={{ color: "#64748b", marginBottom: 25 }}>Sign in to your DATAPAPA account.</p>

        <form onSubmit={login}>
          <label style={{ display: "block", marginBottom: 7 }}>Email Address</label>
          <input
            required
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="you@example.com"
            style={fieldStyle}
          />

          <label style={{ display: "block", marginBottom: 7 }}>Password</label>
          <input
            required
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Enter your password"
            style={fieldStyle}
          />

          {message && (
            <p style={{ color: "#b42318", background: "#fef3f2", padding: 12, borderRadius: 8 }}>
              {message}
            </p>
          )}

          <button
            disabled={loading}
            type="submit"
            style={{ width: "100%", background: "#101827", color: "white", border: 0, padding: 15, borderRadius: 9, fontWeight: "bold", fontSize: 16, marginTop: 12 }}
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <p style={{ textAlign: "center", color: "#64748b", marginTop: 22 }}>
          New to DATAPAPA?{" "}
          <Link href="/signup" style={{ color: "#101827", fontWeight: "bold" }}>
            Create Account
          </Link>
        </p>
      </div>
    </main>
  );
}

const fieldStyle: React.CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  padding: 13,
  border: "1px solid #d0d5dd",
  borderRadius: 8,
  marginBottom: 17,
  fontSize: 15,
};
