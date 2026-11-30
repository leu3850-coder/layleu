# Security Specification — Alder & Grain

## 1. Data Invariants
1. **Catalog Integrity**: Only verified admins (`isAdmin()`) may create, edit, or delete `/menuItems/{itemId}` or `/settings/{settingId}`. Public storefront visitors have read-only access to menu items and store settings.
2. **PII Isolation**: `/users/{userId}` stores phone numbers and street addresses. Only the owning user (`request.auth.uid == userId`) or an admin may read or update that profile. Customers cannot list other users' profiles.
3. **Privilege Separation**: Admin status is determined exclusively via bootstrapped verified email (`leu.lay@fellow.passerellesnumeriques.org` with `email_verified == true`) or existence in `/admins/{uid}`. Users cannot write a `role` field on their `/users/{userId}` document or add themselves to `/admins`.
4. **Order Ownership & State Integrity**: Every order in `/orders/{orderId}` must have `customerUid == request.auth.uid`, initial `status == 'Order Confirmed'`, server-verified timestamps (`request.time`), and non-negative monetary totals. Customers can only list orders where `resource.data.customerUid == request.auth.uid`, and can only cancel an order while it is still `'Order Confirmed'`. Only admins can advance kitchen/delivery statuses or view all orders.

## 2. Adversarial Payloads ("Dirty Dozen")
1. **Unauthenticated order creation**: `customerUid` omitted or unauthenticated request -> `PERMISSION_DENIED`.
2. **Customer spoofing another user's order**: Authenticated user A submits `customerUid: userB` -> `PERMISSION_DENIED`.
3. **Order status shortcutting**: Customer creates order with `status: 'Completed'` -> `PERMISSION_DENIED`.
4. **Customer self-advancing order**: Customer updates `status` from `'Preparing in Kitchen'` to `'Completed'` -> `PERMISSION_DENIED`.
5. **Shadow / Ghost field injection**: User creates `/users/{uid}` with extra field `isAdmin: true` -> `PERMISSION_DENIED` (`hasOnly` rejects).
6. **Privilege escalation into `/admins`**: Non-admin customer attempts `setDoc('/admins/' + uid, ...)` -> `PERMISSION_DENIED`.
7. **Blanket user scraping**: Non-admin authenticated user attempts `list` on `/users` -> `PERMISSION_DENIED`.
8. **Blanket order scraping**: Non-admin customer queries `/orders` without `where('customerUid', '==', uid)` -> `PERMISSION_DENIED`.
9. **ID poisoning**: Creating `/menuItems/` with >128 char or special-character ID -> `PERMISSION_DENIED` (`isValidId` rejects).
10. **Menu price tampering**: Non-admin customer attempts to update `/menuItems/smash-burger` price to `0.01` -> `PERMISSION_DENIED`.
11. **Client-forged timestamp**: Creating an order with backdated `createdAt` instead of `request.time` -> `PERMISSION_DENIED`.
12. **Unverified email spoofing**: Auth token with admin email string but `email_verified: false` -> `PERMISSION_DENIED`.
