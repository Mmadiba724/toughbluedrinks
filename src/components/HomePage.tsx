import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import {
  Leaf,
  Zap,
  Heart,
  Star,
  ArrowRight,
  ShoppingCart,
  ChefHat,
  Clock,
  Users,
} from "lucide-react";

export function HomePage() {
  const products = [
    {
      id: 1,
      name: "Classic Cola",
      price: "$2.99",
      image:
        "https://images.unsplash.com/photo-1705821153413-6fe8a97985c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xhJTIwc29kYSUyMGJvdHRsZXxlbnwxfHx8fDE3NTgzNzkwNzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description:
        "The timeless classic with a refreshing twist",
      badge: "Popular",
    },
    {
      id: 2,
      name: "Orange Burst",
      price: "$3.49",
      image:
        "https://images.unsplash.com/photo-1695031531638-a5fa2f7e2bee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmFuZ2UlMjBzb2RhJTIwZHJpbmt8ZW58MXx8fHwxNzU4Mzc5MDc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Explosive orange flavor in every sip",
      badge: "New",
    },
    {
      id: 3,
      name: "Lime Fizz",
      price: "$3.29",
      image:
        "https://images.unsplash.com/photo-1603833971780-1a096342a9dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaW1lJTIwZ3JlZW4lMjBkcmluayUyMGJvdHRsZXxlbnwxfHx8fDE3NTgzNzkwNzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Zesty lime with a crisp, clean finish",
      badge: "Refreshing",
    },
    {
      id: 4,
      name: "Berry Blast",
      price: "$3.79",
      image:
        "https://images.unsplash.com/photo-1583165130737-c956ebac7c41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0JTIwZHJpbmslMjBib3R0bGVzJTIwY29sbGVjdGlvbnxlbnwxfHx8fDE3NTgzNzkwNzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "A symphony of mixed berries",
      badge: "Limited",
    },
  ];

  const recipes = [
    {
      id: 1,
      name: "Tropical Sunrise Mocktail",
      image:
        "https://images.unsplash.com/photo-1708195992982-68e5420e089e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMHB1bmNoJTIwZHJpbmslMjBpY2V8ZW58MXx8fHwxNzcyMDg4Njc1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description:
        "A vibrant tropical paradise in a glass, perfect for summer gatherings",
      prepTime: "5 mins",
      servings: 2,
      badge: "Popular",
    },
    {
      id: 2,
      name: "Berry Lime Sparkler",
      image:
        "https://images.unsplash.com/photo-1675576628703-dd13ee3f87b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZXJyeSUyMGxlbW9uYWRlJTIwcmVmcmVzaGluZyUyMGRyaW5rfGVufDF8fHx8MTc3MjA4ODY3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Zesty and sweet combination that's absolutely refreshing",
      prepTime: "3 mins",
      servings: 1,
      badge: "Refreshing",
    },
    {
      id: 3,
      name: "Classic Cola Float",
      image:
        "https://images.unsplash.com/photo-1767065702505-b6e57a0734b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMG1vY2t0YWlsJTIwY29ja3RhaWwlMjBnbGFzc3xlbnwxfHx8fDE3NzIwODg2NzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "A nostalgic treat that brings back childhood memories",
      prepTime: "2 mins",
      servings: 1,
      badge: "Classic",
    },
  ];

  const features = [
    {
      icon: Leaf,
      title: "Eco-Friendly",
      description:
        "100% recyclable bottles and sustainable sourcing",
    },
    {
      icon: Zap,
      title: "Natural Energy",
      description: "Real ingredients for authentic refreshment",
    },
    {
      icon: Heart,
      title: "Health Conscious",
      description:
        "Low sugar options and natural flavors available",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      text: "FreshBuzz drinks are my go-to for energy and flavor. Love the natural ingredients!",
      rating: 5,
    },
    {
      name: "Mike Chen",
      text: "The Orange Burst is incredible! Perfect for post-workout refreshment.",
      rating: 5,
    },
    {
      name: "Emma Davis",
      text: "Finally found a soda brand that cares about sustainability. Tastes amazing too!",
      rating: 5,
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1763242836801-cd6e6ee384a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW1tZXIlMjBkcmlua3MlMjBjb2xvcmZ1bCUyMHJlZnJlc2htZW50JTIwZnJ1aXR8ZW58MXx8fHwxNzcyMDg5MzQ3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
          }}
        />
        <motion.div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1763242836801-cd6e6ee384a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW1tZXIlMjBkcmlua3MlMjBjb2xvcmZ1bCUyMHJlZnJlc2htZW50JTIwZnJ1aXR8ZW58MXx8fHwxNzcyMDg5MzQ3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
          }}
          animate={{
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-orange-900/30 via-red-900/20 to-purple-900/30" />

        <motion.div
          className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.h1
            className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 bg-clip-text text-transparent"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            Taste the Energy!
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl mb-8 text-gray-200"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Refresh your world with our vibrant collection of
            naturally energizing drinks
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Button
              size="lg"
              className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold px-8 py-4 text-lg rounded-full shadow-2xl hover:shadow-orange-500/25 transition-all duration-300"
            >
              Shop Now <ArrowRight className="ml-2 w-5 h-5" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold px-8 py-4 text-lg rounded-full shadow-2xl hover:shadow-orange-500/25 transition-all duration-300"
            >
              Discover Flavors & Recipes
            </Button>
          </motion.div>
        </motion.div>

        {/* Floating elements for visual interest */}
        <motion.div
          className="absolute top-20 left-10 w-4 h-4 bg-orange-400 rounded-full opacity-60"
          animate={{ y: [0, -20, 0], rotate: [0, 180, 360] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-40 right-20 w-6 h-6 bg-lime-400 rounded-full opacity-60"
          animate={{ y: [0, 30, 0], rotate: [0, -180, -360] }}
          transition={{ duration: 5, repeat: Infinity }}
        />
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gradient-to-b from-white to-orange-50">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              Featured Flavors
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover our most popular drinks that are taking
              the world by storm
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group"
              >
                <Card className="overflow-hidden bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-2xl transition-all duration-300">
                  <div className="relative overflow-hidden">
                    <ImageWithFallback
                      src={product.image}
                      alt={product.name}
                      className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <Badge className="absolute top-4 left-4 bg-gradient-to-r from-orange-500 to-red-500 text-white">
                      {product.badge}
                    </Badge>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-2 text-gray-800">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {product.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-orange-600">
                        {product.price}
                      </span>
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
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

      {/* Featured Recipes */}
      <section className="py-20 bg-gradient-to-b from-orange-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center justify-center p-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-full mb-6">
              <ChefHat className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              Try Our Signature Recipes
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get creative with FreshBuzz! Discover delicious recipes and make every moment more refreshing
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {recipes.map((recipe, index) => (
              <motion.div
                key={recipe.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group"
              >
                <Card className="overflow-hidden bg-white border-0 shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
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
                    <h3 className="text-xl font-bold mb-2 text-gray-800">
                      {recipe.name}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {recipe.description}
                    </p>

                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-full">
                        <ChefHat className="w-4 h-4 mr-2" />
                        View Recipe
                      </Button>
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white font-bold px-8 py-4 text-lg rounded-full"
            >
              View All Recipes <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-r from-orange-100 to-red-100">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
              Why Choose Toughblue Drinks?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're committed to delivering the highest quality
              drinks with values that matter
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-12">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.2,
                }}
                whileHover={{ scale: 1.05 }}
              >
                <motion.div
                  className="inline-flex p-6 bg-gradient-to-br from-orange-500 to-red-500 rounded-full mb-6 shadow-lg"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <feature.icon className="w-8 h-8 text-white" />
                </motion.div>

                <h3 className="text-2xl font-bold mb-4 text-gray-800">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              What Our Customers Say
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Join thousands of satisfied customers who've made
              FreshBuzz their go-to choice
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -5 }}
              >
                <Card className="p-8 bg-gradient-to-br from-orange-50 to-red-50 border-orange-200 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-0">
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map(
                        (_, i) => (
                          <Star
                            key={i}
                            className="w-5 h-5 fill-orange-400 text-orange-400"
                          />
                        ),
                      )}
                    </div>

                    <p className="text-gray-700 mb-6 leading-relaxed italic">
                      "{testimonial.text}"
                    </p>

                    <div className="font-semibold text-orange-600">
                      {testimonial.name}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Ready to Refresh?
            </h2>
            <p className="text-xl md:text-2xl mb-8 text-orange-100 max-w-2xl mx-auto">
              Start your flavor journey today with our amazing
              collection of energizing drinks
            </p>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                size="lg"
                className="bg-white text-orange-600 hover:bg-gray-100 font-bold px-12 py-4 text-lg rounded-full shadow-2xl"
              >
                Explore All Flavors{" "}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}