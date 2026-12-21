 
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const sections = [
  { id: "overview", label: "Overview", icon: "▦" },
  { id: "packages", label: "Data Packages", icon: "▤" },
  { id: "orders", label: "Orders", icon: "🛒" },
  { id: "customers", label: "Customers", icon: "♙" },
  { id: "referrals", label: "Referral Management", icon: "🎁" },
  { id: "announcements", label: "Announcements", icon: "📢" },
  { id: "settings", label: "Website Settings", icon: "⚙" },
];

type Package = {
  id: string;
  network: string;
  bundle_gb: number;
  price: number;
  is_active: boolean;
};

type Order = {
  id: string;
  user_id: string | null;
  phone: string;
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
  is_active: boolean;
  start_date: string | null;
  end_date: string | null;
  created_at: string;
};

type Customer = {
  id: string;
  user_id: string;
  full_name: string;
  phone: string;
  email: string;
  created_at: string;
};
type Referral = {
  id: string;
  referrer_id: string;
  referred_user_id: string | null;
  referral_code: string;
  referred_phone: string | null;
  created_at: string;
};

type ReferralReward = {
  id: string;
  referral_id: string;
  referrer_id: string;
  order_id: string;
  amount: number;
  created_at: string;
};

function urlBase64ToUint8Array(base64String: string) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding)
    .replace(/-/g, "+")
    .replace(/_/g, "/");

  const rawData = window.atob(base64);
  return Uint8Array.from(rawData, (char) => char.charCodeAt(0));
}
export default function AdminPage() {
  const [active, setActive] = useState("overview");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [packages, setPackages] = useState<Package[]>([]);
 const [orders, setOrders] = useState<Order[]>([]);
 const [dashboardStats, setDashboardStats] = useState({
  totalOrders: 0,
  totalRevenue: 0,
  totalCustomers: 0,
  pendingOrders: 0,
});
 const [customers, setCustomers] = useState<Customer[]>([]);
 const [referrals, setReferrals] = useState<Referral[]>([]);
const [referralRewards, setReferralRewards] = useState<ReferralReward[]>([]);
const [referralMessage, setReferralMessage] = useState("");
const [referralsLoading, setReferralsLoading] = useState(false);
 const [referralCustomers, setReferralCustomers] = useState<Customer[]>([]);
const [customerMessage, setCustomerMessage] = useState("");
const [customersLoading, setCustomersLoading] = useState(false);
 const [announcements, setAnnouncements] = useState<Announcement[]>([]);
const [announcementMessage, setAnnouncementMessage] = useState("");
const [announcementsLoading, setAnnouncementsLoading] = useState(false);
const [orderMessage, setOrderMessage] = useState("");
const [ordersLoading, setOrdersLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [network, setNetwork] = useState("MTN");
  const [bundle, setBundle] = useState("");
  const [price, setPrice] = useState("");
  const [packageMessage, setPackageMessage] = useState("");
 const [pushMessage, setPushMessage] = useState("");
const [pushLoading, setPushLoading] = useState(false);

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
     loadDashboardStats();
    }

    checkAdmin();
  }, []);

 async function loadDashboardStats() {
  const [
    { count: totalOrders, error: ordersError },
    { data: paidOrders, error: revenueError },
    { count: totalCustomers, error: customersError },
    { count: pendingOrders, error: pendingError },
  ] = await Promise.all([
    supabase.from("orders").select("id", { count: "exact", head: true }),

    supabase.from("orders").select("amount").eq("payment_status", "paid"),

    supabase.from("customers").select("id", { count: "exact", head: true }),

    supabase.from("orders").select("id", { count: "exact", head: true })
      .eq("payment_status", "pending"),
  ]);

  const error = ordersError || revenueError || customersError || pendingError;

  if (error) {
    setError("Unable to load dashboard statistics: " + error.message);
    return;
  }

  setDashboardStats({
    totalOrders: totalOrders || 0,
    totalRevenue: (paidOrders || []).reduce(
      (total, order) => total + Number(order.amount), 0
    ),
    totalCustomers: totalCustomers || 0,
    pendingOrders: pendingOrders || 0,
  });
 }
  async function loadPackages() {
    setPackageMessage("Loading packages...");

    const { data, error } = await supabase
      .from("packages")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setPackageMessage("Error: " + error.message);
      return;
    }

    setPackages(data || []);
    setPackageMessage("");
  }
   async function loadOrders() {
    setOrdersLoading(true);
    setOrderMessage("Loading orders...");

    const { data, error } = await supabase
      .from("orders")
      .select("id, user_id, phone, network, bundle_gb, amount, payment_status, delivery_status, created_at")
      .order("created_at", { ascending: false });

    if (error) {
      setOrderMessage("Unable to load orders: " + error.message);
      setOrdersLoading(false);
      return;
    }

    setOrders(data || []);
    setOrderMessage("");
    setOrdersLoading(false);
   }
 
   async function loadCustomers() {
    setCustomersLoading(true);
    setCustomerMessage("Loading customers...");

    const { data, error } = await supabase
      .from("customers")
      .select("id, user_id, full_name, phone, email, created_at")
      .order("created_at", { ascending: false });

    if (error) {
      setCustomerMessage("Unable to load customers: " + error.message);
      setCustomersLoading(false);
      return;
    }

    setCustomers(data || []);
    setCustomerMessage("");
    setCustomersLoading(false);
   }
 async function loadReferrals() {
  setReferralsLoading(true);
  setReferralMessage("Loading referral records...");

  const { data: referralData, error: referralError } = await supabase
    .from("referrals")
    .select("*")
    .order("created_at", { ascending: false });

  if (referralError) {
    setReferralMessage("Unable to load referrals: " + referralError.message);
    setReferralsLoading(false);
    return;
  }

  const { data: rewardsData, error: rewardsError } = await supabase
    .from("referral_rewards")
    .select("*")
    .order("created_at", { ascending: false });

  if (rewardsError) {
    setReferralMessage("Unable to load rewards: " + rewardsError.message);
    setReferralsLoading(false);
    return;
  }

  const { data: customerData, error: customerError } = await supabase
    .from("customers")
    .select("id, user_id, full_name, phone, email, created_at");

  if (customerError) {
    setReferralMessage("Unable to load customer details: " + customerError.message);
    setReferralsLoading(false);
    return;
  }

  setReferrals(referralData || []);
  setReferralRewards(rewardsData || []);
  setReferralCustomers(customerData || []);
  setReferralMessage("");
  setReferralsLoading(false);
 }
 async function loadAnnouncements() {
  setAnnouncementsLoading(true);
  setAnnouncementMessage("Loading announcements...");

  const { data, error } = await supabase
    .from("announcements")
    .select("id, title, message, banner_text, announcement_type, is_active, start_date, end_date, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    setAnnouncementMessage("Unable to load announcements: " + error.message);
    setAnnouncementsLoading(false);
    return;
  }

  setAnnouncements(data || []);
  setAnnouncementMessage("");
  setAnnouncementsLoading(false);
 }

  useEffect(() => {
  if (!loading && active === "packages") {
    loadPackages();
  }

  if (!loading && active === "orders") {
    loadOrders();
  }

  if (!loading && active === "customers") {
    loadCustomers();
  }
   if (!loading && active === "announcements") {
  loadAnnouncements();
   }
   if (!loading && active === "referrals") {
  loadReferrals();
   }
}, [active, loading]);
  function resetForm() {
    setEditingId(null);
    setNetwork("MTN");
    setBundle("");
    setPrice("");
  }
 async function saveAnnouncement(item?: Announcement) {
  setAnnouncementMessage("Saving announcement...");

  const title = window.prompt("Enter announcement title:", item?.title || "");
  if (title === null) return;

  const message = window.prompt("Enter announcement message:", item?.message || "");
  if (message === null) return;

  const bannerText = window.prompt("Enter banner text (optional):", item?.banner_text || "");
  if (bannerText === null) return;

  const announcementType = window.prompt(
    "Enter type (promotion, notice, or update):",
    item?.announcement_type || "notice"
  );
  if (announcementType === null) return;

  const { error } = item
    ? await supabase.from("announcements").update({
        title,
        message,
        banner_text: bannerText || null,
        announcement_type: announcementType,
      }).eq("id", item.id)
    : await supabase.from("announcements").insert({
        title,
        message,
        banner_text: bannerText || null,
        announcement_type: announcementType,
        is_active: false,
      });

  if (error) {
    setAnnouncementMessage("Unable to save: " + error.message);
    return;
  }

  setAnnouncementMessage("Announcement saved successfully.");
  await loadAnnouncements();
}

async function toggleAnnouncement(item: Announcement) {
  const { error } = await supabase
    .from("announcements")
    .update({ is_active: !item.is_active })
    .eq("id", item.id);

  if (error) {
    setAnnouncementMessage("Unable to update: " + error.message);
    return;
  }

  await loadAnnouncements();
}

async function deleteAnnouncement(id: string) {
  if (!window.confirm("Are you sure you want to delete this announcement?")) return;

  const { error } = await supabase
    .from("announcements")
    .delete()
    .eq("id", id);

  if (error) {
    setAnnouncementMessage("Unable to delete: " + error.message);
    return;
  }

  setAnnouncementMessage("Announcement deleted.");
  await loadAnnouncements();
}
 
  function editPackage(item: Package) {
    setEditingId(item.id);
    setNetwork(item.network);
    setBundle(String(item.bundle_gb));
    setPrice(String(item.price));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function savePackage() {
    const bundleNumber = Number(bundle);
    const priceNumber = Number(price);

    if (!bundle || !price || bundleNumber <= 0 || priceNumber <= 0) {
      setPackageMessage("Enter a valid bundle size and price.");
      return;
    }

    setSaving(true);
    setPackageMessage("");

    const values = {
      network,
      bundle_gb: bundleNumber,
      price: priceNumber,
    };

    const result = editingId
      ? await supabase.from("packages").update(values).eq("id", editingId)
      : await supabase.from("packages").insert([values]);

    setSaving(false);

    if (result.error) {
      setPackageMessage("Error: " + result.error.message);
      return;
    }

    setPackageMessage(editingId ? "Package updated successfully." : "Package added successfully.");
    resetForm();
    await loadPackages();
  }

  async function togglePackage(item: Package) {
  const { error } = await supabase
    .from("packages")
    .update({ is_active: !item.is_active })
    .eq("id", item.id);

  if (error) {
    setPackageMessage("Error: " + error.message);
    return;
  }

  await loadPackages();
  }
  async function updateOrder(
    id: string,
    changes: Partial<Pick<Order, "payment_status" | "delivery_status">>
  ) {
    setOrderMessage("Updating order...");

    const { error } = await supabase
      .from("orders")
      .update(changes)
      .eq("id", id);

    if (error) {
      setOrderMessage("Unable to update order: " + error.message);
      return;
    }

    setOrderMessage("Order updated successfully.");
    await loadOrders();
  }
  async function deletePackage(id: string) {
    if (!window.confirm("Are you sure you want to delete this package?")) return;

    const { error } = await supabase
      .from("packages")
      .delete()
      .eq("id", id);

    if (error) {
      setPackageMessage("Error: " + error.message);
      return;
    }

    setPackageMessage("Package deleted.");
    await loadPackages();
  }
 async function enablePushNotifications() {
  setPushLoading(true);
  setPushMessage("");

  try {
    if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
      throw new Error("Push notifications are not supported on this device.");
    }

    if (!("Notification" in window)) {
      throw new Error("Notifications are not supported by this browser.");
    }

    const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;

    if (!publicKey) {
      throw new Error("Push notification public key is missing.");
    }

    const permission = await Notification.requestPermission();

    if (permission !== "granted") {
      throw new Error("Please allow notifications in your browser settings.");
    }

    const registration = await navigator.serviceWorker.ready;

    let subscription = await registration.pushManager.getSubscription();

    if (!subscription) {
      const applicationServerKey = urlBase64ToUint8Array(publicKey);

      subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: applicationServerKey as BufferSource,
      });
    }

    const {
  data: { session },
  error: sessionError,
} = await supabase.auth.getSession();

if (sessionError || !session?.access_token) {
  throw new Error("Please sign in again.");
}

const response = await fetch("/api/push/subscribe", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${session.access_token}`,
  },
  body: JSON.stringify(subscription),
});

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Unable to save subscription.");
    }

    setPushMessage("Notifications successfully enabled on this device.");
  } catch (error) {
    setPushMessage(
      error instanceof Error ? error.message : "Something went wrong."
    );
  } finally {
    setPushLoading(false);
  }
 }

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

      <div className="admin-layout" style={{ display: "flex", minHeight: "calc(100vh - 75px)" }}>
        <aside className="admin-sidebar" style={{ background: "#fff", width: 230, padding: 18, borderRight: "1px solid #e5e7eb" }}>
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

        <main className="admin-main" style={{ flex: 1, minWidth: 280, padding: 26 }}>
          <p style={{ color: "#64748b", fontSize: 13 }}>DATAPAPA / {current?.label}</p>
          <h1 style={{ fontSize: 27, marginBottom: 8 }}>{current?.label}</h1>
          <p style={{ color: "#64748b", marginBottom: 28 }}>Welcome back, Administrator.</p>

          {active === "overview" && (
            <>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))", gap: 16 }}>
                {[
                   ["Total Orders", dashboardStats.totalOrders.toLocaleString()],
                   ["Total Revenue", `GH₵ ${dashboardStats.totalRevenue.toFixed(2)}`],
                   ["Customers", dashboardStats.totalCustomers.toLocaleString()],
                   ["Pending Orders", dashboardStats.pendingOrders.toLocaleString()],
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

          {active === "packages" && (
            <div>
              <div style={{ background: "white", padding: 20, borderRadius: 12, border: "1px solid #e5e7eb", marginBottom: 22 }}>
                <h3>{editingId ? "Edit Package" : "Add New Package"}</h3>

                <label>Network</label>
                <select value={network} onChange={(e) => setNetwork(e.target.value)} style={{ display: "block", width: "100%", padding: 12, margin: "8px 0 16px", border: "1px solid #cbd5e1", borderRadius: 8 }}>
                  <option value="MTN">MTN</option>
                  <option value="Telecel">Telecel</option>
                  <option value="AT">AirtelTigo</option>
                </select>

                <label>Bundle size (GB)</label>
                <input type="number" min="0.1" step="0.1" value={bundle} onChange={(e) => setBundle(e.target.value)} placeholder="e.g. 5" style={{ display: "block", width: "100%", padding: 12, margin: "8px 0 16px", border: "1px solid #cbd5e1", borderRadius: 8, boxSizing: "border-box" }} />

                <label>Price (GH₵)</label>
                <input type="number" min="0.01" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="e.g. 17" style={{ display: "block", width: "100%", padding: 12, margin: "8px 0 18px", border: "1px solid #cbd5e1", borderRadius: 8, boxSizing: "border-box" }} />

                <button onClick={savePackage} disabled={saving} style={{ background: "#111827", color: "white", border: 0, padding: "13px 20px", borderRadius: 8, width: "100%", fontWeight: "bold" }}>
                  {saving ? "Saving..." : editingId ? "Update Package" : "Add Package"}
                </button>

                {editingId && (
                  <button onClick={resetForm} style={{ marginTop: 10, padding: 12, width: "100%", border: "1px solid #cbd5e1", borderRadius: 8, background: "white" }}>
                    Cancel Editing
                  </button>
                )}
              </div>

              {packageMessage && <p style={{ padding: 12, background: "white", borderRadius: 8, overflowWrap: "anywhere" }}>{packageMessage}</p>}

              <div style={{ background: "white", padding: 20, borderRadius: 12, border: "1px solid #e5e7eb" }}>
                <h3>All Data Packages ({packages.length})</h3>

                {packages.length === 0 && !packageMessage && <p>No packages added yet.</p>}

                {packages.map((item) => (
                  <div key={item.id} style={{ borderTop: "1px solid #e5e7eb", padding: "17px 0" }}>
                    <strong>{item.network}</strong>
                    <h3 style={{ margin: "7px 0" }}>{item.bundle_gb} GB — GH₵ {Number(item.price).toFixed(2)}</h3>
                    <p style={{ color: item.is_active ? "#15803d" : "#b91c1c", fontSize: 13 }}>
                      {item.is_active ? "Active" : "Inactive"}
                    </p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      <button onClick={() => editPackage(item)} style={{ padding: "9px 13px", border: 0, borderRadius: 7, background: "#e5e7eb" }}>Edit</button>
                      <button onClick={() => togglePackage(item)} style={{ padding: "9px 13px", border: 0, borderRadius: 7, background: "#fef3c7" }}>
                        {item.is_active ? "Deactivate" : "Activate"}
                      </button>
                      <button onClick={() => deletePackage(item.id)} style={{ padding: "9px 13px", border: 0, borderRadius: 7, background: "#fee2e2", color: "#991b1b" }}>Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

                   {active === "customers" && (
            <div>
              <h3>Registered Customers ({customers.length})</h3>

              <button
                onClick={loadCustomers}
                style={{
                  padding: "10px 16px",
                  marginBottom: 18,
                  border: 0,
                  borderRadius: 8,
                  background: "#111827",
                  color: "white",
                }}
              >
                Refresh Customers
              </button>

              {customerMessage && (
                <p style={{ background: "white", padding: 12, borderRadius: 8 }}>
                  {customerMessage}
                </p>
              )}

              {customersLoading && <p>Loading customers...</p>}

              {!customersLoading && customers.length === 0 && (
                <p>No registered customers found.</p>
              )}

              {customers.map((customer) => (
                <div
                  key={customer.id}
                  style={{
                    background: "white",
                    padding: 18,
                    borderRadius: 12,
                    border: "1px solid #e5e7eb",
                    marginBottom: 14,
                  }}
                >
                  <h3>{customer.full_name}</h3>
                  <p>Email: {customer.email}</p>
                  <p>Phone: {customer.phone}</p>
                  <p style={{ color: "#64748b", fontSize: 12 }}>
                    Registered: {new Date(customer.created_at).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          )}
         
{active === "referrals" && (
  <div>
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))",
      gap: 14,
      marginBottom: 22,
    }}>
      <div style={{ background: "white", padding: 20, borderRadius: 12 }}>
        <p style={{ color: "#64748b" }}>Total Referrals</p>
        <h2>{referrals.length}</h2>
      </div>

      <div style={{ background: "white", padding: 20, borderRadius: 12 }}>
        <p style={{ color: "#64748b" }}>Successful Referrals</p>
        <h2>{referralRewards.length}</h2>
      </div>

      <div style={{ background: "white", padding: 20, borderRadius: 12 }}>
        <p style={{ color: "#64748b" }}>Total Rewards Earned</p>
        <h2>
          GH₵ {referralRewards.reduce(
            (total, reward) => total + Number(reward.amount), 0
          ).toFixed(2)}
        </h2>
      </div>
    </div>

    <button
      onClick={loadReferrals}
      style={{
        padding: "11px 18px",
        background: "#111827",
        color: "white",
        border: 0,
        borderRadius: 8,
        marginBottom: 18,
      }}
    >
      Refresh Referrals
    </button>

    {referralMessage && (
      <p style={{ background: "white", padding: 12, borderRadius: 8 }}>
        {referralMessage}
      </p>
    )}

    {referralsLoading && <p>Loading referral records...</p>}

    {!referralsLoading && referrals.length === 0 && (
      <p>No referral records found yet.</p>
    )}

    {referrals.map((referral) => {
      const referrer = referralCustomers.find(
        (customer) => customer.user_id === referral.referrer_id
      );

      const reward = referralRewards.find(
        (item) => item.referral_id === referral.id
      );

      return (
        <div
          key={referral.id}
          style={{
            background: "white",
            padding: 20,
            borderRadius: 12,
            border: "1px solid #e5e7eb",
            marginBottom: 14,
          }}
        >
          <h3>{referrer?.full_name || "Referrer not found"}</h3>

          <p>Referrer phone: {referrer?.phone || "Unavailable"}</p>
          <p>Referral code: <strong>{referral.referral_code}</strong></p>
          <p>Referred customer phone: {referral.referred_phone || "Unavailable"}</p>

          <p>
            Date: {new Date(referral.created_at).toLocaleString()}
          </p>

          <p style={{
            color: reward ? "#15803d" : "#b45309",
            fontWeight: "bold",
          }}>
            {reward
              ? `Successful — GH₵ ${Number(reward.amount).toFixed(2)} earned`
              : "Awaiting first successful purchase"}
          </p>

          {reward && (
            <p style={{ fontSize: 12, color: "#64748b" }}>
              Reward date: {new Date(reward.created_at).toLocaleString()}
            </p>
          )}
        </div>
      );
    })}
  </div>
)}

            {active === "announcements" && (
            <div>
              <div style={{ background: "white", padding: 20, borderRadius: 12, border: "1px solid #e5e7eb", marginBottom: 22 }}>
                <h3>Create Announcement</h3>
                <p style={{ color: "#64748b" }}>
                  New announcements are saved as inactive. Activate them after reviewing.
                </p>
                <button
                  onClick={() => saveAnnouncement()}
                  style={{ background: "#111827", color: "white", border: 0, padding: "12px 18px", borderRadius: 8 }}
                >
                  Create Announcement
                </button>
              </div>

              {announcementMessage && (
                <p style={{ background: "white", padding: 12, borderRadius: 8 }}>
                  {announcementMessage}
                </p>
              )}

              {announcementsLoading && <p>Loading announcements...</p>}

              {!announcementsLoading && announcements.length === 0 && (
                <p>No announcements yet.</p>
              )}

              {announcements.map((item) => (
                <div key={item.id} style={{ background: "white", padding: 18, borderRadius: 12, border: "1px solid #e5e7eb", marginBottom: 14 }}>
                  <h3>{item.title}</h3>
                  <p>{item.message}</p>

                  {item.banner_text && (
                    <p><strong>Banner:</strong> {item.banner_text}</p>
                  )}

                  <p>Type: {item.announcement_type}</p>

                  <p style={{ color: item.is_active ? "#15803d" : "#b91c1c" }}>
                    {item.is_active ? "Active" : "Inactive"}
                  </p>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    <button
                      onClick={() => saveAnnouncement(item)}
                      style={{ padding: "9px 13px", border: 0, borderRadius: 7, background: "#e5e7eb" }}
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => toggleAnnouncement(item)}
                      style={{ padding: "9px 13px", border: 0, borderRadius: 7, background: "#fef3c7" }}
                    >
                      {item.is_active ? "Deactivate" : "Activate"}
                    </button>

                    <button
                      onClick={() => deleteAnnouncement(item.id)}
                      style={{ padding: "9px 13px", border: 0, borderRadius: 7, background: "#fee2e2", color: "#991b1b" }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
          {active !== "overview" &&
 active !== "packages" &&
 active !== "orders" &&
 active !== "customers" &&
 active !== "referrals" &&
 active !== "announcements" &&
 active !== "settings" && (
            <div style={{ background: "white", padding: 25, borderRadius: 12, border: "1px solid #e5e7eb" }}>
              <h3>{current?.label}</h3>
              <p style={{ color: "#64748b", marginTop: 12 }}>
                This management module will be connected next.
              </p>
            </div>
          )}
         {active === "settings" && (
  <div
    style={{
      background: "white",
      padding: 22,
      borderRadius: 12,
      border: "1px solid #e5e7eb",
      maxWidth: 600,
    }}
  >
    <h3>Admin Notifications</h3>

    <p style={{ color: "#64748b", lineHeight: 1.6 }}>
      Enable push notifications on this device to receive DATAPAPA
      administrator alerts.
    </p>

    <button
      onClick={enablePushNotifications}
      disabled={pushLoading}
      style={{
        background: "#111827",
        color: "white",
        border: 0,
        padding: "13px 18px",
        borderRadius: 8,
        width: "100%",
        fontWeight: "bold",
        opacity: pushLoading ? 0.6 : 1,
      }}
    >
      {pushLoading ? "Enabling..." : "Enable Push Notifications"}
    </button>

    {pushMessage && (
      <p style={{ marginTop: 15, overflowWrap: "anywhere" }}>
        {pushMessage}
      </p>
    )}
  </div>
)}
          {active === "orders" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 18 }}>
                <h3>Customer Orders ({orders.length})</h3>
                <button
                  onClick={loadOrders}
                  style={{ padding: "10px 16px", border: 0, borderRadius: 8, background: "#111827", color: "white" }}
                >
                  Refresh Orders
                </button>
              </div>

              {orderMessage && (
                <p style={{ background: "white", padding: 12, borderRadius: 8 }}>
                  {orderMessage}
                </p>
              )}

              {ordersLoading && <p>Loading orders...</p>}

              {!ordersLoading && orders.length === 0 && (
                <p>No orders found.</p>
              )}

              {orders.map((order) => (
                <div key={order.id} style={{ background: "white", padding: 18, borderRadius: 12, border: "1px solid #e5e7eb", marginBottom: 14 }}>
                  <h3>{order.network} — {order.bundle_gb} GB</h3>
                  <p>Phone: {order.phone}</p>
                  <p>Amount: GH₵ {Number(order.amount).toFixed(2)}</p>
                  <p>Payment: {order.payment_status}</p>
                  <p>Delivery: {order.delivery_status}</p>
                  <p style={{ color: "#64748b", fontSize: 12 }}>
                    Order date: {new Date(order.created_at).toLocaleString()}
                  </p>

                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
                    {order.payment_status !== "paid" && (
                      <button
                        onClick={() => updateOrder(order.id, { payment_status: "paid" })}
                        style={{ padding: "10px 14px", border: 0, borderRadius: 8, background: "#dcfce7", color: "#166534" }}
                      >
                        Mark Paid
                      </button>
                    )}

                    {order.payment_status === "paid" && order.delivery_status !== "delivered" && (
                      <button
                        onClick={() => updateOrder(order.id, { delivery_status: "delivered" })}
                        style={{ padding: "10px 14px", border: 0, borderRadius: 8, background: "#dbeafe", color: "#1e40af" }}
                      >
                        Mark Delivered
                      </button>
                    )}
                  </div>
                </div>
              ))}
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
