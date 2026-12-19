
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Customer = {
  full_name: string;
  phone: string;
  email: string;
};

type Order = {
  id: string;
  network: string;
  bundle_gb: number;
  amount: number;
  payment_status: string;
  delivery_status: string;
  created_at: string;
};
type Announcement = {
  id: string;
  title: string;
  message: string;
  banner_text: string | null;
  announcement_type: string;
};

export default function AccountPage() {
  const router = useRouter();

  const [customer, setCustomer] = useState<Customer | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
const [showAnnouncements, setShowAnnouncements] = useState(false);

  useEffect(() => {
    async function loadAccount() {
      const { data: sessionData } = await supabase.auth.getSession();
      const user = sessionData.session?.user;

      if (!user) {
        router.replace("/login");
        return;
      }
            const { data: announcementData, error: announcementError } = await supabase
        .from("announcements")
        .select("id, title, message, banner_text, announcement_type")
        .eq("is_active", true)
.or(`start_date.is.null,start_date.lte.${new Date().toISOString()}`)
.or(`end_date.is.null,end_date.gte.${new Date().toISOString()}`)
.order("created_at", { ascending: false });

      if (!announcementError && announcementData && announcementData.length > 0) {
        setAnnouncements(announcementData);
        setShowAnnouncements(true);
      }

      const { data: profile, error: profileError } = await supabase
        .from("customers")
        .select("full_name, phone, email")
        .eq("user_id", user.id)
        .maybeSingle();

      if (profileError) {
        setMessage("Unable to load your account details.");
      } else if (profile) {
        setCustomer(profile);
      } else {
  const newProfile = {
    user_id: user.id,
    full_name: user.user_metadata?.full_name || "Customer",
    phone: user.user_metadata?.phone || "",
    email: user.email || "",
  };

  const { error: insertError } = await supabase
    .from("customers")
    .insert(newProfile);

  if (insertError) {
    setMessage("Unable to create customer profile: " + insertError.message);
  } else {
    setCustomer({
      full_name: newProfile.full_name,
      phone: newProfile.phone,
      email: newProfile.email,
    });
  }
      }

      const { data: orderData, error: orderError } = await supabase
        .from("orders")
        .select("id, network, bundle_gb, amount, payment_status, delivery_status, created_at")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (orderError) {
        setMessage("Your profile loaded, but we couldn't load your orders.");
      } else {
        setOrders(orderData || []);
      }

      setLoading(false);
    }

    loadAccount();
  }, [router]);

  async function logout() {
    await supabase.auth.signOut();
    router.replace("/");
  }

  if (loading) {
    return <main style={{ padding: 40, textAlign: "center" }}>Loading your account...</main>;
  }

  return (
    <main style={{ minHeight: "100vh", background: "#f5f6fa", padding: "25px 16px", fontFamily: "Arial, sans-serif", color: "#101827" }}>
      <div style={{ maxWidth: 850, margin: "auto" }}>
        <header style={{
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  flexWrap: "wrap",
  gap: 12
}}>
  <h2>DATAPAPA</h2>

  <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
    <Link
      href="/checkout"
      style={{
        padding: "10px 16px",
        background: "#111827",
        color: "white",
        borderRadius: 8,
        textDecoration: "none",
        fontWeight: "bold"
      }}
    >
      Buy Data
    </Link>

    <button
      onClick={logout}
      style={{
        padding: "10px 16px",
        border: "1px solid #ddd",
        borderRadius: 8,
        background: "white"
      }}
    >
      Logout
    </button>
  </div>
</header>

        <section style={{ background: "#101827", color: "white", padding: 25, borderRadius: 14, marginTop: 20 }}>
          <p style={{ color: "#f4c400", margin: 0 }}>CUSTOMER ACCOUNT</p>
          <h1 style={{ marginBottom: 8 }}>Welcome, {customer?.full_name || "Customer"}!</h1>
          <p style={{ color: "#d0d5dd" }}>Manage your DATAPAPA account and data orders here.</p>
        </section>

        <section style={{ background: "white", padding: 22, borderRadius: 13, marginTop: 20 }}>
          <h2>My Account</h2>
          <p><strong>Name:</strong> {customer?.full_name}</p>
          <p><strong>Email:</strong> {customer?.email}</p>
          <p><strong>Phone:</strong> {customer?.phone}</p>
        </section>

        <section style={{ marginTop: 25 }}>
          <h2>My Orders</h2>

          {message && <p style={{ color: "#b42318" }}>{message}</p>}

          {orders.length === 0 ? (
            <div style={{ background: "white", padding: 25, borderRadius: 13, textAlign: "center" }}>
              <p>You haven't placed any orders through your account yet.</p>
              <Link href="/checkout" style={{ display: "inline-block", background: "#101827", color: "white", padding: "12px 20px", borderRadius: 8, textDecoration: "none" }}>Buy Data</Link>
            </div>
          ) : (
            <div style={{ display: "grid", gap: 12 }}>
              {orders.map(order => (
                <div key={order.id} style={{ background: "white", padding: 20, borderRadius: 12 }}>
                  <h3 style={{ margin: "0 0 10px" }}>{order.network} · {order.bundle_gb}GB</h3>
                  <p>Amount: GH₵{Number(order.amount).toFixed(2)}</p>
                  <p>Payment: {order.payment_status}</p>
                  <p>Delivery: {order.delivery_status}</p>
                  <small style={{ color: "#667085" }}>{new Date(order.created_at).toLocaleString()}</small>
                </div>
              ))}
            </div>
          )}
        </section>

        <p style={{ textAlign: "center", marginTop: 35 }}>
          <Link href="/" style={{ color: "#101827" }}>Back to DATAPAPA homepage</Link>
        </p>
            </div>

      {showAnnouncements && announcements.length > 0 && (
        <div style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.7)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: 18,
          zIndex: 9999,
        }}>
          <div style={{
            background: "white",
            width: "100%",
            maxWidth: 480,
            maxHeight: "85vh",
            overflowY: "auto",
            borderRadius: 16,
            padding: 24,
            boxSizing: "border-box",
          }}>
            <h2 style={{ marginTop: 0 }}>📢 DATAPAPA Announcements</h2>

            {announcements.map((item) => (
              <div key={item.id} style={{
                borderBottom: "1px solid #e5e7eb",
                padding: "12px 0",
              }}>
                <h3>{item.title}</h3>

                {item.banner_text && (
                  <p style={{
                    background: "#fff3c4",
                    padding: 10,
                    borderRadius: 8,
                    fontWeight: "bold",
                  }}>
                    {item.banner_text}
                  </p>
                )}

                <p style={{ lineHeight: 1.6 }}>{item.message}</p>
              </div>
            ))}

            <button
              onClick={() => setShowAnnouncements(false)}
              style={{
                width: "100%",
                marginTop: 20,
                padding: 14,
                background: "#111827",
                color: "white",
                border: 0,
                borderRadius: 9,
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Close Announcements
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
