"use client"

import { Shield, Leaf, Star, Truck, CheckCircle, Award } from "lucide-react"
import { motion } from "framer-motion"

export function TrustIndicators() {
  const indicators = [
    { icon: Shield, label: "Licensed & Insured", color: "text-blue-600" },
    { icon: Leaf, label: "Eco-Friendly Disposal", color: "text-green-600" },
    { icon: Star, label: "500+ 5-Star Reviews", color: "text-yellow-600" },
    { icon: Truck, label: "Same-Day Service Available", color: "text-orange-600" },
    { icon: CheckCircle, label: "Satisfaction Guaranteed", color: "text-green-600" },
  ]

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
    <section className="bg-gradient-to-r from-gray-50 to-white py-12 px-4 sm:px-6 lg:px-8 border-t border-b border-gray-200">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8"
        >
          {indicators.map((item, idx) => {
            const Icon = item.icon
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="flex flex-col items-center text-center group"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="mb-4 p-4 bg-white rounded-full shadow-md group-hover:shadow-lg transition-shadow"
                >
                  <Icon className={`h-8 w-8 md:h-10 md:w-10 ${item.color}`} />
                </motion.div>
                <p className="text-sm md:text-base font-semibold text-gray-900 leading-tight">{item.label}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
