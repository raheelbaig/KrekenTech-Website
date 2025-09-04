"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export default function FloatingGeometricShapes() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  const shapes = [
    { id: 1, size: 60, color: "cyan", delay: 0 },
    { id: 2, size: 40, color: "purple", delay: 1 },
    { id: 3, size: 80, color: "blue", delay: 2 },
    { id: 4, size: 50, color: "cyan", delay: 3 },
    { id: 5, size: 35, color: "purple", delay: 4 },
    { id: 6, size: 70, color: "blue", delay: 5 },
  ]

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {shapes.map((shape) => (
        <motion.div
          key={shape.id}
          className={`absolute rounded-full opacity-20 ${
            shape.color === "cyan"
              ? "bg-cyan-500 neon-glow-cyan"
              : shape.color === "purple"
                ? "bg-purple-500 neon-glow-purple"
                : "bg-blue-500 neon-glow-blue"
          }`}
          style={{
            width: shape.size,
            height: shape.size,
            left: `${10 + shape.id * 15}%`,
            top: `${20 + shape.id * 10}%`,
          }}
          animate={{
            x: mousePosition.x * 0.01 * shape.id,
            y: mousePosition.y * 0.01 * shape.id,
            rotate: 360,
            scale: [1, 1.2, 1],
          }}
          transition={{
            rotate: { duration: 10 + shape.delay, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
            scale: { duration: 3 + shape.delay, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
            x: { type: "spring", stiffness: 50, damping: 20 },
            y: { type: "spring", stiffness: 50, damping: 20 },
          }}
        />
      ))}

      {/* Additional geometric shapes */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`triangle-${i}`}
          className="absolute opacity-10"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: 0,
            height: 0,
            borderLeft: `${15 + Math.random() * 20}px solid transparent`,
            borderRight: `${15 + Math.random() * 20}px solid transparent`,
            borderBottom: `${20 + Math.random() * 30}px solid ${
              i % 3 === 0 ? "#00ffff" : i % 3 === 1 ? "#8b5cf6" : "#0080ff"
            }`,
          }}
          animate={{
            rotate: 360,
            x: mousePosition.x * 0.005 * (i + 1),
            y: mousePosition.y * 0.005 * (i + 1),
          }}
          transition={{
            rotate: { duration: 8 + i, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
            x: { type: "spring", stiffness: 30, damping: 15 },
            y: { type: "spring", stiffness: 30, damping: 15 },
          }}
        />
      ))}
    </div>
  )
}
