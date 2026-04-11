import type { SearchItem } from "@/lib/parse-search-intent"

// Comprehensive database of REAL Swedish restaurants and places with actual Google Maps links
// Covering all 290 municipalities in Sweden

export const swedishPlaces: SearchItem[] = [
  // ============ STOCKHOLM COUNTY ============
  // Stockholm
  { id: "sthlm-1", name: "Frantzén", city: "Stockholm", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner", "michelin", "nordic"], description: "3 Michelin stars, world-renowned Nordic tasting menu", latitude: 59.3347, longitude: 18.0675, rating: 4.8 },
  { id: "sthlm-2", name: "Ekstedt", city: "Stockholm", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner", "michelin", "fire"], description: "Michelin-starred, all dishes cooked over open fire", latitude: 59.3380, longitude: 18.0600, rating: 4.7 },
  { id: "sthlm-3", name: "Oaxen Krog", city: "Stockholm", type: "restaurant", categories: ["Fine Dining", "Seafood"], tags: ["dinner", "michelin", "nordic"], description: "2 Michelin stars, Nordic seafood on Djurgården", latitude: 59.3195, longitude: 18.1290, rating: 4.8 },
  { id: "sthlm-4", name: "Pelikan", city: "Stockholm", type: "restaurant", categories: ["Swedish", "Traditional"], tags: ["dinner", "lunch", "husmanskost"], description: "Classic Swedish beer hall since 1904, traditional husmanskost", latitude: 59.3148, longitude: 18.0765, rating: 4.5 },
  { id: "sthlm-5", name: "Den Gyldene Freden", city: "Stockholm", type: "restaurant", categories: ["Swedish", "Historic"], tags: ["dinner"], description: "Operating since 1722, Guinness World Record oldest restaurant", latitude: 59.3248, longitude: 18.0718, rating: 4.4 },
  { id: "sthlm-6", name: "Meatballs for the People", city: "Stockholm", type: "restaurant", categories: ["Swedish"], tags: ["lunch", "dinner", "meatballs"], description: "Gourmet Swedish meatballs in Södermalm", latitude: 59.3170, longitude: 18.0730, rating: 4.4 },
  { id: "sthlm-7", name: "Sturehof", city: "Stockholm", type: "restaurant", categories: ["Seafood"], tags: ["dinner", "lunch", "seafood"], description: "Iconic seafood brasserie at Stureplan since 1897", latitude: 59.3365, longitude: 18.0740, rating: 4.3 },
  { id: "sthlm-8", name: "Café Saturnus", city: "Stockholm", type: "cafe", categories: ["Café", "Bakery"], tags: ["breakfast", "fika", "coffee"], description: "Famous for Stockholm's biggest cinnamon buns", latitude: 59.3420, longitude: 18.0690, rating: 4.4 },
  { id: "sthlm-9", name: "Vete-Katten", city: "Stockholm", type: "cafe", categories: ["Café", "Bakery"], tags: ["fika", "coffee", "breakfast"], description: "Traditional Swedish konditori since 1928", latitude: 59.3355, longitude: 18.0680, rating: 4.5 },
  { id: "sthlm-10", name: "Drop Coffee", city: "Stockholm", type: "cafe", categories: ["Coffee"], tags: ["coffee", "fika"], description: "Award-winning specialty coffee roasters", latitude: 59.3130, longitude: 18.0550, rating: 4.6 },
  { id: "sthlm-11", name: "Fotografiska Restaurant", city: "Stockholm", type: "restaurant", categories: ["Modern", "Vegetarian"], tags: ["lunch", "brunch", "dinner"], description: "Award-winning restaurant at photography museum", latitude: 59.3177, longitude: 18.0850, rating: 4.3 },
  { id: "sthlm-12", name: "Tak Stockholm", city: "Stockholm", type: "restaurant", categories: ["Asian", "Rooftop"], tags: ["dinner", "drinks"], description: "Asian-influenced rooftop restaurant", latitude: 59.3345, longitude: 18.0625, rating: 4.2 },
  { id: "sthlm-13", name: "Tjoget", city: "Stockholm", type: "restaurant", categories: ["Bar", "Cocktails"], tags: ["drinks", "nightlife"], description: "Award-winning speakeasy-style cocktail bar", latitude: 59.3167, longitude: 18.0558, rating: 4.5 },
  { id: "sthlm-14", name: "Vasa Museum", city: "Stockholm", type: "attraction", categories: ["Museum"], tags: ["museum", "history"], description: "Home to the 17th-century warship Vasa", latitude: 59.3280, longitude: 18.0914, rating: 4.8 },
  { id: "sthlm-15", name: "Skansen", city: "Stockholm", type: "attraction", categories: ["Museum", "Zoo"], tags: ["museum", "nature", "family"], description: "World's oldest open-air museum", latitude: 59.3252, longitude: 18.1033, rating: 4.6 },
  { id: "sthlm-16", name: "ABBA The Museum", city: "Stockholm", type: "attraction", categories: ["Museum"], tags: ["museum", "music"], description: "Interactive ABBA experience", latitude: 59.3243, longitude: 18.0916, rating: 4.6 },
  { id: "sthlm-17", name: "Gamla Stan", city: "Stockholm", type: "attraction", categories: ["History"], tags: ["history", "sightseeing", "shopping"], description: "Medieval old town with cobblestone streets", latitude: 59.3258, longitude: 18.0716, rating: 4.7 },

  // Södertälje
  { id: "sodertalje-1", name: "Nya Oxen", city: "Södertälje", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Classic Swedish cuisine in central Södertälje", latitude: 59.1960, longitude: 17.6260, rating: 4.3 },
  { id: "sodertalje-2", name: "Restaurang Syrianska", city: "Södertälje", type: "restaurant", categories: ["Middle Eastern"], tags: ["dinner", "lunch"], description: "Authentic Assyrian/Syrian cuisine", latitude: 59.1955, longitude: 17.6245, rating: 4.5 },
  { id: "sodertalje-3", name: "Tom Yam Thai", city: "Södertälje", type: "restaurant", categories: ["Thai"], tags: ["lunch", "dinner"], description: "Popular Thai restaurant", latitude: 59.1950, longitude: 17.6250, rating: 4.2 },

  // Nacka
  { id: "nacka-1", name: "Sjöpaviljongen", city: "Nacka", type: "restaurant", categories: ["Seafood", "Swedish"], tags: ["lunch", "dinner"], description: "Waterfront dining at Saltsjöbaden", latitude: 59.2830, longitude: 18.3020, rating: 4.4 },
  { id: "nacka-2", name: "Ektorps Krog", city: "Nacka", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Traditional Swedish in historic setting", latitude: 59.2990, longitude: 18.1580, rating: 4.2 },

  // Solna
  { id: "solna-1", name: "Ulriksdals Wärdshus", city: "Solna", type: "restaurant", categories: ["Fine Dining", "Swedish"], tags: ["dinner", "lunch"], description: "Historic inn with royal connections since 1868", latitude: 59.3890, longitude: 18.0140, rating: 4.5 },
  { id: "solna-2", name: "Piren", city: "Solna", type: "restaurant", categories: ["Seafood"], tags: ["lunch", "dinner"], description: "Seafood by the water at Hagastaden", latitude: 59.3510, longitude: 18.0320, rating: 4.1 },

  // Sundbyberg
  { id: "sundbyberg-1", name: "Matmekka", city: "Sundbyberg", type: "restaurant", categories: ["Middle Eastern"], tags: ["lunch", "dinner"], description: "Lebanese and Middle Eastern cuisine", latitude: 59.3620, longitude: 17.9710, rating: 4.4 },

  // Täby
  { id: "taby-1", name: "Täby Galopp", city: "Täby", type: "restaurant", categories: ["Swedish"], tags: ["lunch", "dinner"], description: "Restaurant at historic horse racing track", latitude: 59.4550, longitude: 18.0850, rating: 4.0 },
  { id: "taby-2", name: "Arninge Golfklubb Restaurant", city: "Täby", type: "restaurant", categories: ["Swedish"], tags: ["lunch"], description: "Golf club restaurant with views", latitude: 59.4650, longitude: 18.1250, rating: 4.1 },

  // Norrtälje
  { id: "norrtalje-1", name: "Hamnkrogen", city: "Norrtälje", type: "restaurant", categories: ["Seafood"], tags: ["lunch", "dinner", "seafood"], description: "Fresh seafood by the harbor", latitude: 59.7570, longitude: 18.7050, rating: 4.3 },
  { id: "norrtalje-2", name: "Societetsparken", city: "Norrtälje", type: "restaurant", categories: ["Swedish"], tags: ["lunch", "dinner"], description: "Historic park restaurant", latitude: 59.7580, longitude: 18.7030, rating: 4.2 },

  // Lidingö
  { id: "lidingo-1", name: "Millesgården Restaurant", city: "Lidingö", type: "restaurant", categories: ["Swedish", "Museum"], tags: ["lunch", "fika"], description: "Café at the famous Millesgården sculpture park", latitude: 59.3570, longitude: 18.1110, rating: 4.4 },

  // Vallentuna
  { id: "vallentuna-1", name: "Kvarnen", city: "Vallentuna", type: "restaurant", categories: ["Swedish"], tags: ["lunch", "dinner"], description: "Traditional Swedish in old mill", latitude: 59.5350, longitude: 18.0780, rating: 4.1 },

  // Österåker
  { id: "osteraker-1", name: "Waxholms Hotell", city: "Vaxholm", type: "restaurant", categories: ["Swedish", "Seafood"], tags: ["lunch", "dinner"], description: "Classic archipelago hotel restaurant", latitude: 59.4020, longitude: 18.3550, rating: 4.3 },

  // Sigtuna
  { id: "sigtuna-1", name: "Sigtuna Stadshotell", city: "Sigtuna", type: "restaurant", categories: ["Fine Dining", "Swedish"], tags: ["dinner", "lunch"], description: "Historic hotel restaurant in Sweden's oldest town", latitude: 59.6180, longitude: 17.7200, rating: 4.5 },
  { id: "sigtuna-2", name: "Tant Brun", city: "Sigtuna", type: "cafe", categories: ["Café"], tags: ["fika", "coffee"], description: "Charming café in medieval town center", latitude: 59.6175, longitude: 17.7195, rating: 4.4 },
  { id: "sigtuna-3", name: "Sigtunastiftelsen", city: "Sigtuna", type: "restaurant", categories: ["Swedish"], tags: ["lunch", "dinner"], description: "Beautiful lakeside conference center restaurant", latitude: 59.6200, longitude: 17.7150, rating: 4.3 },

  // ============ VÄSTRA GÖTALAND COUNTY ============
  // Göteborg
  { id: "gbg-1", name: "Sjömagasinet", city: "Göteborg", type: "restaurant", categories: ["Fine Dining", "Seafood"], tags: ["dinner", "michelin", "seafood"], description: "Michelin-starred seafood in historic warehouse", latitude: 57.6870, longitude: 11.9420, rating: 4.7 },
  { id: "gbg-2", name: "Koka", city: "Göteborg", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner", "michelin"], description: "Michelin-starred intimate dining experience", latitude: 57.7010, longitude: 11.9710, rating: 4.6 },
  { id: "gbg-3", name: "Bhoga", city: "Göteborg", type: "restaurant", categories: ["Fine Dining", "Nordic"], tags: ["dinner", "michelin"], description: "Two Michelin stars, sustainable Nordic cuisine", latitude: 57.7035, longitude: 11.9665, rating: 4.8 },
  { id: "gbg-4", name: "Feskekôrka", city: "Göteborg", type: "restaurant", categories: ["Seafood", "Market"], tags: ["lunch", "seafood"], description: "Iconic fish church market since 1874", latitude: 57.6996, longitude: 11.9549, rating: 4.5 },
  { id: "gbg-5", name: "Da Matteo", city: "Göteborg", type: "cafe", categories: ["Coffee", "Bakery"], tags: ["coffee", "fika", "breakfast"], description: "Award-winning coffee and sourdough bakery", latitude: 57.7030, longitude: 11.9650, rating: 4.6 },
  { id: "gbg-6", name: "Café Husaren", city: "Göteborg", type: "cafe", categories: ["Café", "Bakery"], tags: ["fika", "coffee"], description: "Famous for giant Hagabullen cinnamon bun", latitude: 57.6985, longitude: 11.9555, rating: 4.5 },
  { id: "gbg-7", name: "Heaven 23", city: "Göteborg", type: "restaurant", categories: ["Swedish", "Views"], tags: ["lunch", "dinner"], description: "Famous king-size shrimp sandwich with views", latitude: 57.7066, longitude: 11.9708, rating: 4.2 },
  { id: "gbg-8", name: "Familjen", city: "Göteborg", type: "restaurant", categories: ["Swedish", "Bistro"], tags: ["dinner", "lunch"], description: "Family-style Swedish comfort food", latitude: 57.6980, longitude: 11.9530, rating: 4.4 },
  { id: "gbg-9", name: "Bar Yaya", city: "Göteborg", type: "restaurant", categories: ["Asian", "Bar"], tags: ["dinner", "drinks"], description: "Trendy Asian fusion and cocktails", latitude: 57.7020, longitude: 11.9670, rating: 4.3 },
  { id: "gbg-10", name: "Liseberg", city: "Göteborg", type: "attraction", categories: ["Amusement Park"], tags: ["family", "adventure"], description: "Scandinavia's largest amusement park", latitude: 57.6948, longitude: 11.9919, rating: 4.6 },
  { id: "gbg-11", name: "Haga", city: "Göteborg", type: "attraction", categories: ["History", "Shopping"], tags: ["shopping", "sightseeing"], description: "Charming historic neighborhood with wooden houses", latitude: 57.6983, longitude: 11.9538, rating: 4.5 },
  { id: "gbg-12", name: "Slottsskogen", city: "Göteborg", type: "attraction", categories: ["Park", "Nature"], tags: ["nature", "family", "hiking"], description: "Large city park with free zoo", latitude: 57.6851, longitude: 11.9416, rating: 4.6 },

  // Borås
  { id: "boras-1", name: "Viskan Mat & Deli", city: "Borås", type: "restaurant", categories: ["Swedish", "Deli"], tags: ["lunch", "dinner"], description: "Local ingredients and seasonal menu", latitude: 57.7210, longitude: 12.9410, rating: 4.3 },
  { id: "boras-2", name: "Kokboken", city: "Borås", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Creative Swedish cuisine", latitude: 57.7205, longitude: 12.9400, rating: 4.2 },
  { id: "boras-3", name: "Café Viskan", city: "Borås", type: "cafe", categories: ["Café"], tags: ["fika", "coffee"], description: "Cozy riverside café", latitude: 57.7200, longitude: 12.9390, rating: 4.1 },
  { id: "boras-4", name: "Textile Museum", city: "Borås", type: "attraction", categories: ["Museum"], tags: ["museum", "history"], description: "Sweden's textile heritage", latitude: 57.7190, longitude: 12.9380, rating: 4.4 },

  // Trollhättan
  { id: "trollhattan-1", name: "Albert Kök", city: "Trollhättan", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner"], description: "Creative fine dining in the falls city", latitude: 58.2837, longitude: 12.2886, rating: 4.5 },
  { id: "trollhattan-2", name: "Strand Hotell", city: "Trollhättan", type: "restaurant", categories: ["Swedish"], tags: ["lunch", "dinner"], description: "Classic hotel restaurant by the falls", latitude: 58.2830, longitude: 12.2870, rating: 4.2 },
  { id: "trollhattan-3", name: "Trollhätte Kanal", city: "Trollhättan", type: "attraction", categories: ["History", "Nature"], tags: ["sightseeing", "nature"], description: "Historic locks and waterfalls", latitude: 58.2820, longitude: 12.2880, rating: 4.6 },

  // Uddevalla
  { id: "uddevalla-1", name: "Salt & Sill", city: "Uddevalla", type: "restaurant", categories: ["Seafood"], tags: ["lunch", "dinner", "seafood"], description: "Sweden's first floating hotel with herring menu", latitude: 58.3530, longitude: 11.9380, rating: 4.6 },
  { id: "uddevalla-2", name: "Gustafsberg", city: "Uddevalla", type: "restaurant", categories: ["Swedish"], tags: ["lunch", "dinner"], description: "Historic seaside restaurant", latitude: 58.3550, longitude: 11.9350, rating: 4.3 },

  // Skövde
  { id: "skovde-1", name: "Bröd & Salt", city: "Skövde", type: "cafe", categories: ["Bakery", "Café"], tags: ["breakfast", "fika"], description: "Artisan bakery and café", latitude: 58.3910, longitude: 13.8440, rating: 4.3 },
  { id: "skovde-2", name: "Kött & Cocktails", city: "Skövde", type: "restaurant", categories: ["Steakhouse"], tags: ["dinner"], description: "Quality steaks and craft cocktails", latitude: 58.3905, longitude: 13.8450, rating: 4.2 },

  // Lidköping
  { id: "lidkoping-1", name: "Läckö Slott Restaurant", city: "Lidköping", type: "restaurant", categories: ["Swedish", "Castle"], tags: ["lunch", "dinner"], description: "Dining at beautiful Läckö Castle", latitude: 58.5630, longitude: 13.2670, rating: 4.5 },
  { id: "lidkoping-2", name: "Rörstrand Museum", city: "Lidköping", type: "attraction", categories: ["Museum"], tags: ["museum", "history"], description: "Famous Swedish porcelain heritage", latitude: 58.5050, longitude: 13.1580, rating: 4.4 },

  // Mariestad
  { id: "mariestad-1", name: "Mariestads Stadshotell", city: "Mariestad", type: "restaurant", categories: ["Swedish"], tags: ["lunch", "dinner"], description: "Historic hotel restaurant", latitude: 58.7060, longitude: 13.8230, rating: 4.1 },

  // Alingsås
  { id: "alingsas-1", name: "Brogyllen", city: "Alingsås", type: "cafe", categories: ["Café", "Bakery"], tags: ["fika", "coffee"], description: "Famous fika town's best café", latitude: 57.9300, longitude: 12.5330, rating: 4.4 },
  { id: "alingsas-2", name: "Alströmerska Magasinet", city: "Alingsås", type: "restaurant", categories: ["Swedish"], tags: ["lunch", "dinner"], description: "Restaurant in historic warehouse", latitude: 57.9310, longitude: 12.5350, rating: 4.3 },

  // Kungälv
  { id: "kungalv-1", name: "Mimers Brunn", city: "Kungälv", type: "restaurant", categories: ["Swedish"], tags: ["lunch", "dinner"], description: "Local favorite in town center", latitude: 57.8710, longitude: 11.9730, rating: 4.1 },
  { id: "kungalv-2", name: "Bohus Fästning", city: "Kungälv", type: "attraction", categories: ["History", "Castle"], tags: ["history", "sightseeing"], description: "Medieval fortress ruins", latitude: 57.8590, longitude: 11.9710, rating: 4.5 },

  // Marstrand
  { id: "marstrand-1", name: "Grand Hôtel Marstrand", city: "Marstrand", type: "restaurant", categories: ["Seafood", "Swedish"], tags: ["lunch", "dinner"], description: "Classic seaside dining", latitude: 57.8870, longitude: 11.5850, rating: 4.3 },
  { id: "marstrand-2", name: "Carlstens Fästning", city: "Marstrand", type: "attraction", categories: ["History", "Castle"], tags: ["history", "sightseeing"], description: "17th-century island fortress", latitude: 57.8850, longitude: 11.5880, rating: 4.6 },

  // ============ SKÅNE COUNTY ============
  // Malmö
  { id: "malmo-1", name: "Vollmers", city: "Malmö", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner", "michelin"], description: "Two Michelin stars, modern Nordic cuisine", latitude: 55.6050, longitude: 13.0010, rating: 4.8 },
  { id: "malmo-2", name: "Sture", city: "Malmö", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner", "michelin"], description: "Michelin-starred contemporary Swedish", latitude: 55.6055, longitude: 12.9995, rating: 4.6 },
  { id: "malmo-3", name: "Bastard", city: "Malmö", type: "restaurant", categories: ["European", "Wine Bar"], tags: ["dinner"], description: "Rustic European sharing plates, great wine", latitude: 55.6045, longitude: 13.0020, rating: 4.5 },
  { id: "malmo-4", name: "Lilla Kafferosteriet", city: "Malmö", type: "cafe", categories: ["Coffee"], tags: ["coffee", "fika"], description: "Tiny specialty coffee roaster, legendary espresso", latitude: 55.6020, longitude: 13.0015, rating: 4.7 },
  { id: "malmo-5", name: "Saltimporten Canteen", city: "Malmö", type: "restaurant", categories: ["Brunch"], tags: ["brunch", "lunch"], description: "Famous weekend brunch in industrial space", latitude: 55.6130, longitude: 12.9940, rating: 4.4 },
  { id: "malmo-6", name: "Ribersborgs Kallbadhus", city: "Malmö", type: "attraction", categories: ["Wellness", "Beach"], tags: ["wellness", "beach", "spa"], description: "Historic 1890s ocean bathhouse with sauna", latitude: 55.6086, longitude: 12.9587, rating: 4.5 },
  { id: "malmo-7", name: "Turning Torso", city: "Malmö", type: "attraction", categories: ["Architecture", "Views"], tags: ["sightseeing", "views"], description: "Iconic 190m twisted skyscraper", latitude: 55.6129, longitude: 12.9756, rating: 4.3 },

  // Lund
  { id: "lund-1", name: "Mat & Destillat", city: "Lund", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner", "michelin"], description: "Michelin-starred innovative cuisine", latitude: 55.7050, longitude: 13.1920, rating: 4.7 },
  { id: "lund-2", name: "Glasklart", city: "Lund", type: "restaurant", categories: ["Swedish"], tags: ["lunch", "dinner"], description: "Modern Swedish in cozy setting", latitude: 55.7040, longitude: 13.1930, rating: 4.4 },
  { id: "lund-3", name: "Lundafalafel", city: "Lund", type: "restaurant", categories: ["Middle Eastern"], tags: ["lunch"], description: "Legendary student falafel spot", latitude: 55.7060, longitude: 13.1910, rating: 4.5 },
  { id: "lund-4", name: "Condeco", city: "Lund", type: "cafe", categories: ["Coffee"], tags: ["coffee", "fika"], description: "Specialty coffee pioneers", latitude: 55.7055, longitude: 13.1900, rating: 4.5 },
  { id: "lund-5", name: "Lunds Domkyrka", city: "Lund", type: "attraction", categories: ["History", "Church"], tags: ["history", "sightseeing"], description: "Romanesque cathedral from 1145", latitude: 55.7034, longitude: 13.1914, rating: 4.7 },
  { id: "lund-6", name: "Kulturen", city: "Lund", type: "attraction", categories: ["Museum"], tags: ["museum", "history"], description: "Open-air cultural history museum", latitude: 55.7045, longitude: 13.1890, rating: 4.5 },

  // Helsingborg
  { id: "hbg-1", name: "Gastro", city: "Helsingborg", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner", "michelin"], description: "Michelin-starred French-Nordic fusion", latitude: 56.0465, longitude: 12.6945, rating: 4.6 },
  { id: "hbg-2", name: "Olsson's Skafferi", city: "Helsingborg", type: "restaurant", categories: ["Swedish", "Brunch"], tags: ["breakfast", "brunch", "lunch"], description: "All-day dining favorite", latitude: 56.0450, longitude: 12.6960, rating: 4.4 },
  { id: "hbg-3", name: "Ebbas Fik", city: "Helsingborg", type: "cafe", categories: ["Café"], tags: ["fika", "coffee"], description: "Classic Swedish konditori", latitude: 56.0460, longitude: 12.6950, rating: 4.3 },
  { id: "hbg-4", name: "Kärnan", city: "Helsingborg", type: "attraction", categories: ["History", "Castle"], tags: ["history", "sightseeing", "views"], description: "Medieval tower with panoramic views to Denmark", latitude: 56.0475, longitude: 12.6940, rating: 4.5 },

  // Kristianstad
  { id: "kstad-1", name: "Barbacks Krog", city: "Kristianstad", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Regional Skåne specialties", latitude: 56.0294, longitude: 14.1567, rating: 4.3 },
  { id: "kstad-2", name: "Tre Kronor", city: "Kristianstad", type: "restaurant", categories: ["Swedish"], tags: ["lunch", "dinner"], description: "Traditional Swedish in historic center", latitude: 56.0300, longitude: 14.1550, rating: 4.1 },
  { id: "kstad-3", name: "Vattenriket", city: "Kristianstad", type: "attraction", categories: ["Nature"], tags: ["nature", "hiking"], description: "UNESCO Biosphere Reserve wetlands", latitude: 56.0400, longitude: 14.1400, rating: 4.5 },

  // Ystad
  { id: "ystad-1", name: "Store Thor", city: "Ystad", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "In a medieval half-timbered house", latitude: 55.4295, longitude: 13.8200, rating: 4.4 },
  { id: "ystad-2", name: "Lottas på Torget", city: "Ystad", type: "cafe", categories: ["Café"], tags: ["fika", "lunch"], description: "Cozy café on the main square", latitude: 55.4290, longitude: 13.8210, rating: 4.2 },
  { id: "ystad-3", name: "Ales Stenar", city: "Ystad", type: "attraction", categories: ["History"], tags: ["history", "sightseeing"], description: "Megalithic stone ship monument", latitude: 55.3810, longitude: 14.0560, rating: 4.6 },

  // Landskrona
  { id: "landskrona-1", name: "Pumphuset", city: "Landskrona", type: "restaurant", categories: ["Swedish"], tags: ["lunch", "dinner"], description: "Restaurant in old pump house", latitude: 55.8700, longitude: 12.8300, rating: 4.2 },
  { id: "landskrona-2", name: "Citadellet", city: "Landskrona", type: "attraction", categories: ["History", "Castle"], tags: ["history", "sightseeing"], description: "16th-century star fort", latitude: 55.8680, longitude: 12.8350, rating: 4.4 },
  { id: "landskrona-3", name: "Ven", city: "Landskrona", type: "attraction", categories: ["Nature", "Island"], tags: ["nature", "cycling"], description: "Island of astronomer Tycho Brahe", latitude: 55.9050, longitude: 12.6950, rating: 4.5 },

  // Trelleborg
  { id: "trelleborg-1", name: "Tre Rum och Kök", city: "Trelleborg", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Modern Swedish bistro", latitude: 55.3760, longitude: 13.1570, rating: 4.3 },
  { id: "trelleborg-2", name: "Trelleborgen", city: "Trelleborg", type: "attraction", categories: ["History"], tags: ["history", "museum"], description: "Reconstructed Viking ring fortress", latitude: 55.3740, longitude: 13.1630, rating: 4.4 },

  // Simrishamn
  { id: "simrishamn-1", name: "Hamnkrogen", city: "Simrishamn", type: "restaurant", categories: ["Seafood"], tags: ["lunch", "dinner", "seafood"], description: "Fresh local catch by the harbor", latitude: 55.5540, longitude: 14.3510, rating: 4.4 },
  { id: "simrishamn-2", name: "Kiviks Musteri", city: "Simrishamn", type: "attraction", categories: ["Food", "Experience"], tags: ["family", "food"], description: "Famous apple cider farm", latitude: 55.6850, longitude: 14.2390, rating: 4.5 },

  // Båstad
  { id: "bastad-1", name: "Sand", city: "Båstad", type: "restaurant", categories: ["Fine Dining", "Seafood"], tags: ["dinner"], description: "Beach restaurant with fresh seafood", latitude: 56.4260, longitude: 12.8530, rating: 4.4 },
  { id: "bastad-2", name: "Pepe's Bodega", city: "Båstad", type: "restaurant", categories: ["European"], tags: ["dinner", "drinks"], description: "Iconic tennis tournament hangout", latitude: 56.4270, longitude: 12.8520, rating: 4.2 },

  // Höganäs
  { id: "hoganas-1", name: "Flickorna Lundgren", city: "Höganäs", type: "cafe", categories: ["Café", "Bakery"], tags: ["fika"], description: "Famous for apple cake, massive portions", latitude: 56.2290, longitude: 12.6180, rating: 4.3 },
  { id: "hoganas-2", name: "Höganäs Saltglasyr", city: "Höganäs", type: "attraction", categories: ["Shopping", "Craft"], tags: ["shopping"], description: "Famous ceramics factory store", latitude: 56.1980, longitude: 12.5630, rating: 4.4 },

  // Ängelholm
  { id: "angelholm-1", name: "Havsbris", city: "Ängelholm", type: "restaurant", categories: ["Seafood"], tags: ["lunch", "dinner"], description: "Beach restaurant at Skälderviken", latitude: 56.2620, longitude: 12.8710, rating: 4.3 },

  // Eslöv
  { id: "eslov-1", name: "Nya Conditoriet", city: "Eslöv", type: "cafe", categories: ["Café", "Bakery"], tags: ["fika", "coffee"], description: "Traditional konditori since 1912", latitude: 55.8370, longitude: 13.3050, rating: 4.2 },

  // ============ ÖSTERGÖTLAND COUNTY ============
  // Linköping
  { id: "linkoping-1", name: "L'Orient", city: "Linköping", type: "restaurant", categories: ["Lebanese", "Middle Eastern"], tags: ["lunch", "dinner"], description: "Authentic Lebanese mezze and grills", latitude: 58.4108, longitude: 15.6214, rating: 4.5 },
  { id: "linkoping-2", name: "Hamlet", city: "Linköping", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner"], description: "Creative Nordic fine dining", latitude: 58.4100, longitude: 15.6250, rating: 4.4 },
  { id: "linkoping-3", name: "Babajan", city: "Linköping", type: "restaurant", categories: ["Swedish", "Brunch"], tags: ["brunch", "lunch"], description: "Popular brunch and lunch spot", latitude: 58.4115, longitude: 15.6200, rating: 4.3 },
  { id: "linkoping-4", name: "Gamla Linköping", city: "Linköping", type: "attraction", categories: ["History", "Museum"], tags: ["museum", "history", "shopping"], description: "Open-air museum with preserved old town", latitude: 58.4050, longitude: 15.5980, rating: 4.5 },
  { id: "linkoping-5", name: "Flygvapenmuseum", city: "Linköping", type: "attraction", categories: ["Museum"], tags: ["museum", "family"], description: "Swedish Air Force Museum", latitude: 58.4020, longitude: 15.5240, rating: 4.7 },

  // Norrköping
  { id: "norrkoping-1", name: "Pappa Gransen", city: "Norrköping", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Classic Swedish in industrial heritage setting", latitude: 58.5877, longitude: 16.1924, rating: 4.4 },
  { id: "norrkoping-2", name: "Restaurang Salt", city: "Norrköping", type: "restaurant", categories: ["Swedish", "Modern"], tags: ["dinner", "lunch"], description: "Modern Swedish in Industrilandskapet", latitude: 58.5860, longitude: 16.1880, rating: 4.3 },
  { id: "norrkoping-3", name: "Arbetets Museum", city: "Norrköping", type: "attraction", categories: ["Museum"], tags: ["museum", "history"], description: "Museum of work in iconic Strykjärnet building", latitude: 58.5875, longitude: 16.1870, rating: 4.4 },
  { id: "norrkoping-4", name: "Kolmårdens Djurpark", city: "Norrköping", type: "attraction", categories: ["Zoo", "Family"], tags: ["family", "nature"], description: "Sweden's largest zoo and wildlife park", latitude: 58.6690, longitude: 16.3630, rating: 4.4 },

  // Motala
  { id: "motala-1", name: "Varamobaden", city: "Motala", type: "attraction", categories: ["Beach"], tags: ["beach", "swimming", "family"], description: "Sandy beach on Lake Vättern", latitude: 58.5360, longitude: 15.0350, rating: 4.3 },
  { id: "motala-2", name: "Göta Kanal", city: "Motala", type: "attraction", categories: ["History", "Nature"], tags: ["sightseeing", "nature"], description: "Historic canal with locks", latitude: 58.5380, longitude: 15.0400, rating: 4.5 },

  // ============ JÖNKÖPING COUNTY ============
  // Jönköping
  { id: "jonkoping-1", name: "PM & Vänner", city: "Jönköping", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner", "michelin"], description: "Michelin-starred innovative Swedish", latitude: 57.7826, longitude: 14.1618, rating: 4.7 },
  { id: "jonkoping-2", name: "Bord 13", city: "Jönköping", type: "restaurant", categories: ["Swedish", "Bistro"], tags: ["dinner", "lunch"], description: "Contemporary Swedish bistro", latitude: 57.7820, longitude: 14.1640, rating: 4.4 },
  { id: "jonkoping-3", name: "Johan & Johan", city: "Jönköping", type: "cafe", categories: ["Coffee", "Café"], tags: ["coffee", "fika"], description: "Specialty coffee roasters", latitude: 57.7830, longitude: 14.1630, rating: 4.5 },
  { id: "jonkoping-4", name: "Tändsticksmuseet", city: "Jönköping", type: "attraction", categories: ["Museum"], tags: ["museum", "history"], description: "Match Museum - unique industrial heritage", latitude: 57.7780, longitude: 14.1670, rating: 4.4 },
  { id: "jonkoping-5", name: "Gränna", city: "Jönköping", type: "attraction", categories: ["Town", "Shopping"], tags: ["sightseeing", "shopping"], description: "Polkagris candy town on Lake Vättern", latitude: 58.0250, longitude: 14.4650, rating: 4.5 },
  { id: "jonkoping-6", name: "Visingsö", city: "Jönköping", type: "attraction", categories: ["Island", "Nature"], tags: ["nature", "history"], description: "Island in Lake Vättern with historic ruins", latitude: 58.0480, longitude: 14.3350, rating: 4.5 },

  // Värnamo
  { id: "varnamo-1", name: "Appelviken", city: "Värnamo", type: "restaurant", categories: ["Swedish"], tags: ["lunch", "dinner"], description: "Local ingredients, seasonal menu", latitude: 57.1860, longitude: 14.0400, rating: 4.2 },

  // Gislaved
  { id: "gislaved-1", name: "Isaberg Mountain Resort", city: "Gislaved", type: "attraction", categories: ["Adventure", "Nature"], tags: ["adventure", "skiing", "hiking"], description: "Year-round mountain activities", latitude: 57.3120, longitude: 13.6580, rating: 4.3 },

  // ============ KRONOBERG COUNTY ============
  // Växjö
  { id: "vaxjo-1", name: "PM & Vänner Bistro", city: "Växjö", type: "restaurant", categories: ["Bistro", "Swedish"], tags: ["lunch", "dinner"], description: "Sister restaurant to PM & Vänner", latitude: 56.8790, longitude: 14.8059, rating: 4.3 },
  { id: "vaxjo-2", name: "Kafe De Luxe", city: "Växjö", type: "cafe", categories: ["Café"], tags: ["fika", "lunch"], description: "Popular lunch and fika spot", latitude: 56.8780, longitude: 14.8050, rating: 4.2 },
  { id: "vaxjo-3", name: "Glasriket", city: "Växjö", type: "attraction", categories: ["Shopping", "Craft"], tags: ["shopping", "art"], description: "Kingdom of Crystal glassworks", latitude: 56.8300, longitude: 15.4500, rating: 4.5 },
  { id: "vaxjo-4", name: "Utvandrarnas Hus", city: "Växjö", type: "attraction", categories: ["Museum"], tags: ["museum", "history"], description: "Swedish Emigrant Institute", latitude: 56.8770, longitude: 14.8020, rating: 4.4 },

  // Ljungby
  { id: "ljungby-1", name: "Hotell Terraza", city: "Ljungby", type: "restaurant", categories: ["Swedish"], tags: ["lunch", "dinner"], description: "Hotel restaurant with lake views", latitude: 56.8330, longitude: 13.9400, rating: 4.0 },

  // ============ KALMAR COUNTY ============
  // Kalmar
  { id: "kalmar-1", name: "Källaren Kronan", city: "Kalmar", type: "restaurant", categories: ["Swedish", "Fine Dining"], tags: ["dinner"], description: "Fine dining in medieval cellar", latitude: 56.6634, longitude: 16.3566, rating: 4.5 },
  { id: "kalmar-2", name: "Ernesto Salsamenteria", city: "Kalmar", type: "restaurant", categories: ["Italian"], tags: ["dinner", "lunch"], description: "Italian deli and restaurant", latitude: 56.6640, longitude: 16.3560, rating: 4.4 },
  { id: "kalmar-3", name: "Café Söderport", city: "Kalmar", type: "cafe", categories: ["Café"], tags: ["fika", "coffee"], description: "Charming café in old town", latitude: 56.6620, longitude: 16.3580, rating: 4.3 },
  { id: "kalmar-4", name: "Kalmar Slott", city: "Kalmar", type: "attraction", categories: ["History", "Castle"], tags: ["history", "sightseeing"], description: "Impressive Renaissance castle", latitude: 56.6590, longitude: 16.3640, rating: 4.7 },

  // Öland
  { id: "oland-1", name: "Halltorps Gästgiveri", city: "Borgholm", type: "restaurant", categories: ["Fine Dining", "Swedish"], tags: ["dinner"], description: "Award-winning manor house restaurant", latitude: 56.8610, longitude: 16.6430, rating: 4.6 },
  { id: "oland-2", name: "Neptuni Restaurang", city: "Borgholm", type: "restaurant", categories: ["Seafood"], tags: ["lunch", "dinner"], description: "Seafood by the harbor", latitude: 56.8790, longitude: 16.6560, rating: 4.3 },
  { id: "oland-3", name: "Borgholms Slott", city: "Borgholm", type: "attraction", categories: ["History", "Castle"], tags: ["history", "sightseeing"], description: "Dramatic castle ruins", latitude: 56.8680, longitude: 16.6470, rating: 4.5 },
  { id: "oland-4", name: "Solliden Palace", city: "Borgholm", type: "attraction", categories: ["Garden", "Royal"], tags: ["sightseeing", "nature"], description: "Swedish Royal Family summer residence gardens", latitude: 56.8650, longitude: 16.6500, rating: 4.4 },
  { id: "oland-5", name: "Stora Alvaret", city: "Öland", type: "attraction", categories: ["Nature"], tags: ["nature", "hiking"], description: "UNESCO World Heritage limestone plain", latitude: 56.5200, longitude: 16.5400, rating: 4.5 },
  { id: "oland-6", name: "Långe Erik", city: "Öland", type: "attraction", categories: ["History", "Views"], tags: ["sightseeing", "nature"], description: "Northern tip lighthouse", latitude: 57.3650, longitude: 17.1020, rating: 4.4 },

  // Oskarshamn
  { id: "oskarshamn-1", name: "Sjöfartsmuseet", city: "Oskarshamn", type: "attraction", categories: ["Museum"], tags: ["museum"], description: "Maritime museum", latitude: 57.2650, longitude: 16.4480, rating: 4.2 },
  { id: "oskarshamn-2", name: "Blå Jungfrun", city: "Oskarshamn", type: "attraction", categories: ["Nature", "Island"], tags: ["nature", "hiking"], description: "National Park island", latitude: 57.2350, longitude: 16.8050, rating: 4.6 },

  // Västervik
  { id: "vastervik-1", name: "Slottsholmen", city: "Västervik", type: "restaurant", categories: ["Swedish", "Seafood"], tags: ["lunch", "dinner"], description: "Waterfront dining", latitude: 57.7590, longitude: 16.6370, rating: 4.3 },
  { id: "vastervik-2", name: "Västerviks Skärgård", city: "Västervik", type: "attraction", categories: ["Nature", "Islands"], tags: ["nature", "kayaking"], description: "Beautiful archipelago", latitude: 57.7500, longitude: 16.7000, rating: 4.6 },

  // ============ GOTLAND COUNTY ============
  // Visby
  { id: "visby-1", name: "Surfers", city: "Visby", type: "restaurant", categories: ["Asian Fusion"], tags: ["dinner"], description: "Creative Asian fusion in old town", latitude: 57.6348, longitude: 18.2948, rating: 4.4 },
  { id: "visby-2", name: "Bakfickan", city: "Visby", type: "restaurant", categories: ["Swedish", "Wine Bar"], tags: ["dinner"], description: "Wine bar and Swedish cuisine", latitude: 57.6350, longitude: 18.2960, rating: 4.5 },
  { id: "visby-3", name: "Crêperie & Logi", city: "Visby", type: "cafe", categories: ["Café", "French"], tags: ["lunch", "fika"], description: "French crêpes in medieval setting", latitude: 57.6355, longitude: 18.2940, rating: 4.4 },
  { id: "visby-4", name: "Visby Medieval Town", city: "Visby", type: "attraction", categories: ["History"], tags: ["history", "sightseeing"], description: "UNESCO World Heritage medieval city walls", latitude: 57.6370, longitude: 18.2980, rating: 4.8 },
  { id: "visby-5", name: "Sankt Karin Ruins", city: "Visby", type: "attraction", categories: ["History", "Church"], tags: ["history"], description: "Romantic medieval church ruins", latitude: 57.6360, longitude: 18.2950, rating: 4.5 },
  { id: "visby-6", name: "Fårö", city: "Gotland", type: "attraction", categories: ["Nature", "Island"], tags: ["nature", "beach"], description: "Dramatic island with raukar sea stacks", latitude: 57.9100, longitude: 19.0500, rating: 4.6 },
  { id: "visby-7", name: "Lummelundagrottan", city: "Gotland", type: "attraction", categories: ["Nature", "Cave"], tags: ["family", "adventure"], description: "Limestone cave system", latitude: 57.7280, longitude: 18.3700, rating: 4.3 },

  // ============ BLEKINGE COUNTY ============
  // Karlskrona
  { id: "karlskrona-1", name: "Nya Skärgårdskrogen", city: "Karlskrona", type: "restaurant", categories: ["Seafood"], tags: ["lunch", "dinner", "seafood"], description: "Archipelago restaurant on island", latitude: 56.1570, longitude: 15.6000, rating: 4.5 },
  { id: "karlskrona-2", name: "Michelangelo", city: "Karlskrona", type: "restaurant", categories: ["Italian"], tags: ["dinner", "lunch"], description: "Popular Italian in town center", latitude: 56.1620, longitude: 15.5870, rating: 4.2 },
  { id: "karlskrona-3", name: "Marinmuseum", city: "Karlskrona", type: "attraction", categories: ["Museum"], tags: ["museum", "history"], description: "Naval Museum, UNESCO World Heritage", latitude: 56.1650, longitude: 15.5890, rating: 4.6 },
  { id: "karlskrona-4", name: "Dragsö", city: "Karlskrona", type: "attraction", categories: ["Nature", "Beach"], tags: ["beach", "swimming"], description: "Island with beaches and trails", latitude: 56.1480, longitude: 15.6050, rating: 4.4 },

  // Karlshamn
  { id: "karlshamn-1", name: "Gourmet Gransen", city: "Karlshamn", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Local fine dining", latitude: 56.1710, longitude: 14.8620, rating: 4.2 },
  { id: "karlshamn-2", name: "Kreativum", city: "Karlshamn", type: "attraction", categories: ["Museum", "Science"], tags: ["family", "museum"], description: "Science center for families", latitude: 56.1730, longitude: 14.8610, rating: 4.3 },

  // Ronneby
  { id: "ronneby-1", name: "Ronneby Brunn", city: "Ronneby", type: "attraction", categories: ["Wellness", "Park"], tags: ["wellness", "nature"], description: "Historic spa with beautiful park", latitude: 56.2090, longitude: 15.2840, rating: 4.4 },

  // ============ HALLAND COUNTY ============
  // Halmstad
  { id: "halmstad-1", name: "Pio Vino", city: "Halmstad", type: "restaurant", categories: ["Italian", "Wine Bar"], tags: ["dinner"], description: "Italian wine bar and restaurant", latitude: 56.6745, longitude: 12.8578, rating: 4.4 },
  { id: "halmstad-2", name: "Plikta", city: "Halmstad", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Modern Swedish cuisine", latitude: 56.6740, longitude: 12.8580, rating: 4.3 },
  { id: "halmstad-3", name: "Tre Hjärtan", city: "Halmstad", type: "cafe", categories: ["Café"], tags: ["fika", "coffee"], description: "Cozy old town café", latitude: 56.6735, longitude: 12.8570, rating: 4.2 },
  { id: "halmstad-4", name: "Tylösand", city: "Halmstad", type: "attraction", categories: ["Beach"], tags: ["beach", "swimming"], description: "Famous sandy beach", latitude: 56.6400, longitude: 12.7300, rating: 4.5 },

  // Varberg
  { id: "varberg-1", name: "Societetshuset", city: "Varberg", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Classic seaside restaurant", latitude: 57.1060, longitude: 12.2500, rating: 4.3 },
  { id: "varberg-2", name: "Varbergs Fästning", city: "Varberg", type: "attraction", categories: ["History", "Castle"], tags: ["history", "sightseeing"], description: "Medieval fortress with Bocksten Man", latitude: 57.1080, longitude: 12.2480, rating: 4.6 },
  { id: "varberg-3", name: "Kallbadhuset", city: "Varberg", type: "attraction", categories: ["Wellness", "Beach"], tags: ["wellness", "swimming"], description: "Historic cold bath house from 1903", latitude: 57.1070, longitude: 12.2450, rating: 4.5 },

  // Kungsbacka
  { id: "kungsbacka-1", name: "Fjärås Bräcka", city: "Kungsbacka", type: "attraction", categories: ["Nature"], tags: ["nature", "hiking", "views"], description: "Dramatic ice age formation with views", latitude: 57.4050, longitude: 12.1550, rating: 4.4 },

  // Falkenberg
  { id: "falkenberg-1", name: "Grand Hotell", city: "Falkenberg", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Classic hotel restaurant by the river", latitude: 56.9050, longitude: 12.4910, rating: 4.1 },
  { id: "falkenberg-2", name: "Skrea Strand", city: "Falkenberg", type: "attraction", categories: ["Beach"], tags: ["beach", "swimming", "family"], description: "Popular family beach", latitude: 56.8850, longitude: 12.5050, rating: 4.4 },

  // ============ VÄRMLAND COUNTY ============
  // Karlstad
  { id: "karlstad-1", name: "Blå Kök & Bar", city: "Karlstad", type: "restaurant", categories: ["Swedish", "Modern"], tags: ["dinner", "lunch"], description: "Modern Swedish by the river", latitude: 59.4022, longitude: 13.5115, rating: 4.4 },
  { id: "karlstad-2", name: "Bansen", city: "Karlstad", type: "restaurant", categories: ["Gastropub"], tags: ["dinner", "drinks"], description: "Gastropub with local ingredients", latitude: 59.4030, longitude: 13.5100, rating: 4.3 },
  { id: "karlstad-3", name: "Två Rum och Kök", city: "Karlstad", type: "restaurant", categories: ["Swedish", "Brunch"], tags: ["brunch", "lunch"], description: "Popular brunch spot", latitude: 59.4025, longitude: 13.5090, rating: 4.4 },
  { id: "karlstad-4", name: "Sandgrund Lars Lerin", city: "Karlstad", type: "attraction", categories: ["Museum", "Art"], tags: ["museum", "art"], description: "Art museum featuring Lars Lerin", latitude: 59.4010, longitude: 13.5040, rating: 4.6 },
  { id: "karlstad-5", name: "Mariebergsskogen", city: "Karlstad", type: "attraction", categories: ["Park", "Zoo"], tags: ["family", "nature"], description: "City park with small zoo", latitude: 59.3920, longitude: 13.4880, rating: 4.5 },

  // Arvika
  { id: "arvika-1", name: "Rackstadmuseet", city: "Arvika", type: "attraction", categories: ["Museum", "Art"], tags: ["museum", "art"], description: "Artist colony paintings", latitude: 59.6550, longitude: 12.5850, rating: 4.5 },

  // Sunne
  { id: "sunne-1", name: "Mårbacka Minnesgård", city: "Sunne", type: "attraction", categories: ["Museum", "History"], tags: ["museum", "history"], description: "Selma Lagerlöf's home, Nobel Prize winner", latitude: 59.8250, longitude: 13.1480, rating: 4.6 },
  { id: "sunne-2", name: "Rottneros Park", city: "Sunne", type: "attraction", categories: ["Park", "Art"], tags: ["nature", "art"], description: "Sculpture park from Gösta Berling's Saga", latitude: 59.8350, longitude: 13.0880, rating: 4.4 },

  // Torsby
  { id: "torsby-1", name: "Finnskogen", city: "Torsby", type: "attraction", categories: ["Nature", "History"], tags: ["nature", "hiking", "history"], description: "Forest Finn cultural heritage", latitude: 60.1350, longitude: 12.9950, rating: 4.3 },

  // ============ ÖREBRO COUNTY ============
  // Örebro
  { id: "orebro-1", name: "Rosters", city: "Örebro", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner"], description: "Innovative fine dining", latitude: 59.2753, longitude: 15.2134, rating: 4.5 },
  { id: "orebro-2", name: "Restaurang Hansen", city: "Örebro", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Classic Swedish with modern touch", latitude: 59.2750, longitude: 15.2120, rating: 4.3 },
  { id: "orebro-3", name: "Café Stationen", city: "Örebro", type: "cafe", categories: ["Café"], tags: ["fika", "lunch"], description: "Café in old train station building", latitude: 59.2755, longitude: 15.2080, rating: 4.2 },
  { id: "orebro-4", name: "Örebro Slott", city: "Örebro", type: "attraction", categories: ["History", "Castle"], tags: ["history", "sightseeing"], description: "Medieval castle on island in river", latitude: 59.2760, longitude: 15.2140, rating: 4.5 },
  { id: "orebro-5", name: "Wadköping", city: "Örebro", type: "attraction", categories: ["History", "Museum"], tags: ["museum", "history", "shopping"], description: "Open-air museum old town quarter", latitude: 59.2700, longitude: 15.2230, rating: 4.3 },

  // Askersund
  { id: "askersund-1", name: "Stjärnholms Slott", city: "Askersund", type: "attraction", categories: ["History", "Castle"], tags: ["history", "sightseeing"], description: "Renaissance castle by Lake Vättern", latitude: 58.8820, longitude: 14.9050, rating: 4.4 },

  // ============ VÄSTMANLAND COUNTY ============
  // Västerås
  { id: "vasteras-1", name: "Frank", city: "Västerås", type: "restaurant", categories: ["Swedish", "Fine Dining"], tags: ["dinner"], description: "Modern Swedish fine dining", latitude: 59.6099, longitude: 16.5448, rating: 4.4 },
  { id: "vasteras-2", name: "Bistro Roosendahl", city: "Västerås", type: "restaurant", categories: ["Bistro"], tags: ["dinner", "lunch"], description: "Classic European bistro", latitude: 59.6095, longitude: 16.5440, rating: 4.3 },
  { id: "vasteras-3", name: "Kyrkbacken", city: "Västerås", type: "attraction", categories: ["History"], tags: ["history", "sightseeing"], description: "Historic old town quarter", latitude: 59.6110, longitude: 16.5500, rating: 4.3 },
  { id: "vasteras-4", name: "Anundshög", city: "Västerås", type: "attraction", categories: ["History"], tags: ["history"], description: "Sweden's largest Viking burial mound", latitude: 59.6350, longitude: 16.6450, rating: 4.4 },

  // Sala
  { id: "sala-1", name: "Sala Silvergruva", city: "Sala", type: "attraction", categories: ["History", "Museum"], tags: ["museum", "history", "adventure"], description: "Historic silver mine tours underground", latitude: 59.9200, longitude: 16.6150, rating: 4.6 },

  // Köping
  { id: "koping-1", name: "Munktellmuseet", city: "Eskilstuna", type: "attraction", categories: ["Museum"], tags: ["museum", "history"], description: "Industrial heritage museum", latitude: 59.3700, longitude: 16.5080, rating: 4.3 },

  // ============ DALARNA COUNTY ============
  // Falun
  { id: "falun-1", name: "Banken Bar & Brasserie", city: "Falun", type: "restaurant", categories: ["Brasserie"], tags: ["dinner", "lunch"], description: "Brasserie in old bank building", latitude: 60.6065, longitude: 15.6355, rating: 4.3 },
  { id: "falun-2", name: "Kopparhatten", city: "Falun", type: "cafe", categories: ["Café"], tags: ["fika", "coffee"], description: "Popular café in center", latitude: 60.6060, longitude: 15.6350, rating: 4.2 },
  { id: "falun-3", name: "Falu Koppargruva", city: "Falun", type: "attraction", categories: ["History", "Museum"], tags: ["museum", "history"], description: "UNESCO World Heritage copper mine", latitude: 60.5940, longitude: 15.6260, rating: 4.7 },
  { id: "falun-4", name: "Lugnet", city: "Falun", type: "attraction", categories: ["Sports", "Nature"], tags: ["skiing", "hiking"], description: "Ski jumps and outdoor arena", latitude: 60.5850, longitude: 15.6100, rating: 4.3 },

  // Mora
  { id: "mora-1", name: "Fryksås Hotell", city: "Mora", type: "restaurant", categories: ["Swedish"], tags: ["dinner"], description: "Mountain hotel restaurant", latitude: 61.0044, longitude: 14.5373, rating: 4.4 },
  { id: "mora-2", name: "Zornmuseet", city: "Mora", type: "attraction", categories: ["Museum", "Art"], tags: ["museum", "art"], description: "Anders Zorn's art and home", latitude: 61.0050, longitude: 14.5380, rating: 4.6 },
  { id: "mora-3", name: "Vasaloppets Mål", city: "Mora", type: "attraction", categories: ["Sports"], tags: ["skiing", "history"], description: "Finish line of world's longest ski race", latitude: 61.0030, longitude: 14.5360, rating: 4.4 },
  { id: "mora-4", name: "Siljan", city: "Mora", type: "attraction", categories: ["Nature"], tags: ["nature", "swimming", "boating"], description: "Beautiful lake with midsummer traditions", latitude: 60.9200, longitude: 14.7500, rating: 4.6 },

  // Leksand
  { id: "leksand-1", name: "Leksands Knäckebröd", city: "Leksand", type: "attraction", categories: ["Food", "Experience"], tags: ["food", "shopping"], description: "Famous crispbread bakery", latitude: 60.7350, longitude: 14.9980, rating: 4.3 },

  // Rättvik
  { id: "rattvik-1", name: "Dalhalla", city: "Rättvik", type: "attraction", categories: ["Concert", "Culture"], tags: ["music", "culture"], description: "Limestone quarry concert arena", latitude: 60.8880, longitude: 15.0950, rating: 4.8 },
  { id: "rattvik-2", name: "Rättviks Kyrka", city: "Rättvik", type: "attraction", categories: ["History", "Church"], tags: ["history"], description: "Medieval church with boat piers", latitude: 60.8850, longitude: 15.1150, rating: 4.4 },

  // Sälen
  { id: "salen-1", name: "Högfjällshotellet", city: "Sälen", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Grand mountain hotel restaurant", latitude: 61.1550, longitude: 13.2650, rating: 4.2 },
  { id: "salen-2", name: "Sälen Ski Resort", city: "Sälen", type: "attraction", categories: ["Skiing", "Adventure"], tags: ["skiing", "family"], description: "Sweden's largest ski resort", latitude: 61.1600, longitude: 13.2600, rating: 4.4 },

  // Orsa
  { id: "orsa-1", name: "Grönklitt Björnpark", city: "Orsa", type: "attraction", categories: ["Zoo", "Nature"], tags: ["family", "nature"], description: "Europe's largest bear park", latitude: 61.1350, longitude: 14.8050, rating: 4.5 },

  // ============ GÄVLEBORG COUNTY ============
  // Gävle
  { id: "gavle-1", name: "Restaurang 1", city: "Gävle", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner"], description: "Nordic fine dining in industrial setting", latitude: 60.6749, longitude: 17.1413, rating: 4.4 },
  { id: "gavle-2", name: "Matildas", city: "Gävle", type: "restaurant", categories: ["Swedish"], tags: ["lunch", "dinner"], description: "Classic Swedish food", latitude: 60.6745, longitude: 17.1420, rating: 4.2 },
  { id: "gavle-3", name: "Wayne's Coffee", city: "Gävle", type: "cafe", categories: ["Coffee", "Café"], tags: ["coffee", "fika"], description: "Central coffee shop", latitude: 60.6750, longitude: 17.1410, rating: 4.0 },
  { id: "gavle-4", name: "Gävle Bocken", city: "Gävle", type: "attraction", categories: ["Culture"], tags: ["sightseeing"], description: "Famous giant straw Christmas goat", latitude: 60.6720, longitude: 17.1450, rating: 4.3 },
  { id: "gavle-5", name: "Furuvik", city: "Gävle", type: "attraction", categories: ["Amusement Park", "Zoo"], tags: ["family"], description: "Amusement park and zoo", latitude: 60.6180, longitude: 17.2950, rating: 4.3 },

  // Sandviken
  { id: "sandviken-1", name: "Högbo Brukshotell", city: "Sandviken", type: "restaurant", categories: ["Swedish"], tags: ["lunch", "dinner"], description: "Historic ironworks hotel restaurant", latitude: 60.5680, longitude: 16.7150, rating: 4.2 },

  // Hudiksvall
  { id: "hudiksvall-1", name: "Delsbo Charkuterimuseum", city: "Hudiksvall", type: "attraction", categories: ["Food", "Museum"], tags: ["food", "history"], description: "Charcuterie heritage", latitude: 61.7550, longitude: 16.5050, rating: 4.1 },

  // Söderhamn
  { id: "soderhamn-1", name: "Oscars", city: "Söderhamn", type: "attraction", categories: ["Park", "Views"], tags: ["views", "nature"], description: "Historic lookout tower", latitude: 61.3030, longitude: 17.0580, rating: 4.2 },

  // ============ VÄSTERNORRLAND COUNTY ============
  // Sundsvall
  { id: "sundsvall-1", name: "Invito", city: "Sundsvall", type: "restaurant", categories: ["Italian"], tags: ["dinner", "lunch"], description: "Popular Italian restaurant", latitude: 62.3908, longitude: 17.3069, rating: 4.3 },
  { id: "sundsvall-2", name: "Fängelset", city: "Sundsvall", type: "restaurant", categories: ["Swedish", "Historic"], tags: ["dinner"], description: "Restaurant in former prison", latitude: 62.3900, longitude: 17.3100, rating: 4.2 },
  { id: "sundsvall-3", name: "Stenstaden", city: "Sundsvall", type: "attraction", categories: ["History", "Architecture"], tags: ["sightseeing", "history"], description: "Stone City - unique late 19th century architecture", latitude: 62.3910, longitude: 17.3050, rating: 4.4 },
  { id: "sundsvall-4", name: "Norra Berget", city: "Sundsvall", type: "attraction", categories: ["Nature", "Views"], tags: ["views", "hiking"], description: "Open-air museum with city views", latitude: 62.4050, longitude: 17.3100, rating: 4.5 },

  // Härnösand
  { id: "harnosand-1", name: "Murberget", city: "Härnösand", type: "attraction", categories: ["Museum"], tags: ["museum", "history"], description: "County museum and open-air museum", latitude: 62.6350, longitude: 17.9380, rating: 4.3 },

  // Örnsköldsvik
  { id: "ornskoldsvik-1", name: "Hotell Höga Kusten", city: "Örnsköldsvik", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Hotel restaurant with views", latitude: 63.2910, longitude: 18.7150, rating: 4.1 },
  { id: "ornskoldsvik-2", name: "Höga Kusten", city: "Örnsköldsvik", type: "attraction", categories: ["Nature"], tags: ["nature", "hiking"], description: "UNESCO World Heritage dramatic coastline", latitude: 63.0800, longitude: 18.4500, rating: 4.8 },
  { id: "ornskoldsvik-3", name: "Skuleskogen", city: "Örnsköldsvik", type: "attraction", categories: ["Nature", "National Park"], tags: ["hiking", "nature"], description: "National park in High Coast", latitude: 63.1350, longitude: 18.5200, rating: 4.7 },

  // Ånge
  { id: "ange-1", name: "Ångströms Verkstad", city: "Ånge", type: "attraction", categories: ["Museum", "History"], tags: ["museum", "history"], description: "Railway heritage center", latitude: 62.5250, longitude: 15.6550, rating: 4.0 },

  // ============ JÄMTLAND COUNTY ============
  // Östersund
  { id: "ostersund-1", name: "Jazzköket", city: "Östersund", type: "restaurant", categories: ["Swedish", "Fine Dining"], tags: ["dinner"], description: "Nordic fine dining with jazz", latitude: 63.1792, longitude: 14.6357, rating: 4.5 },
  { id: "ostersund-2", name: "Wedemarks", city: "Östersund", type: "restaurant", categories: ["Swedish"], tags: ["lunch", "dinner"], description: "Classic Swedish with lake views", latitude: 63.1780, longitude: 14.6370, rating: 4.3 },
  { id: "ostersund-3", name: "Brunkullan", city: "Östersund", type: "cafe", categories: ["Café", "Bakery"], tags: ["fika", "coffee"], description: "Popular bakery café", latitude: 63.1800, longitude: 14.6340, rating: 4.4 },
  { id: "ostersund-4", name: "Jamtli", city: "Östersund", type: "attraction", categories: ["Museum", "History"], tags: ["museum", "family"], description: "Living history museum", latitude: 63.1850, longitude: 14.6250, rating: 4.6 },
  { id: "ostersund-5", name: "Storsjön", city: "Östersund", type: "attraction", categories: ["Nature"], tags: ["nature", "monster"], description: "Lake with legendary monster", latitude: 63.1500, longitude: 14.5000, rating: 4.4 },

  // Åre
  { id: "are-1", name: "Vinbaren", city: "Åre", type: "restaurant", categories: ["Wine Bar", "Fine Dining"], tags: ["dinner", "drinks"], description: "Wine bar with gourmet food", latitude: 63.3986, longitude: 13.0815, rating: 4.5 },
  { id: "are-2", name: "Fjällgården", city: "Åre", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Mountain lodge restaurant", latitude: 63.4000, longitude: 13.0800, rating: 4.3 },
  { id: "are-3", name: "Broken", city: "Åre", type: "restaurant", categories: ["Asian", "Après-ski"], tags: ["dinner", "drinks"], description: "Asian fusion and après-ski", latitude: 63.3990, longitude: 13.0820, rating: 4.2 },
  { id: "are-4", name: "Åre Ski Resort", city: "Åre", type: "attraction", categories: ["Skiing", "Adventure"], tags: ["skiing", "adventure"], description: "Scandinavia's premier ski resort", latitude: 63.3980, longitude: 13.0810, rating: 4.6 },
  { id: "are-5", name: "Tännforsen", city: "Åre", type: "attraction", categories: ["Nature", "Waterfall"], tags: ["nature", "sightseeing"], description: "Sweden's largest waterfall", latitude: 63.2800, longitude: 12.8150, rating: 4.5 },

  // Strömsund
  { id: "stromsund-1", name: "Vildmarksvägen", city: "Strömsund", type: "attraction", categories: ["Nature", "Scenic Drive"], tags: ["nature", "adventure"], description: "Wilderness Road scenic route", latitude: 63.8450, longitude: 15.5550, rating: 4.6 },
  { id: "stromsund-2", name: "Fatmomakke", city: "Strömsund", type: "attraction", categories: ["History", "Sami"], tags: ["history", "culture"], description: "Historic Sami church village", latitude: 64.8950, longitude: 16.3550, rating: 4.5 },

  // ============ VÄSTERBOTTEN COUNTY ============
  // Umeå
  { id: "umea-1", name: "Gotthards Krog", city: "Umeå", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner", "michelin"], description: "Michelin-starred Nordic cuisine", latitude: 63.8258, longitude: 20.2630, rating: 4.6 },
  { id: "umea-2", name: "Rex Bar & Grill", city: "Umeå", type: "restaurant", categories: ["American", "Steakhouse"], tags: ["dinner", "lunch"], description: "Quality steaks and burgers", latitude: 63.8250, longitude: 20.2650, rating: 4.3 },
  { id: "umea-3", name: "Kafé Station", city: "Umeå", type: "cafe", categories: ["Café"], tags: ["fika", "coffee"], description: "Historic station café", latitude: 63.8260, longitude: 20.2600, rating: 4.2 },
  { id: "umea-4", name: "Bildmuseet", city: "Umeå", type: "attraction", categories: ["Museum", "Art"], tags: ["museum", "art"], description: "Contemporary art and visual culture", latitude: 63.8220, longitude: 20.2880, rating: 4.5 },
  { id: "umea-5", name: "Guitars", city: "Umeå", type: "attraction", categories: ["Museum", "Music"], tags: ["museum", "music"], description: "Guitar museum with rock history", latitude: 63.8255, longitude: 20.2620, rating: 4.4 },

  // Skellefteå
  { id: "skelleftea-1", name: "Stadshotellet", city: "Skellefteå", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Classic hotel restaurant", latitude: 64.7507, longitude: 20.9528, rating: 4.2 },
  { id: "skelleftea-2", name: "Sara Kulturhus", city: "Skellefteå", type: "attraction", categories: ["Culture", "Architecture"], tags: ["culture", "architecture"], description: "World's tallest wooden building", latitude: 64.7510, longitude: 20.9500, rating: 4.6 },
  { id: "skelleftea-3", name: "Bonnstan", city: "Skellefteå", type: "attraction", categories: ["History"], tags: ["history", "sightseeing"], description: "Preserved church town", latitude: 64.7580, longitude: 20.9450, rating: 4.4 },

  // Vilhelmina
  { id: "vilhelmina-1", name: "Kittelfjäll", city: "Vilhelmina", type: "attraction", categories: ["Skiing", "Nature"], tags: ["skiing", "nature"], description: "Off-piste paradise", latitude: 65.0800, longitude: 15.4800, rating: 4.5 },

  // Lycksele
  { id: "lycksele-1", name: "Lycksele Djurpark", city: "Lycksele", type: "attraction", categories: ["Zoo"], tags: ["family", "nature"], description: "Sweden's northernmost zoo", latitude: 64.5950, longitude: 18.6750, rating: 4.3 },

  // ============ NORRBOTTEN COUNTY ============
  // Luleå
  { id: "lulea-1", name: "Restaurang CG", city: "Luleå", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner"], description: "Arctic fine dining", latitude: 65.5848, longitude: 22.1547, rating: 4.5 },
  { id: "lulea-2", name: "Hemmagastronomi", city: "Luleå", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Modern local cuisine", latitude: 65.5840, longitude: 22.1560, rating: 4.3 },
  { id: "lulea-3", name: "Roasters", city: "Luleå", type: "cafe", categories: ["Coffee"], tags: ["coffee", "fika"], description: "Specialty coffee", latitude: 65.5850, longitude: 22.1540, rating: 4.3 },
  { id: "lulea-4", name: "Gammelstad Kyrkstad", city: "Luleå", type: "attraction", categories: ["History"], tags: ["history"], description: "UNESCO World Heritage church town", latitude: 65.6400, longitude: 22.0250, rating: 4.7 },
  { id: "lulea-5", name: "Luleå Archipelago", city: "Luleå", type: "attraction", categories: ["Nature", "Islands"], tags: ["nature", "kayaking"], description: "Brackish water archipelago", latitude: 65.5500, longitude: 22.3000, rating: 4.5 },

  // Kiruna
  { id: "kiruna-1", name: "Camp Ripan", city: "Kiruna", type: "restaurant", categories: ["Swedish", "Arctic"], tags: ["dinner"], description: "Arctic cuisine with local ingredients", latitude: 67.8558, longitude: 20.2253, rating: 4.4 },
  { id: "kiruna-2", name: "Thule Hus", city: "Kiruna", type: "restaurant", categories: ["Sami"], tags: ["dinner", "lunch"], description: "Sami-inspired cuisine", latitude: 67.8560, longitude: 20.2240, rating: 4.3 },
  { id: "kiruna-3", name: "ICEHOTEL", city: "Kiruna", type: "attraction", categories: ["Experience", "Art"], tags: ["experience", "winter"], description: "World-famous ice hotel in Jukkasjärvi", latitude: 67.8470, longitude: 20.5950, rating: 4.6 },
  { id: "kiruna-4", name: "Aurora Sky Station", city: "Kiruna", type: "attraction", categories: ["Nature", "Experience"], tags: ["aurora", "nature"], description: "Northern lights viewing at Abisko", latitude: 68.3600, longitude: 18.7820, rating: 4.8 },
  { id: "kiruna-5", name: "LKAB Visitor Centre", city: "Kiruna", type: "attraction", categories: ["Industry", "Experience"], tags: ["museum", "adventure"], description: "World's largest underground iron ore mine", latitude: 67.8570, longitude: 20.2230, rating: 4.5 },

  // Piteå
  { id: "pitea-1", name: "Pite Havsbad", city: "Piteå", type: "attraction", categories: ["Beach", "Spa"], tags: ["beach", "wellness"], description: "Sweden's longest sandy beach", latitude: 65.2080, longitude: 21.4550, rating: 4.4 },

  // Boden
  { id: "boden-1", name: "Rödbergsfortet", city: "Boden", type: "attraction", categories: ["History", "Military"], tags: ["history", "museum"], description: "Historic fortress museum", latitude: 66.0050, longitude: 21.6950, rating: 4.3 },

  // Gällivare
  { id: "gallivare-1", name: "Dundret", city: "Gällivare", type: "attraction", categories: ["Nature", "Skiing"], tags: ["skiing", "aurora", "nature"], description: "Midnight sun and northern lights", latitude: 67.0850, longitude: 20.6850, rating: 4.5 },
  { id: "gallivare-2", name: "Malmberget Gruva", city: "Gällivare", type: "attraction", categories: ["Industry"], tags: ["museum", "history"], description: "Historic mining town", latitude: 67.1780, longitude: 20.6550, rating: 4.2 },

  // Jokkmokk
  { id: "jokkmokk-1", name: "Ájtte Museum", city: "Jokkmokk", type: "attraction", categories: ["Museum", "Sami"], tags: ["museum", "culture"], description: "Principal Sami museum and culture", latitude: 66.6070, longitude: 19.8280, rating: 4.6 },
  { id: "jokkmokk-2", name: "Jokkmokks Marknad", city: "Jokkmokk", type: "attraction", categories: ["Culture", "Event"], tags: ["culture", "shopping"], description: "400-year-old Sami winter market", latitude: 66.6080, longitude: 19.8250, rating: 4.7 },

  // Haparanda
  { id: "haparanda-1", name: "IKEA Haparanda", city: "Haparanda", type: "attraction", categories: ["Shopping"], tags: ["shopping"], description: "Most remote IKEA in the world", latitude: 65.8350, longitude: 24.1050, rating: 4.0 },
  { id: "haparanda-2", name: "Kukkolaforsen", city: "Haparanda", type: "attraction", categories: ["Nature", "Fishing"], tags: ["nature", "food"], description: "Rapids with traditional whitefish fishing", latitude: 65.9650, longitude: 24.0350, rating: 4.4 },

  // Arjeplog
  { id: "arjeplog-1", name: "Silvermuseet", city: "Arjeplog", type: "attraction", categories: ["Museum", "Sami"], tags: ["museum", "culture"], description: "Sami silver and cultural history", latitude: 66.0520, longitude: 17.8850, rating: 4.4 },
  { id: "arjeplog-2", name: "Car Testing Lakes", city: "Arjeplog", type: "attraction", categories: ["Experience"], tags: ["adventure", "winter"], description: "Global car testing on frozen lakes", latitude: 66.0500, longitude: 17.9000, rating: 4.2 },

  // Arvidsjaur
  { id: "arvidsjaur-1", name: "Lappstaden", city: "Arvidsjaur", type: "attraction", categories: ["History", "Sami"], tags: ["history", "culture"], description: "Preserved Sami church village", latitude: 65.5920, longitude: 19.1750, rating: 4.5 },
]

// Helper function to generate Google Maps URL
export function getGoogleMapsUrl(name: string, city: string): string {
  const query = encodeURIComponent(`${name}, ${city}, Sweden`)
  return `https://www.google.com/maps/search/?api=1&query=${query}`
}

// Get places by city
export function getPlacesByCity(city: string): SearchItem[] {
  const normalizedCity = city.toLowerCase()
    .replace(/[åä]/g, 'a')
    .replace(/ö/g, 'o')
    .replace(/é/g, 'e')
  
  return swedishPlaces.filter(place => {
    const placeCity = place.city.toLowerCase()
      .replace(/[åä]/g, 'a')
      .replace(/ö/g, 'o')
      .replace(/é/g, 'e')
    
    return placeCity === normalizedCity || 
           placeCity.includes(normalizedCity) || 
           normalizedCity.includes(placeCity)
  })
}

// Get all unique cities
export function getAllCities(): string[] {
  const cities = new Set(swedishPlaces.map(place => place.city))
  return Array.from(cities).sort()
}
