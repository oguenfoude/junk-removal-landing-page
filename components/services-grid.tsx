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
    },
    {
      icon: Zap,
      title: "Appliance Disposal",
      description: "Old refrigerators, washers, dryers, and other appliances removed safely and responsibly.",
    },
    {
      icon: Leaf,
      title: "Yard Waste & Debris",
      description: "Tree branches, leaves, landscaping cleanup, and outdoor clutter removal.",
    },
    {
      icon: Home,
      title: "Full House Cleanouts",
      description: "Complete estate clearance, downsizing, and whole-house junk removal services.",
    },
    {
      icon: Hammer,
      title: "Construction Debris",
      description: "Job site cleanup, renovation debris, and construction waste removal.",
    },
    {
      icon: Trash2,
      title: "General Junk & Clutter",
      description: "Everything else - old items, clutter, miscellaneous junk, you name it!",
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
    <section id="services" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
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
                <Card className="p-6 h-full hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer border-gray-200 hover:border-orange-300 group">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="inline-block mb-4"
                  >
                    <div className="p-3 bg-orange-50 rounded-lg group-hover:bg-orange-100 transition-colors">
                      <Icon className="h-10 w-10 text-orange-600" />
                    </div>
                  </motion.div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm md:text-base mb-4 leading-relaxed">
                    {service.description}
                  </p>
                  <a
                    href="#hero-quote"
                    className="inline-flex items-center gap-2 text-orange-600 font-semibold hover:text-orange-700 transition group-hover:gap-3"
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
