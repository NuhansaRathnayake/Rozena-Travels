// Content taken from rozenatravels.com (text only). Media are free-licence
// Unsplash photos and Pixabay / Pexels clips of Sri Lanka, hot-linked.

export const BUSINESS = {
  name: "Rozena Travels",
  tagline: "Explore Sri Lanka, Create Unforgettable Memories",
  base: "Kandy, Sri Lanka",
  address: "21/B Tekkalanda Rd, Mahawaththa, Kandy 20000, Sri Lanka",
  phoneDisplay: "+94 77 4895 077",
  phoneTel: "+94774895077",
  whatsapp: "94707895077",
  whatsappDisplay: "+94 70 7895 077",
  email: "rozenatravels@gmail.com",
};

/** Social profiles. Leave a url empty until the real address is known: that icon
 *  then shows but does not link anywhere (better than a wrong link). */
export const SOCIALS = [
  { id: "facebook", label: "Facebook", url: "" },
  { id: "instagram", label: "Instagram", url: "" },
  { id: "tripadvisor", label: "Tripadvisor", url: "" },
] as const;

/** Unsplash photo id, or a path under /public (starts with "/") used as it is */
export const img = (id: string, w = 1400) =>
  id.startsWith("/") ? id : `https://images.unsplash.com/${id}?auto=format&fit=crop&q=75&w=${w}`;

const px = (path: string) => `https://cdn.pixabay.com/video/${path}`;

export const PHOTOS = {
  sigiriya: "photo-1612862862126-865765df2ded",
  nineArches: "photo-1566296314736-6eaac1ca0cb9",
  templeTooth: "photo-1665849050332-8d5d7e59afb6",
  templeTooth2: "photo-1665849049123-2166b90b7b4c",
  galleLighthouse: "photo-1566299597203-225f611b865f",
  stilt: "photo-1519566335946-e6f65f0f4fdf",
  elephants: "photo-1533484482814-3fe2d922be89",
  leopard: "photo-1728455470905-156f4278056a",
  palms: "photo-1580910527739-556eb89f9d65",
  waterfall: "photo-1609681980718-340e7f4b11d7",
  highlands: "photo-1697383971424-f30363c9fdef",
  beachAerial: "photo-1734279135115-6d8984e08206",
  ellaTrain: "photo-1704797390926-bf21f533118e",
  hillRoad: "photo-1552055642-554ec085233a",
};

/** The welcome film that plays behind the home-page headline. */
export const HERO = {
  video: "/videos/highlights.mp4",
  poster: "/videos/highlights.jpg",
};

export const EXPERIENCES = [
  "Wildlife safaris",
  "Traditional cooking",
  "Scenic train rides",
  "Tuk-tuk village visits",
  "Snorkelling",
  "Boat rides",
  "Bullock cart rides",
  "Kandyan dance",
  "Hiking",
  "Whale watching",
  "Tea plantation visits",
  "Stilt fishing",
  "White-water rafting",
  "Ayurveda",
];

export type CatId = "heritage" | "wild" | "coastal" | "nature" | "adventure" | "highland";

export const CATEGORIES: { id: CatId; title: string; blurb: string; photo: string; pos?: string }[] = [
  { id: "heritage", title: "Heritage Trails", blurb: "Sacred temples, ancient capitals and the living culture of Kandy.", photo: PHOTOS.sigiriya },
  { id: "wild", title: "Wild Encounters", blurb: "Jeep safaris for elephants, leopards and more in Sri Lanka's national parks.", photo: PHOTOS.elephants },
  { id: "coastal", title: "Coastal Escape", blurb: "Golden beaches, stilt fishermen and sunsets along the southern shore.", photo: PHOTOS.beachAerial },
  { id: "nature", title: "Nature's Sanctuaries", blurb: "Rainforest, cloud forest and mountain ranges, protected and unspoilt.", photo: PHOTOS.waterfall },
  { id: "adventure", title: "Adventure Quest", blurb: "Rafting, summit hikes and bridges worth the walk.", photo: PHOTOS.ellaTrain },
  { id: "highland", title: "Highland Horizon", blurb: "Tea country, misty viewpoints and the scenic train through the hills.", photo: PHOTOS.highlands },
];

/** `cats` lists every category a place belongs to. `pos` nudges the photo crop (CSS object-position),
 *  useful where one photo is shared by two places. */
export type Dest = { name: string; line: string; photo: string; cats: CatId[]; pos?: string;
  /** a label shown on the card instead of the district(s), for places that span several districts */
  area?: string;
  /** ids of the places (see PLACES in tours.ts) that this destination covers, for the map and the "in these tours" list */
  places: string[] };

export const DESTINATIONS: Dest[] = [
  { name: "Kandy", line: "Our home. Temple of the Tooth, Kandyan dance and lake-side evenings.", photo: "/destinations/photos/kandy.webp", pos: "50% 78%", cats: ["heritage"], places: ["kandy"] },
  { name: "Sigiriya", line: "The rock fortress rising from the jungle, with frescoes and ancient gardens.", photo: PHOTOS.sigiriya, cats: ["heritage"], places: ["sigiriya"] },
  { name: "Dambulla", line: "The golden cave temple, with Buddha statues and painted ceilings.", photo: "/destinations/photos/dambulla.webp", pos: "50% 55%", cats: ["heritage"], places: ["dambulla"] },
  { name: "Anuradhapura", line: "The sacred ancient capital, a UNESCO World Heritage Site.", photo: "/destinations/photos/anuradhapura.webp", pos: "50% 45%", cats: ["heritage"], places: ["anuradhapura"] },
  { name: "Polonnaruwa", line: "The medieval royal capital, with ruins, temples and stone carvings.", photo: "/destinations/photos/polonnaruwa.webp", pos: "50% 60%", cats: ["heritage"], places: ["polonnaruwa"] },
  { name: "Yapahuwa", line: "A medieval rock fortress with a grand ornamental staircase.", photo: "/destinations/photos/yapahuwa.webp", pos: "50% 55%", cats: ["heritage"], places: ["yapahuwa"] },

  { name: "Yala", line: "Safari at dawn, with leopards, elephants and wide skies.", photo: "/destinations/photos/yala.webp", pos: "50% 80%", cats: ["wild"], places: ["yala"] },
  { name: "Udawalawe", line: "Large herds of wild elephants across open grassland and wetlands.", photo: "/destinations/photos/udawalawe.webp", pos: "50% 40%", cats: ["wild"], places: ["udawalawe"] },
  { name: "Minneriya and Kaudulla", line: "Elephant gatherings at Minneriya and Kaudulla National Parks.", photo: "/destinations/photos/minneriya.webp", pos: "50% 62%", cats: ["wild"], places: ["minneriya"] },
  { name: "Wilpattu", line: "Sri Lanka's largest national park, with forest and natural lakes called villus.", photo: "/destinations/photos/wilpattu.webp", pos: "50% 40%", cats: ["wild"], places: ["wilpattu"] },
  { name: "Bundala", line: "Lagoons and wetlands, famous for flocks of flamingos.", photo: "/destinations/photos/bundala.webp", pos: "50% 50%", cats: ["wild"], places: ["bundala"] },
  { name: "Kumana", line: "A coastal sanctuary for birds, with the seasonal Kumana Villu.", photo: "/destinations/photos/kumana.webp", pos: "50% 64%", cats: ["wild"], places: ["kumana"] },

  { name: "Mirissa Beach", line: "Golden sands, turquoise water and sunset from Coconut Tree Hill.", photo: "/destinations/photos/mirissa.webp", pos: "50% 55%", cats: ["coastal"], places: ["mirissa"] },
  { name: "Hiriketiya Beach", line: "A laid-back horseshoe bay, popular for surfing.", photo: "/destinations/photos/hiriketiya.webp", pos: "50% 55%", cats: ["coastal"], places: ["hiriketiya"] },
  { name: "Nilaveli Beach", line: "Soft white sand and boat trips to Pigeon Island.", photo: "/destinations/photos/nilaveli.webp", pos: "50% 50%", cats: ["coastal"], places: ["nilaveli"] },
  { name: "Pasikuda Beach", line: "A crescent-shaped bay with shallow turquoise water.", photo: "/destinations/photos/pasikuda.webp", pos: "35% 50%", cats: ["coastal"], places: ["pasikuda"] },
  { name: "Bentota Beach", line: "Golden sands, water sports and river safaris on the southwest coast.", photo: "/destinations/photos/bentota.webp", pos: "50% 55%", cats: ["coastal"], places: ["bentota"] },

  { name: "Sinharaja Rainforest", line: "A UNESCO-listed rainforest of towering trees, streams and endemic birds.", photo: "/destinations/photos/sinharaja.webp", pos: "50% 55%", cats: ["nature"], places: ["sinharaja"] },
  { name: "Horton Plains", line: "Misty grasslands, cloud forest, World's End and Baker's Falls.", photo: "/destinations/photos/hortonplains.webp", pos: "50% 40%", cats: ["nature", "highland"], places: ["hortonplains"] },
  { name: "Knuckles Mountain Range", line: "Mist-covered peaks, hidden waterfalls and remote villages.", photo: "/destinations/photos/knuckles.webp", pos: "50% 45%", cats: ["nature"], places: ["knuckles"] },

  { name: "Kitulgala", line: "White-water rafting on the Kelani River, in the rainforest.", photo: "/destinations/photos/kitulgala.webp", pos: "50% 28%", cats: ["adventure"], places: ["kitulgala"] },
  { name: "Ella", line: "Little Adam's Peak, Ella Rock and the Nine Arch Bridge.", photo: "/destinations/photos/ella.webp", pos: "50% 70%", cats: ["adventure", "highland"], places: ["ella"] },
  { name: "Adam's Peak", line: "The Sri Pada pilgrimage climb, with sunrise above the clouds.", photo: "/destinations/photos/adamspeak.webp", pos: "50% 42%", cats: ["adventure"], places: ["nallathanniya"] },
  { name: "Pekoe Trail", area: "Central Highlands", line: "A long-distance hike through tea country, villages and misty hills.", photo: "/destinations/photos/pekoe.webp", pos: "50% 72%", cats: ["adventure"], places: ["pekoe"] },

  { name: "Nuwara Eliya", line: "Cool tea country: plantations, estate walks and factory visits.", photo: "/destinations/photos/nuwaraeliya.webp", pos: "50% 50%", cats: ["highland"], places: ["nuwaraeliya"] },
  { name: "Haputale", line: "Misty tea country, Lipton's Seat and panoramic views.", photo: "/destinations/photos/haputale.webp", pos: "50% 62%", cats: ["highland"], places: ["haputale"] },
];

export type Reel = { title: string; place: string; src: string };

export const REELS: Reel[] = [
  { title: "Nine Arches Bridge", place: "Ella", src: px("2023/09/24/182133-871642697_large.mp4") },
  { title: "Diyavini Falls", place: "Hill country", src: px("2024/06/26/218297_large.mp4") },
  { title: "Parrot Rock", place: "Mirissa", src: px("2025/10/12/309432_large.mp4") },
  { title: "Outrigger fishing boat", place: "South coast", src: px("2023/08/02/174263-851118077_large.mp4") },
  { title: "Sunrise over the paddy fields", place: "Countryside", src: px("2023/09/13/180395-864121633_large.mp4") },
  { title: "Buddhist temple on a rock", place: "Matale", src: px("2024/10/17/236710_large.mp4") },
];

export const TRAVELER_PRAISE = ["Knowledgeable guide", "Well-planned days", "Always punctual", "Warm and friendly"];
export const REVIEWERS = ["mamamio", "Francis N", "Tim A", "Joelle C"];

/** Verified Tripadvisor reviews shown on rozenatravels.com. `quote` and `title` are word for word; the site
    shows no dates, countries or star counts, so none are shown here. `trip` only where the review says it. */
export const TESTIMONIALS: { name: string; title: string; quote: string; extra?: string; trip?: string }[] = [
  {
    name: "mamamio",
    title: "Excellent driver/guide and route planning",
    quote: "Roshan was a fantastic guide and driver for our month-long trip around Sri Lanka.",
    extra: "He was one step ahead all the way!",
    trip: "Month-long trip",
  },
  {
    name: "Francis N",
    title: "Great holiday in Srilanka!",
    quote: "We had a great stay in Srilanka with the very professional help of Roshan",
  },
  {
    name: "Tim A",
    title: "Superb Tour",
    quote: "Highly recommend booking with Roshan - but book early, he is popular!",
    trip: "Five-day driving tour",
  },
  {
    name: "Joelle C",
    title: "An unforgettable tour in Sri Lanka",
    quote: "Our tour was perfect, I highly recommend it!",
  },
];
