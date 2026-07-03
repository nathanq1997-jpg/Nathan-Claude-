/* Orkney Trip Companion — sample data
   All entries are illustrative starting data. Opening times, prices and
   phone numbers change often — always confirm details before you travel. */

const AREA_COORDS = {
  "Kirkwall": { lat: 58.9814, lng: -2.9600 },
  "Stromness": { lat: 58.9631, lng: -3.2969 },
  "St Margaret's Hope": { lat: 58.8322, lng: -2.9490 },
  "Birsay": { lat: 59.1339, lng: -3.3382 },
  "Finstown": { lat: 59.0064, lng: -3.1372 },
  "Harray": { lat: 59.0180, lng: -3.1830 },
  "Evie": { lat: 59.1167, lng: -3.2333 },
  "Hoy": { lat: 58.8386, lng: -3.2500 },
  "Westray": { lat: 59.3167, lng: -2.9833 },
  "Sanday": { lat: 59.2500, lng: -2.5667 },
  "Shapinsay": { lat: 59.0333, lng: -2.8667 },
  "Rousay": { lat: 59.1500, lng: -3.0333 },
  "South Ronaldsay": { lat: 58.7800, lng: -2.9400 },
  "Other": { lat: 58.9814, lng: -2.9600 }
};

const NAMED_AREAS = [
  { name: "Kirkwall", ...AREA_COORDS["Kirkwall"] },
  { name: "Stromness", ...AREA_COORDS["Stromness"] },
  { name: "St Margaret's Hope", ...AREA_COORDS["St Margaret's Hope"] },
  { name: "Birsay", ...AREA_COORDS["Birsay"] },
  { name: "Finstown", ...AREA_COORDS["Finstown"] },
  { name: "Harray", ...AREA_COORDS["Harray"] },
  { name: "Evie", ...AREA_COORDS["Evie"] },
  { name: "Hoy", ...AREA_COORDS["Hoy"] },
  { name: "Westray", ...AREA_COORDS["Westray"] },
  { name: "Sanday", ...AREA_COORDS["Sanday"] },
  { name: "Shapinsay", ...AREA_COORDS["Shapinsay"] },
  { name: "Rousay", ...AREA_COORDS["Rousay"] },
  { name: "South Ronaldsay", ...AREA_COORDS["South Ronaldsay"] }
];

const DEFAULT_PLACES = [
  // ---------- EAT ----------
  {
    id: "food-1", type: "food", name: "The Reel", area: "Kirkwall", island: "Mainland",
    category: "Café", tags: ["cafe", "quick-stop", "families"],
    description: "Relaxed café and folk music venue in the town centre. Coffee, cakes and light lunches, with live sessions some evenings.",
    simpleDescription: "Cosy café. Coffee, cakes, light lunches.",
    costGuide: "£", booking: "No", timeNeeded: "30-60 min", mobilityNote: "Step-free entrance",
    weatherNote: "Indoor", bestFor: ["Families", "Quick stop"], operator: "", from: "", to: "",
    phone: "+441856871000", websiteUrl: "https://www.facebook.com/thereelorkney/",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=The+Reel+Kirkwall+Orkney",
    coordinates: { lat: 58.9820, lng: -2.9598 }, source: "default"
  },
  {
    id: "food-2", type: "food", name: "Trenabies Café", area: "Kirkwall", island: "Mainland",
    category: "Café", tags: ["cafe", "older-visitors", "families"],
    description: "Traditional, unhurried café just off the main street. A calm spot for tea, soup and a sit-down.",
    simpleDescription: "Quiet café for tea and soup.",
    costGuide: "£", booking: "No", timeNeeded: "30-45 min", mobilityNote: "Step-free entrance",
    weatherNote: "Indoor", bestFor: ["Older visitors", "Families"], operator: "", from: "", to: "",
    phone: "", websiteUrl: "",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Trenabies+Cafe+Kirkwall",
    coordinates: { lat: 58.9808, lng: -2.9605 }, source: "default"
  },
  {
    id: "food-3", type: "food", name: "Helgi's Bar & Restaurant", area: "Kirkwall", island: "Mainland",
    category: "Pub food", tags: ["pub", "families", "couples"],
    description: "Harbourside pub with hearty local food, a good beer selection and a lively but relaxed atmosphere.",
    simpleDescription: "Harbour pub. Big meals, easy to find.",
    costGuide: "££", booking: "Recommended", timeNeeded: "1 hour", mobilityNote: "Step-free entrance",
    weatherNote: "Indoor", bestFor: ["Families", "Couples"], operator: "", from: "", to: "",
    phone: "+441856879293", websiteUrl: "https://helgis.co.uk/",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Helgis+Kirkwall+Orkney",
    coordinates: { lat: 58.9825, lng: -2.9590 }, source: "default"
  },
  {
    id: "food-4", type: "food", name: "The Shore Restaurant", area: "Kirkwall", island: "Mainland",
    category: "Seafood", tags: ["seafood", "couples", "older-visitors"],
    description: "Waterfront restaurant with fresh local seafood and Orkney produce. Nice for a proper sit-down meal.",
    simpleDescription: "Seafood by the water. Book ahead if you can.",
    costGuide: "££", booking: "Recommended", timeNeeded: "1-1.5 hours", mobilityNote: "Step-free entrance",
    weatherNote: "Indoor", bestFor: ["Couples", "Older visitors"], operator: "", from: "", to: "",
    phone: "+441856872200", websiteUrl: "https://www.theshorekirkwall.co.uk/",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=The+Shore+Restaurant+Kirkwall",
    coordinates: { lat: 58.9818, lng: -2.9585 }, source: "default"
  },
  {
    id: "food-5", type: "food", name: "Foveran Restaurant", area: "near Kirkwall", island: "Mainland",
    category: "Restaurant", tags: ["seafood", "couples", "booking"],
    description: "Restaurant with rooms just outside Kirkwall, sea views over Scapa Flow, and a menu built on local produce.",
    simpleDescription: "Nice sit-down meal, sea views. Book ahead.",
    costGuide: "£££", booking: "Required", timeNeeded: "1.5-2 hours", mobilityNote: "Step-free entrance",
    weatherNote: "Indoor", bestFor: ["Couples"], operator: "", from: "", to: "",
    phone: "+441856872389", websiteUrl: "https://www.thefoveran.com/",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Foveran+Restaurant+Orkney",
    coordinates: { lat: 58.9550, lng: -2.9700 }, source: "default"
  },
  {
    id: "food-6", type: "food", name: "Judith Glue Café", area: "Kirkwall", island: "Mainland",
    category: "Café", tags: ["cafe", "families", "quick-stop"],
    description: "Café attached to the well-known Orkney gift shop near the cathedral. Good for a quick coffee and cake stop.",
    simpleDescription: "Café next to the cathedral. Coffee and cake.",
    costGuide: "£", booking: "No", timeNeeded: "20-40 min", mobilityNote: "Step-free entrance",
    weatherNote: "Indoor", bestFor: ["Families", "Quick stop"], operator: "", from: "", to: "",
    phone: "+441856874225", websiteUrl: "https://www.judithglue.com/",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Judith+Glue+Kirkwall",
    coordinates: { lat: 58.9812, lng: -2.9599 }, source: "default"
  },
  {
    id: "food-7", type: "food", name: "Argo's Bakery", area: "Kirkwall", island: "Mainland",
    category: "Bakery", tags: ["bakery", "quick-stop", "families"],
    description: "Local bakery for Orkney bannocks, pies and sandwiches. Handy for picnic supplies before heading out.",
    simpleDescription: "Bakery. Good for a quick pie or sandwich.",
    costGuide: "£", booking: "No", timeNeeded: "10-15 min", mobilityNote: "Step-free entrance",
    weatherNote: "Indoor", bestFor: ["Quick stop", "Families"], operator: "", from: "", to: "",
    phone: "", websiteUrl: "",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Argos+Bakery+Kirkwall",
    coordinates: { lat: 58.9805, lng: -2.9610 }, source: "default"
  },
  {
    id: "food-8", type: "food", name: "Kirkwall Fish & Chips", area: "Kirkwall", island: "Mainland",
    category: "Takeaway", tags: ["takeaway", "quick-stop", "families"],
    description: "Straightforward chip shop in the town centre. Good option if you just need something quick and filling.",
    simpleDescription: "Chip shop. Quick and filling.",
    costGuide: "£", booking: "No", timeNeeded: "10-20 min", mobilityNote: "Step-free entrance",
    weatherNote: "Indoor/takeaway", bestFor: ["Quick stop", "Families"], operator: "", from: "", to: "",
    phone: "", websiteUrl: "",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Fish+and+Chips+Kirkwall",
    coordinates: { lat: 58.9816, lng: -2.9615 }, source: "default"
  },
  {
    id: "food-9", type: "food", name: "Julia's Café & Bistro", area: "Stromness", island: "Mainland",
    category: "Café", tags: ["cafe", "families", "older-visitors"],
    description: "Popular harbourfront café right by the ferry terminal. Good breakfasts and views over the harbour.",
    simpleDescription: "Café by the harbour, near the ferry.",
    costGuide: "£", booking: "No", timeNeeded: "30-45 min", mobilityNote: "Step-free entrance",
    weatherNote: "Indoor", bestFor: ["Families", "Older visitors"], operator: "", from: "", to: "",
    phone: "+441856850904", websiteUrl: "",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Julias+Cafe+Bistro+Stromness",
    coordinates: { lat: 58.9633, lng: -3.2978 }, source: "default"
  },
  {
    id: "food-10", type: "food", name: "Hamnavoe Restaurant", area: "Stromness", island: "Mainland",
    category: "Seafood", tags: ["seafood", "couples", "booking"],
    description: "Small, well-regarded evening restaurant serving local seafood. Opening hours are limited, so check ahead.",
    simpleDescription: "Evening seafood spot. Book ahead.",
    costGuide: "££", booking: "Recommended", timeNeeded: "1-1.5 hours", mobilityNote: "Step-free entrance",
    weatherNote: "Indoor", bestFor: ["Couples"], operator: "", from: "", to: "",
    phone: "+441856850606", websiteUrl: "",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Hamnavoe+Restaurant+Stromness",
    coordinates: { lat: 58.9625, lng: -3.2960 }, source: "default"
  },
  {
    id: "food-11", type: "food", name: "Ferry Inn", area: "Stromness", island: "Mainland",
    category: "Pub food", tags: ["pub", "families", "quick-stop"],
    description: "Easy-going pub right next to the Stromness ferry terminal. Good for a meal before or after sailing.",
    simpleDescription: "Pub next to the ferry terminal.",
    costGuide: "££", booking: "No", timeNeeded: "45-60 min", mobilityNote: "Step-free entrance",
    weatherNote: "Indoor", bestFor: ["Families", "Quick stop"], operator: "", from: "", to: "",
    phone: "+441856850280", websiteUrl: "https://www.ferryinn.com/",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Ferry+Inn+Stromness",
    coordinates: { lat: 58.9629, lng: -3.2965 }, source: "default"
  },
  {
    id: "food-12", type: "food", name: "The Skerries Bistro", area: "Sanday", island: "Sanday",
    category: "Seafood", tags: ["seafood", "scenic", "booking"],
    description: "Island bistro with sea views and fresh local seafood. Small, so booking ahead is a good idea.",
    simpleDescription: "Island seafood bistro. Book ahead.",
    costGuide: "££", booking: "Recommended", timeNeeded: "1-1.5 hours", mobilityNote: "Step-free entrance",
    weatherNote: "Indoor", bestFor: ["Couples", "Scenic"], operator: "", from: "", to: "",
    phone: "", websiteUrl: "",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Skerries+Bistro+Sanday+Orkney",
    coordinates: { lat: 59.2510, lng: -2.5600 }, source: "default"
  },
  {
    id: "food-13", type: "food", name: "Murray Arms Hotel", area: "St Margaret's Hope", island: "South Ronaldsay",
    category: "Pub food", tags: ["pub", "families", "quick-stop"],
    description: "Village hotel and pub close to the Pentland Ferries terminal. Handy stop when arriving or leaving via Gills Bay.",
    simpleDescription: "Pub near the ferry terminal.",
    costGuide: "££", booking: "No", timeNeeded: "45-60 min", mobilityNote: "Step-free entrance",
    weatherNote: "Indoor", bestFor: ["Families", "Quick stop"], operator: "", from: "", to: "",
    phone: "+441856831205", websiteUrl: "",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Murray+Arms+Hotel+St+Margarets+Hope",
    coordinates: { lat: 58.8324, lng: -2.9485 }, source: "default"
  },

  // ---------- SEE ----------
  {
    id: "see-1", type: "attraction", name: "Skara Brae", area: "West Mainland", island: "Mainland",
    category: "Neolithic sites", tags: ["history", "neolithic", "booking"],
    description: "Extraordinarily preserved Neolithic village, older than Stonehenge and the pyramids. Visitor centre with exhibits before you reach the site.",
    simpleDescription: "Ancient stone-age village. Famous and easy to visit.",
    costGuide: "££", booking: "Recommended", timeNeeded: "1.5-2 hours", mobilityNote: "Paths mostly firm, some uneven ground",
    weatherNote: "Mostly outdoor", bestFor: ["Families", "History"], operator: "Historic Environment Scotland",
    from: "", to: "", phone: "+441856841815", websiteUrl: "https://www.historicenvironment.scot/visit-a-place/places/skara-brae/",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Skara+Brae+Orkney",
    coordinates: { lat: 59.0486, lng: -3.3396 }, source: "default"
  },
  {
    id: "see-2", type: "attraction", name: "Ring of Brodgar", area: "West Mainland", island: "Mainland",
    category: "Neolithic sites", tags: ["history", "neolithic", "free", "easy-access"],
    description: "Huge Neolithic stone circle set in open moorland between two lochs. Free to visit, open at all times.",
    simpleDescription: "Big stone circle. Free, open any time.",
    costGuide: "Free", booking: "No", timeNeeded: "45-60 min", mobilityNote: "Flat gravel path, can be muddy",
    weatherNote: "Fully outdoor - exposed", bestFor: ["Free", "History"], operator: "Historic Environment Scotland",
    from: "", to: "", phone: "", websiteUrl: "https://www.historicenvironment.scot/visit-a-place/places/ring-of-brodgar/",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Ring+of+Brodgar+Orkney",
    coordinates: { lat: 59.0007, lng: -3.2278 }, source: "default"
  },
  {
    id: "see-3", type: "attraction", name: "Standing Stones of Stenness", area: "West Mainland", island: "Mainland",
    category: "Neolithic sites", tags: ["history", "neolithic", "free", "easy-access"],
    description: "Some of the oldest standing stones in Britain, a short stop just down the road from the Ring of Brodgar.",
    simpleDescription: "Tall ancient stones. Quick stop, free.",
    costGuide: "Free", booking: "No", timeNeeded: "20-30 min", mobilityNote: "Short flat path",
    weatherNote: "Fully outdoor", bestFor: ["Free", "History"], operator: "Historic Environment Scotland",
    from: "", to: "", phone: "", websiteUrl: "https://www.historicenvironment.scot/visit-a-place/places/standing-stones-of-stenness/",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Standing+Stones+of+Stenness",
    coordinates: { lat: 58.9946, lng: -3.2039 }, source: "default"
  },
  {
    id: "see-4", type: "attraction", name: "Maeshowe", area: "West Mainland", island: "Mainland",
    category: "Neolithic sites", tags: ["history", "neolithic", "booking"],
    description: "Chambered tomb, one of the finest in Europe, with famous Viking runic graffiti inside. Entry is by guided tour only - book ahead.",
    simpleDescription: "Ancient burial mound. Guided tour, book ahead.",
    costGuide: "££", booking: "Required", timeNeeded: "1 hour (tour)", mobilityNote: "Low entrance passage, not easy for limited mobility",
    weatherNote: "Mixed indoor/outdoor", bestFor: ["History"], operator: "Historic Environment Scotland",
    from: "", to: "", phone: "+441856851266", websiteUrl: "https://www.historicenvironment.scot/visit-a-place/places/maeshowe/",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Maeshowe+Orkney",
    coordinates: { lat: 58.9995, lng: -3.1877 }, source: "default"
  },
  {
    id: "see-5", type: "attraction", name: "St Magnus Cathedral", area: "Kirkwall", island: "Mainland",
    category: "Churches / cathedrals", tags: ["history", "free", "rainy-day", "easy-access"],
    description: "Striking red sandstone cathedral in the heart of Kirkwall, founded in 1137. Free to enter and good on a wet day.",
    simpleDescription: "Big red cathedral in Kirkwall. Free, indoors.",
    costGuide: "Free", booking: "No", timeNeeded: "30-45 min", mobilityNote: "Step-free entrance",
    weatherNote: "Indoor", bestFor: ["Free", "Rainy day"], operator: "", from: "", to: "",
    phone: "+441856874894", websiteUrl: "https://www.stmagnus.org/",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=St+Magnus+Cathedral+Kirkwall",
    coordinates: { lat: 58.9812, lng: -2.9601 }, source: "default"
  },
  {
    id: "see-6", type: "attraction", name: "Italian Chapel", area: "Lamb Holm", island: "Mainland",
    category: "Churches / cathedrals", tags: ["history", "easy-access"],
    description: "Beautifully decorated chapel built by Italian prisoners of war during WWII from two Nissen huts.",
    simpleDescription: "Small, beautiful WWII chapel.",
    costGuide: "£", booking: "No", timeNeeded: "20-30 min", mobilityNote: "Step-free entrance",
    weatherNote: "Indoor", bestFor: ["History", "Rainy day"], operator: "", from: "", to: "",
    phone: "", websiteUrl: "https://www.italianchapel.org/",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Italian+Chapel+Orkney",
    coordinates: { lat: 58.8700, lng: -2.9130 }, source: "default"
  },
  {
    id: "see-7", type: "attraction", name: "Churchill Barriers", area: "East Mainland to South Ronaldsay", island: "Mainland",
    category: "History", tags: ["history", "free", "easy-access"],
    description: "WWII causeways linking Mainland to the southern isles, built with Italian POW labour. Includes viewpoints and blockship wrecks.",
    simpleDescription: "WWII sea causeways. Free to drive or walk.",
    costGuide: "Free", booking: "No", timeNeeded: "30-45 min", mobilityNote: "Roadside, flat viewpoints",
    weatherNote: "Outdoor", bestFor: ["Free", "History"], operator: "", from: "", to: "",
    phone: "", websiteUrl: "",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Churchill+Barriers+Orkney",
    coordinates: { lat: 58.8700, lng: -2.9200 }, source: "default"
  },
  {
    id: "see-8", type: "attraction", name: "Yesnaby Cliffs", area: "West Mainland", island: "Mainland",
    category: "Views", tags: ["views", "walks", "free", "wildlife"],
    description: "Dramatic sea cliffs and sea stacks on the wild west coast. Great walking, but stay well back from the edge in wind.",
    simpleDescription: "Big dramatic cliffs. Free, outdoors, windy.",
    costGuide: "Free", booking: "No", timeNeeded: "1-1.5 hours", mobilityNote: "Uneven cliff-top paths, care needed",
    weatherNote: "Fully outdoor - very exposed", bestFor: ["Free", "Views"], operator: "", from: "", to: "",
    phone: "", websiteUrl: "",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Yesnaby+Orkney",
    coordinates: { lat: 59.0333, lng: -3.3667 }, source: "default"
  },
  {
    id: "see-9", type: "attraction", name: "Brough of Birsay", area: "Birsay", island: "Mainland",
    category: "History", tags: ["history", "walks", "wildlife"],
    description: "Tidal island with Pictish and Norse ruins. Only accessible on foot at low tide - check tide times before you go.",
    simpleDescription: "Tidal island ruins. Check tide times first.",
    costGuide: "Free", booking: "No", timeNeeded: "1.5-2 hours", mobilityNote: "Uneven causeway and paths, not tide-independent",
    weatherNote: "Fully outdoor - exposed", bestFor: ["Free", "History"], operator: "", from: "", to: "",
    phone: "", websiteUrl: "",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Brough+of+Birsay",
    coordinates: { lat: 59.1333, lng: -3.3383 }, source: "default"
  },
  {
    id: "see-10", type: "attraction", name: "Scapa Flow Museum", area: "Lyness", island: "Hoy",
    category: "Museums", tags: ["history", "rainy-day", "free"],
    description: "Recently redeveloped museum telling the story of Scapa Flow's naval history, on the island of Hoy.",
    simpleDescription: "Naval history museum on Hoy. Free entry.",
    costGuide: "Free", booking: "No", timeNeeded: "1-1.5 hours", mobilityNote: "Step-free entrance",
    weatherNote: "Indoor", bestFor: ["Free", "Rainy day"], operator: "", from: "", to: "",
    phone: "+441856791300", websiteUrl: "https://www.scapaflow.org/",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Scapa+Flow+Museum+Lyness+Hoy",
    coordinates: { lat: 58.8386, lng: -3.1935 }, source: "default"
  },
  {
    id: "see-11", type: "attraction", name: "Highland Park Distillery", area: "Kirkwall", island: "Mainland",
    category: "Distillery / brewery", tags: ["distillery", "booking", "rainy-day"],
    description: "One of the world's northernmost whisky distilleries. Guided tours and a tasting shop, good on a wet day.",
    simpleDescription: "Whisky distillery tour, in Kirkwall.",
    costGuide: "££", booking: "Recommended", timeNeeded: "1-1.5 hours", mobilityNote: "Step-free entrance",
    weatherNote: "Indoor", bestFor: ["Rainy day"], operator: "", from: "", to: "",
    phone: "+441856874619", websiteUrl: "https://www.highlandparkwhisky.com/",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Highland+Park+Distillery+Kirkwall",
    coordinates: { lat: 58.9722, lng: -2.9550 }, source: "default"
  },
  {
    id: "see-12", type: "attraction", name: "Orkney Museum", area: "Kirkwall", island: "Mainland",
    category: "Museums", tags: ["history", "free", "rainy-day", "easy-access"],
    description: "Free museum in the town centre covering Orkney's history from prehistory to the present day.",
    simpleDescription: "Free local history museum, town centre.",
    costGuide: "Free", booking: "No", timeNeeded: "45-60 min", mobilityNote: "Step-free entrance",
    weatherNote: "Indoor", bestFor: ["Free", "Rainy day"], operator: "", from: "", to: "",
    phone: "+441856873191", websiteUrl: "",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Orkney+Museum+Kirkwall",
    coordinates: { lat: 58.9815, lng: -2.9603 }, source: "default"
  },
  {
    id: "see-13", type: "attraction", name: "Stromness Museum", area: "Stromness", island: "Mainland",
    category: "Museums", tags: ["history", "rainy-day", "easy-access"],
    description: "Independent museum covering Stromness's maritime history, whaling, Arctic exploration and natural history.",
    simpleDescription: "Small maritime museum in Stromness.",
    costGuide: "£", booking: "No", timeNeeded: "45-60 min", mobilityNote: "Step-free entrance",
    weatherNote: "Indoor", bestFor: ["Rainy day"], operator: "", from: "", to: "",
    phone: "+441856850025", websiteUrl: "https://www.orkneycommunities.co.uk/stromnessmuseum/",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Stromness+Museum",
    coordinates: { lat: 58.9628, lng: -3.2957 }, source: "default"
  },
  {
    id: "see-14", type: "attraction", name: "Kirkwall Town Centre", area: "Kirkwall", island: "Mainland",
    category: "Shopping", tags: ["shopping", "free", "easy-access", "rainy-day"],
    description: "Narrow flagstone streets with independent shops, jewellers and gift shops, centred on the cathedral.",
    simpleDescription: "Main shopping street, easy walking.",
    costGuide: "Free", booking: "No", timeNeeded: "1-2 hours", mobilityNote: "Flagstone streets, mostly flat",
    weatherNote: "Mixed indoor/outdoor", bestFor: ["Free", "Easy access"], operator: "", from: "", to: "",
    phone: "", websiteUrl: "",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Kirkwall+Town+Centre",
    coordinates: { lat: 58.9811, lng: -2.9598 }, source: "default"
  },
  {
    id: "see-15", type: "attraction", name: "Stromness Harbour", area: "Stromness", island: "Mainland",
    category: "Views", tags: ["views", "free", "easy-access"],
    description: "Picturesque winding street and harbour front, popular with artists. Lovely for a slow wander.",
    simpleDescription: "Pretty harbour street, easy stroll.",
    costGuide: "Free", booking: "No", timeNeeded: "45-60 min", mobilityNote: "Flagstone street, mostly flat",
    weatherNote: "Outdoor", bestFor: ["Free", "Easy access"], operator: "", from: "", to: "",
    phone: "", websiteUrl: "",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Stromness+Harbour",
    coordinates: { lat: 58.9631, lng: -3.2975 }, source: "default"
  },
  {
    id: "see-16", type: "attraction", name: "Marwick Head", area: "Birsay", island: "Mainland",
    category: "Wildlife", tags: ["wildlife", "walks", "views", "free"],
    description: "RSPB reserve with spectacular cliffs, seabird colonies in early summer, and the Kitchener Memorial.",
    simpleDescription: "Cliff walk with seabirds. Free, can be windy.",
    costGuide: "Free", booking: "No", timeNeeded: "1-1.5 hours", mobilityNote: "Uneven cliff-top path",
    weatherNote: "Fully outdoor - very exposed", bestFor: ["Free", "Wildlife"], operator: "", from: "", to: "",
    phone: "", websiteUrl: "",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Marwick+Head+Orkney",
    coordinates: { lat: 59.1167, lng: -3.3500 }, source: "default"
  },
  {
    id: "see-17", type: "attraction", name: "Skaill House", area: "West Mainland", island: "Mainland",
    category: "History", tags: ["history", "booking"],
    description: "Grand 17th-century mansion right next to Skara Brae, often combined into the same visit.",
    simpleDescription: "Old manor house next to Skara Brae.",
    costGuide: "££", booking: "Recommended", timeNeeded: "45-60 min", mobilityNote: "Some stairs inside",
    weatherNote: "Indoor", bestFor: ["History"], operator: "", from: "", to: "",
    phone: "+441856841501", websiteUrl: "",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Skaill+House+Orkney",
    coordinates: { lat: 59.0489, lng: -3.3388 }, source: "default"
  },

  // ---------- TRAVEL: Getting to Orkney ----------
  {
    id: "travel-1", type: "travel", name: "NorthLink Ferries: Aberdeen to Kirkwall", area: "Kirkwall", island: "Mainland",
    category: "Getting to Orkney", tags: ["ferry", "to-orkney", "booking"],
    description: "Overnight ferry route connecting Aberdeen to Kirkwall, several times a week. Cabins available for the crossing.",
    simpleDescription: "Overnight ferry from Aberdeen to Kirkwall.",
    costGuide: "££", booking: "Required", timeNeeded: "approx. 6 hours", mobilityNote: "Lifts on board",
    weatherNote: "", bestFor: [], operator: "NorthLink Ferries", from: "Aberdeen", to: "Kirkwall",
    phone: "+448456000449", websiteUrl: "https://www.northlinkferries.co.uk/",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Kirkwall+Ferry+Terminal",
    coordinates: { lat: 58.9910, lng: -2.9550 }, source: "default"
  },
  {
    id: "travel-2", type: "travel", name: "NorthLink Ferries: Scrabster to Stromness", area: "Stromness", island: "Mainland",
    category: "Getting to Orkney", tags: ["ferry", "to-orkney", "booking"],
    description: "Short, frequent crossing from Scrabster near Thurso to Stromness. The most common way to bring a car to Orkney.",
    simpleDescription: "Ferry from Scrabster to Stromness, about 90 min.",
    costGuide: "££", booking: "Required", timeNeeded: "approx. 1.5 hours", mobilityNote: "Lifts on board",
    weatherNote: "", bestFor: [], operator: "NorthLink Ferries", from: "Scrabster", to: "Stromness",
    phone: "+448456000449", websiteUrl: "https://www.northlinkferries.co.uk/",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Stromness+Ferry+Terminal",
    coordinates: { lat: 58.9636, lng: -3.2980 }, source: "default"
  },
  {
    id: "travel-3", type: "travel", name: "Pentland Ferries: Gills Bay to St Margaret's Hope", area: "St Margaret's Hope", island: "South Ronaldsay",
    category: "Getting to Orkney", tags: ["ferry", "to-orkney", "booking"],
    description: "Frequent, often cheaper car ferry option across the Pentland Firth, landing on South Ronaldsay.",
    simpleDescription: "Ferry from Gills Bay to St Margaret's Hope.",
    costGuide: "££", booking: "Recommended", timeNeeded: "approx. 1 hour", mobilityNote: "Lifts on board",
    weatherNote: "", bestFor: [], operator: "Pentland Ferries", from: "Gills Bay", to: "St Margaret's Hope",
    phone: "+441856831226", websiteUrl: "https://www.pentlandferries.co.uk/",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=St+Margarets+Hope+Ferry+Terminal",
    coordinates: { lat: 58.8322, lng: -2.9490 }, source: "default"
  },
  {
    id: "travel-4", type: "travel", name: "Loganair Flights to Kirkwall Airport", area: "Kirkwall", island: "Mainland",
    category: "Getting to Orkney", tags: ["flight", "to-orkney", "booking"],
    description: "Direct flights to Kirkwall Airport from Aberdeen, Edinburgh, Glasgow, Inverness and other UK cities.",
    simpleDescription: "Fly direct into Kirkwall Airport.",
    costGuide: "£££", booking: "Required", timeNeeded: "varies by route", mobilityNote: "Small airport, easy access",
    weatherNote: "", bestFor: [], operator: "Loganair", from: "Various UK airports", to: "Kirkwall Airport",
    phone: "+443443300222", websiteUrl: "https://www.loganair.co.uk/",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Kirkwall+Airport",
    coordinates: { lat: 58.9578, lng: -2.9050 }, source: "default"
  },
  {
    id: "travel-5", type: "travel", name: "Driving to the Ferry Terminal", area: "Scrabster / Gills Bay", island: "",
    category: "Getting to Orkney", tags: ["car", "to-orkney"],
    description: "If driving up from the south, allow extra time for the final stretch to Scrabster (near Thurso) or Gills Bay - roads are single carriageway for long stretches.",
    simpleDescription: "Allow extra driving time to reach the ferry.",
    costGuide: "Free", booking: "No", timeNeeded: "varies", mobilityNote: "", weatherNote: "", bestFor: [],
    operator: "", from: "", to: "", phone: "", websiteUrl: "",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Scrabster+Ferry+Terminal",
    coordinates: { lat: 58.6136, lng: -3.5450 }, source: "default"
  },
  {
    id: "travel-6", type: "travel", name: "Coach & Train Connections", area: "Thurso / Scrabster", island: "",
    category: "Getting to Orkney", tags: ["coach", "train", "to-orkney"],
    description: "ScotRail trains and Stagecoach/Citylink coaches run to Thurso, with onward bus connections to Scrabster ferry terminal.",
    simpleDescription: "Train or coach to Thurso, then bus to the ferry.",
    costGuide: "£", booking: "Recommended", timeNeeded: "varies", mobilityNote: "", weatherNote: "", bestFor: [],
    operator: "ScotRail / Stagecoach", from: "Inverness / Thurso", to: "Scrabster",
    phone: "", websiteUrl: "https://www.scotrail.co.uk/",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Thurso+Railway+Station",
    coordinates: { lat: 58.5950, lng: -3.5220 }, source: "default"
  },

  // ---------- TRAVEL: Getting Around Orkney ----------
  {
    id: "travel-7", type: "travel", name: "Car Hire", area: "Kirkwall", island: "Mainland",
    category: "Getting Around Orkney", tags: ["car", "in-orkney", "booking"],
    description: "Several local hire firms operate from Kirkwall and the airport. Car is the easiest way to see Mainland at your own pace.",
    simpleDescription: "Hire a car in Kirkwall for full flexibility.",
    costGuide: "££", booking: "Recommended", timeNeeded: "", mobilityNote: "", weatherNote: "", bestFor: ["Families"],
    operator: "", from: "", to: "", phone: "", websiteUrl: "",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Car+Hire+Kirkwall",
    coordinates: { lat: 58.9578, lng: -2.9050 }, source: "default"
  },
  {
    id: "travel-8", type: "travel", name: "Stagecoach Orkney Buses", area: "Mainland-wide", island: "Mainland",
    category: "Getting Around Orkney", tags: ["bus", "in-orkney"],
    description: "Public bus network connecting Kirkwall, Stromness and villages around Mainland. Check timetables - services are limited on Sundays.",
    simpleDescription: "Local buses around Mainland Orkney.",
    costGuide: "£", booking: "No", timeNeeded: "", mobilityNote: "Low-floor buses on most routes", weatherNote: "", bestFor: [],
    operator: "Stagecoach", from: "Kirkwall", to: "Stromness and villages",
    phone: "+441856870555", websiteUrl: "https://www.stagecoachbus.com/",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Kirkwall+Bus+Station",
    coordinates: { lat: 58.9800, lng: -2.9610 }, source: "default"
  },
  {
    id: "travel-9", type: "travel", name: "Taxi", area: "Kirkwall / Stromness", island: "Mainland",
    category: "Getting Around Orkney", tags: ["taxi", "in-orkney"],
    description: "Local taxi firms operate from Kirkwall and Stromness. Useful late at night or for door-to-door trips.",
    simpleDescription: "Call a local taxi for door-to-door trips.",
    costGuide: "££", booking: "Recommended", timeNeeded: "", mobilityNote: "", weatherNote: "", bestFor: ["Older visitors"],
    operator: "", from: "", to: "", phone: "+441856872866", websiteUrl: "",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Taxi+Kirkwall+Orkney",
    coordinates: { lat: 58.9814, lng: -2.9600 }, source: "default"
  },
  {
    id: "travel-10", type: "travel", name: "Cycling Hire", area: "Kirkwall / Stromness", island: "Mainland",
    category: "Getting Around Orkney", tags: ["cycling", "in-orkney"],
    description: "Bike hire available in the main towns. Orkney is fairly flat but can be very windy - check forecasts before setting off.",
    simpleDescription: "Hire a bike. Flat but can be windy.",
    costGuide: "£", booking: "Recommended", timeNeeded: "", mobilityNote: "", weatherNote: "Weather dependent", bestFor: [],
    operator: "", from: "", to: "", phone: "", websiteUrl: "",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Bike+Hire+Kirkwall",
    coordinates: { lat: 58.9631, lng: -3.2969 }, source: "default"
  },
  {
    id: "travel-11", type: "travel", name: "Private Tours", area: "Mainland-wide", island: "Mainland",
    category: "Getting Around Orkney", tags: ["tour", "in-orkney", "booking"],
    description: "Guided minibus and private tours covering the main archaeological sites and scenic spots, with local commentary.",
    simpleDescription: "Guided tours - someone else does the driving.",
    costGuide: "£££", booking: "Required", timeNeeded: "half or full day", mobilityNote: "", weatherNote: "", bestFor: ["Older visitors"],
    operator: "", from: "", to: "", phone: "", websiteUrl: "",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Orkney+Guided+Tours",
    coordinates: { lat: 58.9814, lng: -2.9600 }, source: "default"
  },

  // ---------- TRAVEL: Island Travel ----------
  {
    id: "travel-12", type: "travel", name: "Orkney Ferries: North Isles", area: "Tingwall / Kirkwall", island: "Mainland",
    category: "Island Travel", tags: ["ferry", "island-travel", "booking"],
    description: "Ferries from Kirkwall and Tingwall to Westray, Sanday, Shapinsay, Rousay, Eday, Stronsay and Papa Westray.",
    simpleDescription: "Ferries to the northern islands.",
    costGuide: "££", booking: "Recommended", timeNeeded: "varies by island", mobilityNote: "Lifts on board", weatherNote: "", bestFor: [],
    operator: "Orkney Ferries", from: "Kirkwall / Tingwall", to: "North Isles",
    phone: "+441856872044", websiteUrl: "https://www.orkneyferries.co.uk/",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Tingwall+Ferry+Terminal+Orkney",
    coordinates: { lat: 59.0796, lng: -3.0928 }, source: "default"
  },
  {
    id: "travel-13", type: "travel", name: "Orkney Ferries: South Isles", area: "Houton", island: "Mainland",
    category: "Island Travel", tags: ["ferry", "island-travel", "booking"],
    description: "Ferries from Houton to Hoy, Flotta and Graemsay, plus a passenger service from Stromness to Hoy.",
    simpleDescription: "Ferries to Hoy, Flotta and Graemsay.",
    costGuide: "££", booking: "Recommended", timeNeeded: "30-45 min", mobilityNote: "Lifts on board", weatherNote: "", bestFor: [],
    operator: "Orkney Ferries", from: "Houton", to: "Hoy / Flotta / Graemsay",
    phone: "+441856811397", websiteUrl: "https://www.orkneyferries.co.uk/",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Houton+Ferry+Terminal+Orkney",
    coordinates: { lat: 58.9139, lng: -3.1800 }, source: "default"
  },
  {
    id: "travel-14", type: "travel", name: "Loganair Inter-Island Flights", area: "Kirkwall Airport", island: "Mainland",
    category: "Island Travel", tags: ["flight", "island-travel", "booking"],
    description: "Small plane flights linking Kirkwall to Westray, Papa Westray, Sanday, Stronsay, Eday and North Ronaldsay - includes the world's shortest scheduled flight (Westray to Papa Westray).",
    simpleDescription: "Short island-hopper flights from Kirkwall.",
    costGuide: "££", booking: "Required", timeNeeded: "10-25 min", mobilityNote: "Small aircraft", weatherNote: "Weather dependent", bestFor: [],
    operator: "Loganair", from: "Kirkwall Airport", to: "North Isles",
    phone: "+443443300222", websiteUrl: "https://www.loganair.co.uk/",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Kirkwall+Airport",
    coordinates: { lat: 58.9578, lng: -2.9050 }, source: "default"
  },

  // ---------- USEFUL ----------
  {
    id: "useful-1", type: "useful", name: "Public Toilets - Kirkwall", area: "Kirkwall", island: "Mainland",
    category: "Toilets", tags: ["toilets"],
    description: "Public toilets near the harbour and town centre car parks in Kirkwall.",
    simpleDescription: "Public toilets, Kirkwall town centre.",
    costGuide: "Free", booking: "No", timeNeeded: "", mobilityNote: "Accessible toilet available", weatherNote: "", bestFor: [],
    operator: "", from: "", to: "", phone: "", websiteUrl: "",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Public+Toilets+Kirkwall",
    coordinates: { lat: 58.9817, lng: -2.9589 }, source: "default"
  },
  {
    id: "useful-2", type: "useful", name: "Public Toilets - Stromness", area: "Stromness", island: "Mainland",
    category: "Toilets", tags: ["toilets"],
    description: "Public toilets near the Stromness ferry terminal and harbour front.",
    simpleDescription: "Public toilets, near Stromness ferry.",
    costGuide: "Free", booking: "No", timeNeeded: "", mobilityNote: "Accessible toilet available", weatherNote: "", bestFor: [],
    operator: "", from: "", to: "", phone: "", websiteUrl: "",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Public+Toilets+Stromness",
    coordinates: { lat: 58.9634, lng: -3.2972 }, source: "default"
  },
  {
    id: "useful-3", type: "useful", name: "Kirkwall Long-Stay Car Park", area: "Kirkwall", island: "Mainland",
    category: "Parking", tags: ["parking", "free"],
    description: "Free long-stay parking a short walk from Kirkwall town centre and harbour.",
    simpleDescription: "Free parking, short walk into town.",
    costGuide: "Free", booking: "No", timeNeeded: "", mobilityNote: "Flat, step-free", weatherNote: "", bestFor: [],
    operator: "", from: "", to: "", phone: "", websiteUrl: "",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Car+Park+Kirkwall",
    coordinates: { lat: 58.9798, lng: -2.9615 }, source: "default"
  },
  {
    id: "useful-4", type: "useful", name: "Petrol Station - Kirkwall", area: "Kirkwall", island: "Mainland",
    category: "Petrol", tags: ["petrol"],
    description: "Fuel station on the edge of Kirkwall. Fill up here before heading to remoter parts of Mainland.",
    simpleDescription: "Petrol station, Kirkwall.",
    costGuide: "", booking: "No", timeNeeded: "", mobilityNote: "", weatherNote: "", bestFor: [],
    operator: "", from: "", to: "", phone: "", websiteUrl: "",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Petrol+Station+Kirkwall",
    coordinates: { lat: 58.9840, lng: -2.9530 }, source: "default"
  },
  {
    id: "useful-5", type: "useful", name: "Kirkwall Pharmacy", area: "Kirkwall", island: "Mainland",
    category: "Pharmacy", tags: ["pharmacy"],
    description: "Pharmacy in Kirkwall town centre for prescriptions and everyday medical needs.",
    simpleDescription: "Pharmacy, Kirkwall town centre.",
    costGuide: "", booking: "No", timeNeeded: "", mobilityNote: "Step-free entrance", weatherNote: "", bestFor: [],
    operator: "", from: "", to: "", phone: "+441856888300", websiteUrl: "",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Pharmacy+Kirkwall",
    coordinates: { lat: 58.9809, lng: -2.9597 }, source: "default"
  },
  {
    id: "useful-6", type: "useful", name: "Tesco Kirkwall", area: "Kirkwall", island: "Mainland",
    category: "Supermarket", tags: ["supermarket"],
    description: "Large supermarket on the edge of Kirkwall for a full shop, groceries and supplies.",
    simpleDescription: "Big supermarket, Kirkwall.",
    costGuide: "", booking: "No", timeNeeded: "", mobilityNote: "Step-free, trolleys available", weatherNote: "Indoor", bestFor: [],
    operator: "", from: "", to: "", phone: "", websiteUrl: "",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Tesco+Kirkwall",
    coordinates: { lat: 58.9838, lng: -2.9555 }, source: "default"
  },
  {
    id: "useful-7", type: "useful", name: "Co-op Stromness", area: "Stromness", island: "Mainland",
    category: "Supermarket", tags: ["supermarket"],
    description: "Supermarket in Stromness town centre, handy if you're staying on the west side.",
    simpleDescription: "Supermarket, Stromness.",
    costGuide: "", booking: "No", timeNeeded: "", mobilityNote: "Step-free entrance", weatherNote: "Indoor", bestFor: [],
    operator: "", from: "", to: "", phone: "", websiteUrl: "",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Co-op+Stromness",
    coordinates: { lat: 58.9630, lng: -3.2976 }, source: "default"
  },
  {
    id: "useful-8", type: "useful", name: "Balfour Hospital", area: "Kirkwall", island: "Mainland",
    category: "Doctor / hospital", tags: ["hospital", "emergency"],
    description: "Orkney's main hospital, with A&E, on the edge of Kirkwall.",
    simpleDescription: "Main hospital, Kirkwall. Has A&E.",
    costGuide: "", booking: "No", timeNeeded: "", mobilityNote: "Step-free entrance", weatherNote: "", bestFor: [],
    operator: "NHS Orkney", from: "", to: "", phone: "+441856888000", websiteUrl: "https://www.ohb.scot.nhs.uk/",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Balfour+Hospital+Kirkwall",
    coordinates: { lat: 58.9917, lng: -2.9430 }, source: "default"
  },
  {
    id: "useful-9", type: "useful", name: "Kirkwall Ferry Terminal", area: "Kirkwall", island: "Mainland",
    category: "Ferry terminal", tags: ["ferry-terminal"],
    description: "NorthLink terminal for the Aberdeen route, a short walk from the town centre.",
    simpleDescription: "Ferry terminal, Kirkwall.",
    costGuide: "", booking: "No", timeNeeded: "", mobilityNote: "Step-free", weatherNote: "", bestFor: [],
    operator: "NorthLink Ferries", from: "", to: "", phone: "+448456000449", websiteUrl: "https://www.northlinkferries.co.uk/",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Kirkwall+Ferry+Terminal",
    coordinates: { lat: 58.9910, lng: -2.9550 }, source: "default"
  },
  {
    id: "useful-10", type: "useful", name: "Kirkwall Airport", area: "Kirkwall", island: "Mainland",
    category: "Airport", tags: ["airport"],
    description: "Small, easy-to-navigate airport just outside Kirkwall, for Loganair flights and inter-island hops.",
    simpleDescription: "Airport, just outside Kirkwall.",
    costGuide: "", booking: "No", timeNeeded: "", mobilityNote: "Step-free, small terminal", weatherNote: "", bestFor: [],
    operator: "", from: "", to: "", phone: "+441856872421", websiteUrl: "",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Kirkwall+Airport",
    coordinates: { lat: 58.9578, lng: -2.9050 }, source: "default"
  },
  {
    id: "useful-11", type: "useful", name: "Cash Machine - Kirkwall", area: "Kirkwall", island: "Mainland",
    category: "Cash machine", tags: ["cash-machine"],
    description: "Bank cash machine in Kirkwall town centre. Cash is still handy for small island shops.",
    simpleDescription: "Cash machine, Kirkwall town centre.",
    costGuide: "", booking: "No", timeNeeded: "", mobilityNote: "", weatherNote: "", bestFor: [],
    operator: "", from: "", to: "", phone: "", websiteUrl: "",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Cash+Machine+Kirkwall",
    coordinates: { lat: 58.9813, lng: -2.9602 }, source: "default"
  },
  {
    id: "useful-12", type: "useful", name: "Pickaquoy Centre", area: "Kirkwall", island: "Mainland",
    category: "Indoor option", tags: ["indoor", "rainy-day", "families"],
    description: "Leisure centre with swimming pool, café and soft play - a good indoor option on a wet or windy day.",
    simpleDescription: "Indoor leisure centre. Good on wet days.",
    costGuide: "££", booking: "No", timeNeeded: "1-2 hours", mobilityNote: "Step-free entrance", weatherNote: "Indoor", bestFor: ["Families", "Rainy day"],
    operator: "", from: "", to: "", phone: "+441856879900", websiteUrl: "https://www.pickaquoy.com/",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Pickaquoy+Centre+Kirkwall",
    coordinates: { lat: 58.9770, lng: -2.9660 }, source: "default"
  },
  {
    id: "useful-13", type: "useful", name: "Emergency Info", area: "Orkney-wide", island: "",
    category: "Emergency info", tags: ["emergency"],
    description: "For any emergency, dial 999 (or 112). Nearest A&E is Balfour Hospital, Kirkwall. Mobile signal can be patchy on outer islands and cliff paths.",
    simpleDescription: "Call 999 for any emergency.",
    costGuide: "", booking: "No", timeNeeded: "", mobilityNote: "", weatherNote: "", bestFor: [],
    operator: "", from: "", to: "", phone: "999", websiteUrl: "",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Balfour+Hospital+Kirkwall",
    coordinates: { lat: 58.9917, lng: -2.9430 }, source: "default"
  }
];
