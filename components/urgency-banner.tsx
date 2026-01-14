"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Zap, ArrowRight } from "lucide-react"

export function UrgencyBanner() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="py-8 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#FF5722] via-[#FF6B35] to-[#FF8C42] text-white relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-black/5"></div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              <Zap className="h-6 w-6 md:h-8 md:w-8" />
            </motion.div>
            <div>
              <p className="text-lg md:text-xl font-bold">Limited Availability</p>
              <p className="text-sm md:text-base opacity-90">
                Only 3 same-day slots left this week!
              </p>
            </div>
          </div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              className="bg-white text-[#FF5722] hover:bg-gray-100 font-semibold shadow-xl hover:shadow-2xl transition-all flex items-center gap-2 rounded-xl px-6 h-12"
              onClick={() => {
                document.getElementById("hero-quote")?.scrollIntoView({ behavior: "smooth" })
              }}
            >
              Book Now
              <ArrowRight className="h-4 w-4" />
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
