import {MenuCategory, StoreSettings} from '../types/store';

interface FooterProps {
  settings: StoreSettings;
  onSelectCategory: (cat: MenuCategory) => void;
  onOpenOrders: () => void;
  onOpenAccount: () => void;
}

export function Footer({
  settings,
  onSelectCategory,
  onOpenOrders,
  onOpenAccount,
}: FooterProps) {
  const scrollToMenu = (cat: MenuCategory) => {
    onSelectCategory(cat);
    const el = document.getElementById('menu');
    if (el) el.scrollIntoView({behavior: 'smooth'});
  };

  return (
    <footer className="bg-[#F9F9F8] border-t border-[#E5E5E0] py-12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#E5E5E0]">
          <div className="md:col-span-5">
            <p className="font-display text-lg font-semibold text-[#18181B]">Alder &amp; Grain</p>
            <p className="mt-2 text-sm text-[#52525B] max-w-sm leading-relaxed">
              Artisanal kitchen, fast-casual grill, sourdough bakery, and botanical beverage bar.
              Prepared daily for pickup and courier delivery.
            </p>
          </div>

          <div className="md:col-span-4 space-y-1.5 text-sm text-[#52525B]">
            <p className="font-semibold text-[#18181B]">Kitchen &amp; Counter</p>
            <p>724 NW Flanders St, Portland, OR 97209</p>
            <p>Daily · 7:30 AM – 8:00 PM</p>
            <p className="tabular-nums">(503) 555-0192</p>
          </div>

          <div className="md:col-span-3 space-y-2 text-sm">
            <p className="font-semibold text-[#18181B]">Order &amp; Account</p>
            <ul className="space-y-1.5 text-[#52525B]">
              <li>
                <button
                  type="button"
                  onClick={() => scrollToMenu('Soup & Noodles')}
                  className="hover:text-[#18181B] cursor-pointer"
                >
                  Chinese, Korean &amp; Khmer Soups
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToMenu('Hot Pot')}
                  className="hover:text-[#18181B] cursor-pointer"
                >
                  Dual-Broth Hot Pot
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToMenu('Sandwiches')}
                  className="hover:text-[#18181B] cursor-pointer"
                >
                  Sandwiches
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToMenu('Salads')}
                  className="hover:text-[#18181B] cursor-pointer"
                >
                  Fresh Salads &amp; Bowls
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToMenu('Fast Food')}
                  className="hover:text-[#18181B] cursor-pointer"
                >
                  Fast Food &amp; Burgers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToMenu('Milk Tea & Boba')}
                  className="hover:text-[#18181B] cursor-pointer"
                >
                  Torched Milk Tea &amp; Boba
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToMenu('Frappes')}
                  className="hover:text-[#18181B] cursor-pointer"
                >
                  Blended Frappes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToMenu('Craft Drinks')}
                  className="hover:text-[#18181B] cursor-pointer"
                >
                  Sodas, Summer &amp; Craft Drinks
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenOrders}
                  className="hover:text-[#18181B] cursor-pointer"
                >
                  Track Orders
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAccount}
                  className="hover:text-[#18181B] cursor-pointer"
                >
                  Customer Sign In
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#71717A]">
          <p>© {new Date().getFullYear()} Alder &amp; Grain Kitchen LLC</p>
          {settings.promoCode && (
            <p>
              Use code {settings.promoCode} in your bag for {settings.promoDiscountPercent}% off
              today&apos;s order
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
