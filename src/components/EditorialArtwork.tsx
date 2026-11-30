import {useState} from 'react';
import {UtensilsCrossed} from 'lucide-react';
import {ArtworkVariant} from '../types/store';

interface ProductVisualProps {
  image?: string;
  artwork?: ArtworkVariant;
  title: string;
  category: string;
  className?: string;
}

export function ProductVisual({
  image,
  artwork,
  title,
  category,
  className = '',
}: ProductVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (image && !imgFailed) {
    return (
      <img
        src={image}
        alt={title}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  if (artwork) {
    return <ArtisanalSvgArtwork variant={artwork} title={title} />;
  }

  return (
    <div
      className={`w-full h-full bg-gradient-to-br from-[#F2F2EF] to-[#E6E6E1] flex flex-col items-center justify-center p-6 text-center ${className}`}
    >
      <UtensilsCrossed className="w-7 h-7 text-[#1B4332] mb-2 opacity-75" />
      <span className="text-xs uppercase tracking-widest text-[#52525B]">{category}</span>
      <span className="mt-1 font-medium text-sm text-[#18181B]">{title}</span>
    </div>
  );
}

type DrinkSilhouette = 'boba' | 'soda' | 'coffee' | 'frappe' | 'summer';

interface DrinkStyleConfig {
  silhouette: DrinkSilhouette;
  bg: string;
  frameStroke: string;
  topColor: string;
  bottomColor: string;
  accentColor: string;
  labelTop: string;
  labelSub: string;
  garnish?: 'citrus' | 'mint' | 'berry' | 'bear' | 'pea-flower' | 'espresso-float';
}

const DRINK_STYLES: Partial<Record<ArtworkVariant, DrinkStyleConfig>> = {
  // Torched Brown Sugar & Milk Teas
  'boba-memory-tea': {
    silhouette: 'boba',
    bg: '#F3ECE4',
    frameStroke: '#DFD2C3',
    topColor: '#D6A87C',
    bottomColor: '#8B5A36',
    accentColor: '#4B2814',
    labelTop: 'MEMORY TEA',
    labelSub: 'TORCHED BROWN SUGAR',
    garnish: 'bear',
  },
  'boba-matcha': {
    silhouette: 'boba',
    bg: '#ECF1E8',
    frameStroke: '#D0DBC8',
    topColor: '#87A96B',
    bottomColor: '#567841',
    accentColor: '#4B2814',
    labelTop: 'MEMORY MATCHA',
    labelSub: 'UJI GREEN TEA · BOBA',
    garnish: 'bear',
  },
  'boba-thai-tea': {
    silhouette: 'boba',
    bg: '#F5EAE0',
    frameStroke: '#E4CEB8',
    topColor: '#E5823E',
    bottomColor: '#BA541A',
    accentColor: '#4B2814',
    labelTop: 'ICED THAI TEA',
    labelSub: 'TORCHED CREAM FOAM',
    garnish: 'bear',
  },
  'boba-chocolate': {
    silhouette: 'boba',
    bg: '#EFE9E4',
    frameStroke: '#D8CCC3',
    topColor: '#7B4C36',
    bottomColor: '#432518',
    accentColor: '#2B160D',
    labelTop: 'MEMORY CHOC',
    labelSub: 'DARK COCOA · PEARLS',
    garnish: 'bear',
  },
  'boba-coffee': {
    silhouette: 'boba',
    bg: '#F1ECE6',
    frameStroke: '#DCD1C5',
    topColor: '#B88B63',
    bottomColor: '#6D482B',
    accentColor: '#3B2110',
    labelTop: 'MEMORY COFFEE',
    labelSub: 'ROASTED ESPRESSO',
    garnish: 'bear',
  },
  'boba-fresh-milk': {
    silhouette: 'boba',
    bg: '#F4F1EC',
    frameStroke: '#E0DAD0',
    topColor: '#FAF6F0',
    bottomColor: '#E4D3BC',
    accentColor: '#5A3118',
    labelTop: 'FRESH MILK',
    labelSub: 'BROWN SUGAR BRÛLÉE',
    garnish: 'bear',
  },

  // Butterfly Pea & Fruit Sodas
  'soda-mint-pea': {
    silhouette: 'soda',
    bg: '#EAF2F1',
    frameStroke: '#CBE0DD',
    topColor: '#3E2E8C',
    bottomColor: '#139A94',
    accentColor: '#7ED4C2',
    labelTop: 'MINT LEMON',
    labelSub: 'BUTTERFLY PEA SODA',
    garnish: 'mint',
  },
  'soda-blue-lychee': {
    silhouette: 'soda',
    bg: '#EAF3F8',
    frameStroke: '#C8E0EE',
    topColor: '#DDF3FC',
    bottomColor: '#1B9CE5',
    accentColor: '#7ED0F7',
    labelTop: 'BLUE SODA',
    labelSub: 'LYCHEE SPARKLER',
    garnish: 'citrus',
  },
  'soda-lemon': {
    silhouette: 'soda',
    bg: '#F7F3E8',
    frameStroke: '#E7DFC5',
    topColor: '#FFF8DE',
    bottomColor: '#F3D267',
    accentColor: '#D94B5A',
    labelTop: 'LEMON SODA',
    labelSub: 'CITRUS · RED PEARLS',
    garnish: 'citrus',
  },
  'soda-strawberry-pea': {
    silhouette: 'soda',
    bg: '#F6EAEF',
    frameStroke: '#E4CAD5',
    topColor: '#4E3B8A',
    bottomColor: '#D42A4C',
    accentColor: '#F68CA1',
    labelTop: 'STRAWBERRY',
    labelSub: 'BUTTERFLY PEA SODA',
    garnish: 'berry',
  },
  'soda-peach-pea': {
    silhouette: 'soda',
    bg: '#F5EFEA',
    frameStroke: '#E3D4C8',
    topColor: '#473682',
    bottomColor: '#F69D42',
    accentColor: '#FCD18E',
    labelTop: 'PEACH PEA',
    labelSub: 'LAYERED BOTANICAL SODA',
    garnish: 'mint',
  },
  'soda-peach-yuzu': {
    silhouette: 'soda',
    bg: '#F7F2EA',
    frameStroke: '#E8DAC6',
    topColor: '#FFF5DF',
    bottomColor: '#F7B44E',
    accentColor: '#FDE4A6',
    labelTop: 'PEACH YUZU',
    labelSub: 'SPARKLING CITRUS',
    garnish: 'citrus',
  },

  // Coffee Menu & Orange Specials
  'coffee-espresso': {
    silhouette: 'coffee',
    bg: '#F0ECE7',
    frameStroke: '#DCD3C9',
    topColor: '#A97447',
    bottomColor: '#3B2214',
    accentColor: '#D8B384',
    labelTop: 'ESPRESSO',
    labelSub: 'HOT OR ICED SHOT',
  },
  'coffee-americano': {
    silhouette: 'coffee',
    bg: '#EFECE8',
    frameStroke: '#DAD3CA',
    topColor: '#5B3720',
    bottomColor: '#24140B',
    accentColor: '#9C6F4E',
    labelTop: 'AMERICANO',
    labelSub: 'SINGLE ORIGIN · CRISP',
  },
  'coffee-latte': {
    silhouette: 'coffee',
    bg: '#F2EEE8',
    frameStroke: '#DFD7CC',
    topColor: '#F5EFE6',
    bottomColor: '#B58459',
    accentColor: '#7A4E2D',
    labelTop: 'CAFÉ LATTE',
    labelSub: 'SILKY MILK · ESPRESSO',
  },
  'coffee-cappuccino': {
    silhouette: 'coffee',
    bg: '#F2EDE7',
    frameStroke: '#DFD5C9',
    topColor: '#FAF6F0',
    bottomColor: '#A8764C',
    accentColor: '#5E381E',
    labelTop: 'CAPPUCCINO',
    labelSub: 'MICROFOAM · COCOA',
  },
  'coffee-mocha': {
    silhouette: 'coffee',
    bg: '#EFEAE6',
    frameStroke: '#DAD0C7',
    topColor: '#8B5A3B',
    bottomColor: '#3E2216',
    accentColor: '#D8B498',
    labelTop: 'ICED MOCHA',
    labelSub: 'DARK COCOA · ESPRESSO',
  },
  'coffee-caramel': {
    silhouette: 'coffee',
    bg: '#F4EFE7',
    frameStroke: '#E3D7C7',
    topColor: '#F7F1E8',
    bottomColor: '#C58A4B',
    accentColor: '#9B581E',
    labelTop: 'CARAMEL',
    labelSub: 'MACCHIATO DRIZZLE',
  },
  'coffee-mint': {
    silhouette: 'coffee',
    bg: '#EAF2EE',
    frameStroke: '#CBE0D6',
    topColor: '#6E4930',
    bottomColor: '#54B799',
    accentColor: '#D2EFE5',
    labelTop: 'MINT',
    labelSub: 'ICED MACCHIATO',
    garnish: 'mint',
  },
  'coffee-hazelnut': {
    silhouette: 'coffee',
    bg: '#F2EDE6',
    frameStroke: '#DFD5C6',
    topColor: '#F3ECE2',
    bottomColor: '#9F6A3C',
    accentColor: '#663E1E',
    labelTop: 'HAZELNUT',
    labelSub: 'ROASTED MACCHIATO',
  },
  'special-orange-juice': {
    silhouette: 'summer',
    bg: '#FAF2E6',
    frameStroke: '#ECE0C6',
    topColor: '#FFC23C',
    bottomColor: '#F08319',
    accentColor: '#FFE08A',
    labelTop: 'FRESH ORANGE',
    labelSub: 'COLD-PRESSED 100%',
    garnish: 'citrus',
  },
  'special-orange-americano': {
    silhouette: 'summer',
    bg: '#F5EDE4',
    frameStroke: '#E4D4C3',
    topColor: '#331D11',
    bottomColor: '#F1881C',
    accentColor: '#FFD573',
    labelTop: 'ORANGE',
    labelSub: 'ESPRESSO AMERICANO',
    garnish: 'espresso-float',
  },

  // Frappe Menu
  'frappe-green-tea': {
    silhouette: 'frappe',
    bg: '#ECF2E9',
    frameStroke: '#CEDDC8',
    topColor: '#8FB56E',
    bottomColor: '#679348',
    accentColor: '#FFFFFF',
    labelTop: 'GREEN TEA',
    labelSub: 'BLENDED MATCHA FRAPPE',
  },
  'frappe-coffee': {
    silhouette: 'frappe',
    bg: '#F2ECE5',
    frameStroke: '#DFD3C6',
    topColor: '#C59A72',
    bottomColor: '#9A6C45',
    accentColor: '#F6E7D7',
    labelTop: 'COFFEE FRAPPE',
    labelSub: 'VELVET ROAST BLEND',
  },
  'frappe-caramel': {
    silhouette: 'frappe',
    bg: '#F6F1E8',
    frameStroke: '#E6DBC8',
    topColor: '#FBF7EE',
    bottomColor: '#E7CEA4',
    accentColor: '#C87828',
    labelTop: 'CARAMEL CREAM',
    labelSub: 'BLENDED MILK FRAPPE',
  },
  'frappe-chocolate': {
    silhouette: 'frappe',
    bg: '#EFEAE7',
    frameStroke: '#DAD0CB',
    topColor: '#684132',
    bottomColor: '#482B20',
    accentColor: '#FFFFFF',
    labelTop: 'CHOCOLATE',
    labelSub: 'RICH COCOA FRAPPE',
  },
  'frappe-pea-lime': {
    silhouette: 'frappe',
    bg: '#F0EDF6',
    frameStroke: '#D8CFE8',
    topColor: '#9C82D4',
    bottomColor: '#795EC0',
    accentColor: '#F6E06B',
    labelTop: 'PEA & LIME',
    labelSub: 'BUTTERFLY PEA FRAPPE',
    garnish: 'citrus',
  },

  // Summer Drink Menu
  'summer-bael-juice': {
    silhouette: 'summer',
    bg: '#F3EBE5',
    frameStroke: '#E1D0C4',
    topColor: '#994722',
    bottomColor: '#66280E',
    accentColor: '#D67C49',
    labelTop: 'BAEL FRUIT',
    labelSub: 'ROASTED HERBAL JUICE',
    garnish: 'mint',
  },
  'summer-plum-soda': {
    silhouette: 'summer',
    bg: '#F4F0EA',
    frameStroke: '#E1D9CD',
    topColor: '#FBF9F6',
    bottomColor: '#D6AC72',
    accentColor: '#4A439B',
    labelTop: 'PLUM SODA',
    labelSub: 'SALTED PLUM SPARKLER',
    garnish: 'pea-flower',
  },
  'summer-lychee-rose': {
    silhouette: 'summer',
    bg: '#F7EEF1',
    frameStroke: '#E7D1D9',
    topColor: '#FBF5F7',
    bottomColor: '#EB97AF',
    accentColor: '#E04D78',
    labelTop: 'LYCHEE ROSE',
    labelSub: 'FLORAL FRUIT COOLER',
    garnish: 'pea-flower',
  },
  'summer-mixed-berry': {
    silhouette: 'summer',
    bg: '#F3ECF1',
    frameStroke: '#DFCEDB',
    topColor: '#D8B9CC',
    bottomColor: '#692347',
    accentColor: '#A83265',
    labelTop: 'MIXED BERRY',
    labelSub: 'FOREST COMPOTE JUICE',
    garnish: 'berry',
  },
};

function ArtisanalSvgArtwork({variant, title}: {variant: ArtworkVariant; title: string}) {
  const drinkCfg = DRINK_STYLES[variant];
  if (drinkCfg) {
    return <DrinkSvgCard cfg={drinkCfg} id={variant} title={title} />;
  }

  if (variant === 'yuzu-spritz') {
    return (
      <div
        role="img"
        aria-label={title}
        className="w-full h-full bg-[#EFEFE9] flex items-center justify-center p-6 relative overflow-hidden"
      >
        <svg viewBox="0 0 320 240" className="w-full h-full max-h-[220px]" fill="none">
          <rect x="28" y="20" width="264" height="200" rx="8" stroke="#D4D4CE" strokeWidth="1" />
          <rect x="132" y="42" width="56" height="148" rx="10" fill="#F9F9F8" stroke="#18181B" strokeWidth="1.6" />
          <rect x="148" y="26" width="24" height="16" rx="2" fill="#1B4332" />
          <rect x="138" y="88" width="44" height="66" fill="#FFFFFF" stroke="#18181B" strokeWidth="1" />
          <line x1="144" y1="102" x2="176" y2="102" stroke="#1B4332" strokeWidth="2" />
          <text x="160" y="120" textAnchor="middle" fill="#18181B" fontSize="9" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            YUZU
          </text>
          <text x="160" y="132" textAnchor="middle" fill="#52525B" fontSize="7" fontFamily="Plus Jakarta Sans, sans-serif">
            ROSEMARY
          </text>
          <text x="160" y="144" textAnchor="middle" fill="#1B4332" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
            330 ML
          </text>
          <circle cx="95" cy="148" r="24" fill="#F6E6A9" stroke="#18181B" strokeWidth="1.4" />
          <circle cx="95" cy="148" r="18" stroke="#1B4332" strokeWidth="1" strokeDasharray="3 3" />
          <path d="M216 168 C222 135, 228 112, 236 86" stroke="#1B4332" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M222 140 L209 130 M225 126 L239 118 M229 110 L216 100 M233 97 L245 90" stroke="#1B4332" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (variant === 'hibiscus-shrub') {
    return (
      <div
        role="img"
        aria-label={title}
        className="w-full h-full bg-[#F1EEEB] flex items-center justify-center p-6 relative overflow-hidden"
      >
        <svg viewBox="0 0 320 240" className="w-full h-full max-h-[220px]" fill="none">
          <rect x="28" y="20" width="264" height="200" rx="8" stroke="#DCD6CF" strokeWidth="1" />
          <path
            d="M148 36 H172 V58 C184 68 190 80 190 96 V184 C190 190 185 194 179 194 H141 C135 194 130 190 130 184 V96 C130 80 136 68 148 58 Z"
            fill="#88293A"
            stroke="#18181B"
            strokeWidth="1.6"
          />
          <rect x="146" y="26" width="28" height="10" rx="2" fill="#18181B" />
          <rect x="135" y="100" width="50" height="68" fill="#F9F9F8" stroke="#18181B" strokeWidth="1" />
          <circle cx="160" cy="116" r="6" fill="#88293A" />
          <text x="160" y="135" textAnchor="middle" fill="#18181B" fontSize="8.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            HIBISCUS
          </text>
          <text x="160" y="147" textAnchor="middle" fill="#52525B" fontSize="7" fontFamily="Plus Jakarta Sans, sans-serif">
            GINGER SHRUB
          </text>
          <text x="160" y="159" textAnchor="middle" fill="#1B4332" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
            500 ML
          </text>
          <path d="M88 158 C78 140 90 124 104 134 C112 140 105 158 88 158 Z" stroke="#88293A" strokeWidth="1.5" fill="#F4D7DC" />
          <path d="M228 154 C216 144 220 126 236 130 C248 134 240 152 228 154 Z" stroke="#1B4332" strokeWidth="1.5" />
        </svg>
      </div>
    );
  }

  if (variant === 'country-levain') {
    return (
      <div
        role="img"
        aria-label={title}
        className="w-full h-full bg-[#F2F0EB] flex items-center justify-center p-6 relative overflow-hidden"
      >
        <svg viewBox="0 0 320 240" className="w-full h-full max-h-[220px]" fill="none">
          <rect x="28" y="20" width="264" height="200" rx="8" stroke="#DDD8CE" strokeWidth="1" />
          <ellipse cx="160" cy="166" rx="94" ry="20" fill="#E6E1D5" stroke="#18181B" strokeWidth="1.2" />
          <path
            d="M86 154 C86 102 118 76 160 76 C202 76 234 102 234 154 C234 162 222 168 160 168 C98 168 86 162 86 154 Z"
            fill="#C89D6C"
            stroke="#18181B"
            strokeWidth="1.6"
          />
          <path d="M122 104 C144 92 178 92 200 106" stroke="#F9F9F8" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M112 126 C138 116 182 116 208 128" stroke="#5A3E24" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M68 92 L106 130" stroke="#1B4332" strokeWidth="1.4" strokeLinecap="round" />
          <ellipse cx="76" cy="96" rx="5" ry="2.5" transform="rotate(-45 76 96)" fill="#1B4332" />
          <ellipse cx="86" cy="106" rx="5" ry="2.5" transform="rotate(-45 86 106)" fill="#1B4332" />
          <text x="160" y="54" textAnchor="middle" fill="#52525B" fontSize="9" letterSpacing="2" fontFamily="JetBrains Mono, monospace">
            48-HOUR FERMENT
          </text>
        </svg>
      </div>
    );
  }

  if (
    variant.startsWith('western-') ||
    variant.startsWith('salad-') ||
    variant.startsWith('soup-')
  ) {
    return (
      <div
        role="img"
        aria-label={title}
        className="w-full h-full bg-[#F3F1EC] flex items-center justify-center p-6 relative overflow-hidden"
      >
        <svg viewBox="0 0 320 240" className="w-full h-full max-h-[220px]" fill="none">
          <rect x="28" y="20" width="264" height="200" rx="8" stroke="#DFDCD3" strokeWidth="1" />
          <circle cx="160" cy="126" r="64" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.6" />
          <circle cx="160" cy="126" r="50" stroke="#E4E4E7" strokeWidth="1.2" />
          <path
            d="M128 124 C136 108 184 108 192 124 C196 138 180 150 160 150 C140 150 124 138 128 124 Z"
            fill={variant.startsWith('salad-') ? '#40916C' : variant.startsWith('soup-') ? '#E07A2E' : '#C87D4B'}
            stroke="#18181B"
            strokeWidth="1.2"
          />
          <text
            x="160"
            y="46"
            textAnchor="middle"
            fill="#52525B"
            fontSize="8.5"
            letterSpacing="1.8"
            fontFamily="JetBrains Mono, monospace"
          >
            WESTERN KITCHEN
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={title}
      className="w-full h-full bg-[#EFF1EE] flex items-center justify-center p-6 relative overflow-hidden"
    >
      <svg viewBox="0 0 320 240" className="w-full h-full max-h-[220px]" fill="none">
        <rect x="28" y="20" width="264" height="200" rx="8" stroke="#D4D9D2" strokeWidth="1" />
        <rect x="76" y="88" width="168" height="92" rx="4" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.6" />
        <path d="M76 112 H244" stroke="#18181B" strokeWidth="1.2" />
        <path d="M132 88 V72 C132 65 138 62 144 62 H176 C182 62 188 65 188 72 V88" stroke="#1B4332" strokeWidth="2.2" />
        <line x1="132" y1="112" x2="132" y2="180" stroke="#E4E4E7" strokeWidth="1.2" />
        <line x1="188" y1="112" x2="188" y2="180" stroke="#E4E4E7" strokeWidth="1.2" />
        <rect x="139" y="124" width="42" height="42" rx="21" stroke="#1B4332" strokeWidth="1.2" />
        <text x="160" y="143" textAnchor="middle" fill="#18181B" fontSize="7.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          TABLE
        </text>
        <text x="160" y="153" textAnchor="middle" fill="#1B4332" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
          FOR TWO
        </text>
        <text x="160" y="48" textAnchor="middle" fill="#52525B" fontSize="9" letterSpacing="2" fontFamily="JetBrains Mono, monospace">
          CURATED PAIRING CRATE
        </text>
      </svg>
    </div>
  );
}

function DrinkSvgCard({
  cfg,
  id,
  title,
}: {
  cfg: DrinkStyleConfig;
  id: string;
  title: string;
}) {
  const gradId = `grad-${id}`;
  const clipId = `clip-${id}`;

  return (
    <div
      role="img"
      aria-label={title}
      style={{backgroundColor: cfg.bg}}
      className="w-full h-full flex items-center justify-center p-4 relative overflow-hidden"
    >
      <svg viewBox="0 0 320 240" className="w-full h-full max-h-[220px]" fill="none">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={cfg.topColor} />
            <stop offset="100%" stopColor={cfg.bottomColor} />
          </linearGradient>
          <clipPath id={clipId}>
            <path d="M118 78 H202 L192 186 C191 193 185 198 178 198 H142 C135 198 129 193 128 186 Z" />
          </clipPath>
        </defs>

        <rect x="24" y="18" width="272" height="204" rx="10" stroke={cfg.frameStroke} strokeWidth="1.2" />

        {/* Subtle Table Shadow */}
        <ellipse cx="160" cy="202" rx="46" ry="7" fill="#18181B" fillOpacity="0.08" />

        {/* Straw for iced/frappe/soda/summer drinks */}
        {cfg.silhouette !== 'coffee' && (
          <path d="M174 32 L166 84" stroke="#18181B" strokeWidth="3.2" strokeLinecap="round" />
        )}

        {/* Whipped cream dome for Frappes */}
        {cfg.silhouette === 'frappe' && (
          <g>
            <path
              d="M122 78 C122 56 140 46 160 44 C180 46 198 56 198 78 Z"
              fill="#FFFFFF"
              stroke="#18181B"
              strokeWidth="1.3"
            />
            <path d="M135 66 C148 60 172 60 185 66" stroke={cfg.accentColor} strokeWidth="2.4" strokeLinecap="round" />
            <path d="M144 54 C155 50 166 50 176 55" stroke={cfg.accentColor} strokeWidth="2" strokeLinecap="round" />
          </g>
        )}

        {/* Cute Bear Foam Topper accent for Boba Milk Teas */}
        {cfg.silhouette === 'boba' && cfg.garnish === 'bear' && (
          <g>
            <circle cx="141" cy="60" r="8" fill="#FBF8F3" stroke="#18181B" strokeWidth="1.2" />
            <circle cx="179" cy="60" r="8" fill="#FBF8F3" stroke="#18181B" strokeWidth="1.2" />
            <ellipse cx="160" cy="70" rx="28" ry="16" fill="#FBF8F3" stroke="#18181B" strokeWidth="1.2" />
            <circle cx="151" cy="67" r="1.8" fill="#18181B" />
            <circle cx="169" cy="67" r="1.8" fill="#18181B" />
            <ellipse cx="160" cy="72" rx="4" ry="2.8" fill="#D4A373" />
          </g>
        )}

        {/* Citrus / Mint / Berry / Pea Flower Garnishes */}
        {cfg.garnish === 'citrus' && (
          <g>
            <circle cx="195" cy="76" r="16" fill="#FCD34D" stroke="#18181B" strokeWidth="1.3" />
            <circle cx="195" cy="76" r="11" fill="#FEF3C7" stroke="#D97706" strokeWidth="1" strokeDasharray="3 2" />
          </g>
        )}
        {cfg.garnish === 'mint' && (
          <g>
            <path d="M182 78 C184 62 198 56 205 64 C199 75 188 79 182 78 Z" fill="#2D6A4F" stroke="#18181B" strokeWidth="1.1" />
            <path d="M174 76 C168 62 178 52 188 58 C188 68 180 75 174 76 Z" fill="#40916C" stroke="#18181B" strokeWidth="1.1" />
          </g>
        )}
        {cfg.garnish === 'berry' && (
          <g>
            <circle cx="144" cy="74" r="7" fill="#C9184A" stroke="#18181B" strokeWidth="1.1" />
            <circle cx="158" cy="72" r="8" fill="#A4133C" stroke="#18181B" strokeWidth="1.1" />
            <circle cx="174" cy="74" r="6.5" fill="#432874" stroke="#18181B" strokeWidth="1.1" />
          </g>
        )}
        {cfg.garnish === 'pea-flower' && (
          <g>
            <circle cx="145" cy="72" r="9" fill="#4C3DB5" stroke="#18181B" strokeWidth="1.1" />
            <circle cx="145" cy="72" r="3" fill="#FDE68A" />
            <path d="M174 76 C176 62 190 56 197 64 C191 74 180 78 174 76 Z" fill="#40916C" stroke="#18181B" strokeWidth="1.1" />
          </g>
        )}
        {cfg.garnish === 'espresso-float' && (
          <g>
            <circle cx="195" cy="76" r="15" fill="#FB923C" stroke="#18181B" strokeWidth="1.2" />
            <path d="M172 76 C176 62 190 58 194 66" stroke="#2D6A4F" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}

        {/* Cup Body & Gradient Liquid Fill */}
        <g clipPath={`url(#${clipId})`}>
          <rect x="114" y="76" width="92" height="126" fill={`url(#${gradId})`} />

          {/* Ice cubes for soda / iced coffee / summer */}
          {(cfg.silhouette === 'soda' || cfg.silhouette === 'summer') && (
            <g fill="#FFFFFF" fillOpacity="0.28" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1">
              <rect x="132" y="88" width="22" height="20" rx="4" transform="rotate(-10 132 88)" />
              <rect x="164" y="92" width="22" height="20" rx="4" transform="rotate(12 164 92)" />
              <rect x="148" y="114" width="20" height="18" rx="4" transform="rotate(6 148 114)" />
            </g>
          )}

          {/* Brown sugar tiger stripes & pearls for Milk Tea & Boba */}
          {cfg.silhouette === 'boba' && (
            <g>
              <path
                d="M122 92 C136 112 130 134 144 156 M152 86 C164 110 154 134 172 162 M180 90 C192 114 176 138 190 162"
                stroke={cfg.accentColor}
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeOpacity="0.72"
              />
              {/* Boba pearls at bottom */}
              <g fill="#1F140E">
                <circle cx="136" cy="186" r="5" />
                <circle cx="147" cy="189" r="5" />
                <circle cx="159" cy="186" r="5.2" />
                <circle cx="171" cy="189" r="5" />
                <circle cx="182" cy="185" r="4.8" />
                <circle cx="141" cy="176" r="4.6" />
                <circle cx="154" cy="177" r="4.8" />
                <circle cx="167" cy="176" r="4.8" />
                <circle cx="179" cy="175" r="4.5" />
              </g>
            </g>
          )}

          {/* Red/fruit pearls in Lemon Soda */}
          {id === 'soda-lemon' && (
            <g fill="#E11D48" fillOpacity="0.85">
              <circle cx="140" cy="96" r="4" />
              <circle cx="152" cy="92" r="4" />
              <circle cx="165" cy="98" r="4" />
              <circle cx="177" cy="93" r="4" />
              <circle cx="146" cy="105" r="3.5" />
              <circle cx="170" cy="106" r="3.5" />
            </g>
          )}

          {/* Center Cream Stamp */}
          <rect x="131" y="122" width="58" height="36" rx="4" fill="#FFFFFF" fillOpacity="0.92" stroke="#18181B" strokeWidth="0.9" />
        </g>

        {/* Outer Cup Contour & Rim */}
        <path
          d="M118 78 H202 L192 186 C191 193 185 198 178 198 H142 C135 198 129 193 128 186 Z"
          stroke="#18181B"
          strokeWidth="1.6"
        />
        <line x1="114" y1="78" x2="206" y2="78" stroke="#18181B" strokeWidth="2" strokeLinecap="round" />

        {/* Stamp Typography inside cup label */}
        <text
          x="160"
          y="137"
          textAnchor="middle"
          fill="#18181B"
          fontSize="7.4"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          {cfg.labelTop}
        </text>
        <text
          x="160"
          y="149"
          textAnchor="middle"
          fill="#52525B"
          fontSize="4.6"
          fontWeight="600"
          fontFamily="JetBrains Mono, monospace"
        >
          {cfg.labelSub.slice(0, 18)}
        </text>

        {/* Bottom Caption */}
        <text
          x="160"
          y="35"
          textAnchor="middle"
          fill="#52525B"
          fontSize="7.5"
          letterSpacing="1.6"
          fontFamily="JetBrains Mono, monospace"
        >
          HOUSE CAFE BAR
        </text>
      </svg>
    </div>
  );
}
