"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Camera, CheckCircle, MessageCircle, Mail, Upload, X } from "lucide-react"
import { motion } from "framer-motion"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { cn } from "@/lib/utils"

const quoteSchema = z.object({
  zipCode: z.string().min(5, "Please enter a valid zip code").max(10),
  phone: z.string().min(10, "Please enter a valid phone number"),
})

type QuoteForm = z.infer<typeof quoteSchema>

export function HeroSection() {
  const [uploadedImage, setUploadedImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const businessPhone = "(770) 539-5072"
  const whatsappUrl = "https://wa.me/17705395072"

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<QuoteForm>({
    resolver: zodResolver(quoteSchema),
  })

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setUploadedImage(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const removeImage = () => {
    setUploadedImage(null)
    setImagePreview(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const onSubmit = (data: QuoteForm) => {
    // Handle form submission - in production, this would send to backend
    console.log("Form submitted:", data, uploadedImage)
    // For demo purposes, open WhatsApp with message
    const message = `Hi! I need a quote for junk removal.\nZip Code: ${data.zipCode}\nPhone: ${data.phone}`
    window.open(`https://wa.me/17705395072?text=${encodeURIComponent(message)}`, "_blank")
    reset()
    removeImage()
  }

  const handleEmailQuote = () => {
    const form = document.querySelector("form")
    if (form) {
      const formData = new FormData(form)
      const emailBody = `Junk Removal Quote Request\n\nZip Code: ${formData.get("zipCode")}\nPhone: ${formData.get("phone")}`
      window.location.href = `mailto:contact@expresshauling.com?subject=Junk Removal Quote&body=${encodeURIComponent(emailBody)}`
    }
  }

  return (
    <section className="pt-32 pb-12 md:pt-40 md:pb-20 bg-gradient-to-b from-orange-50 via-white to-white px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Side - Value Proposition */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight text-balance">
              We Haul Your Junk Away.
              <br />
              <span className="text-orange-600">Fast. Affordable. Done Right.</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-600 leading-relaxed text-balance">
              Don't lift a finger. Text us a photo, get an instant quote, and we'll handle the rest. Same-day service
              available.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-2 text-sm font-semibold text-gray-700"
              >
                <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                <span>Licensed & Insured</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-2 text-sm font-semibold text-gray-700"
              >
                <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                <span>Eco-Friendly</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex items-center gap-2 text-sm font-semibold text-gray-700"
              >
                <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                <span>5-Star Rated</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Side - Photo Quote Widget */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            id="hero-quote"
          >
            <Card className="bg-white shadow-2xl p-6 md:p-8 rounded-2xl border-0">
              <h3 className="text-2xl font-bold mb-6 text-gray-900 flex items-center gap-2">
                <Camera className="h-6 w-6 text-orange-600" />
                Get Instant Quote in 2 Minutes
              </h3>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Photo Upload Area */}
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className={cn(
                    "border-2 border-dashed rounded-lg p-8 text-center transition-all cursor-pointer",
                    imagePreview
                      ? "border-green-500 bg-green-50"
                      : "border-orange-500 hover:bg-orange-50 bg-white"
                  )}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  {imagePreview ? (
                    <div className="relative">
                      <img
                        src={imagePreview}
                        alt="Upload preview"
                        className="max-h-48 mx-auto rounded-lg object-cover"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          removeImage()
                        }}
                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <Camera className="mx-auto h-12 w-12 text-orange-600 mb-3" />
                      <p className="font-semibold text-gray-900">Upload Photo of Your Junk</p>
                      <p className="text-sm text-gray-500 mt-1">Or drag and drop here</p>
                      <Upload className="mx-auto h-6 w-6 text-gray-400 mt-2" />
                    </>
                  )}
                </div>

                {/* Quick Details */}
                <div className="space-y-3">
                  <div>
                    <Input
                      placeholder="Your zip code"
                      {...register("zipCode")}
                      className={cn(
                        "bg-gray-50 border-gray-300",
                        errors.zipCode && "border-red-500 focus-visible:ring-red-500"
                      )}
                    />
                    {errors.zipCode && (
                      <p className="text-red-500 text-xs mt-1">{errors.zipCode.message}</p>
                    )}
                  </div>
                  <div>
                    <Input
                      placeholder="Phone number (for quote)"
                      type="tel"
                      {...register("phone")}
                      className={cn(
                        "bg-gray-50 border-gray-300",
                        errors.phone && "border-red-500 focus-visible:ring-red-500"
                      )}
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>
                    )}
                  </div>
                </div>

                {/* Submit Methods */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <Button
                    type="submit"
                    className="bg-green-600 hover:bg-green-700 text-white w-full font-semibold shadow-lg hover:shadow-xl transition-all"
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    WhatsApp
                  </Button>
                  <Button
                    type="button"
                    onClick={handleEmailQuote}
                    className="bg-orange-600 hover:bg-orange-700 text-white w-full font-semibold shadow-lg hover:shadow-xl transition-all"
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    Email
                  </Button>
                </div>

                <p className="text-xs text-gray-500 text-center pt-2 flex items-center justify-center gap-1">
                  <span className="animate-pulse">⚡</span>
                  Average response time: 5 minutes
                </p>
              </form>

              <div className="mt-6 pt-6 border-t border-gray-200 text-center">
                <a
                  href={`tel:${businessPhone.replace(/\D/g, "")}`}
                  className="text-orange-600 font-semibold hover:text-orange-700 transition inline-flex items-center gap-2"
                >
                  Or call now: {businessPhone}
                </a>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
