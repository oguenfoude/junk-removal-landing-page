"use client"

import { Card } from "@/components/ui/card"
import { Armchair, Zap, Leaf, Home, Hammer, Trash2, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"

export function ServicesGrid() {
  const services = [
    {
      icon: Armchair,
      title: "Furniture Removal",
      description: "Couches, beds, tables, and more gone in minutes. We handle all sizes and types.",
      gradient: "from-[#FF5722] to-[#FF8C42]",
    },
    {
      icon: Zap,
      title: "Appliance Disposal",
      description: "Old refrigerators, washers, dryers, and other appliances removed safely and responsibly.",
      gradient: "from-[#14B8A6] to-[#2DD4BF]",
    },
    {
      icon: Leaf,
      title: "Yard Waste & Debris",
      description: "Tree branches, leaves, landscaping cleanup, and outdoor clutter removal.",
      gradient: "from-[#10B981] to-[#34D399]",
    },
    {
      icon: Home,
      title: "Full House Cleanouts",
      description: "Complete estate clearance, downsizing, and whole-house junk removal services.",
      gradient: "from-[#8B5CF6] to-[#A78BFA]",
    },
    {
      icon: Hammer,
      title: "Construction Debris",
      description: "Job site cleanup, renovation debris, and construction waste removal.",
      gradient: "from-[#6366F1] to-[#818CF8]",
    },
    {
      icon: Trash2,
      title: "General Junk & Clutter",
      description: "Everything else - old items, clutter, miscellaneous junk, you name it!",
      gradient: "from-[#EF4444] to-[#F87171]",
    },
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <section id="services" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-gray-50/50 to-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 text-balance">
            What We Take
          </h2>
          <p className="text-center text-gray-600 text-lg md:text-xl max-w-2xl mx-auto">
            We handle virtually any junk removal need. No job too big or too small.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <motion.div key={idx} variants={itemVariants}>
                <Card className="p-6 h-full hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer border-gray-200 hover:border-[#FF5722]/30 group bg-white rounded-2xl">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="inline-block mb-4"
                  >
                    <div className={`p-4 bg-gradient-to-br ${service.gradient} rounded-2xl shadow-lg group-hover:shadow-xl transition-shadow`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                  </motion.div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#FF5722] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm md:text-base mb-4 leading-relaxed">
                    {service.description}
                  </p>
                  <a
                    href="#hero-quote"
                    className="inline-flex items-center gap-2 text-[#FF5722] font-semibold hover:text-[#FF6B35] transition group-hover:gap-3"
                  >
                    Get Quote
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
