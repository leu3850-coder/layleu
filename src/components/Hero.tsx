import {ArrowRight} from 'lucide-react';
import {useState} from 'react';
import {MenuCategory, StoreSettings} from '../types/store';

interface HeroProps {
  settings: StoreSettings;
  onBrowseMenu: (category?: MenuCategory) => void;
}

export function Hero({settings, onBrowseMenu}: HeroProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section id="top" className="border-b border-[#E5E5E0] bg-[#F9F9F8]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Headline & Direct Storefront Route */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wider uppercase text-[#52525B] mb-4">
                Daily 7:30 AM – 8:00 PM
                <span aria-hidden="true" className="mx-2">
                  ·
                </span>
                {settings.storeOpen ? 'Pickup & Local Delivery' : 'Kitchen Paused'}
              </p>

              <h1
                style={{textWrap: 'balance'}}
                className="font-display text-4xl sm:text-[2.75rem] lg:text-[3.05rem] font-semibold tracking-tight text-[#18181B] leading-[1.08]"
              >
                Smash burgers, kitchen plates, hearth bread &amp; craft drinks.
              </h1>

              <p className="mt-5 text-[15.5px] leading-relaxed text-[#52525B] max-w-[48ch]">
                Dry-aged smash burgers and crispy chicken sandos seared alongside seasonal bowls,
                cultured-butter pastries, ceremonial matcha, and house botanical spritzes.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onBrowseMenu('All')}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#143325] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1B4332]"
              >
                <span>Order Today&apos;s Menu</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onBrowseMenu('Fast Food')}
                className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-[#18181B] hover:text-[#1B4332] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore Fast Food</span>
              </button>
            </div>
          </div>

          {/* Right Column: Full-bleed Culinary Photography */}
          <div className="lg:col-span-7">
            <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full min-h-[280px] lg:min-h-[400px] rounded-xl overflow-hidden bg-[#F2F2EF] border border-[#E5E5E0]">
              {!heroImgFailed ? (
                <img
                  src="/src/assets/images/hero_table_spread_1796021160139.jpg"
                  alt="Artisanal sourdough burrata tartine served beside an iced oat matcha latte and yuzu botanical spritz on pale limestone"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#F2F2EF] text-sm text-[#52525B]">
                  Alder &amp; Grain Seasonal Table Spread
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Kitchen Highlights Strip */}
        <div className="mt-10 pt-8 border-t border-[#E5E5E0] grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-sm font-semibold text-[#18181B]">Cast-Iron Grill &amp; Fry</p>
            <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
              Dry-aged smash burgers, crispy buttermilk chicken, and hand-cut Kennebec fries.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-[#18181B] tabular-nums">25-Min Local Delivery</p>
            <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
              Insulated courier dispatch within 5 miles or express counter pickup.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-[#18181B] tabular-nums">
              Free Delivery Over ${settings.freeDeliveryThreshold}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
              Complimentary courier delivery on orders above ${settings.freeDeliveryThreshold} before tip.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-[#18181B]">House Botanical Syrups</p>
            <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
              Cold-pressed yuzu, steeped hibiscus, and ceremonial Uji matcha whisked to order.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
