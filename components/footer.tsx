"use client"

import { Facebook, Instagram, Phone, Mail, MapPin, MessageCircle } from "lucide-react"
import { motion } from "framer-motion"

export function Footer() {
  const businessPhone = "(770) 539-5072"
  const businessEmail = "contact@expresshauling.com"
  const businessAddress = "2066 Lanier Terrace NW, Norcross, GA 30071"
  const whatsappUrl = "https://wa.me/17705395072"

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <footer className="bg-gray-900 text-white py-12 md:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-8 mb-8"
        >
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-orange-400 bg-clip-text text-transparent mb-4">
              Express Hauling
            </h3>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Professional junk removal service in Norcross and Atlanta Metro area. Licensed, insured, and trusted by
              thousands of satisfied customers.
            </p>
            <div className="flex gap-4">
              <motion.a
                href="#"
                className="text-gray-400 hover:text-white transition"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Facebook className="h-6 w-6" />
              </motion.a>
              <motion.a
                href="#"
                className="text-gray-400 hover:text-white transition"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Instagram className="h-6 w-6" />
              </motion.a>
              <motion.a
                href={whatsappUrl}
                className="text-gray-400 hover:text-white transition"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <MessageCircle className="h-6 w-6" />
              </motion.a>
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#services" className="text-gray-400 hover:text-white transition">
                  Services
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="text-gray-400 hover:text-white transition">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-gray-400 hover:text-white transition">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#faq" className="text-gray-400 hover:text-white transition">
                  FAQ
                </a>
              </li>
            </ul>
            <h4 className="font-semibold text-lg mb-4 mt-6">Contact Info</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-orange-500 flex-shrink-0" />
                <a href={`tel:${businessPhone.replace(/\D/g, "")}`} className="text-gray-400 hover:text-white transition">
                  {businessPhone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-orange-500 flex-shrink-0" />
                <a href={`mailto:${businessEmail}`} className="text-gray-400 hover:text-white transition">
                  {businessEmail}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-orange-500 mt-1 flex-shrink-0" />
                <span className="text-gray-400">{businessAddress}</span>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                <a href={whatsappUrl} className="text-gray-400 hover:text-white transition">
                  WhatsApp
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 className="font-semibold text-lg mb-4">Service Areas</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <span className="text-gray-400">Norcross, GA</span>
              </li>
              <li>
                <span className="text-gray-400">Alpharetta, GA</span>
              </li>
              <li>
                <span className="text-gray-400">Atlanta Metro</span>
              </li>
              <li>
                <span className="text-gray-400">Roswell, GA</span>
              </li>
              <li>
                <span className="text-gray-400">Duluth, GA</span>
              </li>
              <li>
                <span className="text-gray-400">Sandy Springs, GA</span>
              </li>
              <li className="pt-2">
                <a
                  href={`tel:${businessPhone.replace(/\D/g, "")}`}
                  className="text-orange-500 hover:text-orange-400 transition font-semibold"
                >
                  Call for other areas →
                </a>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm"
        >
          <p>© 2024 Express Hauling | Licensed & Insured</p>
          <div className="flex justify-center gap-6 mt-4">
            <a href="#" className="hover:text-white transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition">
              Terms of Service
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
