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
    about: "Nestled among the lush green hills of Sri Lanka, Kandy is a charming city rich in culture, history, and natural beauty. Home to the sacred Temple of the Tooth Relic, the scenic Kandy Lake, and beautiful botanical gardens, the city offers a perfect blend of spiritual heritage and peaceful landscapes. From traditional Kandyan dance performances to breathtaking hill-country views, Kandy invites you to experience the timeless charm of Sri Lanka.",
    see: ["Temple of the Sacred Tooth Relic", "Kandy Lake", "Royal Botanical Gardens, Peradeniya", "A scenic viewpoint over Kandy", "Local markets"],
    do: ["Stroll around the lake", "Traditional Sri Lankan dance and drumming, if time permits", "Discover Sri Lanka's spices and Ayurvedic herbs at a Matale spice garden"],
  },
  Sigiriya: {
    about: "Rising majestically above the lush green landscapes of Sri Lanka, Sigiriya is a breathtaking destination steeped in history, mystery, and natural beauty. Home to the iconic Sigiriya Rock Fortress, this UNESCO World Heritage Site showcases ancient architecture, remarkable frescoes, and beautifully designed gardens. Climb to the summit for spectacular panoramic views and experience the timeless wonder of Sri Lanka's rich cultural heritage. Sigiriya is where history meets adventure, creating memories that last a lifetime.",
    see: ["Sigiriya Rock Fortress", "Frescoes and landscaped gardens", "A local village home", "A nearby spice market"],
    do: ["Early-morning climb of Sigiriya Rock", "Hands-on village cooking class, then share the rice and curry lunch you prepared", "Shop for spices at the market"],
  },
  Dambulla: {
    about: "Discover the enchanting charm of Dambulla, a destination celebrated for its ancient heritage and breathtaking landscapes. The magnificent Dambulla Cave Temple, a UNESCO World Heritage Site, features remarkable Buddha statues, vibrant murals, and sacred caves filled with centuries of history. Surrounded by lush greenery and scenic countryside, Dambulla offers a peaceful escape where spirituality, culture, and nature come together to create an unforgettable Sri Lankan experience.",
    see: ["Dambulla Cave Temple"],
    do: ["Afternoon at Dambulla Cave Temple"],
  },
  Anuradhapura: {
    about: "Step into Anuradhapura, the sacred ancient capital of Sri Lanka and a UNESCO World Heritage Site. Home to the Sri Maha Bodhi, one of the world's oldest historically recorded sacred trees, and the great Ruwanwelisaya stupa, the city is filled with ancient stupas, monasteries, and sacred temples. Wander among its ruins and soak up the peaceful atmosphere of a place that has been a centre of pilgrimage for generations.",
    see: ["Sri Maha Bodhi, one of the world's oldest historically recorded sacred trees", "Ruwanwelisaya", "Ancient stupas, monasteries and sacred temples"],
    do: ["Explore the ruins of the ancient city", "Experience the peaceful atmosphere of the sacred sites"],
  },
  Polonnaruwa: {
    about: "Explore the timeless wonders of Polonnaruwa, a historic city filled with magnificent ruins, ancient temples, and remarkable stone carvings. Once the royal capital of Sri Lanka, this UNESCO World Heritage Site showcases the island's rich history and architectural brilliance. Discover the majestic Gal Vihara Buddha statues, the impressive Royal Palace ruins, and the ancient Parakrama Samudra reservoir. Polonnaruwa offers a fascinating journey into Sri Lanka's glorious past, where history, culture, and heritage come alive.",
    see: ["Royal Palace ruins and the Quadrangle", "Gal Vihara Buddha statues", "Parakrama Samudra reservoir"],
    do: ["Explore the Polonnaruwa heritage site and visit the ancient reservoir"],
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
