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
  Yapahuwa: {
    about: "Step into the fascinating history of Yapahuwa, an ancient rock fortress that once served as a royal capital of Sri Lanka. Rising dramatically above the surrounding countryside, this historic site is renowned for its magnificent ornamental staircase, intricate stone carvings, and remnants of ancient fortifications. Climb the rocky pathways to discover panoramic views and explore the ruins that reflect the artistry and architectural brilliance of a bygone era. Yapahuwa offers a peaceful and rewarding experience for travellers seeking to uncover Sri Lanka's lesser-known historical treasures.",
    see: ["The ornamental staircase", "Intricate stone carvings", "Remnants of the ancient fortifications"],
    do: ["Climb the rocky pathways for panoramic views", "Explore the ruins of the royal capital"],
  },
  Yala: {
    about: "Experience the thrill of Sri Lanka's wildlife at Yala National Park, a spectacular wilderness filled with diverse animals, golden landscapes, and natural beauty. Famous for its leopards, Yala offers exciting safari adventures where visitors can spot elephants, sloth bears, crocodiles, and a variety of exotic birds in their natural habitats. From rugged forests to peaceful lagoons and sandy coastlines, every journey through Yala brings a chance to connect with nature and discover the wild side of Sri Lanka.",
    see: ["Yala National Park", "Wild elephants, crocodiles, spotted deer, monkeys and colourful birds", "Peacocks and bears, and with luck the leopard"],
    do: ["Jeep safari through forests, grasslands, lagoons and rocky landscapes", "Early-morning jeep safari for elephant herds, peacocks, bears and leopards"],
    note: "The dry season, March to April, is the best time to visit.",
  },
  Udawalawe: {
    about: "Immerse yourself in the natural beauty of Udawalawe National Park, one of Sri Lanka's most beloved destinations for wildlife enthusiasts. Famous for its large herds of wild elephants, the park offers unforgettable safari experiences across open grasslands, scenic wetlands, and beautiful landscapes. Visitors can also encounter water buffalo, crocodiles, deer, and a variety of colorful bird species. Whether watching elephants roam freely or enjoying the peaceful wilderness, Udawalawe promises a memorable journey into Sri Lanka's remarkable natural world.",
    see: ["Udawalawe National Park", "Wild elephants in open grassland", "Other wildlife along the way"],
    do: ["Afternoon or morning safari at Udawalawe for elephants and other wildlife"],
  },
  "Minneriya and Kaudulla": {
    about: "Experience the beauty of Sri Lanka's wildlife at Minneriya and Kaudulla National Parks, two remarkable destinations famous for their wild elephant herds and scenic natural landscapes. Surrounded by lush forests, open grasslands, and ancient reservoirs, these parks offer exciting jeep safaris where visitors can observe elephants gathering near the water, along with deer, monkeys, crocodiles, and diverse birdlife. Depending on the season and wildlife movements, either park can offer unforgettable sightings. For nature lovers and wildlife enthusiasts, these parks provide a wonderful opportunity to discover Sri Lanka's wild side.",
    see: ["Minneriya and Kaudulla National Parks", "Elephants gathering near the water", "Deer, water buffalo, monkeys, crocodiles, wild boar, peacocks, pelicans, kingfishers, eagles and jungle fowl"],
    do: ["4x4 jeep safari to see large wild elephant gatherings", "A village day near Habarana: bullock cart ride, local catamaran boat ride and an authentic village lunch"],
    note: "Elephant gatherings are at their largest in the dry season. Depending on the season and wildlife movements, either park can offer the best sightings.",
  },
  Wilpattu: {
    about: "Venture into the peaceful wilderness of Wilpattu National Park, Sri Lanka's largest national park, renowned for its natural beauty and unique landscape of forest-covered areas and natural lakes known as villus. This remarkable sanctuary is home to leopards, sloth bears, elephants, deer, and a rich variety of birdlife. With its quiet trails, scenic waterholes, and untouched surroundings, Wilpattu offers an authentic safari experience for nature lovers seeking adventure, wildlife, and tranquillity.",
    see: ["Wilpattu National Park", "Puttalam Lagoon", "Elephants, crocodiles, deer, sloth bears and, with luck, the Sri Lankan leopard"],
    do: ["Full-day jeep safari through forests, natural lakes and open landscapes", "Watch traditional fishing at Puttalam on the way"],
  },
  Bundala: {
    about: "Discover the coastal wilderness of Bundala National Park, a beautiful sanctuary where shimmering lagoons, golden shores, and wetlands create a paradise for wildlife. Recognized as an important habitat for migratory waterbirds, Bundala is especially famous for its spectacular flocks of flamingos and diverse bird species. Visitors can also spot crocodiles, elephants, and other fascinating wildlife while exploring the park on a scenic safari. With its peaceful landscapes and rich biodiversity, Bundala offers a memorable escape for birdwatchers, photographers, and nature enthusiasts.",
    see: ["Bundala National Park", "Lagoons, golden shores and wetlands", "Flocks of flamingos and migratory waterbirds", "Crocodiles, elephants and other wildlife"],
    do: ["Scenic safari through the park", "Birdwatching and wildlife photography"],
  },
  Kumana: {
    about: "Escape into the tranquil wilderness of Kumana National Park, a coastal sanctuary renowned for its rich birdlife and beautiful natural landscapes. Famous for the Kumana Villu, a seasonal wetland that attracts numerous resident and migratory birds, the park is a haven for birdwatchers and wildlife photographers. Explore its lagoons, mangrove forests, and open grasslands, where you may encounter elephants, crocodiles, deer, and other fascinating wildlife. With its peaceful surroundings and remarkable biodiversity, Kumana offers an authentic safari experience in the wild heart of Sri Lanka.",
    see: ["Kumana National Park", "Kumana Villu, a seasonal wetland for resident and migratory birds", "Lagoons, mangrove forests and open grasslands", "Elephants, crocodiles, deer and other wildlife"],
    do: ["Safari through the park", "Birdwatching and wildlife photography"],
  },
  "Mirissa Beach": {
    about: "Mirissa is a tropical paradise known for its golden sands, turquoise waters, and relaxed coastal atmosphere. Enjoy breathtaking sunsets, swim in the ocean when conditions are safe, or embark on a whale-watching excursion during the appropriate season. With its charming beach cafés and vibrant seaside life, Mirissa is perfect for travellers seeking relaxation and adventure.",
    see: ["Mirissa Beach", "Coconut Tree Hill", "Galle Fort, if time permits"],
    do: ["Relax on the beach and swim when the sea is suitable", "Whale-watching excursion in the appropriate season", "Drink at a beachfront café", "Sunset photographs from Coconut Tree Hill"],
    note: "Swimming depends on the sea conditions.",
  },
  "Hiriketiya Beach": {
    about: "Tucked into a beautiful horseshoe-shaped bay, Hiriketiya Beach offers a laid-back atmosphere surrounded by lush greenery and swaying palm trees. Popular for surfing, this charming beach attracts both beginners and experienced surfers. Its cosy cafés, gentle coastal charm, and scenic surroundings make it an ideal spot to unwind and enjoy Sri Lanka's southern coastline.",
    see: ["Hiriketiya Beach, in its horseshoe-shaped bay", "Palm trees and lush greenery around the bay", "Cosy beachside cafés"],
    do: ["Surfing, for beginners and experienced surfers", "Unwind at a café by the bay"],
  },
  "Nilaveli Beach": {
    about: "Located near Trincomalee on Sri Lanka's eastern coast, Nilaveli Beach is celebrated for its soft white sand, crystal-clear waters, and peaceful atmosphere. Visitors can enjoy swimming when sea conditions permit, snorkelling, and boat trips to nearby Pigeon Island Marine National Park. With its unspoilt beauty and inviting coastal scenery, Nilaveli is perfect for a relaxing tropical getaway.",
    see: ["Nilaveli Beach", "Pigeon Island Marine National Park, by boat"],
    do: ["Swim and relax on soft white sand, when sea conditions permit", "Snorkelling", "Boat trip to nearby Pigeon Island"],
    note: "Swimming depends on the sea conditions.",
  },
  "Pasikuda Beach": {
    about: "Pasikuda is famous for its beautiful crescent-shaped coastline and shallow turquoise waters that stretch far into the sea. Its calm conditions during suitable seasons make it a popular destination for swimming, kayaking, and other water activities. With soft sandy beaches and picturesque ocean views, Pasikuda offers a peaceful escape for families, couples, and beach lovers.",
    see: ["Pasikuda's crescent-shaped coastline", "Shallow turquoise waters", "Soft sandy beaches with ocean views"],
    do: ["Swimming, in suitable seasons", "Kayaking and other water activities"],
    note: "The sea is calmest during suitable seasons.",
  },
  "Bentota Beach": {
    about: "Bentota is a beautiful coastal destination where golden beaches meet the sparkling Indian Ocean. Known for its water sports, river safaris along the Bentota River, and relaxing beachfront resorts, it offers something for every traveller. Whether you're enjoying jet skiing, exploring mangrove-lined waterways, or watching the sunset over the sea, Bentota promises a memorable blend of adventure, relaxation, and tropical charm.",
    see: ["Bentota Beach", "The Bentota River and its mangrove-lined waterways", "Madu River"],
    do: ["Jet skiing and other water sports", "River safari along the Bentota River", "Swim or relax by the ocean", "Optional Madu River boat safari, if time permits", "Watch the sunset over the sea"],
  },
  "Sinharaja Rainforest": {
    about: "Explore the lush green world of Sinharaja Rainforest, a UNESCO World Heritage Site filled with towering trees, flowing streams, and extraordinary biodiversity. Home to rare endemic birds, colourful butterflies, and unique wildlife, this tropical rainforest offers an unforgettable experience for nature lovers and adventurous explorers. Wander along shaded forest trails and discover the untouched beauty of Sri Lanka's natural heritage.",
    see: ["Sinharaja Rainforest, a UNESCO World Heritage Site", "Towering trees and flowing streams", "Rare endemic birds, colourful butterflies and unique wildlife", "Waterfalls and rainforest landscapes on the way"],
    do: ["Guided forest walk among plants, colourful birds and butterflies", "Wander along shaded forest trails"],
  },
  "Horton Plains": {
    about: "Experience the breathtaking landscapes of Horton Plains National Park, where misty grasslands, cloud forests, and rolling mountain views create a magical atmosphere. Discover the famous World's End viewpoint, admire the cascading Baker's Falls, and explore scenic hiking trails surrounded by cool mountain air. This beautiful highland destination is perfect for travellers seeking adventure, tranquillity, and spectacular natural scenery.",
    see: ["Horton Plains National Park", "World's End viewpoint", "Baker's Falls", "Misty grasslands and cloud forest"],
    do: ["Early-morning excursion with a scenic walk through grasslands and misty cloud forest", "Hike the scenic trails in the cool mountain air", "Take in the views across the landscape"],
  },
  "Knuckles Mountain Range": {
    about: "Discover the rugged beauty of the Knuckles Mountain Range, where mist-covered peaks, lush forests, hidden waterfalls, and remote villages create a captivating escape. Ideal for trekking, hiking, birdwatching, and photography, this UNESCO World Heritage-listed highland region offers breathtaking panoramic views and rich biodiversity. Every trail reveals a new perspective of Sri Lanka's extraordinary landscapes, making Knuckles a memorable destination for adventure seekers and nature enthusiasts.",
    see: ["Knuckles Mountain Range, a UNESCO World Heritage-listed highland region", "Mist-covered peaks, lush forests and hidden waterfalls", "Traditional villages, streams and viewpoints"],
    do: ["Guided hike on mountain trails through mist-covered peaks, forests and waterfalls", "Trekking, birdwatching and photography"],
  },
  Kitulgala: {
    about: "Get your adrenaline pumping in Kitulgala, Sri Lanka's adventure capital, famous for its exciting white-water rafting experiences along the Kelani River. Surrounded by lush rainforests and scenic hills, this destination is perfect for adventure lovers seeking an unforgettable outdoor escape. Enjoy the thrill of navigating river rapids, explore hidden forest trails, and embrace the natural beauty of Sri Lanka's wet zone.",
    see: ["Kelani River", "Rainforest and scenic hills around Kitulgala", "Hidden forest trails"],
    do: ["White-water rafting with qualified professionals", "Explore hidden forest trails", "Optional guided rainforest walks and other nature activities"],
    note: "Rafting is subject to safety, weather and river conditions.",
  },
  "Adam's Peak": {
    about: "Embark on a memorable pilgrimage to Adam's Peak, also known as Sri Pada, a majestic mountain revered by people of different faiths. The challenging climb, traditionally undertaken at night, rewards visitors with a spectacular sunrise above the clouds and breathtaking views across the surrounding mountains. Beyond its spiritual significance, Adam's Peak offers a deeply moving experience that combines devotion, endurance, and the beauty of Sri Lanka's highlands.",
    see: ["Adam's Peak (Sri Pada), a mountain revered by people of different faiths", "Sunrise above the clouds", "Views across the surrounding mountains"],
    do: ["Night climb to Sri Pada for sunrise"],
    note: "The climb is challenging and traditionally undertaken at night.",
  },
  "Pekoe Trail": {
    about: "Wander through the heart of Sri Lanka's tea country along the Pekoe Trail, a long-distance hiking route that winds through lush tea estates, mist-covered hills, rural villages, and historic plantation communities. Each section reveals a different side of the island, from scenic mountain paths to vibrant local culture and breathtaking viewpoints. Whether you explore a single stage or several sections, the Pekoe Trail offers an authentic way to experience Sri Lanka's landscapes, heritage, and timeless tea-growing traditions.",
    see: ["Lush tea estates and mist-covered hills", "Rural villages and historic plantation communities", "Scenic mountain paths and viewpoints"],
    do: ["Hike a single stage or several sections of the long-distance trail"],
  },
  Ella: {
    about: "Explore the breathtaking highlands of Ella, where emerald-green tea plantations, misty mountains, and spectacular viewpoints create a hiker's paradise. Trek to Little Adam's Peak for panoramic views, discover the iconic Nine Arch Bridge, or challenge yourself with the climb to Ella Rock. With its refreshing mountain air and stunning scenery, Ella offers a perfect blend of adventure, relaxation, and natural beauty.",
    see: ["Little Adam's Peak", "Nine Arch Bridge", "Ella Rock", "Ravana Falls"],
    do: ["Rewarding walk to Little Adam's Peak for panoramic mountain views", "Walk along the railway tracks and photograph the Nine Arch Bridge", "Climb Ella Rock", "Optional Flying Ravana zipline", "Short nature walk around Ella"],
  },
  "Nuwara Eliya": {
    about: "Tea country and 'Little England': a highland plateau with a lake and colonial charm.",
    see: ["Ramboda Falls", "A tea plantation and factory", "Gregory Lake", "Colonial architecture and flower gardens"],
    do: ["See how Ceylon tea is grown, processed and prepared", "Enjoy a freshly brewed cup of tea", "Optional boat ride on Gregory Lake", "Explore the town"],
  },
  Haputale: {
    about: "Perched high in Sri Lanka's central highlands, Haputale is a charming hill-country destination blessed with rolling tea plantations, mist-covered mountains, and breathtaking panoramic views. Visit the famous Lipton's Seat to admire sweeping landscapes, explore lush tea estates, and discover the beauty of nearby waterfalls and peaceful villages. With its cool climate, winding mountain roads, and tranquil atmosphere, Haputale offers a refreshing retreat for travellers seeking natural beauty and authentic Sri Lankan charm.",
    see: ["Lipton's Seat", "Lush tea estates and mist-covered mountains", "Adisham Bungalow", "Bomburu Ella Waterfall, Welimada area", "Peaceful villages"],
    do: ["Drive past tea plantations, misty mountains, viewpoints and villages", "Visit the English-style country house among pines and gardens", "Scenic train ride past tea plantations, misty mountains and picturesque valleys", "Explore nearby viewpoints"],
  },
};
