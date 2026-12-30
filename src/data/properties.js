const img = (id, w = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const IMG = {
  hero: img('photo-1600596542815-ffad4c1539a9', 2000),
  heroAlt: img('photo-1486406146926-c627a92ad1ab', 2000),
  villas: [
    img('photo-1613490493576-7fde63acd811'),
    img('photo-1600596542815-ffad4c1539a9'),
    img('photo-1580587771525-78b9dba3b914'),
    img('photo-1613977257363-707ba9348227'),
    img('photo-1512917774080-9991f1c4c750'),
    img('photo-1600566752229-250ed79470f8'),
  ],
  apartments: [
    img('photo-1502672260266-1c1ef2d93688'),
    img('photo-1522708323590-d24dbb6b0267'),
    img('photo-1560448204-e02f11c3d0e2'),
    img('photo-1545324418-cc1a3fa10c00'),
    img('photo-1484154218962-a197022b5858'),
    img('photo-1502005229762-cf1b2da7c5d6'),
  ],
  buildings: [
    img('photo-1486406146926-c627a92ad1ab'),
    img('photo-1486325212027-8081e485255e'),
    img('photo-1493397212122-2b85dda8106b'),
    img('photo-1448630360428-65456885c650'),
    img('photo-1460317442991-0ec209397118'),
    img('photo-1518005020951-eccb494ad742'),
    img('photo-1487958449943-2429e8be8625'),
  ],
  lands: [
    img('photo-1500382017468-9049fed747ef'),
    img('photo-1500076656116-558758c991c1'),
    img('photo-1625246333195-78d9c38ad449'),
    img('photo-1469474968028-56623f02e42e'),
    img('photo-1500382017468-9049fed747ef'),
    img('photo-1472214103451-9374bd1c798e'),
  ],
  farms: [
    img('photo-1500937386664-56d1dfef3854'),
    img('photo-1464226184884-fa280b87c399'),
    img('photo-1473448912268-2022ce9509d8'),
    img('photo-1441974231531-c6227db76b6e'),
    img('photo-1447752875215-b2761acb3c5d'),
    img('photo-1502082553048-f009c37129b9'),
  ],
  commercial: [
    img('photo-1497366216548-37526070297c'),
    img('photo-1497366811353-6870744d04b2'),
    img('photo-1431576901776-e539bd916ba2'),
    img('photo-1497366754035-f200968a6e72'),
    img('photo-1542744173-8e7e53415bb0'),
    img('photo-1497215842964-222b430dc094'),
    img('photo-1556761175-5973dc0f32e7'),
    img('photo-1487958449943-2429e8be8625'),
  ],
  interiors: [
    img('photo-1600607687939-ce8a6c25118c'),
    img('photo-1600566752355-35792bedcfea'),
    img('photo-1600573472592-401b489a3cdc'),
    img('photo-1600210492486-724fe5c67fb0'),
    img('photo-1556912167-f556f1f39fdf'),
    img('photo-1584622650111-993a426fbf0a'),
    img('photo-1600566753190-17f0baa2a6c3'),
    img('photo-1600566753086-00f18fb6b3ea'),
    img('photo-1600607687920-4e2a09cf159d'),
    img('photo-1600566752229-250ed79470f8'),
    img('photo-1600210491892-03d54c0aaf87'),
    img('photo-1600585154526-990dced4db0d'),
  ],
};

export const CATEGORIES = [
  {
    id: 'residential-lands',
    name: 'Residential Lands',
    tagline: 'Prime plots in gated communities across Hyderabad’s growth corridors',
    image: IMG.lands[0],
  },
  {
    id: 'farm-lands',
    name: 'Farm Lands',
    tagline: 'Fertile acreage on Hyderabad’s outskirts for farms and retreats',
    image: IMG.farms[0],
  },
  {
    id: 'luxury-buildings',
    name: 'Luxury Buildings',
    tagline: 'Sky residences in the Financial District and IT corridor',
    image: IMG.buildings[0],
  },
  {
    id: 'luxury-villas',
    name: 'Luxury Villas',
    tagline: 'Architectural masterpieces in Jubilee Hills, Kokapet and beyond',
    image: IMG.villas[0],
  },
  {
    id: 'apartments',
    name: 'Apartments',
    tagline: 'Elegant residences across Gachibowli, HITEC City and the suburbs',
    image: IMG.apartments[0],
  },
  {
    id: 'commercial',
    name: 'Commercial Properties',
    tagline: 'Retail, office and F&B assets in Hyderabad’s business districts',
    image: IMG.commercial[0],
  },
];

/* ---------------- Hyderabad localities ---------------- */

export const HYD_LOCALITIES = {
  luxury: ['Jubilee Hills', 'Banjara Hills', 'Kokapet', 'Financial District', 'Gachibowli', 'Nanakramguda', 'HITEC City', 'Madhapur', 'Kondapur'],
  residential: ['Miyapur', 'Nallagandla', 'Tellapur', 'Manikonda', 'Narsingi', 'Bachupally', 'Kukatpally', 'Kompally', 'Uppal', 'LB Nagar'],
  emerging: ['Mokila', 'Shankarpally', 'Patancheru', 'Kollur', 'Adibatla', 'Shamshabad', 'Tukkuguda', 'Maheshwaram'],
};

export const LOCALITY_TIER = Object.fromEntries(
  Object.entries(HYD_LOCALITIES).flatMap(([tier, list]) => list.map((l) => [l, tier]))
);

export const ALL_LOCALITIES = [...HYD_LOCALITIES.luxury, ...HYD_LOCALITIES.residential, ...HYD_LOCALITIES.emerging];

/* Approximate locality centres in Hyderabad (demo map positioning only) */
export const LOCALITY_COORDS = {
  'Jubilee Hills': [17.443, 78.377], 'Banjara Hills': [17.412, 78.474], 'Kokapet': [17.372, 78.388],
  'Financial District': [17.440, 78.342], 'Gachibowli': [17.440, 78.349], 'Nanakramguda': [17.408, 78.381],
  'HITEC City': [17.443, 78.377], 'Madhapur': [17.448, 78.395], 'Kondapur': [17.490, 78.352],
  'Miyapur': [17.496, 78.352], 'Nallagandla': [17.507, 78.402], 'Tellapur': [17.540, 78.423],
  'Manikonda': [17.415, 78.437], 'Narsingi': [17.403, 78.551], 'Bachupally': [17.542, 78.312],
  'Kukatpally': [17.495, 78.399], 'Kompally': [17.541, 78.483], 'Uppal': [17.398, 78.555],
  'LB Nagar': [17.352, 78.552], 'Mokila': [17.397, 78.523], 'Shankarpally': [17.298, 78.547],
  'Patancheru': [17.534, 78.153], 'Kollur': [17.447, 78.082], 'Adibatla': [17.697, 78.548],
  'Shamshabad': [17.253, 78.298], 'Tukkuguda': [17.418, 78.620], 'Maheshwaram': [17.632, 78.431],
};

/* Per-category locality pools (biased toward realistic demand) */
const LOCALITY_POOLS = {
  'luxury-villas': ['Jubilee Hills', 'Banjara Hills', 'Kokapet', 'Gachibowli', 'Mokila', 'Financial District', 'Nanakramguda', 'Madhapur', 'Kondapur', 'Narsingi'],
  'luxury-buildings': ['Financial District', 'HITEC City', 'Gachibowli', 'Kokapet', 'Jubilee Hills', 'Nanakramguda', 'Madhapur', 'Kondapur'],
  apartments: ['Gachibowli', 'HITEC City', 'Kukatpally', 'Miyapur', 'Madhapur', 'Kondapur', 'Tellapur', 'Nallagandla', 'Manikonda', 'Kompally', 'Uppal', 'LB Nagar', 'Narsingi', 'Bachupally', 'Adibatla', 'Banjara Hills', 'Jubilee Hills'],
  commercial: ['Financial District', 'HITEC City', 'Gachibowli', 'Madhapur', 'Kondapur', 'Kokapet', 'Jubilee Hills', 'Nanakramguda'],
  'residential-lands': ['Tellapur', 'Nallagandla', 'Manikonda', 'Narsingi', 'Bachupally', 'Kukatpally', 'Kompally', 'Uppal', 'LB Nagar', 'Miyapur', 'Shankarpally', 'Adibatla', 'Tukkuguda', 'Mokila', 'Patancheru', 'Kollur', 'Shamshabad', 'Kokapet', 'Madhapur'],
  'farm-lands': ['Patancheru', 'Shamshabad', 'Maheshwaram', 'Kollur', 'Shankarpally', 'Tukkuguda', 'Mokila', 'Adibatla'],
};

const TIER_FACTOR = { luxury: 1.55, residential: 1.0, emerging: 0.62 };

const AMENITY_POOL = {
  'residential-lands': ['Gated community', 'Clubhouse', 'Power backup', 'Swimming pool', 'Jogging track', '24x7 security', 'Children play area', 'Internal roads'],
  'farm-lands': ['Fertile soil', 'Borewell water', 'Farmhouse permit', 'Orchard', 'Electricity connection', 'Paved access road', 'Boundary wall', 'Solar option'],
  'luxury-buildings': ['Concierge', 'Sky lounge', 'Valet parking', 'Private elevators', 'Smart home automation', 'Rooftop deck', 'Spa & gym', 'Clubhouse'],
  'luxury-villas': ['Private pool', 'Home theatre', 'Smart automation', 'Garden', 'Staff quarters', 'Wine cellar', 'Gym', 'Solar panels'],
  apartments: ['Swimming pool', 'Gym', 'Clubhouse', 'Power backup', 'Rainwater harvesting', 'EV charging', 'Kids play area', 'Intercom'],
  commercial: ['High street frontage', 'Glass facade', 'HVAC', 'Loading dock', 'Elevator', 'Fiber internet', 'CCTV', 'Generator backup'],
};

const NAME_PARTS = {
  'residential-lands': ['Emerald', 'Azure', 'Sovereign', 'Vista', 'Tranquil', 'Regal', 'Meridian', 'Serene', 'Prestige', 'Crown', 'Lakeside', 'Orchid', 'Willow', 'Summit', 'Harbour'],
  'farm-lands': ['Verdant', 'Harvest', 'Greenfield', 'Meadow', 'Golden Acres', 'Sundara', 'Kshetra', 'Arohan', 'Bhumi', 'Zesti', 'Fertile', 'Orchard', 'Grove', 'Nivaas'],
  'luxury-buildings': ['The Obsidian', 'Aurelia', 'Skyline Royale', 'The Meridian', 'Opus', 'Grandeur', 'The Zenith', 'Mansion 54', 'Tower One', 'Aurum', 'The Palisade', 'Crestview'],
  'luxury-villas': ['The Palm Court', 'Villa Serena', 'The Ivory Residence', 'Casa Bella', 'Heritage Villa', 'The Orchid Manor', 'Villa Lumiere', 'The Sapphire', 'Chateau Ridge', 'Villa Aurelia'],
  apartments: ['The Atrium', 'Skyline Court', 'Rosewood Heights', 'The Aria', 'Lakeview Terraces', 'Urban Nest', 'The Cedars', 'Marigold', 'Sky Dancer', 'The Pearl'],
  commercial: ['The Exchange', 'Commerce Hub', 'Tower Square', 'Business Bay', 'The Galleria', 'Prime Plaza', 'Corporate Park', 'The Foundry', 'Metro Mall Suites', 'Harbour Point'],
};

const CAT_COUNTS = {
  'residential-lands': 20,
  'farm-lands': 14,
  'luxury-buildings': 16,
  'luxury-villas': 18,
  apartments: 20,
  commercial: 14,
};

const CAT_IMAGES = {
  'residential-lands': IMG.lands,
  'farm-lands': IMG.farms,
  'luxury-buildings': IMG.buildings,
  'luxury-villas': IMG.villas,
  apartments: IMG.apartments,
  commercial: IMG.commercial,
};

const DEVELOPERS = ['Deccan Estates', 'Cyber Hills Constructions', 'Aurelia Estates', 'Nizamabad Realty', 'Musi Valley Properties', 'The Estate Avenue Group'];

const DESCRIPTIONS = {
  'residential-lands': (n, loc) => `A rare residential plot at ${loc}, Hyderabad — minutes from the Outer Ring Road and Hyderabad's fastest-growing corridors. Clear titles, demarcated boundaries and ready access to schools, hospitals and retail make ${n} one of the most compelling land investments in ${loc} today.`,
  'farm-lands': (n, loc) => `${n} offers fertile acreage on Hyderabad's outskirts near ${loc} — ideal for organic farming, farmhouses or weekend retreats. Borewell water, clear access roads and all statutory approvals are in place, with the city expanding steadily toward this belt.`,
  'luxury-buildings': (n, loc) => `Commanding views and five-star living at ${n}, ${loc}. Full-floor sky residences feature double-height ceilings, imported finishes and private elevators, with concierge, sky lounge and smart-home systems managed by a dedicated team.`,
  'luxury-villas': (n, loc) => `Architectural grandeur in the heart of ${loc}, Hyderabad. ${n} pairs floor-to-ceiling glass with a private pool, landscaped gardens and full smart-home automation — an address reserved for those who refuse to compromise.`,
  apartments: (n, loc) => `Light-filled, resort-style living at ${n}, ${loc}. Contemporary layouts, a club lounge, swimming pool and EV charging make every day feel like a getaway — perfectly positioned for Hyderabad's IT workforce and growing families.`,
  commercial: (n, loc) => `A high-visibility commercial address at ${n}, ${loc} — engineered for businesses that demand presence. Grade-A specifications, modern MEP systems and flexible floor plates suit flagship retail, corporate offices and F&B in Hyderabad's busiest districts.`,
};

const UNIT = {
  'residential-lands': 'sq.ft',
  'farm-lands': 'acres',
  'luxury-buildings': 'sq.ft',
  'luxury-villas': 'sq.ft',
  apartments: 'sq.ft',
  commercial: 'sq.ft',
};

function rand(idx, salt) {
  const x = Math.sin(idx * 997 + salt * 131) * 10000;
  return x - Math.floor(x);
}

function areaFor(cat, idx) {
  switch (cat) {
    case 'residential-lands': return Math.round((1800 + rand(idx, 1) * 4200) / 50) * 50;
    case 'farm-lands': return +(1.5 + rand(idx, 2) * 8).toFixed(1);
    case 'luxury-buildings': return Math.round((2800 + rand(idx, 3) * 5200) / 50) * 50;
    case 'luxury-villas': return Math.round((4200 + rand(idx, 4) * 6800) / 50) * 50;
    case 'apartments': return Math.round((750 + rand(idx, 5) * 1550) / 25) * 25;
    case 'commercial': return Math.round((2200 + rand(idx, 6) * 6800) / 50) * 50;
    default: return 1000;
  }
}

function rateFor(cat, tier, idx) {
  // ₹ per sq.ft (or per acre handled separately for farm lands)
  const base = {
    'residential-lands': 5200 + (idx % 5) * 2600,
    'luxury-buildings': 14500 + (idx % 4) * 5200,
    'luxury-villas': 11500 + (idx % 5) * 4600,
    apartments: 4200 + (idx % 6) * 1900,
    commercial: 15500 + (idx % 5) * 6000,
  };
  const jitter = 0.85 + rand(idx, 9) * 0.4;
  return Math.round((base[cat] * TIER_FACTOR[tier] * jitter) / 50) * 50;
}

function priceFor(cat, area, tier, idx) {
  if (cat === 'farm-lands') {
    // ₹ per acre for farmland on Hyderabad's outskirts
    const perAcre = Math.round((22 + (idx % 5) * 11 + rand(idx, 7) * 14) * 100000);
    return Math.round((area * perAcre) / 100000) * 100000;
  }
  const raw = area * rateFor(cat, tier, idx);
  return Math.max(Math.round(raw / 100000) * 100000, cat === 'apartments' ? 5500000 : 2800000);
}

function galleryFor(cat, idx) {
  const pool = [...CAT_IMAGES[cat], ...IMG.interiors];
  const out = [];
  for (let i = 0; i < 5; i++) out.push(pool[(idx * 3 + i * 2) % pool.length]);
  return [...new Set(out)];
}

export function generateProperties() {
  const props = [];
  let n = 0;
  for (const [cat, count] of Object.entries(CAT_COUNTS)) {
    const names = NAME_PARTS[cat];
    const pool = LOCALITY_POOLS[cat];
    for (let i = 0; i < count; i++) {
      n++;
      const locality = pool[i % pool.length];
      const tier = LOCALITY_TIER[locality] || 'residential';
      const name = `${names[i % names.length]}${i >= names.length ? ' ' + ['Residency', 'Enclave', 'Heights', 'Terrace', 'Suites'][Math.floor(i / names.length) % 5] : ''}`;
      const area = areaFor(cat, n);
      const isBhk = cat === 'luxury-villas' || cat === 'apartments' || cat === 'luxury-buildings';
      const bhk = isBhk ? [2, 3, 3, 4, 4, 5][(n + i) % 6] : null;
      const baths = bhk ? bhk + (n % 2) : null;
      const price = priceFor(cat, area, tier, n);
      props.push({
        id: `ea-${String(n).padStart(3, '0')}`,
        name,
        category: cat,
        locality,
        tier,
        location: `${locality}, Hyderabad`,
        state: 'Telangana',
        price,
        area,
        unit: UNIT[cat],
        bhk,
        baths,
        floors: cat === 'luxury-buildings' || cat === 'apartments' ? ((n % 18) + 4) : null,
        yearBuilt: cat === 'farm-lands' || cat === 'residential-lands' ? null : 2016 + (n % 9),
        availability: ['Ready to Move', 'Under Construction', 'New Launch'][n % 3],
        featured: n % 6 === 0,
        images: galleryFor(cat, n),
        amenities: AMENITY_POOL[cat].slice(0, 5 + (n % 4)),
        description: DESCRIPTIONS[cat](name, locality),
        developer: DEVELOPERS[n % DEVELOPERS.length],
        possession: cat === 'farm-lands' || cat === 'residential-lands' ? 'Immediate' : `${2019 + (n % 5)}-${2019 + ((n + 1) % 5)}`,
        rating: +(4.1 + ((n * 7) % 8) / 10).toFixed(1),
        createdAt: Date.now() - (n * 86400000 * 3),
        demo: true,
      });
    }
  }
  return props;
}

export const PROPERTIES = generateProperties();

export const inr = (n) =>
  '₹' + Number(n).toLocaleString('en-IN', { maximumFractionDigits: 0 });

export const fmtArea = (p) =>
  `${p.area.toLocaleString('en-IN')} ${p.unit}`;

export const CATEGORY_LABEL = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.name]));
