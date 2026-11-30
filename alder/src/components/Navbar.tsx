import {Menu, ShoppingBag, X} from 'lucide-react';
import {useState} from 'react';
import {MenuCategory} from '../types/store';

interface NavbarProps {
  bagCount: number;
  isSignedIn: boolean;
  isAdmin: boolean;
  userLabel: string;
  onOpenBag: () => void;
  onOpenOrders: () => void;
  onOpenAccount: () => void;
  onOpenAdmin: () => void;
  onSelectCategory: (cat: MenuCategory) => void;
}

export function Navbar({
  bagCount,
  isSignedIn,
  isAdmin,
  userLabel,
  onOpenBag,
  onOpenOrders,
  onOpenAccount,
  onOpenAdmin,
  onSelectCategory,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavMenu = (category: MenuCategory) => {
    onSelectCategory(category);
    setMobileMenuOpen(false);
    const el = document.getElementById('menu');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F9F9F8]/95 backdrop-blur-sm border-b border-[#E5E5E0]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-semibold tracking-tight text-[#18181B] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332] rounded"
        >
          Alder &amp; Grain
        </a>

        {/* Zone 2: Up to 5 concise single-line nav links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#52525B]"
        >
          <button
            type="button"
            onClick={() => handleNavMenu('All')}
            className="hover:text-[#18181B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Menu
          </button>
          <button
            type="button"
            onClick={() => handleNavMenu('Soup & Noodles')}
            className="hover:text-[#18181B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Noodles &amp; Soup
          </button>
          {!isAdmin && (
            <button
              type="button"
              onClick={() => handleNavMenu('Fast Food')}
              className="hover:text-[#18181B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Fast Food
            </button>
          )}
          <button
            type="button"
            onClick={onOpenOrders}
            className="hover:text-[#18181B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Orders
          </button>
          {isAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="text-[#1B4332] font-semibold hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Admin
            </button>
          )}
          <button
            type="button"
            onClick={onOpenAccount}
            className="hover:text-[#18181B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer max-w-[140px] truncate"
          >
            {isSignedIn ? userLabel : 'Sign In'}
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E5E5E0] text-[#18181B] hover:bg-[#F2F2EF] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143325] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1B4332] tabular-nums"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Bag ({bagCount})</span>
          </button>
        </div>
      </div>

      {/* Compact Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E5E5E0] bg-[#F9F9F8] px-4 py-3 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => handleNavMenu('All')}
            className="text-left py-2 text-sm font-medium text-[#18181B]"
          >
            Menu
          </button>
          <button
            type="button"
            onClick={() => handleNavMenu('Fast Food')}
            className="text-left py-2 text-sm font-medium text-[#18181B]"
          >
            Fast Food
          </button>
          <button
            type="button"
            onClick={() => handleNavMenu('Craft Drinks')}
            className="text-left py-2 text-sm font-medium text-[#18181B]"
          >
            Craft Drinks
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenOrders();
            }}
            className="text-left py-2 text-sm font-medium text-[#18181B]"
          >
            Orders
          </button>
          {isAdmin && (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="text-left py-2 text-sm font-semibold text-[#1B4332]"
            >
              Admin Console
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenAccount();
            }}
            className="text-left py-2 text-sm font-medium text-[#18181B]"
          >
            {isSignedIn ? `Account (${userLabel})` : 'Customer Sign In'}
          </button>
        </div>
      )}
    </header>
  );
}
