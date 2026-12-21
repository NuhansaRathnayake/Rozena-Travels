// Content taken from rozenatravels.com (text only). Media are free-licence
// Unsplash photos and Pixabay / Pexels clips of Sri Lanka, hot-linked.

export const BUSINESS = {
  name: "Rozena Travels",
  tagline: "Explore Sri Lanka, Create Unforgettable Memories",
  base: "Kandy, Sri Lanka",
  address: "21/B Tekkalanda Rd, Mahawaththa, Kandy 20000, Sri Lanka",
  phoneDisplay: "070 789 5077",
  phoneTel: "+94707895077",
  whatsapp: "94707895077",
};

export const img = (id: string, w = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&q=75&w=${w}`;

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

export type Mood = {
  id: string;
  label: string;
  line: string;
  caption: string;
  video: string;
  poster: string;
};

export const MOODS: Mood[] = [
  {
    id: "cultural",
    label: "Cultural",
    line: "Walk through two thousand years of kingdoms, temples and living tradition.",
    caption: "Sigiriya rock fortress, aerial",
    video: px("2022/12/09/142346-779987400_large.mp4"),
    poster: img(PHOTOS.sigiriya, 1800),
  },
  {
    id: "wild",
    label: "Wild",
    line: "Elephants, leopards and rainforest canopies, with guides who know where to look.",
    caption: "Elephant herd, Minneriya National Park",
    video: px("2024/11/20/242272_large.mp4"),
    poster: img(PHOTOS.elephants, 1800),
  },
  {
    id: "coastal",
    label: "Coastal",
    line: "Golden-hour beaches, whale watching and slow days on the south coast.",
    caption: "Sunset over Dikwella Beach",
    video: px("2025/06/18/286459_large.mp4"),
    poster: img(PHOTOS.beachAerial, 1800),
  },
  {
    id: "highland",
    label: "Highland",
    line: "Misty tea country, scenic train rides and waterfalls hidden in the hills.",
    caption: "Foggy sunrise, Nuwara Eliya",
    video: px("2024/10/11/235859_large.mp4"),
    poster: img(PHOTOS.highlands, 1800),
  },
];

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

export type Pkg = { name: string; blurb: string; tag: string; photo: string };

export const PACKAGES: Pkg[] = [
  { name: "Ancient Kingdoms & Culture Heritage", blurb: "Rock fortresses, sacred temples and the cultural heart of the island.", tag: "Culture", photo: PHOTOS.sigiriya },
  { name: "Ceylon Nature & Heritage Trail", blurb: "Rainforest, waterfalls and heritage sites on one winding trail.", tag: "Nature", photo: PHOTOS.waterfall },
  { name: "Sri Lanka Heritage Highlights", blurb: "The must-see landmarks, guided by people who live here.", tag: "Heritage", photo: PHOTOS.templeTooth },
  { name: "Coastal & Wildlife Adventure", blurb: "Safari tracks and sea breezes in a single journey.", tag: "Wildlife", photo: PHOTOS.leopard },
  { name: "Ocean Breeze Holiday", blurb: "Palm-lined shores and unhurried beach days.", tag: "Beach", photo: PHOTOS.palms },
  { name: "Southern Coastal Discovery", blurb: "Fort towns, lighthouses and the stilt fishermen of the south.", tag: "Coast", photo: PHOTOS.galleLighthouse },
  { name: "Beyond the Highlands", blurb: "Train windows, tea slopes and the road past Ella.", tag: "Highlands", photo: PHOTOS.ellaTrain },
  { name: "The Magical Highland Journey", blurb: "Mist, viaducts and cool-air mornings in the hills.", tag: "Highlands", photo: PHOTOS.nineArches },
  { name: "Highland Wonders of Sri Lanka", blurb: "Mountain vistas and green valleys at every turn.", tag: "Highlands", photo: PHOTOS.highlands },
];

export type Dest = { name: string; line: string; photo: string };

export const DESTINATIONS: Dest[] = [
  { name: "Kandy", line: "Our home. Temple of the Tooth, Kandyan dance and lake-side evenings.", photo: PHOTOS.templeTooth2 },
  { name: "Yala National Park", line: "Safari at dawn, with leopards, elephants and wide skies.", photo: PHOTOS.leopard },
  { name: "South Coast", line: "Beaches, Galle's lighthouse and stilt fishermen at sunrise.", photo: PHOTOS.stilt },
  { name: "Ella", line: "Nine Arches Bridge, scenic trains and hill-country hikes.", photo: PHOTOS.ellaTrain },
  { name: "Sinharaja", line: "Ancient rainforest, waterfalls and birdsong.", photo: PHOTOS.waterfall },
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
