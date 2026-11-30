import {Minus, Plus, X} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {AddonItem, MenuItem, OptionChoice} from '../types/store';
import {ProductVisual} from './EditorialArtwork';

interface ProductModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (payload: {
    menuItem: MenuItem;
    quantity: number;
    selectedOptions: Record<string, OptionChoice>;
    selectedAddons: AddonItem[];
    notes: string;
    unitPrice: number;
  }) => void;
}

export function ProductModal({item, onClose, onAddToCart}: ProductModalProps) {
  const [selectedOptions, setSelectedOptions] = useState<Record<string, OptionChoice>>({});
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!item) return;
    const defaults: Record<string, OptionChoice> = {};
    item.optionGroups.forEach((group) => {
      if (group.choices.length > 0) {
        defaults[group.id] = group.choices[0];
      }
    });
    setSelectedOptions(defaults);
    setSelectedAddonIds([]);
    setNotes('');
    setQuantity(1);
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  const selectedAddons = useMemo(() => {
    if (!item) return [];
    return item.addons.filter((a) => selectedAddonIds.includes(a.id));
  }, [item, selectedAddonIds]);

  const unitPrice = useMemo(() => {
    if (!item) return 0;
    const optionsTotal = Object.values(selectedOptions).reduce(
      (sum, choice) => sum + choice.priceDelta,
      0,
    );
    const addonsTotal = selectedAddons.reduce((sum, addon) => sum + addon.price, 0);
    return item.price + optionsTotal + addonsTotal;
  }, [item, selectedOptions, selectedAddons]);

  if (!item) return null;

  const toggleAddon = (addonId: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId],
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddToCart({
      menuItem: item,
      quantity,
      selectedOptions,
      selectedAddons,
      notes: notes.trim(),
      unitPrice,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/45 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[90vh] bg-white border border-[#E5E5E0] rounded-xl overflow-hidden shadow-xl flex flex-col lg:grid lg:grid-cols-12"
      >
        {/* Left Column: Imagery & Ingredient Specs */}
        <div className="lg:col-span-5 bg-[#F9F9F8] border-b lg:border-b-0 lg:border-r border-[#E5E5E0] p-6 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="aspect-[4/3] w-full rounded-lg overflow-hidden bg-[#F2F2EF] border border-[#E5E5E0]">
              <ProductVisual
                image={item.image}
                artwork={item.artwork}
                title={item.name}
                category={item.category}
              />
            </div>

            <div className="mt-5">
              <p className="text-xs uppercase tracking-wider font-medium text-[#52525B]">
                Key Ingredients
              </p>
              <p className="mt-2 text-sm text-[#18181B] leading-relaxed">
                {item.ingredients.join(' · ')}
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E5E5E0] flex flex-wrap items-center gap-2 text-xs text-[#52525B] tabular-nums">
            <span>Ready in {item.prepMinutes} min</span>
            <span aria-hidden="true">·</span>
            <span>{item.calories} kcal</span>
            {item.dietary.length > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span>{item.dietary.join(' · ')}</span>
              </>
            )}
          </div>
        </div>

        {/* Right Column: Contiguous Purchase Module */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 flex flex-col max-h-[60vh] lg:max-h-[90vh]">
          <div className="px-6 pt-6 pb-4 border-b border-[#E5E5E0] flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-wider font-medium text-[#52525B]">
                {item.category}
              </p>
              <h2
                id="pdp-title"
                className="mt-1 font-display text-2xl font-semibold text-[#18181B]"
              >
                {item.name}
              </h2>
              <p className="mt-1.5 text-sm text-[#52525B] leading-relaxed">
                {item.longDescription}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close item details"
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#E5E5E0] text-[#52525B] hover:text-[#18181B] hover:bg-[#F2F2EF] transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Scrollable Customization Options */}
          <div className="px-6 py-5 overflow-y-auto flex-1 space-y-6">
            {item.optionGroups.map((group) => (
              <fieldset key={group.id}>
                <legend className="text-sm font-semibold text-[#18181B] flex items-center justify-between w-full mb-2.5">
                  <span>{group.title}</span>
                  <span className="text-xs font-normal text-[#71717A]">Required</span>
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {group.choices.map((choice) => {
                    const isChecked = selectedOptions[group.id]?.id === choice.id;
                    return (
                      <label
                        key={choice.id}
                        className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg border text-sm cursor-pointer transition-colors ${
                          isChecked
                            ? 'border-[#1B4332] bg-[#1B4332]/5 text-[#18181B] font-medium'
                            : 'border-[#E5E5E0] bg-white text-[#52525B] hover:border-[#A1A1AA]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <input
                            type="radio"
                            name={group.id}
                            checked={isChecked}
                            onChange={() =>
                              setSelectedOptions((prev) => ({...prev, [group.id]: choice}))
                            }
                            className="accent-[#1B4332]"
                          />
                          <span>{choice.label}</span>
                        </span>
                        {choice.priceDelta > 0 && (
                          <span className="text-xs text-[#52525B] tabular-nums">
                            +${choice.priceDelta.toFixed(2)}
                          </span>
                        )}
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            ))}

            {item.addons.length > 0 && (
              <fieldset>
                <legend className="text-sm font-semibold text-[#18181B] mb-2.5">
                  Optional Add-ons
                </legend>
                <div className="space-y-2">
                  {item.addons.map((addon) => {
                    const checked = selectedAddonIds.includes(addon.id);
                    return (
                      <label
                        key={addon.id}
                        className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border text-sm cursor-pointer transition-colors ${
                          checked
                            ? 'border-[#1B4332] bg-[#1B4332]/5 text-[#18181B] font-medium'
                            : 'border-[#E5E5E0] bg-white text-[#52525B] hover:border-[#A1A1AA]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleAddon(addon.id)}
                            className="accent-[#1B4332] rounded"
                          />
                          <span>{addon.label}</span>
                        </span>
                        <span className="text-xs text-[#52525B] tabular-nums">
                          +${addon.price.toFixed(2)}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            )}

            <div>
              <label htmlFor="kitchen-notes" className="block text-sm font-semibold text-[#18181B] mb-2">
                Kitchen &amp; Drink Notes
              </label>
              <textarea
                id="kitchen-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Light ice, dressing on the side, extra napkins"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E5E0] rounded-lg text-[#18181B] placeholder:text-[#71717A] focus:outline-none focus:border-[#1B4332]"
              />
            </div>
          </div>

          {/* Sticky Bottom Purchase Bar */}
          <div className="px-6 py-4 bg-[#F9F9F8] border-t border-[#E5E5E0] flex items-center justify-between gap-4">
            <div className="inline-flex items-center border border-[#E5E5E0] bg-white rounded-lg">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-10 h-10 inline-flex items-center justify-center text-[#18181B] hover:bg-[#F2F2EF] rounded-l-lg transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center text-sm font-semibold text-[#18181B] tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                aria-label="Increase quantity"
                className="w-10 h-10 inline-flex items-center justify-center text-[#18181B] hover:bg-[#F2F2EF] rounded-r-lg transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="submit"
              className="flex-1 h-11 px-5 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#143325] rounded-lg transition-colors flex items-center justify-center gap-2 tabular-nums cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1B4332]"
            >
              <span>Add to Bag</span>
              <span aria-hidden="true">·</span>
              <span>${(unitPrice * quantity).toFixed(2)}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
