// Real Swedish places with actual Google Maps links

export interface Place {
  name: string
  description: string
  category: string
  rating?: number
  coordinates: { lat: number; lng: number }
  googleUrl: string
  city: string
}

// Real places database with actual Google Maps links
export const swedishPlaces: Record<string, Place[]> = {
  stockholm: [
    // Restaurants
    { name: "Pelikan", description: "Iconic Swedish tavern serving traditional husmanskost since 1904", category: "Restaurant", rating: 4.4, coordinates: { lat: 59.3148, lng: 18.0758 }, googleUrl: "https://maps.app.goo.gl/KrPJf6Y8vFnZ6CZQA", city: "Stockholm" },
    { name: "Fotografiska Restaurant", description: "Fine dining with stunning waterfront views at the photography museum", category: "Restaurant", rating: 4.2, coordinates: { lat: 59.3178, lng: 18.0856 }, googleUrl: "https://maps.app.goo.gl/6BQNZ4dWLGXNxGQp6", city: "Stockholm" },
    { name: "Meatballs for the People", description: "The ultimate Swedish meatball experience in Södermalm", category: "Restaurant", rating: 4.3, coordinates: { lat: 59.3177, lng: 18.0696 }, googleUrl: "https://maps.app.goo.gl/1QZ6KVQF8B9wXBKy5", city: "Stockholm" },
    { name: "Sturehof", description: "Classic seafood brasserie since 1897 at Stureplan", category: "Seafood", rating: 4.2, coordinates: { lat: 59.3368, lng: 18.0740 }, googleUrl: "https://maps.app.goo.gl/6yZJkKcRZQZxGvYk8", city: "Stockholm" },
    { name: "Kalf & Hansen", description: "Popular brunch spot with Scandinavian dishes", category: "Restaurant", rating: 4.4, coordinates: { lat: 59.3133, lng: 18.0821 }, googleUrl: "https://maps.app.goo.gl/ZK3QVZHb1Rn5QLXV8", city: "Stockholm" },
    { name: "Rolfs Kök", description: "Cozy neighborhood bistro with seasonal Swedish fare", category: "Restaurant", rating: 4.4, coordinates: { lat: 59.3392, lng: 18.0566 }, googleUrl: "https://maps.app.goo.gl/hXNvGFf9TfLPXHJu5", city: "Stockholm" },
    { name: "Oaxen Slip", description: "Relaxed Nordic bistro cuisine by Michelin-starred chefs", category: "Restaurant", rating: 4.5, coordinates: { lat: 59.3182, lng: 18.1058 }, googleUrl: "https://maps.app.goo.gl/ZvKyQpKqGVK3EYXX6", city: "Stockholm" },
    { name: "Tennstopet", description: "Traditional Swedish pub with hearty classics since 1954", category: "Restaurant", rating: 4.3, coordinates: { lat: 59.3444, lng: 18.0535 }, googleUrl: "https://maps.app.goo.gl/xjvzVf4hCvGLPrFV8", city: "Stockholm" },
    // Cafés
    { name: "Café Saturnus", description: "Famous for Stockholm's largest and best kanelbullar", category: "Café", rating: 4.3, coordinates: { lat: 59.3420, lng: 18.0743 }, googleUrl: "https://maps.app.goo.gl/NfPTK5LkZRnXP3QD9", city: "Stockholm" },
    { name: "Vete-Katten", description: "Traditional Swedish konditori and bakery since 1928", category: "Bakery", rating: 4.4, coordinates: { lat: 59.3351, lng: 18.0691 }, googleUrl: "https://maps.app.goo.gl/qJhA3NYvqbkMwDZi6", city: "Stockholm" },
    { name: "Drop Coffee", description: "World-renowned specialty coffee roasters", category: "Coffee", rating: 4.6, coordinates: { lat: 59.3175, lng: 18.0678 }, googleUrl: "https://maps.app.goo.gl/6gCGVKCfKcCrKNXr5", city: "Stockholm" },
    { name: "Café Pascal", description: "Specialty coffee in a bright minimalist setting", category: "Coffee", rating: 4.5, coordinates: { lat: 59.3434, lng: 18.0545 }, googleUrl: "https://maps.app.goo.gl/gHqJBV8QAHFJ8ZPx9", city: "Stockholm" },
    { name: "Chokladkoppen", description: "Cozy LGBT-friendly café in Gamla Stan's main square", category: "Café", rating: 4.3, coordinates: { lat: 59.3252, lng: 18.0705 }, googleUrl: "https://maps.app.goo.gl/J8Xp5Q6eCjuXcqYr5", city: "Stockholm" },
    { name: "Johan & Nyström", description: "Specialty coffee pioneers in Södermalm", category: "Coffee", rating: 4.5, coordinates: { lat: 59.3176, lng: 18.0717 }, googleUrl: "https://maps.app.goo.gl/DNjQf2HHMbFT5zFd8", city: "Stockholm" },
    { name: "Petrus", description: "Classic Swedish bakery with traditional pastries", category: "Bakery", rating: 4.5, coordinates: { lat: 59.3196, lng: 18.0760 }, googleUrl: "https://maps.app.goo.gl/JqG4x2yqjvkZGNBK6", city: "Stockholm" },
    // Attractions & Nature
    { name: "Skansen", description: "World's oldest open-air museum with historic Swedish buildings", category: "Museum", rating: 4.5, coordinates: { lat: 59.3252, lng: 18.1033 }, googleUrl: "https://maps.app.goo.gl/MEgDdXnvxqPEKVKz7", city: "Stockholm" },
    { name: "Vasa Museum", description: "Home to the perfectly preserved 17th-century warship Vasa", category: "Museum", rating: 4.7, coordinates: { lat: 59.3280, lng: 18.0914 }, googleUrl: "https://maps.app.goo.gl/yNxXxCp4xXnGLXKi6", city: "Stockholm" },
    { name: "Gamla Stan", description: "Medieval old town with cobblestone streets and colorful buildings", category: "History", rating: 4.7, coordinates: { lat: 59.3258, lng: 18.0716 }, googleUrl: "https://maps.app.goo.gl/SxUxSZvJdJbBBiEt5", city: "Stockholm" },
    { name: "ABBA The Museum", description: "Interactive museum dedicated to Sweden's most famous pop group", category: "Museum", rating: 4.5, coordinates: { lat: 59.3243, lng: 18.0916 }, googleUrl: "https://maps.app.goo.gl/Ro5YCnBNMK1GwYq98", city: "Stockholm" },
    { name: "Djurgården", description: "Green island with museums, gardens and nature trails", category: "Nature", rating: 4.8, coordinates: { lat: 59.3266, lng: 18.1147 }, googleUrl: "https://maps.app.goo.gl/rVgEkKm3TqSLhGNt7", city: "Stockholm" },
    { name: "Monteliusvägen", description: "Scenic cliffside walk with panoramic views over the city", category: "Views", rating: 4.8, coordinates: { lat: 59.3203, lng: 18.0591 }, googleUrl: "https://maps.app.goo.gl/WzJrRLB3XEECqwm46", city: "Stockholm" },
    { name: "Fotografiska", description: "World-renowned contemporary photography museum", category: "Museum", rating: 4.5, coordinates: { lat: 59.3178, lng: 18.0856 }, googleUrl: "https://maps.app.goo.gl/Gg4k3sGFbQFr4cxv8", city: "Stockholm" },
    { name: "Royal Palace", description: "Official residence of the Swedish Royal Family with museums", category: "History", rating: 4.5, coordinates: { lat: 59.3268, lng: 18.0717 }, googleUrl: "https://maps.app.goo.gl/QXm3YgpKvHhypHxW6", city: "Stockholm" },
    // Bars
    { name: "Tjoget", description: "Award-winning speakeasy-style cocktail bar", category: "Bar", rating: 4.4, coordinates: { lat: 59.3167, lng: 18.0558 }, googleUrl: "https://maps.app.goo.gl/bRDRB3C6dRqJXDrA9", city: "Stockholm" },
    { name: "Pharmarium", description: "Cocktails served in a beautifully restored old pharmacy", category: "Bar", rating: 4.3, coordinates: { lat: 59.3255, lng: 18.0718 }, googleUrl: "https://maps.app.goo.gl/mSZLxfVYwqvNDNNt5", city: "Stockholm" },
    { name: "Omnipollos Hatt", description: "Craft beer and creative pizza in Södermalm", category: "Pub", rating: 4.4, coordinates: { lat: 59.3128, lng: 18.0830 }, googleUrl: "https://maps.app.goo.gl/NxKqfJQXhJdGXhEV7", city: "Stockholm" },
    { name: "Tak Stockholm", description: "Rooftop bar with stunning city views", category: "Bar", rating: 4.2, coordinates: { lat: 59.3324, lng: 18.0646 }, googleUrl: "https://maps.app.goo.gl/BqYfPfzfJnPg3rWr5", city: "Stockholm" },
  ],
  
  gothenburg: [
    // Restaurants
    { name: "Sjömagasinet", description: "Michelin-starred seafood in a historic harbor warehouse", category: "Fine Dining", rating: 4.5, coordinates: { lat: 57.6898, lng: 11.9015 }, googleUrl: "https://maps.app.goo.gl/CvZnEZGHvPsN8Aq67", city: "Gothenburg" },
    { name: "Feskekôrka", description: "Iconic fish church market hall with fresh seafood since 1874", category: "Seafood", rating: 4.4, coordinates: { lat: 57.6996, lng: 11.9549 }, googleUrl: "https://maps.app.goo.gl/vJYEqFxz8cCvqWdF8", city: "Gothenburg" },
    { name: "Koka", description: "Modern Swedish cuisine in a cozy intimate setting", category: "Restaurant", rating: 4.6, coordinates: { lat: 57.7010, lng: 11.9667 }, googleUrl: "https://maps.app.goo.gl/QzXZX6a3xqXQxqQV9", city: "Gothenburg" },
    { name: "Familjen", description: "Family-style Swedish comfort food in Linné", category: "Restaurant", rating: 4.5, coordinates: { lat: 57.6951, lng: 11.9590 }, googleUrl: "https://maps.app.goo.gl/NGFN8vVvRZdP8SXP6", city: "Gothenburg" },
    { name: "Heaven 23", description: "Famous skybar with legendary king-size shrimp sandwich", category: "Restaurant", rating: 4.2, coordinates: { lat: 57.7066, lng: 11.9708 }, googleUrl: "https://maps.app.goo.gl/GHmq1KM5TqGGXZbK8", city: "Gothenburg" },
    { name: "Trattoria La Strega", description: "Authentic Italian cuisine loved by locals", category: "Restaurant", rating: 4.5, coordinates: { lat: 57.6970, lng: 11.9535 }, googleUrl: "https://maps.app.goo.gl/H5Wkj7JZ5cKJPRkY7", city: "Gothenburg" },
    // Cafés
    { name: "Da Matteo", description: "Award-winning specialty coffee and sourdough bakery", category: "Coffee", rating: 4.5, coordinates: { lat: 57.7033, lng: 11.9641 }, googleUrl: "https://maps.app.goo.gl/Aa8FD5Qw3VqZQRqXA", city: "Gothenburg" },
    { name: "Café Husaren", description: "Home of the giant Hagabullen cinnamon bun", category: "Café", rating: 4.4, coordinates: { lat: 57.6991, lng: 11.9549 }, googleUrl: "https://maps.app.goo.gl/ZrL9hbnMGFJfLnYe8", city: "Gothenburg" },
    { name: "Bräutigams", description: "Historic konditori in charming Haga since 1929", category: "Café", rating: 4.4, coordinates: { lat: 57.6978, lng: 11.9530 }, googleUrl: "https://maps.app.goo.gl/Ld7FWwp3Tfc2bDqD7", city: "Gothenburg" },
    { name: "Kafé Magasinet", description: "Industrial chic coffee house in a former warehouse", category: "Coffee", rating: 4.4, coordinates: { lat: 57.7047, lng: 11.9585 }, googleUrl: "https://maps.app.goo.gl/kPyJYQB3nM8X6Y8z8", city: "Gothenburg" },
    // Attractions
    { name: "Haga", description: "Charming historic neighborhood with wooden houses and boutiques", category: "History", rating: 4.6, coordinates: { lat: 57.6983, lng: 11.9538 }, googleUrl: "https://maps.app.goo.gl/9kWUUQ8Tb6TuJ4jC8", city: "Gothenburg" },
    { name: "Liseberg", description: "Scandinavia's largest and most popular amusement park", category: "Attraction", rating: 4.5, coordinates: { lat: 57.6948, lng: 11.9919 }, googleUrl: "https://maps.app.goo.gl/BPV3v8w4XZnZHdV19", city: "Gothenburg" },
    { name: "Slottsskogen", description: "Large city park with free zoo and natural scenery", category: "Nature", rating: 4.7, coordinates: { lat: 57.6851, lng: 11.9416 }, googleUrl: "https://maps.app.goo.gl/FJNwE8fkvTY3Vpzs9", city: "Gothenburg" },
    { name: "Universeum", description: "Science center with rainforest and aquarium", category: "Museum", rating: 4.4, coordinates: { lat: 57.6956, lng: 11.9875 }, googleUrl: "https://maps.app.goo.gl/P5Q1TwN8NVy6xZLH6", city: "Gothenburg" },
    { name: "Gothenburg Archipelago", description: "Car-free islands accessible by ferry", category: "Nature", rating: 4.8, coordinates: { lat: 57.6400, lng: 11.8100 }, googleUrl: "https://maps.app.goo.gl/5kwpH5kXKQYiTqZz5", city: "Gothenburg" },
    { name: "Konstmuseum", description: "Nordic art museum with works by Rembrandt and Monet", category: "Museum", rating: 4.5, coordinates: { lat: 57.6989, lng: 11.9796 }, googleUrl: "https://maps.app.goo.gl/cXqFjJLTgTqHxfSP7", city: "Gothenburg" },
    // Bars
    { name: "Ölhallen 7:an", description: "Historic beer hall serving drinks since 1868", category: "Pub", rating: 4.3, coordinates: { lat: 57.7050, lng: 11.9660 }, googleUrl: "https://maps.app.goo.gl/6Jfg8FKm5qwHCAzX9", city: "Gothenburg" },
    { name: "Pustervik", description: "Live music venue and bar in Linné", category: "Music", rating: 4.3, coordinates: { lat: 57.6968, lng: 11.9548 }, googleUrl: "https://maps.app.goo.gl/ZNnmSBjgnnVG8Dqx5", city: "Gothenburg" },
  ],
  
  malmö: [
    { name: "Bastard", description: "Farm-to-table dining with inventive shared plates", category: "Restaurant", rating: 4.4, coordinates: { lat: 55.6010, lng: 12.9945 }, googleUrl: "https://maps.app.goo.gl/vz5KVXE1wYqVUqYm7", city: "Malmö" },
    { name: "Vollmers", description: "Two Michelin star modern Nordic fine dining", category: "Fine Dining", rating: 4.7, coordinates: { lat: 55.6045, lng: 13.0015 }, googleUrl: "https://maps.app.goo.gl/XRF7ZHQVqNKG7x2x8", city: "Malmö" },
    { name: "Saltimporten Canteen", description: "Locally sourced seasonal lunch in the harbor", category: "Restaurant", rating: 4.5, coordinates: { lat: 55.6132, lng: 12.9934 }, googleUrl: "https://maps.app.goo.gl/a3G3j5RwFQqJCxcK6", city: "Malmö" },
    { name: "Lilla Kafferosteriet", description: "Tiny specialty coffee roastery in a historic building", category: "Coffee", rating: 4.6, coordinates: { lat: 55.6047, lng: 13.0015 }, googleUrl: "https://maps.app.goo.gl/h2hy2YuL36UJqmLu5", city: "Malmö" },
    { name: "Slottsträdgårdens Kafé", description: "Charming garden café by the castle", category: "Café", rating: 4.5, coordinates: { lat: 55.6047, lng: 12.9891 }, googleUrl: "https://maps.app.goo.gl/ZBhJYBMjwGxA8J8BA", city: "Malmö" },
    { name: "Turning Torso", description: "Iconic 190m twisted skyscraper by Calatrava", category: "Views", rating: 4.4, coordinates: { lat: 55.6129, lng: 12.9756 }, googleUrl: "https://maps.app.goo.gl/cCvNxMkP5hqUKPfQ6", city: "Malmö" },
    { name: "Malmöhus Castle", description: "Renaissance castle housing several museums", category: "History", rating: 4.4, coordinates: { lat: 55.6050, lng: 12.9847 }, googleUrl: "https://maps.app.goo.gl/M7vS3KqBVxvxjdQv5", city: "Malmö" },
    { name: "Ribersborgs Kallbadhus", description: "Historic 1890s ocean bathhouse with sauna", category: "Wellness", rating: 4.5, coordinates: { lat: 55.6086, lng: 12.9587 }, googleUrl: "https://maps.app.goo.gl/KMD4yfPQmLwGvKw27", city: "Malmö" },
    { name: "Möllevångstorget", description: "Vibrant multicultural market square", category: "Market", rating: 4.3, coordinates: { lat: 55.5908, lng: 13.0048 }, googleUrl: "https://maps.app.goo.gl/UMq2HQBK4xxcKNMw5", city: "Malmö" },
    { name: "Folkets Park", description: "Historic people's park with entertainment", category: "Park", rating: 4.2, coordinates: { lat: 55.5869, lng: 13.0028 }, googleUrl: "https://maps.app.goo.gl/rN1v8w9xgYqJPqSQ8", city: "Malmö" },
  ],
  
  uppsala: [
    { name: "Domtrappkällaren", description: "Historic restaurant in atmospheric medieval cellar", category: "Restaurant", rating: 4.3, coordinates: { lat: 59.8583, lng: 17.6316 }, googleUrl: "https://maps.app.goo.gl/9NwqC3hQTxXPBN3d8", city: "Uppsala" },
    { name: "Hambergs Fisk", description: "Fresh seafood restaurant by the river", category: "Seafood", rating: 4.3, coordinates: { lat: 59.8571, lng: 17.6295 }, googleUrl: "https://maps.app.goo.gl/eBw6JMxfVPjHGMWr5", city: "Uppsala" },
    { name: "Güntherska Hovkonditoriet", description: "Royal court bakery since 1884", category: "Café", rating: 4.4, coordinates: { lat: 59.8582, lng: 17.6329 }, googleUrl: "https://maps.app.goo.gl/WPjNQu9ZwTf9RKNV8", city: "Uppsala" },
    { name: "Uppsala Cathedral", description: "Scandinavia's largest and tallest cathedral", category: "History", rating: 4.7, coordinates: { lat: 59.8578, lng: 17.6328 }, googleUrl: "https://maps.app.goo.gl/h3n3cMFRpKz5YPLV9", city: "Uppsala" },
    { name: "Gustavianum", description: "University museum with 17th-century anatomical theater", category: "Museum", rating: 4.5, coordinates: { lat: 59.8582, lng: 17.6312 }, googleUrl: "https://maps.app.goo.gl/LxNhyVXdBwL4GJQZ8", city: "Uppsala" },
    { name: "Gamla Uppsala", description: "Ancient Viking burial mounds and pagan temple site", category: "History", rating: 4.5, coordinates: { lat: 59.8979, lng: 17.6305 }, googleUrl: "https://maps.app.goo.gl/9zQPJjH3vxgq3y7J7", city: "Uppsala" },
    { name: "Botaniska Trädgården", description: "Beautiful university botanical garden since 1655", category: "Nature", rating: 4.6, coordinates: { lat: 59.8650, lng: 17.6275 }, googleUrl: "https://maps.app.goo.gl/m8P3dT4QGJH5wZbT7", city: "Uppsala" },
    { name: "Carolina Rediviva", description: "Historic university library with rare manuscripts", category: "History", rating: 4.5, coordinates: { lat: 59.8555, lng: 17.6315 }, googleUrl: "https://maps.app.goo.gl/CeBZTuSXJBEqVZnH9", city: "Uppsala" },
  ],
  
  visby: [
    { name: "Visby Ringmur", description: "Best-preserved medieval city wall in Scandinavia", category: "History", rating: 4.8, coordinates: { lat: 57.6348, lng: 18.2948 }, googleUrl: "https://maps.app.goo.gl/NkQYB3yqvk8XyKAB7", city: "Visby" },
    { name: "Kränku Visby", description: "Famous bakery with Gotland saffranspannkaka", category: "Bakery", rating: 4.3, coordinates: { lat: 57.6340, lng: 18.2910 }, googleUrl: "https://maps.app.goo.gl/JhyJvVXmGKdTvqnq7", city: "Visby" },
    { name: "Bakfickan", description: "Cozy restaurant with local Gotland ingredients", category: "Restaurant", rating: 4.5, coordinates: { lat: 57.6392, lng: 18.2958 }, googleUrl: "https://maps.app.goo.gl/VHnqPKVXXq8sWb8Z6", city: "Visby" },
    { name: "Gotlands Museum", description: "Viking treasures and island history", category: "Museum", rating: 4.5, coordinates: { lat: 57.6366, lng: 18.2918 }, googleUrl: "https://maps.app.goo.gl/7L5KZbXpTzKYNXgt9", city: "Visby" },
    { name: "Lummelunda Cave", description: "Stunning underground limestone cave system", category: "Nature", rating: 4.4, coordinates: { lat: 57.7316, lng: 18.3912 }, googleUrl: "https://maps.app.goo.gl/pLXWYZPX3VqG7iYh9", city: "Visby" },
    { name: "Tofta Beach", description: "Beautiful sandy beach on Gotland's west coast", category: "Beach", rating: 4.5, coordinates: { lat: 57.5500, lng: 18.1400 }, googleUrl: "https://maps.app.goo.gl/8ZcxJR1UVFnhVQhH9", city: "Visby" },
    { name: "St. Mary's Cathedral", description: "Only medieval church in Visby still in use", category: "History", rating: 4.6, coordinates: { lat: 57.6388, lng: 18.2955 }, googleUrl: "https://maps.app.goo.gl/nH8hk3EZjNXvYfzj9", city: "Visby" },
    { name: "Almedalen", description: "Historic park famous for Sweden's political week", category: "Park", rating: 4.5, coordinates: { lat: 57.6340, lng: 18.2840 }, googleUrl: "https://maps.app.goo.gl/x8cZ5hKqKLvCe6qX6", city: "Visby" },
  ],
  
  kiruna: [
    { name: "ICEHOTEL", description: "World-famous hotel rebuilt from ice every winter", category: "Attraction", rating: 4.4, coordinates: { lat: 67.8489, lng: 20.5949 }, googleUrl: "https://maps.app.goo.gl/dNqhT5dPvDnJHnYS9", city: "Kiruna" },
    { name: "Aurora Sky Station", description: "Northern lights viewing platform in Abisko", category: "Nature", rating: 4.7, coordinates: { lat: 68.3565, lng: 18.8127 }, googleUrl: "https://maps.app.goo.gl/KbYCkVDMm4K6HqKB6", city: "Kiruna" },
    { name: "Kiruna Church", description: "Iconic Sami-inspired wooden church from 1912", category: "History", rating: 4.5, coordinates: { lat: 67.8573, lng: 20.2306 }, googleUrl: "https://maps.app.goo.gl/NJhgVHvZ6BXTLzNW8", city: "Kiruna" },
    { name: "LKAB Visitor Centre", description: "Tour the world's largest underground iron ore mine", category: "Museum", rating: 4.5, coordinates: { lat: 67.8583, lng: 20.2250 }, googleUrl: "https://maps.app.goo.gl/e9X8j3fHxnbFUX6f6", city: "Kiruna" },
    { name: "Kungsleden", description: "Start of Sweden's most famous 440km hiking trail", category: "Hiking", rating: 4.8, coordinates: { lat: 68.3597, lng: 18.7885 }, googleUrl: "https://maps.app.goo.gl/F5xhPLf4QJfMnKrD8", city: "Kiruna" },
    { name: "Abisko National Park", description: "Arctic landscapes and midnight sun", category: "Nature", rating: 4.8, coordinates: { lat: 68.3500, lng: 18.8300 }, googleUrl: "https://maps.app.goo.gl/z1V6sUpqCxHXCNLd6", city: "Kiruna" },
    { name: "Camp Ripan", description: "Northern Lights glamping and traditional Sami experiences", category: "Experience", rating: 4.4, coordinates: { lat: 67.8628, lng: 20.2183 }, googleUrl: "https://maps.app.goo.gl/2LnVc1VnYq7xNM1d6", city: "Kiruna" },
  ],
  
  lund: [
    { name: "Lunds Domkyrka", description: "Romanesque cathedral with astronomical clock from 1145", category: "History", rating: 4.7, coordinates: { lat: 55.7036, lng: 13.1934 }, googleUrl: "https://maps.app.goo.gl/XHpqHhV5pxNXXG2t6", city: "Lund" },
    { name: "Kulturen", description: "Open-air museum with historic buildings and cultural exhibits", category: "Museum", rating: 4.5, coordinates: { lat: 55.7067, lng: 13.1925 }, googleUrl: "https://maps.app.goo.gl/TsJHJvKP2RYvXM4q9", city: "Lund" },
    { name: "Botaniska Trädgården Lund", description: "University botanical garden established in 1690", category: "Nature", rating: 4.6, coordinates: { lat: 55.7090, lng: 13.2003 }, googleUrl: "https://maps.app.goo.gl/E8Nd9nWsKZz9ynZs5", city: "Lund" },
    { name: "Lundagård", description: "Historic university park next to the cathedral", category: "Park", rating: 4.5, coordinates: { lat: 55.7048, lng: 13.1933 }, googleUrl: "https://maps.app.goo.gl/qhqUNBUJNZqhMLJX9", city: "Lund" },
    { name: "Skissernas Museum", description: "Unique museum of artistic sketches and models", category: "Museum", rating: 4.5, coordinates: { lat: 55.7044, lng: 13.1982 }, googleUrl: "https://maps.app.goo.gl/FWXBqnXpgFqRTQwz5", city: "Lund" },
    { name: "Stortorget Lund", description: "Main square with historic buildings and cafés", category: "Square", rating: 4.4, coordinates: { lat: 55.7053, lng: 13.1925 }, googleUrl: "https://maps.app.goo.gl/TvLxHB8n8ByxRg2b9", city: "Lund" },
    { name: "Klostergatan", description: "Charming cobblestone street with boutiques", category: "Shopping", rating: 4.3, coordinates: { lat: 55.7050, lng: 13.1945 }, googleUrl: "https://maps.app.goo.gl/7c4E8nLPqLvZ3XqX9", city: "Lund" },
  ],
}

// Fallback: Generate Google search link for cities without specific data
function googleMapsSearchUrl(name: string, city: string): string {
  const query = encodeURIComponent(`${name} ${city} Sweden`)
  return `https://www.google.com/maps/search/${query}`
}

// Generate places for cities without specific data
function generatePlacesForCity(cityName: string, coordinates: { lat: number; lng: number }): Place[] {
  return [
    { name: `${cityName} Kyrka`, description: "Historic church in the town center", category: "History", coordinates: { lat: coordinates.lat + 0.001, lng: coordinates.lng }, googleUrl: googleMapsSearchUrl("Church", cityName), city: cityName },
    { name: `Stortorget`, description: "Main square with local shops and cafés", category: "Square", coordinates: { lat: coordinates.lat, lng: coordinates.lng }, googleUrl: googleMapsSearchUrl("Stortorget", cityName), city: cityName },
    { name: `${cityName}s Museum`, description: "Local museum with regional history", category: "Museum", coordinates: { lat: coordinates.lat + 0.002, lng: coordinates.lng - 0.001 }, googleUrl: googleMapsSearchUrl("Museum", cityName), city: cityName },
    { name: `Stadsparken`, description: "City park perfect for walks and picnics", category: "Nature", coordinates: { lat: coordinates.lat - 0.002, lng: coordinates.lng + 0.002 }, googleUrl: googleMapsSearchUrl("Stadspark", cityName), city: cityName },
  ]
}

// Get places for a city
export function getPlacesForCity(cityName: string, coordinates: { lat: number; lng: number }): Place[] {
  const normalizedCity = cityName.toLowerCase().replace(/[åä]/g, 'a').replace(/ö/g, 'o')
  
  for (const [key, places] of Object.entries(swedishPlaces)) {
    if (key === normalizedCity || normalizedCity.includes(key) || key.includes(normalizedCity)) {
      return places
    }
  }
  
  return generatePlacesForCity(cityName, coordinates)
}
