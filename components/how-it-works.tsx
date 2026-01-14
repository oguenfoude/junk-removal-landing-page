"use client"

import { Camera, DollarSign, Truck, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"

export function HowItWorks() {
  const steps = [
    {
      number: "1",
      icon: Camera,
      title: "Snap a Photo",
      description: "Take a picture of your unwanted items. No need to move anything - just snap and send!",
    },
    {
      number: "2",
      icon: DollarSign,
      title: "Get Price",
      description: "Receive upfront, transparent pricing instantly. No hidden fees, no surprises.",
    },
    {
      number: "3",
      icon: Truck,
      title: "We Haul",
      description: "We arrive on time & do the heavy lifting. You relax while we handle everything.",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
    <section id="how-it-works" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 text-balance">
            How It Works
          </h2>
          <p className="text-center text-gray-600 text-lg md:text-xl max-w-2xl mx-auto">
            Simple, fast, and hassle-free. Get your space back in 3 easy steps.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-8 md:gap-6"
        >
          {steps.map((step, idx) => {
            const Icon = step.icon
            return (
              <motion.div key={idx} variants={itemVariants} className="relative">
                <Card className="p-8 h-full hover:shadow-2xl transition-all duration-300 border-gray-200 hover:border-[#FF5722]/30 group bg-white rounded-2xl">
                  {/* Numbered Badge */}
                  <div className="flex justify-center mb-6">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="w-20 h-20 bg-gradient-to-br from-[#FF5722] via-[#FF6B35] to-[#FF8C42] rounded-2xl flex items-center justify-center text-white text-3xl font-bold shadow-xl group-hover:shadow-2xl transition-shadow"
                    >
                      {step.number}
                    </motion.div>
                  </div>

                  {/* Icon */}
                  <div className="flex justify-center mb-6">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="p-4 bg-gradient-to-br from-[#FF5722]/10 to-[#FF8C42]/10 rounded-2xl"
                    >
                      <Icon className="h-12 w-12 text-[#FF5722]" />
                    </motion.div>
                  </div>

                  {/* Card Content */}
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                  </div>

                  {/* Arrow between steps */}
                  {idx < steps.length - 1 && (
                    <div className="hidden md:block absolute -right-6 top-1/2 -translate-y-1/2 text-[#FF5722]/30">
                      <ArrowRight className="h-8 w-8" />
                    </div>
                  )}
                </Card>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
