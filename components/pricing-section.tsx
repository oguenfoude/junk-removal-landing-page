"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import { motion } from "framer-motion"

export function PricingSection() {
  const tiers = [
    {
      title: "Small Load",
      price: "$150-$250",
      items: ["Couch", "Mattress", "Small items", "Typical apartment cleanup"],
      featured: false,
    },
    {
      title: "Medium Load",
      price: "$250-$400",
      items: ["Full room", "Multiple furniture pieces", "Appliances", "Office cleanout"],
      featured: true,
    },
    {
      title: "Large Load",
      price: "$400-$600",
      items: ["Garage cleanout", "Estate clear", "Construction debris", "Multiple room cleanup"],
      featured: false,
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
    <section id="pricing" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-50 via-white to-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 text-balance">
            Transparent Pricing - No Hidden Fees
          </h2>
          <p className="text-center text-gray-600 text-lg md:text-xl max-w-2xl mx-auto">
            Most jobs range from $150-$600 depending on volume. Final price determined after photo review.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-6 mb-8"
        >
          {tiers.map((tier, idx) => (
            <motion.div key={idx} variants={itemVariants}>
              <Card
                className={`p-8 relative h-full transition-all duration-300 ${
                  tier.featured
                    ? "border-orange-600 border-2 shadow-2xl scale-105 md:scale-105"
                    : "border-gray-200 hover:shadow-xl hover:border-orange-300"
                }`}
              >
                {tier.featured && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-orange-600 to-orange-500 text-white px-4 py-1.5 rounded-full text-sm font-semibold shadow-lg">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{tier.title}</h3>
                <div className="text-4xl font-bold text-orange-600 mb-6">{tier.price}</div>
                <ul className="space-y-3 mb-8">
                  {tier.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-700">
                      <Check className="h-5 w-5 text-green-600 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    className={`w-full font-semibold ${
                      tier.featured
                        ? "bg-orange-600 hover:bg-orange-700 text-white shadow-lg hover:shadow-xl"
                        : "border-2 border-orange-600 text-orange-600 hover:bg-orange-50"
                    }`}
                    onClick={() => {
                      document.getElementById("hero-quote")?.scrollIntoView({ behavior: "smooth" })
                    }}
                  >
                    Get Quote
                  </Button>
                </motion.div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-blue-50 border border-blue-200 rounded-xl p-6 md:p-8 text-center max-w-4xl mx-auto"
        >
          <p className="text-base md:text-lg text-gray-700 mb-3">
            <strong className="text-gray-900">How We Price:</strong> Send us a photo of your junk, and we provide an
            instant quote with <strong className="text-gray-900">NO hidden fees</strong>. Final price confirmed before
            work begins.
          </p>
          <p className="text-sm text-gray-600">
            Licensed & Insured | Eco-Friendly Disposal | Same-Day Service Available
          </p>
        </motion.div>
      </div>
    </section>
  )
}
