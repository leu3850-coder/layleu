import {CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X} from 'lucide-react';
import {User} from 'firebase/auth';
import {useEffect, useMemo, useState} from 'react';
import {
  CartItem,
  CustomerDetails,
  FulfillmentType,
  Order,
  PaymentMethod,
  StoreSettings,
  UserProfile,
} from '../types/store';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  settings: StoreSettings;
  user: User | null;
  userProfile: UserProfile | null;
  onSignInWithGoogle: () => Promise<void>;
  onUpdateQty: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearCart: () => void;
  onPlaceOrder: (order: Order) => Promise<void>;
  onOpenOrders: () => void;
}

const PICKUP_WINDOWS = [
  'ASAP (15–20 min)',
  'Today · 12:30 PM – 12:45 PM',
  'Today · 1:15 PM – 1:30 PM',
  'Today · 5:30 PM – 5:45 PM',
];

const DELIVERY_WINDOWS = [
  'ASAP (25–35 min)',
  'Today · 12:30 PM – 1:00 PM',
  'Today · 1:30 PM – 2:00 PM',
  'Today · 6:00 PM – 6:30 PM',
];

export function CartDrawer({
  isOpen,
  onClose,
  items,
  settings,
  user,
  userProfile,
  onSignInWithGoogle,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onPlaceOrder,
  onOpenOrders,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [fulfillment, setFulfillment] = useState<FulfillmentType>('delivery');
  const [scheduledWindow, setScheduledWindow] = useState<string>(DELIVERY_WINDOWS[0]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card_on_arrival');
  const [tipRate, setTipRate] = useState<number>(0.15);
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState('');
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const [customer, setCustomer] = useState<CustomerDetails>({
    name: '',
    phone: '',
    address: '',
    postalCode: '',
    deliveryInstructions: '',
  });

  useEffect(() => {
    if (userProfile) {
      setCustomer((prev) => ({
        name: prev.name || userProfile.displayName || '',
        phone: prev.phone || userProfile.phone || '',
        address: prev.address || userProfile.defaultAddress || '',
        postalCode: prev.postalCode || userProfile.defaultPostalCode || '',
        deliveryInstructions: prev.deliveryInstructions,
      }));
    } else if (user) {
      setCustomer((prev) => ({
        ...prev,
        name: prev.name || user.displayName || '',
      }));
    }
  }, [userProfile, user]);

  useEffect(() => {
    if (!isOpen) return;
    if (items.length > 0 && step === 'confirmed') {
      setStep('bag');
      setConfirmedOrder(null);
    }
  }, [isOpen, items.length, step]);

  useEffect(() => {
    setScheduledWindow(fulfillment === 'delivery' ? DELIVERY_WINDOWS[0] : PICKUP_WINDOWS[0]);
  }, [fulfillment]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [items],
  );

  const discount = useMemo(() => {
    if (
      appliedPromo &&
      settings.promoCode &&
      appliedPromo === settings.promoCode.toUpperCase() &&
      settings.promoDiscountPercent > 0
    ) {
      return Number((subtotal * (settings.promoDiscountPercent / 100)).toFixed(2));
    }
    return 0;
  }, [subtotal, appliedPromo, settings.promoCode, settings.promoDiscountPercent]);

  const discountedSubtotal = Math.max(0, subtotal - discount);
  const deliveryFee =
    fulfillment === 'delivery' &&
    discountedSubtotal < settings.freeDeliveryThreshold &&
    items.length > 0
      ? settings.baseDeliveryFee
      : 0;
  const tip = Number((discountedSubtotal * tipRate).toFixed(2));
  const total = Number((discountedSubtotal + deliveryFee + tip).toFixed(2));
  const amountToFreeDelivery = Math.max(0, settings.freeDeliveryThreshold - discountedSubtotal);
  const freeDeliveryProgress =
    settings.freeDeliveryThreshold > 0
      ? Math.min(100, (discountedSubtotal / settings.freeDeliveryThreshold) * 100)
      : 100;

  if (!isOpen) return null;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (settings.promoCode && code === settings.promoCode.toUpperCase()) {
      setAppliedPromo(code);
      setPromoError('');
    } else {
      setPromoError(
        settings.promoCode
          ? `Code not recognized. Try ${settings.promoCode} for ${settings.promoDiscountPercent}% off.`
          : 'No active promo code available.',
      );
    }
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings.storeOpen) {
      setFormError('Our kitchen is currently paused for new orders. Please check back shortly.');
      return;
    }
    if (!user) {
      setFormError('Please sign in with Google above before placing your order.');
      return;
    }
    if (!customer.name.trim() || !customer.phone.trim()) {
      setFormError('Please enter your full name and phone number.');
      return;
    }
    if (fulfillment === 'delivery' && (!customer.address.trim() || !customer.postalCode.trim())) {
      setFormError('Please provide your street address and postal code for delivery.');
      return;
    }

    setFormError('');
    setSubmitting(true);
    try {
      const orderNumber = `AG-${Math.floor(1040 + Math.random() * 8900)}`;
      const newOrder: Order = {
        id: orderNumber,
        customerUid: user.uid,
        customerEmail: user.email || '',
        createdAt: new Date().toISOString(),
        fulfillment,
        scheduledWindow,
        paymentMethod,
        status: 'Order Confirmed',
        items: [...items],
        subtotal,
        discount,
        deliveryFee,
        tip,
        total,
        customer: {...customer},
        promoCode: appliedPromo ?? undefined,
      };

      await onPlaceOrder(newOrder);
      onClearCart();
      setConfirmedOrder(newOrder);
      setStep('confirmed');
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : 'Unable to place order right now. Please try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag and checkout"
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg h-full bg-[#F9F9F8] border-l border-[#E5E5E0] shadow-2xl flex flex-col"
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 bg-white border-b border-[#E5E5E0] flex items-center justify-between gap-4">
          <h2 className="font-display text-xl font-semibold text-[#18181B]">
            {step === 'bag' && 'Your Order Bag'}
            {step === 'checkout' && 'Checkout Details'}
            {step === 'confirmed' && 'Order Confirmed'}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag drawer"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#E5E5E0] text-[#52525B] hover:text-[#18181B] hover:bg-[#F2F2EF] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Step 3: Confirmed Receipt */}
        {step === 'confirmed' && confirmedOrder && (
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <div className="p-5 bg-white border border-[#E5E5E0] rounded-xl">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#1B4332] shrink-0 mt-0.5" />
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#1B4332] font-medium">
                    Order #{confirmedOrder.id} Confirmed
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#18181B]">
                    Thank you, {confirmedOrder.customer.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#52525B]">
                    {confirmedOrder.fulfillment === 'delivery'
                      ? `Dispatching to ${confirmedOrder.customer.address} · ${confirmedOrder.scheduledWindow}`
                      : `Ready at Alder & Grain Counter · ${confirmedOrder.scheduledWindow}`}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 bg-white border border-[#E5E5E0] rounded-xl space-y-3">
              <h4 className="text-sm font-semibold text-[#18181B]">Receipt Summary</h4>
              <ul className="divide-y divide-[#F0F0EC]">
                {confirmedOrder.items.map((item) => (
                  <li key={item.cartItemId} className="py-2.5 flex justify-between gap-4 text-sm">
                    <div>
                      <p className="font-medium text-[#18181B]">
                        {item.quantity} × {item.menuItem.name}
                      </p>
                      <p className="text-xs text-[#71717A]">
                        {Object.values(item.selectedOptions)
                          .map((o) => o.label)
                          .join(' · ')}
                      </p>
                    </div>
                    <span className="font-medium text-[#18181B] tabular-nums">
                      ${(item.unitPrice * item.quantity).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 border-t border-[#E5E5E0] space-y-1.5 text-sm">
                <div className="flex justify-between text-[#52525B] tabular-nums">
                  <span>Subtotal</span>
                  <span>${confirmedOrder.subtotal.toFixed(2)}</span>
                </div>
                {confirmedOrder.discount > 0 && (
                  <div className="flex justify-between text-[#1B4332] tabular-nums">
                    <span>Promo ({confirmedOrder.promoCode})</span>
                    <span>-${confirmedOrder.discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#52525B] tabular-nums">
                  <span>
                    {confirmedOrder.fulfillment === 'delivery' ? 'Local Delivery' : 'Kitchen Pickup'}
                  </span>
                  <span>
                    {confirmedOrder.deliveryFee === 0
                      ? 'Free'
                      : `$${confirmedOrder.deliveryFee.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-[#52525B] tabular-nums">
                  <span>Kitchen Tip</span>
                  <span>${confirmedOrder.tip.toFixed(2)}</span>
                </div>
                <div className="pt-2 border-t border-[#E5E5E0] flex justify-between font-semibold text-[#18181B] tabular-nums">
                  <span>
                    Total (
                    {confirmedOrder.paymentMethod === 'cash_on_delivery'
                      ? 'Cash on Arrival'
                      : 'Card on Arrival'}
                    )
                  </span>
                  <span>${confirmedOrder.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenOrders();
                }}
                className="w-full h-11 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#143325] rounded-lg transition-colors cursor-pointer"
              >
                Track Live Order Status
              </button>
              <button
                type="button"
                onClick={() => {
                  setStep('bag');
                  onClose();
                }}
                className="w-full h-11 text-sm font-medium text-[#18181B] bg-white border border-[#E5E5E0] hover:bg-[#F2F2EF] rounded-lg transition-colors cursor-pointer"
              >
                Return to Menu
              </button>
            </div>
          </div>
        )}

        {/* Empty Bag State */}
        {step !== 'confirmed' && items.length === 0 && (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-12 h-12 rounded-full bg-[#F2F2EF] border border-[#E5E5E0] flex items-center justify-center mb-4">
              <ShoppingBag className="w-5 h-5 text-[#52525B]" />
            </div>
            <h3 className="font-display text-xl font-semibold text-[#18181B]">
              Your order bag is empty
            </h3>
            <p className="mt-2 text-sm text-[#52525B] max-w-xs">
              Add burgers, kitchen plates, pastries, or craft drinks to start an order for pickup or
              local delivery.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#143325] rounded-lg transition-colors cursor-pointer"
            >
              Browse Today&apos;s Menu
            </button>
          </div>
        )}

        {/* Step 1: Bag Items & Summary */}
        {step === 'bag' && items.length > 0 && (
          <>
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {!settings.storeOpen && (
                <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900 font-medium">
                  Our kitchen is temporarily paused for new orders. You can keep items in your bag
                  until ordering resumes.
                </div>
              )}

              {/* Fulfillment Switch */}
              <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F2F2EF] border border-[#E5E5E0] rounded-lg">
                <button
                  type="button"
                  onClick={() => setFulfillment('delivery')}
                  className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    fulfillment === 'delivery'
                      ? 'bg-white text-[#18181B] shadow-xs'
                      : 'text-[#52525B] hover:text-[#18181B]'
                  }`}
                >
                  Local Delivery
                </button>
                <button
                  type="button"
                  onClick={() => setFulfillment('pickup')}
                  className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    fulfillment === 'pickup'
                      ? 'bg-white text-[#18181B] shadow-xs'
                      : 'text-[#52525B] hover:text-[#18181B]'
                  }`}
                >
                  Kitchen Pickup
                </button>
              </div>

              {/* Free Delivery Meter */}
              {fulfillment === 'delivery' && (
                <div className="p-3.5 bg-white border border-[#E5E5E0] rounded-lg">
                  <p className="text-xs font-medium text-[#18181B] tabular-nums">
                    {amountToFreeDelivery > 0
                      ? `Add $${amountToFreeDelivery.toFixed(2)} more for free local delivery`
                      : 'Complimentary local delivery unlocked'}
                  </p>
                  <div className="mt-2 h-1.5 w-full bg-[#F2F2EF] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#1B4332] transition-all duration-300"
                      style={{width: `${freeDeliveryProgress}%`}}
                    />
                  </div>
                </div>
              )}

              {/* Itemized List */}
              <ul className="space-y-3">
                {items.map((item) => {
                  const optionSummary = Object.values(item.selectedOptions)
                    .map((o) => o.label)
                    .join(' · ');
                  const addonSummary = item.selectedAddons.map((a) => a.label).join(', ');
                  return (
                    <li
                      key={item.cartItemId}
                      className="p-4 bg-white border border-[#E5E5E0] rounded-xl flex flex-col gap-3"
                    >
                      <div className="flex justify-between items-start gap-3">
                        <div>
                          <h3 className="text-sm font-semibold text-[#18181B]">
                            {item.menuItem.name}
                          </h3>
                          {optionSummary && (
                            <p className="mt-0.5 text-xs text-[#52525B]">{optionSummary}</p>
                          )}
                          {addonSummary && (
                            <p className="mt-0.5 text-xs text-[#52525B]">+ {addonSummary}</p>
                          )}
                          {item.notes && (
                            <p className="mt-1 text-xs italic text-[#71717A]">
                              Note: &ldquo;{item.notes}&rdquo;
                            </p>
                          )}
                        </div>
                        <span className="text-sm font-semibold text-[#18181B] tabular-nums shrink-0">
                          ${(item.unitPrice * item.quantity).toFixed(2)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-[#F4F4F0]">
                        <div className="inline-flex items-center border border-[#E5E5E0] rounded-lg">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartItemId, -1)}
                            aria-label={`Decrease quantity of ${item.menuItem.name}`}
                            className="w-8 h-8 inline-flex items-center justify-center text-[#18181B] hover:bg-[#F2F2EF] rounded-l-lg cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartItemId, 1)}
                            aria-label={`Increase quantity of ${item.menuItem.name}`}
                            className="w-8 h-8 inline-flex items-center justify-center text-[#18181B] hover:bg-[#F2F2EF] rounded-r-lg cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.cartItemId)}
                          className="inline-flex items-center gap-1 text-xs text-[#71717A] hover:text-[#18181B] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Promo Code */}
              {settings.promoCode && (
                <form onSubmit={handleApplyPromo} className="space-y-1.5">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder={`Promo code (try ${settings.promoCode})`}
                      aria-label="Promo code"
                      className="flex-1 h-10 px-3 text-sm bg-white border border-[#E5E5E0] rounded-lg text-[#18181B] placeholder:text-[#71717A] focus:outline-none focus:border-[#1B4332]"
                    />
                    <button
                      type="submit"
                      className="px-4 h-10 text-xs font-semibold text-[#18181B] bg-white border border-[#E5E5E0] hover:bg-[#F2F2EF] rounded-lg transition-colors cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                  {promoError && <p className="text-xs text-red-700">{promoError}</p>}
                  {appliedPromo && (
                    <p className="text-xs text-[#1B4332] font-medium">
                      {appliedPromo} applied — {settings.promoDiscountPercent}% off your order
                    </p>
                  )}
                </form>
              )}
            </div>

            {/* Bag Footer Totals */}
            <div className="p-6 bg-white border-t border-[#E5E5E0] space-y-4">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-[#52525B] tabular-nums">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#1B4332] tabular-nums">
                    <span>Promo ({appliedPromo})</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#52525B] tabular-nums">
                  <span>{fulfillment === 'delivery' ? 'Estimated Delivery' : 'Kitchen Pickup'}</span>
                  <span>{deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`}</span>
                </div>
              </div>

              <button
                type="button"
                disabled={!settings.storeOpen}
                onClick={() => setStep('checkout')}
                className="w-full h-11 px-5 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#143325] disabled:bg-[#A1A1AA] rounded-lg transition-colors flex items-center justify-between cursor-pointer disabled:cursor-not-allowed"
              >
                <span>{settings.storeOpen ? 'Continue to Checkout' : 'Kitchen Currently Paused'}</span>
                <span className="tabular-nums">${(discountedSubtotal + deliveryFee).toFixed(2)}</span>
              </button>
            </div>
          </>
        )}

        {/* Step 2: Checkout Verification Form */}
        {step === 'checkout' && items.length > 0 && (
          <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              <button
                type="button"
                onClick={() => setStep('bag')}
                className="text-xs font-medium text-[#52525B] hover:text-[#18181B] underline underline-offset-4 cursor-pointer"
              >
                ← Back to Bag ({items.reduce((s, i) => s + i.quantity, 0)} items)
              </button>

              {/* Customer Sign-In Gate */}
              {!user ? (
                <div className="p-4 bg-white border border-[#1B4332]/35 rounded-xl space-y-3">
                  <p className="text-sm font-semibold text-[#18181B]">
                    Sign in to place and track your order
                  </p>
                  <p className="text-xs text-[#52525B]">
                    Sign in with Google so your order is linked to your account for live kitchen
                    status tracking.
                  </p>
                  <button
                    type="button"
                    onClick={onSignInWithGoogle}
                    className="w-full h-10 text-xs font-semibold text-white bg-[#1B4332] hover:bg-[#143325] rounded-lg transition-colors cursor-pointer"
                  >
                    Sign in with Google
                  </button>
                </div>
              ) : (
                <div className="px-3.5 py-2.5 bg-white border border-[#E5E5E0] rounded-lg flex items-center justify-between text-xs">
                  <span className="text-[#52525B]">Ordering as</span>
                  <span className="font-medium text-[#18181B] truncate max-w-[240px]">
                    {user.email}
                  </span>
                </div>
              )}

              {/* Time Window */}
              <div>
                <label htmlFor="time-window" className="block text-sm font-semibold text-[#18181B] mb-2">
                  {fulfillment === 'delivery' ? 'Delivery Window' : 'Pickup Window'}
                </label>
                <select
                  id="time-window"
                  value={scheduledWindow}
                  onChange={(e) => setScheduledWindow(e.target.value)}
                  className="w-full h-10 px-3 text-sm bg-white border border-[#E5E5E0] rounded-lg text-[#18181B] focus:outline-none focus:border-[#1B4332]"
                >
                  {(fulfillment === 'delivery' ? DELIVERY_WINDOWS : PICKUP_WINDOWS).map((win) => (
                    <option key={win} value={win}>
                      {win}
                    </option>
                  ))}
                </select>
              </div>

              {/* Customer Contact */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-[#18181B]">Contact Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="cust-name" className="block text-xs font-medium text-[#52525B] mb-1">
                      Full Name
                    </label>
                    <input
                      id="cust-name"
                      type="text"
                      required
                      value={customer.name}
                      onChange={(e) => setCustomer((c) => ({...c, name: e.target.value}))}
                      placeholder="Maya Lin"
                      className="w-full h-10 px-3 text-sm bg-white border border-[#E5E5E0] rounded-lg focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>
                  <div>
                    <label htmlFor="cust-phone" className="block text-xs font-medium text-[#52525B] mb-1">
                      Phone Number
                    </label>
                    <input
                      id="cust-phone"
                      type="tel"
                      required
                      value={customer.phone}
                      onChange={(e) => setCustomer((c) => ({...c, phone: e.target.value}))}
                      placeholder="(503) 555-0148"
                      className="w-full h-10 px-3 text-sm bg-white border border-[#E5E5E0] rounded-lg focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>
                </div>

                {fulfillment === 'delivery' && (
                  <>
                    <div>
                      <label htmlFor="cust-address" className="block text-xs font-medium text-[#52525B] mb-1">
                        Street Address &amp; Apt
                      </label>
                      <input
                        id="cust-address"
                        type="text"
                        required
                        value={customer.address}
                        onChange={(e) => setCustomer((c) => ({...c, address: e.target.value}))}
                        placeholder="418 NW 11th Ave, Apt 4B"
                        className="w-full h-10 px-3 text-sm bg-white border border-[#E5E5E0] rounded-lg focus:outline-none focus:border-[#1B4332]"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="cust-postal" className="block text-xs font-medium text-[#52525B] mb-1">
                          Postal Code
                        </label>
                        <input
                          id="cust-postal"
                          type="text"
                          required
                          value={customer.postalCode}
                          onChange={(e) => setCustomer((c) => ({...c, postalCode: e.target.value}))}
                          placeholder="97209"
                          className="w-full h-10 px-3 text-sm bg-white border border-[#E5E5E0] rounded-lg focus:outline-none focus:border-[#1B4332]"
                        />
                      </div>
                      <div>
                        <label htmlFor="cust-drop" className="block text-xs font-medium text-[#52525B] mb-1">
                          Drop-off Note (Optional)
                        </label>
                        <input
                          id="cust-drop"
                          type="text"
                          value={customer.deliveryInstructions}
                          onChange={(e) =>
                            setCustomer((c) => ({...c, deliveryInstructions: e.target.value}))
                          }
                          placeholder="Gate code #204"
                          className="w-full h-10 px-3 text-sm bg-white border border-[#E5E5E0] rounded-lg focus:outline-none focus:border-[#1B4332]"
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Kitchen & Courier Tip */}
              <div>
                <span className="block text-sm font-semibold text-[#18181B] mb-2">
                  Kitchen &amp; Courier Tip
                </span>
                <div className="grid grid-cols-4 gap-2">
                  {[0.1, 0.15, 0.2, 0].map((rate) => {
                    const active = tipRate === rate;
                    return (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => setTipRate(rate)}
                        className={`h-9 text-xs font-medium rounded-lg border transition-colors tabular-nums cursor-pointer ${
                          active
                            ? 'border-[#1B4332] bg-[#1B4332] text-white'
                            : 'border-[#E5E5E0] bg-white text-[#52525B] hover:border-[#A1A1AA]'
                        }`}
                      >
                        {rate === 0 ? 'No tip' : `${Math.round(rate * 100)}%`}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Payment Method */}
              <div>
                <span className="block text-sm font-semibold text-[#18181B] mb-2">
                  Payment Method
                </span>
                <div className="space-y-2">
                  <label
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg border text-sm cursor-pointer ${
                      paymentMethod === 'card_on_arrival'
                        ? 'border-[#1B4332] bg-[#1B4332]/5 font-medium text-[#18181B]'
                        : 'border-[#E5E5E0] bg-white text-[#52525B]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'card_on_arrival'}
                      onChange={() => setPaymentMethod('card_on_arrival')}
                      className="accent-[#1B4332]"
                    />
                    <span>Tap / Card on {fulfillment === 'delivery' ? 'Delivery' : 'Pickup'}</span>
                  </label>

                  <label
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg border text-sm cursor-pointer ${
                      paymentMethod === 'cash_on_delivery'
                        ? 'border-[#1B4332] bg-[#1B4332]/5 font-medium text-[#18181B]'
                        : 'border-[#E5E5E0] bg-white text-[#52525B]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'cash_on_delivery'}
                      onChange={() => setPaymentMethod('cash_on_delivery')}
                      className="accent-[#1B4332]"
                    />
                    <span>Cash on {fulfillment === 'delivery' ? 'Delivery' : 'Pickup'}</span>
                  </label>
                </div>
              </div>

              {formError && (
                <p
                  role="alert"
                  className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2"
                >
                  {formError}
                </p>
              )}
            </div>

            <div className="p-6 bg-white border-t border-[#E5E5E0] space-y-3">
              <div className="space-y-1 text-xs text-[#52525B] tabular-nums">
                <div className="flex justify-between">
                  <span>Items ({items.reduce((s, i) => s + i.quantity, 0)})</span>
                  <span>${discountedSubtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{fulfillment === 'delivery' ? 'Delivery Fee' : 'Pickup Fee'}</span>
                  <span>{deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tip</span>
                  <span>${tip.toFixed(2)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting || !user || !settings.storeOpen}
                className="w-full h-11 px-5 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#143325] disabled:bg-[#A1A1AA] rounded-lg transition-colors flex items-center justify-between cursor-pointer disabled:cursor-not-allowed"
              >
                <span>{submitting ? 'Submitting Order...' : 'Place Order'}</span>
                <span className="tabular-nums">${total.toFixed(2)}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
