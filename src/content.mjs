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
  'wine-column-black': { alt: 'Full-height wine column built into black cabinetry', cap: 'Full-height wine column', cat: 'Wine storage' },
  'refrigeration-black-panels': { alt: 'Integrated column refrigeration concealed behind matte black panels', cap: 'Integrated columns, matte black', cat: 'Refrigeration' },
  'refrigeration-armoire': { alt: 'Built-in refrigerator concealed inside a carved wood armoire in an estate home', cap: 'Refrigerator in a carved armoire', cat: 'Refrigeration' },
  'refrigeration-navy': { alt: 'Integrated refrigerator behind navy shaker panels with brass pulls', cap: 'Integrated refrigerator, navy', cat: 'Refrigeration' },
  'refrigeration-white-wine': { alt: 'White panel-ready refrigerator beside a glass-door wine column', cap: 'White panels with wine column', cat: 'Refrigeration' },
  'refrigeration-bronze': { alt: 'Integrated refrigerator and freezer faced with bronze metal panels', cap: 'Bronze-paneled columns', cat: 'Refrigeration' },
  'refrigeration-driftwood': { alt: 'Panel-ready built-in refrigerator in a driftwood cabinet finish', cap: 'Built-in refrigerator, driftwood', cat: 'Refrigeration' },
  'refrigeration-white-panels': { alt: 'Panel-ready built-in refrigerator with freezer drawers in white cabinetry', cap: 'Built-in refrigerator, white', cat: 'Refrigeration' },
  'dishwasher-carved-panel': { alt: 'Fully integrated dishwasher hidden behind a hand-carved cabinet panel', cap: 'Dishwasher, carved panel', cat: 'Dishwashers' },
  'dishwasher-sage-panel': { alt: 'Panel-ready dishwasher concealed in a run of sage green cabinetry', cap: 'Dishwasher, sage cabinetry', cat: 'Dishwashers' },
};

export const stats = [
  { n: '30+', label: 'Years of experience' },
  { n: '500+', label: 'Installations completed' },
  { n: '4', label: 'Luxury brands we specialize in' },
];

export const trust = [
  { title: 'Factory certified', text: 'Our technicians are factory trained and certified for Sub-Zero, Wolf, and Cove, and experienced with JennAir.' },
  { title: 'Warranty protected', text: 'We install to the manufacturer\u2019s specifications, so your warranty stays valid.' },
  { title: 'Licensed and insured', text: 'We are fully licensed and insured, for your protection and peace of mind.' },
  { title: 'Family owned and operated', text: 'You work with the same family team from the first call to the final walkthrough.' },
];

export const brands = [
  {
    slug: 'sub-zero-installation',
    name: 'Sub-Zero',
    what: 'Refrigeration and wine storage',
    text: 'Built-in and column refrigerators, freezers, and wine storage, fitted flush with your cabinetry and tested before we leave.',
    img: 'refrigeration-oak-wine',
  },
  {
    slug: 'wolf-installation',
    name: 'Wolf',
    what: 'Ranges, ovens, and ventilation',
    text: 'Ranges, rangetops, wall ovens, and hoods, with gas and 240-volt connections made to Wolf specifications and tested for safety.',
    img: 'wolf-range-herringbone',
  },
  {
    slug: 'cove-dishwasher-installation',
    name: 'Cove',
    what: 'Dishwashers',
    text: 'Fully integrated and panel-ready dishwashers, plumbed, leveled, and aligned so the panel disappears into the cabinet run.',
    img: 'dishwasher-carved-panel',
  },
  {
    slug: 'jennair-installation',
    name: 'JennAir',
    what: 'Columns, ranges, and ovens',
    text: 'Built-in refrigeration, column units, ranges, wall ovens, and dishwashers, installed to JennAir specifications and tested before we leave.',
    img: 'range-brass-hood',
  },
];

export const alsoInstall = [
  'Washers and dryers',
  'Range hoods and microwaves',
  'Water line installation',
  'Gas line hookup',
  'Vent installation',
  'Appliance removal and haul-away',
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

export const homeFaq = [
  {
    q: 'Which brands do you install?',
    a: 'We specialize in Sub-Zero, Wolf, Cove, and JennAir, and we are factory certified for Sub-Zero, Wolf, and Cove. We install all other major appliance brands as well, along with washers, dryers, and range hoods.',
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
  title: 'Sub-Zero, Wolf, Cove & JennAir Installation in Tampa Bay | Southern Home Installation',
  description: `Factory-certified Sub-Zero, Wolf, and Cove installation, plus JennAir installation across Tampa Bay and Florida. Family owned, 30+ years. Call ${biz.phone}.`,
  lede: 'A family-owned team of luxury appliance installers. For more than 30 years, we have fitted Sub-Zero, Wolf, Cove, and JennAir appliances into homes across Tampa Bay and throughout Florida.',
  hero: 'range-brass-hood',
};

const brandAreas =
  'We install throughout Tampa Bay, including Tampa, St. Petersburg, Clearwater, Dunedin, Palm Harbor, Safety Harbor, Largo, Seminole, Tarpon Springs, Oldsmar, and Belleair. We also travel anywhere in Florida, including Sarasota, with a mileage charge for locations more than 30 miles from Clearwater.';

const cityAdditionalNote =
  'We also offer appliance removal and haul-away, leveling, water line installation, gas line hookups, venting, and electrical upgrades.';

export const pages = [
  {
    slug: 'sub-zero-installation',
    path: '/sub-zero-installation/',
    kind: 'brand',
    brand: 'Sub-Zero',
    nav: 'Sub-Zero',
    title: 'Sub-Zero Installation in Tampa Bay & Florida | Southern Home Installation',
    description: 'Certified Sub-Zero refrigerator, freezer, and wine storage installation across Tampa Bay and Florida. Custom panels fitted and your warranty protected. Request a quote.',
    eyebrow: 'Sub-Zero',
    h1: 'Certified Sub-Zero installation in Tampa Bay',
    lede: 'Built-in refrigerators, column freezers, and wine storage, installed by factory-trained technicians and aligned precisely with your cabinetry.',
    hero: 'refrigeration-oak-wine',
    intro: {
      heading: 'Refrigeration that disappears into the room',
      paras: [
        'A Sub-Zero is a significant investment in your home. Installed well, it sits perfectly flush, the panels line up with the cabinetry around it, and it runs quietly for decades.',
        'Our factory-certified technicians have more than 30 years of experience with Sub-Zero refrigerators, freezers, and wine storage. Every installation meets or exceeds the manufacturer\u2019s specifications, which protects your warranty.',
      ],
      img: 'refrigeration-black-panels',
    },
    cards: {
      heading: 'Sub-Zero products we install',
      items: [
        { title: 'Built-in refrigerators', text: 'Classic built-in models, aligned precisely and fitted with custom panels.', list: ['Over-and-under models', 'Side-by-side models', 'French door models', 'Custom panel installation', 'Water line connection'] },
        { title: 'Column refrigerators and freezers', text: 'Designer columns that you can place separately or pair together.', list: ['18-inch to 36-inch columns', 'All-refrigerator columns', 'All-freezer columns', 'Paired column installation', 'Panel-ready models'] },
        { title: 'Wine storage', text: 'Wine preservation with built-in and full-height column models.', list: ['Undercounter wine storage', 'Dual-zone units', 'Full-height wine columns', 'Panel-ready installation', 'Shelf configuration'] },
        { title: 'Undercounter units', text: 'Refrigeration for bars, kitchens, and outdoor spaces.', list: ['Undercounter refrigerators', 'Undercounter freezers', 'Ice makers', 'Beverage centers', 'Refrigerator drawers'] },
      ],
    },
    process: {
      heading: 'How a Sub-Zero installation works',
      steps: process,
    },
    gallery: ['refrigeration-armoire', 'refrigeration-stainless-wine', 'wine-column-black', 'refrigeration-navy'],
    faq: [
      { q: 'How long does a Sub-Zero installation take?', a: 'Most Sub-Zero installations take two to four hours, depending on the model. Built-in units with custom panels can take longer.' },
      { q: 'Do I need to be home during the installation?', a: 'Yes. We recommend that you are there for the final inspection, so we can walk you through your new Sub-Zero.' },
      { q: 'Do you remove the old refrigerator?', a: 'Yes. We offer appliance removal and haul-away.' },
      { q: 'Does a Sub-Zero refrigerator need a water line?', a: 'Most Sub-Zero refrigerators with an ice maker or water dispenser need a water line. If you do not have one, we can install it.' },
    ],
    areasText: brandAreas,
  },
  {
    slug: 'wolf-installation',
    path: '/wolf-installation/',
    kind: 'brand',
    brand: 'Wolf',
    nav: 'Wolf',
    title: 'Wolf Range Installation in Tampa Bay & Florida | Southern Home Installation',
    description: 'Certified Wolf range, cooktop, wall oven, and hood installation across Tampa Bay and Florida. Licensed gas and 240-volt connections, tested for safety. Request a quote.',
    eyebrow: 'Wolf',
    h1: 'Certified Wolf installation in Tampa Bay',
    lede: 'Ranges, cooktops, wall ovens, and ventilation, connected to Wolf specifications and tested before you cook your first meal.',
    hero: 'wolf-range-herringbone',
    intro: {
      heading: 'Professional heat, installed with precision',
      paras: [
        'Wolf cooking appliances need a precise installation to perform well and operate safely. Gas pressure, electrical service, clearances, and ventilation all have to be right.',
        'Our factory-certified technicians have more than 30 years of experience with Wolf ranges, cooktops, ovens, and hoods. We handle gas and electric connections, level every appliance, and test each burner and oven before we leave.',
      ],
      img: 'wolf-range-walnut',
    },
    cards: {
      heading: 'Wolf products we install',
      items: [
        { title: 'Ranges', text: 'Professional ranges with gas and electrical connections.', list: ['30-inch to 60-inch ranges', 'Dual fuel ranges', 'All-gas ranges', 'Induction ranges', 'Gas line connection', '240-volt electrical hookup'] },
        { title: 'Cooktops and rangetops', text: 'Gas, electric, and induction cooktops, fitted to your countertop.', list: ['Gas cooktops', 'Induction cooktops', 'Electric cooktops', '15-inch to 48-inch sizes', 'Downdraft ventilation'] },
        { title: 'Wall ovens', text: 'Single and double wall ovens, integrated with your cabinetry.', list: ['Single wall ovens', 'Double wall ovens', 'Steam ovens', 'Speed ovens', 'Built-in installation'] },
        { title: 'Ventilation', text: 'Hoods and downdraft systems for proper air circulation.', list: ['Wall-mounted hoods', 'Island hoods', 'Hood liners', 'Downdraft systems', 'Ductwork installation'] },
      ],
    },
    process: {
      heading: 'How a Wolf installation works',
      steps: [
        { title: 'Pre-installation review (optional)', text: 'An optional paid visit we recommend before installation day to verify gas lines, electrical service, and ventilation requirements.' },
        { title: 'Delivery and installation', text: 'We carefully deliver, position, and install your Wolf appliance, connecting gas, electric, and ventilation to Wolf specifications and local codes.' },
        { title: 'Gas, electric, and function testing', text: 'We check for gas leaks, verify electrical connections, and test every burner and oven.' },
        { title: 'Walkthrough and cleanup', text: 'We show you how your new Wolf appliance works and remove all packaging.' },
      ],
    },
    gallery: ['range-brass-hood', 'wolf-rangetop-marble', 'wall-ovens-white', 'wolf-range-estate'],
    faq: [
      { q: 'How long does a Wolf range installation take?', a: 'Most Wolf range installations take two to three hours. That includes the gas line connection, electrical hookup, and testing.' },
      { q: 'Do you install gas lines for Wolf ranges?', a: 'Yes. We are licensed to install and connect gas lines for Wolf gas ranges and cooktops.' },
      { q: 'Can you install Wolf ventilation hoods?', a: 'Yes. We install all Wolf ventilation products, including wall-mounted hoods, island hoods, and downdraft systems.' },
      { q: 'What electrical service does a Wolf dual fuel range need?', a: 'Wolf dual fuel ranges typically need 240-volt electrical service. We can verify your service and upgrade it if needed.' },
    ],
    areasText: brandAreas,
  },
  {
    slug: 'cove-dishwasher-installation',
    path: '/cove-dishwasher-installation/',
    kind: 'brand',
    brand: 'Cove',
    nav: 'Cove',
    title: 'Cove Dishwasher Installation in Tampa Bay & Florida | Southern Home Installation',
    description: 'Certified Cove dishwasher installation across Tampa Bay and Florida. Custom panels fitted, plumbing and electrical connected, and water and cycles tested. Request a quote.',
    eyebrow: 'Cove',
    h1: 'Certified Cove dishwasher installation in Tampa Bay',
    lede: 'Fully integrated and panel-ready dishwashers, plumbed, leveled, and aligned so they vanish into your cabinetry.',
    hero: 'dishwasher-carved-panel',
    intro: {
      heading: 'A dishwasher you should not notice',
      paras: [
        'Cove dishwashers come from the makers of Sub-Zero and Wolf, and they are designed to blend into the kitchen. That only works when the panel is mounted square, the door clears the adjacent cabinets, and the unit sits perfectly level.',
        'Our factory-certified technicians specialize in Cove installation. We fit custom panels, make leak-free water and drain connections, and test water, drain, and electrical lines before we leave.',
      ],
      img: 'dishwasher-sage-panel',
    },
    cards: {
      heading: 'Cove models we install',
      items: [
        { title: 'Fully integrated models', text: 'Dishwashers with hidden controls that blend into your cabinetry.', list: ['Hidden control panels', 'Custom panel installation', 'Flush installation', 'Cabinet alignment'] },
        { title: 'Panel-ready models', text: 'Dishwashers that take a custom door panel to match your kitchen.', list: ['Door panel attachment', 'Handle installation', 'Toe kick installation', 'Precise alignment'] },
        { title: 'Stainless steel models', text: 'Dishwashers with a stainless steel front and visible controls.', list: ['Front control models', 'Built-in installation', 'Cabinet integration'] },
        { title: 'Connections', text: 'Everything the dishwasher needs to run reliably.', list: ['Water supply connection', 'Drain line installation', 'Electrical hookup', 'Leveling and securing'] },
      ],
    },
    process: {
      heading: 'How a Cove installation works',
      steps: [
        { title: 'Pre-installation review (optional)', text: 'An optional paid visit we recommend ahead of time to verify the cabinet opening, water supply, drain, and electrical connection.' },
        { title: 'Delivery and installation', text: 'We remove your old dishwasher if needed, connect water, drain, and electrical lines, fit any custom panel, and level and secure the unit.' },
        { title: 'Water and cycle testing', text: 'We test water, drain, and electrical connections and run a cycle to verify leak-free operation.' },
        { title: 'Walkthrough and cleanup', text: 'We show you how your new Cove works and remove all packaging.' },
      ],
    },
    galleryHeading: 'More kitchen installations',
    gallery: ['refrigeration-oak-wine', 'refrigeration-white-panels', 'wolf-range-white', 'refrigeration-driftwood'],
    faq: [
      { q: 'How long does a Cove dishwasher installation take?', a: 'Most Cove dishwasher installations take one to two hours. Panel-ready models with custom panels can take longer.' },
      { q: 'Do you install custom panels on Cove dishwashers?', a: 'Yes. We specialize in custom panel installation for fully integrated and panel-ready Cove models.' },
      { q: 'Do you remove the old dishwasher?', a: 'Yes. We offer removal and haul-away of your old dishwasher as part of the installation.' },
      { q: 'What connections does a Cove dishwasher need?', a: 'A Cove dishwasher needs a water supply, a drain connection, and a 120-volt outlet or hardwired electrical connection.' },
    ],
    areasText: brandAreas,
  },
  {
    // DRAFT: confirm JennAir page copy and certification status with the owner.
    slug: 'jennair-installation',
    path: '/jennair-installation/',
    kind: 'brand',
    brand: 'JennAir',
    nav: 'JennAir',
    title: 'JennAir Appliance Installation in Tampa Bay & Florida | Southern Home Installation',
    description: 'Professional JennAir refrigerator, column, range, wall oven, and dishwasher installation across Tampa Bay and Florida. Family owned, 30+ years. Request a quote.',
    eyebrow: 'JennAir',
    h1: 'JennAir appliance installation in Tampa Bay and Florida',
    lede: 'Built-in refrigerators, columns, professional ranges, wall ovens, and dishwashers, fitted to JennAir specifications and tested before we leave.',
    hero: 'range-brass-hood',
    intro: {
      heading: 'Built-in luxury, fitted cleanly to your kitchen',
      paras: [
        'JennAir appliances are built to integrate seamlessly with custom cabinetry, whether you are installing paired refrigeration columns, a commercial-style range, or flush wall ovens.',
        'With more than 30 years of luxury appliance installation experience, our family-owned team handles delivery, custom panel alignment, water, gas, and electrical hookups, and full connection testing before we leave.',
      ],
      img: 'refrigeration-bronze',
    },
    cards: {
      heading: 'JennAir products we install',
      items: [
        { title: 'Refrigerators and columns', text: 'Built-in and integrated columns, aligned precisely with custom panels.', list: ['Built-in refrigerators', 'Refrigerator and freezer columns', 'Wine columns', 'Custom panel installation', 'Water line connection'] },
        { title: 'Ranges and rangetops', text: 'Gas, dual fuel, and induction cooking appliances connected safely.', list: ['Commercial-style ranges', 'Dual fuel and all-gas ranges', 'Induction and gas cooktops', 'Gas line connection', '240-volt electrical hookup'] },
        { title: 'Wall ovens and ventilation', text: 'Flush-mounted wall ovens, microwave drawers, and ventilation hoods.', list: ['Single and double wall ovens', 'Steam and speed ovens', 'Wall and island range hoods', 'Downdraft ventilation'] },
        { title: 'Dishwashers', text: 'Panel-ready and stainless JennAir dishwashers, plumbed and leveled.', list: ['Panel-ready dishwashers', 'Stainless steel models', 'Water and drain connections', 'Cabinet alignment'] },
      ],
    },
    process: {
      heading: 'How a JennAir installation works',
      steps: process,
    },
    galleryHeading: 'More kitchen installations',
    gallery: ['wall-ovens-white', 'refrigeration-black-panels', 'refrigeration-navy', 'refrigeration-white-panels'],
    faq: [
      { q: 'Which JennAir appliances do you install?', a: 'We install the full line of JennAir kitchen appliances, including built-in refrigerators, columns, wine storage, ranges, cooktops, wall ovens, hoods, and dishwashers.' },
      { q: 'Do you install custom cabinet panels on JennAir units?', a: 'Yes. We mount and align custom panels on panel-ready JennAir refrigerators, columns, and dishwashers.' },
      { q: 'Do you handle gas, water, and electrical hookups?', a: 'Yes. We connect water, gas, and electrical lines to manufacturer specifications and test every connection before we leave.' },
      { q: 'Do you install JennAir appliances outside of Tampa Bay?', a: `Yes. ${travelNote}` },
    ],
    areasText: brandAreas,
  },
  {
    slug: 'tampa',
    path: '/service-areas/tampa/',
    kind: 'city',
    city: 'Tampa',
    nav: 'Tampa',
    title: 'Sub-Zero, Wolf, Cove & JennAir Installation in Tampa, FL',
    description: 'Certified Sub-Zero, Wolf, and Cove installation, plus JennAir appliance installation in Tampa, from Hyde Park and South Tampa to Davis Islands. Family owned. Free quotes.',
    eyebrow: 'Service area',
    h1: 'Appliance installation in Tampa, Florida',
    lede: 'Sub-Zero, Wolf, Cove, and JennAir installation for homes across Tampa, from Hyde Park and South Tampa to Davis Islands and Westshore.',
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
        { title: 'Sub-Zero', href: 'sub-zero-installation', text: 'Refrigerators, freezers, and wine storage, with custom panels fitted and your warranty protected.', list: ['Built-in refrigerators', 'Column refrigerators and freezers', 'Wine storage', 'Undercounter units'] },
        { title: 'Wolf', href: 'wolf-installation', text: 'Ranges, cooktops, and ovens, with gas and electric connections made precisely and safely.', list: ['Professional ranges', 'Gas and induction cooktops', 'Wall ovens', 'Ventilation hoods'] },
        { title: 'Cove', href: 'cove-dishwasher-installation', text: 'Dishwashers, plumbed and aligned for a seamless fit with your cabinetry.', list: ['Fully integrated models', 'Panel-ready models', 'Stainless steel models', 'Custom panel installation'] },
        { title: 'JennAir', href: 'jennair-installation', text: 'Built-in columns, ranges, wall ovens, and dishwashers, fitted and tested to specification.', list: ['Refrigeration columns', 'Professional ranges', 'Wall ovens and hoods', 'Panel-ready dishwashers'] },
      ],
      note: cityAdditionalNote,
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
      { q: 'Are you certified to install Sub-Zero, Wolf, and Cove?', a: 'Yes. Our technicians are factory trained and certified for Sub-Zero, Wolf, and Cove, and we also install JennAir and other luxury appliances to manufacturer specifications.' },
    ],
  },
  {
    slug: 'st-petersburg',
    path: '/service-areas/st-petersburg/',
    kind: 'city',
    city: 'St. Petersburg',
    nav: 'St. Petersburg',
    title: 'Sub-Zero, Wolf, Cove & JennAir Installation in St. Petersburg, FL',
    description: 'Certified Sub-Zero, Wolf, and Cove installation, plus JennAir appliance installation in St. Petersburg, from Old Northeast and Snell Isle to St. Pete Beach. Free quotes.',
    eyebrow: 'Service area',
    h1: 'Appliance installation in St. Petersburg, Florida',
    lede: 'Sub-Zero, Wolf, Cove, and JennAir installation for homes across St. Petersburg, from Historic Old Northeast and Snell Isle to the Gulf beaches.',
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
        { title: 'Sub-Zero', href: 'sub-zero-installation', text: 'Refrigerators, freezers, and wine storage, with custom panels fitted and your warranty protected.', list: ['Built-in refrigerators', 'Column refrigerators and freezers', 'Wine storage', 'Undercounter units'] },
        { title: 'Wolf', href: 'wolf-installation', text: 'Ranges, cooktops, and ovens, with gas and electric connections made precisely and safely.', list: ['Professional ranges', 'Gas and induction cooktops', 'Wall ovens', 'Ventilation hoods'] },
        { title: 'Cove', href: 'cove-dishwasher-installation', text: 'Dishwashers, plumbed and aligned for a seamless fit with your cabinetry.', list: ['Fully integrated models', 'Panel-ready models', 'Stainless steel models', 'Custom panel installation'] },
        { title: 'JennAir', href: 'jennair-installation', text: 'Built-in columns, ranges, wall ovens, and dishwashers, fitted and tested to specification.', list: ['Refrigeration columns', 'Professional ranges', 'Wall ovens and hoods', 'Panel-ready dishwashers'] },
      ],
      note: cityAdditionalNote,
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
      { q: 'Are you certified to install Sub-Zero, Wolf, and Cove?', a: 'Yes. Our technicians are factory trained and certified for Sub-Zero, Wolf, and Cove, and we also install JennAir and other luxury appliances to manufacturer specifications.' },
    ],
  },
];
