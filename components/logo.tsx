"use client"

import { Truck } from "lucide-react"
import { cn } from "@/lib/utils"

interface LogoProps {
  size?: "sm" | "md" | "lg"
  className?: string
}

export function Logo({ size = "md", className }: LogoProps) {
  const sizeClasses = {
    sm: "h-6 w-6",
    md: "h-8 w-8",
    lg: "h-10 w-10",
  }

  const textSizes = {
    sm: "text-lg",
    md: "text-xl md:text-2xl",
    lg: "text-2xl md:text-3xl",
  }

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div className="relative">
        <div className="absolute inset-0 bg-orange-200 rounded-lg blur-sm opacity-40"></div>
        <div className={cn("relative bg-orange-600 rounded-lg p-1.5 shadow-md", sizeClasses[size])}>
          <Truck className="h-full w-full text-white" />
        </div>
      </div>
      <span className={cn("font-bold text-orange-600", textSizes[size])}>
        Express Hauling
      </span>
    </div>
  )
}
