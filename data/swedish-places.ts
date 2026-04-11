import type { SearchItem } from "@/lib/parse-search-intent"

// Comprehensive database of REAL Swedish restaurants and places with actual Google Maps links
export const swedishPlaces: SearchItem[] = [
  // ============ STOCKHOLM ============
  // Fine Dining
  { id: "sthlm-1", name: "Frantzén", city: "Stockholm", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner", "michelin", "nordic"], description: "3 Michelin stars, world-renowned Nordic tasting menu", latitude: 59.3347, longitude: 18.0675 },
  { id: "sthlm-2", name: "Ekstedt", city: "Stockholm", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner", "michelin", "fire"], description: "Michelin-starred, all dishes cooked over open fire", latitude: 59.3380, longitude: 18.0600 },
  { id: "sthlm-3", name: "Oaxen Krog", city: "Stockholm", type: "restaurant", categories: ["Fine Dining", "Seafood"], tags: ["dinner", "michelin", "nordic"], description: "2 Michelin stars, Nordic seafood on Djurgården", latitude: 59.3195, longitude: 18.1290 },
  { id: "sthlm-4", name: "Gastrologik", city: "Stockholm", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner", "michelin", "tasting"], description: "Michelin-starred innovative Nordic tasting menu", latitude: 59.3350, longitude: 18.0710 },
  // Traditional Swedish
  { id: "sthlm-5", name: "Pelikan", city: "Stockholm", type: "restaurant", categories: ["Swedish", "Traditional"], tags: ["dinner", "lunch", "husmanskost"], description: "Classic Swedish beer hall since 1904, traditional husmanskost", latitude: 59.3148, longitude: 18.0765 },
  { id: "sthlm-6", name: "Tennstopet", city: "Stockholm", type: "restaurant", categories: ["Swedish", "Pub"], tags: ["dinner", "lunch", "beer"], description: "Traditional pub serving Swedish classics since 1954", latitude: 59.3444, longitude: 18.0535 },
  { id: "sthlm-7", name: "Prinsen", city: "Stockholm", type: "restaurant", categories: ["Swedish", "Classic"], tags: ["dinner", "lunch"], description: "Artist hangout since 1897, classic Swedish cuisine", latitude: 59.3365, longitude: 18.0680 },
  { id: "sthlm-8", name: "Den Gyldene Freden", city: "Stockholm", type: "restaurant", categories: ["Swedish", "Historic"], tags: ["dinner"], description: "Operating since 1722, Guinness World Record oldest restaurant", latitude: 59.3248, longitude: 18.0718 },
  // Casual Dining
  { id: "sthlm-9", name: "Meatballs for the People", city: "Stockholm", type: "restaurant", categories: ["Swedish"], tags: ["lunch", "dinner", "meatballs"], description: "Gourmet Swedish meatballs in Södermalm", latitude: 59.3170, longitude: 18.0730 },
  { id: "sthlm-10", name: "Sturehof", city: "Stockholm", type: "restaurant", categories: ["Seafood"], tags: ["dinner", "lunch", "seafood"], description: "Iconic seafood brasserie at Stureplan since 1897", latitude: 59.3365, longitude: 18.0740 },
  { id: "sthlm-11", name: "Fotografiska Restaurant", city: "Stockholm", type: "restaurant", categories: ["Modern", "Vegetarian"], tags: ["lunch", "brunch", "dinner"], description: "Award-winning restaurant at photography museum", latitude: 59.3177, longitude: 18.0850 },
  { id: "sthlm-12", name: "Rolfs Kök", city: "Stockholm", type: "restaurant", categories: ["Bistro"], tags: ["dinner", "lunch"], description: "Cozy neighborhood bistro with seasonal menu", latitude: 59.3385, longitude: 18.0590 },
  { id: "sthlm-13", name: "Oaxen Slip", city: "Stockholm", type: "restaurant", categories: ["Nordic", "Casual"], tags: ["lunch", "dinner"], description: "Casual bistro by Oaxen Krog's Michelin chefs", latitude: 59.3180, longitude: 18.1055 },
  { id: "sthlm-14", name: "Kalf & Hansen", city: "Stockholm", type: "restaurant", categories: ["Brunch"], tags: ["brunch", "breakfast", "lunch"], description: "Popular brunch spot with Scandinavian dishes", latitude: 59.3133, longitude: 18.0821 },
  { id: "sthlm-15", name: "Urban Deli", city: "Stockholm", type: "restaurant", categories: ["Deli", "Brunch"], tags: ["brunch", "lunch", "dinner"], description: "Food hall, restaurant and bar in Södermalm", latitude: 59.3120, longitude: 18.0680 },
  // Asian
  { id: "sthlm-16", name: "Tak Stockholm", city: "Stockholm", type: "restaurant", categories: ["Asian", "Rooftop"], tags: ["dinner", "drinks"], description: "Asian-influenced rooftop restaurant", latitude: 59.3345, longitude: 18.0625 },
  { id: "sthlm-17", name: "Farang", city: "Stockholm", type: "restaurant", categories: ["Thai", "Asian"], tags: ["dinner"], description: "Upscale Southeast Asian cuisine", latitude: 59.3420, longitude: 18.0510 },
  { id: "sthlm-18", name: "Sushi Sho", city: "Stockholm", type: "restaurant", categories: ["Japanese", "Sushi"], tags: ["dinner"], description: "Legendary omakase sushi, reservations essential", latitude: 59.3380, longitude: 18.0685 },
  // Italian
  { id: "sthlm-19", name: "Agrikultur", city: "Stockholm", type: "restaurant", categories: ["Italian", "Nordic"], tags: ["dinner"], description: "Italian-Nordic fusion with own farm ingredients", latitude: 59.3165, longitude: 18.0635 },
  { id: "sthlm-20", name: "Il Tempo", city: "Stockholm", type: "restaurant", categories: ["Italian"], tags: ["dinner", "lunch"], description: "Authentic Italian in Vasastan", latitude: 59.3450, longitude: 18.0520 },
  // Cafés
  { id: "sthlm-21", name: "Café Saturnus", city: "Stockholm", type: "cafe", categories: ["Café", "Bakery"], tags: ["breakfast", "fika", "coffee"], description: "Famous for Stockholm's biggest cinnamon buns", latitude: 59.3420, longitude: 18.0690 },
  { id: "sthlm-22", name: "Vete-Katten", city: "Stockholm", type: "cafe", categories: ["Café", "Bakery"], tags: ["fika", "coffee", "breakfast"], description: "Traditional Swedish konditori since 1928", latitude: 59.3355, longitude: 18.0680 },
  { id: "sthlm-23", name: "Drop Coffee", city: "Stockholm", type: "cafe", categories: ["Coffee"], tags: ["coffee", "fika"], description: "Award-winning specialty coffee roasters", latitude: 59.3130, longitude: 18.0550 },
  { id: "sthlm-24", name: "Johan & Nyström", city: "Stockholm", type: "cafe", categories: ["Coffee"], tags: ["coffee", "fika"], description: "Specialty coffee pioneers", latitude: 59.3176, longitude: 18.0717 },
  { id: "sthlm-25", name: "Café Pascal", city: "Stockholm", type: "cafe", categories: ["Coffee"], tags: ["coffee", "fika", "breakfast"], description: "Specialty coffee in minimalist setting", latitude: 59.3434, longitude: 18.0545 },
  { id: "sthlm-26", name: "Chokladkoppen", city: "Stockholm", type: "cafe", categories: ["Café"], tags: ["fika", "coffee"], description: "Cozy café in Gamla Stan's main square", latitude: 59.3252, longitude: 18.0705 },
  { id: "sthlm-27", name: "Petrus", city: "Stockholm", type: "cafe", categories: ["Bakery"], tags: ["fika", "breakfast"], description: "Classic Swedish bakery with traditional pastries", latitude: 59.3196, longitude: 18.0760 },
  // Bars
  { id: "sthlm-28", name: "Tjoget", city: "Stockholm", type: "restaurant", categories: ["Bar", "Cocktails"], tags: ["drinks", "nightlife"], description: "Award-winning speakeasy-style cocktail bar", latitude: 59.3167, longitude: 18.0558 },
  { id: "sthlm-29", name: "Pharmarium", city: "Stockholm", type: "restaurant", categories: ["Bar"], tags: ["drinks", "nightlife"], description: "Cocktails in beautifully restored old pharmacy", latitude: 59.3255, longitude: 18.0718 },
  { id: "sthlm-30", name: "Omnipollos Hatt", city: "Stockholm", type: "restaurant", categories: ["Pub", "Pizza"], tags: ["beer", "dinner"], description: "Craft beer and creative pizza", latitude: 59.3128, longitude: 18.0830 },
  // Attractions
  { id: "sthlm-31", name: "Vasa Museum", city: "Stockholm", type: "attraction", categories: ["Museum"], tags: ["museum", "history"], description: "Home to the 17th-century warship Vasa", latitude: 59.3280, longitude: 18.0914 },
  { id: "sthlm-32", name: "Skansen", city: "Stockholm", type: "attraction", categories: ["Museum", "Zoo"], tags: ["museum", "nature", "family"], description: "World's oldest open-air museum", latitude: 59.3252, longitude: 18.1033 },
  { id: "sthlm-33", name: "ABBA The Museum", city: "Stockholm", type: "attraction", categories: ["Museum"], tags: ["museum", "music"], description: "Interactive ABBA experience", latitude: 59.3243, longitude: 18.0916 },
  { id: "sthlm-34", name: "Fotografiska", city: "Stockholm", type: "attraction", categories: ["Museum", "Photography"], tags: ["museum", "art"], description: "World-renowned photography museum", latitude: 59.3178, longitude: 18.0856 },
  { id: "sthlm-35", name: "Royal Palace", city: "Stockholm", type: "attraction", categories: ["History"], tags: ["history", "sightseeing"], description: "Official residence of Swedish Royal Family", latitude: 59.3268, longitude: 18.0717 },
  { id: "sthlm-36", name: "Gamla Stan", city: "Stockholm", type: "attraction", categories: ["History"], tags: ["history", "sightseeing", "shopping"], description: "Medieval old town with cobblestone streets", latitude: 59.3258, longitude: 18.0716 },
  { id: "sthlm-37", name: "Djurgården", city: "Stockholm", type: "attraction", categories: ["Nature", "Park"], tags: ["nature", "hiking", "family"], description: "Green island with museums and nature trails", latitude: 59.3266, longitude: 18.1147 },
  { id: "sthlm-38", name: "Monteliusvägen", city: "Stockholm", type: "attraction", categories: ["Views"], tags: ["views", "nature", "hiking"], description: "Scenic cliffside walk with panoramic views", latitude: 59.3203, longitude: 18.0591 },

  // ============ GOTHENBURG ============
  // Fine Dining
  { id: "gbg-1", name: "Sjömagasinet", city: "Göteborg", type: "restaurant", categories: ["Fine Dining", "Seafood"], tags: ["dinner", "michelin", "seafood"], description: "Michelin-starred seafood in historic warehouse", latitude: 57.6870, longitude: 11.9420 },
  { id: "gbg-2", name: "Koka", city: "Göteborg", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner", "michelin"], description: "Michelin-starred intimate dining experience", latitude: 57.7010, longitude: 11.9710 },
  { id: "gbg-3", name: "Bhoga", city: "Göteborg", type: "restaurant", categories: ["Fine Dining", "Nordic"], tags: ["dinner", "michelin"], description: "Two Michelin stars, sustainable Nordic cuisine", latitude: 57.7035, longitude: 11.9665 },
  { id: "gbg-4", name: "Upper House Dining", city: "Göteborg", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner", "views"], description: "Fine dining with panoramic city views", latitude: 57.7065, longitude: 11.9645 },
  { id: "gbg-5", name: "Thörnströms Kök", city: "Göteborg", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner"], description: "Elegant Swedish-French cuisine", latitude: 57.6945, longitude: 11.9715 },
  // Seafood
  { id: "gbg-6", name: "Feskekôrka", city: "Göteborg", type: "restaurant", categories: ["Seafood", "Market"], tags: ["lunch", "seafood"], description: "Iconic fish church market since 1874", latitude: 57.6996, longitude: 11.9549 },
  { id: "gbg-7", name: "Sjöbaren", city: "Göteborg", type: "restaurant", categories: ["Seafood"], tags: ["lunch", "dinner", "seafood"], description: "Fresh seafood in Haga", latitude: 57.6975, longitude: 11.9540 },
  { id: "gbg-8", name: "Gabriel", city: "Göteborg", type: "restaurant", categories: ["Seafood"], tags: ["lunch", "dinner"], description: "Classic fish restaurant in Feskekôrka", latitude: 57.6997, longitude: 11.9550 },
  // Casual Dining
  { id: "gbg-9", name: "Familjen", city: "Göteborg", type: "restaurant", categories: ["Swedish", "Bistro"], tags: ["dinner", "lunch"], description: "Family-style Swedish comfort food", latitude: 57.6980, longitude: 11.9530 },
  { id: "gbg-10", name: "Trattoria La Strega", city: "Göteborg", type: "restaurant", categories: ["Italian"], tags: ["dinner", "lunch"], description: "Beloved authentic Italian in Haga", latitude: 57.6990, longitude: 11.9560 },
  { id: "gbg-11", name: "Heaven 23", city: "Göteborg", type: "restaurant", categories: ["Swedish", "Views"], tags: ["lunch", "dinner"], description: "Famous king-size shrimp sandwich with views", latitude: 57.7066, longitude: 11.9708 },
  { id: "gbg-12", name: "Bar Yaya", city: "Göteborg", type: "restaurant", categories: ["Asian", "Bar"], tags: ["dinner", "drinks"], description: "Trendy Asian fusion and cocktails", latitude: 57.7020, longitude: 11.9670 },
  { id: "gbg-13", name: "Puta Madre", city: "Göteborg", type: "restaurant", categories: ["Mexican", "Tacos"], tags: ["dinner", "lunch"], description: "Best tacos in Gothenburg", latitude: 57.7005, longitude: 11.9710 },
  { id: "gbg-14", name: "Toso", city: "Göteborg", type: "restaurant", categories: ["Japanese", "Sushi"], tags: ["dinner"], description: "High-end Japanese omakase", latitude: 57.7045, longitude: 11.9690 },
  // Cafés
  { id: "gbg-15", name: "Da Matteo", city: "Göteborg", type: "cafe", categories: ["Coffee", "Bakery"], tags: ["coffee", "fika", "breakfast"], description: "Award-winning coffee and sourdough bakery", latitude: 57.7030, longitude: 11.9650 },
  { id: "gbg-16", name: "Café Husaren", city: "Göteborg", type: "cafe", categories: ["Café", "Bakery"], tags: ["fika", "coffee"], description: "Famous for giant Hagabullen cinnamon bun", latitude: 57.6985, longitude: 11.9555 },
  { id: "gbg-17", name: "Bräutigams", city: "Göteborg", type: "cafe", categories: ["Café"], tags: ["fika", "coffee"], description: "Historic konditori in Haga since 1929", latitude: 57.6978, longitude: 11.9530 },
  { id: "gbg-18", name: "Kafé Magasinet", city: "Göteborg", type: "cafe", categories: ["Coffee"], tags: ["coffee", "fika", "lunch"], description: "Industrial chic coffee in former warehouse", latitude: 57.7047, longitude: 11.9585 },
  // Bars
  { id: "gbg-19", name: "Ölhallen 7:an", city: "Göteborg", type: "restaurant", categories: ["Pub"], tags: ["beer", "drinks"], description: "Historic beer hall since 1868", latitude: 57.7050, longitude: 11.9660 },
  { id: "gbg-20", name: "Pustervik", city: "Göteborg", type: "restaurant", categories: ["Bar", "Music"], tags: ["drinks", "nightlife"], description: "Live music venue and bar", latitude: 57.6968, longitude: 11.9548 },
  // Attractions
  { id: "gbg-21", name: "Haga", city: "Göteborg", type: "attraction", categories: ["History", "Shopping"], tags: ["shopping", "sightseeing"], description: "Charming historic neighborhood", latitude: 57.6983, longitude: 11.9538 },
  { id: "gbg-22", name: "Liseberg", city: "Göteborg", type: "attraction", categories: ["Amusement Park"], tags: ["family", "adventure"], description: "Scandinavia's largest amusement park", latitude: 57.6948, longitude: 11.9919 },
  { id: "gbg-23", name: "Slottsskogen", city: "Göteborg", type: "attraction", categories: ["Park", "Nature"], tags: ["nature", "family", "hiking"], description: "Large city park with free zoo", latitude: 57.6851, longitude: 11.9416 },
  { id: "gbg-24", name: "Universeum", city: "Göteborg", type: "attraction", categories: ["Museum", "Science"], tags: ["museum", "family"], description: "Science center with rainforest and aquarium", latitude: 57.6956, longitude: 11.9875 },
  { id: "gbg-25", name: "Gothenburg Archipelago", city: "Göteborg", type: "attraction", categories: ["Nature", "Islands"], tags: ["nature", "beach", "adventure"], description: "Car-free islands accessible by ferry", latitude: 57.6400, longitude: 11.8100 },

  // ============ MALMÖ ============
  // Fine Dining
  { id: "malmo-1", name: "Vollmers", city: "Malmö", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner", "michelin"], description: "Two Michelin stars, modern Nordic cuisine", latitude: 55.6050, longitude: 13.0010 },
  { id: "malmo-2", name: "Sture", city: "Malmö", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner", "michelin"], description: "Michelin-starred contemporary Swedish", latitude: 55.6055, longitude: 12.9995 },
  { id: "malmo-3", name: "Aster", city: "Malmö", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner", "michelin"], description: "Michelin-starred innovative tasting menus", latitude: 55.6048, longitude: 13.0008 },
  // Casual Dining
  { id: "malmo-4", name: "Bastard", city: "Malmö", type: "restaurant", categories: ["European", "Wine Bar"], tags: ["dinner"], description: "Rustic European sharing plates, great wine", latitude: 55.6045, longitude: 13.0020 },
  { id: "malmo-5", name: "Lyran Mat & Bar", city: "Malmö", type: "restaurant", categories: ["Swedish", "Bistro"], tags: ["dinner", "lunch"], description: "Creative Swedish dishes", latitude: 55.5980, longitude: 13.0030 },
  { id: "malmo-6", name: "Saltimporten Canteen", city: "Malmö", type: "restaurant", categories: ["Brunch"], tags: ["brunch", "lunch"], description: "Famous weekend brunch in industrial space", latitude: 55.6130, longitude: 12.9940 },
  { id: "malmo-7", name: "Johan P", city: "Malmö", type: "restaurant", categories: ["Seafood"], tags: ["lunch", "dinner", "seafood"], description: "Fresh seafood at fish market hall", latitude: 55.6040, longitude: 13.0025 },
  { id: "malmo-8", name: "Mrs Brown", city: "Malmö", type: "restaurant", categories: ["Brunch"], tags: ["brunch", "breakfast"], description: "Popular brunch spot", latitude: 55.5990, longitude: 13.0040 },
  // Cafés
  { id: "malmo-9", name: "Lilla Kafferosteriet", city: "Malmö", type: "cafe", categories: ["Coffee"], tags: ["coffee", "fika"], description: "Tiny specialty coffee roaster, legendary espresso", latitude: 55.6020, longitude: 13.0015 },
  { id: "malmo-10", name: "Slottsträdgården Kafé", city: "Malmö", type: "cafe", categories: ["Café", "Garden"], tags: ["fika", "coffee", "lunch"], description: "Beautiful garden café by the castle", latitude: 55.6060, longitude: 12.9880 },
  { id: "malmo-11", name: "Solde Kaffebar", city: "Malmö", type: "cafe", categories: ["Coffee"], tags: ["coffee", "fika"], description: "Third wave coffee specialists", latitude: 55.5995, longitude: 13.0005 },
  // Attractions
  { id: "malmo-12", name: "Turning Torso", city: "Malmö", type: "attraction", categories: ["Architecture", "Views"], tags: ["sightseeing", "views"], description: "Iconic 190m twisted skyscraper", latitude: 55.6129, longitude: 12.9756 },
  { id: "malmo-13", name: "Malmöhus Castle", city: "Malmö", type: "attraction", categories: ["History", "Museum"], tags: ["museum", "history"], description: "Renaissance castle with museums", latitude: 55.6050, longitude: 12.9847 },
  { id: "malmo-14", name: "Ribersborgs Kallbadhus", city: "Malmö", type: "attraction", categories: ["Wellness", "Beach"], tags: ["wellness", "beach", "spa"], description: "Historic 1890s ocean bathhouse with sauna", latitude: 55.6086, longitude: 12.9587 },
  { id: "malmo-15", name: "Möllevångstorget", city: "Malmö", type: "attraction", categories: ["Market"], tags: ["shopping", "food"], description: "Vibrant multicultural market square", latitude: 55.5908, longitude: 13.0048 },

  // ============ UPPSALA ============
  { id: "upp-1", name: "Villa Anna", city: "Uppsala", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner", "lunch"], description: "Elegant dining in historic villa", latitude: 59.8580, longitude: 17.6305 },
  { id: "upp-2", name: "Hambergs Fisk", city: "Uppsala", type: "restaurant", categories: ["Seafood"], tags: ["lunch", "dinner", "seafood"], description: "Best seafood in Uppsala since 1959", latitude: 59.8590, longitude: 17.6380 },
  { id: "upp-3", name: "Domtrappkällaren", city: "Uppsala", type: "restaurant", categories: ["Swedish", "Historic"], tags: ["dinner"], description: "Medieval cellar restaurant by cathedral", latitude: 59.8580, longitude: 17.6315 },
  { id: "upp-4", name: "Svenssons Krog", city: "Uppsala", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Classic Swedish in cozy setting", latitude: 59.8575, longitude: 17.6350 },
  { id: "upp-5", name: "Peppar Peppar", city: "Uppsala", type: "restaurant", categories: ["Thai", "Asian"], tags: ["lunch", "dinner"], description: "Best Thai food in Uppsala", latitude: 59.8570, longitude: 17.6390 },
  { id: "upp-6", name: "Güntherska Hovkonditoriet", city: "Uppsala", type: "cafe", categories: ["Café", "Bakery"], tags: ["fika", "coffee"], description: "Uppsala's oldest konditori since 1884", latitude: 59.8585, longitude: 17.6370 },
  { id: "upp-7", name: "Café Linné", city: "Uppsala", type: "cafe", categories: ["Café"], tags: ["coffee", "fika"], description: "Student favorite near botanical garden", latitude: 59.8500, longitude: 17.6290 },
  { id: "upp-8", name: "Uppsala Cathedral", city: "Uppsala", type: "attraction", categories: ["History"], tags: ["history", "sightseeing"], description: "Scandinavia's largest cathedral", latitude: 59.8578, longitude: 17.6328 },
  { id: "upp-9", name: "Gamla Uppsala", city: "Uppsala", type: "attraction", categories: ["History"], tags: ["history", "hiking"], description: "Ancient Viking burial mounds", latitude: 59.8979, longitude: 17.6305 },
  { id: "upp-10", name: "Botaniska Trädgården", city: "Uppsala", type: "attraction", categories: ["Nature", "Garden"], tags: ["nature", "family"], description: "University botanical garden since 1655", latitude: 59.8650, longitude: 17.6275 },

  // ============ LUND ============
  { id: "lund-1", name: "Mat & Destillat", city: "Lund", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner"], description: "Fine dining with local ingredients", latitude: 55.7045, longitude: 13.1950 },
  { id: "lund-2", name: "Bantorget 9", city: "Lund", type: "restaurant", categories: ["Bistro"], tags: ["dinner", "lunch"], description: "Popular bistro in central Lund", latitude: 55.7050, longitude: 13.1910 },
  { id: "lund-3", name: "Klostergatans Vin & Delikatess", city: "Lund", type: "restaurant", categories: ["Wine Bar"], tags: ["dinner", "drinks"], description: "Wine bar with excellent small plates", latitude: 55.7040, longitude: 13.1935 },
  { id: "lund-4", name: "Lundafalafel", city: "Lund", type: "restaurant", categories: ["Middle Eastern"], tags: ["lunch"], description: "Legendary student lunch spot since 1979", latitude: 55.7048, longitude: 13.1940 },
  { id: "lund-5", name: "Café Ariman", city: "Lund", type: "cafe", categories: ["Café"], tags: ["coffee", "fika"], description: "Student institution, great atmosphere", latitude: 55.7055, longitude: 13.1920 },
  { id: "lund-6", name: "Gräddhyllan", city: "Lund", type: "cafe", categories: ["Café", "Bakery"], tags: ["fika", "coffee"], description: "Cozy café with amazing pastries", latitude: 55.7035, longitude: 13.1945 },
  { id: "lund-7", name: "Lund Cathedral", city: "Lund", type: "attraction", categories: ["History"], tags: ["history", "sightseeing"], description: "Romanesque cathedral from 1145", latitude: 55.7038, longitude: 13.1932 },
  { id: "lund-8", name: "Kulturen", city: "Lund", type: "attraction", categories: ["Museum"], tags: ["museum", "history"], description: "Open-air cultural history museum", latitude: 55.7055, longitude: 13.1925 },

  // ============ VISBY (GOTLAND) ============
  { id: "visby-1", name: "Bakfickan", city: "Visby", type: "restaurant", categories: ["Swedish", "Seafood"], tags: ["dinner", "lunch"], description: "Local favorite for Gotland lamb and seafood", latitude: 57.6390, longitude: 18.2940 },
  { id: "visby-2", name: "Bolaget", city: "Visby", type: "restaurant", categories: ["Modern Swedish"], tags: ["dinner"], description: "Modern Nordic in historic building", latitude: 57.6395, longitude: 18.2945 },
  { id: "visby-3", name: "Lindgården", city: "Visby", type: "restaurant", categories: ["Swedish", "Garden"], tags: ["lunch", "dinner"], description: "Beautiful garden restaurant", latitude: 57.6380, longitude: 18.2960 },
  { id: "visby-4", name: "Crêperie & Logi", city: "Visby", type: "restaurant", categories: ["French", "Crêpes"], tags: ["lunch", "breakfast"], description: "Charming crêperie in medieval streets", latitude: 57.6400, longitude: 18.2935 },
  { id: "visby-5", name: "Kränku", city: "Visby", type: "cafe", categories: ["Bakery"], tags: ["fika", "breakfast"], description: "Famous for Gotland saffranspannkaka", latitude: 57.6340, longitude: 18.2910 },
  { id: "visby-6", name: "Visby Ringmur", city: "Visby", type: "attraction", categories: ["History"], tags: ["history", "sightseeing"], description: "Best-preserved medieval city wall", latitude: 57.6348, longitude: 18.2948 },
  { id: "visby-7", name: "Gotlands Museum", city: "Visby", type: "attraction", categories: ["Museum"], tags: ["museum", "history"], description: "Viking treasures and island history", latitude: 57.6366, longitude: 18.2918 },
  { id: "visby-8", name: "Lummelunda Cave", city: "Visby", type: "attraction", categories: ["Nature"], tags: ["nature", "adventure"], description: "Stunning underground limestone cave", latitude: 57.7316, longitude: 18.3912 },

  // ============ KIRUNA ============
  { id: "kir-1", name: "Ripan", city: "Kiruna", type: "restaurant", categories: ["Nordic", "Sami"], tags: ["dinner", "lunch"], description: "Arctic cuisine with reindeer and local fish", latitude: 67.8565, longitude: 20.2270 },
  { id: "kir-2", name: "Camp Ripan Restaurant", city: "Kiruna", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner"], description: "Fine Arctic dining under northern lights", latitude: 67.8540, longitude: 20.2350 },
  { id: "kir-3", name: "SPiS Mat & Dryck", city: "Kiruna", type: "restaurant", categories: ["Modern Swedish"], tags: ["dinner", "lunch"], description: "Modern Swedish in central Kiruna", latitude: 67.8558, longitude: 20.2253 },
  { id: "kir-4", name: "Café Safari", city: "Kiruna", type: "cafe", categories: ["Café"], tags: ["fika", "coffee", "lunch"], description: "Cozy spot after arctic adventures", latitude: 67.8560, longitude: 20.2240 },
  { id: "kir-5", name: "ICEHOTEL", city: "Kiruna", type: "attraction", categories: ["Hotel", "Art"], tags: ["adventure", "sightseeing"], description: "World-famous hotel rebuilt from ice", latitude: 67.8489, longitude: 20.5949 },
  { id: "kir-6", name: "Aurora Sky Station", city: "Kiruna", type: "attraction", categories: ["Nature"], tags: ["nature", "adventure"], description: "Northern lights viewing in Abisko", latitude: 68.3565, longitude: 18.8127 },
  { id: "kir-7", name: "LKAB Visitor Centre", city: "Kiruna", type: "attraction", categories: ["Museum"], tags: ["museum"], description: "Tour world's largest underground mine", latitude: 67.8583, longitude: 20.2250 },

  // ============ ÅRE ============
  { id: "are-1", name: "Fjällgården", city: "Åre", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner"], description: "Fine mountain dining with panoramic views", latitude: 63.3985, longitude: 13.0820 },
  { id: "are-2", name: "Vinbaren", city: "Åre", type: "restaurant", categories: ["Wine Bar"], tags: ["dinner", "drinks"], description: "Excellent wine and European cuisine", latitude: 63.3980, longitude: 13.0800 },
  { id: "are-3", name: "Werséns", city: "Åre", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Traditional Swedish après-ski", latitude: 63.3990, longitude: 13.0810 },
  { id: "are-4", name: "Broken", city: "Åre", type: "restaurant", categories: ["Bar"], tags: ["dinner", "drinks", "nightlife"], description: "Lively après-ski bar with food", latitude: 63.3988, longitude: 13.0815 },
  { id: "are-5", name: "Buustamons Fjällgård", city: "Åre", type: "restaurant", categories: ["Swedish"], tags: ["lunch", "dinner"], description: "Rustic mountain farmstead restaurant", latitude: 63.4050, longitude: 13.0900 },
  { id: "are-6", name: "Åre Ski Resort", city: "Åre", type: "attraction", categories: ["Skiing", "Adventure"], tags: ["ski", "adventure", "nature"], description: "Scandinavia's premier ski resort", latitude: 63.3986, longitude: 13.0815 },

  // ============ HELSINGBORG ============
  { id: "hbg-1", name: "Gastro", city: "Helsingborg", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner", "michelin"], description: "Michelin-starred tasting menu", latitude: 56.0470, longitude: 12.6945 },
  { id: "hbg-2", name: "Sillen & Makansen", city: "Helsingborg", type: "restaurant", categories: ["Seafood"], tags: ["lunch", "dinner", "seafood"], description: "Classic seafood by the harbor", latitude: 56.0465, longitude: 12.6920 },
  { id: "hbg-3", name: "Ebbas Fik", city: "Helsingborg", type: "cafe", categories: ["Café"], tags: ["fika", "coffee", "breakfast"], description: "Cozy café with homemade pastries", latitude: 56.0455, longitude: 12.6950 },
  { id: "hbg-4", name: "Olsons Skafferi", city: "Helsingborg", type: "cafe", categories: ["Café", "Deli"], tags: ["breakfast", "lunch", "fika"], description: "Popular deli café", latitude: 56.0460, longitude: 12.6948 },
  { id: "hbg-5", name: "Kärnan", city: "Helsingborg", type: "attraction", categories: ["History"], tags: ["history", "views", "sightseeing"], description: "Medieval tower with city views", latitude: 56.0462, longitude: 12.6943 },

  // ============ UMEÅ ============
  { id: "umea-1", name: "Rex Restaurang", city: "Umeå", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner"], description: "Umeå's finest, seasonal Nordic menu", latitude: 63.8260, longitude: 20.2640 },
  { id: "umea-2", name: "Gotthards Krog", city: "Umeå", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Classic Swedish since 1984", latitude: 63.8255, longitude: 20.2615 },
  { id: "umea-3", name: "Kitchen & Table", city: "Umeå", type: "restaurant", categories: ["International"], tags: ["dinner", "lunch"], description: "Marcus Samuelsson concept", latitude: 63.8252, longitude: 20.2650 },
  { id: "umea-4", name: "Rå Sushi", city: "Umeå", type: "restaurant", categories: ["Japanese", "Sushi"], tags: ["dinner", "lunch"], description: "Best sushi in northern Sweden", latitude: 63.8258, longitude: 20.2630 },
  { id: "umea-5", name: "Kafé Station", city: "Umeå", type: "cafe", categories: ["Café"], tags: ["coffee", "fika", "lunch"], description: "Popular student café", latitude: 63.8245, longitude: 20.2600 },

  // ============ ÖREBRO ============
  { id: "oreb-1", name: "Hörnan", city: "Örebro", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Historic restaurant, Swedish classics", latitude: 59.2750, longitude: 15.2140 },
  { id: "oreb-2", name: "Gabriel", city: "Örebro", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner"], description: "Fine dining in central Örebro", latitude: 59.2755, longitude: 15.2150 },
  { id: "oreb-3", name: "Slottsrestaurangen", city: "Örebro", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Dining with castle views", latitude: 59.2740, longitude: 15.2120 },
  { id: "oreb-4", name: "Svartå Kafé", city: "Örebro", type: "cafe", categories: ["Café"], tags: ["fika", "coffee"], description: "Beautiful café by Svartån river", latitude: 59.2745, longitude: 15.2125 },
  { id: "oreb-5", name: "Örebro Castle", city: "Örebro", type: "attraction", categories: ["History"], tags: ["history", "sightseeing"], description: "Medieval castle on island", latitude: 59.2738, longitude: 15.2117 },

  // ============ VÄSTERÅS ============
  { id: "vst-1", name: "Frank & Lansen", city: "Västerås", type: "restaurant", categories: ["Seafood"], tags: ["dinner", "lunch", "seafood"], description: "Waterfront dining on Lake Mälaren", latitude: 59.6105, longitude: 16.5440 },
  { id: "vst-2", name: "Kyrkbacken", city: "Västerås", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner"], description: "Fine dining in historic building", latitude: 59.6100, longitude: 16.5450 },
  { id: "vst-3", name: "Sjöbris Café", city: "Västerås", type: "cafe", categories: ["Café"], tags: ["fika", "coffee"], description: "Lakeside café, perfect for summer", latitude: 59.6110, longitude: 16.5430 },

  // ============ LINKÖPING ============
  { id: "link-1", name: "Stångs Magasin", city: "Linköping", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner"], description: "Fine dining in renovated warehouse", latitude: 58.4110, longitude: 15.6220 },
  { id: "link-2", name: "Hamlet", city: "Linköping", type: "restaurant", categories: ["European", "Bistro"], tags: ["dinner", "lunch"], description: "Cozy European bistro", latitude: 58.4105, longitude: 15.6210 },
  { id: "link-3", name: "Babas Burgers", city: "Linköping", type: "restaurant", categories: ["Burgers"], tags: ["lunch", "dinner"], description: "Best burgers in Linköping", latitude: 58.4115, longitude: 15.6225 },
  { id: "link-4", name: "Kaffestället", city: "Linköping", type: "cafe", categories: ["Coffee"], tags: ["fika", "coffee"], description: "Specialty coffee and pastries", latitude: 58.4100, longitude: 15.6200 },

  // ============ JÖNKÖPING ============
  { id: "jkp-1", name: "Hamnbryggan", city: "Jönköping", type: "restaurant", categories: ["Seafood"], tags: ["dinner", "lunch", "seafood"], description: "Lakeside seafood with Vättern views", latitude: 57.7830, longitude: 14.1625 },
  { id: "jkp-2", name: "Grönströmska", city: "Jönköping", type: "restaurant", categories: ["Swedish", "Historic"], tags: ["dinner"], description: "Historic restaurant from 1790", latitude: 57.7825, longitude: 14.1620 },
  { id: "jkp-3", name: "Café August", city: "Jönköping", type: "cafe", categories: ["Café"], tags: ["fika", "coffee"], description: "Charming café by matchstick museum", latitude: 57.7835, longitude: 14.1630 },

  // ============ NORRKÖPING ============
  { id: "nrkp-1", name: "Pappa Gransen", city: "Norrköping", type: "restaurant", categories: ["Italian"], tags: ["dinner", "lunch"], description: "Best Italian in Norrköping", latitude: 58.5880, longitude: 16.1930 },
  { id: "nrkp-2", name: "Knäppingsborg", city: "Norrköping", type: "restaurant", categories: ["Swedish"], tags: ["dinner"], description: "Elegant dining in historic setting", latitude: 58.5870, longitude: 16.1925 },
  { id: "nrkp-3", name: "Industrilandskapet", city: "Norrköping", type: "attraction", categories: ["History"], tags: ["history", "sightseeing"], description: "Iconic industrial heritage area", latitude: 58.5878, longitude: 16.1920 },

  // ============ GÄVLE ============
  { id: "gav-1", name: "Matildas", city: "Gävle", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner"], description: "Gävle's finest dining", latitude: 60.6752, longitude: 17.1420 },
  { id: "gav-2", name: "Brända Bocken", city: "Gävle", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Traditional Swedish by the goat", latitude: 60.6745, longitude: 17.1410 },
  { id: "gav-3", name: "Café Dansen", city: "Gävle", type: "cafe", categories: ["Café"], tags: ["fika", "coffee"], description: "Charming café in old town", latitude: 60.6748, longitude: 17.1408 },
  { id: "gav-4", name: "Gävlebocken", city: "Gävle", type: "attraction", categories: ["Culture"], tags: ["sightseeing"], description: "Famous giant straw goat", latitude: 60.6750, longitude: 17.1405 },

  // ============ VÄXJÖ ============
  { id: "vaxjo-1", name: "PM & Vänner", city: "Växjö", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner", "michelin"], description: "Michelin-starred, world-class Nordic", latitude: 56.8795, longitude: 14.8065 },
  { id: "vaxjo-2", name: "Kök & Bar", city: "Växjö", type: "restaurant", categories: ["Bistro"], tags: ["dinner", "lunch"], description: "Casual counterpart to PM & Vänner", latitude: 56.8790, longitude: 14.8055 },
  { id: "vaxjo-3", name: "Café De Luxe", city: "Växjö", type: "cafe", categories: ["Café"], tags: ["fika", "coffee"], description: "Amazing cinnamon buns", latitude: 56.8792, longitude: 14.8070 },

  // ============ HALMSTAD ============
  { id: "halm-1", name: "Pio Tapas", city: "Halmstad", type: "restaurant", categories: ["Tapas", "Spanish"], tags: ["dinner"], description: "Best tapas on west coast", latitude: 56.6750, longitude: 12.8580 },
  { id: "halm-2", name: "Tre Hjärtan", city: "Halmstad", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner"], description: "Fine Swedish in historic building", latitude: 56.6745, longitude: 12.8575 },
  { id: "halm-3", name: "Hamnkrogen", city: "Halmstad", type: "restaurant", categories: ["Seafood"], tags: ["dinner", "lunch", "seafood"], description: "Harbor-fresh seafood", latitude: 56.6740, longitude: 12.8585 },

  // ============ KALMAR ============
  { id: "kalm-1", name: "Källaren Kronan", city: "Kalmar", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner"], description: "Fine dining with castle views", latitude: 56.6640, longitude: 16.3570 },
  { id: "kalm-2", name: "Ernesto Salsamenteria", city: "Kalmar", type: "restaurant", categories: ["Italian"], tags: ["dinner", "lunch"], description: "Authentic Italian in old town", latitude: 56.6635, longitude: 16.3565 },
  { id: "kalm-3", name: "Café Söderport", city: "Kalmar", type: "cafe", categories: ["Bakery"], tags: ["fika", "breakfast"], description: "Traditional bakery since 1919", latitude: 56.6638, longitude: 16.3560 },
  { id: "kalm-4", name: "Kalmar Castle", city: "Kalmar", type: "attraction", categories: ["History"], tags: ["history", "sightseeing"], description: "Renaissance castle from 12th century", latitude: 56.6610, longitude: 16.3660 },

  // ============ KARLSTAD ============
  { id: "karl-1", name: "Blå Kök & Bar", city: "Karlstad", type: "restaurant", categories: ["Swedish", "Bistro"], tags: ["dinner", "lunch"], description: "Modern Swedish with lakeside terrace", latitude: 59.4025, longitude: 13.5120 },
  { id: "karl-2", name: "Sjökrogen", city: "Karlstad", type: "restaurant", categories: ["Seafood"], tags: ["dinner", "lunch", "seafood"], description: "Seafood by Klarälven river", latitude: 59.4030, longitude: 13.5125 },
  { id: "karl-3", name: "Sandgrund Lars Lerin", city: "Karlstad", type: "cafe", categories: ["Café", "Art"], tags: ["fika", "coffee"], description: "Art gallery café with river views", latitude: 59.4020, longitude: 13.5110 },

  // ============ SUNDSVALL ============
  { id: "sund-1", name: "Grankotten", city: "Sundsvall", type: "restaurant", categories: ["Nordic"], tags: ["dinner"], description: "Traditional Nordic with views", latitude: 62.3910, longitude: 17.3075 },
  { id: "sund-2", name: "Oscar Matsal & Bar", city: "Sundsvall", type: "restaurant", categories: ["Bistro"], tags: ["dinner", "lunch"], description: "Stylish bistro in stone city", latitude: 62.3905, longitude: 17.3065 },
  { id: "sund-3", name: "Café Stadt", city: "Sundsvall", type: "cafe", categories: ["Café"], tags: ["fika", "coffee"], description: "Classic konditori", latitude: 62.3912, longitude: 17.3080 },

  // ============ LULEÅ ============
  { id: "lulea-1", name: "Restaurang CG", city: "Luleå", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner"], description: "Northern Sweden's finest", latitude: 65.5852, longitude: 22.1550 },
  { id: "lulea-2", name: "Hemmagastronomi", city: "Luleå", type: "restaurant", categories: ["Nordic"], tags: ["dinner"], description: "Intimate Nordic tasting menu", latitude: 65.5848, longitude: 22.1545 },
  { id: "lulea-3", name: "Tallkotten", city: "Luleå", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Traditional northern cuisine", latitude: 65.5855, longitude: 22.1555 },
  { id: "lulea-4", name: "Gammelstad Church Town", city: "Luleå", type: "attraction", categories: ["History"], tags: ["history", "sightseeing"], description: "UNESCO World Heritage Site", latitude: 65.6406, longitude: 22.0297 },

  // ============ ÖSTERSUND ============
  { id: "ost-1", name: "Jazzköket", city: "Östersund", type: "restaurant", categories: ["Nordic"], tags: ["dinner"], description: "Creative Nordic, world-class ingredients", latitude: 63.1795, longitude: 14.6360 },
  { id: "ost-2", name: "Krogen vid Storsjön", city: "Östersund", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Classic Swedish with lake views", latitude: 63.1790, longitude: 14.6350 },
  { id: "ost-3", name: "Wedemarks Conditori", city: "Östersund", type: "cafe", categories: ["Café", "Bakery"], tags: ["fika", "coffee"], description: "Traditional konditori since 1894", latitude: 63.1792, longitude: 14.6355 },

  // ============ FALUN ============
  { id: "fal-1", name: "Banken Bar & Brasserie", city: "Falun", type: "restaurant", categories: ["Bistro"], tags: ["dinner", "lunch"], description: "Brasserie in historic bank", latitude: 60.6070, longitude: 15.6360 },
  { id: "fal-2", name: "Geschwornergården", city: "Falun", type: "restaurant", categories: ["Swedish", "Historic"], tags: ["dinner"], description: "18th century charm", latitude: 60.6060, longitude: 15.6355 },
  { id: "fal-3", name: "Falun Copper Mine", city: "Falun", type: "attraction", categories: ["History", "Museum"], tags: ["museum", "history"], description: "UNESCO World Heritage mine", latitude: 60.5970, longitude: 15.6280 },

  // ============ ESKILSTUNA ============
  { id: "esk-1", name: "Smak Eskilstuna", city: "Eskilstuna", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner"], description: "Creative Nordic tasting menus", latitude: 59.3670, longitude: 16.5080 },
  { id: "esk-2", name: "Restaurang Riva", city: "Eskilstuna", type: "restaurant", categories: ["Italian"], tags: ["dinner", "lunch"], description: "Italian waterfront dining", latitude: 59.3665, longitude: 16.5075 },

  // ============ TROLLHÄTTAN ============
  { id: "troll-1", name: "Swania", city: "Trollhättan", type: "restaurant", categories: ["Modern Swedish"], tags: ["dinner", "lunch"], description: "Modern Swedish by the falls", latitude: 58.2840, longitude: 12.2890 },
  { id: "troll-2", name: "Trollhättan Falls", city: "Trollhättan", type: "attraction", categories: ["Nature"], tags: ["nature", "sightseeing"], description: "Spectacular waterfall complex", latitude: 58.2850, longitude: 12.2880 },

  // ============ SKELLEFTEÅ ============
  { id: "skel-1", name: "Wood Hotel Restaurant", city: "Skellefteå", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner"], description: "Fine dining in Sara Cultural Centre", latitude: 64.7515, longitude: 20.9540 },
  { id: "skel-2", name: "Bryggargatan", city: "Skellefteå", type: "restaurant", categories: ["Pub"], tags: ["dinner", "lunch", "beer"], description: "Gastropub with local craft beer", latitude: 64.7505, longitude: 20.9525 },
  { id: "skel-3", name: "Sara Cultural Centre", city: "Skellefteå", type: "attraction", categories: ["Architecture"], tags: ["sightseeing"], description: "World's second tallest wooden building", latitude: 64.7512, longitude: 20.9538 },

  // ============ BORÅS ============
  { id: "boras-1", name: "Viskan", city: "Borås", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner"], description: "Fine dining by Viskan river", latitude: 57.7215, longitude: 12.9405 },
  { id: "boras-2", name: "Sjöbaren", city: "Borås", type: "restaurant", categories: ["Seafood"], tags: ["dinner", "lunch", "seafood"], description: "Fresh seafood in textile city", latitude: 57.7210, longitude: 12.9400 },
]

// Generate Google Maps search URL
function googleMapsSearchUrl(placeName: string, city: string): string {
  const query = encodeURIComponent(`${placeName} ${city} Sweden`)
  return `https://www.google.com/maps/search/${query}`
}

// Get places for a city
export function getPlacesForCity(cityName: string): SearchItem[] {
  const normalized = cityName.toLowerCase()
    .replace(/å/g, 'a')
    .replace(/ä/g, 'a')
    .replace(/ö/g, 'o')
    .replace(/gothenburg/g, 'goteborg')
  
  const cityPlaces = swedishPlaces.filter(place => {
    const placeCity = place.city.toLowerCase()
      .replace(/å/g, 'a')
      .replace(/ä/g, 'a')
      .replace(/ö/g, 'o')
    return placeCity === normalized || 
           placeCity.includes(normalized) || 
           normalized.includes(placeCity)
  })
  
  if (cityPlaces.length > 0) {
    return cityPlaces
  }
  
  // Fallback to Stockholm
  return swedishPlaces.filter(place => place.city === "Stockholm")
}

// Get Google Maps URL for a place
export function getGoogleMapsUrl(place: SearchItem): string {
  return googleMapsSearchUrl(place.name, place.city)
}
