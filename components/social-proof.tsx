"use client"

import { Card } from "@/components/ui/card"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Star } from "lucide-react"
import { motion } from "framer-motion"
import { useState } from "react"

export function SocialProof() {
  const [sliderPosition, setSliderPosition] = useState(50)

  const reviews = [
    {
      name: "Sarah M.",
      location: "Norcross, GA",
      text: "Fast, professional, and affordable. They removed an entire shed's worth of junk in under 2 hours! The team was courteous and the pricing was exactly what they quoted. Highly recommend!",
      initials: "SM",
      rating: 5,
    },
    {
      name: "Michael T.",
      location: "Alpharetta, GA",
      text: "Best junk removal service I've used. No hidden fees, fair pricing, and super friendly crew. They even helped me organize what to keep vs. what to donate. 5 stars!",
      initials: "MT",
      rating: 5,
    },
    {
      name: "Jennifer L.",
      location: "Atlanta, GA",
      text: "Called at 9am, they were here by 11am. Cleared out my entire garage. The quote was spot-on and they worked so efficiently. Will definitely use again!",
      initials: "JL",
      rating: 5,
    },
    {
      name: "Robert K.",
      location: "Roswell, GA",
      text: "Estate cleanout was seamless. They handled everything with care and respect. Pricing was transparent from the start. Professional service all around.",
      initials: "RK",
      rating: 5,
    },
    {
      name: "Maria G.",
      location: "Duluth, GA",
      text: "Same-day service when I needed it most. The team was punctual, professional, and got the job done quickly. Fair pricing and great communication throughout.",
      initials: "MG",
      rating: 5,
    },
    {
      name: "David P.",
      location: "Sandy Springs, GA",
      text: "Construction debris removal was a breeze. They showed up on time, worked fast, and left the area spotless. Would hire again in a heartbeat!",
      initials: "DP",
      rating: 5,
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
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-6 w-6 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-3xl font-bold text-gray-900">4.90</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-2 text-balance">
            Rated by Over 2,000 Satisfied Customers
          </h2>
          <p className="text-gray-600 text-lg md:text-xl">Join thousands of happy customers in the Atlanta area</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-6 mb-12"
        >
          {reviews.slice(0, 3).map((review, idx) => (
            <motion.div key={idx} variants={itemVariants}>
              <Card className="p-6 border-gray-200 hover:shadow-xl transition-all duration-300 h-full">
                <div className="flex mb-4 gap-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed">"{review.text}"</p>
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${review.name}`} />
                    <AvatarFallback className="bg-orange-100 text-orange-600">
                      {review.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-gray-900">{review.name}</p>
                    <p className="text-sm text-gray-500">{review.location}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Before/After Slider */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-200 shadow-lg"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-8 text-gray-900">
            See the Transformation
          </h3>
          <div className="relative bg-white rounded-xl overflow-hidden shadow-xl max-w-4xl mx-auto">
            <div className="relative h-64 md:h-96">
              {/* Before Image */}
              <div
                className="absolute inset-0 bg-gradient-to-br from-gray-400 to-gray-600"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white p-4">
                    <p className="text-2xl font-bold mb-2">Before</p>
                    <p className="text-sm opacity-90">Cluttered Garage</p>
                  </div>
                </div>
              </div>

              {/* After Image */}
              <div
                className="absolute inset-0 bg-gradient-to-br from-green-400 to-green-600"
                style={{ clipPath: `inset(0 0 0 ${sliderPosition}%)` }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white p-4">
                    <p className="text-2xl font-bold mb-2">After</p>
                    <p className="text-sm opacity-90">Clean & Organized</p>
                  </div>
                </div>
              </div>

              {/* Slider Control */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize shadow-lg z-10"
                style={{ left: `${sliderPosition}%` }}
                onMouseDown={(e) => {
                  const rect = e.currentTarget.parentElement?.getBoundingClientRect()
                  if (!rect) return

                  const handleMove = (moveEvent: MouseEvent) => {
                    const x = moveEvent.clientX - rect.left
                    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100))
                    setSliderPosition(percentage)
                  }

                  const handleUp = () => {
                    document.removeEventListener("mousemove", handleMove)
                    document.removeEventListener("mouseup", handleUp)
                  }

                  document.addEventListener("mousemove", handleMove)
                  document.addEventListener("mouseup", handleUp)
                }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center">
                  <div className="flex gap-1">
                    <div className="w-1 h-3 bg-gray-400 rounded"></div>
                    <div className="w-1 h-3 bg-gray-400 rounded"></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-4 bg-gray-50 border-t border-gray-200">
              <p className="text-center text-sm text-gray-600">
                <span className="font-semibold">Garage Cleanout - Alpharetta, GA</span> | Drag the slider to compare
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
