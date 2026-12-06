import type { ImageMetadata } from "astro";

import fingerWaves from "../assets/shop/finger-waves.jpg";
import cornrowBraids from "../assets/shop/cornrow-braids.jpg";
import definedCurls from "../assets/shop/defined-curls.jpg";
import taperedBlondeCurls from "../assets/shop/tapered-blonde-curls.jpg";
import houseOfDelegatesFeature from "../assets/shop/house-of-delegates-feature.jpg";
import smoothLayeredBob from "../assets/shop/smooth-layered-bob.jpg";
import lamplighterExterior from "../assets/shop/lamplighter-exterior.jpg";

export const SALON_IMAGES = {
  fingerWaves,
  cornrowBraids,
  definedCurls,
  taperedBlondeCurls,
  houseOfDelegatesFeature,
  smoothLayeredBob,
  lamplighterExterior,
};

export const BUSINESS = {
  name: "Diva's House of Hair",
  shortName: "Diva's House of Hair",
  tagline: "Multicultural Beauty & Hair Salon",
  ownerName: 'Yodie "Yoedie" Cleveland Swain',
  stylistAlias: "Cleveland",
  ownerAlias: "Yoedie",
  phoneDisplay: "(540) 563-4911",
  phoneHref: "tel:+15405634911",
  phoneE164: "+15405634911",
  street: "5524 Williamson Rd #7",
  plaza: "Lamplighter Mall Shopping Center",
  city: "Roanoke",
  state: "VA",
  zip: "24012",
  fullAddress: "5524 Williamson Rd #7, Roanoke, VA 24012",
  plusCode: "82GW+9C Roanoke, Virginia",
  lat: 37.3259,
  lng: -79.9514,
  rating: "4.7",
  reviewCount: 83,
  fiveStarCount: 76,
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Diva%27s+House+of+Hair+5524+Williamson+Rd+%237+Roanoke+VA+24012",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=5524+Williamson+Rd+%237,+Roanoke,+VA+24012",
  osmEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=-79.9578%2C37.3222%2C-79.9450%2C37.3296&layer=mapnik&marker=37.3259%2C-79.9514",
};

export interface HoursRow {
  dayIndex: number;
  label: string;
  hours: string;
  closed?: boolean;
}

export const HOURS_ROWS: HoursRow[] = [
  { dayIndex: 2, label: "Tuesday", hours: "9:00 AM – 7:00 PM" },
  { dayIndex: 3, label: "Wednesday", hours: "9:00 AM – 7:00 PM" },
  { dayIndex: 4, label: "Thursday", hours: "9:00 AM – 7:00 PM" },
  { dayIndex: 5, label: "Friday", hours: "8:00 AM – 7:00 PM" },
  { dayIndex: 6, label: "Saturday", hours: "7:00 AM – 7:00 PM" },
  { dayIndex: 0, label: "Sunday", hours: "Closed", closed: true },
  { dayIndex: 1, label: "Monday", hours: "Closed", closed: true },
];

export interface SpecialtyItem {
  index: string;
  title: string;
  text: string;
  image: ImageMetadata;
  alt: string;
  focal?: string;
}

export const SPECIALTIES: SpecialtyItem[] = [
  {
    index: "01",
    title: "Silk Presses & Smooth Bobs",
    text: "Luminous, body-rich silk presses, sleek layered bobs, and heat-protected blowouts tailored to keep every strand glossy, resilient, and light.",
    image: smoothLayeredBob,
    alt: "Smiling client showcasing a smooth dark layered bob styled at Diva's House of Hair",
    focal: "center 22%",
  },
  {
    index: "02",
    title: "Sculpted Cuts & Finger Waves",
    text: "Architectural tapered cuts, timeless finger waves, pixies, and precision shaping designed to frame your features and grow out gracefully.",
    image: fingerWaves,
    alt: "Portrait of a woman with sculpted short black finger waves and tapered cut",
    focal: "center 18%",
  },
  {
    index: "03",
    title: "Custom Color & Highlights",
    text: "Rich dimensional color, sun-kissed blonde accents, gray blending, and vibrant tones formulated with healthy-hair integrity first.",
    image: taperedBlondeCurls,
    alt: "Side profile of a molded tapered cut with dimensional blonde curly top inside Diva's House of Hair",
    focal: "center 55%",
  },
  {
    index: "04",
    title: "Multicultural Curls & Braids",
    text: "Defined curl sets, neat feed-in cornrow braids, and restorative moisture treatments crafted for diverse hair textures across every generation.",
    image: cornrowBraids,
    alt: "Client inside Diva's House of Hair wearing neat long feed-in cornrow braids",
    focal: "center 26%",
  },
];

export interface ServiceItem {
  categories: string;
  tag: string;
  tagHighlight?: boolean;
  name: string;
  desc: string;
  note: string;
  duration: string;
  optionValue: string;
}

export const SERVICES: ServiceItem[] = [
  {
    categories: "styling",
    tag: "Signature",
    tagHighlight: true,
    name: "Signature Silk Press & Thermal Finish",
    desc: "Clarifying cleanse, moisturizing steam or conditioning prep, tension blowout, and silk-smooth press finished with weightless movement and shine.",
    note: "Tailored at consultation",
    duration: "90–120 min",
    optionValue: "Signature Silk Press & Thermal Finish",
  },
  {
    categories: "cuts styling",
    tag: "Master Craft",
    name: "Precision Cut, Taper & Sculpted Waves",
    desc: "Bespoke short cuts, molded finger waves, layered bobs, or healthy trims executed with sharp geometric balance for natural or relaxed hair.",
    note: "Tailored at consultation",
    duration: "60–90 min",
    optionValue: "Precision Cut, Taper & Sculpted Waves",
  },
  {
    categories: "color",
    tag: "Most Requested",
    tagHighlight: true,
    name: "Custom Hair Color & Dimensional Highlights",
    desc: "Full color, root touch-ups, honey-blonde highlights, and multi-tonal glossing paired with bond-conscious conditioning to protect luster.",
    note: "Color quote at consultation",
    duration: "120–180 min",
    optionValue: "Custom Hair Color & Dimensional Highlights",
  },
  {
    categories: "styling braids",
    tag: "All Textures",
    name: "Multicultural Natural Styling & Defined Curls",
    desc: "Wash-and-go curl definition, rod sets, twist-outs, and soft textured styling customized for every ethnicity, density, and curl pattern.",
    note: "Tailored at consultation",
    duration: "75–105 min",
    optionValue: "Multicultural Natural Styling & Defined Curls",
  },
  {
    categories: "braids",
    tag: "Protective",
    name: "Feed-In Cornrows & Protective Braiding",
    desc: "Clean parting, tension-mindful feed-in braids, and sculpted protective styles designed for comfort, longevity, and scalp health.",
    note: "Quoted by length & pattern",
    duration: "120–180 min",
    optionValue: "Feed-In Cornrows & Protective Braiding",
  },
  {
    categories: "treatments",
    tag: "Healthy Hair",
    name: "Restorative Conditioning & Scalp Treatment",
    desc: "Deep hydration masks, protein-moisture rebalancing, scalp therapy, and personalized at-home maintenance guidance so your hair thrives between visits.",
    note: "Standalone or add-on",
    duration: "30–45 min",
    optionValue: "Restorative Conditioning & Scalp Treatment",
  },
];

export interface GalleryPhoto {
  category: "cuts" | "silk" | "braids" | "salon";
  label: string;
  caption: string;
  alt: string;
  image: ImageMetadata;
  focal?: string;
  wide?: boolean;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    category: "cuts",
    label: "Sculpted Finger Waves",
    caption: "Sculpted short black finger waves & tapered cut — styled by Owner Yoedie Swain",
    alt: "Portrait of a woman with sculpted short black finger waves and tapered cut against a brick wall",
    image: fingerWaves,
    focal: "center 18%",
  },
  {
    category: "silk",
    label: "Smooth Layered Bob",
    caption: "Silky, smooth dark layered bob finished with soft face-framing volume",
    alt: "Smiling client in a denim jacket showcasing a smooth dark layered bob hairstyle",
    image: smoothLayeredBob,
    focal: "center 20%",
  },
  {
    category: "braids",
    label: "Feed-In Cornrow Braids",
    caption: "Long, clean-parted feed-in cornrow braids inside Diva's House of Hair",
    alt: "Client smiling inside Diva's House of Hair with long feed-in cornrow braids",
    image: cornrowBraids,
    focal: "center 25%",
  },
  {
    category: "braids",
    label: "Defined Shoulder-Length Curls",
    caption: "Bouncy, hydrated shoulder-length defined curls — hooded dryer stations in the salon",
    alt: "Smiling client with glasses and shoulder-length defined curls inside Diva's House of Hair",
    image: definedCurls,
    focal: "center 22%",
  },
  {
    category: "cuts",
    label: "Tapered Cut & Blonde Curls",
    caption: "Molded tapered cut with dimensional blonde curly crown inside the salon",
    alt: "Side profile of a client in a styling chair showing a molded tapered cut with blonde curly top",
    image: taperedBlondeCurls,
    focal: "center 52%",
  },
  {
    category: "salon",
    label: "VA House of Delegates Honor",
    caption: "Virginia General Assembly House Joint Resolution #463 honoring Yodie Cleveland Swain for 20+ years in business & community service",
    alt: "Framed newspaper article titled Local entrepreneur receives accolades from Va House of Delegates honoring Cleveland Swain",
    image: houseOfDelegatesFeature,
    focal: "center 40%",
  },
  {
    category: "salon",
    label: "Lamplighter Mall Unit #7",
    caption: "Diva's House of Hair storefront & accessible front parking at Lamplighter Mall, 5524 Williamson Rd #7",
    alt: "Exterior storefront of Diva's House of Hair and accessible parking lot at Lamplighter Mall in Roanoke, VA",
    image: lamplighterExterior,
    focal: "center center",
    wide: true,
  },
];

export interface ReviewItem {
  author: string;
  meta: string;
  quote: string;
  featured?: boolean;
}

export const REVIEWS: ReviewItem[] = [
  {
    author: "Joyce Goodwin",
    meta: "25+ Year Client · Multi-Texture Family Care",
    quote:
      "“Diva's House of Hair is an excellent salon for the entire family. He is a trusted, knowledgeable and superior stylist. My family is extremely diverse and we have multiple types of hair. Cleveland makes sure they receive the best style and treatment for their hair and makes sure you understand how to take care it at home. I have been a client of Cleveland's for over 25 years and still go to him for hair care as does my family members. I would highly recommend him for all of your hair care needs. A great stylist and friend.”",
    featured: true,
  },
  {
    author: "Cynthia Trotter",
    meta: "Color, Cuts & Maintenance · Verified 5★",
    quote:
      "“Mr. Yodie Cleveland Swain is a Master Stylist!! He's truly gifted!! He makes you feel like you're the only one in the shop, because his chairs are always full!! He does an AMAZING job with color, cuts, and maintenance for your hair type. His shop is clean and it's always filled with love and laughter! You should be the next one scheduled for a new and nurturing experience!!”",
  },
  {
    author: "Donna StClair",
    meta: "Multicultural Styling & Color · Verified 5★",
    quote:
      "“Cleveland is an amazing stylist & colorist. I've seen him work on all ethnicities & types of hair. He's very engaging & professional when it comes to doing hair. He's very open and honest about what works BEST for your hair to keep it healthy & what style best suits you. I LOVE Diva's House of Hair!!!!!”",
  },
  {
    author: "Cynthia Coles",
    meta: "4 Generations of Clients · Verified 5★",
    quote:
      "“Diva’s House of Hair is a wonderful salon! Cleveland, as the owner/proprietor has been my stylist for years. He knows what is best for your hair, makes positive suggestions that always work well, and that look good on you. The salon has a fun, yet relaxing atmosphere and is easy to access which is great as he’s the stylist for my mother and my granddaughter - crossing 4 generations.”",
  },
  {
    author: "Alethea Ferguson",
    meta: "10+ Year Client · Color Specialist",
    quote:
      "“I've been going to Diva's for over 10 years. I love the environment and the salon is very clean and well maintained. Cleveland provides the best service and makes you feel very comfortable. I won't let anyone else color my hair.”",
  },
  {
    author: "Anita Reed",
    meta: "20+ Year Client · Healthy Hair Care",
    quote:
      "“Cleveland has been my stylist for more than 20 years. He has offered recommendations and provided me with products to keep my hair healthy and maintained. Accommodates my sometime short notice appointment request. No one stays with anything for over 20 years without being pleased. Not just my stylist but my friend. ❤️”",
  },
  {
    author: "Tanya Brooks",
    meta: "Full Hair Care · Verified 5★",
    quote:
      "“I love the care that I recieve at Diva's. Cleveland always knows how to make a woman look and feel fabulous. I can never decide what I want done. I leave him in the drivers seat and I am never disappointed by my destination. Call Diva's for all your hair care needs.”",
  },
];

export const AMENITIES = [
  "Wheelchair Accessible Entrance",
  "Accessible Front Parking Lot",
  "Appointments Recommended",
  "Onsite Hair Care Services",
  "Clean Restroom & Lounge",
  "Credit & Debit Cards Accepted",
];
