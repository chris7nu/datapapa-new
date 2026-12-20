 
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Customer = {
  full_name: string;
  phone: string;
  email: string;
  referral_code: string;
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

type Tab = "home" | "orders" | "wallet" | "profile";
type OrderFilter = "all" | "pending" | "paid" | "delivered";

const whatsappChannel =
  "https://whatsapp.com/channel/0029Vb6PlWg42DcXKDBL1a0D";

export default function AccountPage() {
  const router = useRouter();

  const [customer, setCustomer] = useState<Customer | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [showAnnouncements, setShowAnnouncements] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("home");
  const [orderFilter, setOrderFilter] = useState<OrderFilter>("all");
  const [editingProfile, setEditingProfile] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileMessage, setProfileMessage] = useState("");
 const [referralCount, setReferralCount] = useState(0);
const [successfulReferralCount, setSuccessfulReferralCount] = useState(0);
const [walletBalance, setWalletBalance] = useState(0);
const [copyMessage, setCopyMessage] = useState("");

  const [editName, setEditName] = useState("");
  const [editPhone, setEditPhone] = useState("");

  useEffect(() => {
    async function loadAccount() {
      const { data: sessionData } = await supabase.auth.getSession();
      const user = sessionData.session?.user;

      if (!user) {
        router.replace("/login");
        return;
      }

      const now = new Date().toISOString();

      const { data: announcementData, error: announcementError } =
        await supabase
          .from("announcements")
          .select("id, title, message, banner_text, announcement_type")
          .eq("is_active", true)
          .or(`start_date.is.null,start_date.lte.${now}`)
          .or(`end_date.is.null,end_date.gte.${now}`)
          .order("created_at", { ascending: false });

      if (
        !announcementError &&
        announcementData &&
        announcementData.length > 0
      ) {
        setAnnouncements(announcementData);
        setShowAnnouncements(true);
      }

      const { data: profile, error: profileError } = await supabase
        .from("customers")
        .select("full_name, phone, email, referral_code")
        .eq("user_id", user.id)
        .maybeSingle();

      if (profileError) {
        setMessage("Unable to load your account details.");
      } else if (profile) {
        setCustomer(profile);
        setEditName(profile.full_name || "");
        setEditPhone(profile.phone || "");
      } else {
        const newProfile = {
          user_id: user.id,
          full_name: user.user_metadata?.full_name || "Customer",
          phone: user.user_metadata?.phone || "",
          email: user.email || "",
        };

        const { data: insertedProfile, error: insertError } =
         await supabase
          .from("customers")
          .insert(newProfile)
          .select("full_name, phone, email, referral_code")
          .single();

        if (insertError) {
  setMessage(
    "Unable to create customer profile: " + insertError.message
  );
} else if (insertedProfile) {
  const createdProfile: Customer = insertedProfile;

  setCustomer(createdProfile);
  setEditName(createdProfile.full_name);
  setEditPhone(createdProfile.phone);
}
}

const { count: referralsTotal } = await supabase
  .from("referrals")
  .select("id", { count: "exact", head: true })
  .eq("referrer_id", user.id);

setReferralCount(referralsTotal || 0);

const { data: rewardsData, error: rewardsError } = await supabase
  .from("referral_rewards")
  .select("amount")
  .eq("referrer_id", user.id);

if (!rewardsError) {
  const rewards = rewardsData || [];

  setSuccessfulReferralCount(rewards.length);

  setWalletBalance(
    rewards.reduce(
      (total, reward) => total + Number(reward.amount),
      0
    )
  );
}

      const { data: orderData, error: orderError } = await supabase
        .from("orders")
        .select(
          "id, network, bundle_gb, amount, payment_status, delivery_status, created_at"
        )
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
  async function copyReferralLink() {
    if (!customer?.referral_code) {
       setCopyMessage("Your referral code is not available yet.");
    return;
  }

  const referralLink =
    `${window.location.origin}/?ref=${customer.referral_code}`;

  try {
    await navigator.clipboard.writeText(referralLink);
    setCopyMessage("Referral link copied successfully!");
  } catch {
    setCopyMessage(referralLink);
  }
  }

  async function logout() {
    await supabase.auth.signOut();
    router.replace("/");
  }

  async function saveProfile() {
    setProfileMessage("");

    if (!editName.trim() || !editPhone.trim()) {
      setProfileMessage("Please enter your name and phone number.");
      return;
    }

    setSavingProfile(true);

    const { data: sessionData } = await supabase.auth.getSession();
    const user = sessionData.session?.user;

    if (!user) {
      setProfileMessage("Your session has expired. Please log in again.");
      setSavingProfile(false);
      return;
    }

    const { error } = await supabase
      .from("customers")
      .update({
        full_name: editName.trim(),
        phone: editPhone.trim(),
      })
      .eq("user_id", user.id);

    if (error) {
      setProfileMessage("Unable to update your profile: " + error.message);
    } else {
      setCustomer((previous) =>
        previous
          ? {
              ...previous,
              full_name: editName.trim(),
              phone: editPhone.trim(),
            }
          : previous
      );

      setEditingProfile(false);
      setProfileMessage("Your profile has been updated successfully.");
    }

    setSavingProfile(false);
  }

  const paidOrders = orders.filter(
    (order) => order.payment_status?.toLowerCase() === "paid"
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.delivery_status?.toLowerCase() === "delivered"
  ).length;

  const pendingOrders = orders.filter(
    (order) =>
      order.delivery_status?.toLowerCase() !== "delivered"
  ).length;

  const filteredOrders = orders.filter((order) => {
    if (orderFilter === "all") return true;

    if (orderFilter === "pending") {
      return (
        order.payment_status?.toLowerCase() === "pending" ||
        order.delivery_status?.toLowerCase() === "pending"
      );
    }

    if (orderFilter === "paid") {
      return order.payment_status?.toLowerCase() === "paid";
    }

    return order.delivery_status?.toLowerCase() === "delivered";
  });

  function statusColor(status: string) {
    const value = status?.toLowerCase();

    if (value === "delivered" || value === "paid") {
      return {
        background: "#e8f7ef",
        color: "#147a49",
      };
    }

    if (value === "failed" || value === "cancelled") {
      return {
        background: "#feecec",
        color: "#b42318",
      };
    }

    return {
      background: "#fff5df",
      color: "#986514",
    };
  }

  const cardStyle = {
    background: "#ffffff",
    border: "1px solid #eee9df",
    borderRadius: 18,
    padding: 20,
    boxShadow: "0 5px 20px rgba(20, 30, 50, 0.035)",
  } as const;

  const navItems: {
    id: Tab | "buy";
    label: string;
    symbol: string;
  }[] = [
    { id: "home", label: "Home", symbol: "⌂" },
    { id: "buy", label: "Buy", symbol: "⌁" },
    { id: "orders", label: "Orders", symbol: "▣" },
    { id: "wallet", label: "Wallet", symbol: "▤" },
    { id: "profile", label: "Profile", symbol: "♙" },
  ];

  if (loading) {
    return (
      <main
        style={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#f5f4f0",
          fontFamily: "Arial, sans-serif",
          color: "#172033",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 35, marginBottom: 12 }}>◈</div>
          <strong>DATAPAPA</strong>
          <p style={{ color: "#777" }}>Preparing your dashboard...</p>
        </div>
      </main>
    );
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f5f4f0",
        paddingBottom: 105,
        fontFamily: "Arial, Helvetica, sans-serif",
        color: "#172033",
      }}
    >
      <style>{`
        * { box-sizing: border-box; }
        button, input { font: inherit; }
        button { cursor: pointer; }
        .dp-container { width: 100%; max-width: 1000px; margin: auto; padding: 20px 17px; }
        .dp-stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
        .dp-stat { min-width: 0; }
        .dp-stat-number { font-size: 27px; font-weight: 800; margin-top: 10px; }
        .dp-order { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; flex-wrap: wrap; }
        .dp-nav { position: fixed; bottom: 0; left: 0; right: 0; z-index: 100; background: #111a2d; border-top: 1px solid rgba(255,255,255,.1); padding: 9px 5px calc(9px + env(safe-area-inset-bottom)); display: grid; grid-template-columns: repeat(5, 1fr); box-shadow: 0 -5px 20px rgba(0,0,0,.12); }
        .dp-nav button { border: 0; background: transparent; color: #aeb8ca; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 5px 1px; font-size: 11px; }
        .dp-nav button.active { color: #e7c77f; }
        .dp-nav .dp-nav-symbol { font-size: 23px; line-height: 25px; }
        .dp-input { width: 100%; padding: 13px 14px; border: 1px solid #ddd8ce; border-radius: 10px; background: #fff; color: #172033; margin-top: 7px; outline-color: #b28b43; }
        .dp-filter { border: 1px solid #e4dfd5; border-radius: 30px; background: white; color: #475467; padding: 9px 14px; font-size: 13px; }
        .dp-filter.active { background: #172033; color: white; border-color: #172033; }
        @media (max-width: 430px) {
          .dp-container { padding: 16px 13px; }
          .dp-stats { gap: 8px; }
          .dp-stat-number { font-size: 23px; }
        }
      `}</style>

      <div className="dp-container">
        {/* HEADER */}
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            marginBottom: 22,
          }}
        >
          <div>
            <div
              style={{
                fontSize: 22,
                fontWeight: 900,
                letterSpacing: 2,
                color: "#172033",
              }}
            >
              DATAPAPA
            </div>
            <div
              style={{
                color: "#9b7a3c",
                fontSize: 10,
                letterSpacing: 2,
                marginTop: 3,
              }}
            >
              CUSTOMER PORTAL
            </div>
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            <button
              onClick={() => setShowAnnouncements(true)}
              aria-label="Notifications"
              style={{
                width: 43,
                height: 43,
                borderRadius: 12,
                border: "1px solid #e7e1d6",
                background: "white",
                fontSize: 19,
              }}
            >
              ♧
              {announcements.length > 0 && (
                <span style={{ color: "#b28b43", fontSize: 10 }}> ●</span>
              )}
            </button>

            <button
              onClick={logout}
              style={{
                padding: "0 13px",
                borderRadius: 12,
                border: "1px solid #e7e1d6",
                background: "white",
                color: "#172033",
                fontWeight: 700,
              }}
            >
              Logout
            </button>
          </div>
        </header>

        {message && (
          <div
            style={{
              background: "#fff1f0",
              color: "#b42318",
              padding: 12,
              borderRadius: 10,
              marginBottom: 15,
              fontSize: 13,
            }}
          >
            {message}
          </div>
        )}

        {/* HOME */}
        {activeTab === "home" && (
          <>
            <section
              style={{
                background:
                  "linear-gradient(125deg, #111a2d 0%, #202e49 72%, #34445e 100%)",
                color: "white",
                borderRadius: 21,
                padding: "25px 22px",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  right: -35,
                  top: -55,
                  width: 170,
                  height: 170,
                  borderRadius: "50%",
                  border: "1px solid rgba(231,199,127,.2)",
                }}
              />
              <p
                style={{
                  color: "#e7c77f",
                  fontSize: 12,
                  letterSpacing: 2,
                  margin: "0 0 12px",
                }}
              >
                YOUR DATAPAPA ACCOUNT
              </p>
              <h1
                style={{
                  fontSize: 27,
                  lineHeight: 1.25,
                  margin: "0 0 10px",
                  position: "relative",
                }}
              >
                Welcome back,
                <br />
                {customer?.full_name || "Customer"}!
              </h1>
              <p
                style={{
                  color: "#c5ccda",
                  lineHeight: 1.6,
                  margin: "0 0 21px",
                  fontSize: 14,
                }}
              >
                Your data journey, all in one place.
              </p>
              <Link
                href="/checkout"
                style={{
                  display: "inline-block",
                  textDecoration: "none",
                  background: "#d3ae67",
                  color: "#172033",
                  borderRadius: 10,
                  padding: "13px 20px",
                  fontWeight: 800,
                }}
              >
                Buy Data →
              </Link>
            </section>

            <section style={{ marginTop: 24 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 13,
                }}
              >
                <h2 style={{ margin: 0, fontSize: 19 }}>Your activity</h2>
                <span style={{ color: "#8a806e", fontSize: 12 }}>
                  All time
                </span>
              </div>

              <div className="dp-stats">
                <div className="dp-stat" style={cardStyle}>
                  <div style={{ color: "#8a806e", fontSize: 12 }}>
                    Total orders
                  </div>
                  <div className="dp-stat-number">{orders.length}</div>
                  <div style={{ color: "#9b7a3c", fontSize: 11 }}>
                    Orders placed
                  </div>
                </div>

                <div className="dp-stat" style={cardStyle}>
                  <div style={{ color: "#8a806e", fontSize: 12 }}>
                    Delivered
                  </div>
                  <div className="dp-stat-number" style={{ color: "#168452" }}>
                    {deliveredOrders}
                  </div>
                  <div style={{ color: "#8a806e", fontSize: 11 }}>
                    Completed
                  </div>
                </div>

                <div className="dp-stat" style={cardStyle}>
                  <div style={{ color: "#8a806e", fontSize: 12 }}>
                    Pending
                  </div>
                  <div className="dp-stat-number" style={{ color: "#b28231" }}>
                    {pendingOrders}
                  </div>
                  <div style={{ color: "#8a806e", fontSize: 11 }}>
                    In progress
                  </div>
                </div>
              </div>
            </section>

            <section style={{ marginTop: 25 }}>
              <h2 style={{ fontSize: 19, marginBottom: 13 }}>
                Quick actions
              </h2>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  gap: 12,
                }}
              >
                {[
                  {
                    title: "Buy Data",
                    description: "Choose your network and bundle",
                    symbol: "⌁",
                    action: () => router.push("/checkout"),
                  },
                  {
                    title: "My Orders",
                    description: "View your order history",
                    symbol: "▣",
                    action: () => setActiveTab("orders"),
                  },
                  {
                    title: "My Profile",
                    description: "Manage your account details",
                    symbol: "♙",
                    action: () => setActiveTab("profile"),
                  },
                  {
                    title: "Wallet",
                    description: "View wallet feature information",
                    symbol: "▤",
                    action: () => setActiveTab("wallet"),
                  },
                ].map((item) => (
                  <button
                    key={item.title}
                    onClick={item.action}
                    style={{
                      textAlign: "left",
                      background: "white",
                      border: "1px solid #eee9df",
                      borderRadius: 16,
                      padding: 17,
                      color: "#172033",
                      minHeight: 125,
                    }}
                  >
                    <div
                      style={{
                        width: 37,
                        height: 37,
                        borderRadius: 11,
                        background: "#f6f0e4",
                        color: "#9b783a",
                        display: "grid",
                        placeItems: "center",
                        fontSize: 21,
                        marginBottom: 12,
                      }}
                    >
                      {item.symbol}
                    </div>
                    <strong style={{ fontSize: 15 }}>{item.title}</strong>
                    <p
                      style={{
                        fontSize: 11,
                        color: "#8a8d96",
                        margin: "6px 0 0",
                        lineHeight: 1.5,
                      }}
                    >
                      {item.description}
                    </p>
                  </button>
                ))}
              </div>
            </section>

            <section style={{ ...cardStyle, marginTop: 20 }}>
              <h3 style={{ margin: "0 0 7px", fontSize: 16 }}>
                Need assistance?
              </h3>
              <p
                style={{
                  color: "#777e8b",
                  fontSize: 13,
                  lineHeight: 1.6,
                  margin: "0 0 14px",
                }}
              >
                Get updates and support through our official WhatsApp channel.
              </p>
              <a
                href={whatsappChannel}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "inline-block",
                  background: "#eaf5ee",
                  color: "#147a49",
                  padding: "11px 15px",
                  borderRadius: 9,
                  fontSize: 13,
                  fontWeight: 700,
                  textDecoration: "none",
                }}
              >
                Join WhatsApp Channel →
              </a>
            </section>

            <section style={{ marginTop: 24 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 12,
                }}
              >
                <h2 style={{ margin: 0, fontSize: 19 }}>Recent orders</h2>
                <button
                  onClick={() => setActiveTab("orders")}
                  style={{
                    border: 0,
                    background: "transparent",
                    color: "#9b783a",
                    fontWeight: 700,
                    fontSize: 12,
                  }}
                >
                  View all →
                </button>
              </div>

              {orders.length === 0 ? (
                <div style={{ ...cardStyle, textAlign: "center" }}>
                  <p style={{ color: "#7b8190" }}>
                    You haven't placed an order yet.
                  </p>
                  <Link
                    href="/checkout"
                    style={{
                      color: "#9b783a",
                      fontWeight: 700,
                      textDecoration: "none",
                    }}
                  >
                    Place your first order →
                  </Link>
                </div>
              ) : (
                <div style={{ display: "grid", gap: 10 }}>
                  {orders.slice(0, 3).map((order) => (
                    <div key={order.id} style={cardStyle}>
                      <div className="dp-order">
                        <div>
                          <strong>
                            {order.network} · {order.bundle_gb}GB
                          </strong>
                          <p
                            style={{
                              color: "#858b96",
                              fontSize: 12,
                              margin: "6px 0 0",
                            }}
                          >
                            {new Date(order.created_at).toLocaleString()}
                          </p>
                        </div>
                        <strong style={{ color: "#9b783a" }}>
                          GH₵{Number(order.amount).toFixed(2)}
                        </strong>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          gap: 7,
                          marginTop: 13,
                          flexWrap: "wrap",
                        }}
                      >
                        <span
                          style={{
                            ...statusColor(order.payment_status),
                            padding: "6px 10px",
                            borderRadius: 20,
                            fontSize: 11,
                            fontWeight: 700,
                          }}
                        >
                          Payment: {order.payment_status}
                        </span>
                        <span
                          style={{
                            ...statusColor(order.delivery_status),
                            padding: "6px 10px",
                            borderRadius: 20,
                            fontSize: 11,
                            fontWeight: 700,
                          }}
                        >
                          Delivery: {order.delivery_status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        {/* ORDERS */}
        {activeTab === "orders" && (
          <section>
            <div style={{ marginBottom: 20 }}>
              <p
                style={{
                  color: "#9b783a",
                  fontSize: 11,
                  letterSpacing: 2,
                  fontWeight: 700,
                }}
              >
                YOUR PURCHASES
              </p>
              <h1 style={{ fontSize: 27, margin: "5px 0" }}>My Orders</h1>
              <p style={{ color: "#777e8b", fontSize: 13 }}>
                Keep track of your data purchases and their status.
              </p>
            </div>

            <div
              style={{
                display: "flex",
                gap: 8,
                overflowX: "auto",
                paddingBottom: 12,
              }}
            >
              {(
                ["all", "pending", "paid", "delivered"] as OrderFilter[]
              ).map((filter) => (
                <button
                  key={filter}
                  className={`dp-filter ${
                    orderFilter === filter ? "active" : ""
                  }`}
                  onClick={() => setOrderFilter(filter)}
                >
                  {filter.charAt(0).toUpperCase() + filter.slice(1)}
                </button>
              ))}
            </div>

            {filteredOrders.length === 0 ? (
              <div style={{ ...cardStyle, textAlign: "center", padding: 30 }}>
                <div style={{ fontSize: 35, color: "#b28b43" }}>▣</div>
                <h3>No orders found</h3>
                <p style={{ color: "#858b96", fontSize: 13 }}>
                  There are no orders in this category.
                </p>
                <Link
                  href="/checkout"
                  style={{
                    display: "inline-block",
                    background: "#172033",
                    color: "white",
                    padding: "12px 18px",
                    borderRadius: 9,
                    textDecoration: "none",
                    fontWeight: 700,
                  }}
                >
                  Buy Data
                </Link>
              </div>
            ) : (
              <div style={{ display: "grid", gap: 12 }}>
                {filteredOrders.map((order) => (
                  <div key={order.id} style={cardStyle}>
                    <div className="dp-order">
                      <div>
                        <div
                          style={{
                            color: "#9b783a",
                            fontSize: 11,
                            fontWeight: 700,
                            marginBottom: 7,
                          }}
                        >
                          {order.network}
                        </div>
                        <strong style={{ fontSize: 21 }}>
                          {order.bundle_gb}GB
                        </strong>
                      </div>
                      <strong
                        style={{
                          color: "#9b783a",
                          fontSize: 18,
                          whiteSpace: "nowrap",
                        }}
                      >
                        GH₵{Number(order.amount).toFixed(2)}
                      </strong>
                    </div>

                    <p
                      style={{
                        color: "#858b96",
                        fontSize: 12,
                        margin: "10px 0",
                      }}
                    >
                      {new Date(order.created_at).toLocaleString()}
                    </p>

                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 7,
                      }}
                    >
                      <span
                        style={{
                          ...statusColor(order.payment_status),
                          padding: "7px 10px",
                          borderRadius: 20,
                          fontSize: 11,
                          fontWeight: 700,
                        }}
                      >
                        Payment: {order.payment_status}
                      </span>
                      <span
                        style={{
                          ...statusColor(order.delivery_status),
                          padding: "7px 10px",
                          borderRadius: 20,
                          fontSize: 11,
                          fontWeight: 700,
                        }}
                      >
                        Delivery: {order.delivery_status}
                      </span>
                    </div>

                    <div
                      style={{
                        borderTop: "1px solid #f0ede7",
                        marginTop: 15,
                        paddingTop: 12,
                        color: "#858b96",
                        fontSize: 11,
                      }}
                    >
                      Order reference: {order.id}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* WALLET */}
{activeTab === "wallet" && (
  <section>
    <p style={{
      color: "#9b783a",
      fontSize: 11,
      letterSpacing: 2,
      fontWeight: 700,
    }}>
      YOUR FUNDS & REWARDS
    </p>

    <h1 style={{ fontSize: 27, margin: "5px 0 18px" }}>
      My Wallet
    </h1>

    <div style={{
      background: "linear-gradient(125deg, #111a2d, #283955)",
      color: "white",
      borderRadius: 20,
      padding: 25,
    }}>
      <div style={{ color: "#e7c77f", fontSize: 12 }}>
        DATAPAPA REWARD BALANCE
      </div>

      <div style={{ fontSize: 32, fontWeight: 800, marginTop: 13 }}>
        GH₵ {walletBalance.toFixed(2)}
      </div>

      <p style={{ color: "#c5ccda", fontSize: 12 }}>
        Earn GH₵1 for every successful first purchase made through your referral.
      </p>
    </div>

    <div className="dp-stats" style={{ marginTop: 17 }}>
      <div className="dp-stat" style={cardStyle}>
        <div style={{ color: "#858b96", fontSize: 12 }}>
          Total referrals
        </div>
        <div className="dp-stat-number">{referralCount}</div>
      </div>

      <div className="dp-stat" style={cardStyle}>
        <div style={{ color: "#858b96", fontSize: 12 }}>
          Successful
        </div>
        <div className="dp-stat-number" style={{ color: "#168452" }}>
          {successfulReferralCount}
        </div>
      </div>

      <div className="dp-stat" style={cardStyle}>
        <div style={{ color: "#858b96", fontSize: 12 }}>
          Earned
        </div>
        <div className="dp-stat-number">
          GH₵{walletBalance.toFixed(0)}
        </div>
      </div>
    </div>

    <div style={{ ...cardStyle, marginTop: 17 }}>
      <h3 style={{ marginTop: 0 }}>Your referral link</h3>

      <p style={{ color: "#858b96", fontSize: 13 }}>
        Share your link with friends. You earn GH₵1 after their first successful purchase.
      </p>

      <div style={{
        background: "#f5f4f0",
        padding: 13,
        borderRadius: 9,
        fontSize: 13,
        overflowWrap: "anywhere",
      }}>
        {customer?.referral_code
          ? `${window.location.origin}/?ref=${customer.referral_code}`
          : "Loading referral code..."}
      </div>

      <button
        onClick={copyReferralLink}
        style={{
          width: "100%",
          marginTop: 12,
          padding: 13,
          border: 0,
          borderRadius: 10,
          background: "#172033",
          color: "white",
          fontWeight: 700,
        }}
      >
        Copy referral link
      </button>

      {copyMessage && (
        <p style={{ fontSize: 12, color: "#147a49" }}>
          {copyMessage}
        </p>
      )}
    </div>

    <div style={{ ...cardStyle, marginTop: 17 }}>
      <h3 style={{ marginTop: 0 }}>How rewards work</h3>
      <p style={{ color: "#777e8b", fontSize: 13, lineHeight: 1.7 }}>
        1. Share your unique referral link.
        <br />
        2. Your friend places their first order.
        <br />
        3. Their payment is verified.
        <br />
        4. You receive GH₵1 in referral rewards.
      </p>
    </div>
  </section>
)}
        {/* PROFILE */}
        {activeTab === "profile" && (
          <section>
            <p
              style={{
                color: "#9b783a",
                fontSize: 11,
                letterSpacing: 2,
                fontWeight: 700,
              }}
            >
              PERSONAL INFORMATION
            </p>
            <h1 style={{ fontSize: 27, margin: "5px 0 18px" }}>
              My Profile
            </h1>

            <div style={cardStyle}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 20,
                }}
              >
                <div>
                  <div
                    style={{
                      color: "#9b783a",
                      fontSize: 11,
                      letterSpacing: 1,
                    }}
                  >
                    ACCOUNT DETAILS
                  </div>
                  <h3 style={{ margin: "5px 0 0" }}>Personal details</h3>
                </div>

                {!editingProfile && (
                  <button
                    onClick={() => {
                      setEditName(customer?.full_name || "");
                      setEditPhone(customer?.phone || "");
                      setProfileMessage("");
                      setEditingProfile(true);
                    }}
                    style={{
                      background: "#172033",
                      color: "white",
                      border: 0,
                      borderRadius: 9,
                      padding: "10px 13px",
                      fontWeight: 700,
                      fontSize: 12,
                    }}
                  >
                    Edit details
                  </button>
                )}
              </div>

              {editingProfile ? (
                <>
                  <label style={{ fontSize: 13, fontWeight: 700 }}>
                    Full name
                  </label>
                  <input
                    className="dp-input"
                    value={editName}
                    onChange={(event) => setEditName(event.target.value)}
                    placeholder="Your full name"
                  />

                  <label
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      display: "block",
                      marginTop: 17,
                    }}
                  >
                    Phone number
                  </label>
                  <input
                    className="dp-input"
                    value={editPhone}
                    onChange={(event) => setEditPhone(event.target.value)}
                    placeholder="Your phone number"
                    inputMode="tel"
                  />

                  <label
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      display: "block",
                      marginTop: 17,
                    }}
                  >
                    Email address
                  </label>
                  <input
                    className="dp-input"
                    value={customer?.email || ""}
                    disabled
                    style={{ background: "#f4f3f0", color: "#777" }}
                  />

                  <div style={{ display: "flex", gap: 9, marginTop: 20 }}>
                    <button
                      onClick={saveProfile}
                      disabled={savingProfile}
                      style={{
                        flex: 1,
                        padding: 13,
                        border: 0,
                        borderRadius: 10,
                        background: "#172033",
                        color: "white",
                        fontWeight: 700,
                      }}
                    >
                      {savingProfile ? "Saving..." : "Save changes"}
                    </button>
                    <button
                      onClick={() => setEditingProfile(false)}
                      style={{
                        padding: "13px 16px",
                        border: "1px solid #ddd8ce",
                        borderRadius: 10,
                        background: "white",
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <div style={{ display: "grid", gap: 17 }}>
                  {[
                    { label: "FULL NAME", value: customer?.full_name },
                    { label: "EMAIL ADDRESS", value: customer?.email },
                    { label: "PHONE NUMBER", value: customer?.phone },
                  ].map((item) => (
                    <div
                      key={item.label}
                      style={{
                        borderBottom: "1px solid #f0ede7",
                        paddingBottom: 14,
                      }}
                    >
                      <div
                        style={{
                          color: "#9297a0",
                          fontSize: 10,
                          letterSpacing: 1,
                          marginBottom: 6,
                        }}
                      >
                        {item.label}
                      </div>
                      <strong style={{ fontSize: 15, overflowWrap: "anywhere" }}>
                        {item.value || "Not provided"}
                      </strong>
                    </div>
                  ))}
                </div>
              )}

              {profileMessage && (
                <p
                  style={{
                    color: profileMessage.includes("successfully")
                      ? "#147a49"
                      : "#b42318",
                    fontSize: 13,
                    marginBottom: 0,
                  }}
                >
                  {profileMessage}
                </p>
              )}
            </div>

            <div style={{ ...cardStyle, marginTop: 15 }}>
              <h3 style={{ marginTop: 0 }}>Account activity</h3>
              <p style={{ color: "#777e8b", fontSize: 13 }}>
                Total orders placed: <strong>{orders.length}</strong>
              </p>
              <p style={{ color: "#777e8b", fontSize: 13 }}>
                Successfully delivered: <strong>{deliveredOrders}</strong>
              </p>
              <p style={{ color: "#777e8b", fontSize: 13 }}>
                Paid orders: <strong>{paidOrders}</strong>
              </p>
            </div>

            <div style={{ ...cardStyle, marginTop: 15 }}>
              <h3 style={{ marginTop: 0 }}>Need help?</h3>
              <p style={{ color: "#777e8b", fontSize: 13 }}>
                Contact DATAPAPA through our official WhatsApp channel.
              </p>
              <a
                href={whatsappChannel}
                target="_blank"
                rel="noreferrer"
                style={{
                  color: "#147a49",
                  fontWeight: 700,
                  textDecoration: "none",
                  fontSize: 13,
                }}
              >
                Visit WhatsApp Channel →
              </a>
            </div>
          </section>
        )}
      </div>

      {/* BOTTOM NAVIGATION */}
      <nav className="dp-nav">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={
              item.id === activeTab ||
              (item.id === "buy" && false)
                ? "active"
                : ""
            }
            onClick={() => {
              if (item.id === "buy") {
                router.push("/checkout");
              } else {
                setActiveTab(item.id);
              }
            }}
          >
            <span className="dp-nav-symbol">{item.symbol}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* ANNOUNCEMENTS */}
      {showAnnouncements && announcements.length > 0 && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(12, 19, 32, 0.72)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: 18,
            zIndex: 9999,
          }}
        >
          <div
            style={{
              background: "white",
              width: "100%",
              maxWidth: 480,
              maxHeight: "85vh",
              overflowY: "auto",
              borderRadius: 18,
              padding: 23,
            }}
          >
            <div
              style={{
                color: "#9b783a",
                fontSize: 11,
                letterSpacing: 2,
                fontWeight: 700,
              }}
            >
              IMPORTANT UPDATES
            </div>
            <h2 style={{ marginTop: 8 }}>DATAPAPA Announcements</h2>

            {announcements.map((item) => (
              <div
                key={item.id}
                style={{
                  borderBottom: "1px solid #eee9df",
                  padding: "12px 0",
                }}
              >
                <h3 style={{ margin: "5px 0 10px" }}>{item.title}</h3>

                {item.banner_text && (
                  <p
                    style={{
                      background: "#f8f0df",
                      color: "#8c692e",
                      padding: 11,
                      borderRadius: 9,
                      fontWeight: 700,
                      fontSize: 13,
                    }}
                  >
                    {item.banner_text}
                  </p>
                )}

                <p
                  style={{
                    lineHeight: 1.7,
                    color: "#555e6b",
                    fontSize: 14,
                  }}
                >
                  {item.message}
                </p>
              </div>
            ))}

            <button
              onClick={() => setShowAnnouncements(false)}
              style={{
                width: "100%",
                marginTop: 18,
                padding: 14,
                background: "#172033",
                color: "white",
                border: 0,
                borderRadius: 10,
                fontWeight: 700,
              }}
            >
              Continue to Dashboard
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
