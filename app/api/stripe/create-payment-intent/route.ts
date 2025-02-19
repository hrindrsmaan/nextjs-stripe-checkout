// app/api/stripe/create-payment-intent/route.ts
import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-01-27.acacia",
});

export async function POST(request: Request) {
  try {
    const { productId } = await request.json();

    // For simplicity, we use static product details.
    // In a real application, lookup product details from your database.
    const productDetails = {
      name: "Premium Widget",
      amount: 2999, // Amount in cents ($29.99)
      currency: "usd",
    };

    const paymentIntent = await stripe.paymentIntents.create({
      amount: productDetails.amount,
      currency: productDetails.currency,
      description: productDetails.name,
    });

    return NextResponse.json({ clientSecret: paymentIntent.client_secret });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
