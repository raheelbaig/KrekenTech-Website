"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export default function AnimatedHeroBackground() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (!isClient || typeof window === "undefined") return

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: Math.max(0, Math.min(e.clientX, window.innerWidth)),
        y: Math.max(0, Math.min(e.clientY, window.innerHeight)),
      })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [isClient])

  return (
    <div className="absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            "linear-gradient(45deg, hsl(var(--primary) / 0.15) 0%, hsl(var(--background)) 50%, hsl(var(--primary) / 0.08) 100%)",
            "linear-gradient(135deg, hsl(var(--primary) / 0.12) 0%, hsl(var(--background)) 50%, hsl(var(--primary) / 0.15) 100%)",
            "linear-gradient(225deg, hsl(var(--primary) / 0.18) 0%, hsl(var(--background)) 50%, hsl(var(--primary) / 0.10) 100%)",
            "linear-gradient(315deg, hsl(var(--primary) / 0.10) 0%, hsl(var(--background)) 50%, hsl(var(--primary) / 0.18) 100%)",
            "linear-gradient(45deg, hsl(var(--primary) / 0.15) 0%, hsl(var(--background)) 50%, hsl(var(--primary) / 0.08) 100%)",
          ],
        }}
        transition={{
          duration: 20,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      />

      <motion.div
        className="absolute inset-0 opacity-60"
        animate={{
          background: [
            "radial-gradient(circle at 20% 80%, hsl(var(--primary) / 0.2) 0%, transparent 50%)",
            "radial-gradient(circle at 80% 20%, hsl(var(--primary) / 0.2) 0%, transparent 50%)",
            "radial-gradient(circle at 40% 40%, hsl(var(--primary) / 0.2) 0%, transparent 50%)",
            "radial-gradient(circle at 60% 80%, hsl(var(--primary) / 0.2) 0%, transparent 50%)",
            "radial-gradient(circle at 20% 80%, hsl(var(--primary) / 0.2) 0%, transparent 50%)",
          ],
        }}
        transition={{
          duration: 15,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />

      {/* Animated Grid */}
      <div className="absolute inset-0 opacity-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-[linear-gradient(rgba(34,197,94,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.1)_1px,transparent_1px)] bg-[size:50px_50px]"
          style={{
            transform: `translate(${mousePosition.x * 0.005}px, ${mousePosition.y * 0.005}px)`,
          }}
        />
      </div>

      <motion.div
        className="absolute top-1/4 right-1/4 h-64 w-64 rounded-full bg-gradient-to-br from-primary/25 to-primary/10 blur-3xl"
        animate={{
          x: Math.max(-50, Math.min(50, mousePosition.x * 0.01)),
          y: Math.max(-50, Math.min(50, mousePosition.y * 0.01)),
          rotate: 360,
          scale: [1, 1.3, 0.8, 1.2, 1],
        }}
        transition={{
          x: { type: "spring", stiffness: 50, damping: 20 },
          y: { type: "spring", stiffness: 50, damping: 20 },
          rotate: { duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
          scale: { duration: 12, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
        }}
      />

      <motion.div
        className="absolute bottom-1/4 left-1/4 h-48 w-48 rounded-full bg-gradient-to-br from-primary/20 to-primary/8 blur-3xl"
        animate={{
          x: Math.max(-40, Math.min(40, mousePosition.x * -0.008)),
          y: Math.max(-40, Math.min(40, mousePosition.y * -0.008)),
          rotate: -360,
          scale: [1, 0.7, 1.4, 0.9, 1],
        }}
        transition={{
          x: { type: "spring", stiffness: 40, damping: 25 },
          y: { type: "spring", stiffness: 40, damping: 25 },
          rotate: { duration: 25, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
          scale: { duration: 14, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
        }}
      />

      <motion.div
        className="absolute top-1/2 left-1/2 h-32 w-32 rounded-full bg-gradient-to-br from-primary/15 to-primary/5 blur-2xl"
        animate={{
          x: Math.max(-30, Math.min(30, mousePosition.x * 0.006)),
          y: Math.max(-30, Math.min(30, mousePosition.y * -0.006)),
          rotate: 180,
          scale: [1, 1.5, 0.6, 1.1, 1],
        }}
        transition={{
          x: { type: "spring", stiffness: 60, damping: 15 },
          y: { type: "spring", stiffness: 60, damping: 15 },
          rotate: { duration: 30, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
          scale: { duration: 16, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
        }}
      />

      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full ${
              i % 3 === 0
                ? "h-2 w-2 bg-primary/40"
                : i % 3 === 1
                  ? "h-1 w-1 bg-primary/30"
                  : "h-1.5 w-1.5 bg-primary/20"
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: Math.max(-30, Math.min(30, mousePosition.x * (0.0008 + i * 0.00008))),
              y: Math.max(-30, Math.min(30, mousePosition.y * (0.0008 + i * 0.00008))),
              opacity: [0.2, 0.9, 0.1, 0.7, 0.2],
              scale: [1, 1.5, 0.5, 1.2, 1],
            }}
            transition={{
              x: { type: "spring", stiffness: 25, damping: 35 },
              y: { type: "spring", stiffness: 25, damping: 35 },
              opacity: { duration: 4 + i * 0.3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
              scale: { duration: 3 + i * 0.2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
            }}
          />
        ))}
      </div>

      {isClient && (
        <motion.div
          className="absolute h-96 w-96 rounded-full bg-gradient-radial from-primary/15 to-transparent blur-2xl pointer-events-none"
          animate={{
            x: Math.max(
              -192,
              Math.min((typeof window !== "undefined" ? window.innerWidth : 1920) - 192, mousePosition.x - 192),
            ),
            y: Math.max(
              -192,
              Math.min((typeof window !== "undefined" ? window.innerHeight : 1080) - 192, mousePosition.y - 192),
            ),
            scale: [1, 1.2, 0.8, 1.1, 1],
            opacity: [0.6, 0.9, 0.4, 0.8, 0.6],
          }}
          transition={{
            x: { type: "spring", stiffness: 100, damping: 30 },
            y: { type: "spring", stiffness: 100, damping: 30 },
            scale: { duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
            opacity: { duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
          }}
        />
      )}
    </div>
  )
}
