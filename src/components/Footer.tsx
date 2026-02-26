import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  Droplets,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        {/* Newsletter Section */}
        <motion.div
          className="bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-3xl p-8 mb-12 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold mb-4">
            Stay Refreshed with Our Updates!
          </h3>
          <p className="text-gray-300 mb-6 max-w-md mx-auto">
            Subscribe to our newsletter for exclusive offers,
            new flavors, and refreshing news.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              placeholder="Enter your email"
              className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
            />
            <Button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-medium px-8 whitespace-nowrap">
              Subscribe
            </Button>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 bg-gradient-to-br from-orange-500 to-red-500 rounded-full">
                <Droplets className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                toughblue Drinks
              </span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Bringing you the freshest, most energizing drinks
              that fuel your passion and refresh your soul.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter, Youtube].map(
                (Icon, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Button
                      variant="ghost"
                      size="icon"
                      className="bg-white/10 hover:bg-orange-500/20 text-white"
                    >
                      <Icon className="w-5 h-5" />
                    </Button>
                  </motion.div>
                ),
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-orange-400">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                "Home",
                "Products",
                "About Us",
                "Contact",
                "FAQ",
                "Careers",
              ].map((link) => (
                <li key={link}>
                  <motion.a
                    href="#"
                    className="text-gray-400 hover:text-orange-400 transition-colors"
                    whileHover={{ x: 4 }}
                  >
                    {link}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold mb-4 text-orange-400">
              Our Drinks
            </h4>
            <ul className="space-y-3">
              {[
                "Classic Cola",
                "Orange Burst",
                "Lime Fizz",
                "Berry Blast",
                "Energy Plus",
                "Zero Sugar",
              ].map((product) => (
                <li key={product}>
                  <motion.a
                    href="#"
                    className="text-gray-400 hover:text-orange-400 transition-colors"
                    whileHover={{ x: 4 }}
                  >
                    {product}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4 text-orange-400">
              Contact Info
            </h4>
            <div className="space-y-4 text-gray-400">
              <div>
                <p className="font-medium text-white mb-1">
                  Address
                </p>
                <p>
                  123 Refresh Street
                  <br />
                  Beverage City, BC 12345
                </p>
              </div>
              <div>
                <p className="font-medium text-white mb-1">
                  Phone
                </p>
                <p>+1 (555) 123-BUZZ</p>
              </div>
              <div>
                <p className="font-medium text-white mb-1">
                  Email
                </p>
                <p>hello@toughbluedrinks.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © 2026 Toughblue Drinks. All rights reserved. Made
            with ❤️ for refreshment lovers.
          </p>
          <div className="flex gap-6 text-sm text-gray-400">
            <a
              href="#"
              className="hover:text-orange-400 transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="hover:text-orange-400 transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="hover:text-orange-400 transition-colors"
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}