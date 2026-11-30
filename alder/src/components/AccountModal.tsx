import {LogOut, ShieldCheck, User as UserIcon, X} from 'lucide-react';
import {User} from 'firebase/auth';
import {useEffect, useState} from 'react';
import {UserProfile} from '../types/store';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  profile: UserProfile | null;
  isAdmin: boolean;
  authLoading: boolean;
  onSignInWithGoogle: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onSaveProfile: (updates: {
    displayName: string;
    phone: string;
    defaultAddress: string;
    defaultPostalCode: string;
  }) => Promise<void>;
  onOpenOrders: () => void;
  onOpenAdmin: () => void;
}

export function AccountModal({
  isOpen,
  onClose,
  user,
  profile,
  isAdmin,
  authLoading,
  onSignInWithGoogle,
  onSignOut,
  onSaveProfile,
  onOpenOrders,
  onOpenAdmin,
}: AccountModalProps) {
  const [displayName, setDisplayName] = useState('');
  const [phone, setPhone] = useState('');
  const [defaultAddress, setDefaultAddress] = useState('');
  const [defaultPostalCode, setDefaultPostalCode] = useState('');
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.displayName || '');
      setPhone(profile.phone || '');
      setDefaultAddress(profile.defaultAddress || '');
      setDefaultPostalCode(profile.defaultPostalCode || '');
    } else if (user) {
      setDisplayName(user.displayName || '');
    }
  }, [profile, user]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleGoogleLogin = async () => {
    setErrorMsg('');
    try {
      await onSignInWithGoogle();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to sign in right now.';
      setErrorMsg(msg);
    }
  };

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayName.trim()) {
      setErrorMsg('Display name is required.');
      return;
    }
    setSaving(true);
    setErrorMsg('');
    setSavedNotice('');
    try {
      await onSaveProfile({
        displayName,
        phone,
        defaultAddress,
        defaultPostalCode,
      });
      setSavedNotice('Delivery profile saved.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to save profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/45 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-[#F9F9F8] border border-[#E5E5E0] rounded-xl shadow-xl overflow-hidden"
      >
        <div className="px-6 py-4 bg-white border-b border-[#E5E5E0] flex items-center justify-between gap-4">
          <h2 id="account-modal-title" className="font-display text-xl font-semibold text-[#18181B]">
            {user ? 'Your Account' : 'Customer Sign In'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close account dialog"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#E5E5E0] text-[#52525B] hover:text-[#18181B] hover:bg-[#F2F2EF] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          {!user ? (
            <div className="bg-white border border-[#E5E5E0] rounded-xl p-6 space-y-5 text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#F2F2EF] border border-[#E5E5E0] flex items-center justify-center">
                <UserIcon className="w-5 h-5 text-[#1B4332]" />
              </div>

              <div>
                <h3 className="font-display text-lg font-semibold text-[#18181B]">
                  Sign in to Alder &amp; Grain
                </h3>
                <p className="mt-1.5 text-sm text-[#52525B] leading-relaxed">
                  Save your delivery address, track live kitchen orders across devices, and access
                  your order history. Store administrators can also manage the menu and orders after
                  signing in.
                </p>
              </div>

              {errorMsg && (
                <p
                  role="alert"
                  className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2 text-left"
                >
                  {errorMsg}
                </p>
              )}

              <button
                type="button"
                disabled={authLoading}
                onClick={handleGoogleLogin}
                className="w-full h-11 px-4 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#143325] disabled:opacity-60 rounded-lg transition-colors flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27c3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10c5.35 0 9.25-3.67 9.25-9.09c0-1.15-.15-1.81-.15-1.81Z"
                  />
                </svg>
                <span>{authLoading ? 'Connecting...' : 'Continue with Google'}</span>
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Account Identity Card */}
              <div className="p-4 bg-white border border-[#E5E5E0] rounded-xl flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#18181B] truncate">
                    {profile?.displayName || user.displayName || 'Customer'}
                  </p>
                  <p className="text-xs text-[#52525B] truncate">{user.email}</p>
                  <p className="mt-1 text-xs font-medium text-[#1B4332]">
                    {isAdmin ? 'Store Administrator' : 'Customer Account'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onSignOut}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#52525B] hover:text-[#18181B] bg-[#F2F2EF] hover:bg-[#E5E5E0] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>

              {/* Admin Entry Banner if Authorized */}
              {isAdmin && (
                <div className="p-4 bg-white border border-[#1B4332]/30 rounded-xl flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="w-5 h-5 text-[#1B4332] shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-[#18181B]">
                        Admin Management Console
                      </p>
                      <p className="text-xs text-[#52525B]">
                        Edit menu items, manage fast food pricing, and update live orders.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenAdmin();
                    }}
                    className="px-3.5 py-2 text-xs font-semibold text-white bg-[#1B4332] hover:bg-[#143325] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Open Admin
                  </button>
                </div>
              )}

              {/* Saved Delivery Profile Form */}
              <form
                onSubmit={handleProfileSubmit}
                className="p-5 bg-white border border-[#E5E5E0] rounded-xl space-y-3.5"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-[#18181B]">
                    Saved Contact &amp; Delivery Address
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenOrders();
                    }}
                    className="text-xs font-medium text-[#1B4332] hover:underline cursor-pointer"
                  >
                    View My Orders →
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="prof-name" className="block text-xs font-medium text-[#52525B] mb-1">
                      Full Name
                    </label>
                    <input
                      id="prof-name"
                      type="text"
                      required
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      className="w-full h-10 px-3 text-sm bg-white border border-[#E5E5E0] rounded-lg focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>
                  <div>
                    <label htmlFor="prof-phone" className="block text-xs font-medium text-[#52525B] mb-1">
                      Phone Number
                    </label>
                    <input
                      id="prof-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(503) 555-0148"
                      className="w-full h-10 px-3 text-sm bg-white border border-[#E5E5E0] rounded-lg focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label htmlFor="prof-addr" className="block text-xs font-medium text-[#52525B] mb-1">
                      Street Address
                    </label>
                    <input
                      id="prof-addr"
                      type="text"
                      value={defaultAddress}
                      onChange={(e) => setDefaultAddress(e.target.value)}
                      placeholder="418 NW 11th Ave, Apt 4B"
                      className="w-full h-10 px-3 text-sm bg-white border border-[#E5E5E0] rounded-lg focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>
                  <div>
                    <label htmlFor="prof-postal" className="block text-xs font-medium text-[#52525B] mb-1">
                      Postal Code
                    </label>
                    <input
                      id="prof-postal"
                      type="text"
                      value={defaultPostalCode}
                      onChange={(e) => setDefaultPostalCode(e.target.value)}
                      placeholder="97209"
                      className="w-full h-10 px-3 text-sm bg-white border border-[#E5E5E0] rounded-lg focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>
                </div>

                {errorMsg && <p className="text-xs text-red-700">{errorMsg}</p>}
                {savedNotice && <p className="text-xs text-[#1B4332] font-medium">{savedNotice}</p>}

                <button
                  type="submit"
                  disabled={saving}
                  className="w-full h-10 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#143325] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
                >
                  {saving ? 'Saving...' : 'Save Delivery Profile'}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
