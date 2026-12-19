"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function SignupPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function register(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    if (!name.trim()) {
      setMessage("Please enter your full name.");
      return;
    }

    const cleanPhone = phone.replace(/[\s-]/g, "");

    if (!/^(\+233|0)\d{9}$/.test(cleanPhone)) {
      setMessage("Enter a valid Ghanaian phone number.");
      return;
    }

    if (password.length < 6) {
      setMessage("Your password must contain at least 6 characters.");
      return;
    }

    setLoading(true);

    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          full_name: name.trim(),
          phone: cleanPhone,
        },
      },
    });

    if (error) {
      setMessage(error.message);
      setLoading(false);
      return;
    }

    if (data.user && data.session) {
      const { error: profileError } = await supabase.from("customers").insert({
        user_id: data.user.id,
        full_name: name.trim(),
        phone: cleanPhone,
        email: email.trim(),
      });

      if (profileError) {
        setMessage("Account created, but profile setup needs attention: " + profileError.message);
        setLoading(false);
        return;
      }

      router.push("/account");
    } else {
      setMessage("Registration received! Please check your email to confirm your account before logging in.");
      setLoading(false);
    }
  }

  return (
    <main style={{ minHeight: "100vh", background: "#f5f6fa", padding: "35px 16px", fontFamily: "Arial, sans-serif" }}>
      <div style={{ maxWidth: 440, margin: "35px auto", background: "white", padding: 28, borderRadius: 16, boxShadow: "0 5px 25px #00000010" }}>
        <Link href="/" style={{ color: "#64748b", textDecoration: "none" }}>← Back to DATAPAPA</Link>

        <h1 style={{ fontSize: 30, marginTop: 28, marginBottom: 8, color: "#101827" }}>Create Account</h1>
        <p style={{ color: "#64748b", marginBottom: 25 }}>Join DATAPAPA and manage your data orders easily.</p>

        <form onSubmit={register}>
          <label style={{ display: "block", marginBottom: 7 }}>Full Name</label>
          <input required value={name} onChange={e => setName(e.target.value)} placeholder="Enter your full name" style={fieldStyle} />

          <label style={{ display: "block", marginBottom: 7 }}>Phone Number</label>
          <input required value={phone} onChange={e => setPhone(e.target.value)} placeholder="0240000000" style={fieldStyle} />

          <label style={{ display: "block", marginBottom: 7 }}>Email Address</label>
          <input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" style={fieldStyle} />

          <label style={{ display: "block", marginBottom: 7 }}>Password</label>
          <input required type="password" minLength={6} value={password} onChange={e => setPassword(e.target.value)} placeholder="At least 6 characters" style={fieldStyle} />

          {message && <p style={{ color: "#b42318", background: "#fef3f2", padding: 12, borderRadius: 8, fontSize: 14 }}>{message}</p>}

          <button disabled={loading} type="submit" style={{ width: "100%", background: "#101827", color: "white", border: 0, padding: 15, borderRadius: 9, fontWeight: "bold", fontSize: 16, marginTop: 12 }}>
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <p style={{ textAlign: "center", color: "#64748b", marginTop: 22 }}>
          Already registered? <Link href="/login" style={{ color: "#101827", fontWeight: "bold" }}>Login</Link>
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
