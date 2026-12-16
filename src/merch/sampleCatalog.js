import phoneStandImg from '../assets/merch/phone-stand.webp'
import hoodieImg from '../assets/merch/cyber-builder-hoodie.webp'
import tshirtImg from '../assets/merch/cyber-builder-tshirt.webp'

/**
 * Local fallback preview catalog used when Supabase /api/store/catalog is unconfigured
 * or unreachable in local dev/static previews. Clearly labeled as placeholder/sample items.
 */

export const SAMPLE_CATEGORIES = [
  {
    id: 'cat-tshirts',
    name: 'T-Shirts',
    slug: 'tshirts',
    description: 'Cyber-builder graphic tees',
    is_active: true,
    sort_order: 1,
  },
  {
    id: 'cat-hoodies',
    name: 'Hoodies',
    slug: 'hoodies',
    description: 'Heavyweight builder fleece hoodies',
    is_active: true,
    sort_order: 2,
  },
  {
    id: 'cat-stands',
    name: 'Phone Stands',
    slug: 'phone-stands',
    description: 'Keychain & desk phone stands',
    is_active: true,
    sort_order: 3,
  },
]

const APPAREL_SIZES = ['S', 'M', 'L', 'XL']

function buildApparelVariants({ idPrefix, skuPrefix, price, compareAtPrice, stocks, imageUrl, alt }) {
  return APPAREL_SIZES.map((size, idx) => ({
    id: `${idPrefix}-${size.toLowerCase()}`,
    name: `Black / ${size}`,
    attributes: { color: 'Black', size },
    price,
    compare_at_price: compareAtPrice,
    stock: stocks[size] ?? 10,
    allow_backorder: true,
    sku: `${skuPrefix}-${size}`,
    is_active: true,
    images: [{ id: `img-${idPrefix}-${idx + 1}`, url: imageUrl, alt }],
  }))
}

const SAMPLE_STAND = {
  id: 'prod-sample-stand',
  name: 'SheBuilds Keychain Phone Stand',
  slug: 'shebuilds-keychain-phone-stand',
  description:
    'Foldable 3D-printed purple keychain phone stand embossed with SheBuilds Chennai. Pocket-sized convenience for desk setups, standup calls, and coding sprints.',
  category_id: 'cat-stands',
  category: SAMPLE_CATEGORIES[2],
  is_combo: false,
  base_price: 299,
  hsn_code: '3926',
  gst_rate: 18,
  price_includes_gst: true,
  is_active: true,
  is_featured: true,
  tags: ['stand', 'desk', 'sample'],
  variants: [
    {
      id: 'var-stand-purple',
      name: 'Purple / Standard',
      attributes: { color: 'Purple', size: 'Standard' },
      price: 299,
      compare_at_price: 399,
      stock: 30,
      allow_backorder: true,
      sku: 'SB-STN-PRP',
      is_active: true,
      images: [{ id: 'img-stand-1', url: phoneStandImg, alt: 'SheBuilds Keychain Phone Stand' }],
    },
  ],
}

const SAMPLE_HOODIE = {
  id: 'prod-sample-hoodie',
  name: 'SheBuilds Cyber-Builder Hoodie',
  slug: 'shebuilds-cyber-builder-hoodie',
  description:
    'Heavyweight 380 GSM jet-black fleece hoodie featuring the cyber-builder back print and chest emblem. Made for late-night deploys, hackathons, and women shaping tech.',
  category_id: 'cat-hoodies',
  category: SAMPLE_CATEGORIES[1],
  is_combo: false,
  base_price: 1299,
  hsn_code: '6110',
  gst_rate: 12,
  price_includes_gst: true,
  is_active: true,
  is_featured: true,
  tags: ['hoodie', 'fleece', 'sample'],
  variants: buildApparelVariants({
    idPrefix: 'var-hoodie-black',
    skuPrefix: 'SB-HD-BLK',
    price: 1299,
    compareAtPrice: 1599,
    stocks: { S: 10, M: 14, L: 9, XL: 8 },
    imageUrl: hoodieImg,
    alt: 'SheBuilds Cyber-Builder Hoodie',
  }),
}

const SAMPLE_TEE = {
  id: 'prod-sample-tee',
  name: 'SheBuilds Cyber-Builder T-Shirt',
  slug: 'shebuilds-cyber-builder-tshirt',
  description:
    'Breathable 240 GSM jet-black combed cotton tee featuring the signature cyber-builder back graphic and chest emblem. Everyday comfort built for women in tech.',
  category_id: 'cat-tshirts',
  category: SAMPLE_CATEGORIES[0],
  is_combo: false,
  base_price: 599,
  hsn_code: '6109',
  gst_rate: 5,
  price_includes_gst: true,
  is_active: true,
  is_featured: true,
  tags: ['tshirt', 'apparel', 'sample'],
  variants: buildApparelVariants({
    idPrefix: 'var-tee-black',
    skuPrefix: 'SB-TEE-BLK',
    price: 599,
    compareAtPrice: 799,
    stocks: { S: 12, M: 18, L: 12, XL: 10 },
    imageUrl: tshirtImg,
    alt: 'SheBuilds Cyber-Builder T-Shirt',
  }),
}

export const SAMPLE_PRODUCTS = [SAMPLE_STAND, SAMPLE_HOODIE, SAMPLE_TEE]

export const SAMPLE_DELIVERY_METHODS = [
  {
    id: 'dm-event-pickup',
    name: 'Free Event Pickup',
    type: 'NEXT_EVENT',
    description: 'Pick up at the next SheBuilds Tamil Nadu meetup',
    price: 0,
    estimated_days: 'Next meetup',
    is_active: true,
    sort_order: 1,
  },
  {
    id: 'dm-standard',
    name: 'Standard Pan-India Shipping',
    type: 'STANDARD',
    description: 'Tracked courier delivery across India',
    price: 79,
    estimated_days: '5–7 business days',
    is_active: true,
    sort_order: 2,
  },
]
