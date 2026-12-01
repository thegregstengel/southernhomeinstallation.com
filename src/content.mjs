// Shared business facts and page copy.
//
// Facts and claims come from the current live site and owner feedback. Copy
// marked DRAFT is new and needs the owner's review before launch.

export const biz = {
  name: 'Southern Home Installation',
  url: 'https://southernhomeinstallation.com',
  phone: '(727) 777-8888',
  tel: '+17277778888',
  email: 'install@southernhomeinstallation.com',
  city: 'Clearwater',
  region: 'FL',
  zip: '33762',
  geo: { lat: 27.9659, lng: -82.8001 },
  hours: 'Monday to Friday, 8 AM to 6 PM',
  hoursShort: 'Mon to Fri, 8 AM to 6 PM',
  googlePlaceId: 'ChIJQ-Xbt7flwogR2mgLwhht5XA',
  googleReviewsUrl: 'https://search.google.com/local/reviews?placeid=ChIJQ-Xbt7flwogR2mgLwhht5XA',
};

// Every photo is a 3:4 portrait, 1200 x 1600 at the largest size.
export const photos = {
  'range-brass-hood': { alt: 'Professional gas range beneath a brass hood and veined marble backsplash in a navy kitchen', cap: 'Range and brass hood', cat: 'Cooking' },
  'wolf-range-herringbone': { alt: 'Wolf range with red knobs in a white kitchen with a herringbone wood floor', cap: 'Wolf range, white kitchen', cat: 'Cooking' },
  'wolf-range-walnut': { alt: 'Wolf range with griddle and stainless hood set into walnut cabinetry', cap: 'Wolf range and hood, walnut', cat: 'Cooking' },
  'wolf-range-navy': { alt: 'Wolf range and stainless wall hood between navy cabinets', cap: 'Wolf range and wall hood', cat: 'Cooking' },
  'wolf-rangetop-marble': { alt: 'Wolf rangetop with griddle installed in a marble kitchen', cap: 'Wolf rangetop, marble', cat: 'Cooking' },
  'wolf-range-estate': { alt: 'Wolf range in an estate kitchen with a copper backsplash and timber hood', cap: 'Wolf range, estate kitchen', cat: 'Cooking' },
  'wall-ovens-white': { alt: 'Two built-in wall ovens stacked flush in white cabinetry', cap: 'Stacked wall ovens', cat: 'Cooking' },
  'wolf-range-white': { alt: 'Wolf range with red knobs and griddle installed in white cabinetry', cap: 'Wolf range with griddle', cat: 'Cooking' },
  'refrigeration-stainless-wine': { alt: 'Stainless refrigerator and freezer columns on either side of a wine column', cap: 'Stainless columns with wine storage', cat: 'Refrigeration' },
  'refrigeration-oak-wine': { alt: 'Panel-ready refrigeration and wine storage behind oak cabinetry panels', cap: 'Oak-paneled columns with wine storage', cat: 'Refrigeration' },
  'wine-column-black': { alt: 'Full-height wine column built into black cabinetry', cap: 'Full-height wine column', cat: 'Refrigeration' },
  'refrigeration-black-panels': { alt: 'Integrated column refrigeration concealed behind matte black panels', cap: 'Integrated columns, matte black', cat: 'Refrigeration' },
  'refrigeration-armoire': { alt: 'Built-in refrigerator concealed inside a carved wood armoire in an estate home', cap: 'Refrigerator in a carved armoire', cat: 'Refrigeration' },
  'refrigeration-navy': { alt: 'Integrated refrigerator behind navy shaker panels with brass pulls', cap: 'Integrated refrigerator, navy', cat: 'Refrigeration' },
  'refrigeration-white-wine': { alt: 'White panel-ready refrigerator beside a glass-door wine column', cap: 'White panels with wine column', cat: 'Refrigeration' },
  'refrigeration-bronze': { alt: 'Integrated refrigerator and freezer faced with bronze metal panels', cap: 'Bronze-paneled columns', cat: 'Refrigeration' },
  'refrigeration-driftwood': { alt: 'Panel-ready built-in refrigerator in a driftwood cabinet finish', cap: 'Built-in refrigerator, driftwood', cat: 'Refrigeration' },
  'refrigeration-white-panels': { alt: 'Panel-ready built-in refrigerator with freezer drawers in white cabinetry', cap: 'Built-in refrigerator, white', cat: 'Refrigeration' },
  'dishwasher-carved-panel': { alt: 'Fully integrated dishwasher hidden behind a hand-carved cabinet panel', cap: 'Dishwasher, carved panel', cat: 'Cleaning' },
  'dishwasher-sage-panel': { alt: 'Panel-ready dishwasher concealed in a run of sage green cabinetry', cap: 'Dishwasher, sage cabinetry', cat: 'Cleaning' },
};

export const stats = [
  { n: '30+', label: 'Years of experience' },
  { n: '500+', label: 'Installations completed' },
  { n: '4', label: 'Factory-certified brands' },
];

export const trust = [
  { title: 'Factory certified', text: 'Our technicians are certified for Sub-Zero, Wolf, Cove, and JennAir, and experienced with all major appliance brands.' },
  { title: 'Warranty protected', text: 'We install to the manufacturer\u2019s specifications, so your warranty stays valid.' },
  { title: 'Licensed and insured', text: 'We are fully licensed and insured, for your protection and peace of mind.' },
  { title: 'Family owned and operated', text: 'You work with the same family team from the first call to the final walkthrough.' },
];

export const categories = [
  {
    slug: 'refrigeration-installation',
    name: 'Refrigeration',
    what: 'Sub-Zero, JennAir & all major brands',
    img: 'wine-column-black',
  },
  {
    slug: 'cooking-installation',
    name: 'Cooking',
    what: 'Wolf, JennAir & all major brands',
    img: 'wolf-rangetop-marble',
  },
  {
    slug: 'cleaning-installation',
    name: 'Cleaning',
    what: 'Cove, JennAir & all major brands',
    img: 'dishwasher-carved-panel',
  },
];

export const process = [
  {
    title: 'Pre-installation review (optional)',
    text: 'An optional paid visit we strongly recommend before installation day to confirm measurements, electrical, water, gas, and ventilation requirements.',
  },
  {
    title: 'Delivery and installation',
    text: 'We carefully deliver, position, and install every appliance, connecting electrical, water, and gas lines to the manufacturer\u2019s specifications.',
  },
  {
    title: 'Water, electric, and gas testing',
    text: 'We test water, electrical, and gas connections and check every function before we leave.',
  },
  {
    title: 'Walkthrough and cleanup',
    text: 'We show you how everything works and remove all packaging.',
  },
];

export const homeGallery = [
  'refrigeration-armoire',
  'wolf-range-walnut',
  'wine-column-black',
  'wolf-rangetop-marble',
  'refrigeration-black-panels',
  'wall-ovens-white',
  'refrigeration-stainless-wine',
  'refrigeration-navy',
];

export const cities = [
  { name: 'Tampa', slug: 'tampa' },
  { name: 'St. Petersburg', slug: 'st-petersburg' },
  { name: 'Clearwater' },
  { name: 'Clearwater Beach' },
  { name: 'Belleair' },
  { name: 'Dunedin' },
  { name: 'Palm Harbor' },
  { name: 'Safety Harbor' },
  { name: 'Oldsmar' },
  { name: 'Tarpon Springs' },
  { name: 'Largo' },
  { name: 'Seminole' },
  { name: 'Pinellas Park' },
  { name: 'Indian Rocks Beach' },
];

export const travelNote =
  'We travel anywhere in Florida, including frequent installations in Sarasota. On-site quotes and installations more than 30 miles from Clearwater include a mileage charge.';

// Real 5-star Google reviews (5.0 rating across 5 reviews on Google Business Profile).
export const reviews = [
  {
    author: 'Bryan Kynkor',
    rating: 5,
    date: 'March 2026',
    paras: [
      'We had our Wolf gas range installed by Southern Home Installation, and the experience was outstanding. The team was punctual, professional, and extremely knowledgeable. They handled the installation with great care and made sure everything was perfectly level, properly connected, and working flawlessly before they left.',
      'They also took the time to answer my questions and made sure I was comfortable with the setup. It\u2019s clear they take pride in their work and customer service. I highly recommend Southern Home Installation to anyone needing appliance installation.',
    ],
  },
  {
    author: 'Greg Disbrow',
    rating: 5,
    date: 'August 2026',
    paras: [
      'Brett was amazing! We bought appliances for our new construction home from a "certified" Sub Zero, Wolf, and Bosch appliance store. The installation from the retailer was atrocious. Southern Installation reinstalled everything and made our dream kitchen PERFECT!! We are customers for life.',
    ],
  },
  {
    author: 'Carly Farrell',
    rating: 5,
    date: 'March 2026',
    paras: [
      'Brett and Randy installed our new home appliances and we couldn\u2019t be happier with their service. Both colleagues were prompt, knowledgeable, and took care of all needs of the installations start to finish making it a seamless experience. We truly appreciate their genuine nature and expertise. Thank you!',
    ],
  },
  {
    author: 'William Capps',
    rating: 5,
    date: 'August 2026',
    paras: [
      'We have used Southern Home Installations several times for our clients\u2019s homes and our very own. Very professional team. Efficient, precise, and clean. Will continue to use them again and again.',
    ],
  },
  {
    author: 'Courtney Gossen',
    rating: 5,
    date: 'March 2026',
    paras: [
      'This install crew was wonderful! They took so much care with our installation and really knew what they were doing. I would highly recommend Southern Home Installation.',
    ],
  },
];

export const homeFaq = [
  {
    q: 'Which brands do you install?',
    a: 'We are certified for Sub-Zero, Wolf, Cove, and JennAir, and experienced in the professional installation of all major appliance brands, including refrigeration, cooking, dishwashers, washers, dryers, and range hoods.',
  },
  {
    q: 'Do you install outside of Tampa Bay?',
    a: `Yes. ${travelNote}`,
  },
  {
    q: 'Do I need to be home during the installation?',
    a: 'Yes. We recommend that you are there for the final inspection, so we can walk you through your new appliance.',
  },
  {
    q: 'Do you remove the old appliance?',
    a: 'Yes. We offer appliance removal and haul-away.',
  },
  {
    q: 'How do I get a quote?',
    a: `Call ${biz.phone} or send us a request. Local quotes are free, and on-site visits more than 30 miles from Clearwater include a mileage charge.`,
  },
];

export const home = {
  slug: 'index',
  path: '/',
  kind: 'home',
  title: 'Sub-Zero, Wolf, Cove & JennAir Certified Installation | Southern Home Installation',
  description: `Sub-Zero, Wolf & Cove Certified and JennAir Certified installers. Experienced in the professional installation of all major appliance brands across Tampa Bay and Florida. Call ${biz.phone}.`,
  lede: 'Experienced in the professional installation of all major appliance brands. A family-owned team serving Tampa Bay and all of Florida for more than 30 years.',
  hero: 'wine-column-black',
};

const categoryAreas =
  'We install throughout Tampa Bay, including Tampa, St. Petersburg, Clearwater, Dunedin, Palm Harbor, Safety Harbor, Largo, Seminole, Tarpon Springs, Oldsmar, and Belleair. We also travel anywhere in Florida, including Sarasota, with a mileage charge for locations more than 30 miles from Clearwater.';

export const pages = [
  {
    slug: 'refrigeration-installation',
    path: '/refrigeration-installation/',
    kind: 'category',
    category: 'Refrigeration',
    brands: ['Sub-Zero', 'JennAir'],
    nav: 'Refrigeration',
    title: 'Refrigeration Installation (Sub-Zero, JennAir & All Brands) | Southern Home Installation',
    description: 'Certified Sub-Zero and JennAir refrigeration installation, plus all major refrigerator, column, and wine storage brands across Tampa Bay and Florida. Request a quote.',
    eyebrow: 'Refrigeration',
    h1: 'Luxury refrigeration installation in Tampa Bay and Florida',
    lede: 'Built-in refrigerators, column freezers, wine storage, and undercounter units for Sub-Zero, JennAir, and all major brands, aligned precisely with your cabinetry.',
    hero: 'refrigeration-oak-wine',
    intro: {
      heading: 'Refrigeration that disappears into the room',
      paras: [
        'A built-in refrigerator or wine column is a centerpiece of your kitchen. Installed well, it sits perfectly flush, the panels line up with the cabinetry around it, and it runs quietly for decades.',
        'Our technicians are Sub-Zero and JennAir certified and have more than 30 years of experience installing all major refrigeration brands. Every installation meets manufacturer specifications, which protects your warranty.',
      ],
      img: 'refrigeration-black-panels',
    },
    cards: {
      heading: 'Refrigeration we install',
      items: [
        { title: 'Built-in refrigerators', text: 'Classic built-in models, aligned precisely and fitted with custom panels.', list: ['Over-and-under models', 'Side-by-side models', 'French door models', 'Custom panel installation', 'Water line connection'] },
        { title: 'Column refrigerators and freezers', text: 'Designer columns that you can place separately or pair together.', list: ['18-inch to 36-inch columns', 'All-refrigerator columns', 'All-freezer columns', 'Paired column installation', 'Panel-ready models'] },
        { title: 'Wine storage', text: 'Built-in and full-height wine preservation units for kitchens and cellars.', list: ['Undercounter wine storage', 'Dual-zone units', 'Full-height wine columns', 'Panel-ready installation', 'Shelf configuration'] },
        { title: 'Undercounter units', text: 'Refrigeration for bars, kitchens, and outdoor spaces.', list: ['Undercounter refrigerators', 'Undercounter freezers', 'Ice makers', 'Beverage centers', 'Refrigerator drawers'] },
      ],
    },
    process: {
      heading: 'How a refrigeration installation works',
      steps: process,
    },
    gallery: [
      'refrigeration-armoire',
      'refrigeration-stainless-wine',
      'wine-column-black',
      'refrigeration-navy',
      'refrigeration-bronze',
      'refrigeration-white-wine',
      'refrigeration-driftwood',
      'refrigeration-white-panels',
    ],
    faq: [
      { q: 'Which refrigeration brands do you install?', a: 'We are certified for Sub-Zero and JennAir and experienced in the professional installation of all major built-in, column, wine, and undercounter refrigeration brands.' },
      { q: 'How long does a refrigeration installation take?', a: 'Most built-in refrigeration installations take two to four hours, depending on the model. Units with custom panels or paired columns can take longer.' },
      { q: 'Do you remove the old refrigerator?', a: 'Yes. We offer appliance removal and haul-away.' },
      { q: 'Does my refrigerator need a water line?', a: 'Most refrigerators with an ice maker or water dispenser need a water line. If you do not have one, we can install and test it.' },
    ],
    areasText: categoryAreas,
  },
  {
    slug: 'cooking-installation',
    path: '/cooking-installation/',
    kind: 'category',
    category: 'Cooking',
    brands: ['Wolf', 'JennAir'],
    nav: 'Cooking',
    title: 'Cooking Appliance Installation (Wolf, JennAir & All Brands) | Southern Home Installation',
    description: 'Certified Wolf and JennAir range, cooktop, wall oven, and hood installation, plus all major cooking brands across Tampa Bay and Florida. Request a quote.',
    eyebrow: 'Cooking',
    h1: 'Range, oven, and hood installation in Tampa Bay and Florida',
    lede: 'Professional ranges, rangetops, cooktops, wall ovens, and ventilation hoods for Wolf, JennAir, and all major brands, connected and tested for safety.',
    hero: 'wolf-range-herringbone',
    intro: {
      heading: 'Professional heat, installed with precision',
      paras: [
        'Cooking appliances need a precise installation to perform well and operate safely. Gas pressure, electrical service, clearances, and ventilation all have to be right.',
        'Our technicians are Wolf and JennAir certified and bring more than 30 years of experience across all major cooking brands. We handle gas, electric, and ventilation hookups, level every unit, and test every burner and oven before we leave.',
      ],
      img: 'wolf-range-walnut',
    },
    cards: {
      heading: 'Cooking appliances we install',
      items: [
        { title: 'Ranges', text: 'Professional ranges with gas and electrical connections.', list: ['30-inch to 60-inch ranges', 'Dual fuel ranges', 'All-gas ranges', 'Induction ranges', 'Gas line connection', '240-volt electrical hookup'] },
        { title: 'Cooktops and rangetops', text: 'Gas, electric, and induction cooktops, fitted to your countertop.', list: ['Gas cooktops', 'Induction cooktops', 'Electric cooktops', '15-inch to 48-inch sizes', 'Downdraft ventilation'] },
        { title: 'Wall ovens and microwaves', text: 'Single and double wall ovens and built-in microwaves, integrated with your cabinetry.', list: ['Single wall ovens', 'Double wall ovens', 'Steam and speed ovens', 'Built-in microwaves', 'Flush cabinet installation'] },
        { title: 'Ventilation', text: 'Hoods and downdraft systems for proper air circulation.', list: ['Wall-mounted hoods', 'Island hoods', 'Hood liners', 'Downdraft systems', 'Ductwork installation'] },
      ],
    },
    process: {
      heading: 'How a cooking installation works',
      steps: [
        { title: 'Pre-installation review (optional)', text: 'An optional paid visit we recommend before installation day to verify gas lines, electrical service, and ventilation requirements.' },
        { title: 'Delivery and installation', text: 'We carefully deliver, position, and install your cooking appliances, connecting gas, electric, and ventilation to manufacturer specifications and local codes.' },
        { title: 'Gas, electric, and function testing', text: 'We check for gas leaks, verify electrical connections, and test every burner and oven.' },
        { title: 'Walkthrough and cleanup', text: 'We show you how your new appliances work and remove all packaging.' },
      ],
    },
    gallery: [
      'range-brass-hood',
      'wolf-rangetop-marble',
      'wall-ovens-white',
      'wolf-range-estate',
      'wolf-range-navy',
      'wolf-range-white',
    ],
    faq: [
      { q: 'Which cooking brands do you install?', a: 'We are certified for Wolf and JennAir and experienced in the professional installation of all major range, cooktop, wall oven, microwave, and ventilation brands.' },
      { q: 'How long does a range installation take?', a: 'Most professional range installations take two to three hours, including the gas line connection, electrical hookup, and testing.' },
      { q: 'Do you install gas lines and ventilation hoods?', a: 'Yes. We connect gas lines for ranges and cooktops and install wall-mounted hoods, island hoods, liners, and downdraft ventilation.' },
      { q: 'What electrical service does a dual fuel range need?', a: 'Dual fuel ranges typically need 240-volt electrical service. We can verify your service and upgrade it if needed.' },
    ],
    areasText: categoryAreas,
  },
  {
    slug: 'cleaning-installation',
    path: '/cleaning-installation/',
    kind: 'category',
    category: 'Cleaning',
    brands: ['Cove', 'JennAir'],
    nav: 'Cleaning',
    title: 'Dishwasher & Laundry Installation (Cove, JennAir & All Brands) | Southern Home Installation',
    description: 'Certified Cove and JennAir dishwasher installation, plus all major dishwashers, washers, and dryers across Tampa Bay and Florida. Request a quote.',
    eyebrow: 'Cleaning',
    h1: 'Dishwasher and laundry installation in Tampa Bay and Florida',
    lede: 'Fully integrated and panel-ready dishwashers, plus washers and dryers for Cove, JennAir, and all major brands, plumbed, leveled, and leak tested.',
    hero: 'dishwasher-carved-panel',
    intro: {
      heading: 'Dishwashers and laundry, fitted cleanly and quietly',
      paras: [
        'Integrated dishwashers are designed to blend seamlessly into the kitchen. That only works when the panel is mounted square, the door clears the adjacent cabinets, and the unit sits perfectly level.',
        'Our technicians are Cove and JennAir certified and experienced across all major dishwasher, washer, and dryer brands. We mount custom panels, make leak-free water, drain, and vent connections, and test every connection before we leave.',
      ],
      img: 'dishwasher-sage-panel',
    },
    cards: {
      heading: 'Cleaning appliances we install',
      items: [
        { title: 'Fully integrated dishwashers', text: 'Dishwashers with hidden controls that blend into your cabinetry.', list: ['Hidden control panels', 'Custom panel installation', 'Flush installation', 'Cabinet alignment'] },
        { title: 'Panel-ready and stainless dishwashers', text: 'Custom-front and stainless models fitted square to your kitchen.', list: ['Door panel attachment', 'Handle installation', 'Toe kick installation', 'Built-in stainless models'] },
        { title: 'Washers and dryers', text: 'Front-load, top-load, stacked, and built-in laundry installations.', list: ['Washer water and drain hookup', 'Electric and gas dryer hookup', 'Stacking kit installation', 'Venting and leveling'] },
        { title: 'Connections and removal', text: 'Everything needed for a clean, reliable installation.', list: ['Water supply connection', 'Drain line installation', 'Electrical hookup', 'Old appliance haul-away'] },
      ],
    },
    process: {
      heading: 'How a cleaning installation works',
      steps: [
        { title: 'Pre-installation review (optional)', text: 'An optional paid visit we recommend ahead of time to verify the cabinet opening, water supply, drain, venting, and electrical connection.' },
        { title: 'Delivery and installation', text: 'We remove your old appliance if needed, connect water, drain, gas, and electrical lines, fit any custom panel, and level and secure the unit.' },
        { title: 'Water, electric, and cycle testing', text: 'We test water, drain, gas, and electrical connections and run a cycle to verify leak-free operation.' },
        { title: 'Walkthrough and cleanup', text: 'We show you how your new appliance works and remove all packaging.' },
      ],
    },
    galleryHeading: 'More kitchen installations',
    gallery: ['refrigeration-oak-wine', 'refrigeration-white-panels', 'wolf-range-white', 'refrigeration-driftwood'],
    faq: [
      { q: 'Which dishwasher and laundry brands do you install?', a: 'We are certified for Cove and JennAir and experienced in the professional installation of all major dishwasher, washer, and dryer brands.' },
      { q: 'How long does a dishwasher installation take?', a: 'Most dishwasher installations take one to two hours. Panel-ready models with custom panels can take longer.' },
      { q: 'Do you install custom cabinet panels on dishwashers?', a: 'Yes. We specialize in mounting and aligning custom door panels on fully integrated and panel-ready dishwashers.' },
      { q: 'Do you remove the old dishwasher, washer, or dryer?', a: 'Yes. We offer removal and haul-away of your old appliance as part of the installation.' },
    ],
    areasText: categoryAreas,
  },
  {
    slug: 'tampa',
    path: '/service-areas/tampa/',
    kind: 'city',
    city: 'Tampa',
    nav: 'Tampa',
    title: 'Luxury Appliance Installation in Tampa, FL | Southern Home Installation',
    description: 'Sub-Zero, Wolf, Cove & JennAir certified installers serving Tampa, from Hyde Park and South Tampa to Davis Islands. All major brands installed. Free local quotes.',
    eyebrow: 'Service area',
    h1: 'Appliance installation in Tampa, Florida',
    lede: 'Sub-Zero, Wolf, Cove, and JennAir certified installation, plus all major appliance brands for homes across Tampa, from Hyde Park and South Tampa to Davis Islands and Westshore.',
    hero: 'wolf-range-navy',
    intro: {
      heading: 'Your Tampa installers for luxury appliances',
      paras: [
        'Southern Home Installation is a family-owned team based just across the bay in Clearwater. For more than 30 years, we have installed high-end appliances in Tampa kitchens.',
        // DRAFT: confirm these project types with the owner.
        'Whether you are renovating a bungalow in Hyde Park, finishing a new build on Davis Islands, or updating a high-rise kitchen in Channelside, we plan the installation around your home and your schedule.',
      ],
      img: 'refrigeration-stainless-wine',
    },
    cards: {
      heading: 'What we install in Tampa',
      items: [
        { title: 'Refrigeration', href: 'refrigeration-installation', text: 'Sub-Zero, JennAir, and all major built-in refrigerators, columns, and wine storage.', list: ['Built-in refrigerators', 'Column refrigerators and freezers', 'Wine storage', 'Undercounter units'] },
        { title: 'Cooking', href: 'cooking-installation', text: 'Wolf, JennAir, and all major ranges, cooktops, wall ovens, and hoods.', list: ['Professional ranges', 'Gas and induction cooktops', 'Wall ovens and microwaves', 'Ventilation hoods'] },
        { title: 'Cleaning', href: 'cleaning-installation', text: 'Cove, JennAir, and all major dishwashers, washers, and dryers.', list: ['Fully integrated dishwashers', 'Panel-ready dishwashers', 'Washers and dryers', 'Custom panel installation'] },
        { title: 'Additional services', text: 'Everything else that a clean installation can require.', list: ['Appliance removal and haul-away', 'Water line installation', 'Gas line hookup', 'Venting and electrical upgrades'] },
      ],
    },
    // DRAFT: local guidance written for this site. Confirm with the owner.
    notes: {
      heading: 'Good to know for Tampa homes',
      items: [
        { title: 'High-rise condos', text: 'Buildings in Channelside, on Harbour Island, and along Bayshore Boulevard often require a reserved service elevator and a certificate of insurance. Tell us your building\u2019s rules when you call, so we can plan around them.' },
        { title: 'Older homes', text: 'Homes in Hyde Park and Palma Ceia can have tight doorways and older wiring or gas lines. An optional pre-installation review lets us check access, electrical service, and gas supply ahead of installation day.' },
        { title: 'New builds and remodels', text: 'Share your cabinet drawings and appliance model numbers early, or schedule a pre-installation review to confirm openings and utilities before your appliances arrive.' },
      ],
    },
    neighborhoods: ['South Tampa', 'Hyde Park', 'Palma Ceia', 'Beach Park', 'Davis Islands', 'Harbour Island', 'Bayshore', 'Channelside', 'Downtown Tampa', 'Westshore'],
    process: { heading: 'How an installation works', steps: process },
    gallery: ['wolf-range-walnut', 'refrigeration-bronze', 'wall-ovens-white', 'refrigeration-navy'],
    faq: [
      { q: 'Which Tampa neighborhoods do you serve?', a: 'We serve all of Tampa, including South Tampa, Hyde Park, Palma Ceia, Beach Park, Davis Islands, Harbour Island, Channelside, Downtown Tampa, and Westshore.' },
      { q: 'How do I schedule an installation in Tampa?', a: `Call ${biz.phone} or send us a request. We confirm the details of your appliances and your home, then schedule a time that works for you. We are open ${biz.hours}.` },
      { q: 'Which brands do you install in Tampa?', a: 'We are certified for Sub-Zero, Wolf, Cove, and JennAir, and experienced in the professional installation of all major appliance brands.' },
    ],
  },
  {
    slug: 'st-petersburg',
    path: '/service-areas/st-petersburg/',
    kind: 'city',
    city: 'St. Petersburg',
    nav: 'St. Petersburg',
    title: 'Luxury Appliance Installation in St. Petersburg, FL | Southern Home Installation',
    description: 'Sub-Zero, Wolf, Cove & JennAir certified installers serving St. Petersburg, from Old Northeast and Snell Isle to St. Pete Beach. All major brands installed. Free local quotes.',
    eyebrow: 'Service area',
    h1: 'Appliance installation in St. Petersburg, Florida',
    lede: 'Sub-Zero, Wolf, Cove, and JennAir certified installation, plus all major appliance brands for homes across St. Petersburg, from Historic Old Northeast and Snell Isle to the Gulf beaches.',
    hero: 'refrigeration-white-wine',
    intro: {
      heading: 'Your St. Petersburg installers for luxury appliances',
      paras: [
        'Southern Home Installation is a family-owned team based in Clearwater, a short drive up the Pinellas peninsula. For more than 30 years, we have installed high-end appliances in St. Petersburg kitchens.',
        // DRAFT: confirm these project types with the owner.
        'From historic homes near Coffee Pot Bayou to waterfront kitchens on Snell Isle and condos downtown, we make sure every installation meets the manufacturer\u2019s specifications and local building codes.',
      ],
      img: 'refrigeration-driftwood',
    },
    cards: {
      heading: 'What we install in St. Petersburg',
      items: [
        { title: 'Refrigeration', href: 'refrigeration-installation', text: 'Sub-Zero, JennAir, and all major built-in refrigerators, columns, and wine storage.', list: ['Built-in refrigerators', 'Column refrigerators and freezers', 'Wine storage', 'Undercounter units'] },
        { title: 'Cooking', href: 'cooking-installation', text: 'Wolf, JennAir, and all major ranges, cooktops, wall ovens, and hoods.', list: ['Professional ranges', 'Gas and induction cooktops', 'Wall ovens and microwaves', 'Ventilation hoods'] },
        { title: 'Cleaning', href: 'cleaning-installation', text: 'Cove, JennAir, and all major dishwashers, washers, and dryers.', list: ['Fully integrated dishwashers', 'Panel-ready dishwashers', 'Washers and dryers', 'Custom panel installation'] },
        { title: 'Additional services', text: 'Everything else that a clean installation can require.', list: ['Appliance removal and haul-away', 'Water line installation', 'Gas line hookup', 'Venting and electrical upgrades'] },
      ],
    },
    // DRAFT: local guidance written for this site. Confirm with the owner.
    notes: {
      heading: 'Good to know for St. Petersburg homes',
      items: [
        { title: 'Historic homes', text: 'Many homes in Historic Old Northeast and Historic Kenwood were built long before 48-inch ranges and column refrigeration. An optional pre-installation review lets us check doorways, floor levels, and electrical service ahead of time.' },
        { title: 'Downtown condos', text: 'Most downtown towers schedule deliveries and require proof of insurance. Send us your building\u2019s requirements, and we plan the installation to fit them.' },
        { title: 'Beach communities', text: 'We also install in St. Pete Beach, Pass-a-Grille, and Tierra Verde. Tell us about bridge, gate, or parking restrictions when you book.' },
      ],
    },
    neighborhoods: ['Historic Old Northeast', 'Snell Isle', 'Shore Acres', 'Downtown St. Pete', 'Historic Kenwood', 'Disston Heights', 'Tierra Verde', 'Pass-a-Grille', 'St. Pete Beach'],
    process: { heading: 'How an installation works', steps: process },
    gallery: ['refrigeration-white-panels', 'wolf-range-white', 'wine-column-black', 'dishwasher-carved-panel'],
    faq: [
      { q: 'Which St. Petersburg neighborhoods do you serve?', a: 'We serve all of St. Petersburg, including Historic Old Northeast, Snell Isle, Shore Acres, Downtown St. Pete, Historic Kenwood, Disston Heights, Tierra Verde, Pass-a-Grille, and St. Pete Beach.' },
      { q: 'How do I schedule an installation in St. Petersburg?', a: `Call ${biz.phone} or send us a request. We confirm the details of your appliances and your home, then schedule a time that works for you. We are open ${biz.hours}.` },
      { q: 'Which brands do you install in St. Petersburg?', a: 'We are certified for Sub-Zero, Wolf, Cove, and JennAir, and experienced in the professional installation of all major appliance brands.' },
    ],
  },
];
