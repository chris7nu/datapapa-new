"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

type TrackedOrder = {
  network: string;
  bundle_gb: number;
  amount: number;
  payment_status: string;
  delivery_status: string;
  created_at: string;
};

export default function TrackOrderPage() {
  const [phone, setPhone] = useState("");
  const [orders, setOrders] = useState<TrackedOrder[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");

  async function trackOrders() {
    setError("");
    setOrders([]);
    setSearched(false);

    let cleanPhone = phone.replace(/[\s-]/g, "");

    if (cleanPhone.startsWith("+233")) {
      cleanPhone = "0" + cleanPhone.slice(4);
    }

    if (!/^0\d{9}$/.test(cleanPhone)) {
      setError("Enter a valid Ghanaian phone number.");
      return;
    }

    setLoading(true);

    const { data, error } = await supabase.rpc(
      "track_guest_orders",
      { p_phone: cleanPhone }
    );

    setLoading(false);
    setSearched(true);

    if (error) {
      setError("Unable to retrieve your orders. Please try again.");
      return;
    }

    setOrders(data || []);
  }

  return (
    <main style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #f7edda, #e8d7b8)",
      padding: "35px 16px",
      color: "#17243b"
    }}>
      <div style={{
        maxWidth: "650px",
        margin: "35px auto",
        background: "#ffffff",
        borderRadius: "20px",
        padding: "28px 20px",
        boxShadow: "0 12px 35px rgba(23,36,59,0.12)"
      }}>
        <div style={{ textAlign: "center", marginBottom: "25px" }}>
          <h1 style={{ fontSize: "28px", margin: "0 0 8px", fontWeight: 800 }}>
            Track Your Order
          </h1>
          <p style={{ color: "#687386", fontSize: "14px" }}>
            Enter the phone number used when placing your order.
          </p>
        </div>

        <label style={{
          display: "block",
          fontWeight: 700,
          marginBottom: "9px"
        }}>
          Phone Number
        </label>

        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="e.g. 0241234567"
          style={{
            width: "100%",
            boxSizing: "border-box",
            padding: "15px",
            border: "1px solid #d8dce3",
            borderRadius: "10px",
            fontSize: "16px",
            outlineColor: "#c69b42"
          }}
        />

        <button
          onClick={trackOrders}
          disabled={loading}
          style={{
            width: "100%",
            marginTop: "15px",
            padding: "15px",
            background: "#17243b",
            color: "#f2cf82",
            border: "none",
            borderRadius: "10px",
            fontSize: "16px",
            fontWeight: 800,
            cursor: "pointer"
          }}
        >
          {loading ? "Searching..." : "TRACK MY ORDERS"}
        </button>

        {error && (
          <p style={{ color: "#dc2626", marginTop: "15px" }}>
            {error}
          </p>
        )}

        {searched && !error && orders.length === 0 && (
          <p style={{
            textAlign: "center",
            marginTop: "25px",
            color: "#687386"
          }}>
            No guest orders found for this phone number.
          </p>
        )}

        {orders.length > 0 && (
          <div style={{ marginTop: "30px" }}>
            <h2 style={{ fontSize: "19px", marginBottom: "15px" }}>
              Your Orders ({orders.length})
            </h2>

            {orders.map((order, index) => (
              <div
                key={index}
                style={{
                  border: "1px solid #e5e7eb",
                  borderRadius: "13px",
                  padding: "17px",
                  marginBottom: "14px",
                  background: "#fffdf8"
                }}
              >
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "10px",
                  flexWrap: "wrap"
                }}>
                  <strong>{order.network}</strong>
                  <strong>{order.bundle_gb}GB</strong>
                </div>

                <p style={{ margin: "12px 0 8px" }}>
                  Amount: <strong>GH₵{Number(order.amount).toFixed(2)}</strong>
                </p>

                <p style={{ margin: "8px 0" }}>
                  Payment: <strong>{order.payment_status}</strong>
                </p>

                <p style={{ margin: "8px 0" }}>
                  Delivery: <strong>{order.delivery_status}</strong>
                </p>

                <p style={{
                  margin: "12px 0 0",
                  fontSize: "12px",
                  color: "#687386"
                }}>
                  {new Date(order.created_at).toLocaleString("en-GH", {
                    dateStyle: "medium",
                    timeStyle: "short"
                  })}
                </p>
              </div>
            ))}
          </div>
        )}

        <div style={{
          textAlign: "center",
          marginTop: "25px",
          borderTop: "1px solid #eee",
          paddingTop: "18px"
        }}>
          <a href="/" style={{
            color: "#a77b2d",
            textDecoration: "none",
            fontWeight: 700
          }}>
            ← Back to DATAPAPA
          </a>
        </div>
      </div>
    </main>
  );
}
