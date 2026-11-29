/* Just Blooming catalog — edit prices and designs here.
   Both the home page price list and the order builder read from this file.
   prices: { SS: sterling silver, GF: gold filled, "Mixed metal": ... } */
var P = function (name, detail, prices, photo) { return { name: name, detail: detail, prices: prices, photo: photo || '' }; };
/* To add a photo of a design: put the photo in the images folder, then add its path
   as the 4th value, e.g. P('Cherish', '6x8', { SS: 80 }, 'images/cherish.jpg') */

var CATALOG = {
  ring: {
    title: 'Keepsake rings', page: 'rings.html',
    intro: 'Breastmilk, ashes and other keepsakes set in sterling silver and gold-filled rings — nearly 30 settings to choose from.',
    gallery: [
      { src: 'images/just-blooming-new-photos/ring-adore.jpg', alt: 'Gold-filled oval keepsake ring with pink flecks' },
      { src: 'images/just-blooming-new-photos/ring-western-rose.jpg', alt: 'Keepsake ring filled with crushed gemstones' },
      { src: 'images/just-blooming-new-photos/ring-cherish.jpg', alt: 'Hammered silver ring with a pink-glitter keepsake' },
      { src: 'images/just-blooming-new-photos/ring-shimmer.jpg', alt: 'Sparkly textured band with a keepsake stone' },
      { src: 'images/just-blooming-new-photos/ring-precious.jpg', alt: 'Small gold oval keepsake ring' },
      { src: 'images/just-blooming-new-photos/ring-gold-blue.jpg', alt: 'Gold ring with blue-flecked keepsake' },
      { src: 'images/just-blooming-new-photos/ring-silver-stripe.jpg', alt: 'Silver keepsake ring with a glitter stripe' },
      { src: 'images/just-blooming-new-photos/ring-gold-red.jpg', alt: 'Gold keepsake ring with red flakes' },
      { src: 'images/just-blooming-new-photos/ring-teardrop-twist.jpg', alt: 'Teardrop keepsake on a twisted band' },
      { src: 'images/just-blooming-new-photos/ring-cherish-2.jpg', alt: 'Hammered silver keepsake ring' },
      { src: 'images/blossom-ring.jpg', alt: 'Oval keepsake ring with pink flecks and a birthstone' },
      { src: 'images/just-blooming-new-photos/ring-floret-side.jpg', alt: 'Side view of a floret ring with a birthstone' }
    ],
    items: [
      P('Elegant Heart', '6mm', { SS: 70 }), P('Aura', '5x7mm', { SS: 70 }), P('La Luna', '5mm', { SS: 75 }, 'images/just-blooming-new-photos/ring-round-side-stones.jpg'),
      P('Western Rose', '6x8mm', { SS: 75 }, 'images/just-blooming-new-photos/ring-western-rose.jpg'), P('Balanced', '6mm heart', { SS: 75 }), P('Shimmer', '4x6', { SS: 75 }, 'images/just-blooming-new-photos/ring-shimmer.jpg'),
      P('Inlay', '2–3mm', { SS: 75 }), P('Floret', '5mm, birthstone', { SS: 80 }, 'images/just-blooming-new-photos/ring-floret.jpg'), P('Wink', '6mm', { SS: 80 }),
      P('Infinity', '2mm', { SS: 80 }), P('Willow', 'marquise half band', { SS: 80 }), P('Cherish', '6x8', { SS: 80 }, 'images/just-blooming-new-photos/ring-cherish.jpg'),
      P('Nurture', '5x7', { SS: 80 }), P('Bouquet', '7mm', { SS: 85 }), P('Wild Bouquet', '5x7mm', { SS: 85 }),
      P('Echo', '8mm', { SS: 85 }), P('Multi Stone', 'birthstone', { SS: 85 }, 'images/just-blooming-new-photos/ring-multi-stone.jpg'), P('Precious', '4x6', { GF: 85 }, 'images/just-blooming-new-photos/ring-precious.jpg'),
      P('Adore', '6x8', { GF: 90 }, 'images/just-blooming-new-photos/ring-adore.jpg'), P('Rainbow', '6x8', { SS: 90 }, 'images/just-blooming-new-photos/ring-rainbow.jpg'), P('Blossom', '6x8mm', { 'Mixed metal': 90 }, 'images/blossom-ring.jpg'),
      P('Harmony', '8x10mm', { SS: 95 }), P('Lumina', '4mm', { SS: 95 }), P('Comfort', '8mm', { SS: 100 }, 'images/just-blooming-new-photos/ring-comfort.jpg'),
      P('Grace', '6x8', { SS: 100 }), P('Meadow', '6mm', { SS: 100 }), P('Amorette', '8mm heart', { SS: 100 }), P('Stone', '8x10', { SS: 110 }, 'images/just-blooming-new-photos/ring-stone-setting.jpg'),
      P('Warmth', '8mm', { GF: 125 }), P('Ember', '6x8', { GF: 125 }),
      P('Zora', '6x8mm', { SS: 130 })
    ]
  },
  stacker: {
    title: 'Stacker rings', page: 'stackers.html',
    intro: 'Twists, florals, bubbles and birthstone bands to wear alongside your keepsake ring.',
    gallery: [],
    items: [
      P('Birthstone stacker', '2mm', { SS: 25, GF: 30 }), P('Twist', '', { SS: 30, GF: 40 }),
      P('Flower', '', { SS: 30, GF: 40 }), P('Chain', '', { SS: 30, GF: 40 }),
      P('3 Stacker Hammered', '', { SS: 30, GF: 40 }), P('3 Stacker Bubble', '', { SS: 50, GF: 60 }),
      P('5 Stacker Mixed', '', { SS: 70, GF: 80 }), P('Elegant Flower', '', { SS: 30 }),
      P('Flower Pattern', '', { SS: 30 })
    ]
  },
  pendant: {
    title: 'Pendants', page: 'pendants.html',
    intro: 'Teardrops, hearts, halos and sliders to hold your keepsake close. Add a sterling silver or gold-filled chain.',
    gallery: [
      { src: 'images/pendant-centered.jpg', alt: 'Teardrop pendant worn on a sage sweater' },
      { src: 'images/just-blooming-new-photos/pendant-wildflower.jpg', alt: 'Round pendant with two birthstone charms' },
      { src: 'images/just-blooming-new-photos/pendant-teardrop-rope.jpg', alt: 'Teardrop keepsake pendant with a rope border' },
      { src: 'images/just-blooming-new-photos/pendant-oval-blue.jpg', alt: 'Oval pendant with blue and pink glitter' },
      { src: 'images/just-blooming-new-photos/pendant-oval-sparkle.jpg', alt: 'Oval pendant with a sparkle edge' },
      { src: 'images/heart-pendant.jpg', alt: 'Round blush pendant with a heart design' }
    ],
    items: [
      P('Modest', '4mm', { SS: 50 }), P('Emerald', '6x8mm', { SS: 65 }), P('Briolette', '8x10mm CZ', { SS: 75 }),
      P('Halo', '6mm CZ', { SS: 75 }), P('Cradle', '17mm', { SS: 75 }), P('Evermore', '7mm slider', { SS: 80 }),
      P('Wildflower', '10mm', { SS: 80 }, 'images/just-blooming-new-photos/pendant-wildflower.jpg'), P('Amore', '6mm slider', { SS: 80 }), P('Glimmer', '8x10mm CZ', { SS: 90 }, 'images/just-blooming-new-photos/pendant-glimmer.jpg'),
      P('Embraced', '5mm slider', { SS: 90 })
    ]
  },
  charm: {
    title: 'Connectors & charms', page: 'charms.html',
    intro: 'Keepsake connectors for bracelets and anklets, plus birthstone and birth-flower charms to add to any piece.',
    gallery: [
      { src: 'images/heart-connector.jpg', alt: 'White heart keepsake connector' },
      { src: 'images/just-blooming-new-photos/connector-round.jpg', alt: 'Round silver keepsake connector' },
      { src: 'images/just-blooming-new-photos/connector-4x6-gold.jpg', alt: 'Gold-filled oval keepsake connector' },
      { src: 'images/just-blooming-new-photos/bracelet-gold-connector.jpg', alt: 'Gold bracelet with an oval connector' }
    ],
    items: [
      P('4x6 connector', '4x6mm', { SS: 35, GF: 40 }, 'images/just-blooming-new-photos/connector-4x6-gold.jpg'), P('Little Bar connector', '3x6mm', { SS: 35 }),
      P('Birth-flower stamp', '5mm', { SS: 15, GF: 20 }),
      P('Heart birthstone charm', '', { SS: 10, GF: 15 }), P('Birthstone charm', '', { SS: 10, GF: 10 })
    ]
  }
};

var CHAINS = [
  { id: 'none', label: 'No chain', price: 0 },
  { id: 'cable16-SS', label: 'Cable 16" · SS', price: 25 }, { id: 'cable16-GF', label: 'Cable 16" · GF', price: 30 },
  { id: 'cable18-SS', label: 'Cable 18" · SS', price: 30 }, { id: 'cable18-GF', label: 'Cable 18" · GF', price: 35 },
  { id: 'curb16-SS', label: 'Curb 16" · SS', price: 25 }, { id: 'curb16-GF', label: 'Curb 16" · GF', price: 30 },
  { id: 'curb18-SS', label: 'Curb 18" · SS', price: 30 }, { id: 'curb18-GF', label: 'Curb 18" · GF', price: 35 }
];

var BIRTHSTONE_CHARM_PRICE = 10;

/* Christmas special: 20% off orders of $100+ through the end of this date. */
var PROMO = { percent: 20, minimum: 100, endsAt: new Date('2026-12-26T00:00:00-05:00') };
function promoActive() { return new Date() < PROMO.endsAt; }

var METAL_NAMES = { SS: 'Sterling silver', GF: 'Gold filled', 'Mixed metal': 'Mixed metal' };
function money(n) { return '$' + (n % 1 ? n.toFixed(2) : String(n)); }

/* Hide anything marked data-promo once the special ends. */
document.addEventListener('DOMContentLoaded', function () {
  if (!promoActive()) {
    document.querySelectorAll('[data-promo]').forEach(function (el) { el.remove(); });
  }
});
/* Just Blooming catalog — edit prices and designs here.
   Both the home page price list and the order builder read from this file.
   prices: { SS: sterling silver, GF: gold filled, "Mixed metal": ... } */
var P = function (name, detail, prices, photo) { return { name: name, detail: detail, prices: prices, photo: photo || '' }; };
/* To add a photo of a design: put the photo in the images folder, then add its path
   as the 4th value, e.g. P('Cherish', '6x8', { SS: 80 }, 'images/cherish.jpg') */

var CATALOG = {
  ring: {
    title: 'Keepsake rings', page: 'rings.html',
    intro: 'Breastmilk, ashes and other keepsakes set in sterling silver and gold-filled rings — nearly 30 settings to choose from.',
    gallery: [
      { src: 'images/just-blooming-new-photos/ring-adore.jpg', alt: 'Gold-filled oval keepsake ring with pink flecks' },
      { src: 'images/just-blooming-new-photos/ring-western-rose.jpg', alt: 'Keepsake ring filled with crushed gemstones' },
      { src: 'images/just-blooming-new-photos/ring-cherish.jpg', alt: 'Hammered silver ring with a pink-glitter keepsake' },
      { src: 'images/just-blooming-new-photos/ring-shimmer.jpg', alt: 'Sparkly textured band with a keepsake stone' },
      { src: 'images/just-blooming-new-photos/ring-precious.jpg', alt: 'Small gold oval keepsake ring' },
      { src: 'images/just-blooming-new-photos/ring-gold-blue.jpg', alt: 'Gold ring with blue-flecked keepsake' },
      { src: 'images/just-blooming-new-photos/ring-silver-stripe.jpg', alt: 'Silver keepsake ring with a glitter stripe' },
      { src: 'images/just-blooming-new-photos/ring-gold-red.jpg', alt: 'Gold keepsake ring with red flakes' },
      { src: 'images/just-blooming-new-photos/ring-teardrop-twist.jpg', alt: 'Teardrop keepsake on a twisted band' },
      { src: 'images/just-blooming-new-photos/ring-cherish-2.jpg', alt: 'Hammered silver keepsake ring' },
      { src: 'images/blossom-ring.jpg', alt: 'Oval keepsake ring with pink flecks and a birthstone' },
      { src: 'images/just-blooming-new-photos/ring-floret-side.jpg', alt: 'Side view of a floret ring with a birthstone' }
    ],
    items: [
      P('Elegant Heart', '6mm', { SS: 70 }), P('Aura', '5x7mm', { SS: 70 }), P('La Luna', '5mm', { SS: 75 }),
      P('Western Rose', '6x8mm', { SS: 75 }, 'images/just-blooming-new-photos/ring-western-rose.jpg'), P('Balanced', '6mm heart', { SS: 75 }), P('Shimmer', '4x6', { SS: 75 }, 'images/just-blooming-new-photos/ring-shimmer.jpg'),
      P('Inlay', '2–3mm', { SS: 75 }), P('Floret', '5mm, birthstone', { SS: 80 }, 'images/just-blooming-new-photos/ring-floret.jpg'), P('Wink', '6mm', { SS: 80 }),
      P('Infinity', '2mm', { SS: 80 }), P('Willow', 'marquise half band', { SS: 80 }), P('Cherish', '6x8', { SS: 80 }, 'images/just-blooming-new-photos/ring-cherish.jpg'),
      P('Nurture', '5x7', { SS: 80 }), P('Bouquet', '7mm', { SS: 85 }), P('Wild Bouquet', '5x7mm', { SS: 85 }),
      P('Echo', '8mm', { SS: 85 }), P('Multi Stone', 'birthstone', { SS: 85 }, 'images/just-blooming-new-photos/ring-multi-stone.jpg'), P('Precious', '4x6', { GF: 85 }, 'images/just-blooming-new-photos/ring-precious.jpg'),
      P('Adore', '6x8', { GF: 90 }, 'images/just-blooming-new-photos/ring-adore.jpg'), P('Rainbow', '6x8', { SS: 90 }, 'images/just-blooming-new-photos/ring-rainbow.jpg'),
      P('Harmony', '8x10mm', { SS: 95 }), P('Lumina', '4mm', { SS: 95 }), P('Comfort', '8mm', { SS: 100 }, 'images/just-blooming-new-photos/ring-comfort.jpg'),
      P('Grace', '6x8', { SS: 100 }), P('Meadow', '6mm', { SS: 100 }), P('Amorette', '8mm heart', { SS: 100 }),
      P('Warmth', '8mm', { GF: 125 }), P('Ember', '6x8', { GF: 125 }),
      P('Zora', '6x8mm', { SS: 130 })
    ]
  },
  stacker: {
    title: 'Stacker rings', page: 'stackers.html',
    intro: 'Twists, florals, bubbles and birthstone bands to wear alongside your keepsake ring.',
    gallery: [],
    items: [
      P('Birthstone stacker', '2mm', { SS: 25, GF: 30 }), P('Twist', '', { SS: 30, GF: 40 }),
      P('Flower', '', { SS: 30, GF: 40 }), P('Chain', '', { SS: 30, GF: 40 }),
      P('3 Stacker Hammered', '', { SS: 30, GF: 40 }), P('3 Stacker Bubble', '', { SS: 50, GF: 60 }),
      P('5 Stacker Mixed', '', { SS: 70, GF: 80 }), P('Elegant Flower', '', { SS: 30 }),
      P('Flower Pattern', '', { SS: 30 })
    ]
  },
  pendant: {
    title: 'Pendants', page: 'pendants.html',
    intro: 'Teardrops, hearts, halos and sliders to hold your keepsake close. Add a sterling silver or gold-filled chain.',
    gallery: [
      { src: 'images/pendant-centered.jpg', alt: 'Teardrop pendant worn on a sage sweater' },
      { src: 'images/just-blooming-new-photos/pendant-wildflower.jpg', alt: 'Round pendant with two birthstone charms' },
      { src: 'images/just-blooming-new-photos/pendant-teardrop-rope.jpg', alt: 'Teardrop keepsake pendant with a rope border' },
      { src: 'images/just-blooming-new-photos/pendant-oval-blue.jpg', alt: 'Oval pendant with blue and pink glitter' },
      { src: 'images/just-blooming-new-photos/pendant-oval-sparkle.jpg', alt: 'Oval pendant with a sparkle edge' },
      { src: 'images/heart-pendant.jpg', alt: 'Round blush pendant with a heart design' }
    ],
    items: [
      P('Modest', '4mm', { SS: 50 }), P('Emerald', '6x8mm', { SS: 65 }), P('Briolette', '8x10mm CZ', { SS: 75 }),
      P('Halo', '6mm CZ', { SS: 75 }), P('Cradle', '17mm', { SS: 75 }), P('Evermore', '7mm slider', { SS: 80 }),
      P('Wildflower', '10mm', { SS: 80 }, 'images/just-blooming-new-photos/pendant-wildflower.jpg'), P('Amore', '6mm slider', { SS: 80 }), P('Glimmer', '8x10mm CZ', { SS: 90 }, 'images/just-blooming-new-photos/pendant-glimmer.jpg'),
      P('Embraced', '5mm slider', { SS: 90 })
    ]
  },
  charm: {
    title: 'Connectors & charms', page: 'charms.html',
    intro: 'Keepsake connectors for bracelets and anklets, plus birthstone and birth-flower charms to add to any piece.',
    gallery: [
      { src: 'images/heart-connector.jpg', alt: 'White heart keepsake connector' },
      { src: 'images/just-blooming-new-photos/connector-round.jpg', alt: 'Round silver keepsake connector' },
      { src: 'images/just-blooming-new-photos/connector-4x6-gold.jpg', alt: 'Gold-filled oval keepsake connector' },
      { src: 'images/just-blooming-new-photos/bracelet-gold-connector.jpg', alt: 'Gold bracelet with an oval connector' }
    ],
    items: [
      P('4x6 connector', '4x6mm', { SS: 35, GF: 40 }, 'images/just-blooming-new-photos/connector-4x6-gold.jpg'), P('Little Bar connector', '3x6mm', { SS: 35 }),
      P('Birth-flower stamp', '5mm', { SS: 15, GF: 20 }),
      P('Heart birthstone charm', '', { SS: 10, GF: 15 }), P('Birthstone charm', '', { SS: 10, GF: 10 })
    ]
  }
};

var CHAINS = [
  { id: 'none', label: 'No chain', price: 0 },
  { id: 'cable16-SS', label: 'Cable 16" · SS', price: 25 }, { id: 'cable16-GF', label: 'Cable 16" · GF', price: 30 },
  { id: 'cable18-SS', label: 'Cable 18" · SS', price: 30 }, { id: 'cable18-GF', label: 'Cable 18" · GF', price: 35 },
  { id: 'curb16-SS', label: 'Curb 16" · SS', price: 25 }, { id: 'curb16-GF', label: 'Curb 16" · GF', price: 30 },
  { id: 'curb18-SS', label: 'Curb 18" · SS', price: 30 }, { id: 'curb18-GF', label: 'Curb 18" · GF', price: 35 }
];

var BIRTHSTONE_CHARM_PRICE = 10;

/* Christmas special: 20% off orders of $100+ through the end of this date. */
var PROMO = { percent: 20, minimum: 100, endsAt: new Date('2026-12-26T00:00:00-05:00') };
function promoActive() { return new Date() < PROMO.endsAt; }

var METAL_NAMES = { SS: 'Sterling silver', GF: 'Gold filled', 'Mixed metal': 'Mixed metal' };
function money(n) { return '$' + (n % 1 ? n.toFixed(2) : String(n)); }

/* Hide anything marked data-promo once the special ends. */
document.addEventListener('DOMContentLoaded', function () {
  if (!promoActive()) {
    document.querySelectorAll('[data-promo]').forEach(function (el) { el.remove(); });
  }
});
