export type ProductCategory = 'Tops' | 'Bottoms' | 'Sets';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  fabricNote: string;
  priceNaira: number;
  image: string;
  alt: string;
  sizes: string[];
  paystackUrl: string;
  fitNote: string;
  imageClassName?: string;
}

export const WHATSAPP_NUMBER = '2349055217753';
export const WHATSAPP_DISPLAY = '09055217753';

export const PAYCOM_ACCOUNT = {
  bankName: 'Paycom (OPay)',
  accountNumber: '9055217753',
  accountName: 'WainSzn',
};

export const SOCIAL_LINKS = {
  tiktok: 'https://www.tiktok.com/@wainszn',
  x: 'https://x.com/wainszn',
  whatsapp: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'How far WainSzn! I get question about the current drop.'
  )}`,
};

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}

export function buildWhatsAppOrderUrl(params: {
  itemName: string;
  size: string;
  priceNaira: number;
  customerName?: string;
  deliveryAddress?: string;
}): string {
  const { itemName, size, priceNaira, customerName, deliveryAddress } = params;
  const cleanName = customerName?.trim() || '[Your Name]';
  const cleanAddress = deliveryAddress?.trim() || '[Your Delivery Address]';

  const message = [
    'I want to order from WainSzn:',
    `Item: ${itemName}`,
    `Size: ${size}`,
    `Price: ${formatNaira(priceNaira)}`,
    `Name: ${cleanName}`,
    `Delivery Address: ${cleanAddress}`,
  ].join('\n');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const PRODUCTS: Product[] = [
  {
    id: 'rhinestone-fitted-tee',
    name: 'WainSzn Rhinestone Fitted Tee',
    category: 'Tops',
    fabricNote: 'Stretch Heavy Cotton · Crystal Print',
    priceNaira: 28000,
    image: '/assets/aistudio/23132FEB-6F22-4334-9548-AE1873AC6101_290ab3bd.jpeg',
    alt: 'Black fitted WainSzn crewneck t-shirt featuring sparkling crystal rhinestone logo across chest',
    sizes: ['S', 'M', 'L', 'XL'],
    paystackUrl: 'https://paystack.com/pay/wainszn-rhinestone-tee',
    fitNote: 'Tailored body-contour fit with high-shine crystal chest lettering.',
    imageClassName: 'object-center scale-[1.12] group-hover:scale-[1.15]',
  },
  {
    id: 'red-trim-ribbed-tank',
    name: 'WainSzn Red-Trim Ribbed Tank',
    category: 'Tops',
    fabricNote: 'Ribbed Cotton · Ringer Trim',
    priceNaira: 22000,
    image: '/assets/aistudio/A76C4592-20D0-4B4B-86E6-DC6772B7A15F_89e5d01b.jpeg',
    alt: 'Black ribbed sleeveless WainSzn tank top with bold red collar and armhole binding',
    sizes: ['S', 'M', 'L', 'XL'],
    paystackUrl: 'https://paystack.com/pay/wainszn-red-trim-tank',
    fitNote: 'Breathable ribbed knit with crimson binding and signature chest motif.',
    imageClassName: 'object-center',
  },
  {
    id: 'solar-fleece-shorts',
    name: 'WainSzn Solar Fleece Shorts',
    category: 'Bottoms',
    fabricNote: 'Heavyweight Terry Cotton',
    priceNaira: 25000,
    image: '/assets/aistudio/4AA96CB6-5AAB-47A8-B6CC-88120BEA459C_330596c0.jpeg',
    alt: 'Bright yellow WainSzn streetwear fleece shorts with bold front graphic and cream drawcords',
    sizes: ['S', 'M', 'L', 'XL'],
    paystackUrl: 'https://paystack.com/pay/wainszn-solar-shorts',
    fitNote: 'Above-knee relaxed cut with deep pockets and thick rope drawcords.',
    imageClassName: 'object-center',
  },
  {
    id: 'cenvault-mockneck-tank',
    name: 'Cenvault x WainSzn Mock-Neck Tank',
    category: 'Tops',
    fabricNote: 'Collab Drop · Structured Rib',
    priceNaira: 26000,
    image: '/assets/aistudio/IMG_9009_aa938e4c.jpeg',
    alt: 'Crisp white sleeveless mock-neck compression top with Cenvault x WainSzn chest print',
    sizes: ['S', 'M', 'L', 'XL'],
    paystackUrl: 'https://paystack.com/pay/cenvault-wainszn-tank',
    fitNote: 'Clean high-collar sleeveless cut from our Cenvault capsule collab.',
    imageClassName: 'object-center',
  },
  {
    id: 'contrast-stitch-denim-set',
    name: 'WainSzn Contrast-Stitch Denim Set',
    category: 'Sets',
    fabricNote: 'Raw Black Denim · 2-Piece Set',
    priceNaira: 85000,
    image: '/assets/aistudio/150523710_1794529274467198_1171efeb.jpeg',
    alt: 'Two-piece black denim short-sleeve work shirt and wide-leg jeans with white contrast stitching and WainSzn embroidery',
    sizes: ['S', 'M', 'L', 'XL'],
    paystackUrl: 'https://paystack.com/pay/wainszn-denim-set',
    fitNote: 'Full matching boxy utility shirt and wide-leg contrast-stitch denim.',
    imageClassName: 'object-center',
  },
  {
    id: 'gothic-yellow-tank',
    name: 'WainSzn Gothic Yellow Tank',
    category: 'Tops',
    fabricNote: 'Ribbed Jersey · Old English Print',
    priceNaira: 20000,
    image: '/assets/aistudio/982359253_1794530413888881_86075cdc.jpeg',
    alt: 'Vibrant neon-yellow ribbed tank top featuring black Old English WainSzn print',
    sizes: ['S', 'M', 'L', 'XL'],
    paystackUrl: 'https://paystack.com/pay/wainszn-gothic-yellow-tank',
    fitNote: 'Standout neon-yellow stretch rib built for warm Naija days.',
    imageClassName: 'object-center',
  },
  {
    id: 'heritage-knit-polo',
    name: 'WainSzn Heritage Knit Polo',
    category: 'Tops',
    fabricNote: 'Pique Knit · Cream & Forest',
    priceNaira: 42000,
    image: '/assets/aistudio/929282057_1794588374026474_7ace390e.jpeg',
    alt: 'Cream knit V-neck polo shirt with forest-green striped collar, cuffs, and embroidered WainSzn chest crest',
    sizes: ['S', 'M', 'L', 'XL'],
    paystackUrl: 'https://paystack.com/pay/wainszn-heritage-polo',
    fitNote: 'Retro open-collar knit polo with custom chest emblem.',
    imageClassName: 'object-center',
  },
  {
    id: 'script-black-tank',
    name: 'WainSzn Script Black Tank',
    category: 'Tops',
    fabricNote: 'Heavy Combed Cotton',
    priceNaira: 20000,
    image: '/assets/aistudio/618722876_1794588262379857_ef471d80.jpeg',
    alt: 'Jet black sleeveless tank top with bold white vintage script WainSZN chest graphic',
    sizes: ['S', 'M', 'L', 'XL'],
    paystackUrl: 'https://paystack.com/pay/wainszn-script-tank',
    fitNote: 'Classic relaxed sleeveless cut with crisp varsity script print.',
    imageClassName: 'object-center',
  },
  {
    id: 'panelled-moto-denim',
    name: 'WainSzn Panelled Moto Denim',
    category: 'Bottoms',
    fabricNote: 'Acid-Wash Denim & Faux Leather',
    priceNaira: 65000,
    image: '/assets/aistudio/535807105_1794527322630664_76e7aa68.jpeg',
    alt: 'Distressed charcoal-wash denim jeans with black leather leg panels and Old English wainszn pocket embroidery',
    sizes: ['S', 'M', 'L', 'XL'],
    paystackUrl: 'https://paystack.com/pay/wainszn-moto-denim',
    fitNote: 'Baggy stacked straight-leg silhouette with embroidered back pocket.',
    imageClassName: 'object-[50%_78%]',
  },
  {
    id: 'gothic-backprint-tee',
    name: 'WainSzn Gothic Back-Print Tee',
    category: 'Tops',
    fabricNote: '280gsm Crisp White Cotton',
    priceNaira: 28000,
    image: '/assets/aistudio/1064482536_1794528324136359_64f0722b.jpeg',
    alt: 'White fitted t-shirt featuring bold black Old English WainSzn print across the upper back',
    sizes: ['S', 'M', 'L', 'XL'],
    paystackUrl: 'https://paystack.com/pay/wainszn-gothic-white-tee',
    fitNote: 'Clean athletic fit with statement Old English lettering on the back.',
    imageClassName: 'object-center',
  },
];

export interface SizeRow {
  size: string;
  chestOrWaistCm: string;
  lengthCm: string;
  chestOrWaistIn: string;
  lengthIn: string;
}

export const TOPS_SIZE_CHART: SizeRow[] = [
  { size: 'S', chestOrWaistCm: '104-112 cm', lengthCm: '68 cm', chestOrWaistIn: '41-44 in', lengthIn: '26.8 in' },
  { size: 'M', chestOrWaistCm: '112-118 cm', lengthCm: '71 cm', chestOrWaistIn: '44-46.5 in', lengthIn: '28.0 in' },
  { size: 'L', chestOrWaistCm: '118-124 cm', lengthCm: '74 cm', chestOrWaistIn: '46.5-48.8 in', lengthIn: '29.1 in' },
  { size: 'XL', chestOrWaistCm: '124-130 cm', lengthCm: '77 cm', chestOrWaistIn: '48.8-51.2 in', lengthIn: '30.3 in' },
];

export const BOTTOMS_SIZE_CHART: SizeRow[] = [
  { size: 'S (28-30)', chestOrWaistCm: '74-78 cm', lengthCm: '101 cm', chestOrWaistIn: '29-31 in', lengthIn: '39.8 in' },
  { size: 'M (31-33)', chestOrWaistCm: '80-85 cm', lengthCm: '103 cm', chestOrWaistIn: '31.5-33.5 in', lengthIn: '40.5 in' },
  { size: 'L (34-36)', chestOrWaistCm: '87-92 cm', lengthCm: '105 cm', chestOrWaistIn: '34-36 in', lengthIn: '41.3 in' },
  { size: 'XL (37-39)', chestOrWaistCm: '94-99 cm', lengthCm: '107 cm', chestOrWaistIn: '37-39 in', lengthIn: '42.1 in' },
];

export interface DeliveryZone {
  region: string;
  timeline: string;
  fee: string;
  method: string;
}

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    region: 'Lagos (Mainland & Island)',
    timeline: '24 - 48 Hours',
    fee: '₦3,500',
    method: 'Direct Dispatch Rider · Pay on Delivery available',
  },
  {
    region: 'Abuja, Port Harcourt & Ibadan',
    timeline: '2 - 3 Business Days',
    fee: '₦5,500',
    method: 'GIGL / Express Air Cargo · Waybill sent on WhatsApp',
  },
  {
    region: 'Other Nigerian States',
    timeline: '3 - 5 Business Days',
    fee: '₦6,500',
    method: 'Doorstep or Park Pickup via GIGL / DHL',
  },
];

export interface CustomerReview {
  id: string;
  name: string;
  location: string;
  item: string;
  quote: string;
}

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'Tunde Adeyemi',
    location: 'Lekki Phase 1, Lagos',
    item: 'WainSzn Contrast-Stitch Denim Set (Size L)',
    quote: 'The stitching on that black denim set mad! I wear am enter one event for VI and everybody just dey ask where I cop am. Rider pull up next afternoon sharp.',
  },
  {
    id: 'rev-2',
    name: 'Chidinma Okafor',
    location: 'Wuse II, Abuja',
    item: 'WainSzn Panelled Moto Denim (Size M)',
    quote: 'Finally denim wey stack properly without feeling stiff. The leather panels and back pocket embroidery clean well-well. Abuja got my package in 2 days.',
  },
  {
    id: 'rev-3',
    name: 'Damilola Balogun',
    location: 'GRA Phase 2, Port Harcourt',
    item: 'WainSzn Heritage Knit Polo (Size L)',
    quote: 'Paid via Paycom transfer and dropped my receipt on WhatsApp. Got my GIGL waybill within the hour. Knit texture and collar finish pass wetin I even expect.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: 'How do I order — WhatsApp, Paycom Transfer, or Paystack?',
    answer:
      'Whichever one sweet you. Tap "Order" on any piece to auto-fill your item, size, name, and address straight into WhatsApp (09055217753). Inside the order drawer, you can also copy our Paycom (OPay) account (9055217753) for instant transfer or tap Paystack for card checkout.',
  },
  {
    question: 'Do you deliver outside Lagos?',
    answer:
      'Yes, 100%. We deliver nationwide across all 36 states and FCT. Abuja, PH, and Ibadan land within 2-3 business days via GIGL or express air cargo, and every order gets a live tracking waybill on WhatsApp.',
  },
  {
    question: 'What if the size no match when it arrives?',
    answer:
      'No stress. As long as the tags still dey intact and you never wash or wear am out, message us on WhatsApp within 48 hours of delivery and we go swap am for your exact size.',
  },
  {
    question: 'Are the tanks and tees breathable for Naija sun?',
    answer:
      'Yes! Our ribbed tanks and cotton tees are breathable and soft on skin while holding a clean structured fit — built specifically for Lagos weather and night outs.',
  },
  {
    question: 'How should I wash my WainSzn pieces?',
    answer:
      'Turn rhinestone tees, printed tanks, and denim inside out, wash cold on gentle cycle or hand wash, and hang dry under shade. Never iron directly over rhinestones or puff/screen prints.',
  },
];
