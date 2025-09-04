"use client"

import { motion } from "framer-motion"

interface SectionDividerProps {
  variant?: "wave" | "curve" | "dots"
}

export default function SectionDivider({ variant = "wave" }: SectionDividerProps) {
  if (variant === "wave") {
    return (
      <div className="relative h-24 overflow-hidden">
        <svg className="absolute bottom-0 w-full h-full" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <motion.path
            d="M0,60 C300,120 900,0 1200,60 L1200,120 L0,120 Z"
            fill="url(#waveGradient)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
          <defs>
            <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00ffff" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#0080ff" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.3" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    )
  }

  if (variant === "curve") {
    return (
      <div className="relative h-20 overflow-hidden">
        <svg className="absolute bottom-0 w-full h-full" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <motion.path
            d="M0,120 C400,40 800,40 1200,120 L1200,120 L0,120 Z"
            fill="url(#curveGradient)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
          <defs>
            <linearGradient id="curveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#00ffff" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    )
  }

  // Dots variant
  return (
    <div className="flex justify-center items-center py-8 space-x-2">
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className={`w-3 h-3 rounded-full ${
            i % 3 === 0
              ? "bg-cyan-500 neon-glow-cyan"
              : i % 3 === 1
                ? "bg-purple-500 neon-glow-purple"
                : "bg-blue-500 neon-glow-blue"
          }`}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            delay: i * 0.2,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  )
}
