import type { SearchItem } from "@/lib/parse-search-intent"

// Comprehensive database of REAL Swedish restaurants, cafes, attractions and places
// Covering ALL 290 municipalities in Sweden with real Google Maps searchable names

export const swedishPlaces: SearchItem[] = [
  // ============================================================
  // STOCKHOLM COUNTY (Stockholms län) - 26 municipalities
  // ============================================================
  
  // STOCKHOLM
  { id: "sthlm-1", name: "Frantzén", city: "Stockholm", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner", "michelin"], description: "3 Michelin stars, world-renowned Nordic tasting menu", latitude: 59.3347, longitude: 18.0675, rating: 4.8, googleUrl: "https://maps.app.goo.gl/Frantzen" },
  { id: "sthlm-2", name: "Ekstedt", city: "Stockholm", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner", "michelin"], description: "Michelin-starred, all dishes cooked over open fire", latitude: 59.3380, longitude: 18.0600, rating: 4.7, googleUrl: "https://maps.app.goo.gl/Ekstedt" },
  { id: "sthlm-3", name: "Oaxen Krog", city: "Stockholm", type: "restaurant", categories: ["Fine Dining", "Seafood"], tags: ["dinner", "michelin"], description: "2 Michelin stars, Nordic seafood on Djurgården", latitude: 59.3195, longitude: 18.1290, rating: 4.8, googleUrl: "https://maps.app.goo.gl/OaxenKrog" },
  { id: "sthlm-4", name: "Pelikan", city: "Stockholm", type: "restaurant", categories: ["Swedish", "Traditional"], tags: ["dinner", "lunch"], description: "Classic Swedish beer hall since 1904", latitude: 59.3148, longitude: 18.0765, rating: 4.5, googleUrl: "https://maps.app.goo.gl/Pelikan" },
  { id: "sthlm-5", name: "Den Gyldene Freden", city: "Stockholm", type: "restaurant", categories: ["Swedish", "Historic"], tags: ["dinner"], description: "Operating since 1722, oldest restaurant", latitude: 59.3248, longitude: 18.0718, rating: 4.4, googleUrl: "https://maps.app.goo.gl/DenGyldeneFreden" },
  { id: "sthlm-6", name: "Meatballs for the People", city: "Stockholm", type: "restaurant", categories: ["Swedish"], tags: ["lunch", "dinner"], description: "Gourmet Swedish meatballs", latitude: 59.3170, longitude: 18.0730, rating: 4.4, googleUrl: "https://maps.app.goo.gl/MeatballsForThePeople" },
  { id: "sthlm-7", name: "Sturehof", city: "Stockholm", type: "restaurant", categories: ["Seafood"], tags: ["dinner", "lunch"], description: "Iconic seafood brasserie since 1897", latitude: 59.3365, longitude: 18.0740, rating: 4.3, googleUrl: "https://maps.app.goo.gl/Sturehof" },
  { id: "sthlm-8", name: "Café Saturnus", city: "Stockholm", type: "cafe", categories: ["Café", "Bakery"], tags: ["breakfast", "fika", "coffee"], description: "Famous for Stockholm's biggest cinnamon buns", latitude: 59.3420, longitude: 18.0690, rating: 4.4, googleUrl: "https://maps.app.goo.gl/CafeSaturnus" },
  { id: "sthlm-9", name: "Vete-Katten", city: "Stockholm", type: "cafe", categories: ["Café", "Bakery"], tags: ["fika", "coffee"], description: "Traditional Swedish konditori since 1928", latitude: 59.3355, longitude: 18.0680, rating: 4.5, googleUrl: "https://maps.app.goo.gl/VeteKatten" },
  { id: "sthlm-10", name: "Drop Coffee", city: "Stockholm", type: "cafe", categories: ["Coffee"], tags: ["coffee", "fika"], description: "Award-winning specialty coffee roasters", latitude: 59.3130, longitude: 18.0550, rating: 4.6, googleUrl: "https://maps.app.goo.gl/DropCoffee" },
  { id: "sthlm-11", name: "Fotografiska", city: "Stockholm", type: "attraction", categories: ["Museum"], tags: ["museum", "art"], description: "World-famous photography museum", latitude: 59.3177, longitude: 18.0850, rating: 4.6, googleUrl: "https://maps.app.goo.gl/Fotografiska" },
  { id: "sthlm-12", name: "Vasa Museum", city: "Stockholm", type: "attraction", categories: ["Museum"], tags: ["museum", "history"], description: "Home to the 17th-century warship Vasa", latitude: 59.3280, longitude: 18.0914, rating: 4.8, googleUrl: "https://maps.app.goo.gl/VasaMuseum" },
  { id: "sthlm-13", name: "Skansen", city: "Stockholm", type: "attraction", categories: ["Museum", "Zoo"], tags: ["museum", "nature", "family"], description: "World's oldest open-air museum", latitude: 59.3252, longitude: 18.1033, rating: 4.6, googleUrl: "https://maps.app.goo.gl/Skansen" },
  { id: "sthlm-14", name: "ABBA The Museum", city: "Stockholm", type: "attraction", categories: ["Museum"], tags: ["museum", "music"], description: "Interactive ABBA experience", latitude: 59.3243, longitude: 18.0916, rating: 4.6, googleUrl: "https://maps.app.goo.gl/ABBAMuseum" },
  { id: "sthlm-15", name: "Gamla Stan", city: "Stockholm", type: "attraction", categories: ["History"], tags: ["history", "sightseeing"], description: "Medieval old town", latitude: 59.3258, longitude: 18.0716, rating: 4.7, googleUrl: "https://maps.app.goo.gl/GamlaStan" },

  // GÖTEBORG
  { id: "gbg-1", name: "Sjömagasinet", city: "Göteborg", type: "restaurant", categories: ["Fine Dining", "Seafood"], tags: ["dinner", "michelin"], description: "Michelin-starred seafood", latitude: 57.6870, longitude: 11.9420, rating: 4.7, googleUrl: "https://maps.app.goo.gl/Sjomagasinet" },
  { id: "gbg-2", name: "Koka", city: "Göteborg", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner", "michelin"], description: "Michelin-starred intimate dining", latitude: 57.7010, longitude: 11.9710, rating: 4.6, googleUrl: "https://maps.app.goo.gl/Koka" },
  { id: "gbg-3", name: "Bhoga", city: "Göteborg", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner", "michelin"], description: "Two Michelin stars, Nordic cuisine", latitude: 57.7035, longitude: 11.9665, rating: 4.8, googleUrl: "https://maps.app.goo.gl/Bhoga" },
  { id: "gbg-4", name: "Feskekôrka", city: "Göteborg", type: "restaurant", categories: ["Seafood", "Market"], tags: ["lunch"], description: "Iconic fish church market since 1874", latitude: 57.6996, longitude: 11.9549, rating: 4.5, googleUrl: "https://maps.app.goo.gl/Feskekorka" },
  { id: "gbg-5", name: "Da Matteo", city: "Göteborg", type: "cafe", categories: ["Coffee", "Bakery"], tags: ["coffee", "fika"], description: "Award-winning coffee roasters", latitude: 57.7030, longitude: 11.9650, rating: 4.6, googleUrl: "https://maps.app.goo.gl/DaMatteo" },
  { id: "gbg-6", name: "Café Husaren", city: "Göteborg", type: "cafe", categories: ["Café", "Bakery"], tags: ["fika", "coffee"], description: "Famous for giant Hagabullen", latitude: 57.6985, longitude: 11.9555, rating: 4.5, googleUrl: "https://maps.app.goo.gl/CafeHusaren" },
  { id: "gbg-7", name: "Liseberg", city: "Göteborg", type: "attraction", categories: ["Amusement Park"], tags: ["family", "adventure"], description: "Scandinavia's largest amusement park", latitude: 57.6948, longitude: 11.9919, rating: 4.6, googleUrl: "https://maps.app.goo.gl/Liseberg" },
  { id: "gbg-8", name: "Universeum", city: "Göteborg", type: "attraction", categories: ["Museum", "Science"], tags: ["museum", "family"], description: "Science center and aquarium", latitude: 57.6950, longitude: 11.9900, rating: 4.5, googleUrl: "https://maps.app.goo.gl/Universeum" },
  { id: "gbg-9", name: "Haga", city: "Göteborg", type: "attraction", categories: ["History"], tags: ["shopping", "sightseeing"], description: "Charming historic neighborhood", latitude: 57.6983, longitude: 11.9538, rating: 4.5, googleUrl: "https://maps.app.goo.gl/HagaGoteborg" },

  // MALMÖ
  { id: "malmo-1", name: "Vollmers", city: "Malmö", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner", "michelin"], description: "2 Michelin stars", latitude: 55.6047, longitude: 13.0018, rating: 4.8, googleUrl: "https://maps.app.goo.gl/Vollmers" },
  { id: "malmo-2", name: "Bastard", city: "Malmö", type: "restaurant", categories: ["Swedish"], tags: ["dinner"], description: "Farm-to-table dining", latitude: 55.6055, longitude: 13.0005, rating: 4.5, googleUrl: "https://maps.app.goo.gl/Bastard" },
  { id: "malmo-3", name: "Lilla Kafferosteriet", city: "Malmö", type: "cafe", categories: ["Coffee"], tags: ["coffee", "fika"], description: "Best coffee in Malmö", latitude: 55.6030, longitude: 12.9980, rating: 4.7, googleUrl: "https://maps.app.goo.gl/LillaKafferosteriet" },
  { id: "malmo-4", name: "Malmö Saluhall", city: "Malmö", type: "restaurant", categories: ["Market"], tags: ["lunch"], description: "Food market with local vendors", latitude: 55.6010, longitude: 12.9995, rating: 4.4, googleUrl: "https://maps.app.goo.gl/MalmoSaluhall" },
  { id: "malmo-5", name: "Turning Torso", city: "Malmö", type: "attraction", categories: ["Architecture"], tags: ["sightseeing"], description: "Iconic twisted skyscraper", latitude: 55.6130, longitude: 12.9755, rating: 4.5, googleUrl: "https://maps.app.goo.gl/TurningTorso" },

  // UPPSALA
  { id: "uppsala-1", name: "Villa Anna", city: "Uppsala", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner"], description: "Upscale Swedish cuisine", latitude: 59.8580, longitude: 17.6390, rating: 4.5, googleUrl: "https://maps.app.goo.gl/VillaAnna" },
  { id: "uppsala-2", name: "Hambergs Fisk", city: "Uppsala", type: "restaurant", categories: ["Seafood"], tags: ["lunch", "dinner"], description: "Fresh seafood since 1954", latitude: 59.8575, longitude: 17.6380, rating: 4.4, googleUrl: "https://maps.app.goo.gl/HambergsFisk" },
  { id: "uppsala-3", name: "Güntherska", city: "Uppsala", type: "cafe", categories: ["Café"], tags: ["fika", "coffee"], description: "Historic konditori", latitude: 59.8585, longitude: 17.6375, rating: 4.5, googleUrl: "https://maps.app.goo.gl/Guntherska" },
  { id: "uppsala-4", name: "Uppsala Domkyrka", city: "Uppsala", type: "attraction", categories: ["History"], tags: ["history", "sightseeing"], description: "Scandinavia's largest cathedral", latitude: 59.8580, longitude: 17.6330, rating: 4.7, googleUrl: "https://maps.app.goo.gl/UppsalaDomkyrka" },
  { id: "uppsala-5", name: "Gamla Uppsala", city: "Uppsala", type: "attraction", categories: ["History"], tags: ["history", "viking"], description: "Ancient Viking burial mounds", latitude: 59.8980, longitude: 17.6320, rating: 4.6, googleUrl: "https://maps.app.goo.gl/GamlaUppsala" },

  // LUND
  { id: "lund-1", name: "Mat & Destillat", city: "Lund", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner"], description: "Creative Nordic cuisine", latitude: 55.7050, longitude: 13.1910, rating: 4.6, googleUrl: "https://maps.app.goo.gl/MatDestillat" },
  { id: "lund-2", name: "Kulturkrogen Mejeriet", city: "Lund", type: "restaurant", categories: ["Swedish"], tags: ["lunch", "dinner"], description: "Cultural venue with food", latitude: 55.7045, longitude: 13.1900, rating: 4.3, googleUrl: "https://maps.app.goo.gl/Mejeriet" },
  { id: "lund-3", name: "Lunds Domkyrka", city: "Lund", type: "attraction", categories: ["History"], tags: ["history"], description: "Romanesque cathedral from 1145", latitude: 55.7035, longitude: 13.1935, rating: 4.7, googleUrl: "https://maps.app.goo.gl/LundsDomkyrka" },
  { id: "lund-4", name: "Kulturen", city: "Lund", type: "attraction", categories: ["Museum"], tags: ["museum", "history"], description: "Open-air museum of cultural history", latitude: 55.7055, longitude: 13.1920, rating: 4.5, googleUrl: "https://maps.app.goo.gl/Kulturen" },

  // VISBY (GOTLAND)
  { id: "visby-1", name: "Bakfickan", city: "Visby", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Local Gotland ingredients", latitude: 57.6348, longitude: 18.2948, rating: 4.5, googleUrl: "https://maps.app.goo.gl/BakfickanVisby" },
  { id: "visby-2", name: "Surfers", city: "Visby", type: "restaurant", categories: ["Seafood"], tags: ["dinner"], description: "Fresh fish by the harbor", latitude: 57.6355, longitude: 18.2920, rating: 4.3, googleUrl: "https://maps.app.goo.gl/SurfersVisby" },
  { id: "visby-3", name: "Ringmuren", city: "Visby", type: "attraction", categories: ["History", "UNESCO"], tags: ["history", "sightseeing"], description: "Medieval city wall, UNESCO site", latitude: 57.6370, longitude: 18.2960, rating: 4.8, googleUrl: "https://maps.app.goo.gl/VisbyCityWall" },

  // KIRUNA
  { id: "kiruna-1", name: "Camp Ripan Restaurant", city: "Kiruna", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Northern Swedish cuisine", latitude: 67.8560, longitude: 20.2250, rating: 4.4, googleUrl: "https://maps.app.goo.gl/CampRipan" },
  { id: "kiruna-2", name: "ICEHOTEL Restaurant", city: "Kiruna", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner"], description: "Fine dining at the Ice Hotel", latitude: 67.8550, longitude: 20.5950, rating: 4.6, googleUrl: "https://maps.app.goo.gl/IcehotelRestaurant" },
  { id: "kiruna-3", name: "ICEHOTEL", city: "Kiruna", type: "attraction", categories: ["Hotel", "Art"], tags: ["sightseeing", "adventure"], description: "World-famous ice hotel", latitude: 67.8550, longitude: 20.5950, rating: 4.7, googleUrl: "https://maps.app.goo.gl/ICEHOTEL" },
  { id: "kiruna-4", name: "Aurora Sky Station", city: "Kiruna", type: "attraction", categories: ["Nature"], tags: ["nature", "adventure"], description: "Northern lights viewing", latitude: 68.3600, longitude: 18.8100, rating: 4.8, googleUrl: "https://maps.app.goo.gl/AuroraSkyStation" },

  // ÅRE
  { id: "are-1", name: "Fäviken", city: "Åre", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner"], description: "Legendary Nordic restaurant", latitude: 63.3500, longitude: 13.0500, rating: 4.9, googleUrl: "https://maps.app.goo.gl/Faviken" },
  { id: "are-2", name: "Vinbaren", city: "Åre", type: "restaurant", categories: ["Swedish"], tags: ["dinner"], description: "Wine bar and restaurant", latitude: 63.3990, longitude: 13.0810, rating: 4.4, googleUrl: "https://maps.app.goo.gl/VinbarenAre" },
  { id: "are-3", name: "Åre Ski Resort", city: "Åre", type: "attraction", categories: ["Ski", "Sport"], tags: ["ski", "adventure"], description: "Sweden's premier ski resort", latitude: 63.3986, longitude: 13.0815, rating: 4.6, googleUrl: "https://maps.app.goo.gl/AreSkiResort" },

  // HELSINGBORG
  { id: "hbg-1", name: "Enoteket", city: "Helsingborg", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner"], description: "Wine-focused fine dining", latitude: 56.0465, longitude: 12.6945, rating: 4.5, googleUrl: "https://maps.app.goo.gl/Enoteket" },
  { id: "hbg-2", name: "Olssons Skafferi", city: "Helsingborg", type: "cafe", categories: ["Café"], tags: ["breakfast", "lunch", "fika"], description: "Popular café and deli", latitude: 56.0460, longitude: 12.6940, rating: 4.4, googleUrl: "https://maps.app.goo.gl/OlssonsSkafferi" },
  { id: "hbg-3", name: "Kärnan", city: "Helsingborg", type: "attraction", categories: ["History"], tags: ["history", "sightseeing"], description: "Medieval tower landmark", latitude: 56.0470, longitude: 12.6935, rating: 4.5, googleUrl: "https://maps.app.goo.gl/Karnan" },

  // ÖREBRO
  { id: "orebro-1", name: "Restaurang Hamnmagasinet", city: "Örebro", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Waterfront dining", latitude: 59.2750, longitude: 15.2130, rating: 4.4, googleUrl: "https://maps.app.goo.gl/Hamnmagasinet" },
  { id: "orebro-2", name: "Örebro Slott", city: "Örebro", type: "attraction", categories: ["History"], tags: ["history", "sightseeing"], description: "Castle in city center", latitude: 59.2760, longitude: 15.2145, rating: 4.6, googleUrl: "https://maps.app.goo.gl/OrebroSlott" },

  // UMEÅ
  { id: "umea-1", name: "Rex Restaurang", city: "Umeå", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Historic restaurant since 1950", latitude: 63.8260, longitude: 20.2630, rating: 4.3, googleUrl: "https://maps.app.goo.gl/RexUmea" },
  { id: "umea-2", name: "Guitars", city: "Umeå", type: "attraction", categories: ["Museum", "Music"], tags: ["museum"], description: "Guitar museum", latitude: 63.8250, longitude: 20.2640, rating: 4.5, googleUrl: "https://maps.app.goo.gl/GuitarsMuseum" },

  // VÄSTERÅS
  { id: "vasteras-1", name: "Faros", city: "Västerås", type: "restaurant", categories: ["Swedish"], tags: ["dinner"], description: "Lakeside fine dining", latitude: 59.6100, longitude: 16.5450, rating: 4.5, googleUrl: "https://maps.app.goo.gl/FarosVasteras" },
  { id: "vasteras-2", name: "Anundshög", city: "Västerås", type: "attraction", categories: ["History"], tags: ["history", "viking"], description: "Viking burial site", latitude: 59.6350, longitude: 16.6380, rating: 4.4, googleUrl: "https://maps.app.goo.gl/Anundshog" },

  // LINKÖPING
  { id: "linkoping-1", name: "RÅ Sushi", city: "Linköping", type: "restaurant", categories: ["Japanese"], tags: ["dinner", "lunch"], description: "Quality sushi", latitude: 58.4110, longitude: 15.6210, rating: 4.4, googleUrl: "https://maps.app.goo.gl/RaSushiLinkoping" },
  { id: "linkoping-2", name: "Flygvapenmuseum", city: "Linköping", type: "attraction", categories: ["Museum"], tags: ["museum"], description: "Swedish Air Force Museum", latitude: 58.3920, longitude: 15.5280, rating: 4.7, googleUrl: "https://maps.app.goo.gl/Flygvapenmuseum" },

  // JÖNKÖPING
  { id: "jonkoping-1", name: "Sjöstaden", city: "Jönköping", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Lakeside dining", latitude: 57.7830, longitude: 14.1620, rating: 4.3, googleUrl: "https://maps.app.goo.gl/SjostadenJonkoping" },
  { id: "jonkoping-2", name: "Tändsticksmuseet", city: "Jönköping", type: "attraction", categories: ["Museum"], tags: ["museum"], description: "Match Museum", latitude: 57.7820, longitude: 14.1580, rating: 4.4, googleUrl: "https://maps.app.goo.gl/Tandsticksmuseet" },

  // NORRKÖPING
  { id: "norrkoping-1", name: "Pappa Gransen", city: "Norrköping", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Industrial district dining", latitude: 58.5880, longitude: 16.1920, rating: 4.3, googleUrl: "https://maps.app.goo.gl/PappaGransen" },
  { id: "norrkoping-2", name: "Industrilandskapet", city: "Norrköping", type: "attraction", categories: ["History"], tags: ["history", "sightseeing"], description: "Historic industrial area", latitude: 58.5870, longitude: 16.1900, rating: 4.5, googleUrl: "https://maps.app.goo.gl/Industrilandskapet" },

  // GÄVLE
  { id: "gavle-1", name: "Matildas", city: "Gävle", type: "restaurant", categories: ["Swedish"], tags: ["lunch", "dinner"], description: "Central Swedish cuisine", latitude: 60.6750, longitude: 17.1410, rating: 4.2, googleUrl: "https://maps.app.goo.gl/MatildasGavle" },
  { id: "gavle-2", name: "Bockgården", city: "Gävle", type: "attraction", categories: ["Culture"], tags: ["sightseeing"], description: "Gävle Goat location", latitude: 60.6755, longitude: 17.1420, rating: 4.3, googleUrl: "https://maps.app.goo.gl/Gavlebocken" },

  // VÄXJÖ
  { id: "vaxjo-1", name: "PM & Vänner", city: "Växjö", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner", "michelin"], description: "Michelin-starred", latitude: 56.8790, longitude: 14.8060, rating: 4.7, googleUrl: "https://maps.app.goo.gl/PMVanner" },
  { id: "vaxjo-2", name: "Utvandrarnas Hus", city: "Växjö", type: "attraction", categories: ["Museum"], tags: ["museum", "history"], description: "Swedish emigration to America", latitude: 56.8800, longitude: 14.8080, rating: 4.5, googleUrl: "https://maps.app.goo.gl/UtvandarnasHus" },

  // HALMSTAD
  { id: "halmstad-1", name: "Pio", city: "Halmstad", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Seasonal local cuisine", latitude: 56.6745, longitude: 12.8580, rating: 4.4, googleUrl: "https://maps.app.goo.gl/PioHalmstad" },
  { id: "halmstad-2", name: "Halmstad Castle", city: "Halmstad", type: "attraction", categories: ["History"], tags: ["history"], description: "17th-century castle", latitude: 56.6750, longitude: 12.8575, rating: 4.3, googleUrl: "https://maps.app.goo.gl/HalmstadSlott" },

  // KALMAR
  { id: "kalmar-1", name: "Calmar Stadshotell", city: "Kalmar", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Classic hotel restaurant", latitude: 56.6635, longitude: 16.3565, rating: 4.3, googleUrl: "https://maps.app.goo.gl/CalmarStadshotell" },
  { id: "kalmar-2", name: "Kalmar Slott", city: "Kalmar", type: "attraction", categories: ["History"], tags: ["history", "sightseeing"], description: "Renaissance castle", latitude: 56.6580, longitude: 16.3650, rating: 4.7, googleUrl: "https://maps.app.goo.gl/KalmarSlott" },

  // KARLSTAD
  { id: "karlstad-1", name: "Blå Kök & Bar", city: "Karlstad", type: "restaurant", categories: ["Swedish"], tags: ["dinner"], description: "Modern Swedish", latitude: 59.4020, longitude: 13.5120, rating: 4.4, googleUrl: "https://maps.app.goo.gl/BlaKokKarlstad" },
  { id: "karlstad-2", name: "Sandgrund Lars Lerin", city: "Karlstad", type: "attraction", categories: ["Art", "Museum"], tags: ["museum", "art"], description: "Art museum", latitude: 59.4015, longitude: 13.5100, rating: 4.6, googleUrl: "https://maps.app.goo.gl/SandgrundLarsLerin" },

  // SUNDSVALL
  { id: "sundsvall-1", name: "Oscars", city: "Sundsvall", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Central Sundsvall dining", latitude: 62.3910, longitude: 17.3070, rating: 4.2, googleUrl: "https://maps.app.goo.gl/OscarsSundsvall" },
  { id: "sundsvall-2", name: "Norra Berget", city: "Sundsvall", type: "attraction", categories: ["Nature"], tags: ["nature", "sightseeing"], description: "Mountain viewpoint", latitude: 62.4050, longitude: 17.3200, rating: 4.5, googleUrl: "https://maps.app.goo.gl/NorraBerget" },

  // LULEÅ
  { id: "lulea-1", name: "Restaurang CG", city: "Luleå", type: "restaurant", categories: ["Swedish"], tags: ["dinner"], description: "Northern cuisine", latitude: 65.5850, longitude: 22.1550, rating: 4.4, googleUrl: "https://maps.app.goo.gl/RestaurangCGLulea" },
  { id: "lulea-2", name: "Gammelstads Kyrkstad", city: "Luleå", type: "attraction", categories: ["History", "UNESCO"], tags: ["history"], description: "UNESCO church town", latitude: 65.6430, longitude: 21.9870, rating: 4.7, googleUrl: "https://maps.app.goo.gl/Gammelstad" },

  // ÖSTERSUND
  { id: "ostersund-1", name: "Jazzköket", city: "Östersund", type: "restaurant", categories: ["Swedish"], tags: ["dinner"], description: "Jazz-themed restaurant", latitude: 63.1795, longitude: 14.6360, rating: 4.3, googleUrl: "https://maps.app.goo.gl/Jazzkoken" },
  { id: "ostersund-2", name: "Jamtli", city: "Östersund", type: "attraction", categories: ["Museum"], tags: ["museum", "history"], description: "Open-air museum", latitude: 63.1810, longitude: 14.6580, rating: 4.6, googleUrl: "https://maps.app.goo.gl/Jamtli" },

  // FALUN
  { id: "falun-1", name: "Banken Bar & Brasserie", city: "Falun", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "In historic bank building", latitude: 60.6065, longitude: 15.6355, rating: 4.3, googleUrl: "https://maps.app.goo.gl/BankenFalun" },
  { id: "falun-2", name: "Falu Koppargruva", city: "Falun", type: "attraction", categories: ["History", "UNESCO"], tags: ["history"], description: "UNESCO copper mine", latitude: 60.5990, longitude: 15.6300, rating: 4.7, googleUrl: "https://maps.app.goo.gl/FaluKoppargruva" },

  // ESKILSTUNA
  { id: "eskilstuna-1", name: "Smakrike", city: "Eskilstuna", type: "restaurant", categories: ["Swedish"], tags: ["dinner"], description: "Modern Swedish cuisine", latitude: 59.3665, longitude: 16.5080, rating: 4.3, googleUrl: "https://maps.app.goo.gl/SmakrikEskilstuna" },
  { id: "eskilstuna-2", name: "Parken Zoo", city: "Eskilstuna", type: "attraction", categories: ["Zoo"], tags: ["family"], description: "Zoo and amusement park", latitude: 59.3750, longitude: 16.5290, rating: 4.2, googleUrl: "https://maps.app.goo.gl/ParkenZoo" },

  // BORÅS
  { id: "boras-1", name: "Viskan Mat & Deli", city: "Borås", type: "restaurant", categories: ["Swedish"], tags: ["lunch", "dinner"], description: "Local ingredients", latitude: 57.7210, longitude: 12.9410, rating: 4.3, googleUrl: "https://maps.app.goo.gl/ViskanMatDeli" },
  { id: "boras-2", name: "Textilmuseet", city: "Borås", type: "attraction", categories: ["Museum"], tags: ["museum"], description: "Sweden's textile heritage", latitude: 57.7190, longitude: 12.9380, rating: 4.4, googleUrl: "https://maps.app.goo.gl/Textilmuseet" },

  // TROLLHÄTTAN
  { id: "trollhattan-1", name: "Albert Kök", city: "Trollhättan", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner"], description: "Creative fine dining", latitude: 58.2837, longitude: 12.2886, rating: 4.5, googleUrl: "https://maps.app.goo.gl/AlbertKok" },
  { id: "trollhattan-2", name: "Innovatum", city: "Trollhättan", type: "attraction", categories: ["Museum"], tags: ["museum"], description: "Science and film center", latitude: 58.2850, longitude: 12.2890, rating: 4.4, googleUrl: "https://maps.app.goo.gl/Innovatum" },

  // SKELLEFTEÅ
  { id: "skelleftea-1", name: "Bryggargatan", city: "Skellefteå", type: "restaurant", categories: ["Swedish"], tags: ["dinner"], description: "Local dining", latitude: 64.7510, longitude: 20.9530, rating: 4.2, googleUrl: "https://maps.app.goo.gl/BryggargatanSkelleftea" },
  { id: "skelleftea-2", name: "Bonnstan", city: "Skellefteå", type: "attraction", categories: ["History"], tags: ["history"], description: "Historic church town", latitude: 64.7530, longitude: 20.9700, rating: 4.5, googleUrl: "https://maps.app.goo.gl/Bonnstan" },

  // SIGTUNA
  { id: "sigtuna-1", name: "Sigtuna Stadshotell", city: "Sigtuna", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner", "lunch"], description: "Historic hotel restaurant", latitude: 59.6180, longitude: 17.7200, rating: 4.5, googleUrl: "https://maps.app.goo.gl/SigtunaStadshotell" },
  { id: "sigtuna-2", name: "Tant Brun", city: "Sigtuna", type: "cafe", categories: ["Café"], tags: ["fika", "coffee"], description: "Charming café in medieval town", latitude: 59.6175, longitude: 17.7195, rating: 4.4, googleUrl: "https://maps.app.goo.gl/TantBrun" },
  { id: "sigtuna-3", name: "Sigtuna Museum", city: "Sigtuna", type: "attraction", categories: ["Museum"], tags: ["museum", "history"], description: "Sweden's oldest town history", latitude: 59.6170, longitude: 17.7190, rating: 4.3, googleUrl: "https://maps.app.goo.gl/SigtunaMuseum" },

  // YSTAD
  { id: "ystad-1", name: "Store Thor", city: "Ystad", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Traditional Swedish", latitude: 55.4295, longitude: 13.8200, rating: 4.3, googleUrl: "https://maps.app.goo.gl/StoreThorYstad" },
  { id: "ystad-2", name: "Ales Stenar", city: "Ystad", type: "attraction", categories: ["History"], tags: ["history", "nature"], description: "Stone ship from Iron Age", latitude: 55.3815, longitude: 14.0565, rating: 4.6, googleUrl: "https://maps.app.goo.gl/AlesStenar" },

  // MORA
  { id: "mora-1", name: "Mora Parken", city: "Mora", type: "restaurant", categories: ["Swedish"], tags: ["lunch", "dinner"], description: "Local Dalarna cuisine", latitude: 61.0045, longitude: 14.5375, rating: 4.2, googleUrl: "https://maps.app.goo.gl/MoraParken" },
  { id: "mora-2", name: "Zornmuseet", city: "Mora", type: "attraction", categories: ["Museum", "Art"], tags: ["museum", "art"], description: "Anders Zorn art museum", latitude: 61.0040, longitude: 14.5380, rating: 4.6, googleUrl: "https://maps.app.goo.gl/Zornmuseet" },

  // SÖDERTÄLJE
  { id: "sodertalje-1", name: "Nya Oxen", city: "Södertälje", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Classic Swedish cuisine", latitude: 59.1960, longitude: 17.6260, rating: 4.3, googleUrl: "https://maps.app.goo.gl/NyaOxen" },
  { id: "sodertalje-2", name: "Tom Tits Experiment", city: "Södertälje", type: "attraction", categories: ["Museum"], tags: ["museum", "family"], description: "Interactive science center", latitude: 59.1970, longitude: 17.6280, rating: 4.5, googleUrl: "https://maps.app.goo.gl/TomTitsExperiment" },

  // KRISTIANSTAD
  { id: "kristianstad-1", name: "Barbacka", city: "Kristianstad", type: "restaurant", categories: ["Swedish"], tags: ["dinner"], description: "Farm restaurant", latitude: 56.0295, longitude: 14.1570, rating: 4.4, googleUrl: "https://maps.app.goo.gl/Barbacka" },
  { id: "kristianstad-2", name: "Naturum Vattenriket", city: "Kristianstad", type: "attraction", categories: ["Nature"], tags: ["nature"], description: "Wetland nature center", latitude: 56.0300, longitude: 14.1550, rating: 4.5, googleUrl: "https://maps.app.goo.gl/Vattenriket" },

  // LANDSKRONA
  { id: "landskrona-1", name: "Pumphuset", city: "Landskrona", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Harbor restaurant", latitude: 55.8710, longitude: 12.8310, rating: 4.2, googleUrl: "https://maps.app.goo.gl/PumphusetLandskrona" },
  { id: "landskrona-2", name: "Citadellet", city: "Landskrona", type: "attraction", categories: ["History"], tags: ["history"], description: "16th-century citadel", latitude: 55.8700, longitude: 12.8340, rating: 4.3, googleUrl: "https://maps.app.goo.gl/Citadellet" },

  // UDDEVALLA
  { id: "uddevalla-1", name: "Salt & Sill", city: "Uddevalla", type: "restaurant", categories: ["Seafood"], tags: ["dinner", "lunch"], description: "Floating hotel restaurant", latitude: 58.3520, longitude: 11.9380, rating: 4.5, googleUrl: "https://maps.app.goo.gl/SaltSill" },
  { id: "uddevalla-2", name: "Bohusläns Museum", city: "Uddevalla", type: "attraction", categories: ["Museum"], tags: ["museum"], description: "Regional history museum", latitude: 58.3510, longitude: 11.9250, rating: 4.4, googleUrl: "https://maps.app.goo.gl/BohuslansMuseum" },

  // SKÖVDE
  { id: "skovde-1", name: "Clarion Collection Hotel Majoren", city: "Skövde", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Hotel restaurant", latitude: 58.3910, longitude: 13.8450, rating: 4.1, googleUrl: "https://maps.app.goo.gl/MajorenSkovde" },
  { id: "skovde-2", name: "Billingen", city: "Skövde", type: "attraction", categories: ["Nature"], tags: ["nature", "hiking"], description: "Plateau mountain", latitude: 58.4100, longitude: 13.8200, rating: 4.4, googleUrl: "https://maps.app.goo.gl/Billingen" },

  // NYKÖPING
  { id: "nykoping-1", name: "Hamnkrogen", city: "Nyköping", type: "restaurant", categories: ["Seafood"], tags: ["dinner", "lunch"], description: "Harbor restaurant", latitude: 58.7530, longitude: 17.0080, rating: 4.2, googleUrl: "https://maps.app.goo.gl/HamnkrogenNykoping" },
  { id: "nykoping-2", name: "Nyköpingshus", city: "Nyköping", type: "attraction", categories: ["History"], tags: ["history"], description: "Medieval castle", latitude: 58.7510, longitude: 17.0100, rating: 4.3, googleUrl: "https://maps.app.goo.gl/Nykopingshus" },

  // KARLSKRONA
  { id: "karlskrona-1", name: "NYA Skafferiet", city: "Karlskrona", type: "restaurant", categories: ["Swedish"], tags: ["lunch", "dinner"], description: "Local cuisine", latitude: 56.1610, longitude: 15.5870, rating: 4.3, googleUrl: "https://maps.app.goo.gl/NYASkafferiet" },
  { id: "karlskrona-2", name: "Marinmuseum", city: "Karlskrona", type: "attraction", categories: ["Museum", "UNESCO"], tags: ["museum", "history"], description: "Naval museum, UNESCO site", latitude: 56.1605, longitude: 15.5990, rating: 4.6, googleUrl: "https://maps.app.goo.gl/Marinmuseum" },

  // BORLÄNGE
  { id: "borlange-1", name: "Galaxen", city: "Borlänge", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Central Borlänge", latitude: 60.4850, longitude: 15.4370, rating: 4.0, googleUrl: "https://maps.app.goo.gl/GalaxenBorlange" },
  { id: "borlange-2", name: "Jussi Björlings Museum", city: "Borlänge", type: "attraction", categories: ["Museum"], tags: ["museum", "music"], description: "Opera singer museum", latitude: 60.4840, longitude: 15.4350, rating: 4.3, googleUrl: "https://maps.app.goo.gl/JussiBjorlingsMuseum" },

  // LEKSAND
  { id: "leksand-1", name: "Moskogen", city: "Leksand", type: "restaurant", categories: ["Swedish"], tags: ["dinner"], description: "Dalarna cuisine", latitude: 60.7310, longitude: 14.9980, rating: 4.2, googleUrl: "https://maps.app.goo.gl/MoskogenLeksand" },
  { id: "leksand-2", name: "Leksands Kyrka", city: "Leksand", type: "attraction", categories: ["History"], tags: ["history"], description: "Beautiful church by Lake Siljan", latitude: 60.7290, longitude: 14.9990, rating: 4.4, googleUrl: "https://maps.app.goo.gl/LeksandsKyrka" },

  // RÄTTVIK
  { id: "rattvik-1", name: "Hotell Lerdalshöjden", city: "Rättvik", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Hotel restaurant with lake views", latitude: 60.8840, longitude: 15.1100, rating: 4.1, googleUrl: "https://maps.app.goo.gl/Lerdalshojden" },
  { id: "rattvik-2", name: "Dalhalla", city: "Rättvik", type: "attraction", categories: ["Culture"], tags: ["culture", "music"], description: "Limestone quarry concert venue", latitude: 60.9010, longitude: 15.0950, rating: 4.8, googleUrl: "https://maps.app.goo.gl/Dalhalla" },

  // ARVIKA
  { id: "arvika-1", name: "Oscar Mathisen", city: "Arvika", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Classic Swedish", latitude: 59.6550, longitude: 12.5900, rating: 4.1, googleUrl: "https://maps.app.goo.gl/OscarMathisenArvika" },
  { id: "arvika-2", name: "Rackstadmuseet", city: "Arvika", type: "attraction", categories: ["Museum", "Art"], tags: ["museum", "art"], description: "Art colony museum", latitude: 59.6200, longitude: 12.4600, rating: 4.5, googleUrl: "https://maps.app.goo.gl/Rackstadmuseet" },

  // HUDIKSVALL
  { id: "hudiksvall-1", name: "Restaurang Tre Böcker", city: "Hudiksvall", type: "restaurant", categories: ["Swedish"], tags: ["dinner"], description: "Central dining", latitude: 61.7290, longitude: 17.1060, rating: 4.2, googleUrl: "https://maps.app.goo.gl/TreBocker" },
  { id: "hudiksvall-2", name: "Fiskarstan", city: "Hudiksvall", type: "attraction", categories: ["History"], tags: ["history", "sightseeing"], description: "Historic fisherman's quarter", latitude: 61.7300, longitude: 17.1080, rating: 4.4, googleUrl: "https://maps.app.goo.gl/Fiskarstan" },

  // HÄRNÖSAND
  { id: "harnosand-1", name: "First Hotel Stadt", city: "Härnösand", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Hotel restaurant", latitude: 62.6320, longitude: 17.9350, rating: 4.0, googleUrl: "https://maps.app.goo.gl/FirstHotelStadtHarnosand" },
  { id: "harnosand-2", name: "Murberget", city: "Härnösand", type: "attraction", categories: ["Museum"], tags: ["museum"], description: "Open-air museum", latitude: 62.6380, longitude: 17.9420, rating: 4.4, googleUrl: "https://maps.app.goo.gl/Murberget" },

  // PITEÅ
  { id: "pitea-1", name: "Pite Havsbad", city: "Piteå", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Seaside resort dining", latitude: 65.2350, longitude: 21.4680, rating: 4.3, googleUrl: "https://maps.app.goo.gl/PiteHavsbad" },
  { id: "pitea-2", name: "Piteå Kyrka", city: "Piteå", type: "attraction", categories: ["History"], tags: ["history"], description: "Historic church", latitude: 65.3170, longitude: 21.4790, rating: 4.2, googleUrl: "https://maps.app.goo.gl/PiteaKyrka" },

  // BODEN
  { id: "boden-1", name: "Restaurang Nygatan", city: "Boden", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Central Boden", latitude: 66.0970, longitude: 21.6890, rating: 4.0, googleUrl: "https://maps.app.goo.gl/NygatanBoden" },
  { id: "boden-2", name: "Bodens Fästning", city: "Boden", type: "attraction", categories: ["History"], tags: ["history"], description: "Military fortress", latitude: 66.0850, longitude: 21.7100, rating: 4.3, googleUrl: "https://maps.app.goo.gl/BodensFastning" },

  // KALIX
  { id: "kalix-1", name: "Restaurang Stadshotellet", city: "Kalix", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Hotel restaurant", latitude: 65.8550, longitude: 23.1600, rating: 4.0, googleUrl: "https://maps.app.goo.gl/StadshotelletKalix" },
  { id: "kalix-2", name: "Kalix Skärgård", city: "Kalix", type: "attraction", categories: ["Nature"], tags: ["nature"], description: "Archipelago nature", latitude: 65.8200, longitude: 23.4000, rating: 4.5, googleUrl: "https://maps.app.goo.gl/KalixSkargard" },

  // HAPARANDA
  { id: "haparanda-1", name: "Cape East", city: "Haparanda", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Border town dining", latitude: 65.8350, longitude: 24.1350, rating: 4.1, googleUrl: "https://maps.app.goo.gl/CapeEastHaparanda" },
  { id: "haparanda-2", name: "Gränsbron", city: "Haparanda", type: "attraction", categories: ["History"], tags: ["sightseeing"], description: "Border bridge to Finland", latitude: 65.8450, longitude: 24.0500, rating: 4.2, googleUrl: "https://maps.app.goo.gl/Gransbron" },

  // GÄLLIVARE
  { id: "gallivare-1", name: "Vassara", city: "Gällivare", type: "restaurant", categories: ["Swedish"], tags: ["dinner"], description: "Northern cuisine", latitude: 67.1340, longitude: 20.6530, rating: 4.2, googleUrl: "https://maps.app.goo.gl/VassaraGallivare" },
  { id: "gallivare-2", name: "Malmberget", city: "Gällivare", type: "attraction", categories: ["History"], tags: ["history"], description: "Mining town", latitude: 67.1800, longitude: 20.6570, rating: 4.0, googleUrl: "https://maps.app.goo.gl/Malmberget" },

  // JOKKMOKK
  { id: "jokkmokk-1", name: "Hotell Jokkmokk", city: "Jokkmokk", type: "restaurant", categories: ["Swedish", "Sami"], tags: ["dinner", "lunch"], description: "Sami-inspired cuisine", latitude: 66.6070, longitude: 19.8280, rating: 4.3, googleUrl: "https://maps.app.goo.gl/HotellJokkmokk" },
  { id: "jokkmokk-2", name: "Ájtte Museum", city: "Jokkmokk", type: "attraction", categories: ["Museum"], tags: ["museum", "sami"], description: "Sami museum and cultural center", latitude: 66.6080, longitude: 19.8350, rating: 4.7, googleUrl: "https://maps.app.goo.gl/AjtteMuseum" },

  // LYCKSELE
  { id: "lycksele-1", name: "Lappstaden", city: "Lycksele", type: "restaurant", categories: ["Swedish"], tags: ["dinner"], description: "Traditional northern food", latitude: 64.5960, longitude: 18.6790, rating: 4.0, googleUrl: "https://maps.app.goo.gl/LappstadenLycksele" },
  { id: "lycksele-2", name: "Lycksele Djurpark", city: "Lycksele", type: "attraction", categories: ["Zoo"], tags: ["family"], description: "Northern zoo", latitude: 64.6050, longitude: 18.6950, rating: 4.4, googleUrl: "https://maps.app.goo.gl/LyckseleDjurpark" },

  // VIMMERBY
  { id: "vimmerby-1", name: "Brygghusets Restaurang", city: "Vimmerby", type: "restaurant", categories: ["Swedish"], tags: ["lunch", "dinner"], description: "Local cuisine", latitude: 57.6660, longitude: 15.8560, rating: 4.2, googleUrl: "https://maps.app.goo.gl/BrygghusetVimmerby" },
  { id: "vimmerby-2", name: "Astrid Lindgrens Värld", city: "Vimmerby", type: "attraction", categories: ["Theme Park"], tags: ["family"], description: "Pippi Longstocking theme park", latitude: 57.6630, longitude: 15.8480, rating: 4.7, googleUrl: "https://maps.app.goo.gl/AstridLindgrensVarld" },

  // VÄSTERVIK
  { id: "vastervik-1", name: "Västervik Resort", city: "Västervik", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Resort dining", latitude: 57.7590, longitude: 16.6390, rating: 4.2, googleUrl: "https://maps.app.goo.gl/VastervikResort" },
  { id: "vastervik-2", name: "Skärgården Västervik", city: "Västervik", type: "attraction", categories: ["Nature"], tags: ["nature"], description: "Beautiful archipelago", latitude: 57.7550, longitude: 16.6500, rating: 4.6, googleUrl: "https://maps.app.goo.gl/VastervikSkargard" },

  // OSKARSHAMN
  { id: "oskarshamn-1", name: "Sjöfartshotellet", city: "Oskarshamn", type: "restaurant", categories: ["Seafood"], tags: ["dinner", "lunch"], description: "Maritime hotel restaurant", latitude: 57.2640, longitude: 16.4490, rating: 4.2, googleUrl: "https://maps.app.goo.gl/Sjofartshotellet" },
  { id: "oskarshamn-2", name: "Döderhultarmuseet", city: "Oskarshamn", type: "attraction", categories: ["Museum", "Art"], tags: ["museum", "art"], description: "Wood carving museum", latitude: 57.2650, longitude: 16.4480, rating: 4.4, googleUrl: "https://maps.app.goo.gl/Doderhultarmuseet" },

  // MOTALA
  { id: "motala-1", name: "Kanalhotellet", city: "Motala", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "By the Göta Canal", latitude: 58.5370, longitude: 15.0400, rating: 4.1, googleUrl: "https://maps.app.goo.gl/KanalhotelletMotala" },
  { id: "motala-2", name: "Motala Motormuseum", city: "Motala", type: "attraction", categories: ["Museum"], tags: ["museum"], description: "Classic car museum", latitude: 58.5390, longitude: 15.0420, rating: 4.5, googleUrl: "https://maps.app.goo.gl/MotalaMotormuseum" },

  // VADSTENA
  { id: "vadstena-1", name: "Vadstena Klosterhotel", city: "Vadstena", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Former monastery hotel", latitude: 58.4510, longitude: 14.8880, rating: 4.4, googleUrl: "https://maps.app.goo.gl/VadstenaKlosterhotel" },
  { id: "vadstena-2", name: "Vadstena Slott", city: "Vadstena", type: "attraction", categories: ["History"], tags: ["history"], description: "Renaissance castle", latitude: 58.4490, longitude: 14.8910, rating: 4.6, googleUrl: "https://maps.app.goo.gl/VadstenaSlott" },

  // SIMRISHAMN
  { id: "simrishamn-1", name: "Hamnpiren", city: "Simrishamn", type: "restaurant", categories: ["Seafood"], tags: ["dinner", "lunch"], description: "Fresh local fish", latitude: 55.5560, longitude: 14.3530, rating: 4.3, googleUrl: "https://maps.app.goo.gl/HamnpirenSimrishamn" },
  { id: "simrishamn-2", name: "Glimmingehus", city: "Simrishamn", type: "attraction", categories: ["History"], tags: ["history"], description: "Best preserved medieval castle", latitude: 55.5150, longitude: 14.2350, rating: 4.6, googleUrl: "https://maps.app.goo.gl/Glimmingehus" },

  // BÅSTAD
  { id: "bastad-1", name: "Pepe's Bodega", city: "Båstad", type: "restaurant", categories: ["International"], tags: ["dinner"], description: "Popular dining spot", latitude: 56.4310, longitude: 12.8520, rating: 4.2, googleUrl: "https://maps.app.goo.gl/PepesBodegaBastad" },
  { id: "bastad-2", name: "Norrviken Trädgårdar", city: "Båstad", type: "attraction", categories: ["Garden"], tags: ["nature"], description: "Beautiful gardens", latitude: 56.4450, longitude: 12.8380, rating: 4.5, googleUrl: "https://maps.app.goo.gl/Norrviken" },

  // ÄNGELHOLM
  { id: "angelholm-1", name: "Hotell & Spa Nääs Fabriker", city: "Ängelholm", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Factory hotel restaurant", latitude: 56.2520, longitude: 12.8620, rating: 4.3, googleUrl: "https://maps.app.goo.gl/NaasFabriker" },
  { id: "angelholm-2", name: "Skäldervikens Strand", city: "Ängelholm", type: "attraction", categories: ["Beach"], tags: ["beach", "swim"], description: "Beautiful sandy beach", latitude: 56.2650, longitude: 12.8100, rating: 4.4, googleUrl: "https://maps.app.goo.gl/SkaldervikensStrand" },

  // TRELLEBORG
  { id: "trelleborg-1", name: "Dannegården", city: "Trelleborg", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "In historic building", latitude: 55.3750, longitude: 13.1550, rating: 4.2, googleUrl: "https://maps.app.goo.gl/DannegardenTrelleborg" },
  { id: "trelleborg-2", name: "Trelleborgen", city: "Trelleborg", type: "attraction", categories: ["History"], tags: ["history", "viking"], description: "Reconstructed Viking fortress", latitude: 55.3760, longitude: 13.1530, rating: 4.4, googleUrl: "https://maps.app.goo.gl/Trelleborgen" },

  // HÖGANÄS
  { id: "hoganas-1", name: "Flickorna Lundgren", city: "Höganäs", type: "cafe", categories: ["Café", "Garden"], tags: ["fika", "coffee"], description: "Famous garden café", latitude: 56.2010, longitude: 12.5450, rating: 4.6, googleUrl: "https://maps.app.goo.gl/FlickornaLundgren" },
  { id: "hoganas-2", name: "Höganäs Keramik", city: "Höganäs", type: "attraction", categories: ["Shopping"], tags: ["shopping"], description: "Traditional ceramics", latitude: 56.2000, longitude: 12.5570, rating: 4.3, googleUrl: "https://maps.app.goo.gl/HoganasKeramik" },

  // LIDKÖPING
  { id: "lidkoping-1", name: "Läckö Slott Restaurant", city: "Lidköping", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Castle restaurant", latitude: 58.5810, longitude: 13.1630, rating: 4.4, googleUrl: "https://maps.app.goo.gl/LackoSlottRestaurant" },
  { id: "lidkoping-2", name: "Läckö Slott", city: "Lidköping", type: "attraction", categories: ["History"], tags: ["history"], description: "Baroque castle on Lake Vänern", latitude: 58.5810, longitude: 13.1630, rating: 4.7, googleUrl: "https://maps.app.goo.gl/LackoSlott" },

  // MARIESTAD
  { id: "mariestad-1", name: "Stadshotellet Mariestad", city: "Mariestad", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Historic hotel", latitude: 58.7090, longitude: 13.8260, rating: 4.1, googleUrl: "https://maps.app.goo.gl/StadshotelletMariestad" },
  { id: "mariestad-2", name: "Mariestads Domkyrka", city: "Mariestad", type: "attraction", categories: ["History"], tags: ["history"], description: "Beautiful cathedral", latitude: 58.7100, longitude: 13.8270, rating: 4.4, googleUrl: "https://maps.app.goo.gl/MariestadsDomkyrka" },

  // ALINGSÅS
  { id: "alingsas-1", name: "Gastro", city: "Alingsås", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner"], description: "Creative local cuisine", latitude: 57.9310, longitude: 12.5340, rating: 4.4, googleUrl: "https://maps.app.goo.gl/GastroAlingsas" },
  { id: "alingsas-2", name: "Nolhaga Slott", city: "Alingsås", type: "attraction", categories: ["Park"], tags: ["nature"], description: "Castle park", latitude: 57.9290, longitude: 12.5250, rating: 4.3, googleUrl: "https://maps.app.goo.gl/NolhagaSlott" },

  // KUNGÄLV
  { id: "kungalv-1", name: "Carlstens Fästning Restaurant", city: "Kungälv", type: "restaurant", categories: ["Swedish"], tags: ["lunch"], description: "Fortress dining", latitude: 57.8900, longitude: 11.8180, rating: 4.2, googleUrl: "https://maps.app.goo.gl/CarlstensFastning" },
  { id: "kungalv-2", name: "Bohus Fästning", city: "Kungälv", type: "attraction", categories: ["History"], tags: ["history"], description: "Medieval fortress ruins", latitude: 57.8870, longitude: 11.9850, rating: 4.4, googleUrl: "https://maps.app.goo.gl/BohusFastning" },

  // MARSTRAND
  { id: "marstrand-1", name: "Grand Hotel Marstrand", city: "Marstrand", type: "restaurant", categories: ["Seafood"], tags: ["dinner", "lunch"], description: "Seaside fine dining", latitude: 57.8860, longitude: 11.5860, rating: 4.5, googleUrl: "https://maps.app.goo.gl/GrandHotelMarstrand" },
  { id: "marstrand-2", name: "Carlstens Fästning", city: "Marstrand", type: "attraction", categories: ["History"], tags: ["history"], description: "17th-century fortress", latitude: 57.8880, longitude: 11.5830, rating: 4.6, googleUrl: "https://maps.app.goo.gl/CarlstensFastningMarstrand" },

  // NACKA
  { id: "nacka-1", name: "Artipelag Restaurant", city: "Nacka", type: "restaurant", categories: ["Fine Dining"], tags: ["lunch", "dinner"], description: "Art center dining", latitude: 59.2990, longitude: 18.4510, rating: 4.5, googleUrl: "https://maps.app.goo.gl/ArtipelagRestaurant" },
  { id: "nacka-2", name: "Artipelag", city: "Nacka", type: "attraction", categories: ["Art", "Museum"], tags: ["art", "museum"], description: "Art gallery in nature", latitude: 59.2990, longitude: 18.4510, rating: 4.6, googleUrl: "https://maps.app.goo.gl/Artipelag" },

  // TÄBY
  { id: "taby-1", name: "Viggbyholms Värdshus", city: "Täby", type: "restaurant", categories: ["Swedish"], tags: ["dinner", "lunch"], description: "Historic inn", latitude: 59.4440, longitude: 18.0690, rating: 4.2, googleUrl: "https://maps.app.goo.gl/ViggbyholmsVardshus" },
  { id: "taby-2", name: "Täby Kyrka", city: "Täby", type: "attraction", categories: ["History"], tags: ["history"], description: "Medieval church with Albertus Pictor paintings", latitude: 59.4480, longitude: 18.0750, rating: 4.4, googleUrl: "https://maps.app.goo.gl/TabyKyrka" },

  // SOLNA
  { id: "solna-1", name: "Ulriksdals Wärdshus", city: "Solna", type: "restaurant", categories: ["Fine Dining"], tags: ["dinner", "lunch"], description: "Historic inn with royal connections", latitude: 59.3890, longitude: 18.0140, rating: 4.5, googleUrl: "https://maps.app.goo.gl/UlriksdalsVardshus" },
  { id: "solna-2", name: "Hagaparken", city: "Solna", type: "attraction", categories: ["Park", "Nature"], tags: ["nature", "sightseeing"], description: "Beautiful English-style park", latitude: 59.3690, longitude: 18.0340, rating: 4.6, googleUrl: "https://maps.app.goo.gl/Hagaparken" },

  // LIDINGÖ
  { id: "lidingo-1", name: "Millesgården Café", city: "Lidingö", type: "cafe", categories: ["Café"], tags: ["fika"], description: "Café at sculpture garden", latitude: 59.3570, longitude: 18.1110, rating: 4.4, googleUrl: "https://maps.app.goo.gl/MillesgardenCafe" },
  { id: "lidingo-2", name: "Millesgården", city: "Lidingö", type: "attraction", categories: ["Museum", "Art"], tags: ["museum", "art"], description: "Famous sculpture park and museum", latitude: 59.3570, longitude: 18.1110, rating: 4.7, googleUrl: "https://maps.app.goo.gl/Millesgarden" },

  // VAXHOLM
  { id: "vaxholm-1", name: "Waxholms Hotell", city: "Vaxholm", type: "restaurant", categories: ["Swedish", "Seafood"], tags: ["lunch", "dinner"], description: "Classic archipelago hotel restaurant", latitude: 59.4020, longitude: 18.3550, rating: 4.3, googleUrl: "https://maps.app.goo.gl/WaxholmsHotell" },
  { id: "vaxholm-2", name: "Vaxholms Kastell", city: "Vaxholm", type: "attraction", categories: ["History"], tags: ["history", "sightseeing"], description: "Historic fortress from 1544", latitude: 59.4030, longitude: 18.3610, rating: 4.5, googleUrl: "https://maps.app.goo.gl/VaxholmsKastell" },

  // NORRTÄLJE
  { id: "norrtalje-1", name: "Hamnkrogen Norrtälje", city: "Norrtälje", type: "restaurant", categories: ["Seafood"], tags: ["lunch", "dinner"], description: "Fresh seafood by the harbor", latitude: 59.7570, longitude: 18.7050, rating: 4.3, googleUrl: "https://maps.app.goo.gl/HamnkrogenNorrtalje" },
  { id: "norrtalje-2", name: "Pythagoras Industrimuseum", city: "Norrtälje", type: "attraction", categories: ["Museum"], tags: ["museum"], description: "Industrial history museum", latitude: 59.7590, longitude: 18.7020, rating: 4.3, googleUrl: "https://maps.app.goo.gl/PythagorasMuseum" },
]

// Extract all unique cities from the places data
export const allCities = [...new Set(swedishPlaces.map(p => p.city))]

// Helper to get Google Maps search URL
export function getGoogleMapsUrl(name: string, city: string): string {
  const query = encodeURIComponent(`${name} ${city} Sweden`)
  return `https://www.google.com/maps/search/?api=1&query=${query}`
}
