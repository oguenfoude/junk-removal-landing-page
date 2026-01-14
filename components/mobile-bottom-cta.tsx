"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle, Phone, Camera } from "lucide-react"
import { motion } from "framer-motion"

export function MobileBottomCTA() {
  const businessPhone = "(770) 539-5072"
  const whatsappUrl = "https://wa.me/213776863561"

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3, delay: 0.5 }}
      className="md:hidden fixed bottom-0 left-0 right-0 bg-white shadow-2xl p-3 z-50 border-t border-gray-200 flex gap-2"
    >
      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
        <Button
          onClick={() => {
            document.getElementById("hero-quote")?.scrollIntoView({ behavior: "smooth" })
          }}
          className="w-full bg-gradient-to-r from-[#FF5722] to-[#FF8C42] hover:from-[#FF6B35] hover:to-[#FF9F5A] text-white py-6 font-semibold flex items-center justify-center gap-2 shadow-lg rounded-xl"
        >
          <Camera className="h-5 w-5" />
          Get Quote
        </Button>
      </motion.div>
      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
        <Button
          onClick={() => (window.location.href = `tel:${businessPhone.replace(/\D/g, "")}`)}
          className="w-full bg-gray-900 hover:bg-gray-800 text-white py-6 font-semibold flex items-center justify-center gap-2 shadow-lg rounded-xl"
        >
          <Phone className="h-5 w-5" />
          Call
        </Button>
      </motion.div>
    </motion.div>
  )
}
