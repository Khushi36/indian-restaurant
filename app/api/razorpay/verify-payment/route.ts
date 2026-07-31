import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { createClient } from "@supabase/supabase-js";

// Use service role key for server-side updates (bypasses RLS)
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(request: NextRequest) {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      supabase_order_id,
    } = await request.json();

    // ── 1. Verify signature ──────────────────────────
    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
      .update(body)
      .digest("hex");

    const isValid = expectedSignature === razorpay_signature;

    if (!isValid) {
      // Mark payment as failed in Supabase
      if (supabase_order_id) {
        await supabaseAdmin
          .from("orders")
          .update({ payment_status: "failed" })
          .eq("id", supabase_order_id);
      }

      return NextResponse.json(
        { error: "Invalid payment signature", verified: false },
        { status: 400 }
      );
    }

    // ── 2. Update order as paid ──────────────────────
    if (supabase_order_id) {
      const { error } = await supabaseAdmin
        .from("orders")
        .update({
          payment_status: "paid",
          razorpay_order_id: razorpay_order_id,
        })
        .eq("id", supabase_order_id);

      if (error) {
        console.error("Failed to update order:", error);
        return NextResponse.json(
          { error: "Payment verified but order update failed" },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({
      verified: true,
      payment_id: razorpay_payment_id,
    });
  } catch (error: any) {
    console.error("Payment verification failed:", error);
    return NextResponse.json(
      { error: error.message || "Verification failed" },
      { status: 500 }
    );
  }
}
