import {Plus, Search, SlidersHorizontal, X} from 'lucide-react';
import {DietaryTag, MenuCategory, MenuItem} from '../types/store';
import {ProductVisual} from './EditorialArtwork';

interface MenuCatalogProps {
  items: MenuItem[];
  activeCategory: MenuCategory;
  onCategoryChange: (cat: MenuCategory) => void;
  activeDietary: DietaryTag[];
  onToggleDietary: (tag: DietaryTag) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectItem: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
}

const CATEGORIES: MenuCategory[] = [
  'All',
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

const DIETARY_OPTIONS: DietaryTag[] = ['Vegetarian', 'Dairy-Free', 'Caffeine-Free'];

export function MenuCatalog({
  items,
  activeCategory,
  onCategoryChange,
  activeDietary,
  onToggleDietary,
  searchQuery,
  onSearchChange,
  onSelectItem,
  onQuickAdd,
}: MenuCatalogProps) {
  const hasFilters = activeCategory !== 'All' || activeDietary.length > 0 || searchQuery.trim() !== '';

  const resetFilters = () => {
    onCategoryChange('All');
    activeDietary.forEach((tag) => onToggleDietary(tag));
    onSearchChange('');
  };

  return (
    <section id="menu" className="py-14 lg:py-16 bg-[#F9F9F8]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E5E5E0]">
          <div>
            <p className="text-xs uppercase tracking-wider font-medium text-[#52525B]">
              Prepared to Order
            </p>
            <h2
              style={{textWrap: 'balance'}}
              className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-[#18181B]"
            >
              Today&apos;s Food, Fast Food &amp; Drink Menu
            </h2>
          </div>

          <p className="text-sm text-[#52525B] tabular-nums">
            Showing {items.length} {items.length === 1 ? 'selection' : 'selections'}
          </p>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Interactive Category Segmented Tabs */}
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex items-center gap-1.5 p-1 bg-[#F2F2EF] border border-[#E5E5E0] rounded-lg overflow-x-auto"
          >
            {CATEGORIES.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => onCategoryChange(category)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-white text-[#18181B] shadow-xs'
                      : 'text-[#52525B] hover:text-[#18181B]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search & Dietary Filters */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:flex-initial sm:w-56">
              <Search className="w-4 h-4 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search burgers, drinks..."
                aria-label="Search menu items"
                className="w-full h-10 pl-9 pr-8 text-sm bg-white border border-[#E5E5E0] rounded-lg text-[#18181B] placeholder:text-[#71717A] focus:outline-none focus:border-[#1B4332]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#71717A] hover:text-[#18181B] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="sr-only">Dietary filters</span>
              {DIETARY_OPTIONS.map((tag) => {
                const active = activeDietary.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onToggleDietary(tag)}
                    className={`h-10 px-3 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#1B4332] text-white border-[#1B4332]'
                        : 'bg-white text-[#52525B] border-[#E5E5E0] hover:border-[#A1A1AA] hover:text-[#18181B]'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {items.length === 0 ? (
          <div className="mt-10 py-16 px-6 bg-white border border-[#E5E5E0] rounded-xl text-center">
            <SlidersHorizontal className="w-6 h-6 text-[#71717A] mx-auto mb-3" />
            <h3 className="text-base font-semibold text-[#18181B]">No matching dishes or drinks</h3>
            <p className="mt-1 text-sm text-[#52525B]">
              Try removing a dietary filter or clearing your search term.
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 px-4 py-2 text-xs font-semibold text-white bg-[#1B4332] hover:bg-[#143325] rounded-lg transition-colors cursor-pointer"
              >
                Reset All Filters
              </button>
            )}
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {items.map((item) => {
              const soldOut = item.inStock === false;
              return (
                <article
                  key={item.id}
                  className={`group flex flex-col bg-white border border-[#E5E5E0] rounded-xl overflow-hidden transition-all duration-200 ${
                    soldOut ? 'opacity-75' : 'hover:-translate-y-0.5 hover:shadow-md'
                  }`}
                >
                  {/* 65-70% Imagery / Artwork Backdrop */}
                  <button
                    type="button"
                    disabled={soldOut}
                    onClick={() => onSelectItem(item)}
                    className="relative aspect-[4/3] w-full bg-[#F2F2EF] overflow-hidden text-left cursor-pointer disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1B4332]"
                  >
                    <ProductVisual
                      image={item.image}
                      artwork={item.artwork}
                      title={item.name}
                      category={item.category}
                      className="transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>

                  {/* Identical Card Metadata Order */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#52525B]">
                        <span className="uppercase tracking-wider font-medium">{item.category}</span>
                        {soldOut ? (
                          <span className="text-red-700 font-medium">Sold Out</span>
                        ) : (
                          item.featuredTag && (
                            <span className="text-[#1B4332] font-medium">{item.featuredTag}</span>
                          )
                        )}
                      </div>

                      <button
                        type="button"
                        disabled={soldOut}
                        onClick={() => onSelectItem(item)}
                        className="mt-1.5 text-left block w-full cursor-pointer disabled:cursor-not-allowed"
                      >
                        <h3 className="text-base font-semibold text-[#18181B] group-hover:text-[#1B4332] transition-colors">
                          {item.name}
                        </h3>
                      </button>

                      <p className="mt-1.5 text-sm text-[#52525B] leading-relaxed line-clamp-2">
                        {item.description}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs text-[#71717A] tabular-nums">
                        <span>{item.prepMinutes} min</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.calories} kcal</span>
                        {item.dietary.length > 0 && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{item.dietary[0]}</span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Aligned Price & Action Baseline */}
                    <div className="mt-5 pt-4 border-t border-[#F0F0EC] flex items-center justify-between gap-3">
                      <span className="text-[15px] font-semibold text-[#18181B] tabular-nums">
                        ${item.price.toFixed(2)}
                      </span>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={soldOut}
                          onClick={() => onSelectItem(item)}
                          className="px-3 py-2 text-xs font-medium text-[#52525B] hover:text-[#18181B] hover:bg-[#F2F2EF] disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
                        >
                          Customize
                        </button>
                        <button
                          type="button"
                          disabled={soldOut}
                          onClick={() => onQuickAdd(item)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#1B4332] hover:bg-[#143325] disabled:bg-[#A1A1AA] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332]"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>{soldOut ? 'Sold Out' : 'Add'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
