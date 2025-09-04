"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export default function CursorFollower() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (!isClient || typeof window === "undefined") return

    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", updateMousePosition)

    return () => {
      window.removeEventListener("mousemove", updateMousePosition)
    }
  }, [isClient])

  if (!isClient) return null

  return (
    <>
      {/* Spring Motion Circle */}
      <motion.div
        className="fixed top-0 left-0 w-6 h-6 bg-gradient-to-bl from-primary to-primary/80 rounded-full pointer-events-none z-50 mix-blend-difference opacity-70"
        animate={{
          x: mousePosition.x - 12,
          y: mousePosition.y - 12,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 28,
          mass: 0.5,
        }}
      />

      {/* Regular Motion Circle */}
      <motion.div
        className="fixed top-0 left-0 w-3 h-3 bg-gradient-to-bl from-primary to-primary/80 rounded-full pointer-events-none z-50 mix-blend-difference opacity-90"
        animate={{
          x: mousePosition.x - 6,
          y: mousePosition.y - 6,
        }}
        transition={{
          duration: 0.1,
          ease: "easeOut",
        }}
      />
    </>
  )
}
