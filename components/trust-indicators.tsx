"use client"

import { Shield, Leaf, Star, Truck, CheckCircle, Award } from "lucide-react"
import { motion } from "framer-motion"

export function TrustIndicators() {
  const indicators = [
    { icon: Shield, label: "Licensed & Insured", color: "from-[#6366F1] to-[#818CF8]" },
    { icon: Leaf, label: "Eco-Friendly Disposal", color: "from-[#14B8A6] to-[#2DD4BF]" },
    { icon: Star, label: "500+ 5-Star Reviews", color: "from-[#F59E0B] to-[#FBBF24]" },
    { icon: Truck, label: "Same-Day Service Available", color: "from-[#FF5722] to-[#FF8C42]" },
    { icon: CheckCircle, label: "Satisfaction Guaranteed", color: "from-[#10B981] to-[#34D399]" },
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
    <section className="bg-gradient-to-r from-gray-50 via-white to-gray-50 py-12 px-4 sm:px-6 lg:px-8 border-t border-b border-gray-200">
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
                  className={`mb-4 p-4 bg-gradient-to-br ${item.color} rounded-2xl shadow-lg group-hover:shadow-xl transition-shadow`}
                >
                  <Icon className="h-8 w-8 md:h-10 md:w-10 text-white" />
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
