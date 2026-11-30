import {Check, X} from 'lucide-react';
import {User, onAuthStateChanged, signInWithPopup, signOut} from 'firebase/auth';
import {useEffect, useMemo, useState} from 'react';
import {AccountModal} from './components/AccountModal';
import {AdminDashboard} from './components/AdminDashboard';
import {CartDrawer} from './components/CartDrawer';
import {Footer} from './components/Footer';
import {Hero} from './components/Hero';
import {KitchenStory} from './components/KitchenStory';
import {MenuCatalog} from './components/MenuCatalog';
import {Navbar} from './components/Navbar';
import {OrdersModal} from './components/OrdersModal';
import {ProductModal} from './components/ProductModal';
import {DEFAULT_STORE_SETTINGS, MENU_ITEMS} from './data/menu';
import {BOOTSTRAPPED_ADMIN_EMAIL, auth, googleProvider} from './lib/firebase';
import {
  addAdminRecord,
  checkIsAdminRecord,
  createOrderInFirestore,
  deleteMenuItemById,
  removeAdminRecord,
  saveMenuItem,
  saveStoreSettings,
  seedDefaultMenu,
  subscribeAdmins,
  subscribeAllOrders,
  subscribeCustomerOrders,
  subscribeMenuItems,
  subscribeStoreSettings,
  syncNewCatalogRelease,
  syncUserProfileOnLogin,
  updateCustomerProfile,
  updateOrderStatusInFirestore,
} from './lib/storeService';
import {
  AddonItem,
  AdminRecord,
  CartItem,
  DietaryTag,
  MenuCategory,
  MenuItem,
  OptionChoice,
  Order,
  OrderStatus,
  StoreSettings,
  UserProfile,
} from './types/store';

const CART_STORAGE_KEY = 'alder_grain_cart_v1';

function loadCartStorage(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as CartItem[];
  } catch {
    return [];
  }
}

export default function App() {
  const [viewMode, setViewMode] = useState<'storefront' | 'admin'>('storefront');
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All');
  const [activeDietary, setActiveDietary] = useState<DietaryTag[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Firebase Auth & RBAC State
  const [authReady, setAuthReady] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  // Firestore Storefront Data
  const [menuItems, setMenuItems] = useState<MenuItem[]>(MENU_ITEMS);
  const [hasFirestoreMenu, setHasFirestoreMenu] = useState(false);
  const [settings, setSettings] = useState<StoreSettings>(DEFAULT_STORE_SETTINGS);
  const [customerOrders, setCustomerOrders] = useState<Order[]>([]);
  const [allOrders, setAllOrders] = useState<Order[]>([]);
  const [admins, setAdmins] = useState<AdminRecord[]>([]);

  // Local Shopping Bag & Modals
  const [cart, setCart] = useState<CartItem[]>(loadCartStorage);
  const [selectedProduct, setSelectedProduct] = useState<MenuItem | null>(null);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  // Listen to Firebase Auth state
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (!firebaseUser) {
        setUserProfile(null);
        setIsAdmin(false);
        setCustomerOrders([]);
        setAllOrders([]);
        setAdmins([]);
        setViewMode('storefront');
        setAuthReady(true);
        return;
      }

      const bootstrapped =
        Boolean(firebaseUser.emailVerified) &&
        firebaseUser.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase();
      const adminDocExists = bootstrapped ? true : await checkIsAdminRecord(firebaseUser.uid);
      setIsAdmin(adminDocExists);

      try {
        const profile = await syncUserProfileOnLogin(firebaseUser);
        setUserProfile(profile);
      } catch (err) {
        console.error('Failed to sync user profile:', err);
      }
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  // Subscribe to public menu & settings once Firebase Auth initializes
  useEffect(() => {
    if (!authReady) return;
    const unsubMenu = subscribeMenuItems((items, existsInDb) => {
      setMenuItems(items);
      setHasFirestoreMenu(existsInDb);
    });
    const unsubSettings = subscribeStoreSettings((s) => setSettings(s));
    return () => {
      unsubMenu();
      unsubSettings();
    };
  }, [authReady]);

  // Auto-seed default menu to Firestore when Admin signs in and DB menu is still empty,
  // or sync newly added soup/sandwich/noodle/Kuy Teav items once into an existing catalog.
  useEffect(() => {
    if (!authReady || !isAdmin) return;
    if (!hasFirestoreMenu) {
      seedDefaultMenu().catch((err) => console.error('Auto-seed failed:', err));
      return;
    }
    const syncKey = 'alder_catalog_v6_synced';
    try {
      if (!window.localStorage.getItem(syncKey)) {
        syncNewCatalogRelease(menuItems.map((m) => m.id))
          .then(() => window.localStorage.setItem(syncKey, '1'))
          .catch((err) => console.error('Catalog v6 sync failed:', err));
      }
    } catch {
      // Ignore storage errors
    }
  }, [authReady, isAdmin, hasFirestoreMenu, menuItems]);

  // Subscribe to customer's own orders when signed in
  useEffect(() => {
    if (!authReady || !user) return;
    const unsub = subscribeCustomerOrders(user.uid, (orders) => {
      setCustomerOrders(orders);
    });
    return () => unsub();
  }, [authReady, user]);

  // Subscribe to all orders & admin allowlist only for verified admins
  useEffect(() => {
    if (!authReady || !user || !isAdmin) return;
    const unsubOrders = subscribeAllOrders((orders) => setAllOrders(orders));
    const unsubAdmins = subscribeAdmins((list) => setAdmins(list));
    return () => {
      unsubOrders();
      unsubAdmins();
    };
  }, [authReady, user, isAdmin]);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return menuItems.filter((item) => {
      if (activeCategory !== 'All' && item.category !== activeCategory) {
        return false;
      }
      if (
        activeDietary.length > 0 &&
        !activeDietary.every((tag) => item.dietary.includes(tag))
      ) {
        return false;
      }
      if (query) {
        const haystack = [
          item.name,
          item.description,
          item.category,
          ...item.ingredients,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }, [menuItems, activeCategory, activeDietary, searchQuery]);

  const bagCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const handleSignInWithGoogle = async () => {
    setAuthLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
      setToastMessage('Signed in to Alder & Grain');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setIsAccountOpen(false);
    setViewMode('storefront');
    setToastMessage('Signed out');
  };

  const handleSaveProfile = async (updates: {
    displayName: string;
    phone: string;
    defaultAddress: string;
    defaultPostalCode: string;
  }) => {
    if (!user) return;
    await updateCustomerProfile(user.uid, updates);
    setUserProfile((prev) => ({
      uid: user.uid,
      email: user.email || '',
      ...prev,
      ...updates,
    }));
  };

  const handleToggleDietary = (tag: DietaryTag) => {
    setActiveDietary((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  };

  const handleBrowseMenu = (category: MenuCategory = 'All') => {
    setActiveCategory(category);
    const el = document.getElementById('menu');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  const addItemToCart = (payload: {
    menuItem: MenuItem;
    quantity: number;
    selectedOptions: Record<string, OptionChoice>;
    selectedAddons: AddonItem[];
    notes: string;
    unitPrice: number;
  }) => {
    const optionKey = Object.entries(payload.selectedOptions)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, v]) => `${k}:${v.id}`)
      .join('|');
    const addonKey = payload.selectedAddons
      .map((a) => a.id)
      .sort()
      .join(',');
    const cartItemId = `${payload.menuItem.id}__${optionKey}__${addonKey}__${payload.notes}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.cartItemId === cartItemId);
      if (existing) {
        return prev.map((item) =>
          item.cartItemId === cartItemId
            ? {...item, quantity: item.quantity + payload.quantity}
            : item,
        );
      }
      return [...prev, {...payload, cartItemId}];
    });

    setToastMessage(`Added ${payload.menuItem.name} to bag`);
  };

  const handleQuickAdd = (item: MenuItem) => {
    if (!item.inStock) return;
    const defaults: Record<string, OptionChoice> = {};
    let optionsDelta = 0;
    item.optionGroups.forEach((group) => {
      if (group.choices.length > 0) {
        defaults[group.id] = group.choices[0];
        optionsDelta += group.choices[0].priceDelta;
      }
    });

    addItemToCart({
      menuItem: item,
      quantity: 1,
      selectedOptions: defaults,
      selectedAddons: [],
      notes: '',
      unitPrice: item.price + optionsDelta,
    });
  };

  const handleUpdateQty = (cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId
            ? {...item, quantity: item.quantity + delta}
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const handlePlaceOrder = async (order: Order) => {
    await createOrderInFirestore(order);
  };

  const handleCancelOrder = async (orderId: string) => {
    await updateOrderStatusInFirestore(orderId, 'Cancelled');
    setToastMessage(`Order #${orderId} cancelled`);
  };

  // Render Admin Management Console when switched to admin view
  if (viewMode === 'admin' && isAdmin && user) {
    return (
      <AdminDashboard
        adminEmail={user.email || ''}
        adminUid={user.uid}
        menuItems={menuItems}
        hasFirestoreMenu={hasFirestoreMenu}
        orders={allOrders}
        settings={settings}
        admins={admins}
        onBackToStore={() => setViewMode('storefront')}
        onSeedDefaultMenu={seedDefaultMenu}
        onSaveMenuItem={saveMenuItem}
        onDeleteMenuItem={deleteMenuItemById}
        onUpdateOrderStatus={(orderId, status: OrderStatus) =>
          updateOrderStatusInFirestore(orderId, status)
        }
        onSaveSettings={saveStoreSettings}
        onAddAdmin={(uid, email) => addAdminRecord(uid, email, user.uid)}
        onRemoveAdmin={removeAdminRecord}
      />
    );
  }

  const userFirstName =
    (userProfile?.displayName || user?.displayName || 'Account').split(' ')[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F9F8] text-[#18181B]">
      {/* Slim Dismissible Announcement Strip (<= 36px) */}
      {settings.announcementText && !bannerDismissed && (
        <div className="bg-[#18181B] text-[#F9F9F8] text-xs px-4 py-2 flex items-center justify-center gap-4">
          <span className="truncate">{settings.announcementText}</span>
          <button
            type="button"
            onClick={() => setBannerDismissed(true)}
            aria-label="Dismiss announcement"
            className="text-[#A1A1AA] hover:text-white shrink-0 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <Navbar
        bagCount={bagCount}
        isSignedIn={Boolean(user)}
        isAdmin={isAdmin}
        userLabel={userFirstName}
        onOpenBag={() => setIsBagOpen(true)}
        onOpenOrders={() => setIsOrdersOpen(true)}
        onOpenAccount={() => setIsAccountOpen(true)}
        onOpenAdmin={() => setViewMode('admin')}
        onSelectCategory={setActiveCategory}
      />

      <main className="flex-1">
        <Hero settings={settings} onBrowseMenu={handleBrowseMenu} />

        <MenuCatalog
          items={filteredItems}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          activeDietary={activeDietary}
          onToggleDietary={handleToggleDietary}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSelectItem={setSelectedProduct}
          onQuickAdd={handleQuickAdd}
        />

        <KitchenStory />
      </main>

      <Footer
        settings={settings}
        onSelectCategory={setActiveCategory}
        onOpenOrders={() => setIsOrdersOpen(true)}
        onOpenAccount={() => setIsAccountOpen(true)}
      />

      <ProductModal
        item={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addItemToCart}
      />

      <CartDrawer
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        items={cart}
        settings={settings}
        user={user}
        userProfile={userProfile}
        onSignInWithGoogle={handleSignInWithGoogle}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
        onPlaceOrder={handlePlaceOrder}
        onOpenOrders={() => setIsOrdersOpen(true)}
      />

      <OrdersModal
        isOpen={isOrdersOpen}
        onClose={() => setIsOrdersOpen(false)}
        isSignedIn={Boolean(user)}
        onSignIn={handleSignInWithGoogle}
        orders={customerOrders}
        onCancelOrder={handleCancelOrder}
      />

      <AccountModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        user={user}
        profile={userProfile}
        isAdmin={isAdmin}
        authLoading={authLoading}
        onSignInWithGoogle={handleSignInWithGoogle}
        onSignOut={handleSignOut}
        onSaveProfile={handleSaveProfile}
        onOpenOrders={() => setIsOrdersOpen(true)}
        onOpenAdmin={() => setViewMode('admin')}
      />

      {/* Functional Added-to-Bag / Auth Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-3 px-4 py-3 bg-[#18181B] text-white text-sm rounded-lg shadow-lg border border-[#27272A]"
        >
          <Check className="w-4 h-4 text-[#86EFAC] shrink-0" />
          <span>{toastMessage}</span>
          {cart.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setToastMessage(null);
                setIsBagOpen(true);
              }}
              className="ml-1 text-xs font-semibold underline underline-offset-4 text-[#D1FAE5] hover:text-white cursor-pointer"
            >
              View Bag
            </button>
          )}
        </div>
      )}
    </div>
  );
}
