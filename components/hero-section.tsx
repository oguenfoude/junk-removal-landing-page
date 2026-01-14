"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Camera, CheckCircle, MessageCircle, Upload, X, Sparkles, ArrowRight, Phone } from "lucide-react"
import { motion } from "framer-motion"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { cn } from "@/lib/utils"

const quoteSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  address: z.string().min(5, "Please enter your full address"),
  zipCode: z.string().min(5, "Please enter a valid zip code").max(10),
  phone: z.string().min(10, "Please enter a valid phone number"),
})

type QuoteForm = z.infer<typeof quoteSchema>

export function HeroSection() {
  const [uploadedImage, setUploadedImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const businessPhone = "(770) 539-5072"
  const whatsappUrl = "https://wa.me/213776863561"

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
    const message = `Hi! I need a quote for junk removal.

📋 My Information:
• Name: ${data.fullName}
• Address: ${data.address}
• Zip Code: ${data.zipCode}
• Phone: ${data.phone}

Please send me a quote!`
    
    window.open(`https://wa.me/213776863561?text=${encodeURIComponent(message)}`, "_blank")
    reset()
    removeImage()
  }

  return (
    <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-br from-orange-50/50 via-white to-teal-50/30 relative overflow-hidden">
      {/* Subtle decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-orange-100/30 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-teal-100/30 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Side - Value Proposition */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 rounded-full text-sm font-semibold text-orange-700 border border-orange-200"
            >
              <Sparkles className="h-4 w-4" />
              Same-Day Service Available
            </motion.div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight text-balance">
              We Haul Your Junk Away.
              <br />
              <span className="text-orange-600">
                Fast. Affordable. Done Right.
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-600 leading-relaxed text-balance max-w-xl">
              Don't lift a finger. Text us a photo, get an instant quote, and we'll handle the rest. Professional junk removal service you can trust.
            </p>

            <div className="flex flex-wrap gap-3 pt-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-2 text-sm font-semibold text-gray-700 bg-white px-4 py-2.5 rounded-xl shadow-sm border border-gray-100"
              >
                <CheckCircle className="h-5 w-5 text-teal-600 flex-shrink-0" />
                <span>Licensed & Insured</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-2 text-sm font-semibold text-gray-700 bg-white px-4 py-2.5 rounded-xl shadow-sm border border-gray-100"
              >
                <CheckCircle className="h-5 w-5 text-teal-600 flex-shrink-0" />
                <span>Eco-Friendly</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex items-center gap-2 text-sm font-semibold text-gray-700 bg-white px-4 py-2.5 rounded-xl shadow-sm border border-gray-100"
              >
                <CheckCircle className="h-5 w-5 text-teal-600 flex-shrink-0" />
                <span>5-Star Rated</span>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="pt-4"
            >
              <Button
                size="lg"
                className="bg-orange-600 hover:bg-orange-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all px-8 h-14 text-base rounded-xl"
                onClick={() => {
                  document.getElementById("hero-quote")?.scrollIntoView({ behavior: "smooth" })
                }}
              >
                Get Free Quote
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Side - Photo Quote Widget */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            id="hero-quote"
          >
            <Card className="bg-white shadow-xl p-6 md:p-8 rounded-2xl border border-gray-100">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Get Your Free Quote
                </h3>
                <p className="text-gray-600 text-sm">
                  Fill out the form and we'll send you a quote via WhatsApp
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Full Name */}
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <Input
                    id="fullName"
                    placeholder="e.g. John Smith"
                    {...register("fullName")}
                    className={cn(
                      "h-11 border-gray-300 focus:border-orange-500 focus:ring-orange-500 rounded-lg",
                      errors.fullName && "border-red-500 focus:ring-red-500"
                    )}
                  />
                  {errors.fullName && (
                    <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>
                  )}
                </div>

                {/* Full Address */}
                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Address <span className="text-red-500">*</span>
                  </label>
                  <Textarea
                    id="address"
                    placeholder="e.g. 123 Main Street, Norcross, GA"
                    rows={2}
                    {...register("address")}
                    className={cn(
                      "border-gray-300 focus:border-orange-500 focus:ring-orange-500 rounded-lg resize-none",
                      errors.address && "border-red-500 focus:ring-red-500"
                    )}
                  />
                  {errors.address && (
                    <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>
                  )}
                </div>

                {/* Zip Code */}
                <div>
                  <label htmlFor="zipCode" className="block text-sm font-medium text-gray-700 mb-2">
                    Zip Code <span className="text-red-500">*</span>
                  </label>
                  <Input
                    id="zipCode"
                    placeholder="e.g. 30071"
                    {...register("zipCode")}
                    className={cn(
                      "h-11 border-gray-300 focus:border-orange-500 focus:ring-orange-500 rounded-lg",
                      errors.zipCode && "border-red-500 focus:ring-red-500"
                    )}
                  />
                  {errors.zipCode && (
                    <p className="text-red-500 text-xs mt-1">{errors.zipCode.message}</p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="e.g. (770) 123-4567"
                    {...register("phone")}
                    className={cn(
                      "h-11 border-gray-300 focus:border-orange-500 focus:ring-orange-500 rounded-lg",
                      errors.phone && "border-red-500 focus:ring-red-500"
                    )}
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>
                  )}
                  <p className="text-xs text-gray-500 mt-1">We'll send your quote via WhatsApp</p>
                </div>

                {/* Photo Upload Area */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Photo of Your Junk (Optional)
                  </label>
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className={cn(
                      "border-2 border-dashed rounded-xl p-6 text-center transition-all cursor-pointer",
                      imagePreview
                        ? "border-teal-500 bg-teal-50"
                        : "border-gray-300 hover:border-orange-400 hover:bg-orange-50/30 bg-gray-50"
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
                          alt="Your junk photo"
                          className="max-h-32 mx-auto rounded-lg object-cover shadow-sm"
                        />
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            removeImage()
                          }}
                          className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ) : (
                      <div>
                        <div className="inline-flex items-center justify-center w-10 h-10 bg-orange-100 rounded-lg mb-2">
                          <Camera className="h-5 w-5 text-orange-600" />
                        </div>
                        <p className="text-sm text-gray-600">Click to upload photo</p>
                        <p className="text-xs text-gray-400 mt-1">or drag and drop</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold shadow-md hover:shadow-lg transition-all h-12 rounded-lg mt-2"
                >
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Get My Free Quote via WhatsApp
                </Button>

                <p className="text-xs text-center text-gray-500 pt-1">
                  ⚡ We respond within 5 minutes
                </p>
              </form>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-600 text-center mb-2">Prefer to call?</p>
                <a
                  href={`tel:${businessPhone.replace(/\D/g, "")}`}
                  className="flex items-center justify-center gap-2 text-orange-600 font-semibold hover:text-orange-700 transition"
                >
                  <Phone className="h-4 w-4" />
                  {businessPhone}
                </a>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
