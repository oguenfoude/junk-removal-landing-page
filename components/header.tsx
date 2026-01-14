"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import { Logo } from "@/components/logo"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const businessPhone = "(770) 539-5072"

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        scrolled
          ? "bg-white/98 backdrop-blur-md shadow-xl border-b border-gray-100"
          : "bg-white/95 backdrop-blur-sm shadow-md"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex-shrink-0"
          >
            <a href="/" className="block">
              <Logo size="md" />
            </a>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <motion.a
              href="#services"
              className="text-gray-700 hover:text-[#FF5722] transition-colors font-medium text-sm"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Services
            </motion.a>
            <motion.a
              href="#how-it-works"
              className="text-gray-700 hover:text-[#FF5722] transition-colors font-medium text-sm"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              How It Works
            </motion.a>
            <motion.a
              href="#pricing"
              className="text-gray-700 hover:text-[#FF5722] transition-colors font-medium text-sm"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Pricing
            </motion.a>
            <motion.a
              href="#faq"
              className="text-gray-700 hover:text-[#FF5722] transition-colors font-medium text-sm"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              FAQ
            </motion.a>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <motion.a
              href={`tel:${businessPhone.replace(/\D/g, "")}`}
              className="flex items-center gap-2 text-[#FF5722] font-semibold hover:text-[#FF6B35] transition-colors group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="p-1.5 bg-gradient-to-br from-[#FF5722]/10 to-[#FF8C42]/10 rounded-lg group-hover:from-[#FF5722]/20 group-hover:to-[#FF8C42]/20 transition">
                <Phone className="h-4 w-4 group-hover:animate-pulse" />
              </div>
              <span className="hidden lg:inline font-bold">{businessPhone}</span>
            </motion.a>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                className="bg-gradient-to-r from-[#FF5722] to-[#FF8C42] hover:from-[#FF6B35] hover:to-[#FF9F5A] text-white font-semibold shadow-lg hover:shadow-xl transition-all rounded-xl"
                onClick={() => {
                  document.getElementById("hero-quote")?.scrollIntoView({ behavior: "smooth" })
                }}
              >
                Get Free Quote
              </Button>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 -mr-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-gray-700" />
            ) : (
              <Menu className="h-6 w-6 text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden pb-4 border-t border-gray-200 overflow-hidden"
            >
              <div className="flex flex-col gap-2 pt-4">
                <a
                  href="#services"
                  className="block py-2 text-gray-700 hover:text-[#FF5722] font-medium transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Services
                </a>
                <a
                  href="#how-it-works"
                  className="block py-2 text-gray-700 hover:text-[#FF5722] font-medium transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  How It Works
                </a>
                <a
                  href="#pricing"
                  className="block py-2 text-gray-700 hover:text-[#FF5722] font-medium transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Pricing
                </a>
                <a
                  href="#faq"
                  className="block py-2 text-gray-700 hover:text-[#FF5722] font-medium transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  FAQ
                </a>
                <div className="pt-4 border-t border-gray-200 mt-2 space-y-2">
                  <a
                    href={`tel:${businessPhone.replace(/\D/g, "")}`}
                    className="flex items-center gap-2 py-2 font-semibold text-[#FF5722]"
                  >
                    <Phone className="h-5 w-5" />
                    Call: {businessPhone}
                  </a>
                  <Button
                    className="w-full bg-gradient-to-r from-[#FF5722] to-[#FF8C42] hover:from-[#FF6B35] hover:to-[#FF9F5A] text-white font-semibold rounded-xl"
                    onClick={() => {
                      setMobileMenuOpen(false)
                      document.getElementById("hero-quote")?.scrollIntoView({ behavior: "smooth" })
                    }}
                  >
                    Get Free Quote
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}
