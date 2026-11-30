import {CheckCircle2, Clock, PackageCheck, Truck, X, XCircle} from 'lucide-react';
import {useEffect} from 'react';
import {Order, OrderStatus} from '../types/store';

interface OrdersModalProps {
  isOpen: boolean;
  onClose: () => void;
  isSignedIn: boolean;
  onSignIn: () => Promise<void>;
  orders: Order[];
  onCancelOrder: (orderId: string) => Promise<void>;
}

const DELIVERY_STEPS: OrderStatus[] = [
  'Order Confirmed',
  'Preparing in Kitchen',
  'Out for Delivery',
  'Completed',
];

const PICKUP_STEPS: OrderStatus[] = [
  'Order Confirmed',
  'Preparing in Kitchen',
  'Ready for Pickup',
  'Completed',
];

function StatusIcon({status}: {status: OrderStatus}) {
  if (status === 'Cancelled') return <XCircle className="w-4 h-4 text-red-700" />;
  if (status === 'Completed') return <CheckCircle2 className="w-4 h-4 text-[#1B4332]" />;
  if (status === 'Out for Delivery') return <Truck className="w-4 h-4 text-[#1B4332]" />;
  if (status === 'Ready for Pickup') return <PackageCheck className="w-4 h-4 text-[#1B4332]" />;
  return <Clock className="w-4 h-4 text-[#1B4332]" />;
}

export function OrdersModal({
  isOpen,
  onClose,
  isSignedIn,
  onSignIn,
  orders,
  onCancelOrder,
}: OrdersModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="orders-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/45 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[85vh] bg-[#F9F9F8] border border-[#E5E5E0] rounded-xl shadow-xl flex flex-col overflow-hidden"
      >
        <div className="px-6 py-4 bg-white border-b border-[#E5E5E0] flex items-center justify-between gap-4">
          <div>
            <h2 id="orders-modal-title" className="font-display text-xl font-semibold text-[#18181B]">
              Your Orders
            </h2>
            <p className="text-xs text-[#52525B] tabular-nums">
              {isSignedIn
                ? `${orders.length} ${orders.length === 1 ? 'order' : 'orders'} synced to your account`
                : 'Sign in to view your live order history'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close orders dialog"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#E5E5E0] text-[#52525B] hover:text-[#18181B] hover:bg-[#F2F2EF] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {!isSignedIn ? (
            <div className="py-12 px-6 bg-white border border-[#E5E5E0] rounded-xl text-center space-y-4">
              <p className="font-display text-lg font-semibold text-[#18181B]">
                Sign in to track your orders
              </p>
              <p className="text-sm text-[#52525B] max-w-sm mx-auto">
                Your order status updates live from our kitchen once you sign in with Google.
              </p>
              <button
                type="button"
                onClick={onSignIn}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-[#1B4332] hover:bg-[#143325] rounded-lg transition-colors cursor-pointer"
              >
                Sign In with Google
              </button>
            </div>
          ) : orders.length === 0 ? (
            <div className="py-12 px-6 bg-white border border-[#E5E5E0] rounded-xl text-center">
              <p className="font-display text-lg font-semibold text-[#18181B]">
                No orders placed yet
              </p>
              <p className="mt-1.5 text-sm text-[#52525B]">
                Once you place an order from your bag, your live kitchen status and receipt will
                appear here.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 px-4 py-2 text-xs font-semibold text-white bg-[#1B4332] hover:bg-[#143325] rounded-lg transition-colors cursor-pointer"
              >
                Explore Menu
              </button>
            </div>
          ) : (
            orders.map((order) => {
              const steps = order.fulfillment === 'delivery' ? DELIVERY_STEPS : PICKUP_STEPS;
              const currentIdx = steps.indexOf(order.status);
              const dateLabel = new Date(order.createdAt).toLocaleString(undefined, {
                month: 'short',
                day: 'numeric',
                hour: 'numeric',
                minute: '2-digit',
              });

              return (
                <article
                  key={order.id}
                  className="p-5 bg-white border border-[#E5E5E0] rounded-xl space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[#F0F0EC]">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#52525B]">
                        <span className="font-mono font-medium text-[#18181B]">#{order.id}</span>
                        <span aria-hidden="true">·</span>
                        <span>{dateLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {order.fulfillment === 'delivery' ? 'Local Delivery' : 'Kitchen Pickup'}
                        </span>
                      </div>
                      <div className="mt-1.5 flex items-center gap-2">
                        <StatusIcon status={order.status} />
                        <span className="text-sm font-semibold text-[#18181B]">
                          {order.status}
                        </span>
                        <span className="text-xs text-[#71717A]">({order.scheduledWindow})</span>
                      </div>
                    </div>

                    <span className="text-base font-semibold text-[#18181B] tabular-nums">
                      ${order.total.toFixed(2)}
                    </span>
                  </div>

                  {/* Step Progress Bar */}
                  {order.status !== 'Cancelled' && (
                    <div className="grid grid-cols-4 gap-2">
                      {steps.map((stepName, idx) => {
                        const reached = idx <= currentIdx;
                        return (
                          <div key={stepName} className="space-y-1.5">
                            <div
                              className={`h-1.5 rounded-full transition-colors ${
                                reached ? 'bg-[#1B4332]' : 'bg-[#E5E5E0]'
                              }`}
                            />
                            <p
                              className={`text-[11px] leading-tight ${
                                reached ? 'text-[#18181B] font-medium' : 'text-[#71717A]'
                              }`}
                            >
                              {stepName}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Itemized Summary */}
                  <ul className="space-y-1 text-xs text-[#52525B]">
                    {order.items.map((item) => (
                      <li key={item.cartItemId} className="flex justify-between tabular-nums">
                        <span>
                          {item.quantity} × {item.menuItem.name}
                        </span>
                        <span>${(item.unitPrice * item.quantity).toFixed(2)}</span>
                      </li>
                    ))}
                  </ul>

                  {order.status === 'Order Confirmed' && (
                    <div className="pt-3 border-t border-[#F0F0EC] flex items-center justify-between gap-4">
                      <span className="text-xs text-[#71717A]">
                        Waiting for kitchen prep to begin
                      </span>
                      <button
                        type="button"
                        onClick={() => onCancelOrder(order.id)}
                        className="px-3 py-1.5 text-xs font-medium text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Cancel Order
                      </button>
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
