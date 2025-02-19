// CheckoutForm.tsx
"use client";

import React, { useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);
    setError(null);

    try {
      // Call your backend to create a PaymentIntent
      const res = await fetch("/api/stripe/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: "premium-widget" }),
      });
      const data = await res.json();
      const clientSecret = data.clientSecret;

      // Confirm the card payment using the client secret
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement)!,
        },
      });

      if (result.error) {
        setError(result.error.message || "Payment failed");
      } else if (result.paymentIntent?.status === "succeeded") {
        setPaymentSuccess(true);
      }
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Checkout</CardTitle>
        </CardHeader>
        <CardContent>
          {paymentSuccess ? (
            <div className="text-green-600 text-center">
              Payment Successful!
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <CardElement options={{ hidePostalCode: true }} />
              </div>
              {error && <div className="text-red-600 mb-4">{error}</div>}
              <Button
                type="submit"
                disabled={!stripe || loading}
                className="w-full"
              >
                {loading ? "Processing…" : "Pay Now"}
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default CheckoutForm;
