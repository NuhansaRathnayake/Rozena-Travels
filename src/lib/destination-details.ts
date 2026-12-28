// What a visitor sees and does at each destination. Everything here is taken from the day-by-day text of the
// nine package documents (see tours.ts); nothing is added that the documents do not say.
export type DestDetail = {
  about: string;
  /** places and sights */
  see: string[];
  /** things to do */
  do: string[];
  /** a practical note from the documents, where there is one */
  note?: string;
};

export const DEST_DETAILS: Record<string, DestDetail> = {
  Kandy: {
    about: "Our home town and the most sacred Buddhist city in the country, set around a lake in the hills.",
    see: ["Temple of the Sacred Tooth Relic", "Kandy Lake", "Royal Botanical Gardens, Peradeniya", "A scenic viewpoint over Kandy", "Local markets"],
    do: ["Stroll around the lake", "Traditional Sri Lankan dance and drumming, if time permits", "Discover Sri Lanka's spices and Ayurvedic herbs at a Matale spice garden"],
  },
  "Sigiriya & Dambulla": {
    about: "The famous rock fortress rising from the jungle and the golden cave temple, in the heart of the Cultural Triangle.",
    see: ["Sigiriya Rock Fortress", "Frescoes and landscaped gardens", "Dambulla Cave Temple", "A local village home", "A nearby spice market"],
    do: ["Early-morning climb of Sigiriya Rock", "Hands-on village cooking class, then share the rice and curry lunch you prepared", "Shop for spices at the market", "Afternoon at Dambulla Cave Temple"],
  },
  "Anuradhapura & Polonnaruwa": {
    about: "Two ancient capitals, both UNESCO World Heritage Sites: the sacred city of the north and Sri Lanka's medieval capital.",
    see: ["Sri Maha Bodhi, one of the world's oldest historically recorded sacred trees", "Ruwanwelisaya", "Ancient stupas, monasteries and sacred temples", "Polonnaruwa's Royal Palace ruins and the Quadrangle", "Parakrama Samudra reservoir"],
    do: ["Explore the ruins of the ancient city", "Experience the peaceful atmosphere of the sacred sites", "Explore the Polonnaruwa heritage site and visit the ancient reservoir"],
  },
  "Yala National Park": {
    about: "Safari country in the dry south-east, with forest, grassland, lagoons and rocky landscapes.",
    see: ["Yala National Park", "Wild elephants, crocodiles, spotted deer, monkeys and colourful birds", "Peacocks and bears, and with luck the leopard"],
    do: ["Jeep safari through forests, grasslands, lagoons and rocky landscapes", "Early-morning jeep safari for elephant herds, peacocks, bears and leopards"],
    note: "The dry season, March to April, is the best time to visit.",
  },
  "Udawalawe & Minneriya": {
    about: "Open grassland and a lake where wild elephants gather in large numbers.",
    see: ["Udawalawe National Park", "Minneriya National Park", "Deer, water buffalo, wild boar, peacocks, pelicans, kingfishers and eagles"],
    do: ["4x4 jeep safari to see large wild elephant gatherings", "Afternoon or morning safari at Udawalawe for elephants and other wildlife", "A village day near Habarana: bullock cart ride, local catamaran boat ride and an authentic village lunch"],
    note: "Elephant gatherings are at their largest in the dry season.",
  },
  Wilpattu: {
    about: "One of Sri Lanka's largest and most beautiful national parks, with forest, natural lakes and open landscapes.",
    see: ["Wilpattu National Park", "Puttalam Lagoon", "Elephants, crocodiles, deer, sloth bears and, with luck, the Sri Lankan leopard"],
    do: ["Full-day jeep safari through forests, natural lakes and open landscapes", "Watch traditional fishing at Puttalam on the way"],
  },
  Mirissa: {
    about: "Golden sands and turquoise water on the south coast.",
    see: ["Mirissa Beach", "Coconut Tree Hill", "Galle Fort, if time permits"],
    do: ["Relax on the beach and swim when the sea is suitable", "Drink at a beachfront café", "Sunset photographs from Coconut Tree Hill"],
    note: "Swimming depends on the sea conditions.",
  },
  "Galle Fort": {
    about: "A UNESCO-listed Dutch fort on the sea, with old streets, a lighthouse and ocean views.",
    see: ["Galle Dutch Fort", "Old streets, the lighthouse and ocean views"],
    do: ["Explore the colonial architecture of the fort", "Walk the old streets by the sea"],
    note: "On some tours this is a short stop, flight schedule allowing.",
  },
  "South Coast": {
    about: "Long, unhurried beaches, fishing villages and lagoons along the southern shore.",
    see: ["Weligama's golden beach", "Tangalle or a similar peaceful beach destination", "Charming fishing villages", "Nearby lagoons and the Madu River (optional boat ride)"],
    do: ["Swim in the gentle waves", "Try surfing or simply unwind", "Peaceful beach walks", "Explore coastal villages by bicycle", "Discover the lagoons"],
  },
  Bentota: {
    about: "Palm-lined sand on the southwest coast, a gentle beach stop.",
    see: ["Bentota beach", "Madu River"],
    do: ["Relaxing beach morning with optional water sports or a river safari", "Swim or relax by the ocean", "Optional Madu River boat safari, if time permits"],
  },
  Sinharaja: {
    about: "Ancient rainforest, with waterfalls and birdsong.",
    see: ["Sinharaja Rainforest", "Waterfalls and rainforest landscapes on the way"],
    do: ["Guided forest walk among plants, colourful birds and butterflies"],
  },
  "Horton Plains": {
    about: "Grassland and misty cloud forest on the highland plateau, with the drop at World's End.",
    see: ["Horton Plains National Park", "World's End viewpoint"],
    do: ["Early-morning excursion with a scenic walk through grasslands and misty cloud forest", "Take in the views across the landscape"],
  },
  "Knuckles Range": {
    about: "A UNESCO-listed natural heritage landscape of mist-covered peaks, forests and waterfalls.",
    see: ["Knuckles Mountain Range", "Traditional villages, streams and viewpoints"],
    do: ["Guided hike on mountain trails through mist-covered peaks, forests and waterfalls"],
  },
  Kitulgala: {
    about: "A day of adventure on the Kelani River, in the rainforest.",
    see: ["Kelani River", "Rainforest around Kitulgala"],
    do: ["White-water rafting with qualified professionals", "Optional guided rainforest walks and other nature activities"],
    note: "Rafting is subject to safety, weather and river conditions.",
  },
  "Ella & Nine Arches": {
    about: "Viewpoints, bridges and waterfalls in the hill country.",
    see: ["Nine Arch Bridge", "Little Adam's Peak", "Ravana Falls"],
    do: ["Walk along the railway tracks and photograph the bridge", "Rewarding walk to Little Adam's Peak for mountain views", "Optional Flying Ravana zipline", "Short nature walk around Ella"],
  },
  "Nuwara Eliya": {
    about: "Tea country and 'Little England': a highland plateau with a lake and colonial charm.",
    see: ["Ramboda Falls", "A tea plantation and factory", "Gregory Lake", "Colonial architecture and flower gardens"],
    do: ["See how Ceylon tea is grown, processed and prepared", "Enjoy a freshly brewed cup of tea", "Optional boat ride on Gregory Lake", "Explore the town"],
  },
};
