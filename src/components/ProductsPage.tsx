import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ShoppingCart, Filter, Star, Heart, Eye, ChefHat, Clock, Users } from "lucide-react";

export function ProductsPage() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [sortBy, setSortBy] = useState("popularity");
  const [filterBy, setFilterBy] = useState("all");
  const [activeTab, setActiveTab] = useState("products");

  const allProducts = [
    {
      id: 1,
      name: "Classic Cola",
      price: 2.99,
      image: "https://images.unsplash.com/photo-1705821153413-6fe8a97985c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xhJTIwc29kYSUyMGJvdHRsZXxlbnwxfHx8fDE3NTgzNzkwNzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "The timeless classic with a refreshing twist. Made with premium cola nuts and natural caramel.",
      category: "cola",
      rating: 4.8,
      reviews: 234,
      badge: "Popular",
      ingredients: ["Carbonated Water", "Natural Cola Extract", "Cane Sugar", "Caramel Color", "Natural Flavors"],
      calories: 140
    },
    {
      id: 2,
      name: "Orange Burst",
      price: 3.49,
      image: "https://images.unsplash.com/photo-1695031531638-a5fa2f7e2bee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmFuZ2UlMjBzb2RhJTIwZHJpbmt8ZW58MXx8fHwxNzU4Mzc5MDc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Explosive orange flavor in every sip. Made with real orange juice and zest.",
      category: "citrus",
      rating: 4.9,
      reviews: 187,
      badge: "New",
      ingredients: ["Carbonated Water", "Orange Juice", "Cane Sugar", "Natural Orange Oil", "Citric Acid"],
      calories: 120
    },
    {
      id: 3,
      name: "Lime Fizz",
      price: 3.29,
      image: "https://images.unsplash.com/photo-1603833971780-1a096342a9dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaW1lJTIwZ3JlZW4lMjBkcmluayUyMGJvdHRsZXxlbnwxfHx8fDE3NTgzNzkwNzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Zesty lime with a crisp, clean finish. Perfect for hot summer days.",
      category: "citrus",
      rating: 4.7,
      reviews: 156,
      badge: "Refreshing",
      ingredients: ["Carbonated Water", "Lime Juice", "Agave Nectar", "Natural Lime Oil", "Sea Salt"],
      calories: 95
    },
    {
      id: 4,
      name: "Berry Blast",
      price: 3.79,
      image: "https://images.unsplash.com/photo-1583165130737-c956ebac7c41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0JTIwZHJpbmslMjBib3R0bGVzJTIwY29sbGVjdGlvbnxlbnwxfHx8fDE3NTgzNzkwNzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "A symphony of mixed berries with antioxidant power.",
      category: "berry",
      rating: 4.6,
      reviews: 98,
      badge: "Limited",
      ingredients: ["Carbonated Water", "Mixed Berry Juice", "Organic Cane Sugar", "Natural Berry Flavors", "Vitamin C"],
      calories: 110
    },
    {
      id: 5,
      name: "Energy Plus",
      price: 4.29,
      image: "https://images.unsplash.com/photo-1583165130737-c956ebac7c41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0JTIwZHJpbmslMjBib3R0bGVzJTIwY29sbGVjdGlvbnxlbnwxfHx8fDE3NTgzNzkwNzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Natural energy boost with guarana and green tea extract.",
      category: "energy",
      rating: 4.5,
      reviews: 76,
      badge: "Energy",
      ingredients: ["Carbonated Water", "Guarana Extract", "Green Tea Extract", "Natural Caffeine", "B-Vitamins"],
      calories: 80
    },
    {
      id: 6,
      name: "Tropical Paradise",
      price: 3.89,
      image: "https://images.unsplash.com/photo-1583165130737-c956ebac7c41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0JTIwZHJpbmslMjBib3R0bGVzJTIwY29sbGVjdGlvbnxlbnwxfHx8fDE3NTgzNzkwNzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Exotic blend of pineapple, mango, and passion fruit.",
      category: "tropical",
      rating: 4.7,
      reviews: 123,
      badge: "Exotic",
      ingredients: ["Carbonated Water", "Pineapple Juice", "Mango Puree", "Passion Fruit", "Coconut Water"],
      calories: 125
    }
  ];

  const suggestedProducts = [
    { id: 7, name: "Zero Sugar Cola", price: 2.79, image: allProducts[0].image },
    { id: 8, name: "Ginger Ale", price: 3.19, image: allProducts[1].image },
    { id: 9, name: "Grape Soda", price: 3.39, image: allProducts[2].image },
    { id: 10, name: "Root Beer", price: 3.59, image: allProducts[3].image }
  ];

  const recipes = [
    {
      id: 1,
      name: "Tropical Sunrise Mocktail",
      image: "https://images.unsplash.com/photo-1708195992982-68e5420e089e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMHB1bmNoJTIwZHJpbmslMjBpY2V8ZW58MXx8fHwxNzcyMDg4Njc1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "A vibrant tropical paradise in a glass, perfect for summer gatherings",
      prepTime: "5 mins",
      servings: 2,
      difficulty: "Easy",
      products: ["Tropical Paradise", "Orange Burst"],
      ingredients: [
        "1 bottle FreshBuzz Tropical Paradise",
        "1/2 bottle FreshBuzz Orange Burst",
        "Fresh pineapple chunks",
        "Orange slices",
        "Maraschino cherries",
        "Ice cubes",
        "Fresh mint leaves"
      ],
      instructions: [
        "Fill two tall glasses with ice cubes",
        "Pour Tropical Paradise halfway into each glass",
        "Slowly add Orange Burst to create a sunrise effect",
        "Garnish with pineapple chunks, orange slices, and cherries",
        "Top with fresh mint leaves and serve immediately"
      ],
      badge: "Popular"
    },
    {
      id: 2,
      name: "Berry Lime Sparkler",
      image: "https://images.unsplash.com/photo-1675576628703-dd13ee3f87b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZXJyeSUyMGxlbW9uYWRlJTIwcmVmcmVzaGluZyUyMGRyaW5rfGVufDF8fHx8MTc3MjA4ODY3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Zesty and sweet combination that's absolutely refreshing",
      prepTime: "3 mins",
      servings: 1,
      difficulty: "Easy",
      products: ["Berry Blast", "Lime Fizz"],
      ingredients: [
        "1 bottle FreshBuzz Berry Blast",
        "1/4 bottle FreshBuzz Lime Fizz",
        "Fresh mixed berries (strawberries, blueberries, raspberries)",
        "Lime wedges",
        "Fresh basil leaves",
        "Crushed ice"
      ],
      instructions: [
        "Muddle fresh berries and basil leaves in a glass",
        "Fill glass with crushed ice",
        "Pour Berry Blast over the muddled mixture",
        "Top with a splash of Lime Fizz",
        "Garnish with lime wedges and a sprig of basil"
      ],
      badge: "Refreshing"
    },
    {
      id: 3,
      name: "Citrus Energy Boost",
      image: "https://images.unsplash.com/photo-1769425158339-654cdc206fd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXRydXMlMjBjb2NrdGFpbCUyMG9yYW5nZSUyMHNsaWNlfGVufDF8fHx8MTc3MjA4ODY3Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "The perfect morning pick-me-up with a citrus kick",
      prepTime: "2 mins",
      servings: 1,
      difficulty: "Easy",
      products: ["Energy Plus", "Orange Burst"],
      ingredients: [
        "1 bottle FreshBuzz Energy Plus",
        "1/4 bottle FreshBuzz Orange Burst",
        "Fresh orange slices",
        "Lemon zest",
        "Ice cubes",
        "Sprig of rosemary"
      ],
      instructions: [
        "Fill a glass with ice cubes",
        "Pour Energy Plus into the glass",
        "Add a splash of Orange Burst on top",
        "Squeeze fresh orange juice over the drink",
        "Garnish with orange slices, lemon zest, and rosemary"
      ],
      badge: "Energizing"
    },
    {
      id: 4,
      name: "Classic Cola Float",
      image: "https://images.unsplash.com/photo-1767065702505-b6e57a0734b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMG1vY2t0YWlsJTIwY29ja3RhaWwlMjBnbGFzc3xlbnwxfHx8fDE3NzIwODg2NzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "A nostalgic treat that brings back childhood memories",
      prepTime: "2 mins",
      servings: 1,
      difficulty: "Easy",
      products: ["Classic Cola"],
      ingredients: [
        "1 bottle FreshBuzz Classic Cola",
        "2 scoops vanilla ice cream",
        "Whipped cream",
        "Chocolate syrup",
        "Maraschino cherry"
      ],
      instructions: [
        "Place 2 scoops of vanilla ice cream in a tall glass",
        "Slowly pour Classic Cola over the ice cream",
        "Top with whipped cream",
        "Drizzle with chocolate syrup",
        "Add a cherry on top and serve with a long spoon"
      ],
      badge: "Classic"
    },
    {
      id: 5,
      name: "Mojito Lime Fusion",
      image: "https://images.unsplash.com/photo-1555949366-819808d99159?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW50JTIwbGltZSUyMG1vaml0byUyMGZyZXNofGVufDF8fHx8MTc3MjA4ODY3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "A refreshing twist on the classic mojito, non-alcoholic style",
      prepTime: "4 mins",
      servings: 1,
      difficulty: "Easy",
      products: ["Lime Fizz"],
      ingredients: [
        "1 bottle FreshBuzz Lime Fizz",
        "Fresh mint leaves (10-12)",
        "2 lime wedges",
        "1 tsp sugar or agave syrup",
        "Crushed ice",
        "Soda water (optional)"
      ],
      instructions: [
        "Muddle mint leaves, lime wedges, and sugar in a glass",
        "Fill glass with crushed ice",
        "Pour Lime Fizz over the muddled mixture",
        "Stir gently to combine",
        "Top with a splash of soda water if desired",
        "Garnish with a lime wheel and mint sprig"
      ],
      badge: "Fresh"
    },
    {
      id: 6,
      name: "Rainbow Party Punch",
      image: "https://images.unsplash.com/photo-1766391238304-94214a7d1f01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW1tZXIlMjBwYXJ0eSUyMGRyaW5rcyUyMGNvbG9yZnVsfGVufDF8fHx8MTc3MjA4ODY3Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "A colorful party favorite that serves a crowd",
      prepTime: "10 mins",
      servings: 8,
      difficulty: "Medium",
      products: ["Berry Blast", "Orange Burst", "Lime Fizz"],
      ingredients: [
        "1 bottle FreshBuzz Berry Blast",
        "1 bottle FreshBuzz Orange Burst",
        "1 bottle FreshBuzz Lime Fizz",
        "Fresh fruit slices (oranges, berries, kiwi)",
        "Ice ring or ice cubes",
        "Edible flowers (optional)"
      ],
      instructions: [
        "In a large punch bowl, add an ice ring or ice cubes",
        "Pour Berry Blast, Orange Burst, and Lime Fizz",
        "Gently stir to combine the flavors",
        "Add fresh fruit slices throughout",
        "Decorate with edible flowers if desired",
        "Serve in individual glasses with fruit pieces"
      ],
      badge: "Party"
    }
  ];

  const filteredAndSortedProducts = () => {
    let filtered = allProducts;
    
    if (filterBy !== "all") {
      filtered = allProducts.filter(product => product.category === filterBy);
    }
    
    switch (sortBy) {
      case "price-low":
        return filtered.sort((a, b) => a.price - b.price);
      case "price-high":
        return filtered.sort((a, b) => b.price - a.price);
      case "rating":
        return filtered.sort((a, b) => b.rating - a.rating);
      default:
        return filtered.sort((a, b) => b.reviews - a.reviews);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      {/* Header */}
      <section className="py-20 bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Our Products
            </h1>
            <p className="text-xl md:text-2xl text-orange-100 max-w-3xl mx-auto">
              Discover our complete range of refreshing, energizing drinks crafted with passion and premium ingredients
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tabs for Products and Recipes */}
      <section className="py-8 bg-white/80 backdrop-blur-sm sticky top-16 z-40 border-b border-orange-200">
        <div className="container mx-auto px-4">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-4">
              <TabsList className="bg-gradient-to-r from-orange-100 to-red-100 p-1">
                <TabsTrigger 
                  value="products" 
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-red-500 data-[state=active]:text-white"
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Products
                </TabsTrigger>
                <TabsTrigger 
                  value="recipes"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-red-500 data-[state=active]:text-white"
                >
                  <ChefHat className="w-4 h-4 mr-2" />
                  Recipes
                </TabsTrigger>
              </TabsList>

              {activeTab === "products" && (
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex items-center gap-2">
                    <Filter className="w-5 h-5 text-gray-600" />
                    <span className="font-medium text-gray-700">Filter & Sort:</span>
                  </div>
                  
                  <Select value={filterBy} onValueChange={setFilterBy}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Filter by category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="cola">Cola</SelectItem>
                      <SelectItem value="citrus">Citrus</SelectItem>
                      <SelectItem value="berry">Berry</SelectItem>
                      <SelectItem value="energy">Energy</SelectItem>
                      <SelectItem value="tropical">Tropical</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="popularity">Popularity</SelectItem>
                      <SelectItem value="price-low">Price: Low to High</SelectItem>
                      <SelectItem value="price-high">Price: High to Low</SelectItem>
                      <SelectItem value="rating">Highest Rated</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>

            <TabsContent value="products" className="mt-0">
              {/* Products Grid */}
              <section className="py-16">
                <div className="container mx-auto px-4">
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredAndSortedProducts().map((product, index) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        whileHover={{ y: -5 }}
                        className="group"
                      >
                        <Card className="overflow-hidden bg-white/90 backdrop-blur-sm border-0 shadow-lg hover:shadow-2xl transition-all duration-300">
                          <div className="relative overflow-hidden">
                            <ImageWithFallback
                              src={product.image}
                              alt={product.name}
                              className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                            />
                            <Badge className="absolute top-4 left-4 bg-gradient-to-r from-orange-500 to-red-500 text-white">
                              {product.badge}
                            </Badge>
                            
                            {/* Hover Actions */}
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button 
                                    size="icon" 
                                    className="bg-white/20 backdrop-blur-sm text-white hover:bg-white hover:text-gray-800"
                                    onClick={() => setSelectedProduct(product)}
                                  >
                                    <Eye className="w-4 h-4" />
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="max-w-2xl">
                                  {selectedProduct && (
                                    <div className="grid md:grid-cols-2 gap-6">
                                      <div>
                                        <ImageWithFallback
                                          src={selectedProduct.image}
                                          alt={selectedProduct.name}
                                          className="w-full h-80 object-cover rounded-lg"
                                        />
                                      </div>
                                      <div>
                                        <DialogHeader>
                                          <DialogTitle className="text-2xl font-bold text-gray-800 mb-2">
                                            {selectedProduct.name}
                                          </DialogTitle>
                                        </DialogHeader>
                                        
                                        <div className="flex items-center gap-2 mb-4">
                                          <div className="flex gap-1">
                                            {[...Array(5)].map((_, i) => (
                                              <Star 
                                                key={i} 
                                                className={`w-4 h-4 ${i < Math.floor(selectedProduct.rating) ? 'fill-orange-400 text-orange-400' : 'text-gray-300'}`} 
                                              />
                                            ))}
                                          </div>
                                          <span className="text-sm text-gray-600">
                                            {selectedProduct.rating} ({selectedProduct.reviews} reviews)
                                          </span>
                                        </div>
                                        
                                        <p className="text-gray-600 mb-4">{selectedProduct.description}</p>
                                        
                                        <div className="mb-4">
                                          <h4 className="font-semibold mb-2">Ingredients:</h4>
                                          <ul className="text-sm text-gray-600 list-disc list-inside">
                                            {selectedProduct.ingredients.map((ingredient, i) => (
                                              <li key={i}>{ingredient}</li>
                                            ))}
                                          </ul>
                                        </div>
                                        
                                        <div className="mb-6">
                                          <p className="text-sm text-gray-600">Calories per bottle: {selectedProduct.calories}</p>
                                        </div>
                                        
                                        <div className="flex items-center justify-between">
                                          <span className="text-3xl font-bold text-orange-600">
                                            ${selectedProduct.price.toFixed(2)}
                                          </span>
                                          <Button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white">
                                            <ShoppingCart className="w-4 h-4 mr-2" />
                                            Add to Cart
                                          </Button>
                                        </div>
                                      </div>
                                    </div>
                                  )}
                                </DialogContent>
                              </Dialog>
                              
                              <Button size="icon" className="bg-white/20 backdrop-blur-sm text-white hover:bg-white hover:text-red-500">
                                <Heart className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                          
                          <CardContent className="p-6">
                            <div className="flex items-center gap-2 mb-2">
                              <div className="flex gap-1">
                                {[...Array(5)].map((_, i) => (
                                  <Star 
                                    key={i} 
                                    className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-orange-400 text-orange-400' : 'text-gray-300'}`} 
                                  />
                                ))}
                              </div>
                              <span className="text-sm text-gray-500">({product.reviews})</span>
                            </div>
                            
                            <h3 className="text-xl font-bold mb-2 text-gray-800">{product.name}</h3>
                            <p className="text-gray-600 mb-4 text-sm">{product.description}</p>
                            
                            <div className="flex items-center justify-between">
                              <span className="text-2xl font-bold text-orange-600">
                                ${product.price.toFixed(2)}
                              </span>
                              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-full">
                                  <ShoppingCart className="w-4 h-4 mr-2" />
                                  Add to Cart
                                </Button>
                              </motion.div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Suggested Products */}
              <section className="py-16 bg-white/60">
                <div className="container mx-auto px-4">
                  <motion.div 
                    className="text-center mb-12"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                  >
                    <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                      You Might Also Like
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                      Discover more refreshing options that complement your taste
                    </p>
                  </motion.div>

                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {suggestedProducts.map((product, index) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        whileHover={{ y: -5 }}
                      >
                        <Card className="overflow-hidden bg-white border-0 shadow-md hover:shadow-xl transition-all duration-300">
                          <ImageWithFallback
                            src={product.image}
                            alt={product.name}
                            className="w-full h-40 object-cover"
                          />
                          <CardContent className="p-4">
                            <h3 className="font-semibold mb-2 text-gray-800">{product.name}</h3>
                            <div className="flex items-center justify-between">
                              <span className="text-lg font-bold text-orange-600">
                                ${product.price.toFixed(2)}
                              </span>
                              <Button size="sm" className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white">
                                Add
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>
            </TabsContent>

            <TabsContent value="recipes" className="mt-0">
              {/* Recipes Grid */}
              <section className="py-16">
                <div className="container mx-auto px-4">
                  <motion.div 
                    className="text-center mb-12"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                  >
                    <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                      FreshBuzz Recipes
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                      Get creative with our signature drinks! Try these delicious recipes and make every moment more refreshing
                    </p>
                  </motion.div>

                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {recipes.map((recipe, index) => (
                      <motion.div
                        key={recipe.id}
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        whileHover={{ y: -5 }}
                        className="group"
                      >
                        <Card className="overflow-hidden bg-white/90 backdrop-blur-sm border-0 shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                          <div className="relative overflow-hidden">
                            <ImageWithFallback
                              src={recipe.image}
                              alt={recipe.name}
                              className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                            />
                            <Badge className="absolute top-4 left-4 bg-gradient-to-r from-orange-500 to-red-500 text-white">
                              {recipe.badge}
                            </Badge>
                            
                            <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                              <Badge className="bg-white/90 text-gray-700 backdrop-blur-sm">
                                <Clock className="w-3 h-3 mr-1" />
                                {recipe.prepTime}
                              </Badge>
                              <Badge className="bg-white/90 text-gray-700 backdrop-blur-sm">
                                <Users className="w-3 h-3 mr-1" />
                                {recipe.servings} {recipe.servings > 1 ? 'servings' : 'serving'}
                              </Badge>
                            </div>
                          </div>
                          
                          <CardContent className="p-6">
                            <h3 className="text-xl font-bold mb-2 text-gray-800">{recipe.name}</h3>
                            <p className="text-gray-600 mb-4 text-sm">{recipe.description}</p>
                            
                            <div className="mb-4">
                              <p className="text-sm font-semibold text-gray-700 mb-2">Featured Products:</p>
                              <div className="flex flex-wrap gap-2">
                                {recipe.products.map((product, i) => (
                                  <Badge key={i} variant="outline" className="border-orange-300 text-orange-700">
                                    {product}
                                  </Badge>
                                ))}
                              </div>
                            </div>

                            <Dialog>
                              <DialogTrigger asChild>
                                <Button className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white">
                                  <ChefHat className="w-4 h-4 mr-2" />
                                  View Recipe
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                                <div className="space-y-6">
                                  <div>
                                    <ImageWithFallback
                                      src={recipe.image}
                                      alt={recipe.name}
                                      className="w-full h-64 object-cover rounded-lg mb-4"
                                    />
                                    <DialogHeader>
                                      <DialogTitle className="text-3xl font-bold text-gray-800 mb-2">
                                        {recipe.name}
                                      </DialogTitle>
                                    </DialogHeader>
                                    <p className="text-gray-600 mb-4">{recipe.description}</p>
                                    
                                    <div className="flex gap-4 mb-4">
                                      <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
                                        <Clock className="w-3 h-3 mr-1" />
                                        {recipe.prepTime}
                                      </Badge>
                                      <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
                                        <Users className="w-3 h-3 mr-1" />
                                        {recipe.servings} {recipe.servings > 1 ? 'servings' : 'serving'}
                                      </Badge>
                                      <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
                                        {recipe.difficulty}
                                      </Badge>
                                    </div>
                                  </div>

                                  <div>
                                    <h4 className="text-xl font-bold mb-3 text-gray-800">Featured Products</h4>
                                    <div className="flex flex-wrap gap-2 mb-6">
                                      {recipe.products.map((product, i) => (
                                        <Badge key={i} variant="outline" className="border-orange-300 text-orange-700 text-sm">
                                          {product}
                                        </Badge>
                                      ))}
                                    </div>
                                  </div>

                                  <div>
                                    <h4 className="text-xl font-bold mb-3 text-gray-800">Ingredients</h4>
                                    <ul className="space-y-2">
                                      {recipe.ingredients.map((ingredient, i) => (
                                        <li key={i} className="flex items-start">
                                          <span className="inline-block w-2 h-2 bg-gradient-to-r from-orange-500 to-red-500 rounded-full mr-3 mt-2"></span>
                                          <span className="text-gray-700">{ingredient}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>

                                  <div>
                                    <h4 className="text-xl font-bold mb-3 text-gray-800">Instructions</h4>
                                    <ol className="space-y-3">
                                      {recipe.instructions.map((instruction, i) => (
                                        <li key={i} className="flex items-start">
                                          <span className="inline-flex items-center justify-center w-6 h-6 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full mr-3 flex-shrink-0 text-sm font-bold">
                                            {i + 1}
                                          </span>
                                          <span className="text-gray-700 pt-0.5">{instruction}</span>
                                        </li>
                                      ))}
                                    </ol>
                                  </div>

                                  <div className="bg-gradient-to-r from-orange-50 to-red-50 p-4 rounded-lg">
                                    <p className="text-sm text-gray-600 italic">
                                      💡 Pro tip: Feel free to adjust the quantities based on your taste preferences. 
                                      Make it your own signature recipe!
                                    </p>
                                  </div>
                                </div>
                              </DialogContent>
                            </Dialog>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
}