import {
  ArrowLeft,
  ClipboardList,
  LayoutDashboard,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Settings,
  Trash2,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import {useMemo, useState} from 'react';
import {
  AdminRecord,
  ArtworkVariant,
  DietaryTag,
  MenuCategory,
  MenuItem,
  Order,
  OrderStatus,
  StoreSettings,
} from '../types/store';
import {ProductVisual} from './EditorialArtwork';

interface AdminDashboardProps {
  adminEmail: string;
  adminUid: string;
  menuItems: MenuItem[];
  hasFirestoreMenu: boolean;
  orders: Order[];
  settings: StoreSettings;
  admins: AdminRecord[];
  onBackToStore: () => void;
  onSeedDefaultMenu: () => Promise<void>;
  onSaveMenuItem: (item: MenuItem) => Promise<void>;
  onDeleteMenuItem: (itemId: string) => Promise<void>;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => Promise<void>;
  onSaveSettings: (settings: StoreSettings) => Promise<void>;
  onAddAdmin: (uid: string, email: string) => Promise<void>;
  onRemoveAdmin: (uid: string) => Promise<void>;
}

type AdminTab = 'overview' | 'orders' | 'menu' | 'settings';

const ORDER_STATUSES: OrderStatus[] = [
  'Order Confirmed',
  'Preparing in Kitchen',
  'Out for Delivery',
  'Ready for Pickup',
  'Completed',
  'Cancelled',
];

const CATEGORIES: Exclude<MenuCategory, 'All'>[] = [
  'Soup & Noodles',
  'Hot Pot',
  'Sandwiches',
  'Salads',
  'Fast Food',
  'Kitchen Plates',
  'Bakery',
  'Coffee & Matcha',
  'Milk Tea & Boba',
  'Frappes',
  'Craft Drinks',
];

const IMAGE_PRESETS = [
  {label: 'Dual-Broth Hot Pot', path: '/src/assets/images/hotpot_dual_broth_1796022198390.jpg'},
  {label: 'Cantonese Wonton Soup', path: '/src/assets/images/soup_chinese_wonton_1796022196818.jpg'},
  {label: 'Korean Kimchi Jjigae', path: '/src/assets/images/soup_korean_kimchi_jjigae_1796022196836.jpg'},
  {label: 'Khmer Samlor Machu Kreung', path: '/src/assets/images/soup_khmer_samlor_machu_1796022196794.jpg'},
  {label: 'Phnom Penh Kuy Teav', path: '/src/assets/images/food_kuy_teav_1796021995061.jpg'},
  {label: 'Soy-Sesame Hand-Pulled Noodles', path: '/src/assets/images/food_wok_noodles_1796021995207.jpg'},
  {label: 'Roasted Tomato & Basil Soup', path: '/src/assets/images/food_artisan_soup_1796021994334.jpg'},
  {label: 'Sourdough Turkey Club Sandwich', path: '/src/assets/images/food_club_sandwich_1796021993978.jpg'},
  {label: 'Double Smash Burger', path: '/src/assets/images/fastfood_smash_burger_1796021572282.jpg'},
  {label: 'Crispy Chicken Sando', path: '/src/assets/images/fastfood_crispy_chicken_1796021573210.jpg'},
  {label: 'Hand-Cut Herb Fries', path: '/src/assets/images/fastfood_truffle_fries_1796021572912.jpg'},
  {label: 'Brioche Cheddar Melt', path: '/src/assets/images/food_brioche_sandwich_1796021159735.jpg'},
  {label: 'Miso Salmon Bowl', path: '/src/assets/images/food_harvest_bowl_1796021161335.jpg'},
  {label: 'Cardamom Pastry Duo', path: '/src/assets/images/food_cardamom_pastry_1796021160322.jpg'},
  {label: 'Ceremonial Iced Matcha', path: '/src/assets/images/drink_yuzu_matcha_1796021161063.jpg'},
  {label: 'Espresso Tonic', path: '/src/assets/images/drink_espresso_tonic_1796021161307.jpg'},
  {label: 'Table Spread Hero', path: '/src/assets/images/hero_table_spread_1796021160139.jpg'},
  {label: 'Fish & Chip', path: '/src/assets/images/western_fish_chips_1796022633474.jpg'},
  {label: 'Chicken Breast Mushroom Sauce', path: '/src/assets/images/western_chicken_mushroom_1796022634178.jpg'},
  {label: 'Chicken Steak', path: '/src/assets/images/western_chicken_steak_1796022634428.jpg'},
  {label: 'Khmer Steak', path: '/src/assets/images/western_khmer_steak_1796022634229.jpg'},
  {label: 'Fish Fillet Mushroom Sauce', path: '/src/assets/images/western_fish_mushroom_1796022634138.jpg'},
  {label: 'Pepper Steak Salad', path: '/src/assets/images/salad_pepper_steak_1796022636477.jpg'},
  {label: 'Tuna Salad', path: '/src/assets/images/salad_tuna_corn_1796022657711.jpg'},
  {label: 'Chicken Caesar Salad', path: '/src/assets/images/salad_chicken_caesar_1796022658045.jpg'},
  {label: 'Avocado x Chicken Salad', path: '/src/assets/images/salad_avocado_chicken_1796022658505.jpg'},
  {label: 'Crispy Chicken Salad', path: '/src/assets/images/salad_crispy_chicken_1796022658995.jpg'},
  {label: 'Crispy Fish Salad', path: '/src/assets/images/salad_crispy_fish_1796022660239.jpg'},
  {label: 'Vegetarian Salad', path: '/src/assets/images/salad_vegetarian_bowl_1796022660255.jpg'},
  {label: 'Avocado x Shrimp Salad', path: '/src/assets/images/salad_avocado_shrimp_1796022661476.jpg'},
  {label: 'Avocado x Egg & Bacon Salad', path: '/src/assets/images/salad_avocado_bacon_1796022662112.jpg'},
  {label: 'Pumpkin Soup with Garlic Bread', path: '/src/assets/images/soup_pumpkin_garlic_1796022634982.jpg'},
  {label: 'Tomato Soup with Garlic Bread', path: '/src/assets/images/soup_tomato_garlic_1796022634222.jpg'},
  {label: 'Torched Brown Sugar Milk Tea', path: '/src/assets/images/drink_boba_milk_tea_1796022686842.jpg'},
  {label: 'Torched Matcha Boba', path: '/src/assets/images/drink_boba_matcha_1796022687271.jpg'},
  {label: 'Torched Thai Tea Boba', path: '/src/assets/images/drink_boba_thai_tea_1796022727195.jpg'},
  {label: 'Butterfly Pea Mint Soda', path: '/src/assets/images/drink_mint_pea_soda_1796022726554.jpg'},
  {label: 'Blue Lychee Soda', path: '/src/assets/images/drink_blue_lychee_soda_1796022726203.jpg'},
  {label: 'Orange Americano', path: '/src/assets/images/drink_orange_americano_1796022746686.jpg'},
  {label: 'Green Tea Frappe', path: '/src/assets/images/drink_green_tea_frappe_1796022746880.jpg'},
  {label: 'Caramel Coffee Frappe', path: '/src/assets/images/drink_caramel_coffee_frappe_1796022747142.jpg'},
];

const ARTWORK_PRESETS: {label: string; value: ArtworkVariant}[] = [
  {label: 'Yuzu Spritz Bottle', value: 'yuzu-spritz'},
  {label: 'Hibiscus Shrub Bottle', value: 'hibiscus-shrub'},
  {label: 'Country Levain Loaf', value: 'country-levain'},
  {label: 'Table Pairing Crate', value: 'tasting-box'},
  {label: 'Torched Memory Milk Tea', value: 'boba-memory-tea'},
  {label: 'Torched Matcha Boba', value: 'boba-matcha'},
  {label: 'Torched Thai Tea Boba', value: 'boba-thai-tea'},
  {label: 'Mint Lemon Butterfly Pea Soda', value: 'soda-mint-pea'},
  {label: 'Lychee Blue Soda', value: 'soda-blue-lychee'},
  {label: 'Peach Butterfly Pea Soda', value: 'soda-peach-pea'},
  {label: 'Café Latte / Espresso', value: 'coffee-latte'},
  {label: 'Orange Americano', value: 'special-orange-americano'},
  {label: 'Green Tea Frappe', value: 'frappe-green-tea'},
  {label: 'Butterfly Pea & Lime Frappe', value: 'frappe-pea-lime'},
  {label: 'Lychee Rose Summer Juice', value: 'summer-lychee-rose'},
  {label: 'Mixed Berry Summer Juice', value: 'summer-mixed-berry'},
  {label: 'Fish & Chip Plate', value: 'western-fish-chips'},
  {label: 'Chicken Breast Mushroom Sauce', value: 'western-chicken-mushroom'},
  {label: 'Khmer Steak Plate', value: 'western-khmer-steak'},
  {label: 'Avocado & Chicken Salad Bowl', value: 'salad-avocado-chicken'},
  {label: 'Pepper Steak Salad Bowl', value: 'salad-pepper-steak'},
  {label: 'Pumpkin Soup with Garlic Bread', value: 'soup-pumpkin-garlic'},
  {label: 'Tomato Soup with Garlic Bread', value: 'soup-tomato-garlic'},
];

function slugify(name: string): string {
  const base = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return base || `item-${Date.now()}`;
}

export function AdminDashboard({
  adminEmail,
  menuItems,
  hasFirestoreMenu,
  orders,
  settings,
  admins,
  onBackToStore,
  onSeedDefaultMenu,
  onSaveMenuItem,
  onDeleteMenuItem,
  onUpdateOrderStatus,
  onSaveSettings,
  onAddAdmin,
  onRemoveAdmin,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [orderFilter, setOrderFilter] = useState<'All' | OrderStatus>('All');
  const [orderSearch, setOrderSearch] = useState('');
  const [menuSearch, setMenuSearch] = useState('');
  const [menuCategoryFilter, setMenuCategoryFilter] = useState<MenuCategory>('All');
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [statusFeedback, setStatusFeedback] = useState<string | null>(null);

  // Store Settings draft
  const [draftSettings, setDraftSettings] = useState<StoreSettings>(settings);
  const [newAdminUid, setNewAdminUid] = useState('');
  const [newAdminEmail, setNewAdminEmail] = useState('');

  const metrics = useMemo(() => {
    const validOrders = orders.filter((o) => o.status !== 'Cancelled');
    const totalRevenue = validOrders.reduce((s, o) => s + o.total, 0);
    const activeQueue = orders.filter(
      (o) =>
        o.status === 'Order Confirmed' ||
        o.status === 'Preparing in Kitchen' ||
        o.status === 'Out for Delivery' ||
        o.status === 'Ready for Pickup',
    ).length;
    const completedCount = orders.filter((o) => o.status === 'Completed').length;
    const avgOrder = validOrders.length > 0 ? totalRevenue / validOrders.length : 0;
    return {totalRevenue, activeQueue, completedCount, avgOrder};
  }, [orders]);

  const filteredOrders = useMemo(() => {
    const q = orderSearch.trim().toLowerCase();
    return orders.filter((o) => {
      if (orderFilter !== 'All' && o.status !== orderFilter) return false;
      if (q) {
        const hay = `${o.id} ${o.customer.name} ${o.customerEmail} ${o.customer.address}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [orders, orderFilter, orderSearch]);

  const filteredMenu = useMemo(() => {
    const q = menuSearch.trim().toLowerCase();
    return menuItems.filter((m) => {
      if (menuCategoryFilter !== 'All' && m.category !== menuCategoryFilter) return false;
      if (q) {
        const hay = `${m.name} ${m.category} ${m.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [menuItems, menuCategoryFilter, menuSearch]);

  const handleSeed = async () => {
    setBusyAction('seed');
    try {
      await onSeedDefaultMenu();
      setStatusFeedback('Full storefront menu catalog synced to Firestore.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleToggleStock = async (item: MenuItem) => {
    setBusyAction(item.id);
    try {
      await onSaveMenuItem({...item, inStock: !item.inStock});
    } finally {
      setBusyAction(null);
    }
  };

  const handleCreateBlankItem = () => {
    setEditingItem({
      id: '',
      name: '',
      category: 'Fast Food',
      price: 12.5,
      description: '',
      longDescription: '',
      image: IMAGE_PRESETS[0].path,
      prepMinutes: 10,
      calories: 550,
      dietary: [],
      ingredients: ['House Ingredients'],
      featuredTag: '',
      inStock: true,
      optionGroups: [
        {
          id: 'size',
          title: 'Size',
          required: true,
          choices: [{id: 'standard', label: 'Standard', priceDelta: 0}],
        },
      ],
      addons: [],
    });
  };

  const handleSaveSettingsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusyAction('settings');
    try {
      await onSaveSettings(draftSettings);
      setStatusFeedback('Storefront settings saved.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleAddAdminSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdminUid.trim() || !newAdminEmail.trim()) return;
    setBusyAction('add-admin');
    try {
      await onAddAdmin(newAdminUid.trim(), newAdminEmail.trim());
      setNewAdminUid('');
      setNewAdminEmail('');
      setStatusFeedback('Administrator added.');
    } finally {
      setBusyAction(null);
    }
  };

  const tabTitles: Record<AdminTab, string> = {
    overview: 'Overview',
    orders: 'Orders & Kitchen Queue',
    menu: 'Menu & Fast Food Catalog',
    settings: 'Store Settings & Access',
  };

  return (
    <div className="min-h-screen bg-[#F9F9F8] text-[#18181B] flex flex-col lg:flex-row">
      {/* 240px Sidebar */}
      <aside className="w-full lg:w-[250px] bg-white border-b lg:border-b-0 lg:border-r border-[#E5E5E0] flex flex-col justify-between shrink-0">
        <div>
          <div className="h-16 px-5 border-b border-[#E5E5E0] flex items-center justify-between">
            <span className="font-display text-lg font-semibold text-[#18181B]">
              Alder &amp; Grain
            </span>
          </div>

          <nav aria-label="Admin sections" className="p-3 flex lg:flex-col gap-1 overflow-x-auto">
            <button
              type="button"
              onClick={() => setActiveTab('overview')}
              className={`flex items-center gap-2.5 px-3 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'overview'
                  ? 'bg-[#1B4332] text-white'
                  : 'text-[#52525B] hover:bg-[#F2F2EF] hover:text-[#18181B]'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Overview</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              className={`flex items-center justify-between gap-2.5 px-3 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'orders'
                  ? 'bg-[#1B4332] text-white'
                  : 'text-[#52525B] hover:bg-[#F2F2EF] hover:text-[#18181B]'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <ClipboardList className="w-4 h-4" />
                <span>Orders</span>
              </span>
              <span className="text-xs font-mono tabular-nums opacity-85">
                {metrics.activeQueue}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('menu')}
              className={`flex items-center justify-between gap-2.5 px-3 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'menu'
                  ? 'bg-[#1B4332] text-white'
                  : 'text-[#52525B] hover:bg-[#F2F2EF] hover:text-[#18181B]'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <UtensilsCrossed className="w-4 h-4" />
                <span>Menu Manager</span>
              </span>
              <span className="text-xs font-mono tabular-nums opacity-85">{menuItems.length}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setDraftSettings(settings);
                setActiveTab('settings');
              }}
              className={`flex items-center gap-2.5 px-3 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'settings'
                  ? 'bg-[#1B4332] text-white'
                  : 'text-[#52525B] hover:bg-[#F2F2EF] hover:text-[#18181B]'
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </button>
          </nav>
        </div>

        <div className="hidden lg:block p-4 border-t border-[#E5E5E0] space-y-2">
          <p className="text-xs text-[#71717A] truncate">Signed in as</p>
          <p className="text-xs font-medium text-[#18181B] truncate">{adminEmail}</p>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Breadcrumb Bar */}
        <header className="h-16 px-6 bg-white border-b border-[#E5E5E0] flex items-center justify-between gap-4">
          <div className="text-sm text-[#52525B] truncate">
            <span>Admin</span>
            <span className="mx-2 text-[#A1A1AA]">/</span>
            <span className="font-semibold text-[#18181B]">{tabTitles[activeTab]}</span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {!hasFirestoreMenu && (
              <button
                type="button"
                disabled={busyAction === 'seed'}
                onClick={handleSeed}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#1B4332] bg-[#1B4332]/10 hover:bg-[#1B4332]/15 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{busyAction === 'seed' ? 'Syncing...' : 'Publish Default Menu to DB'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onBackToStore}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#18181B] hover:bg-[#27272A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Storefront</span>
            </button>
          </div>
        </header>

        {/* Main Content Viewport */}
        <main className="p-6 lg:p-8 space-y-6 max-w-[1200px] w-full">
          {statusFeedback && (
            <div className="px-4 py-2.5 bg-white border border-[#1B4332]/40 rounded-lg flex items-center justify-between text-xs text-[#1B4332] font-medium">
              <span>{statusFeedback}</span>
              <button
                type="button"
                onClick={() => setStatusFeedback(null)}
                className="text-[#52525B] hover:text-[#18181B] cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 bg-white border border-[#E5E5E0] rounded-xl">
                  <p className="text-xs font-medium text-[#52525B]">Gross Revenue</p>
                  <p className="mt-2 font-mono text-2xl font-semibold text-[#18181B] tabular-nums">
                    ${metrics.totalRevenue.toFixed(2)}
                  </p>
                </div>
                <div className="p-5 bg-white border border-[#E5E5E0] rounded-xl">
                  <p className="text-xs font-medium text-[#52525B]">Active Kitchen Queue</p>
                  <p className="mt-2 font-mono text-2xl font-semibold text-[#1B4332] tabular-nums">
                    {metrics.activeQueue}
                  </p>
                </div>
                <div className="p-5 bg-white border border-[#E5E5E0] rounded-xl">
                  <p className="text-xs font-medium text-[#52525B]">Completed Orders</p>
                  <p className="mt-2 font-mono text-2xl font-semibold text-[#18181B] tabular-nums">
                    {metrics.completedCount}
                  </p>
                </div>
                <div className="p-5 bg-white border border-[#E5E5E0] rounded-xl">
                  <p className="text-xs font-medium text-[#52525B]">Average Ticket</p>
                  <p className="mt-2 font-mono text-2xl font-semibold text-[#18181B] tabular-nums">
                    ${metrics.avgOrder.toFixed(2)}
                  </p>
                </div>
              </div>

              {/* Recent Incoming Orders */}
              <div className="bg-white border border-[#E5E5E0] rounded-xl overflow-hidden">
                <div className="px-5 py-4 border-b border-[#E5E5E0] flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-[#18181B]">Recent Orders</h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('orders')}
                    className="text-xs font-medium text-[#1B4332] hover:underline cursor-pointer"
                  >
                    Manage All Orders →
                  </button>
                </div>

                {orders.length === 0 ? (
                  <div className="p-10 text-center text-sm text-[#52525B]">
                    No customer orders yet. Orders placed from the storefront appear here in real
                    time.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-[#E5E5E0] text-xs font-medium text-[#52525B] bg-[#F9F9F8]">
                          <th className="py-2.5 px-4">Order</th>
                          <th className="py-2.5 px-4">Customer</th>
                          <th className="py-2.5 px-4">Fulfillment</th>
                          <th className="py-2.5 px-4">Status</th>
                          <th className="py-2.5 px-4 text-right">Total</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F0F0EC] text-sm">
                        {orders.slice(0, 6).map((order) => (
                          <tr key={order.id} className="hover:bg-[#F9F9F8]">
                            <td className="py-3 px-4 font-mono text-xs font-medium text-[#18181B]">
                              #{order.id}
                            </td>
                            <td className="py-3 px-4">
                              <p className="font-medium text-[#18181B]">{order.customer.name}</p>
                              <p className="text-xs text-[#71717A]">{order.customer.phone}</p>
                            </td>
                            <td className="py-3 px-4 text-xs text-[#52525B]">
                              {order.fulfillment === 'delivery' ? 'Delivery' : 'Pickup'} ·{' '}
                              {order.scheduledWindow}
                            </td>
                            <td className="py-3 px-4">
                              <select
                                aria-label={`Status for order ${order.id}`}
                                value={order.status}
                                onChange={(e) =>
                                  onUpdateOrderStatus(order.id, e.target.value as OrderStatus)
                                }
                                className="h-8 px-2 text-xs bg-white border border-[#E5E5E0] rounded-md text-[#18181B] focus:outline-none focus:border-[#1B4332]"
                              >
                                {ORDER_STATUSES.map((s) => (
                                  <option key={s} value={s}>
                                    {s}
                                  </option>
                                ))}
                              </select>
                            </td>
                            <td className="py-3 px-4 text-right font-mono text-sm font-medium tabular-nums">
                              ${order.total.toFixed(2)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}

          {/* ORDERS TAB */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 p-1 bg-white border border-[#E5E5E0] rounded-lg overflow-x-auto">
                  {(['All', ...ORDER_STATUSES] as const).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setOrderFilter(status)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                        orderFilter === status
                          ? 'bg-[#1B4332] text-white'
                          : 'text-[#52525B] hover:text-[#18181B]'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>

                <div className="relative w-full md:w-64">
                  <Search className="w-4 h-4 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                    placeholder="Search order # or customer..."
                    className="w-full h-10 pl-9 pr-3 text-sm bg-white border border-[#E5E5E0] rounded-lg focus:outline-none focus:border-[#1B4332]"
                  />
                </div>
              </div>

              <div className="bg-white border border-[#E5E5E0] rounded-xl overflow-hidden">
                {filteredOrders.length === 0 ? (
                  <div className="p-12 text-center text-sm text-[#52525B]">
                    No orders match your current filter.
                  </div>
                ) : (
                  <div className="divide-y divide-[#E5E5E0]">
                    {filteredOrders.map((order) => (
                      <div key={order.id} className="p-5 space-y-3">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2 text-xs text-[#52525B]">
                              <span className="font-mono font-semibold text-[#18181B]">
                                #{order.id}
                              </span>
                              <span>·</span>
                              <span>
                                {new Date(order.createdAt).toLocaleString(undefined, {
                                  month: 'short',
                                  day: 'numeric',
                                  hour: 'numeric',
                                  minute: '2-digit',
                                })}
                              </span>
                              <span>·</span>
                              <span>
                                {order.fulfillment === 'delivery' ? 'Delivery' : 'Pickup'} (
                                {order.scheduledWindow})
                              </span>
                            </div>
                            <p className="mt-1 text-sm font-semibold text-[#18181B]">
                              {order.customer.name} — {order.customer.phone}
                            </p>
                            {order.fulfillment === 'delivery' && (
                              <p className="text-xs text-[#52525B]">
                                {order.customer.address}, {order.customer.postalCode}
                                {order.customer.deliveryInstructions
                                  ? ` · Note: ${order.customer.deliveryInstructions}`
                                  : ''}
                              </p>
                            )}
                          </div>

                          <div className="flex items-center gap-3">
                            <select
                              aria-label={`Update status for order ${order.id}`}
                              value={order.status}
                              onChange={(e) =>
                                onUpdateOrderStatus(order.id, e.target.value as OrderStatus)
                              }
                              className="h-9 px-3 text-xs font-medium bg-white border border-[#E5E5E0] rounded-lg text-[#18181B] focus:outline-none focus:border-[#1B4332]"
                            >
                              {ORDER_STATUSES.map((s) => (
                                <option key={s} value={s}>
                                  {s}
                                </option>
                              ))}
                            </select>

                            <span className="font-mono text-base font-semibold text-[#18181B] tabular-nums">
                              ${order.total.toFixed(2)}
                            </span>
                          </div>
                        </div>

                        <div className="pt-2 border-t border-[#F0F0EC] flex flex-wrap gap-x-6 gap-y-1 text-xs text-[#52525B]">
                          {order.items.map((item) => (
                            <span key={item.cartItemId} className="tabular-nums">
                              {item.quantity} × {item.menuItem.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* MENU MANAGER TAB */}
          {activeTab === 'menu' && (
            <div className="space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 p-1 bg-white border border-[#E5E5E0] rounded-lg overflow-x-auto">
                  {(['All', ...CATEGORIES] as MenuCategory[]).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setMenuCategoryFilter(cat)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                        menuCategoryFilter === cat
                          ? 'bg-[#1B4332] text-white'
                          : 'text-[#52525B] hover:text-[#18181B]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative w-full sm:w-56">
                    <Search className="w-4 h-4 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={menuSearch}
                      onChange={(e) => setMenuSearch(e.target.value)}
                      placeholder="Filter menu items..."
                      className="w-full h-10 pl-9 pr-3 text-sm bg-white border border-[#E5E5E0] rounded-lg focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>

                  <button
                    type="button"
                    disabled={busyAction === 'seed'}
                    onClick={handleSeed}
                    className="h-10 px-3.5 text-xs font-medium text-[#18181B] bg-white border border-[#E5E5E0] hover:bg-[#F2F2EF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Sync Default Catalog
                  </button>

                  <button
                    type="button"
                    onClick={handleCreateBlankItem}
                    className="inline-flex items-center gap-1.5 h-10 px-4 text-xs font-semibold text-white bg-[#1B4332] hover:bg-[#143325] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Food or Drink</span>
                  </button>
                </div>
              </div>

              <div className="bg-white border border-[#E5E5E0] rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#E5E5E0] text-xs font-medium text-[#52525B] bg-[#F9F9F8]">
                        <th className="py-2.5 px-4">Item</th>
                        <th className="py-2.5 px-4">Category</th>
                        <th className="py-2.5 px-4 text-right">Price</th>
                        <th className="py-2.5 px-4">Availability</th>
                        <th className="py-2.5 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F0F0EC] text-sm">
                      {filteredMenu.map((item) => (
                        <tr key={item.id} className="hover:bg-[#F9F9F8]">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <div className="w-14 h-10 rounded-md overflow-hidden bg-[#F2F2EF] border border-[#E5E5E0] shrink-0">
                                <ProductVisual
                                  image={item.image}
                                  artwork={item.artwork}
                                  title={item.name}
                                  category={item.category}
                                />
                              </div>
                              <div>
                                <p className="font-medium text-[#18181B]">{item.name}</p>
                                <p className="text-xs text-[#71717A] tabular-nums">
                                  {item.prepMinutes} min · {item.calories} kcal
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-xs text-[#52525B]">{item.category}</td>
                          <td className="py-3 px-4 text-right font-mono font-medium tabular-nums">
                            ${item.price.toFixed(2)}
                          </td>
                          <td className="py-3 px-4">
                            <button
                              type="button"
                              disabled={busyAction === item.id}
                              onClick={() => handleToggleStock(item)}
                              className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                                item.inStock
                                  ? 'border-[#1B4332]/30 bg-[#1B4332]/10 text-[#1B4332]'
                                  : 'border-red-200 bg-red-50 text-red-700'
                              }`}
                            >
                              {item.inStock ? 'In Stock' : 'Sold Out'}
                            </button>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => setEditingItem(item)}
                                aria-label={`Edit ${item.name}`}
                                className="p-2 text-[#52525B] hover:text-[#18181B] hover:bg-[#F2F2EF] rounded-md cursor-pointer"
                              >
                                <Pencil className="w-4 h-4" />
                              </button>
                              {confirmDeleteId === item.id ? (
                                <button
                                  type="button"
                                  onClick={async () => {
                                    await onDeleteMenuItem(item.id);
                                    setConfirmDeleteId(null);
                                  }}
                                  className="px-2.5 py-1 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-md cursor-pointer"
                                >
                                  Confirm
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(item.id)}
                                  aria-label={`Delete ${item.name}`}
                                  className="p-2 text-[#71717A] hover:text-red-700 hover:bg-red-50 rounded-md cursor-pointer"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* SETTINGS & ACCESS TAB */}
          {activeTab === 'settings' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form
                onSubmit={handleSaveSettingsSubmit}
                className="lg:col-span-7 p-6 bg-white border border-[#E5E5E0] rounded-xl space-y-4"
              >
                <h2 className="text-base font-semibold text-[#18181B]">
                  Storefront Operations &amp; Pricing Rules
                </h2>

                <label className="flex items-center justify-between p-3.5 bg-[#F9F9F8] border border-[#E5E5E0] rounded-lg cursor-pointer">
                  <div>
                    <p className="text-sm font-medium text-[#18181B]">Accepting New Orders</p>
                    <p className="text-xs text-[#52525B]">
                      Turn off to pause checkout during kitchen breaks or closing hours.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={draftSettings.storeOpen}
                    onChange={(e) =>
                      setDraftSettings((s) => ({...s, storeOpen: e.target.checked}))
                    }
                    className="w-4 h-4 accent-[#1B4332]"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="set-threshold" className="block text-xs font-medium text-[#52525B] mb-1">
                      Free Delivery Threshold ($)
                    </label>
                    <input
                      id="set-threshold"
                      type="number"
                      step="0.5"
                      min="0"
                      value={draftSettings.freeDeliveryThreshold}
                      onChange={(e) =>
                        setDraftSettings((s) => ({
                          ...s,
                          freeDeliveryThreshold: Number(e.target.value),
                        }))
                      }
                      className="w-full h-10 px-3 text-sm bg-white border border-[#E5E5E0] rounded-lg tabular-nums focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>
                  <div>
                    <label htmlFor="set-fee" className="block text-xs font-medium text-[#52525B] mb-1">
                      Base Delivery Fee ($)
                    </label>
                    <input
                      id="set-fee"
                      type="number"
                      step="0.25"
                      min="0"
                      value={draftSettings.baseDeliveryFee}
                      onChange={(e) =>
                        setDraftSettings((s) => ({
                          ...s,
                          baseDeliveryFee: Number(e.target.value),
                        }))
                      }
                      className="w-full h-10 px-3 text-sm bg-white border border-[#E5E5E0] rounded-lg tabular-nums focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="set-promo" className="block text-xs font-medium text-[#52525B] mb-1">
                      Active Promo Code
                    </label>
                    <input
                      id="set-promo"
                      type="text"
                      value={draftSettings.promoCode}
                      onChange={(e) =>
                        setDraftSettings((s) => ({...s, promoCode: e.target.value.toUpperCase()}))
                      }
                      className="w-full h-10 px-3 text-sm font-mono bg-white border border-[#E5E5E0] rounded-lg focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>
                  <div>
                    <label htmlFor="set-discount" className="block text-xs font-medium text-[#52525B] mb-1">
                      Promo Discount (%)
                    </label>
                    <input
                      id="set-discount"
                      type="number"
                      min="0"
                      max="90"
                      value={draftSettings.promoDiscountPercent}
                      onChange={(e) =>
                        setDraftSettings((s) => ({
                          ...s,
                          promoDiscountPercent: Number(e.target.value),
                        }))
                      }
                      className="w-full h-10 px-3 text-sm bg-white border border-[#E5E5E0] rounded-lg tabular-nums focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="set-banner" className="block text-xs font-medium text-[#52525B] mb-1">
                    Top Announcement Banner (leave blank to hide)
                  </label>
                  <input
                    id="set-banner"
                    type="text"
                    maxLength={160}
                    value={draftSettings.announcementText}
                    onChange={(e) =>
                      setDraftSettings((s) => ({...s, announcementText: e.target.value}))
                    }
                    className="w-full h-10 px-3 text-sm bg-white border border-[#E5E5E0] rounded-lg focus:outline-none focus:border-[#1B4332]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={busyAction === 'settings'}
                  className="px-5 h-10 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#143325] rounded-lg transition-colors cursor-pointer"
                >
                  {busyAction === 'settings' ? 'Saving...' : 'Save Settings'}
                </button>
              </form>

              {/* Team Admins Management */}
              <div className="lg:col-span-5 p-6 bg-white border border-[#E5E5E0] rounded-xl space-y-4">
                <div>
                  <h2 className="text-base font-semibold text-[#18181B]">Admin Team Access</h2>
                  <p className="mt-1 text-xs text-[#52525B]">
                    Grant additional verified team members access to manage menu items and orders.
                  </p>
                </div>

                <form onSubmit={handleAddAdminSubmit} className="space-y-2.5">
                  <input
                    type="text"
                    required
                    value={newAdminUid}
                    onChange={(e) => setNewAdminUid(e.target.value)}
                    placeholder="Firebase User UID"
                    className="w-full h-9 px-3 text-xs font-mono bg-white border border-[#E5E5E0] rounded-lg focus:outline-none focus:border-[#1B4332]"
                  />
                  <input
                    type="email"
                    required
                    value={newAdminEmail}
                    onChange={(e) => setNewAdminEmail(e.target.value)}
                    placeholder="Team member email"
                    className="w-full h-9 px-3 text-xs bg-white border border-[#E5E5E0] rounded-lg focus:outline-none focus:border-[#1B4332]"
                  />
                  <button
                    type="submit"
                    disabled={busyAction === 'add-admin'}
                    className="w-full h-9 text-xs font-semibold text-white bg-[#18181B] hover:bg-[#27272A] rounded-lg cursor-pointer"
                  >
                    Grant Admin Access
                  </button>
                </form>

                <div className="pt-3 border-t border-[#E5E5E0] space-y-2">
                  <div className="p-2.5 bg-[#F9F9F8] rounded-lg text-xs flex items-center justify-between">
                    <div>
                      <p className="font-medium text-[#18181B]">Owner (Bootstrapped)</p>
                      <p className="text-[#52525B]">{adminEmail}</p>
                    </div>
                  </div>
                  {admins.map((adm) => (
                    <div
                      key={adm.uid}
                      className="p-2.5 bg-[#F9F9F8] rounded-lg text-xs flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-[#18181B] truncate">{adm.email}</p>
                        <p className="font-mono text-[11px] text-[#71717A] truncate">{adm.uid}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveAdmin(adm.uid)}
                        className="text-xs text-red-700 hover:underline shrink-0 cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Menu Item Editor Modal */}
      {editingItem && (
        <MenuItemEditorModal
          initialItem={editingItem}
          onClose={() => setEditingItem(null)}
          onSave={async (item) => {
            await onSaveMenuItem(item);
            setEditingItem(null);
            setStatusFeedback(`Saved "${item.name}".`);
          }}
        />
      )}
    </div>
  );
}

function MenuItemEditorModal({
  initialItem,
  onClose,
  onSave,
}: {
  initialItem: MenuItem;
  onClose: () => void;
  onSave: (item: MenuItem) => Promise<void>;
}) {
  const isNew = !initialItem.id;
  const [name, setName] = useState(initialItem.name);
  const [category, setCategory] = useState<Exclude<MenuCategory, 'All'>>(initialItem.category);
  const [price, setPrice] = useState(String(initialItem.price));
  const [prepMinutes, setPrepMinutes] = useState(String(initialItem.prepMinutes));
  const [calories, setCalories] = useState(String(initialItem.calories));
  const [description, setDescription] = useState(initialItem.description);
  const [ingredientsText, setIngredientsText] = useState(initialItem.ingredients.join(', '));
  const [featuredTag, setFeaturedTag] = useState(initialItem.featuredTag || '');
  const [visualMode, setVisualMode] = useState<'image' | 'artwork'>(
    initialItem.artwork && !initialItem.image ? 'artwork' : 'image',
  );
  const [image, setImage] = useState(initialItem.image || IMAGE_PRESETS[0].path);
  const [artwork, setArtwork] = useState<ArtworkVariant>(initialItem.artwork || 'yuzu-spritz');
  const [dietary, setDietary] = useState<DietaryTag[]>(initialItem.dietary);
  const [inStock, setInStock] = useState(initialItem.inStock);
  const [saving, setSaving] = useState(false);

  const toggleDietary = (tag: DietaryTag) => {
    setDietary((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const id = isNew ? slugify(name) : initialItem.id;
      const parsedIngredients = ingredientsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      const updated: MenuItem = {
        ...initialItem,
        id,
        name: name.trim(),
        category,
        price: Number(price) || 10,
        prepMinutes: Number(prepMinutes) || 10,
        calories: Number(calories) || 0,
        description: description.trim(),
        longDescription: description.trim(),
        ingredients: parsedIngredients.length > 0 ? parsedIngredients : ['Fresh Ingredients'],
        featuredTag: featuredTag.trim() || undefined,
        dietary,
        inStock,
        image: visualMode === 'image' ? image : undefined,
        artwork: visualMode === 'artwork' ? artwork : undefined,
      };
      await onSave(updated);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Edit menu item"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl max-h-[90vh] bg-white border border-[#E5E5E0] rounded-xl shadow-xl flex flex-col overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-[#E5E5E0] flex items-center justify-between">
          <h3 className="font-display text-lg font-semibold text-[#18181B]">
            {isNew ? 'Add New Food or Drink Item' : `Edit ${initialItem.name}`}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 inline-flex items-center justify-center rounded-lg border border-[#E5E5E0] text-[#52525B] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#52525B] mb-1">Item Name</label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={100}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Truffle Double Burger"
                className="w-full h-10 px-3 text-sm border border-[#E5E5E0] rounded-lg focus:outline-none focus:border-[#1B4332]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#52525B] mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Exclude<MenuCategory, 'All'>)}
                className="w-full h-10 px-3 text-sm border border-[#E5E5E0] rounded-lg focus:outline-none focus:border-[#1B4332]"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#52525B] mb-1">Price ($)</label>
              <input
                type="number"
                required
                step="0.25"
                min="0.5"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full h-10 px-3 text-sm border border-[#E5E5E0] rounded-lg tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#52525B] mb-1">Prep (min)</label>
              <input
                type="number"
                required
                min="1"
                value={prepMinutes}
                onChange={(e) => setPrepMinutes(e.target.value)}
                className="w-full h-10 px-3 text-sm border border-[#E5E5E0] rounded-lg tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#52525B] mb-1">Calories</label>
              <input
                type="number"
                required
                min="0"
                value={calories}
                onChange={(e) => setCalories(e.target.value)}
                className="w-full h-10 px-3 text-sm border border-[#E5E5E0] rounded-lg tabular-nums"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#52525B] mb-1">Description</label>
            <textarea
              required
              rows={2}
              minLength={4}
              maxLength={280}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[#E5E5E0] rounded-lg focus:outline-none focus:border-[#1B4332]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#52525B] mb-1">
                Ingredients (comma separated)
              </label>
              <input
                type="text"
                value={ingredientsText}
                onChange={(e) => setIngredientsText(e.target.value)}
                className="w-full h-10 px-3 text-sm border border-[#E5E5E0] rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#52525B] mb-1">
                Featured Tag (optional)
              </label>
              <input
                type="text"
                maxLength={40}
                value={featuredTag}
                onChange={(e) => setFeaturedTag(e.target.value)}
                placeholder="e.g. Grill Favorite"
                className="w-full h-10 px-3 text-sm border border-[#E5E5E0] rounded-lg"
              />
            </div>
          </div>

          {/* Visual Selection */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#52525B]">Card Visual</span>
              <div className="flex gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setVisualMode('image')}
                  className={`px-2.5 py-1 rounded ${
                    visualMode === 'image' ? 'bg-[#18181B] text-white' : 'bg-[#F2F2EF] text-[#52525B]'
                  }`}
                >
                  Studio Photo
                </button>
                <button
                  type="button"
                  onClick={() => setVisualMode('artwork')}
                  className={`px-2.5 py-1 rounded ${
                    visualMode === 'artwork' ? 'bg-[#18181B] text-white' : 'bg-[#F2F2EF] text-[#52525B]'
                  }`}
                >
                  Editorial Illustration
                </button>
              </div>
            </div>

            {visualMode === 'image' ? (
              <select
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="w-full h-10 px-3 text-sm border border-[#E5E5E0] rounded-lg"
              >
                {IMAGE_PRESETS.map((p) => (
                  <option key={p.path} value={p.path}>
                    {p.label}
                  </option>
                ))}
              </select>
            ) : (
              <select
                value={artwork}
                onChange={(e) => setArtwork(e.target.value as ArtworkVariant)}
                className="w-full h-10 px-3 text-sm border border-[#E5E5E0] rounded-lg"
              >
                {ARTWORK_PRESETS.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Dietary & Stock */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex flex-wrap gap-2">
              {(['Vegetarian', 'Dairy-Free', 'Caffeine-Free'] as DietaryTag[]).map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleDietary(tag)}
                  className={`px-3 py-1.5 text-xs rounded-lg border cursor-pointer ${
                    dietary.includes(tag)
                      ? 'bg-[#1B4332] text-white border-[#1B4332]'
                      : 'bg-white text-[#52525B] border-[#E5E5E0]'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>

            <label className="flex items-center gap-2 text-xs font-medium text-[#18181B] cursor-pointer">
              <input
                type="checkbox"
                checked={inStock}
                onChange={(e) => setInStock(e.target.checked)}
                className="accent-[#1B4332]"
              />
              <span>In Stock</span>
            </label>
          </div>
        </div>

        <div className="px-6 py-4 bg-[#F9F9F8] border-t border-[#E5E5E0] flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 h-10 text-xs font-medium text-[#52525B] bg-white border border-[#E5E5E0] rounded-lg cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="px-5 h-10 text-xs font-semibold text-white bg-[#1B4332] hover:bg-[#143325] rounded-lg cursor-pointer"
          >
            {saving ? 'Saving...' : 'Save Menu Item'}
          </button>
        </div>
      </form>
    </div>
  );
}
