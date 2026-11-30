export function KitchenStory() {
  return (
    <section id="kitchen" className="py-16 bg-[#F2F2EF] border-t border-[#E5E5E0]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-wider font-medium text-[#52525B]">
              Kitchen &amp; Beverage Craft
            </p>
            <h2
              style={{textWrap: 'balance'}}
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#18181B]"
            >
              Milled grains, cold-pressed citrus, and zero shortcuts.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#52525B]">
              Every loaf begins as a 48-hour wild levain ferment baked on cast-iron hearths, while
              our drink bar juices whole yuzu, ginger root, and steeped botanicals each morning.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-6 bg-white border border-[#E5E5E0] rounded-xl">
              <p className="font-mono text-xs text-[#1B4332] font-medium">01. Regional Harvest</p>
              <h3 className="mt-2 text-base font-semibold text-[#18181B]">
                Direct Willamette Sourcing
              </h3>
              <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
                Pasture eggs, organic red fife wheat, and heirloom produce arrive daily from
                family-owned farms within 60 miles of our kitchen.
              </p>
            </div>

            <div className="p-6 bg-white border border-[#E5E5E0] rounded-xl">
              <p className="font-mono text-xs text-[#1B4332] font-medium">02. Bottle &amp; Espresso Bar</p>
              <h3 className="mt-2 text-base font-semibold text-[#18181B]">
                First-Harvest Matcha &amp; Shrubs
              </h3>
              <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
                Ceremonial Uji matcha whisked to order alongside small-batch fermented drinking
                shrubs, botanical tonics, and washed single-origin espresso.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
