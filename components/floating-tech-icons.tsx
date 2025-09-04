"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

const techIcons = [
  { name: "React", symbol: "⚛️", color: "text-blue-400" },
  { name: "Node.js", symbol: "🟢", color: "text-green-400" },
  { name: "Python", symbol: "🐍", color: "text-yellow-400" },
  { name: "TypeScript", symbol: "📘", color: "text-blue-500" },
  { name: "Next.js", symbol: "▲", color: "text-gray-400" },
  { name: "Database", symbol: "🗄️", color: "text-purple-400" },
  { name: "API", symbol: "🔗", color: "text-orange-400" },
  { name: "Cloud", symbol: "☁️", color: "text-cyan-400" },
  { name: "Security", symbol: "🔒", color: "text-red-400" },
  { name: "Mobile", symbol: "📱", color: "text-pink-400" },
]

export default function FloatingTechIcons() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (!isClient || typeof window === "undefined") return

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [isClient])

  if (!isClient) return null

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {techIcons.map((icon, index) => {
        const baseX = (index * 37) % 100
        const baseY = (index * 23) % 100
        const parallaxStrength = 0.02 + (index % 3) * 0.01
        const rotationSpeed = 10 + (index % 4) * 5

        return (
          <motion.div
            key={icon.name}
            className="absolute opacity-20 hover:opacity-40 transition-opacity duration-300"
            style={{
              left: `${baseX}%`,
              top: `${baseY}%`,
            }}
            animate={{
              x: (mousePosition.x - 50) * parallaxStrength * (index % 2 === 0 ? 1 : -1),
              y: (mousePosition.y - 50) * parallaxStrength * (index % 2 === 0 ? 1 : -1),
              rotate: [0, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              x: { type: "spring", stiffness: 50, damping: 20 },
              y: { type: "spring", stiffness: 50, damping: 20 },
              rotate: {
                duration: rotationSpeed,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              },
              scale: {
                duration: 4 + index * 0.5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              },
            }}
            whileHover={{
              scale: 1.5,
              opacity: 0.8,
              transition: { duration: 0.2 },
            }}
          >
            <motion.div
              className={`text-2xl md:text-3xl ${icon.color} filter drop-shadow-lg`}
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 3 + (index % 3),
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: index * 0.2,
              }}
            >
              {icon.symbol}
            </motion.div>

            <motion.div
              className="absolute -inset-2 rounded-full bg-primary/10 blur-sm"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 2 + index * 0.3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: index * 0.1,
              }}
            />
          </motion.div>
        )
      })}

      {/* Additional floating geometric shapes */}
      {Array.from({ length: 8 }).map((_, index) => (
        <motion.div
          key={`shape-${index}`}
          className="absolute opacity-10"
          style={{
            left: `${(index * 43 + 20) % 100}%`,
            top: `${(index * 31 + 15) % 100}%`,
          }}
          animate={{
            x: (mousePosition.x - 50) * 0.015 * (index % 2 === 0 ? -1 : 1),
            y: (mousePosition.y - 50) * 0.015 * (index % 2 === 0 ? -1 : 1),
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            x: { type: "spring", stiffness: 30, damping: 25 },
            y: { type: "spring", stiffness: 30, damping: 25 },
            rotate: {
              duration: 15 + index * 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            },
            scale: {
              duration: 6 + index * 0.8,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            },
          }}
        >
          <div
            className={`w-4 h-4 md:w-6 md:h-6 border border-primary/20 ${
              index % 3 === 0 ? "rounded-full" : index % 3 === 1 ? "rounded-none rotate-45" : "rounded-sm"
            }`}
          />
        </motion.div>
      ))}
    </div>
  )
}
