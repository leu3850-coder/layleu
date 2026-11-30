import {AddonItem, MenuItem, OptionGroup, StoreSettings} from '../types/store';

export const DEFAULT_STORE_SETTINGS: StoreSettings = {
  storeOpen: true,
  freeDeliveryThreshold: 35,
  baseDeliveryFee: 4.5,
  promoCode: 'ALDER10',
  promoDiscountPercent: 10,
  announcementText:
    'Now serving Western Steaks, Fish & Chips, Fresh Salads, Pumpkin & Tomato Soups, Boba & Craft Drinks.',
};

const POSTER_EXTRAS: AddonItem[] = [
  {id: 'extra-espresso-shot', label: 'Espresso Shot', price: 0.75},
  {id: 'extra-syrup', label: 'Flavored Syrup', price: 0.75},
  {id: 'extra-black-pearl', label: 'Black Pearl (Boba)', price: 0.75},
  {id: 'extra-jelly', label: 'Brown Sugar Jelly', price: 0.75},
  {id: 'extra-whipped-cream', label: 'Whipped Cream', price: 0.75},
];

const BOBA_BEAR_OPTION: OptionGroup = {
  id: 'topper',
  title: 'Cup Presentation',
  required: true,
  choices: [
    {id: 'standard', label: 'Standard Cup', priceDelta: 0},
    {id: 'teddy-bear', label: 'With Teddy Bear Topper', priceDelta: 1.25},
  ],
};

const SODA_BEAR_OPTION: OptionGroup = {
  id: 'topper',
  title: 'Cup Presentation',
  required: true,
  choices: [
    {id: 'standard', label: 'Standard Cup', priceDelta: 0},
    {id: 'pink-bear', label: 'With Pink Bear Topper', priceDelta: 1.25},
  ],
};

const SWEETNESS_OPTION: OptionGroup = {
  id: 'sweetness',
  title: 'Sweetness Level',
  required: true,
  choices: [
    {id: 'normal-100', label: 'Regular (100%)', priceDelta: 0},
    {id: 'less-50', label: 'Less Sweet (50%)', priceDelta: 0},
    {id: 'light-25', label: 'Light Sweet (25%)', priceDelta: 0},
  ],
};

const SALAD_DRESSING_OPTION: OptionGroup = {
  id: 'dressing',
  title: 'Dressing Choice',
  required: true,
  choices: [
    {id: 'roasted-sesame', label: 'Creamy Roasted Sesame', priceDelta: 0},
    {id: 'caesar-garlic', label: 'Classic Herb Caesar', priceDelta: 0},
    {id: 'honey-mustard', label: 'Honey Dijon Vinaigrette', priceDelta: 0},
    {id: 'lemon-olive', label: 'Lemon & Olive Oil', priceDelta: 0},
  ],
};

const SALAD_ADDONS: AddonItem[] = [
  {id: 'extra-avocado', label: 'Extra Sliced Avocado', price: 1.5},
  {id: 'extra-egg', label: 'Extra Boiled Egg', price: 0.75},
  {id: 'garlic-bread', label: 'Side Toasted Garlic Bread (2 pcs)', price: 1.5},
];

const STEAK_DONENESS_OPTION: OptionGroup = {
  id: 'doneness',
  title: 'Steak Cook',
  required: true,
  choices: [
    {id: 'medium', label: 'Medium (Juicy Pink)', priceDelta: 0},
    {id: 'medium-well', label: 'Medium Well', priceDelta: 0},
    {id: 'well-done', label: 'Well Done', priceDelta: 0},
  ],
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'dual-broth-hotpot',
    name: 'Dual-Broth Mala & Herbal Hot Pot',
    category: 'Hot Pot',
    price: 46.0,
    description:
      'Divided Sichuan mala chili & herbal bone broths with marbled ribeye, wild shrimp, bok choy, enoki mushrooms, tofu, and sesame dipping sauce.',
    longDescription:
      'A complete ready-to-simmer Hot Pot feast packaged for your table. Features two rich house-simmered broths (numbing Sichuan mala chili & nourishing goji-jujube mushroom broth) alongside shaved marbled beef, wild shrimp, baby bok choy, enoki & shiitake mushrooms, silky tofu, glass noodles, and toasted sesame-garlic dipping sauce.',
    image: '/src/assets/images/hotpot_dual_broth_1796022198390.jpg',
    prepMinutes: 18,
    calories: 1850,
    dietary: ['Dairy-Free', 'Caffeine-Free'],
    ingredients: [
      'Sichuan Mala & Herbal Broths',
      'Shaved Marbled Ribeye',
      'Wild White Shrimp',
      'Enoki & Shiitake Mushrooms',
      'Baby Bok Choy & Silky Tofu',
      'Sesame Garlic Dipping Sauce',
    ],
    featuredTag: 'Table Feast',
    inStock: true,
    optionGroups: [
      {
        id: 'pot-size',
        title: 'Pot Size',
        required: true,
        choices: [
          {id: 'table-2-3', label: 'Table Pot (Serves 2–3)', priceDelta: 0},
          {id: 'solo', label: 'Solo Mini Pot (Serves 1)', priceDelta: -22.0},
          {id: 'feast-4-5', label: 'Grand Feast Pot (Serves 4–5)', priceDelta: 24.0},
        ],
      },
      {
        id: 'broth-pair',
        title: 'Broth Pairing',
        required: true,
        choices: [
          {id: 'mala-herbal', label: 'Sichuan Mala + Herbal Mushroom', priceDelta: 0},
          {id: 'kimchi-bone', label: 'Korean Kimchi + Pork Bone Broth', priceDelta: 0},
          {id: 'khmer-lemongrass', label: 'Khmer Lemongrass + Clear Herbal', priceDelta: 0},
        ],
      },
    ],
    addons: [
      {id: 'extra-wagyu', label: 'Extra Shaved Marbled Beef (200g)', price: 11.0},
      {id: 'shrimp-paste', label: 'Handmade Tobiko Shrimp Paste', price: 7.5},
      {id: 'hand-pulled-noodles', label: 'Extra Hand-Pulled Noodles & Udon', price: 4.5},
      {id: 'veggie-platter', label: 'Extra Greens & Enoki Platter', price: 6.0},
    ],
  },
  {
    id: 'chinese-wonton-soup',
    name: 'Cantonese Shrimp Wonton Soup',
    category: 'Soup & Noodles',
    price: 15.75,
    description:
      'Chinese classic: hand-folded whole shrimp & pork wontons, springy egg noodles, crisp choy sum greens, and yellow chives in clear golden broth.',
    longDescription:
      'Authentic Cantonese-style wonton soup simmered with roasted flounder, ginger, and pork bones for a clean, deeply savory golden broth. Filled with six plump handmade shrimp wontons, tender choy sum, and scallions.',
    image: '/src/assets/images/soup_chinese_wonton_1796022196818.jpg',
    prepMinutes: 11,
    calories: 520,
    dietary: ['Dairy-Free', 'Caffeine-Free'],
    ingredients: [
      'Hand-Folded Shrimp Wontons',
      'Cantonese Golden Broth',
      'Choy Sum Greens',
      'Egg Noodles',
      'Scallions & White Pepper',
    ],
    featuredTag: 'Chinese Soup',
    inStock: true,
    optionGroups: [
      {
        id: 'noodle-opt',
        title: 'Noodle Option',
        required: true,
        choices: [
          {id: 'with-egg-noodles', label: 'With Springy Egg Noodles', priceDelta: 0},
          {id: 'wonton-only', label: 'Extra Wontons (No Noodles)', priceDelta: 1.5},
        ],
      },
    ],
    addons: [
      {id: 'extra-wontons', label: '4 Extra Shrimp Wontons', price: 5.0},
      {id: 'chili-oil', label: 'House Chiu Chow Chili Oil', price: 0.75},
    ],
  },
  {
    id: 'korean-kimchi-jjigae',
    name: 'Korean Kimchi & Soft Tofu Jjigae',
    category: 'Soup & Noodles',
    price: 16.0,
    description:
      'Korean bubbling fermented kimchi stew with silky soft tofu, braised pork belly, enoki & shiitake mushrooms, and steamed short-grain rice.',
    longDescription:
      'Simmered to order in an earthen pot with aged Napa cabbage kimchi, gochugaru chili flakes, anchovy-kelp stock, tender pork belly slices, velvety sundubu tofu, and a side bowl of sesame-dusted rice.',
    image: '/src/assets/images/soup_korean_kimchi_jjigae_1796022196836.jpg',
    prepMinutes: 13,
    calories: 640,
    dietary: ['Dairy-Free', 'Caffeine-Free'],
    ingredients: [
      'Aged Napa Kimchi',
      'Silky Soft Tofu',
      'Braised Pork Belly',
      'Enoki & Shiitake',
      'Steamed Short-Grain Rice',
    ],
    featuredTag: 'Korean Soup',
    inStock: true,
    optionGroups: [
      {
        id: 'protein',
        title: 'Protein Choice',
        required: true,
        choices: [
          {id: 'pork-belly', label: 'Braised Pork Belly & Tofu', priceDelta: 0},
          {id: 'seafood', label: 'Wild Shrimp & Calamari', priceDelta: 2.0},
          {id: 'vegan-tofu', label: 'Mushroom & Double Tofu (Vegetarian)', priceDelta: 0},
        ],
      },
      {
        id: 'spice',
        title: 'Spice Level',
        required: true,
        choices: [
          {id: 'classic', label: 'Classic Korean Medium', priceDelta: 0},
          {id: 'mild', label: 'Mild & Savory', priceDelta: 0},
          {id: 'extra-spicy', label: 'Extra Gochugaru Heat', priceDelta: 0.5},
        ],
      },
    ],
    addons: [
      {id: 'ramen-noodle', label: 'Add Ramyun Noodle Cake', price: 2.5},
      {id: 'extra-rice', label: 'Extra Steamed Rice Bowl', price: 2.5},
      {id: 'raw-egg', label: 'Pasture Egg Drop', price: 1.75},
    ],
  },
  {
    id: 'khmer-samlor-machu',
    name: 'Khmer Samlor Machu Kreung',
    category: 'Soup & Noodles',
    price: 16.5,
    description:
      'Cambodian aromatic sour lemongrass & turmeric kroeung soup with braised beef, morning glory, pineapple, fresh culantro, and jasmine rice.',
    longDescription:
      'Traditional Khmer comfort soup pounded from fresh lemongrass, galangal, kaffir lime leaf, and turmeric kroeung paste simmered with tender beef brisket, crisp water spinach, sweet pineapple, tamarind brightness, and fragrant jasmine rice.',
    image: '/src/assets/images/soup_khmer_samlor_machu_1796022196794.jpg',
    prepMinutes: 14,
    calories: 590,
    dietary: ['Dairy-Free', 'Caffeine-Free'],
    ingredients: [
      'Fresh Khmer Kroeung Paste',
      'Braised Beef Brisket',
      'Morning Glory & Pineapple',
      'Tamarind & Lime',
      'Steamed Jasmine Rice',
    ],
    featuredTag: 'Khmer Soup',
    inStock: true,
    optionGroups: [
      {
        id: 'protein',
        title: 'Protein Choice',
        required: true,
        choices: [
          {id: 'beef', label: 'Tender Braised Beef', priceDelta: 0},
          {id: 'pork-rib', label: 'Simmered Pork Spareribs', priceDelta: 0},
          {id: 'catfish', label: 'Wild White Fish Fillet', priceDelta: 1.5},
        ],
      },
    ],
    addons: [
      {id: 'extra-rice', label: 'Extra Jasmine Rice', price: 2.5},
      {id: 'chili-fish-sauce', label: 'Tuk Trey Koh Kong Chili Dip', price: 0.75},
    ],
  },
  {
    id: 'kuy-teav-noodle-soup',
    name: 'Phnom Penh Kuy Teav',
    category: 'Soup & Noodles',
    price: 15.5,
    description:
      'Silky rice noodles in clear 12-hour simmered pork and dried-shrimp broth with tender sliced pork, poached shrimp, crispy garlic, chives, and lime.',
    longDescription:
      'Traditional Cambodian morning noodle soup built on a deeply aromatic, crystal-clear bone broth simmered with roasted garlic, white pepper, and dried shrimp. Served with fresh bean sprouts, garlic chives, cilantro, lime, and house chili crisp.',
    image: '/src/assets/images/food_kuy_teav_1796021995061.jpg',
    prepMinutes: 12,
    calories: 560,
    dietary: ['Dairy-Free', 'Caffeine-Free'],
    ingredients: [
      'Silky Rice Noodles',
      '12-Hr Pork & Shrimp Broth',
      'Sliced Pork',
      'Poached Shrimp',
      'Crispy Fried Garlic',
      'Garlic Chives & Lime',
    ],
    featuredTag: 'Chef Special',
    inStock: true,
    optionGroups: [
      {
        id: 'style',
        title: 'Serving Style',
        required: true,
        choices: [
          {id: 'soup', label: 'Classic Hot Broth (Kuy Teav)', priceDelta: 0},
          {id: 'dry', label: 'Dry-Style (Sauce Tossed + Broth Side)', priceDelta: 0.5},
        ],
      },
      {
        id: 'noodle',
        title: 'Rice Noodle Cut',
        required: true,
        choices: [
          {id: 'thin', label: 'Thin Silky Rice Noodles', priceDelta: 0},
          {id: 'wide', label: 'Wide Flat Rice Noodles', priceDelta: 0},
        ],
      },
    ],
    addons: [
      {id: 'extra-shrimp', label: 'Extra Poached Wild Shrimp', price: 3.5},
      {id: 'pork-belly', label: 'Braised Pork Belly', price: 3.5},
      {id: 'garlic-chili', label: 'Extra Crispy Garlic & Chili Oil', price: 0.75},
    ],
  },
  {
    id: 'soy-sesame-noodles',
    name: 'Soy-Sesame Hand-Pulled Noodles',
    category: 'Soup & Noodles',
    price: 14.0,
    description:
      'Bouncy hand-pulled wheat noodles tossed in aged black soy, toasted sesame oil, charred baby bok choy, roasted shiitake, and a six-minute egg.',
    longDescription:
      'Springy artisan wheat noodles glazed in savory dark soy, roasted garlic, and toasted white and black sesame seeds, crowned with wok-charred bok choy, meaty shiitake caps, scallions, and a jammy pasture egg.',
    image: '/src/assets/images/food_wok_noodles_1796021995207.jpg',
    prepMinutes: 11,
    calories: 610,
    dietary: ['Vegetarian', 'Dairy-Free', 'Caffeine-Free'],
    ingredients: [
      'Hand-Pulled Wheat Noodles',
      'Charred Bok Choy',
      'Roasted Shiitake',
      'Toasted Sesame',
      '6-Min Pasture Egg',
    ],
    featuredTag: 'Wok Tossed',
    inStock: true,
    optionGroups: [
      {
        id: 'heat',
        title: 'Spice Level',
        required: true,
        choices: [
          {id: 'mild', label: 'Savory Garlic Sesame (Mild)', priceDelta: 0},
          {id: 'chili-crisp', label: 'House Chili Crisp (Medium)', priceDelta: 0.5},
          {id: 'extra-hot', label: 'Extra Szechuan Chili', priceDelta: 0.75},
        ],
      },
      {
        id: 'temp',
        title: 'Temperature',
        required: true,
        choices: [
          {id: 'hot', label: 'Hot Wok-Tossed', priceDelta: 0},
          {id: 'chilled', label: 'Chilled Sesame Style', priceDelta: 0},
        ],
      },
    ],
    addons: [
      {id: 'grilled-chicken', label: 'Charred Herb Chicken', price: 4.5},
      {id: 'extra-egg', label: 'Extra 6-Min Pasture Egg', price: 2.0},
      {id: 'extra-shiitake', label: 'Extra Roasted Shiitake', price: 2.5},
    ],
  },
  {
    id: 'roasted-tomato-basil-soup',
    name: 'Roasted Heirloom Tomato & Basil Soup',
    category: 'Soup & Noodles',
    price: 11.5,
    description:
      'Slow-roasted heirloom tomatoes, sweet garden basil, and cold-pressed olive oil served with charred house sourdough toast.',
    longDescription:
      'Blistered early-girl and heirloom tomatoes simmered with caramelized garlic, sweet basil leaves, and extra-virgin olive oil until velvety. Accompanied by thick-cut olive-oil grilled country sourdough.',
    image: '/src/assets/images/food_artisan_soup_1796021994334.jpg',
    prepMinutes: 7,
    calories: 410,
    dietary: ['Vegetarian', 'Dairy-Free', 'Caffeine-Free'],
    ingredients: ['Heirloom Tomatoes', 'Sweet Basil', 'Roasted Garlic', 'Extra-Virgin Olive Oil', 'Grilled Sourdough'],
    featuredTag: 'Warm Bowl',
    inStock: true,
    optionGroups: [
      {
        id: 'size',
        title: 'Bowl Size',
        required: true,
        choices: [
          {id: 'cup', label: '12 oz Cup + 1 Sourdough Slice', priceDelta: 0},
          {id: 'bowl', label: '16 oz Bowl + 2 Sourdough Slices', priceDelta: 3.0},
        ],
      },
    ],
    addons: [
      {id: 'cheddar-toastie', label: 'Half Aged Cheddar Grilled Cheese', price: 5.0},
      {id: 'burrata', label: 'Fresh Cream Burrata Heart', price: 3.5},
    ],
  },
  {
    id: 'sourdough-club-sandwich',
    name: 'Sourdough Turkey Club Sandwich',
    category: 'Sandwiches',
    price: 15.25,
    description:
      'Herb-roasted turkey breast, crisp applewood bacon, heirloom tomato, butter lettuce, and whole-grain mustard aioli on toasted levain.',
    longDescription:
      'Thick-cut 48-hour country sourdough toasted golden in clarified butter and stacked high with house-roasted turkey breast, smoky bacon strips, vine-ripened tomato, crisp greens, and grainy Dijon aioli.',
    image: '/src/assets/images/food_club_sandwich_1796021993978.jpg',
    prepMinutes: 10,
    calories: 690,
    dietary: ['Dairy-Free', 'Caffeine-Free'],
    ingredients: ['48-Hr Country Sourdough', 'Roasted Turkey', 'Applewood Bacon', 'Heirloom Tomato', 'Whole-Grain Aioli'],
    featuredTag: 'Deli Classic',
    inStock: true,
    optionGroups: [
      {
        id: 'bread',
        title: 'Bread Choice',
        required: true,
        choices: [
          {id: 'sourdough', label: '48-Hr Country Sourdough', priceDelta: 0},
          {id: 'brioche', label: 'Toasted Milk Brioche', priceDelta: 0},
        ],
      },
      {
        id: 'side',
        title: 'Side Pairing',
        required: true,
        choices: [
          {id: 'pickle', label: 'House Dill Pickle Spear', priceDelta: 0},
          {id: 'fries', label: 'Add Hand-Cut Herb Fries', priceDelta: 4.5},
        ],
      },
    ],
    addons: [
      {id: 'avocado', label: 'Sliced Hass Avocado', price: 2.5},
      {id: 'aged-cheddar', label: 'Aged White Cheddar', price: 1.75},
    ],
  },
  {
    id: 'brioche-cheddar-melt',
    name: 'Brioche Cheddar & Shallot Melt',
    category: 'Sandwiches',
    price: 14.5,
    description:
      'Soft-scrambled pasture eggs, 18-month white cheddar, caramelized shallots, and tarragon aioli on griddled house brioche.',
    longDescription:
      'Griddled thick-cut butter brioche layered with silky pasture-raised eggs, aged sharp white cheddar, slow-cooked balsamic shallots, and house tarragon herb aioli.',
    image: '/src/assets/images/food_brioche_sandwich_1796021159735.jpg',
    prepMinutes: 12,
    calories: 620,
    dietary: ['Vegetarian', 'Caffeine-Free'],
    ingredients: ['House Brioche', 'Pasture Eggs', 'Aged White Cheddar', 'Shallots', 'Tarragon Aioli'],
    featuredTag: 'House Favorite',
    inStock: true,
    optionGroups: [
      {
        id: 'bread',
        title: 'Bread Choice',
        required: true,
        choices: [
          {id: 'brioche', label: 'Toasted Milk Brioche', priceDelta: 0},
          {id: 'sourdough', label: '48-Hr Country Sourdough', priceDelta: 0},
          {id: 'gluten-free', label: 'Seeded Buckwheat Loaf', priceDelta: 2.0},
        ],
      },
      {
        id: 'heat',
        title: 'Finish',
        required: true,
        choices: [
          {id: 'classic', label: 'Classic Herb Aioli', priceDelta: 0},
          {id: 'chili-crisp', label: 'Calabrian Chili Crisp', priceDelta: 0.75},
        ],
      },
    ],
    addons: [
      {id: 'avocado', label: 'Sliced Hass Avocado', price: 2.5},
      {id: 'smoked-bacon', label: 'Applewood Bacon', price: 3.5},
      {id: 'extra-cheddar', label: 'Double Aged Cheddar', price: 2.0},
    ],
  },
  {
    id: 'double-smash-burger',
    name: 'Double Dry-Aged Smash Burger',
    category: 'Fast Food',
    price: 15.5,
    description:
      'Two lacy-edged dry-aged beef patties, melted aged cheddar, caramelized onions, dill pickles, and house burger sauce on a toasted potato bun.',
    longDescription:
      'Seared to order on a blazing cast-iron flat top for crisp caramelized edges and a juicy center. Layered with double American-style aged cheddar, house brined dill pickles, griddled sweet onions, and tangy herb sauce.',
    image: '/src/assets/images/fastfood_smash_burger_1796021572282.jpg',
    prepMinutes: 10,
    calories: 790,
    dietary: ['Caffeine-Free'],
    ingredients: ['Dry-Aged Chuck & Brisket', 'Potato Bun', 'Aged Cheddar', 'Dill Pickles', 'House Sauce'],
    featuredTag: 'Grill Favorite',
    inStock: true,
    optionGroups: [
      {
        id: 'patty',
        title: 'Patty Style',
        required: true,
        choices: [
          {id: 'double-beef', label: 'Double Beef (Standard)', priceDelta: 0},
          {id: 'triple-beef', label: 'Triple Stack Beef', priceDelta: 3.75},
          {id: 'single-beef', label: 'Single Patty', priceDelta: -2.5},
        ],
      },
      {
        id: 'combo',
        title: 'Make It a Combo',
        required: true,
        choices: [
          {id: 'sandwich-only', label: 'Burger Only', priceDelta: 0},
          {id: 'with-fries', label: 'Add Hand-Cut Fries', priceDelta: 4.5},
          {id: 'fries-drink', label: 'Fries + Yuzu Spritz', priceDelta: 8.5},
        ],
      },
    ],
    addons: [
      {id: 'smoked-bacon', label: 'Thick-Cut Smoked Bacon', price: 3.25},
      {id: 'jalapeno', label: 'Pickled Fresno Chiles', price: 1.0},
      {id: 'fried-egg', label: 'Crispy-Edge Pasture Egg', price: 2.25},
    ],
  },
  {
    id: 'crispy-chicken-sando',
    name: 'Crispy Buttermilk Chicken Sando',
    category: 'Fast Food',
    price: 14.75,
    description:
      'Brined 24-hour buttermilk fried chicken thigh, crunchy herb slaw, bread-and-butter pickles, and hot honey mayo on warm brioche.',
    longDescription:
      'Juicy boneless chicken thigh marinated in cultured buttermilk and warm spices, dredged to order for an airy crunch, and finished with shredded cabbage slaw, sweet pickles, and chili-infused wildflower honey.',
    image: '/src/assets/images/fastfood_crispy_chicken_1796021573210.jpg',
    prepMinutes: 11,
    calories: 740,
    dietary: ['Caffeine-Free'],
    ingredients: ['Buttermilk Chicken Thigh', 'Toasted Brioche', 'Cabbage Slaw', 'Hot Honey Mayo', 'Pickles'],
    featuredTag: 'Crispy & Hot',
    inStock: true,
    optionGroups: [
      {
        id: 'spice',
        title: 'Spice Level',
        required: true,
        choices: [
          {id: 'classic', label: 'Classic Savory', priceDelta: 0},
          {id: 'hot-honey', label: 'Calabrian Hot Honey', priceDelta: 0.5},
          {id: 'nashville', label: 'Extra Spicy Dry Rub', priceDelta: 0.75},
        ],
      },
      {
        id: 'combo',
        title: 'Make It a Combo',
        required: true,
        choices: [
          {id: 'sando-only', label: 'Sandwich Only', priceDelta: 0},
          {id: 'with-fries', label: 'Add Hand-Cut Fries', priceDelta: 4.5},
        ],
      },
    ],
    addons: [
      {id: 'cheddar-slice', label: 'Melted Aged Cheddar', price: 1.75},
      {id: 'extra-sauce', label: 'Extra Hot Honey Mayo Dip', price: 1.0},
    ],
  },
  {
    id: 'herb-sea-salt-fries',
    name: 'Sea Salt & Herb Hand-Cut Fries',
    category: 'Fast Food',
    price: 6.5,
    description:
      'Twice-fried Kennebec potato fries tossed in flaky Maldon sea salt and fresh parsley with roasted garlic aioli and house ketchup.',
    longDescription:
      'Hand-cut Pacific Northwest Kennebec potatoes blanched and double-fried to a golden crisp exterior and fluffy center. Served hot with two house dipping ramekins.',
    image: '/src/assets/images/fastfood_truffle_fries_1796021572912.jpg',
    prepMinutes: 7,
    calories: 460,
    dietary: ['Vegetarian', 'Dairy-Free', 'Caffeine-Free'],
    ingredients: ['Kennebec Potatoes', 'Flaky Sea Salt', 'Flat-Leaf Parsley', 'Garlic Aioli', 'House Ketchup'],
    featuredTag: 'Crispy Side',
    inStock: true,
    optionGroups: [
      {
        id: 'size',
        title: 'Portion Size',
        required: true,
        choices: [
          {id: 'regular', label: 'Regular Basket', priceDelta: 0},
          {id: 'shareable', label: 'Large Shareable', priceDelta: 3.0},
        ],
      },
      {
        id: 'seasoning',
        title: 'Seasoning',
        required: true,
        choices: [
          {id: 'sea-salt', label: 'Sea Salt & Herbs', priceDelta: 0},
          {id: 'truffle-parm', label: 'Black Truffle & Parmesan', priceDelta: 2.25},
        ],
      },
    ],
    addons: [
      {id: 'extra-aioli', label: 'Extra Roasted Garlic Aioli', price: 1.25},
      {id: 'cheese-sauce', label: 'Warm Aged Cheddar Fondue', price: 2.5},
    ],
  },
  {
    id: 'miso-salmon-bowl',
    name: 'Seared Miso Salmon Grain Bowl',
    category: 'Kitchen Plates',
    price: 19.5,
    description:
      'Wild king salmon glazed in white miso over warm farro and wild rice, avocado, watermelon radish, and soft-boiled egg.',
    longDescription:
      'Cast-iron seared wild salmon finished with caramelized sweet white miso glaze over heritage farro, toasted black sesame, crisp watermelon radish, Hass avocado, and a six-minute pasture egg.',
    image: '/src/assets/images/food_harvest_bowl_1796021161335.jpg',
    prepMinutes: 16,
    calories: 680,
    dietary: ['Dairy-Free', 'Caffeine-Free'],
    ingredients: ['Wild Salmon', 'Heritage Farro', 'White Miso', 'Avocado', 'Watermelon Radish', 'Soft Egg'],
    featuredTag: 'Seasonal Plate',
    inStock: true,
    optionGroups: [
      {
        id: 'base',
        title: 'Grain Base',
        required: true,
        choices: [
          {id: 'farro', label: 'Warm Farro & Wild Rice', priceDelta: 0},
          {id: 'greens', label: 'Little Gem & Quinoa', priceDelta: 0},
        ],
      },
      {
        id: 'dressing',
        title: 'Dressing',
        required: true,
        choices: [
          {id: 'yuzu-tamari', label: 'Yuzu Tamari Vinaigrette', priceDelta: 0},
          {id: 'ginger-sesame', label: 'Toasted Sesame Ginger', priceDelta: 0},
        ],
      },
    ],
    addons: [
      {id: 'extra-salmon', label: 'Extra Seared Salmon Portion', price: 7.0},
      {id: 'extra-egg', label: 'Extra 6-Min Egg', price: 2.0},
      {id: 'pickled-ginger', label: 'House Pickled Ginger & Nori', price: 1.5},
    ],
  },
  {
    id: 'alder-tasting-box',
    name: 'Table Pairing Box (Serves 2)',
    category: 'Kitchen Plates',
    price: 34.0,
    description:
      'Two Brioche Cheddar Melts, two Cardamom Pastries, and your choice of two Craft Drinks packed in a carry crate.',
    longDescription:
      'Built for morning meetings, park picnics, or weekend brunch at home. Includes two signature savory sandwiches, two fresh morning pastries, and two iced or bottled craft drinks.',
    artwork: 'tasting-box',
    prepMinutes: 18,
    calories: 1980,
    dietary: ['Vegetarian'],
    ingredients: ['2× Brioche Melts', '2× Morning Pastries', '2× Craft Beverages'],
    featuredTag: 'Bundle Value',
    inStock: true,
    optionGroups: [
      {
        id: 'drink-pair',
        title: 'Included Drink Pairing',
        required: true,
        choices: [
          {id: 'matcha-yuzu', label: '1 Iced Matcha + 1 Yuzu Spritz', priceDelta: 0},
          {id: 'two-espresso', label: '2 Blood Orange Espresso Tonics', priceDelta: 0},
          {id: 'two-yuzu', label: '2 Yuzu Rosemary Spritzes', priceDelta: 0},
        ],
      },
    ],
    addons: [
      {id: 'add-loaf', label: 'Add Half Country Sourdough Loaf', price: 5.5},
      {id: 'extra-sauce', label: 'Extra Jar of Tarragon Aioli', price: 2.5},
    ],
  },
  {
    id: 'cardamom-pistachio-pastry',
    name: 'Cardamom & Pistachio Pastry Duo',
    category: 'Bakery',
    price: 8.5,
    description:
      'Laminated 72-hour cultured butter dough: one freshly ground green cardamom morning bun and one roasted pistachio croissant.',
    longDescription:
      'Baked fresh at 6:30 AM daily using French cultured butter and organic stone-milled pastry flour. Includes one spiced green cardamom knot dusted in raw turbinado and one twice-baked pistachio croissant.',
    image: '/src/assets/images/food_cardamom_pastry_1796021160322.jpg',
    prepMinutes: 5,
    calories: 540,
    dietary: ['Vegetarian', 'Caffeine-Free'],
    ingredients: ['Cultured Butter', 'Green Cardamom', 'Roasted Pistachio', 'Turbinado Sugar'],
    featuredTag: 'Baked Fresh',
    inStock: true,
    optionGroups: [
      {
        id: 'serving',
        title: 'Preparation',
        required: true,
        choices: [
          {id: 'warmed', label: 'Oven Warmed', priceDelta: 0},
          {id: 'room-temp', label: 'Room Temperature (Boxed)', priceDelta: 0},
        ],
      },
    ],
    addons: [
      {id: 'cultured-butter', label: 'Whipped Sea Salt Butter', price: 1.5},
      {id: 'plum-jam', label: 'House Damson Plum Jam', price: 2.0},
    ],
  },
  {
    id: 'country-levain-loaf',
    name: '48-Hour Country Levain Loaf',
    category: 'Bakery',
    price: 10.5,
    description:
      'Stone-milled red fife and organic bread flour fermented for 48 hours, baked in cast-iron hearths for a blistered crust.',
    longDescription:
      'Our signature naturally leavened sourdough boule. Deep caramel crust, open custardy crumb, and balanced lactic tang. Ideal for slicing at home.',
    artwork: 'country-levain',
    prepMinutes: 5,
    calories: 1420,
    dietary: ['Vegetarian', 'Dairy-Free', 'Caffeine-Free'],
    ingredients: ['Organic Bread Flour', 'Stone-Milled Red Fife', 'Sea Salt', 'Wild Levain Culture'],
    inStock: true,
    optionGroups: [
      {
        id: 'slicing',
        title: 'Slicing',
        required: true,
        choices: [
          {id: 'whole', label: 'Whole Uncut Loaf', priceDelta: 0},
          {id: 'sliced', label: 'Thick-Sliced (12 Slices)', priceDelta: 0},
        ],
      },
    ],
    addons: [
      {id: 'cultured-butter-tub', label: '4 oz Cultured Sea Salt Butter', price: 4.5},
      {id: 'olive-oil', label: '2 oz Rosemary Finishing Oil', price: 3.0},
    ],
  },
  {
    id: 'ceremonial-oat-matcha',
    name: 'Ceremonial Iced Oat Matcha',
    category: 'Coffee & Matcha',
    price: 6.75,
    description:
      'First-harvest Uji ceremonial matcha whisked to order with bamboo chasen over cold-steamed barista oat milk and clear ice.',
    longDescription:
      'Single-cultivar Uji matcha stone-ground in Kyoto, hand-whisked with filtered spring water at 170°F and poured over chilled creamy oat milk.',
    image: '/src/assets/images/drink_yuzu_matcha_1796021161063.jpg',
    prepMinutes: 4,
    calories: 140,
    dietary: ['Vegetarian', 'Dairy-Free'],
    ingredients: ['Uji Ceremonial Matcha', 'Barista Oat Milk', 'Filtered Ice'],
    featuredTag: 'First Harvest',
    inStock: true,
    optionGroups: [
      {
        id: 'size',
        title: 'Size',
        required: true,
        choices: [
          {id: '12oz', label: '12 oz Regular', priceDelta: 0},
          {id: '16oz', label: '16 oz Large', priceDelta: 1.25},
        ],
      },
      {
        id: 'milk',
        title: 'Milk Choice',
        required: true,
        choices: [
          {id: 'oat', label: 'Barista Oat Milk', priceDelta: 0},
          {id: 'whole', label: 'Grass-Fed Whole Milk', priceDelta: 0},
          {id: 'almond', label: 'House Almond Milk', priceDelta: 0.5},
        ],
      },
      {
        id: 'sweetness',
        title: 'Sweetness',
        required: true,
        choices: [
          {id: 'unsweetened', label: 'Unsweetened', priceDelta: 0},
          {id: 'vanilla-bean', label: 'Light Madagascar Vanilla', priceDelta: 0.75},
          {id: 'yuzu-honey', label: 'Wildflower Honey', priceDelta: 0.75},
        ],
      },
    ],
    addons: [
      {id: 'double-matcha', label: 'Extra 2g Matcha Whisk', price: 2.0},
      {id: 'cold-foam', label: 'Salted Oat Cream Cap', price: 1.25},
    ],
  },
  {
    id: 'blood-orange-espresso-tonic',
    name: 'Blood Orange Espresso Tonic',
    category: 'Coffee & Matcha',
    price: 6.5,
    description:
      'Double ristretto of washed Ethiopian single-origin espresso floated over botanical quinine tonic and expressed blood orange peel.',
    longDescription:
      'Crisp, effervescent, and bright. Our house-pulled single-origin espresso meets dry cinchona bark tonic water, fresh thyme, and aromatic Sicilian blood orange oil.',
    image: '/src/assets/images/drink_espresso_tonic_1796021161307.jpg',
    prepMinutes: 4,
    calories: 65,
    dietary: ['Vegetarian', 'Dairy-Free'],
    ingredients: ['Washed Ethiopian Espresso', 'Botanical Tonic', 'Blood Orange Peel', 'Fresh Thyme'],
    featuredTag: 'Signature Pour',
    inStock: true,
    optionGroups: [
      {
        id: 'size',
        title: 'Size',
        required: true,
        choices: [
          {id: '12oz', label: '12 oz Highball', priceDelta: 0},
          {id: '16oz', label: '16 oz Tall', priceDelta: 1.25},
        ],
      },
      {
        id: 'roast',
        title: 'Espresso Profile',
        required: true,
        choices: [
          {id: 'ethiopian', label: 'Washed Ethiopian (Floral)', priceDelta: 0},
          {id: 'decaf', label: 'Swiss Water Colombian Decaf', priceDelta: 0},
        ],
      },
    ],
    addons: [
      {id: 'extra-shot', label: 'Extra Espresso Shot', price: 1.5},
      {id: 'rosemary-syrup', label: 'Splash of Rosemary Syrup', price: 0.75},
    ],
  },
  {
    id: 'yuzu-rosemary-spritz',
    name: 'Yuzu & Rosemary Botanical Spritz',
    category: 'Craft Drinks',
    price: 6.0,
    description:
      'Cold-pressed Kochi yuzu juice, garden rosemary infusion, raw agave, and crisp mineral seltzer over hand-cut ice.',
    longDescription:
      'Bright Japanese yuzu citrus balanced with steeped fresh rosemary sprigs and high-carbonation mountain spring water. Zero alcohol, refreshing from noon to dusk.',
    artwork: 'yuzu-spritz',
    prepMinutes: 3,
    calories: 70,
    dietary: ['Vegetarian', 'Dairy-Free', 'Caffeine-Free'],
    ingredients: ['Kochi Yuzu Juice', 'Garden Rosemary', 'Raw Agave', 'Mineral Seltzer'],
    featuredTag: 'House Botanical',
    inStock: true,
    optionGroups: [
      {
        id: 'format',
        title: 'Format',
        required: true,
        choices: [
          {id: 'cup-16', label: '16 oz Over Ice', priceDelta: 0},
          {id: 'bottle-pack', label: '2 × 330ml Chilled Bottles', priceDelta: 5.0},
        ],
      },
    ],
    addons: [
      {id: 'fresh-ginger', label: 'Cold-Pressed Ginger Shot', price: 1.75},
      {id: 'sea-salt', label: 'Pinch of Smoked Sea Salt Rim', price: 0.5},
    ],
  },
  {
    id: 'hibiscus-ginger-shrub',
    name: 'Hibiscus & Ginger Craft Shrub',
    category: 'Craft Drinks',
    price: 6.25,
    description:
      'Tart steeped hibiscus flower, cold-pressed Peruvian ginger, raw apple cider vinegar, and sparkling water.',
    longDescription:
      'Small-batch fermented drinking vinegar shrub crafted in-house with organic crimson hibiscus petals, spicy ginger root, and crushed cardamom pods.',
    artwork: 'hibiscus-shrub',
    prepMinutes: 3,
    calories: 55,
    dietary: ['Vegetarian', 'Dairy-Free', 'Caffeine-Free'],
    ingredients: ['Crimson Hibiscus', 'Peruvian Ginger', 'Raw Cider Vinegar', 'Sparkling Water'],
    inStock: true,
    optionGroups: [
      {
        id: 'format',
        title: 'Format',
        required: true,
        choices: [
          {id: 'glass-16', label: '16 oz Chilled Pour', priceDelta: 0},
          {id: 'bottle-500', label: '500ml Apothecary Bottle', priceDelta: 6.75},
        ],
      },
    ],
    addons: [{id: 'lime-wheel', label: 'Extra Fresh Key Lime', price: 0.5}],
  },

  // =========================================================================
  // POSTER ROW 1: TORCHED BROWN SUGAR & MILK TEAS (6 DRINKS)
  // =========================================================================
  {
    id: 'iced-memory-tea',
    name: 'Iced Memory Tea',
    category: 'Milk Tea & Boba',
    price: 5.5,
    description:
      'Signature roasted milk tea layered with torched brown sugar cream foam, tiger caramel drizzle, and chewy black boba pearls.',
    longDescription:
      'House-brewed Assam black milk tea poured over warm dark muscovado brown sugar pearls, topped with a torch-caramelized cream cheese foam cap.',
    image: '/src/assets/images/drink_boba_milk_tea_1796022686842.jpg',
    artwork: 'boba-memory-tea',
    prepMinutes: 4,
    calories: 360,
    dietary: ['Vegetarian'],
    ingredients: ['Assam Black Tea', 'Fresh Milk', 'Torched Brown Sugar', 'Black Boba Pearls'],
    featuredTag: 'Torched Brûlée',
    inStock: true,
    optionGroups: [BOBA_BEAR_OPTION, SWEETNESS_OPTION],
    addons: POSTER_EXTRAS,
  },
  {
    id: 'iced-memory-matcha-green-tea',
    name: 'Iced Memory Matcha Green Tea',
    category: 'Milk Tea & Boba',
    price: 5.5,
    description:
      'Whisked Uji matcha green tea swirled with torched brown sugar syrup, creamy milk, and warm tapioca pearls.',
    longDescription:
      'Earthy stone-milled Japanese green tea balanced with smoky caramelized brown sugar tiger stripes, chilled fresh milk, and chewy black pearls.',
    image: '/src/assets/images/drink_boba_matcha_1796022687271.jpg',
    artwork: 'boba-matcha',
    prepMinutes: 4,
    calories: 340,
    dietary: ['Vegetarian'],
    ingredients: ['Uji Matcha', 'Fresh Milk', 'Torched Brown Sugar', 'Black Boba Pearls'],
    featuredTag: 'Matcha Boba',
    inStock: true,
    optionGroups: [BOBA_BEAR_OPTION, SWEETNESS_OPTION],
    addons: POSTER_EXTRAS,
  },
  {
    id: 'iced-thai-tea',
    name: 'Iced Thai Tea',
    category: 'Milk Tea & Boba',
    price: 5.5,
    description:
      'Aromatic spiced Thai tea finished with torched brown sugar milk foam and chewy tapioca pearls.',
    longDescription:
      'Slow-steeped Bangkok-style red tea leaves infused with star anise and vanilla, poured over ice with condensed milk, brown sugar drizzle, and black pearls.',
    image: '/src/assets/images/drink_boba_thai_tea_1796022727195.jpg',
    artwork: 'boba-thai-tea',
    prepMinutes: 4,
    calories: 380,
    dietary: ['Vegetarian'],
    ingredients: ['Thai Tea Leaves', 'Condensed Milk', 'Torched Brown Sugar', 'Black Boba Pearls'],
    featuredTag: 'Thai Classic',
    inStock: true,
    optionGroups: [BOBA_BEAR_OPTION, SWEETNESS_OPTION],
    addons: POSTER_EXTRAS,
  },
  {
    id: 'iced-memory-chocolate',
    name: 'Iced Memory Chocolate',
    category: 'Milk Tea & Boba',
    price: 5.5,
    description:
      'Velvety dark cocoa milk layered with torched brown sugar caramel cream and chewy black pearls.',
    longDescription:
      'Rich Dutch-process cocoa blended with chilled whole milk, dark muscovado brown sugar tiger stripes, boba pearls, and a brûléed cream cap.',
    image: '/src/assets/images/drink_boba_chocolate_1796022726058.jpg',
    artwork: 'boba-chocolate',
    prepMinutes: 4,
    calories: 410,
    dietary: ['Vegetarian', 'Caffeine-Free'],
    ingredients: ['Dark Cocoa', 'Fresh Milk', 'Torched Brown Sugar', 'Black Boba Pearls'],
    featuredTag: 'Rich Cocoa',
    inStock: true,
    optionGroups: [BOBA_BEAR_OPTION, SWEETNESS_OPTION],
    addons: POSTER_EXTRAS,
  },
  {
    id: 'iced-memory-coffee',
    name: 'Iced Memory Coffee',
    category: 'Milk Tea & Boba',
    price: 5.5,
    description:
      'Double espresso milk latte swirled with torched brown sugar glaze and chewy black pearls.',
    longDescription:
      'Bold house-pulled espresso poured over chilled milk, brown sugar caramel ribbons, and boba pearls, crowned with torched sweet cream foam.',
    image: '/src/assets/images/drink_boba_milk_tea_1796022686842.jpg',
    artwork: 'boba-coffee',
    prepMinutes: 4,
    calories: 330,
    dietary: ['Vegetarian'],
    ingredients: ['House Espresso', 'Fresh Milk', 'Torched Brown Sugar', 'Black Boba Pearls'],
    featuredTag: 'Coffee Boba',
    inStock: true,
    optionGroups: [BOBA_BEAR_OPTION, SWEETNESS_OPTION],
    addons: POSTER_EXTRAS,
  },
  {
    id: 'iced-memory-fresh-milk',
    name: 'Iced Memory Fresh Milk',
    category: 'Milk Tea & Boba',
    price: 5.5,
    description:
      'Creamy cold farm milk poured over warm brown sugar tapioca pearls with a caramelized brûlée cream crown.',
    longDescription:
      'Pure, silky cold milk paired with slow-simmered dark brown sugar pearls and a lightly torched crème brûlée foam top.',
    image: '/src/assets/images/drink_boba_milk_tea_1796022686842.jpg',
    artwork: 'boba-fresh-milk',
    prepMinutes: 4,
    calories: 350,
    dietary: ['Vegetarian', 'Caffeine-Free'],
    ingredients: ['Chilled Fresh Milk', 'Torched Brown Sugar', 'Cream Foam', 'Black Boba Pearls'],
    featuredTag: 'Caffeine-Free',
    inStock: true,
    optionGroups: [BOBA_BEAR_OPTION, SWEETNESS_OPTION],
    addons: POSTER_EXTRAS,
  },

  // =========================================================================
  // POSTER ROW 2: BUTTERFLY PEA & FRUIT SODAS (6 DRINKS)
  // =========================================================================
  {
    id: 'mint-lemon-butterfly-pea-soda',
    name: 'Mint Lemon Butterfly Pea Soda',
    category: 'Craft Drinks',
    price: 5.25,
    description:
      'Refreshing emerald mint and zesty lemon spritzer layered beneath indigo butterfly pea flower tea.',
    longDescription:
      'Cool garden mint and fresh-squeezed lemon sparkling soda topped with vibrant organic butterfly pea flower infusion over crushed ice.',
    image: '/src/assets/images/drink_mint_pea_soda_1796022726554.jpg',
    artwork: 'soda-mint-pea',
    prepMinutes: 3,
    calories: 110,
    dietary: ['Vegetarian', 'Dairy-Free', 'Caffeine-Free'],
    ingredients: ['Fresh Mint', 'Lemon Juice', 'Butterfly Pea Tea', 'Sparkling Soda'],
    featuredTag: 'Color Gradient',
    inStock: true,
    optionGroups: [SODA_BEAR_OPTION],
    addons: POSTER_EXTRAS,
  },
  {
    id: 'lychee-blue-soda',
    name: 'Blue Soda (Lychee)',
    category: 'Craft Drinks',
    price: 5.25,
    description:
      'Chilled aromatic lychee citrus soda with bright blue curaçao botanical syrup, lemon wheel, and fresh mint.',
    longDescription:
      'Crisp tropical lychee nectar and sparkling water layered over electric-blue citrus syrup, finished with a lemon slice and garden mint.',
    image: '/src/assets/images/drink_blue_lychee_soda_1796022726203.jpg',
    artwork: 'soda-blue-lychee',
    prepMinutes: 3,
    calories: 125,
    dietary: ['Vegetarian', 'Dairy-Free', 'Caffeine-Free'],
    ingredients: ['Lychee Nectar', 'Blue Citrus Syrup', 'Lemon Wheel', 'Sparkling Soda'],
    featuredTag: 'Lychee Sparkler',
    inStock: true,
    optionGroups: [SODA_BEAR_OPTION],
    addons: POSTER_EXTRAS,
  },
  {
    id: 'lemon-soda',
    name: 'Lemon Soda',
    category: 'Craft Drinks',
    price: 5.25,
    description:
      'Bright pressed yellow lemon fizz topped with popping strawberry pearls, lemon slice, and fresh mint.',
    longDescription:
      'Zesty freshly squeezed lemon juice over sparkling mineral soda, topped with crisp ruby popping pearls and fragrant mint leaves.',
    image: '/src/assets/images/drink_peach_yuzu_soda_1796022726971.jpg',
    artwork: 'soda-lemon',
    prepMinutes: 3,
    calories: 115,
    dietary: ['Vegetarian', 'Dairy-Free', 'Caffeine-Free'],
    ingredients: ['Fresh Lemon Juice', 'Sparkling Mineral Soda', 'Ruby Popping Pearls', 'Mint'],
    featuredTag: 'Zesty Fizz',
    inStock: true,
    optionGroups: [SODA_BEAR_OPTION],
    addons: POSTER_EXTRAS,
  },
  {
    id: 'strawberry-butterfly-pea-soda',
    name: 'Strawberry Butterfly Pea Soda',
    category: 'Craft Drinks',
    price: 5.25,
    description:
      'Crushed sweet strawberry compote and sparkling soda crowned with crimson-violet butterfly pea tea.',
    longDescription:
      'Juicy house-macerated strawberries mixed with crisp sparkling soda and topped with a natural purple butterfly pea floral float.',
    image: '/src/assets/images/drink_strawberry_pea_soda_1796022727107.jpg',
    artwork: 'soda-strawberry-pea',
    prepMinutes: 3,
    calories: 130,
    dietary: ['Vegetarian', 'Dairy-Free', 'Caffeine-Free'],
    ingredients: ['Crushed Strawberries', 'Butterfly Pea Tea', 'Sparkling Soda', 'Mint'],
    featuredTag: 'Berry Fizz',
    inStock: true,
    optionGroups: [SODA_BEAR_OPTION],
    addons: POSTER_EXTRAS,
  },
  {
    id: 'peach-butterfly-pea-soda',
    name: 'Peach Butterfly Pea Soda',
    category: 'Craft Drinks',
    price: 5.25,
    description:
      'Golden orchard peach soda topped with deep indigo butterfly pea tea for a sunset-toned botanical refresher.',
    longDescription:
      'Fragrant yellow peach puree and crisp soda layered underneath violet butterfly pea flower tea with fresh mint garnish.',
    image: '/src/assets/images/drink_strawberry_pea_soda_1796022727107.jpg',
    artwork: 'soda-peach-pea',
    prepMinutes: 3,
    calories: 120,
    dietary: ['Vegetarian', 'Dairy-Free', 'Caffeine-Free'],
    ingredients: ['Golden Peach Puree', 'Butterfly Pea Tea', 'Sparkling Soda', 'Mint'],
    featuredTag: 'Sunset Layer',
    inStock: true,
    optionGroups: [SODA_BEAR_OPTION],
    addons: POSTER_EXTRAS,
  },
  {
    id: 'peach-yuzu-soda',
    name: 'Peach Yuzu Soda',
    category: 'Craft Drinks',
    price: 5.25,
    description:
      'Aromatic Kochi yuzu citrus and sweet white peach nectar over sparkling soda and crushed ice.',
    longDescription:
      'Bright floral Japanese yuzu paired with luscious peach nectar and brisk carbonation for a crisp afternoon refresher.',
    image: '/src/assets/images/drink_peach_yuzu_soda_1796022726971.jpg',
    artwork: 'soda-peach-yuzu',
    prepMinutes: 3,
    calories: 115,
    dietary: ['Vegetarian', 'Dairy-Free', 'Caffeine-Free'],
    ingredients: ['Kochi Yuzu Juice', 'Peach Nectar', 'Sparkling Soda', 'Mint'],
    featuredTag: 'Citrus Peach',
    inStock: true,
    optionGroups: [SODA_BEAR_OPTION],
    addons: POSTER_EXTRAS,
  },

  // =========================================================================
  // POSTER COFFEE MENU & SPECIAL MENU (10 DRINKS)
  // =========================================================================
  {
    id: 'house-espresso',
    name: 'Espresso',
    category: 'Coffee & Matcha',
    price: 4.0,
    description:
      'Rich, syrupy double shot pulled from medium-roast single-origin beans with toasted hazelnut crema. Available hot or iced.',
    longDescription:
      'Freshly ground and extracted at 9 bars for balanced dark chocolate sweetness and bright stone-fruit acidity, served hot or chilled over ice.',
    image: '/src/assets/images/drink_iced_coffee_latte_1796022747254.jpg',
    artwork: 'coffee-espresso',
    prepMinutes: 2,
    calories: 10,
    dietary: ['Vegetarian', 'Dairy-Free'],
    ingredients: ['Single-Origin Arabica Espresso', 'Filtered Spring Water'],
    featuredTag: 'Hot or Ice',
    inStock: true,
    optionGroups: [
      {
        id: 'temp',
        title: 'Serving Temperature',
        required: true,
        choices: [
          {id: 'hot', label: 'Hot Double Espresso', priceDelta: 0},
          {id: 'ice', label: 'Iced Espresso', priceDelta: 0.5},
        ],
      },
    ],
    addons: POSTER_EXTRAS,
  },
  {
    id: 'house-americano',
    name: 'Americano',
    category: 'Coffee & Matcha',
    price: 4.0,
    description:
      'Clean, aromatic double espresso lengthened with spring water. Crisp and balanced served hot or over clear ice.',
    longDescription:
      'Double shot of house-roasted espresso poured over hot water or crystal-clear ice for a smooth, full-bodied black coffee.',
    image: '/src/assets/images/drink_iced_coffee_latte_1796022747254.jpg',
    artwork: 'coffee-americano',
    prepMinutes: 3,
    calories: 15,
    dietary: ['Vegetarian', 'Dairy-Free'],
    ingredients: ['Double Espresso', 'Filtered Spring Water'],
    featuredTag: 'Hot or Ice',
    inStock: true,
    optionGroups: [
      {
        id: 'temp',
        title: 'Serving Temperature',
        required: true,
        choices: [
          {id: 'hot', label: 'Hot Americano', priceDelta: 0},
          {id: 'ice', label: 'Iced Americano', priceDelta: 0.5},
        ],
      },
    ],
    addons: POSTER_EXTRAS,
  },
  {
    id: 'house-caffe-latte',
    name: 'Latte',
    category: 'Coffee & Matcha',
    price: 4.25,
    description:
      'Velvety steamed or chilled milk poured through a double shot of balanced single-origin espresso.',
    longDescription:
      'Silky micro-textured milk harmonizing with our caramelized espresso roast—smooth, comforting, and crafted hot or over ice.',
    image: '/src/assets/images/drink_iced_coffee_latte_1796022747254.jpg',
    artwork: 'coffee-latte',
    prepMinutes: 3,
    calories: 150,
    dietary: ['Vegetarian'],
    ingredients: ['Double Espresso', 'Steamed or Cold Milk'],
    featuredTag: 'Hot or Ice',
    inStock: true,
    optionGroups: [
      {
        id: 'temp',
        title: 'Serving Temperature',
        required: true,
        choices: [
          {id: 'hot', label: 'Hot Latte', priceDelta: 0},
          {id: 'ice', label: 'Iced Latte', priceDelta: 0.5},
        ],
      },
    ],
    addons: POSTER_EXTRAS,
  },
  {
    id: 'house-cappuccino',
    name: 'Cappuccino',
    category: 'Coffee & Matcha',
    price: 4.25,
    description:
      'Equal parts rich double espresso, warm milk, and airy microfoam cap. Available hot or iced with cold foam.',
    longDescription:
      'Classic Italian-style cappuccino featuring a dense, sweet foam cloud atop vibrant espresso, or chilled over ice with velvety cold milk foam.',
    image: '/src/assets/images/drink_iced_coffee_latte_1796022747254.jpg',
    artwork: 'coffee-cappuccino',
    prepMinutes: 3,
    calories: 130,
    dietary: ['Vegetarian'],
    ingredients: ['Double Espresso', 'Velvet Milk Foam'],
    featuredTag: 'Hot or Ice',
    inStock: true,
    optionGroups: [
      {
        id: 'temp',
        title: 'Serving Temperature',
        required: true,
        choices: [
          {id: 'hot', label: 'Hot Cappuccino', priceDelta: 0},
          {id: 'ice', label: 'Iced Cappuccino', priceDelta: 0.5},
        ],
      },
    ],
    addons: POSTER_EXTRAS,
  },
  {
    id: 'iced-mocha',
    name: 'Mocha',
    category: 'Coffee & Matcha',
    price: 5.25,
    description:
      'Iced espresso shaken with bittersweet dark chocolate ganache and chilled milk over ice.',
    longDescription:
      'Deep cocoa richness blended seamlessly with bold espresso and cold milk for a smooth, chocolate-forward iced coffee.',
    image: '/src/assets/images/drink_boba_chocolate_1796022726058.jpg',
    artwork: 'coffee-mocha',
    prepMinutes: 3,
    calories: 230,
    dietary: ['Vegetarian'],
    ingredients: ['Double Espresso', 'Dark Chocolate Sauce', 'Cold Milk', 'Ice'],
    featuredTag: 'Iced Signature',
    inStock: true,
    optionGroups: [
      {
        id: 'size',
        title: 'Cup Size',
        required: true,
        choices: [
          {id: 'regular', label: '14 oz Iced', priceDelta: 0},
          {id: 'large', label: '18 oz Large Iced', priceDelta: 0.75},
        ],
      },
    ],
    addons: POSTER_EXTRAS,
  },
  {
    id: 'caramel-macchiato',
    name: 'Caramel Macchiato',
    category: 'Coffee & Matcha',
    price: 4.5,
    description:
      'Layered vanilla milk marked with fresh espresso and golden house-made salted caramel drizzle. Hot or iced.',
    longDescription:
      'Creamy milk kissed with Madagascar vanilla, marked with freshly pulled espresso and finished with rich golden caramel.',
    image: '/src/assets/images/drink_iced_coffee_latte_1796022747254.jpg',
    artwork: 'coffee-caramel',
    prepMinutes: 4,
    calories: 220,
    dietary: ['Vegetarian'],
    ingredients: ['Espresso', 'Milk', 'Vanilla Syrup', 'Golden Caramel Drizzle'],
    featuredTag: 'Hot or Ice',
    inStock: true,
    optionGroups: [
      {
        id: 'temp',
        title: 'Serving Temperature',
        required: true,
        choices: [
          {id: 'hot', label: 'Hot Caramel Macchiato', priceDelta: 0},
          {id: 'ice', label: 'Iced Caramel Macchiato', priceDelta: 1.0},
        ],
      },
    ],
    addons: POSTER_EXTRAS,
  },
  {
    id: 'mint-macchiato',
    name: 'Mint Macchiato',
    category: 'Coffee & Matcha',
    price: 5.25,
    description:
      'Cooling emerald peppermint milk layered over ice and topped with freshly pulled dark espresso.',
    longDescription:
      'Crisp garden mint syrup swirled into chilled milk and marked with a double shot of aromatic espresso for a cool-meets-roasty sip.',
    image: '/src/assets/images/drink_espresso_tonic_1796021161307.jpg',
    artwork: 'coffee-mint',
    prepMinutes: 3,
    calories: 195,
    dietary: ['Vegetarian'],
    ingredients: ['Espresso', 'Peppermint Infusion', 'Chilled Milk', 'Ice'],
    featuredTag: 'Iced Signature',
    inStock: true,
    optionGroups: [
      {
        id: 'size',
        title: 'Cup Size',
        required: true,
        choices: [
          {id: 'regular', label: '14 oz Iced', priceDelta: 0},
          {id: 'large', label: '18 oz Large Iced', priceDelta: 0.75},
        ],
      },
    ],
    addons: POSTER_EXTRAS,
  },
  {
    id: 'hazelnut-macchiato',
    name: 'Hazelnut Macchiato',
    category: 'Coffee & Matcha',
    price: 5.25,
    description:
      'Toasted Piedmont hazelnut milk chilled over ice and layered with rich double espresso.',
    longDescription:
      'Nutty roasted hazelnut syrup folded into creamy cold milk and marked with velvet espresso crema.',
    image: '/src/assets/images/drink_iced_coffee_latte_1796022747254.jpg',
    artwork: 'coffee-hazelnut',
    prepMinutes: 3,
    calories: 210,
    dietary: ['Vegetarian'],
    ingredients: ['Espresso', 'Roasted Hazelnut Syrup', 'Chilled Milk', 'Ice'],
    featuredTag: 'Iced Signature',
    inStock: true,
    optionGroups: [
      {
        id: 'size',
        title: 'Cup Size',
        required: true,
        choices: [
          {id: 'regular', label: '14 oz Iced', priceDelta: 0},
          {id: 'large', label: '18 oz Large Iced', priceDelta: 0.75},
        ],
      },
    ],
    addons: POSTER_EXTRAS,
  },
  {
    id: 'squeezed-orange-juice',
    name: 'Squeezed Orange Juice',
    category: 'Craft Drinks',
    price: 5.25,
    description:
      'Special Menu: 100% cold-pressed sweet Valencia oranges over crystal ice with fresh citrus wheel and mint.',
    longDescription:
      'Pressed fresh daily from ripe sweet oranges—no added sugar, served chilled over ice with bright natural citrus pulp.',
    image: '/src/assets/images/drink_peach_yuzu_soda_1796022726971.jpg',
    artwork: 'special-orange-juice',
    prepMinutes: 3,
    calories: 130,
    dietary: ['Vegetarian', 'Dairy-Free', 'Caffeine-Free'],
    ingredients: ['Fresh Squeezed Valencia Oranges', 'Mint Leaf', 'Ice'],
    featuredTag: 'Special Menu',
    inStock: true,
    optionGroups: [
      {
        id: 'ice',
        title: 'Ice Preference',
        required: true,
        choices: [
          {id: 'regular-ice', label: 'Over Ice', priceDelta: 0},
          {id: 'no-ice', label: 'Chilled (No Ice)', priceDelta: 0},
        ],
      },
    ],
    addons: POSTER_EXTRAS,
  },
  {
    id: 'orange-americano',
    name: 'Orange Americano',
    category: 'Coffee & Matcha',
    price: 5.5,
    description:
      'Special Menu: Freshly squeezed orange juice layered beneath a bold double shot of espresso over ice.',
    longDescription:
      'Bright, juicy Valencia orange juice creates a vibrant citrus base beneath floral single-origin espresso—tangy, sweet, and energizing.',
    image: '/src/assets/images/drink_orange_americano_1796022746686.jpg',
    artwork: 'special-orange-americano',
    prepMinutes: 3,
    calories: 110,
    dietary: ['Vegetarian', 'Dairy-Free'],
    ingredients: ['Fresh Squeezed Orange Juice', 'Double Espresso', 'Mint Garnish'],
    featuredTag: 'Special Menu',
    inStock: true,
    optionGroups: [
      {
        id: 'roast',
        title: 'Espresso Roast',
        required: true,
        choices: [
          {id: 'house', label: 'House Medium Roast', priceDelta: 0},
          {id: 'decaf', label: 'Colombian Decaf', priceDelta: 0},
        ],
      },
    ],
    addons: POSTER_EXTRAS,
  },

  // =========================================================================
  // POSTER FRAPPE MENU (5 DRINKS)
  // =========================================================================
  {
    id: 'green-tea-frappe',
    name: 'Green Tea Frappe',
    category: 'Frappes',
    price: 6.25,
    description:
      'Frappe #1: Ice-blended Uji matcha green tea smoothie with creamy milk and a tall whipped cream crown.',
    longDescription:
      'Smooth, frost-blended Japanese matcha green tea and whole milk spun to a velvety snow texture and topped with light whipped cream.',
    image: '/src/assets/images/drink_green_tea_frappe_1796022746880.jpg',
    artwork: 'frappe-green-tea',
    prepMinutes: 4,
    calories: 380,
    dietary: ['Vegetarian'],
    ingredients: ['Uji Matcha Powder', 'Fresh Milk', 'Condensed Milk', 'Whipped Cream'],
    featuredTag: 'Frappe #1',
    inStock: true,
    optionGroups: [
      {
        id: 'topping',
        title: 'Whipped Cream',
        required: true,
        choices: [
          {id: 'with-whip', label: 'With Whipped Cream Dome', priceDelta: 0},
          {id: 'no-whip', label: 'No Whipped Cream', priceDelta: 0},
        ],
      },
      SWEETNESS_OPTION,
    ],
    addons: POSTER_EXTRAS,
  },
  {
    id: 'coffee-frappe',
    name: 'Coffee Frappe',
    category: 'Frappes',
    price: 6.25,
    description:
      'Frappe #2: Silky ice-blended double espresso, roasted coffee cream, and golden milk.',
    longDescription:
      'Our smooth house espresso spun with ice and sweet cream into a thick, café-style frozen coffee frappe.',
    image: '/src/assets/images/drink_caramel_coffee_frappe_1796022747142.jpg',
    artwork: 'frappe-coffee',
    prepMinutes: 4,
    calories: 340,
    dietary: ['Vegetarian'],
    ingredients: ['Double Espresso', 'Cream Milk Blend', 'Ice'],
    featuredTag: 'Frappe #2',
    inStock: true,
    optionGroups: [
      {
        id: 'topping',
        title: 'Whipped Cream',
        required: true,
        choices: [
          {id: 'no-whip-classic', label: 'Classic Unwhipped', priceDelta: 0},
          {id: 'with-whip', label: 'Add Whipped Cream Dome', priceDelta: 0},
        ],
      },
      SWEETNESS_OPTION,
    ],
    addons: POSTER_EXTRAS,
  },
  {
    id: 'caramel-cream-frappe',
    name: 'Caramel Cream Frappe',
    category: 'Frappes',
    price: 6.25,
    description:
      'Frappe #3: Caffeine-free vanilla milk cream frappe crowned with whipped cream and golden caramel drizzle.',
    longDescription:
      'Lush, creamy vanilla milk blended with ice and rich buttery caramel, finished with whipped cream and salted caramel ribbons.',
    image: '/src/assets/images/drink_caramel_coffee_frappe_1796022747142.jpg',
    artwork: 'frappe-caramel',
    prepMinutes: 4,
    calories: 420,
    dietary: ['Vegetarian', 'Caffeine-Free'],
    ingredients: ['Fresh Milk', 'Vanilla Bean', 'Golden Caramel Sauce', 'Whipped Cream'],
    featuredTag: 'Frappe #3',
    inStock: true,
    optionGroups: [
      {
        id: 'topping',
        title: 'Whipped Cream',
        required: true,
        choices: [
          {id: 'with-whip', label: 'With Whipped Cream & Caramel', priceDelta: 0},
          {id: 'no-whip', label: 'No Whipped Cream', priceDelta: 0},
        ],
      },
      SWEETNESS_OPTION,
    ],
    addons: POSTER_EXTRAS,
  },
  {
    id: 'chocolate-frappe',
    name: 'Chocolate Frappe',
    category: 'Frappes',
    price: 6.25,
    description:
      'Frappe #4: Decadent dark chocolate cocoa blended icy-smooth and finished with chilled whipped cream.',
    longDescription:
      'Bittersweet chocolate ganache and Dutch cocoa blended with creamy milk and ice into a thick frosty shake topped with whipped cream.',
    image: '/src/assets/images/drink_boba_chocolate_1796022726058.jpg',
    artwork: 'frappe-chocolate',
    prepMinutes: 4,
    calories: 430,
    dietary: ['Vegetarian', 'Caffeine-Free'],
    ingredients: ['Dutch Dark Cocoa', 'Chocolate Ganache', 'Fresh Milk', 'Whipped Cream'],
    featuredTag: 'Frappe #4',
    inStock: true,
    optionGroups: [
      {
        id: 'topping',
        title: 'Whipped Cream',
        required: true,
        choices: [
          {id: 'with-whip', label: 'With Whipped Cream Dome', priceDelta: 0},
          {id: 'no-whip', label: 'No Whipped Cream', priceDelta: 0},
        ],
      },
      SWEETNESS_OPTION,
    ],
    addons: POSTER_EXTRAS,
  },
  {
    id: 'butterfly-pea-lime-frappe',
    name: 'Butterfly Pea with Lime Frappe',
    category: 'Frappes',
    price: 6.25,
    description:
      'Frappe #5: Vibrant lavender-violet butterfly pea flower slush blended with tangy key lime and fresh mint.',
    longDescription:
      'Refreshing crushed-ice sorbet frappe crafted from steeped blue butterfly pea blossoms transformed lavender-violet by bright fresh lime juice.',
    image: '/src/assets/images/drink_mint_pea_soda_1796022726554.jpg',
    artwork: 'frappe-pea-lime',
    prepMinutes: 4,
    calories: 165,
    dietary: ['Vegetarian', 'Dairy-Free', 'Caffeine-Free'],
    ingredients: ['Butterfly Pea Flower Tea', 'Fresh Key Lime Juice', 'Cane Syrup', 'Mint'],
    featuredTag: 'Frappe #5',
    inStock: true,
    optionGroups: [SWEETNESS_OPTION],
    addons: POSTER_EXTRAS,
  },

  // =========================================================================
  // POSTER SUMMER DRINK MENU (4 DRINKS)
  // =========================================================================
  {
    id: 'bael-fruit-juice',
    name: 'Bael Fruit Juice',
    category: 'Craft Drinks',
    price: 4.5,
    description:
      'Summer #1: Traditional slow-simmered roasted bael fruit herbal tea served crisp over ice with fresh mint.',
    longDescription:
      'Sun-dried Thai bael fruit slices gently toasted and steeped into a naturally amber, honeyed herbal cooler with soothing woody warmth.',
    image: '/src/assets/images/drink_peach_yuzu_soda_1796022726971.jpg',
    artwork: 'summer-bael-juice',
    prepMinutes: 3,
    calories: 90,
    dietary: ['Vegetarian', 'Dairy-Free', 'Caffeine-Free'],
    ingredients: ['Roasted Bael Fruit', 'Raw Cane Sugar', 'Fresh Mint', 'Filtered Ice'],
    featuredTag: 'Summer #1',
    inStock: true,
    optionGroups: [SWEETNESS_OPTION],
    addons: POSTER_EXTRAS,
  },
  {
    id: 'plum-soda',
    name: 'Plum Soda',
    category: 'Craft Drinks',
    price: 5.25,
    description:
      'Summer #2: Sweet-and-tangy salted plum muddled in sparkling soda, crowned with butterfly pea blossom and mint.',
    longDescription:
      'Briny-sweet preserved plum nectar fizzed with high-carbonation mineral soda, crushed ice, and a blue butterfly pea flower garnish.',
    image: '/src/assets/images/drink_peach_yuzu_soda_1796022726971.jpg',
    artwork: 'summer-plum-soda',
    prepMinutes: 3,
    calories: 105,
    dietary: ['Vegetarian', 'Dairy-Free', 'Caffeine-Free'],
    ingredients: ['Preserved Salted Plum', 'Sparkling Soda', 'Butterfly Pea Blossom', 'Mint'],
    featuredTag: 'Summer #2',
    inStock: true,
    optionGroups: [SWEETNESS_OPTION],
    addons: POSTER_EXTRAS,
  },
  {
    id: 'lychee-rose-juice',
    name: 'Lychee Rose Juice',
    category: 'Craft Drinks',
    price: 5.25,
    description:
      'Summer #3: Fragrant damask rose nectar and chilled lychee juice with whole lychee fruit and floral garnish.',
    longDescription:
      'Delicate rosewater paired with sweet tropical lychee juice over crushed ice, finished with a whole peeled lychee and edible blossom.',
    image: '/src/assets/images/drink_blue_lychee_soda_1796022726203.jpg',
    artwork: 'summer-lychee-rose',
    prepMinutes: 3,
    calories: 120,
    dietary: ['Vegetarian', 'Dairy-Free', 'Caffeine-Free'],
    ingredients: ['Lychee Juice', 'Damask Rose Nectar', 'Whole Lychee Fruit', 'Mint'],
    featuredTag: 'Summer #3',
    inStock: true,
    optionGroups: [SWEETNESS_OPTION],
    addons: POSTER_EXTRAS,
  },
  {
    id: 'mixed-berry-juice',
    name: 'Mixed Berry Juice',
    category: 'Craft Drinks',
    price: 5.25,
    description:
      'Summer #4: House forest berry compote of blueberry, strawberry, and blackberry layered over chilled ice.',
    longDescription:
      'Rich wild blueberry, strawberry, and raspberry reduction shaken with cold spring water and topped with fresh berries and mint.',
    image: '/src/assets/images/drink_strawberry_pea_soda_1796022727107.jpg',
    artwork: 'summer-mixed-berry',
    prepMinutes: 3,
    calories: 135,
    dietary: ['Vegetarian', 'Dairy-Free', 'Caffeine-Free'],
    ingredients: ['Wild Blueberries', 'Strawberries', 'Blackberries', 'Fresh Mint'],
    featuredTag: 'Summer #4',
    inStock: true,
    optionGroups: [SWEETNESS_OPTION],
    addons: POSTER_EXTRAS,
  },

  // =========================================================================
  // WESTERN FOOD POSTER: PLATES, STEAKS, SALADS & SOUPS (16 DISHES)
  // =========================================================================
  {
    id: 'western-fish-and-chip',
    name: 'Fish & Chip',
    category: 'Fast Food',
    price: 4.5,
    description:
      'Crispy golden-battered white fish fillets served with thick-cut potato wedges, fresh lime wedges, tartar sauce, and ketchup.',
    longDescription:
      'Flaky white fish fillets fried in an airy golden crumb until crisp, paired with seasoned thick-cut potato wedges, lime, house tartar sauce, and tomato ketchup.',
    image: '/src/assets/images/western_fish_chips_1796022633474.jpg',
    artwork: 'western-fish-chips',
    prepMinutes: 10,
    calories: 680,
    dietary: ['Dairy-Free', 'Caffeine-Free'],
    ingredients: ['Crispy Fish Fillets', 'Thick-Cut Potato Wedges', 'Lime', 'Tartar Sauce', 'Ketchup'],
    featuredTag: 'Western Classic',
    inStock: true,
    optionGroups: [
      {
        id: 'sauce',
        title: 'Dipping Sauce',
        required: true,
        choices: [
          {id: 'both', label: 'Tartar Sauce + Ketchup', priceDelta: 0},
          {id: 'garlic-aioli', label: 'Garlic Herb Aioli', priceDelta: 0.5},
        ],
      },
    ],
    addons: [
      {id: 'extra-wedges', label: 'Extra Potato Wedges', price: 1.75},
      {id: 'extra-fish', label: 'Extra Crispy Fish Piece', price: 2.25},
    ],
  },
  {
    id: 'chicken-breast-mushroom-sauce',
    name: 'Chicken Breast with Mushroom Sauce',
    category: 'Kitchen Plates',
    price: 6.5,
    description:
      'Pan-seared tender chicken breast smothered in creamy garlic mushroom sauce with golden potato wedges, greens, and cherry tomato.',
    longDescription:
      'Juicy herb-seared chicken breast finished with a rich creamy button-mushroom garlic sauce, crisp roasted potato wedges, sauteed greens, and sweet cherry tomato.',
    image: '/src/assets/images/western_chicken_mushroom_1796022634178.jpg',
    artwork: 'western-chicken-mushroom',
    prepMinutes: 14,
    calories: 640,
    dietary: ['Caffeine-Free'],
    ingredients: ['Seared Chicken Breast', 'Creamy Mushroom Sauce', 'Potato Wedges', 'Sauteed Greens', 'Cherry Tomato'],
    featuredTag: 'Creamy Bistro',
    inStock: true,
    optionGroups: [
      {
        id: 'side',
        title: 'Side Starch',
        required: true,
        choices: [
          {id: 'wedges', label: 'Golden Potato Wedges', priceDelta: 0},
          {id: 'garlic-bread', label: 'Toasted Garlic Bread', priceDelta: 0},
        ],
      },
    ],
    addons: [
      {id: 'extra-mushroom-sauce', label: 'Extra Creamy Mushroom Sauce', price: 1.25},
      {id: 'garlic-bread', label: 'Side Garlic Bread (2 pcs)', price: 1.5},
    ],
  },
  {
    id: 'western-chicken-steak',
    name: 'Chicken Steak',
    category: 'Kitchen Plates',
    price: 6.0,
    description:
      'Grilled herb chicken breast steak glazed in savory green-peppercorn brown jus with potato wedges, sauteed greens, and cherry tomato.',
    longDescription:
      'Char-grilled marinated chicken steak served with aromatic black and green peppercorn gravy, crisp potato wedges, tender greens, and cherry tomato.',
    image: '/src/assets/images/western_chicken_steak_1796022634428.jpg',
    artwork: 'western-chicken-steak',
    prepMinutes: 13,
    calories: 590,
    dietary: ['Dairy-Free', 'Caffeine-Free'],
    ingredients: ['Grilled Chicken Steak', 'Peppercorn Gravy', 'Potato Wedges', 'Sauteed Greens', 'Cherry Tomato'],
    featuredTag: 'Grilled Plate',
    inStock: true,
    optionGroups: [
      {
        id: 'sauce',
        title: 'Sauce Choice',
        required: true,
        choices: [
          {id: 'pepper-jus', label: 'Green Peppercorn Gravy', priceDelta: 0},
          {id: 'mushroom', label: 'Creamy Mushroom Sauce', priceDelta: 0.75},
        ],
      },
    ],
    addons: [
      {id: 'fried-egg', label: 'Add Sunny-Side Egg', price: 1.0},
      {id: 'garlic-bread', label: 'Side Garlic Bread (2 pcs)', price: 1.5},
    ],
  },
  {
    id: 'khmer-steak',
    name: 'Khmer Steak',
    category: 'Kitchen Plates',
    price: 7.5,
    description:
      'Seared tender beef steak glazed with aromatic Kampot green peppercorn sauce, golden potato wedges, sauteed greens, and cherry tomato.',
    longDescription:
      'Succulent seared beef steak basted in savory Kampot peppercorn & garlic butter reduction, accompanied by crisp potato wedges, baby greens, and cherry tomato.',
    image: '/src/assets/images/western_khmer_steak_1796022634229.jpg',
    artwork: 'western-khmer-steak',
    prepMinutes: 14,
    calories: 710,
    dietary: ['Caffeine-Free'],
    ingredients: ['Seared Beef Steak', 'Kampot Green Peppercorn Sauce', 'Potato Wedges', 'Sauteed Greens', 'Cherry Tomato'],
    featuredTag: 'Chef Steak',
    inStock: true,
    optionGroups: [STEAK_DONENESS_OPTION],
    addons: [
      {id: 'extra-pepper-sauce', label: 'Extra Kampot Pepper Sauce', price: 1.25},
      {id: 'fried-egg', label: 'Add Sunny-Side Egg', price: 1.0},
    ],
  },
  {
    id: 'fish-fillet-mushroom-sauce',
    name: 'Fish fillet with creamy Mushroom Sauce',
    category: 'Kitchen Plates',
    price: 6.5,
    description:
      'Pan-seared golden white fish fillet resting on rich creamy mushroom sauce with potato wedges, sauteed greens, and cherry tomato.',
    longDescription:
      'Delicate pan-seared fish fillet with a crisp golden crust over velvety garlic mushroom cream sauce, served alongside potato wedges and garden greens.',
    image: '/src/assets/images/western_fish_mushroom_1796022634138.jpg',
    artwork: 'western-fish-mushroom',
    prepMinutes: 13,
    calories: 610,
    dietary: ['Caffeine-Free'],
    ingredients: ['Pan-Seared White Fish Fillet', 'Creamy Mushroom Sauce', 'Potato Wedges', 'Sauteed Greens'],
    featuredTag: 'Seafood Plate',
    inStock: true,
    optionGroups: [
      {
        id: 'side',
        title: 'Side Starch',
        required: true,
        choices: [
          {id: 'wedges', label: 'Golden Potato Wedges', priceDelta: 0},
          {id: 'garlic-bread', label: 'Toasted Garlic Bread', priceDelta: 0},
        ],
      },
    ],
    addons: [
      {id: 'extra-mushroom-sauce', label: 'Extra Creamy Mushroom Sauce', price: 1.25},
      {id: 'lime-wedge', label: 'Fresh Lemon & Herb Butter', price: 0.75},
    ],
  },
  {
    id: 'pepper-steak-salad',
    name: 'Pepper Steak Salad',
    category: 'Salads',
    price: 5.5,
    description:
      'Sliced seared black-pepper beef steak over crisp romaine lettuce, sweet yellow corn, hard-boiled egg, cucumber, and cherry tomatoes.',
    longDescription:
      'Warm medium-seared peppercorn beef slices laid over chilled crisp greens, sweet golden corn, sliced cucumber, cherry tomatoes, and farm egg.',
    image: '/src/assets/images/salad_pepper_steak_1796022636477.jpg',
    artwork: 'salad-pepper-steak',
    prepMinutes: 10,
    calories: 490,
    dietary: ['Dairy-Free', 'Caffeine-Free'],
    ingredients: ['Seared Pepper Beef Steak', 'Crisp Romaine', 'Sweet Corn', 'Boiled Egg', 'Cherry Tomatoes'],
    featuredTag: 'Protein Salad',
    inStock: true,
    optionGroups: [STEAK_DONENESS_OPTION, SALAD_DRESSING_OPTION],
    addons: SALAD_ADDONS,
  },
  {
    id: 'tuna-salad',
    name: 'Tuna Salad',
    category: 'Salads',
    price: 4.0,
    description:
      'Flaked tuna over crisp garden lettuce with sweet corn kernels, halved hard-boiled egg, shredded carrot, and cherry tomatoes.',
    longDescription:
      'Light and satisfying tuna bowl tossed with fresh seasonal greens, sweet golden corn, boiled egg, cherry tomatoes, and your choice of house dressing.',
    image: '/src/assets/images/salad_tuna_corn_1796022657711.jpg',
    artwork: 'salad-tuna',
    prepMinutes: 6,
    calories: 370,
    dietary: ['Dairy-Free', 'Caffeine-Free'],
    ingredients: ['Flaked Tuna', 'Crisp Lettuce', 'Sweet Corn', 'Boiled Egg', 'Cherry Tomatoes'],
    featuredTag: 'Fresh Bowl',
    inStock: true,
    optionGroups: [SALAD_DRESSING_OPTION],
    addons: SALAD_ADDONS,
  },
  {
    id: 'chicken-caesar-salad',
    name: 'Chicken Caesar Salad',
    category: 'Salads',
    price: 4.0,
    description:
      'Crisp romaine lettuce, grilled chicken, golden garlic croutons, sliced boiled egg, cherry tomatoes, and creamy Caesar dressing.',
    longDescription:
      'Classic chilled romaine tossed with toasted herb croutons, tender chicken breast, boiled egg wedges, cherry tomatoes, shaved parmesan, and creamy Caesar dressing.',
    image: '/src/assets/images/salad_chicken_caesar_1796022658045.jpg',
    artwork: 'salad-chicken-caesar',
    prepMinutes: 7,
    calories: 440,
    dietary: ['Caffeine-Free'],
    ingredients: ['Grilled Chicken', 'Romaine Lettuce', 'Garlic Croutons', 'Boiled Egg', 'Caesar Dressing'],
    featuredTag: 'Caesar Classic',
    inStock: true,
    optionGroups: [SALAD_DRESSING_OPTION],
    addons: SALAD_ADDONS,
  },
  {
    id: 'avocado-x-chicken-salad',
    name: 'Avocado x Chicken Salad',
    category: 'Salads',
    price: 4.5,
    description:
      'Grilled sliced chicken breast paired with fanned ripe avocado, boiled egg, cherry tomatoes, cucumber, and crisp greens.',
    longDescription:
      'Protein-packed bowl featuring herb-grilled chicken breast, creamy sliced avocado, soft-boiled farm egg, cherry tomatoes, and crisp garden lettuce.',
    image: '/src/assets/images/salad_avocado_chicken_1796022658505.jpg',
    artwork: 'salad-avocado-chicken',
    prepMinutes: 7,
    calories: 480,
    dietary: ['Dairy-Free', 'Caffeine-Free'],
    ingredients: ['Grilled Chicken Breast', 'Fresh Avocado', 'Boiled Egg', 'Cherry Tomatoes', 'Crisp Greens'],
    featuredTag: 'Avocado Bowl',
    inStock: true,
    optionGroups: [SALAD_DRESSING_OPTION],
    addons: SALAD_ADDONS,
  },
  {
    id: 'crispy-chicken-salad',
    name: 'Crispy Chicken Salad',
    category: 'Salads',
    price: 4.0,
    description:
      'Golden crispy breaded chicken cutlet sliced over crisp shredded lettuce, carrot ribbons, cherry tomatoes, and creamy dressing.',
    longDescription:
      'Crunchy panko-crusted chicken strips layered over fresh shredded garden lettuce, shredded carrots, and ripe cherry tomatoes drizzled with creamy dressing.',
    image: '/src/assets/images/salad_crispy_chicken_1796022658995.jpg',
    artwork: 'salad-crispy-chicken',
    prepMinutes: 9,
    calories: 520,
    dietary: ['Caffeine-Free'],
    ingredients: ['Crispy Chicken Cutlet', 'Shredded Lettuce', 'Carrot Ribbons', 'Cherry Tomatoes', 'Creamy Dressing'],
    featuredTag: 'Crispy Bowl',
    inStock: true,
    optionGroups: [SALAD_DRESSING_OPTION],
    addons: SALAD_ADDONS,
  },
  {
    id: 'crispy-fish-salad',
    name: 'Crispy Fish Salad',
    category: 'Salads',
    price: 4.5,
    description:
      'Crispy golden fried fish fillet strips arranged over fresh mixed greens, shredded carrots, cucumber, and cherry tomatoes.',
    longDescription:
      'Light and crunchy panko white fish strips served atop chilled garden greens, crisp cucumbers, julienned carrots, and creamy herb dressing.',
    image: '/src/assets/images/salad_crispy_fish_1796022660239.jpg',
    artwork: 'salad-crispy-fish',
    prepMinutes: 9,
    calories: 495,
    dietary: ['Caffeine-Free'],
    ingredients: ['Crispy Panko Fish', 'Mixed Greens', 'Shredded Carrots', 'Cucumber', 'Cherry Tomatoes'],
    featuredTag: 'Crispy Seafood',
    inStock: true,
    optionGroups: [SALAD_DRESSING_OPTION],
    addons: SALAD_ADDONS,
  },
  {
    id: 'vegetarian-salad',
    name: 'Vegetarian Salad',
    category: 'Salads',
    price: 3.0,
    description:
      'Fresh romaine lettuce, sweet golden corn, cucumber, shredded carrots, cherry tomatoes, and boiled egg with creamy garden dressing.',
    longDescription:
      'Crisp daily-harvested garden greens layered with sweet yellow corn, crunchy cucumber slices, shredded carrots, cherry tomatoes, and boiled egg.',
    image: '/src/assets/images/salad_vegetarian_bowl_1796022660255.jpg',
    artwork: 'salad-vegetarian',
    prepMinutes: 5,
    calories: 280,
    dietary: ['Vegetarian', 'Caffeine-Free'],
    ingredients: ['Romaine Lettuce', 'Sweet Corn', 'Cherry Tomatoes', 'Cucumber', 'Carrots', 'Boiled Egg'],
    featuredTag: 'Garden Fresh',
    inStock: true,
    optionGroups: [SALAD_DRESSING_OPTION],
    addons: SALAD_ADDONS,
  },
  {
    id: 'avocado-x-shrimp-salad',
    name: 'Avocado x Shrimp Salad',
    category: 'Salads',
    price: 5.5,
    description:
      'Seared wild pink shrimp with fanned ripe avocado, sweet golden corn, boiled egg, cherry tomatoes, and crisp romaine.',
    longDescription:
      'Succulent garlic-seared shrimp paired with creamy ripe avocado slices, sweet corn kernels, halved boiled egg, and bright cherry tomatoes over romaine.',
    image: '/src/assets/images/salad_avocado_shrimp_1796022661476.jpg',
    artwork: 'salad-avocado-shrimp',
    prepMinutes: 8,
    calories: 430,
    dietary: ['Dairy-Free', 'Caffeine-Free'],
    ingredients: ['Seared Wild Shrimp', 'Fresh Avocado', 'Sweet Corn', 'Boiled Egg', 'Cherry Tomatoes'],
    featuredTag: 'Shrimp & Avo',
    inStock: true,
    optionGroups: [SALAD_DRESSING_OPTION],
    addons: SALAD_ADDONS,
  },
  {
    id: 'avocado-x-egg-bacon-salad',
    name: 'Avocado x Egg & Bacon Salad',
    category: 'Salads',
    price: 4.0,
    description:
      'Crisp romaine tossed with diced creamy avocado, smoky crispy bacon pieces, sliced cucumber, and hard-boiled egg wedges.',
    longDescription:
      'Savory smoky bacon bits and rich diced Hass avocado tossed with crisp romaine lettuce, cool cucumber, and quartered farm-boiled egg.',
    image: '/src/assets/images/salad_avocado_bacon_1796022662112.jpg',
    artwork: 'salad-avocado-bacon',
    prepMinutes: 7,
    calories: 470,
    dietary: ['Dairy-Free', 'Caffeine-Free'],
    ingredients: ['Diced Avocado', 'Crispy Smoked Bacon', 'Boiled Egg', 'Cucumber', 'Romaine Lettuce'],
    featuredTag: 'Bacon & Avo',
    inStock: true,
    optionGroups: [SALAD_DRESSING_OPTION],
    addons: SALAD_ADDONS,
  },
  {
    id: 'pumpkin-soup-with-garlic-bread',
    name: 'Pumpkin Soup with Garlic Bread',
    category: 'Soup & Noodles',
    price: 3.0,
    description:
      'Velvety roasted golden pumpkin cream soup finished with fresh cream swirl and warm toasted garlic bread.',
    longDescription:
      'Sweet Kabocha and butternut pumpkin slow-roasted and pureed into a silky golden cream soup, garnished with cream swirl and served alongside crisp herb garlic bread.',
    image: '/src/assets/images/soup_pumpkin_garlic_1796022634982.jpg',
    artwork: 'soup-pumpkin-garlic',
    prepMinutes: 6,
    calories: 320,
    dietary: ['Vegetarian', 'Caffeine-Free'],
    ingredients: ['Roasted Pumpkin', 'Fresh Cream', 'Garlic Herb Bread', 'Toasted Pumpkin Seeds'],
    featuredTag: 'Warm Soup',
    inStock: true,
    optionGroups: [
      {
        id: 'bread-opt',
        title: 'Bread Serving',
        required: true,
        choices: [
          {id: 'garlic-bread', label: 'With Toasted Garlic Bread (2 pcs)', priceDelta: 0},
          {id: 'extra-bread', label: 'Extra Garlic Bread (4 pcs)', priceDelta: 1.0},
        ],
      },
    ],
    addons: [
      {id: 'extra-garlic-bread', label: 'Extra Garlic Bread (2 pcs)', price: 1.0},
      {id: 'croutons', label: 'Herb Sourdough Croutons', price: 0.75},
    ],
  },
  {
    id: 'tomato-soup-with-garlic-bread',
    name: 'Tomato Soup with Garlic Bread',
    category: 'Soup & Noodles',
    price: 3.0,
    description:
      'Rich vine-ripened tomato cream soup finished with cream swirl, basil oil, fresh basil leaves, and warm garlic bread.',
    longDescription:
      'Vibrant roasted tomatoes simmered with sweet basil and velvety cream, garnished with green herb oil and served with golden toasted garlic bread.',
    image: '/src/assets/images/soup_tomato_garlic_1796022634222.jpg',
    artwork: 'soup-tomato-garlic',
    prepMinutes: 6,
    calories: 310,
    dietary: ['Vegetarian', 'Caffeine-Free'],
    ingredients: ['Vine-Ripened Tomatoes', 'Fresh Basil', 'Cream Swirl', 'Garlic Herb Bread'],
    featuredTag: 'Warm Soup',
    inStock: true,
    optionGroups: [
      {
        id: 'bread-opt',
        title: 'Bread Serving',
        required: true,
        choices: [
          {id: 'garlic-bread', label: 'With Toasted Garlic Bread (2 pcs)', priceDelta: 0},
          {id: 'extra-bread', label: 'Extra Garlic Bread (4 pcs)', priceDelta: 1.0},
        ],
      },
    ],
    addons: [
      {id: 'extra-garlic-bread', label: 'Extra Garlic Bread (2 pcs)', price: 1.0},
      {id: 'parmesan', label: 'Shaved Aged Parmesan', price: 0.75},
    ],
  },
];
