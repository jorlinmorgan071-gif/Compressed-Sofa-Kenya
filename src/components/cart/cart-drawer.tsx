"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, MessageCircle, ShieldAlert, Trash2 } from "lucide-react";
import type { CreateOrderResult, CustomerDetails, DeliveryMode } from "@/types/store";
import { useCart } from "@/components/cart-provider";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ClassicSelector } from "@/components/ui/uilora/classic-selector";
import { QuantityStepper } from "@/components/ui/kokonut/quantity-stepper";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { useCelebration } from "@/components/anime/celebration";
import { formatKes } from "@/lib/utils";
import { STORE_INFO } from "@/data/catalog";
import { toast } from "sonner";

type CheckoutState = "cart" | "checkout" | "success";

/**
 * Persistent slide-over cart & checkout sheet.
 * Steps: cart review → fulfilment & details → order confirmation (with the
 * Anime.js celebration and the WhatsApp hand-off).
 */
export function CartDrawer() {
  const { isOpen, closeCart, lines, items, subtotal, zones, setQuantity, removeItem, clearCart, hydrated } = useCart();
  const [step, setStep] = useState<CheckoutState>("cart");
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>("pickup");
  const [zoneId, setZoneId] = useState<string>("pickup-likoni");
  const [customer, setCustomer] = useState<CustomerDetails>({ name: "", phone: "", address: "" });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<Extract<CreateOrderResult, { ok: true }> | null>(null);
  const celebrationRef = useCelebration(step === "success");

  const zone = useMemo(
    () => zones.find((z) => z.id === zoneId) ?? zones[0],
    [zones, zoneId],
  );
  const deliveryFee = deliveryMode === "pickup" ? 0 : (zone?.feeKes ?? 0);
  const total = subtotal + deliveryFee;

  const deliveryDetailsOk =
    deliveryMode === "pickup" ||
    (customer.name.trim().length > 1 &&
      /^[0-9+\s-]{9,15}$/.test(customer.phone) &&
      customer.address.trim().length > 3);

  const onOpenChange = (open: boolean) => {
    if (!open) closeCart();
    if (!open && step === "success") {
      setStep("cart");
      setResult(null);
      clearCart();
    }
  };

  const submitOrder = async () => {
    if (lines.length === 0) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items,
          deliveryMode,
          deliveryZoneId: deliveryMode === "pickup" ? "pickup-likoni" : zoneId,
          customer,
        }),
      });
      const data = (await res.json()) as CreateOrderResult;
      if (!data.ok) {
        toast.error(data.error || "Could not place the order.");
        return;
      }
      setResult(data);
      setStep("success");
      window.open(data.whatsappUrl, "_blank", "noopener");
    } catch {
      toast.error("Network error — please try again or order directly on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  const isPickupZoneId = zones[0]?.id ?? "pickup-likoni";

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle>
            {step === "cart" && "Your Cart"}
            {step === "checkout" && "Fulfilment & Details"}
            {step === "success" && "Order Confirmed"}
          </SheetTitle>
          <SheetDescription>
            {step === "cart" && `${lines.length} line${lines.length === 1 ? "" : "s"} · demo checkout, confirmed on WhatsApp`}
            {step === "checkout" && "Pick it up at Store #7 or have it delivered"}
            {step === "success" && "We've prepared your WhatsApp message"}
          </SheetDescription>
        </SheetHeader>

        {/* ------------------------------ CART STEP ------------------------------ */}
        {step === "cart" && (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {hydrated && lines.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                  <p className="font-display text-2xl italic text-muted">Your cart is empty</p>
                  <p className="max-w-56 text-[13px] text-muted-deep">
                    Explore the collection — every design ships vacuum-sealed from Store #7.
                  </p>
                  <Button variant="outline" onClick={closeCart}>
                    Continue Shopping
                  </Button>
                </div>
              ) : (
                <ul className="space-y-4">
                  {lines.map((line, idx) => (
                    <li key={`${line.productId}-${line.variantId}-${line.colorId}`} className="flex gap-4">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={line.product.media.studioImage}
                        alt={line.product.name}
                        className="h-24 w-20 shrink-0 rounded-xl border border-hairline object-cover"
                        loading="lazy"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="truncate text-[14px] font-semibold text-alabaster">
                              {line.product.name}
                            </p>
                            <p className="text-[12px] text-muted">
                              {line.variant.size} · {line.color.name}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(idx)}
                            aria-label={`Remove ${line.product.name} from cart`}
                            className="rounded-full p-1.5 text-muted-deep transition-colors hover:bg-white/5 hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass/60"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden />
                          </button>
                        </div>
                        <div className="mt-2.5 flex items-center justify-between gap-2">
                          <QuantityStepper
                            size="sm"
                            value={line.quantity}
                            onChange={(q) => setQuantity(idx, q)}
                          />
                          <p className="text-[13px] font-bold text-brass">{formatKes(line.lineTotalKes)}</p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {lines.length > 0 && (
              <div className="border-t border-hairline px-6 py-5">
                <div className="mb-4 flex items-center justify-between text-sm">
                  <span className="text-muted">Subtotal</span>
                  <span className="font-display text-2xl font-semibold text-alabaster">
                    {formatKes(subtotal)}
                  </span>
                </div>
                <Button size="lg" className="w-full" onClick={() => setStep("checkout")}>
                  Checkout — {formatKes(subtotal)}
                </Button>
                <p className="mt-3 text-center text-[11px] text-muted-deep">
                  Delivery calculated next · Prices in KES
                </p>
              </div>
            )}
          </>
        )}

        {/* ---------------------------- CHECKOUT STEP ---------------------------- */}
        {step === "checkout" && (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5">
              <div className="mb-6">
                <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
                  Fulfilment
                </p>
                <ClassicSelector<DeliveryMode>
                  name="fulfilment"
                  label="Fulfilment method"
                  columns={2}
                  value={deliveryMode}
                  onChange={(mode) => {
                    setDeliveryMode(mode);
                    if (mode === "pickup") setZoneId(isPickupZoneId);
                    else if (zoneId === isPickupZoneId) setZoneId(zones[1]?.id ?? "");
                  }}
                  options={[
                    {
                      value: "pickup",
                      label: "Store Pickup",
                      hint: "Likoni Store #7 · Free",
                    },
                    {
                      value: "delivery",
                      label: "Delivery",
                      hint: "Mombasa & countrywide",
                    },
                  ]}
                />
              </div>

              {deliveryMode === "delivery" && (
                <div className="mb-6">
                  <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
                    Delivery zone
                  </p>
                  <ClassicSelector
                    name="delivery-zone"
                    label="Delivery zone"
                    columns={1}
                    value={zoneId}
                    onChange={setZoneId}
                    options={zones
                      .filter((z) => z.id !== isPickupZoneId)
                      .map((z) => ({
                        value: z.id,
                        label: z.label,
                        hint: `${z.description} · ${z.eta}`,
                        trailing: z.feeKes === 0 ? "FREE" : formatKes(z.feeKes),
                      }))}
                  />
                </div>
              )}

              {deliveryMode === "delivery" && (
                <div className="mb-6 space-y-4 rounded-2xl panel-inset p-4">
                  <div>
                    <Label htmlFor="cust-name">Full name</Label>
                    <Input
                      id="cust-name"
                      className="mt-1.5"
                      placeholder="e.g. Amina Juma"
                      value={customer.name}
                      onChange={(e) => setCustomer((c) => ({ ...c, name: e.target.value }))}
                      autoComplete="name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="cust-phone">Phone (M-Pesa number)</Label>
                    <Input
                      id="cust-phone"
                      className="mt-1.5"
                      placeholder="07XX XXX XXX"
                      inputMode="tel"
                      value={customer.phone}
                      onChange={(e) => setCustomer((c) => ({ ...c, phone: e.target.value }))}
                      autoComplete="tel"
                    />
                  </div>
                  <div>
                    <Label htmlFor="cust-address">Delivery address</Label>
                    <Input
                      id="cust-address"
                      className="mt-1.5"
                      placeholder="Estate, street, house number"
                      value={customer.address}
                      onChange={(e) => setCustomer((c) => ({ ...c, address: e.target.value }))}
                      autoComplete="street-address"
                    />
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3 rounded-2xl border border-hairline/60 bg-[#14161b] p-4">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-brass" aria-hidden />
                <p className="text-[12px] leading-relaxed text-muted">
                  <strong className="text-alabaster">Demo checkout:</strong> online M-Pesa STK
                  payments are coming in Phase 2. Your order is confirmed
                  through WhatsApp — we&apos;ll send a pre-filled message with
                  your itemized cart and reference.
                </p>
              </div>
            </div>

            <div className="border-t border-hairline px-6 py-5">
              <dl className="mb-4 space-y-1.5 text-[13px]">
                <div className="flex justify-between">
                  <dt className="text-muted">Subtotal</dt>
                  <dd className="tabular-nums text-alabaster">{formatKes(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">{deliveryMode === "pickup" ? "Pickup" : `Delivery — ${zone?.label ?? ""}`}</dt>
                  <dd className="tabular-nums text-alabaster">
                    {deliveryFee === 0 ? "FREE" : formatKes(deliveryFee)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-hairline/60 pt-2.5 text-[15px] font-bold">
                  <dt className="text-alabaster">Total</dt>
                  <dd className="font-display text-xl text-brass">{formatKes(total)}</dd>
                </div>
              </dl>
              <Button
                size="lg"
                className="w-full"
                disabled={submitting || !deliveryDetailsOk || lines.length === 0}
                onClick={submitOrder}
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                {submitting ? "Placing order…" : "Complete Order via WhatsApp"}
              </Button>
              <button
                type="button"
                onClick={() => setStep("cart")}
                className="mt-3 w-full text-center text-[12px] text-muted transition-colors hover:text-alabaster"
              >
                ← Back to cart
              </button>
            </div>
          </>
        )}

        {/* ---------------------------- SUCCESS STEP ---------------------------- */}
        {step === "success" && result && (
          <div className="relative flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div ref={celebrationRef} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden" />
            <CheckCircle2 className="h-14 w-14 text-sage" aria-hidden />
            <h3 className="mt-5 font-display text-3xl font-semibold text-alabaster">
              Order placed!
            </h3>
            <p className="mt-2 max-w-xs text-[13.5px] leading-relaxed text-muted">
              Your order reference is
            </p>
            <p className="mt-1.5 rounded-full border border-brass/40 bg-brass/10 px-6 py-2.5 font-mono text-lg font-bold tracking-[0.12em] text-brass">
              {result.order.orderRef}
            </p>
            <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-muted">
              A WhatsApp message to <strong className="text-alabaster">{STORE_INFO.whatsappDisplay}</strong>{" "}
              should have opened with your full order. If it didn&apos;t, tap below.
            </p>
            <div className="mt-6 flex flex-col gap-3 self-stretch">
              <Button
                size="lg"
                onClick={() => window.open(result.whatsappUrl, "_blank", "noopener")}
              >
                <MessageCircle className="h-4 w-4" aria-hidden /> Open WhatsApp Again
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  setStep("cart");
                  setResult(null);
                  clearCart();
                  closeCart();
                }}
              >
                Continue Shopping
              </Button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
