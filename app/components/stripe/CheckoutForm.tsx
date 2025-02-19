"use client";
/* eslint-disable */
import React, { useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface PaymentResponse {
  clientSecret: string;
  error?: string;
}

// Define product details including the amount (in cents)
const product = {
  id: "premium-widget",
  name: "Premium Widget",
  amount: 2999, // Amount in cents, so $29.99
};

const CheckoutForm: React.FC = () => {
  const stripe = useStripe();
  const elements = useElements();

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [paymentSuccess, setPaymentSuccess] = useState<boolean>(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!stripe || !elements) {
      setError("Stripe.js has not loaded yet. Please try again later.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Call backend to create a PaymentIntent
      const response = await fetch("/api/stripe/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.id }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to create payment intent");
      }

      const { clientSecret }: PaymentResponse = await response.json();

      // Confirm the card payment using the client secret
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement)!,
        },
      });

      if (result.error) {
        setError(result.error.message || "Payment failed");
      } else if (
        result.paymentIntent &&
        result.paymentIntent.status === "succeeded"
      ) {
        setPaymentSuccess(true);
      } else {
        setError("Unexpected payment status");
      }
    } catch (err) {
      console.error("Payment error:", err);
      setError(
        err instanceof Error ? err.message : "An unknown error occurred"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-xl font-bold">Checkout</CardTitle>
          <div className="mt-2 text-gray-700">
            {product.name} - Amount: ${(product.amount / 100).toFixed(2)}
          </div>
        </CardHeader>
        <CardContent>
          {paymentSuccess ? (
            <div className="text-green-600 text-center text-lg font-semibold">
              Payment Successful!
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <CardElement
                  options={{
                    hidePostalCode: true,
                    style: {
                      base: {
                        fontSize: "16px",
                        color: "#424770",
                        "::placeholder": { color: "#aab7c4" },
                        fontFamily: "Arial, sans-serif",
                      },
                      invalid: {
                        color: "#9e2146",
                      },
                    },
                  }}
                />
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
