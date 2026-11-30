import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {User} from 'firebase/auth';
import {DEFAULT_STORE_SETTINGS, MENU_ITEMS} from '../data/menu';
import {
  AdminRecord,
  MenuItem,
  Order,
  OrderStatus,
  StoreSettings,
  UserProfile,
} from '../types/store';
import {OperationType, db, handleFirestoreError} from './firebase';

function timestampToIso(val: unknown): string {
  if (val instanceof Timestamp) {
    return val.toDate().toISOString();
  }
  if (typeof val === 'string') return val;
  return new Date().toISOString();
}

export function sanitizeMenuItemPayload(item: MenuItem) {
  const payload: Record<string, unknown> = {
    id: item.id.trim().slice(0, 80),
    name: item.name.trim().slice(0, 100),
    category: item.category,
    price: Number(Number(item.price).toFixed(2)),
    description: item.description.trim().slice(0, 280),
    longDescription: (item.longDescription || item.description).trim().slice(0, 600),
    prepMinutes: Math.max(1, Math.min(180, Math.round(item.prepMinutes))),
    calories: Math.max(0, Math.min(5000, Math.round(item.calories))),
    dietary: item.dietary.slice(0, 5),
    ingredients: (item.ingredients.length > 0 ? item.ingredients : ['House Ingredients']).slice(
      0,
      20,
    ),
    inStock: Boolean(item.inStock),
    optionGroups: (item.optionGroups || []).slice(0, 8),
    addons: (item.addons || []).slice(0, 12),
    updatedAt: serverTimestamp(),
  };

  if (item.image && item.image.trim()) {
    payload.image = item.image.trim().slice(0, 300);
  }
  if (item.artwork && item.artwork.trim()) {
    payload.artwork = item.artwork.trim().slice(0, 40);
  }
  if (item.featuredTag && item.featuredTag.trim()) {
    payload.featuredTag = item.featuredTag.trim().slice(0, 40);
  }

  return payload;
}

export function subscribeMenuItems(
  onData: (items: MenuItem[], hasFirestoreRecords: boolean) => void,
) {
  const path = 'menuItems';
  return onSnapshot(
    collection(db, path),
    (snap) => {
      if (snap.empty) {
        onData(MENU_ITEMS, false);
        return;
      }
      const items: MenuItem[] = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          name: String(data.name || ''),
          category: data.category,
          price: Number(data.price || 0),
          description: String(data.description || ''),
          longDescription: String(data.longDescription || data.description || ''),
          image: data.image ? String(data.image) : undefined,
          artwork: data.artwork || undefined,
          prepMinutes: Number(data.prepMinutes || 10),
          calories: Number(data.calories || 0),
          dietary: Array.isArray(data.dietary) ? data.dietary : [],
          ingredients: Array.isArray(data.ingredients) ? data.ingredients : [],
          featuredTag: data.featuredTag ? String(data.featuredTag) : undefined,
          inStock: data.inStock !== false,
          optionGroups: Array.isArray(data.optionGroups) ? data.optionGroups : [],
          addons: Array.isArray(data.addons) ? data.addons : [],
        };
      });
      onData(items, true);
    },
    (error) => handleFirestoreError(error, OperationType.LIST, path),
  );
}

export async function seedDefaultMenu(): Promise<void> {
  const path = 'menuItems';
  try {
    const batch = writeBatch(db);
    MENU_ITEMS.forEach((item) => {
      const ref = doc(db, path, item.id);
      batch.set(ref, sanitizeMenuItemPayload(item));
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function syncNewCatalogRelease(existingIds: string[]): Promise<void> {
  const path = 'menuItems';
  try {
    const existingSet = new Set(existingIds);
    const batch = writeBatch(db);
    let count = 0;
    MENU_ITEMS.forEach((item) => {
      if (!existingSet.has(item.id) || Boolean(item.image)) {
        batch.set(doc(db, path, item.id), sanitizeMenuItemPayload(item));
        count += 1;
      }
    });
    if (count > 0) {
      await batch.commit();
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveMenuItem(item: MenuItem): Promise<void> {
  const path = `menuItems/${item.id}`;
  try {
    await setDoc(doc(db, 'menuItems', item.id), sanitizeMenuItemPayload(item));
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteMenuItemById(itemId: string): Promise<void> {
  const path = `menuItems/${itemId}`;
  try {
    await deleteDoc(doc(db, 'menuItems', itemId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export function subscribeStoreSettings(onData: (settings: StoreSettings) => void) {
  const path = 'settings/store';
  return onSnapshot(
    doc(db, 'settings', 'store'),
    (snap) => {
      if (!snap.exists()) {
        onData(DEFAULT_STORE_SETTINGS);
        return;
      }
      const data = snap.data();
      onData({
        storeOpen: data.storeOpen !== false,
        freeDeliveryThreshold: Number(data.freeDeliveryThreshold ?? 35),
        baseDeliveryFee: Number(data.baseDeliveryFee ?? 4.5),
        promoCode: String(data.promoCode ?? 'ALDER10'),
        promoDiscountPercent: Number(data.promoDiscountPercent ?? 10),
        announcementText: String(data.announcementText ?? ''),
      });
    },
    (error) => handleFirestoreError(error, OperationType.GET, path),
  );
}

export async function saveStoreSettings(settings: StoreSettings): Promise<void> {
  const path = 'settings/store';
  try {
    await setDoc(doc(db, 'settings', 'store'), {
      storeOpen: Boolean(settings.storeOpen),
      freeDeliveryThreshold: Math.max(0, Math.min(500, Number(settings.freeDeliveryThreshold))),
      baseDeliveryFee: Math.max(0, Math.min(100, Number(settings.baseDeliveryFee))),
      promoCode: settings.promoCode.trim().toUpperCase().slice(0, 30),
      promoDiscountPercent: Math.max(0, Math.min(90, Number(settings.promoDiscountPercent))),
      announcementText: settings.announcementText.trim().slice(0, 160),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function syncUserProfileOnLogin(user: User): Promise<UserProfile> {
  const path = `users/${user.uid}`;
  const ref = doc(db, 'users', user.uid);
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      const displayName = (user.displayName || user.email?.split('@')[0] || 'Guest').slice(0, 100);
      const email = (user.email || '').slice(0, 180);
      await setDoc(ref, {
        uid: user.uid,
        email,
        displayName,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      return {uid: user.uid, email, displayName};
    }
    const d = snap.data();
    return {
      uid: user.uid,
      email: String(d.email || user.email || ''),
      displayName: String(d.displayName || user.displayName || 'Customer'),
      phone: d.phone ? String(d.phone) : '',
      defaultAddress: d.defaultAddress ? String(d.defaultAddress) : '',
      defaultPostalCode: d.defaultPostalCode ? String(d.defaultPostalCode) : '',
      createdAt: timestampToIso(d.createdAt),
      updatedAt: timestampToIso(d.updatedAt),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function updateCustomerProfile(
  uid: string,
  updates: {
    displayName: string;
    phone: string;
    defaultAddress: string;
    defaultPostalCode: string;
  },
): Promise<void> {
  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      displayName: updates.displayName.trim().slice(0, 100),
      phone: updates.phone.trim().slice(0, 30),
      defaultAddress: updates.defaultAddress.trim().slice(0, 200),
      defaultPostalCode: updates.defaultPostalCode.trim().slice(0, 20),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function checkIsAdminRecord(uid: string): Promise<boolean> {
  const path = `admins/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export function subscribeAdmins(onData: (admins: AdminRecord[]) => void) {
  const path = 'admins';
  return onSnapshot(
    collection(db, path),
    (snap) => {
      const list: AdminRecord[] = snap.docs.map((d) => {
        const data = d.data();
        return {
          uid: d.id,
          email: String(data.email || ''),
          addedBy: String(data.addedBy || ''),
          createdAt: timestampToIso(data.createdAt),
        };
      });
      onData(list);
    },
    (error) => handleFirestoreError(error, OperationType.LIST, path),
  );
}

export async function addAdminRecord(
  uid: string,
  email: string,
  addedByUid: string,
): Promise<void> {
  const cleanUid = uid.trim();
  const path = `admins/${cleanUid}`;
  try {
    await setDoc(doc(db, 'admins', cleanUid), {
      uid: cleanUid,
      email: email.trim().slice(0, 180),
      addedBy: addedByUid.slice(0, 128),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function removeAdminRecord(uid: string): Promise<void> {
  const path = `admins/${uid}`;
  try {
    await deleteDoc(doc(db, 'admins', uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function createOrderInFirestore(order: Order): Promise<void> {
  const path = `orders/${order.id}`;
  const cleanItems = order.items.slice(0, 50).map((item) => ({
    cartItemId: item.cartItemId,
    quantity: Math.max(1, Math.round(item.quantity)),
    unitPrice: Number(item.unitPrice.toFixed(2)),
    notes: item.notes.slice(0, 200),
    selectedOptions: item.selectedOptions,
    selectedAddons: item.selectedAddons,
    menuItem: {
      id: item.menuItem.id,
      name: item.menuItem.name,
      category: item.menuItem.category,
      price: item.menuItem.price,
    },
  }));

  const payload: Record<string, unknown> = {
    id: order.id,
    customerUid: order.customerUid,
    customerEmail: order.customerEmail.slice(0, 180),
    fulfillment: order.fulfillment,
    scheduledWindow: order.scheduledWindow.slice(0, 80),
    paymentMethod: order.paymentMethod,
    status: 'Order Confirmed',
    items: cleanItems,
    subtotal: Number(order.subtotal.toFixed(2)),
    discount: Number(order.discount.toFixed(2)),
    deliveryFee: Number(order.deliveryFee.toFixed(2)),
    tip: Number(order.tip.toFixed(2)),
    total: Number(order.total.toFixed(2)),
    customer: {
      name: order.customer.name.trim().slice(0, 100),
      phone: order.customer.phone.trim().slice(0, 30),
      address: order.customer.address.trim().slice(0, 200),
      postalCode: order.customer.postalCode.trim().slice(0, 20),
      deliveryInstructions: order.customer.deliveryInstructions.trim().slice(0, 200),
    },
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  if (order.promoCode && order.promoCode.trim()) {
    payload.promoCode = order.promoCode.trim().slice(0, 30);
  }

  try {
    await setDoc(doc(db, 'orders', order.id), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export function subscribeCustomerOrders(
  uid: string,
  onData: (orders: Order[]) => void,
) {
  const path = 'orders';
  const q = query(
    collection(db, path),
    where('customerUid', '==', uid),
  );
  return onSnapshot(
    q,
    (snap) => {
      onData(mapOrdersSnapshot(snap));
    },
    (error) => handleFirestoreError(error, OperationType.LIST, path),
  );
}

export function subscribeAllOrders(onData: (orders: Order[]) => void) {
  const path = 'orders';
  const q = query(collection(db, path), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snap) => {
      onData(mapOrdersSnapshot(snap));
    },
    (error) => handleFirestoreError(error, OperationType.LIST, path),
  );
}

function mapOrdersSnapshot(snap: {docs: Array<{id: string; data: () => Record<string, unknown>}>}): Order[] {
  return snap.docs
    .map((d) => {
      const data = d.data();
      return {
        id: d.id,
        customerUid: String(data.customerUid || ''),
        customerEmail: String(data.customerEmail || ''),
        createdAt: timestampToIso(data.createdAt),
        updatedAt: timestampToIso(data.updatedAt),
        fulfillment: (data.fulfillment as Order['fulfillment']) || 'delivery',
        scheduledWindow: String(data.scheduledWindow || ''),
        paymentMethod: (data.paymentMethod as Order['paymentMethod']) || 'card_on_arrival',
        status: (data.status as OrderStatus) || 'Order Confirmed',
        items: Array.isArray(data.items) ? (data.items as Order['items']) : [],
        subtotal: Number(data.subtotal || 0),
        discount: Number(data.discount || 0),
        deliveryFee: Number(data.deliveryFee || 0),
        tip: Number(data.tip || 0),
        total: Number(data.total || 0),
        customer: (data.customer as Order['customer']) || {
          name: '',
          phone: '',
          address: '',
          postalCode: '',
          deliveryInstructions: '',
        },
        promoCode: data.promoCode ? String(data.promoCode) : undefined,
      };
    })
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function updateOrderStatusInFirestore(
  orderId: string,
  status: OrderStatus,
): Promise<void> {
  const path = `orders/${orderId}`;
  try {
    await updateDoc(doc(db, 'orders', orderId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}
