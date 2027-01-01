/* Text and "where" lines come from the Activities document in the project.
   The three groups are only there to filter the activities page. */

export type ActivityGroup = "wild" | "culture" | "hills";

export const ACTIVITY_GROUPS: { id: ActivityGroup; title: string }[] = [
  { id: "wild", title: "Wildlife & Water" },
  { id: "culture", title: "Culture & Village Life" },
  { id: "hills", title: "Hill Country" },
];

export type Activity = {
  id: string;
  group: ActivityGroup;
  title: string;
  where: string;
  text: string;
  tone: [string, string];
  /** key into ICONS in ActivityIcons.tsx */
  icon: string;
  /** photo of the activity, shown on the card */
  photo?: string;
  pos?: string;
};

export const ACTIVITIES: Activity[] = [
  {
    id: "meditation",
    group: "culture",
    title: "Meditation",
    where: "Temples · Hill Country",
    text: "Slow down and find stillness in Sri Lanka's peaceful surroundings. Join a guided meditation session in a quiet temple courtyard or among the cool, misty hills, and let the calm rhythm of the island settle in. It is a gentle way to rest between journeys and to feel the spiritual side of Sri Lanka at your own pace.",
    tone: ["#1a1446", "#8a6fd1"],
    icon: "meditation",
    photo: "/activities/meditation.webp",
    pos: "50% 50%",
  },
  {
    id: "safari",
    group: "wild",
    title: "An Exciting Wildlife Safari",
    where: "Yala · Udawalawe · Minneriya",
    text: "Explore the natural beauty of Sri Lanka and discover its incredible wildlife in their natural habitats. Enjoy exciting jeep safaris through national parks, where you may encounter wild elephants, leopards, crocodiles, deer, monkeys and a variety of colourful bird species. From the famous elephant gatherings of Minneriya to the rich wildlife of Yala and Udawalawe, every safari brings the excitement of discovering nature's wonders.",
    tone: ["#6b3207", "#f7941d"],
    icon: "safari",
    photo: "/activities/safari.webp",
    pos: "48% 50%",
  },
  {
    id: "cooking",
    group: "culture",
    title: "Traditional Sri Lankan Cooking",
    where: "A beautiful village setting",
    text: "Discover the authentic flavours of Sri Lanka through a hands-on traditional cooking experience. Learn to prepare delicious local dishes using fresh ingredients, traditional utensils, and authentic cooking methods. Enjoy the pleasure of preparing traditional rice and curry, flavourful spices, and local specialities. Experience the warmth of Sri Lankan hospitality while sharing a delicious meal in a beautiful village setting. A wonderful opportunity to explore the island's food culture and traditions.",
    tone: ["#5b2a12", "#e0873a"],
    icon: "cooking",
    photo: "/activities/cooking.webp",
    pos: "50% 45%",
  },
  {
    id: "tuktuk",
    group: "culture",
    title: "Hidden Attractions by Tuk-Tuk",
    where: "Villages and countryside roads",
    text: "Enjoy an exciting Tuk-Tuk ride through the beautiful streets and traditional villages of Sri Lanka. Discover local lifestyles, explore scenic countryside roads, and visit hidden attractions away from the usual tourist routes. Experience colourful village markets, beautiful landscapes, and the warmth of Sri Lankan culture. Stop along the way to capture memorable photographs and interact with friendly local people. A fun, authentic, and unforgettable way to explore Sri Lanka.",
    tone: ["#7a4a05", "#ffb457"],
    icon: "tuktuk",
    photo: "/activities/tuktuk.webp",
    pos: "50% 40%",
  },
  {
    id: "train",
    group: "hills",
    title: "The Scenic Train Journey",
    where: "Central highlands · Nine Arch Bridge",
    text: "Experience one of the most unforgettable railway journeys in Sri Lanka, travelling through the breathtaking beauty of the island's central highlands. This scenic train ride takes you across spectacular mountain landscapes, endless green tea plantations, mist-covered hills, waterfalls and charming countryside villages. The cool mountain breeze, fresh air and panoramic views create a peaceful and refreshing atmosphere throughout the journey. The famous Nine Arch Bridge area offers wonderful photo opportunities and memories that will last a lifetime.",
    tone: ["#0b3d2e", "#2fa57a"],
    icon: "train",
    photo: "/activities/train.webp",
    pos: "40% 35%",
  },
  {
    id: "snorkel",
    group: "wild",
    title: "Snorkelling",
    where: "Pigeon Island · Hikkaduwa",
    text: "Dive into the crystal-clear waters of Sri Lanka and discover a fascinating underwater world filled with colourful tropical fish, beautiful coral reefs and amazing marine life. Explore popular snorkelling destinations such as Pigeon Island, Hikkaduwa and other coastal locations. Whether you are a first-time snorkeller or an experienced ocean explorer, this refreshing experience offers a wonderful opportunity to discover the hidden beauty beneath the waves.",
    tone: ["#0a2352", "#139c9c"],
    icon: "snorkel",
    photo: "/activities/snorkel.webp",
    pos: "50% 50%",
  },
  {
    id: "boat",
    group: "wild",
    title: "A Scenic Boat Ride",
    where: "Rivers · lakes · lagoons",
    text: "Discover the natural beauty of Sri Lanka with a relaxing boat ride through beautiful rivers, lakes, and lagoons. Enjoy breathtaking views of lush greenery, tropical landscapes, and fascinating wildlife along the waterways. Observe colourful birds, experience peaceful surroundings, and capture beautiful photographs during your journey. Whether you choose a river safari or a tranquil lake excursion, every moment offers a special connection with nature.",
    tone: ["#0f3070", "#3fc4c0"],
    icon: "boat",
    photo: "/activities/boat.webp",
    pos: "50% 55%",
  },
  {
    id: "cart",
    group: "culture",
    title: "Village Visit by Bullock Cart",
    where: "Paddy fields and lakes",
    text: "Experience the charm of traditional Sri Lankan village life with a relaxing ride on a traditional bullock cart. Travel along peaceful village paths, passing lush green paddy fields, beautiful lakes and traditional village homes. Enjoy the gentle rhythm of the journey while discovering the simplicity and beauty of rural life. Along the way, meet friendly local villagers, observe their daily activities and enjoy a glimpse of authentic Sri Lankan culture and traditions. This memorable experience offers a wonderful opportunity to connect with nature, local people and the island's traditional way of life.",
    tone: ["#4a3a12", "#c9a24b"],
    icon: "cart",
    photo: "/activities/cart.webp",
    pos: "45% 50%",
  },
  {
    id: "dance",
    group: "culture",
    title: "Kandyan Dance Performance",
    where: "An evening in Kandy",
    text: "Experience the vibrant colours, rhythms and traditions of Sri Lanka through an unforgettable Kandyan cultural dance performance in the evening. Enjoy a spectacular display of traditional dancing, energetic drumming and fascinating cultural rituals performed by talented local artists dressed in beautiful traditional costumes. Discover the unique movements of Kandyan dance, along with other traditional dance styles, including the famous fire dance and breathtaking performances by fire dancers and acrobatic artists. This entertaining cultural experience offers a wonderful opportunity to discover Sri Lanka's rich artistic heritage.",
    tone: ["#5a1230", "#f7941d"],
    icon: "dance",
    photo: "/activities/dance.webp",
    pos: "55% 30%",
  },
  {
    id: "hiking",
    group: "hills",
    title: "Hiking Adventures",
    where: "Mountain trails and viewpoints",
    text: "Discover the natural beauty of Sri Lanka on an unforgettable hiking adventure. Explore scenic mountain trails, walk through lush forests, climb breathtaking viewpoints and enjoy spectacular views of green valleys, tea plantations and mist-covered mountains. From peaceful nature walks to challenging mountain hikes, Sri Lanka offers wonderful trails for adventure lovers of all experience levels. Along the way, experience the fresh mountain air, discover hidden natural treasures and capture unforgettable memories surrounded by nature.",
    tone: ["#0b3d2e", "#3aa87a"],
    icon: "hiking",
    photo: "/activities/hiking.webp",
    pos: "50% 40%",
  },
  {
    id: "whale",
    group: "wild",
    title: "Whale Watching",
    where: "The Indian Ocean · in season",
    text: "Set out on an exciting ocean adventure and discover the magnificent marine life of Sri Lanka. Whale watching offers a wonderful opportunity to witness some of the world's largest marine mammals in their natural environment. Depending on the season and sea conditions, you may spot magnificent blue whales, sperm whales, dolphins and other fascinating marine creatures. Enjoy the beautiful Indian Ocean, feel the excitement of searching for these gentle giants and create unforgettable memories on this remarkable wildlife experience.",
    tone: ["#061733", "#2a7fb0"],
    icon: "whale",
    photo: "/activities/whale.webp",
    pos: "59% 50%",
  },
  {
    id: "tea",
    group: "hills",
    title: "Lush Green Tea Plantations",
    where: "Sri Lanka's tea country",
    text: "Discover the beauty and traditions of Sri Lanka's world-famous tea country with a visit to its lush green tea plantations. Wander through rolling hills covered with neatly arranged tea bushes, breathe in the refreshing mountain air and enjoy breathtaking views of the surrounding landscapes. Meet local tea pluckers and learn about their traditional methods of carefully picking fresh tea leaves. You can also visit a tea factory to discover how freshly picked leaves are transformed into the famous Ceylon Tea. Complete your visit by tasting a freshly brewed cup of authentic Sri Lankan tea while enjoying the peaceful beauty of the highlands.",
    tone: ["#0b3d2e", "#7fc97a"],
    icon: "tea",
    photo: "/activities/tea.webp",
    pos: "50% 35%",
  },
  {
    id: "stilt",
    group: "culture",
    title: "Traditional Stilt Fishing",
    where: "Koggala · Weligama",
    text: "Discover one of Sri Lanka's most fascinating traditional fishing practices along the beautiful southern coastline. Stilt fishing is a unique local tradition in which fishermen balance themselves on wooden poles fixed in shallow waters, patiently waiting to catch small fish. Visit coastal villages around Koggala and Weligama to witness this remarkable technique and learn about its cultural significance. Enjoy the beautiful ocean scenery, capture wonderful photographs and experience a special part of Sri Lanka's traditional coastal lifestyle.",
    tone: ["#0a2352", "#f7941d"],
    icon: "stilt",
    photo: "/activities/stilt.webp",
    pos: "45% 40%",
  },
];
