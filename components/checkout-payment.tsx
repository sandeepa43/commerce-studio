"use client";

import { useEffect, useState } from "react";
import { Elements, PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { solidButton } from "@/components/styles";
import { formatMoney } from "@/lib/format";
import type { OrderRecord, Quote } from "@/lib/types";
import { pendingOrderKey } from "@/store/order-store";

const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
const stripePromise = publishableKey ? loadStripe(publishableKey) : null;

type CheckoutPayload = {
  orderId: string;
  email: string;
  lines: { productId: string; variantId: string; quantity: number }[];
  discountCode: string | null;
  shippingMethodId: string;
};

type CheckoutPaymentProps = {
  payload: CheckoutPayload;
  orderDraft: OrderRecord;
  onPaid: (payment: { provider: "stripe" | "demo"; paymentIntentId: string | null }) => Promise<void>;
};

type IntentResponse = {
  demo?: boolean;
  clientSecret?: string | null;
  error?: string;
  quote?: Quote;
};

const rememberOrder = (order: OrderRecord) => {
  sessionStorage.setItem(pendingOrderKey, JSON.stringify(order));
};

const CardForm = ({
  onPaid,
  orderDraft,
}: {
  onPaid: CheckoutPaymentProps["onPaid"];
  orderDraft: OrderRecord;
}) => {
  const stripe = useStripe();
  const elements = useElements();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePay = async () => {
    if (!stripe || !elements) return;
    setSubmitting(true);
    setError(null);
    rememberOrder({ ...orderDraft, payment: { provider: "stripe", paymentIntentId: null } });

    const result = await stripe.confirmPayment({
      elements,
      redirect: "if_required",
      confirmParams: {
        return_url: `${window.location.origin}/checkout/success?order=${orderDraft.id}`,
      },
    });

    if (result.error) {
      setError(result.error.message ?? "The payment didn’t go through.");
      setSubmitting(false);
      return;
    }

    const status = result.paymentIntent?.status;
    if (status === "succeeded" || status === "processing") {
      await onPaid({
        provider: "stripe",
        paymentIntentId: result.paymentIntent?.id ?? null,
      });
      return;
    }

    setError("The payment is still pending. You can try the card again.");
    setSubmitting(false);
  };

  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        void handlePay();
      }}
    >
      <PaymentElement />
      {error && (
        <p className="text-sm text-clay-deep" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className={solidButton} disabled={!stripe || submitting}>
        {submitting ? "Paying…" : "Pay now"}
      </button>
      <p className="text-xs text-muted">Test card 4242 4242 4242 4242, any future date, any CVC, any postal code.</p>
    </form>
  );
};

export const CheckoutPayment = ({ payload, orderDraft, onPaid }: CheckoutPaymentProps) => {
  const [loading, setLoading] = useState(true);
  const [demo, setDemo] = useState(false);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [serverQuote, setServerQuote] = useState<Quote | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;

    const loadIntent = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch("/api/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = (await response.json()) as IntentResponse;
        if (!active) return;
        if (!response.ok) {
          setError(data.error ?? "We couldn’t start payment.");
          setLoading(false);
          return;
        }
        setDemo(Boolean(data.demo));
        setClientSecret(data.clientSecret ?? null);
        setServerQuote(data.quote ?? null);
      } catch {
        if (active) setError("We couldn’t reach the payment service.");
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadIntent();
    return () => {
      active = false;
    };
  }, [payload]);

  const handleDemoPay = async () => {
    setSubmitting(true);
    rememberOrder({ ...orderDraft, payment: { provider: "demo", paymentIntentId: null } });
    await onPaid({ provider: "demo", paymentIntentId: null });
  };

  if (loading) return <p className="text-sm text-muted">Preparing payment…</p>;
  if (error) {
    return (
      <p className="text-sm text-clay-deep" role="alert">
        {error}
      </p>
    );
  }

  return (
    <div className="grid gap-4">
      {serverQuote && (
        <p className="text-sm text-muted">
          Charging <span className="text-ink tabular-nums">{formatMoney(serverQuote.total)}</span>
        </p>
      )}
      {demo ? (
        <div className="rounded-[1.4rem] border border-dashed border-ink/20 p-5">
          <p className="font-serif text-2xl">Demo checkout</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Stripe test keys aren’t in this environment, so the order is saved on this device. Add
            NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY and STRIPE_SECRET_KEY to charge 4242 4242 4242 4242.
          </p>
          <button type="button" onClick={() => void handleDemoPay()} disabled={submitting} className={`${solidButton} mt-5`}>
            {submitting ? "Placing order…" : "Place demo order"}
          </button>
        </div>
      ) : (
        clientSecret &&
        stripePromise && (
          <Elements
            stripe={stripePromise}
            options={{
              clientSecret,
              appearance: {
                theme: "stripe",
                variables: {
                  colorPrimary: "#1f3d32",
                  colorBackground: "#faf7f2",
                  colorText: "#1c1915",
                  colorDanger: "#8d4326",
                  borderRadius: "16px",
                  fontFamily: "Avenir Next, Trebuchet MS, sans-serif",
                },
              },
            }}
          >
            <CardForm onPaid={onPaid} orderDraft={orderDraft} />
          </Elements>
        )
      )}
    </div>
  );
};
