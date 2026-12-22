
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import * as webpush from "web-push";
export async function POST(request: Request) { 
  console.log("DATAPAPA ORDER NOTIFICATION API REACHED");
  try {
    const { notificationToken } = await request.json();

    if (
      typeof notificationToken !== "string" ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(notificationToken)
    ) {
      return NextResponse.json(
        { error: "Invalid notification token." },
        { status: 400 }
      );
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
    const privateKey = process.env.VAPID_PRIVATE_KEY;
    const subject = process.env.VAPID_SUBJECT;

    if (
      !supabaseUrl ||
      !serviceKey ||
      !publicKey ||
      !privateKey ||
      !subject
    ) {
      return NextResponse.json(
        { error: "Notification service is not configured." },
        { status: 500 }
      );
    }

    const supabase = createClient(supabaseUrl, serviceKey);

    const { data: order, error: orderError } = await supabase
      .from("orders")
      .select("id, created_at, network, bundle_gb, amount, phone")
      .eq("notification_token", notificationToken)
      .single();
    console.log("DATAPAPA ORDER LOOKUP", {
  found: Boolean(order),
  error: orderError?.message ?? null,
});

    if (orderError || !order) {
      return NextResponse.json(
        { error: "Order not found." },
        { status: 404 }
      );
    }

    const orderAge =
      Date.now() - new Date(order.created_at).getTime();

    if (orderAge < 0 || orderAge > 5 * 60 * 1000) {
      return NextResponse.json(
        { error: "Order is outside the notification window." },
        { status: 400 }
      );
    }

    const { data: subscriptions, error: subscriptionError } =
      await supabase
        .from("admin_push_subscriptions")
        .select("id, endpoint, p256dh_key, auth_key");
    console.log("DATAPAPA SUBSCRIPTION LOOKUP", {
  count: subscriptions?.length ?? 0,
  error: subscriptionError?.message ?? null,
});

    if (subscriptionError) {
      return NextResponse.json(
        { error: "Could not retrieve administrator subscriptions." },
        { status: 500 }
      );
    }

    if (!subscriptions || subscriptions.length === 0) {
      return NextResponse.json({
        success: true,
        message: "No administrator devices are subscribed.",
      });
    }

    const { error: logError } = await supabase
      .from("admin_push_notification_logs")
      .insert({ order_id: order.id });

    if (logError) {
      if (logError.code === "23505") {
        return NextResponse.json({
          success: true,
          message: "This order has already triggered a notification.",
        });
      }

      return NextResponse.json(
        { error: "Could not record notification." },
        { status: 500 }
      );
    }

    webpush.setVapidDetails(subject, publicKey, privateKey);

    const payload = JSON.stringify({
      title: "DATAPAPA - New Order",
      body: `${order.network} ${order.bundle_gb}GB order received. Amount: GH₵${order.amount}. Phone: ${order.phone}`,
      url: "/admin",
    });

    const results = await Promise.allSettled(
      subscriptions.map(async (subscription) => {
        try {
          await webpush.sendNotification(
            {
              endpoint: subscription.endpoint,
              keys: {
                p256dh: subscription.p256dh_key,
                auth: subscription.auth_key,
              },
            },
            payload
          );
        } catch (error: any) {
          if (error.statusCode === 404 || error.statusCode === 410) {
            await supabase
              .from("admin_push_subscriptions")
              .delete()
              .eq("id", subscription.id);
          }

          throw error;
        }
      })
    );

    const successful = results.filter(
      (result) => result.status === "fulfilled"
    ).length;

    if (successful === 0) {
      await supabase
        .from("admin_push_notification_logs")
        .delete()
        .eq("order_id", order.id);

      return NextResponse.json(
        { error: "Notification could not be delivered." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      sent: successful,
    });
   } catch (error) {
    console.error("DATAPAPA ORDER NOTIFICATION ERROR", error);
    return NextResponse.json(
      { error: "Unable to process order notification." },
      { status: 500 }
    );
  }
}
