export type MenuCategory =
  | 'All'
  | 'Soup & Noodles'
  | 'Hot Pot'
  | 'Sandwiches'
  | 'Salads'
  | 'Fast Food'
  | 'Kitchen Plates'
  | 'Bakery'
  | 'Coffee & Matcha'
  | 'Milk Tea & Boba'
  | 'Frappes'
  | 'Craft Drinks';

export type DietaryTag = 'Vegetarian' | 'Dairy-Free' | 'Caffeine-Free';

export type ArtworkVariant =
  | 'yuzu-spritz'
  | 'hibiscus-shrub'
  | 'country-levain'
  | 'tasting-box'
  | 'boba-memory-tea'
  | 'boba-matcha'
  | 'boba-thai-tea'
  | 'boba-chocolate'
  | 'boba-coffee'
  | 'boba-fresh-milk'
  | 'soda-mint-pea'
  | 'soda-blue-lychee'
  | 'soda-lemon'
  | 'soda-strawberry-pea'
  | 'soda-peach-pea'
  | 'soda-peach-yuzu'
  | 'coffee-espresso'
  | 'coffee-americano'
  | 'coffee-latte'
  | 'coffee-cappuccino'
  | 'coffee-mocha'
  | 'coffee-caramel'
  | 'coffee-mint'
  | 'coffee-hazelnut'
  | 'special-orange-juice'
  | 'special-orange-americano'
  | 'frappe-green-tea'
  | 'frappe-coffee'
  | 'frappe-caramel'
  | 'frappe-chocolate'
  | 'frappe-pea-lime'
  | 'summer-bael-juice'
  | 'summer-plum-soda'
  | 'summer-lychee-rose'
  | 'summer-mixed-berry'
  | 'western-fish-chips'
  | 'western-chicken-mushroom'
  | 'western-chicken-steak'
  | 'western-khmer-steak'
  | 'western-fish-mushroom'
  | 'salad-pepper-steak'
  | 'salad-tuna'
  | 'salad-chicken-caesar'
  | 'salad-avocado-chicken'
  | 'salad-crispy-chicken'
  | 'salad-crispy-fish'
  | 'salad-vegetarian'
  | 'salad-avocado-shrimp'
  | 'salad-avocado-bacon'
  | 'soup-pumpkin-garlic'
  | 'soup-tomato-garlic';

export interface OptionChoice {
  id: string;
  label: string;
  priceDelta: number;
}

export interface OptionGroup {
  id: string;
  title: string;
  required: boolean;
  choices: OptionChoice[];
}

export interface AddonItem {
  id: string;
  label: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  price: number;
  description: string;
  longDescription: string;
  image?: string;
  artwork?: ArtworkVariant;
  prepMinutes: number;
  calories: number;
  dietary: DietaryTag[];
  ingredients: string[];
  featuredTag?: string;
  inStock: boolean;
  optionGroups: OptionGroup[];
  addons: AddonItem[];
}

export interface CartItem {
  cartItemId: string;
  menuItem: MenuItem;
  quantity: number;
  selectedOptions: Record<string, OptionChoice>;
  selectedAddons: AddonItem[];
  notes: string;
  unitPrice: number;
}

export type FulfillmentType = 'delivery' | 'pickup';
export type PaymentMethod = 'card_on_arrival' | 'cash_on_delivery';
export type OrderStatus =
  | 'Order Confirmed'
  | 'Preparing in Kitchen'
  | 'Ready for Pickup'
  | 'Out for Delivery'
  | 'Completed'
  | 'Cancelled';

export interface CustomerDetails {
  name: string;
  phone: string;
  address: string;
  postalCode: string;
  deliveryInstructions: string;
}

export interface Order {
  id: string;
  customerUid: string;
  customerEmail: string;
  createdAt: string;
  updatedAt?: string;
  fulfillment: FulfillmentType;
  scheduledWindow: string;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  tip: number;
  total: number;
  customer: CustomerDetails;
  promoCode?: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  phone?: string;
  defaultAddress?: string;
  defaultPostalCode?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface AdminRecord {
  uid: string;
  email: string;
  addedBy: string;
  createdAt?: string;
}

export interface StoreSettings {
  storeOpen: boolean;
  freeDeliveryThreshold: number;
  baseDeliveryFee: number;
  promoCode: string;
  promoDiscountPercent: number;
  announcementText: string;
}
