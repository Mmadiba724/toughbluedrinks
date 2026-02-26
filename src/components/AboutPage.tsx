import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Heart, Leaf, Zap, Users, Award, Globe, ArrowRight, CheckCircle } from "lucide-react";

export function AboutPage() {
  const milestones = [
    { year: "2019", event: "FreshBuzz Founded", description: "Started with a dream to revolutionize the beverage industry" },
    { year: "2020", event: "First Product Launch", description: "Introduced our signature Classic Cola" },
    { year: "2021", event: "Expansion", description: "Grew to 5 different flavors and 100+ stores" },
    { year: "2022", event: "Sustainability Focus", description: "Launched our eco-friendly packaging initiative" },
    { year: "2023", event: "International Growth", description: "Expanded to 10 countries worldwide" },
    { year: "2024", event: "Innovation Lab", description: "Opened our state-of-the-art R&D facility" }
  ];

  const values = [
    {
      icon: Heart,
      title: "Passion for Quality",
      description: "Every bottle is crafted with love and attention to detail, using only the finest natural ingredients.",
      color: "from-red-500 to-pink-500"
    },
    {
      icon: Leaf,
      title: "Environmental Responsibility",
      description: "We're committed to sustainable practices, from sourcing to packaging, protecting our planet for future generations.",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Zap,
      title: "Innovation & Energy",
      description: "We constantly push boundaries to create new flavors and experiences that energize and inspire our customers.",
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: Users,
      title: "Community First",
      description: "Our customers are at the heart of everything we do. We listen, learn, and grow together as one big family.",
      color: "from-blue-500 to-cyan-500"
    }
  ];

  const teamMembers = [
    {
      name: "Sarah Chen",
      role: "CEO & Founder",
      image: "https://images.unsplash.com/photo-1559136560-16ad036d85d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB0ZWFtfGVufDF8fHx8MTc1ODM3OTA3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Visionary leader with 15+ years in the beverage industry"
    },
    {
      name: "Marcus Johnson",
      role: "Head of Innovation",
      image: "https://images.unsplash.com/photo-1559136560-16ad036d85d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB0ZWFtfGVufDF8fHx8MTc1ODM3OTA3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Creative genius behind our most popular flavors"
    },
    {
      name: "Emily Rodriguez",
      role: "Sustainability Director",
      image: "https://images.unsplash.com/photo-1559136560-16ad036d85d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB0ZWFtfGVufDF8fHx8MTc1ODM3OTA3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Leading our mission for a greener, more sustainable future"
    },
    {
      name: "David Kim",
      role: "Chief Marketing Officer",
      image: "https://images.unsplash.com/photo-1559136560-16ad036d85d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB0ZWFtfGVufDF8fHx8MTc1ODM3OTA3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Connecting our brand with customers around the globe"
    }
  ];

  const achievements = [
    {
      icon: Award,
      number: "15+",
      label: "Industry Awards",
      description: "Recognition for taste and innovation"
    },
    {
      icon: Globe,
      number: "10",
      label: "Countries",
      description: "Available worldwide"
    },
    {
      icon: Users,
      number: "1M+",
      label: "Happy Customers",
      description: "Refreshed daily"
    },
    {
      icon: Leaf,
      number: "100%",
      label: "Recyclable",
      description: "Eco-friendly packaging"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 text-white overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1583165130737-c956ebac7c41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0JTIwZHJpbmslMjBib3R0bGVzJTIwY29sbGVjdGlvbnxlbnwxfHx8fDE3NTgzNzkwNzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`
          }}
        />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h1 
              className="text-6xl md:text-8xl font-bold mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              Our Story, Our Passion
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl text-orange-100 mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              From a simple idea to a global movement - discover how FreshBuzz became 
              the world's most refreshing beverage experience
            </motion.p>
          </motion.div>
        </div>

        {/* Floating bubbles animation */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-4 h-4 bg-white/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-20, -100, -20],
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </section>

      {/* Company Story Section */}
      <section className="py-20 bg-white/80">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Badge className="mb-6 bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2">
                Our Beginning
              </Badge>
              
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
                It Started with a Simple Dream
              </h2>
              
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p className="text-lg">
                  Back in 2019, our founder Sarah Chen was traveling through remote villages when she discovered 
                  an ancient recipe for a naturally energizing drink. Inspired by the pure joy it brought to 
                  communities, she envisioned sharing this refreshing experience with the world.
                </p>
                
                <p>
                  What began as a small experiment in her kitchen has grown into a global movement. We've stayed 
                  true to our roots—using only the finest natural ingredients, supporting local communities, 
                  and creating drinks that don't just refresh your body, but uplift your spirit.
                </p>
                
                <p>
                  Today, FreshBuzz represents more than just a beverage company. We're a community of dreamers, 
                  innovators, and refreshment enthusiasts who believe that every sip should be an experience 
                  worth sharing.
                </p>
              </div>
              
              <div className="flex flex-wrap gap-4 mt-8">
                {["Natural Ingredients", "Community Focused", "Globally Inspired"].map((feature, index) => (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                  >
                    <div className="flex items-center gap-2 bg-orange-100 text-orange-800 px-4 py-2 rounded-full">
                      <CheckCircle className="w-4 h-4" />
                      <span className="font-medium">{feature}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1559136560-16ad036d85d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB0ZWFtfGVufDF8fHx8MTc1ODM3OTA3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Our team at work"
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-orange-900/50 to-transparent" />
              </div>
              
              {/* Floating stats */}
              <motion.div
                className="absolute -top-6 -right-6 bg-white rounded-2xl p-6 shadow-xl"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600 mb-1">5+</div>
                  <div className="text-sm text-gray-600">Years of Innovation</div>
                </div>
              </motion.div>
              
              <motion.div
                className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.7 }}
              >
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600 mb-1">50M+</div>
                  <div className="text-sm text-gray-600">Bottles Enjoyed</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-gradient-to-b from-orange-100 to-red-100">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              Our Journey Through Time
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From humble beginnings to global recognition - here are the key milestones that shaped FreshBuzz
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-orange-400 to-red-400 hidden md:block" />
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8`}
                >
                  <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <Card className="bg-white/90 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 border-0">
                      <CardContent className="p-6">
                        <Badge className="mb-3 bg-gradient-to-r from-orange-500 to-red-500 text-white">
                          {milestone.year}
                        </Badge>
                        <h3 className="text-xl font-bold mb-2 text-gray-800">
                          {milestone.event}
                        </h3>
                        <p className="text-gray-600">
                          {milestone.description}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                  
                  {/* Timeline dot */}
                  <div className="hidden md:flex w-2/12 justify-center">
                    <motion.div 
                      className="w-6 h-6 bg-gradient-to-br from-orange-500 to-red-500 rounded-full shadow-lg z-10"
                      whileHover={{ scale: 1.2 }}
                    />
                  </div>
                  
                  <div className="w-full md:w-5/12" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
              Our Values Drive Everything We Do
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These core principles guide every decision we make and every product we create
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="text-center group"
              >
                <motion.div 
                  className={`inline-flex p-6 bg-gradient-to-br ${value.color} rounded-full mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <value.icon className="w-8 h-8 text-white" />
                </motion.div>
                
                <h3 className="text-xl font-bold mb-4 text-gray-800">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-red-600 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Achievements We're Proud Of
            </h2>
            <p className="text-xl text-orange-100 max-w-3xl mx-auto">
              Numbers that reflect our commitment to excellence and innovation
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-300"
              >
                <motion.div
                  className="inline-flex p-4 bg-white/20 rounded-full mb-6"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                >
                  <achievement.icon className="w-8 h-8 text-white" />
                </motion.div>
                
                <motion.div 
                  className="text-4xl md:text-5xl font-bold mb-2"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                >
                  {achievement.number}
                </motion.div>
                
                <div className="text-xl font-semibold mb-2 text-orange-100">
                  {achievement.label}
                </div>
                
                <p className="text-orange-200 text-sm">
                  {achievement.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-b from-white to-orange-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              Meet Our Amazing Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The passionate individuals behind every refreshing sip and innovative flavor
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <Card className="overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-300 border-0">
                  <div className="relative overflow-hidden">
                    <ImageWithFallback
                      src={member.image}
                      alt={member.name}
                      className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  
                  <CardContent className="p-6 text-center">
                    <h3 className="text-xl font-bold mb-2 text-gray-800">{member.name}</h3>
                    <Badge className="mb-3 bg-gradient-to-r from-orange-500 to-red-500 text-white">
                      {member.role}
                    </Badge>
                    <p className="text-gray-600 text-sm">{member.description}</p>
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
              Join the Refreshment Revolution!
            </h2>
            <p className="text-xl md:text-2xl mb-8 text-orange-100 max-w-3xl mx-auto">
              Be part of our story. Experience the energy, taste the passion, 
              and discover what makes FreshBuzz the world's most refreshing choice.
            </p>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                size="lg"
                className="bg-white text-orange-600 hover:bg-gray-100 font-bold px-12 py-4 text-lg rounded-full shadow-2xl"
              >
                Explore Our Products <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}