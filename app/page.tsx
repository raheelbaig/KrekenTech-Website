"use client"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Code, Database, Globe, Layers, Server, Zap, Menu, X } from "lucide-react"
import CursorFollower from "@/components/cursor-follower"
import AnimatedHeroBackground from "@/components/animated-hero-background"
import FloatingTechIcons from "@/components/floating-tech-icons"
import TypewriterText from "@/components/typewriter-text"
import Link from "next/link"
import FloatingGeometricShapes from "@/components/floating-geometric-shapes"
import SectionDivider from "@/components/section-divider"
import { motion, AnimatePresence } from "framer-motion"

export default function KrakenTechLanding() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const handleScroll = () => {
        setIsScrolled(window.scrollY > 50)
      }
      window.addEventListener("scroll", handleScroll)
      return () => window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CTO at TechStart",
      content:
        "Kraken Tech delivered an exceptional full-stack solution that exceeded our expectations. Their expertise in modern technologies is unmatched.",
      image: "/professional-woman-avatar.png",
    },
    {
      name: "Michael Chen",
      role: "Founder at InnovateLab",
      content:
        "The team's attention to detail and innovative approach to our DApp development was impressive. Highly recommend their services.",
      image: "/professional-man-avatar.png",
    },
    {
      name: "Emily Rodriguez",
      role: "Product Manager at DataFlow",
      content:
        "Outstanding database optimization and backend architecture. Our application performance improved by 300% after their work.",
      image: "/professional-woman-avatar.png",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-950 text-white overflow-x-hidden">
      <CursorFollower />
      <FloatingGeometricShapes />

      {/* Navbar */}
      <motion.header
        className="fixed top-0 left-0 right-0 z-50"
        initial={{ y: -100 }}
        animate={{
          y: 0,
          marginTop: "20px",
          marginLeft: isScrolled ? "0.5rem" : "0",
          marginRight: isScrolled ? "0.5rem" : "0",
          width: isScrolled ? "80%" : "100%",
          left: isScrolled ? "10%" : "0",
          borderRadius: isScrolled ? "9999px" : "0",
          border: isScrolled ? "1px solid hsl(var(--primary) / 0.3)" : "1px solid transparent",
        }}
        transition={{ duration: 0.3 }}
        style={{
          background: isScrolled ? "rgba(17, 24, 39, 0.8)" : "rgba(17, 24, 39, 0.95)",
          backdropFilter: isScrolled ? "blur(20px)" : "blur(8px)",
          boxShadow: isScrolled ? "0 8px 32px rgba(6, 182, 212, 0.15)" : "none",
        }}
      >
        <div
          className={`container mx-auto max-w-7xl transition-all duration-300 ${
            isScrolled ? "px-4" : "px-4 sm:px-6 lg:px-8"
          }`}
        >
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Kraken Tech
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <motion.a
                href="#services"
                className={`transition-colors ${
                  isScrolled ? "text-gray-200 hover:text-cyan-300" : "text-gray-300 hover:text-cyan-400"
                }`}
                whileHover={{ scale: 1.05 }}
              >
                Services
              </motion.a>
              <motion.a
                href="#about"
                className={`transition-colors ${
                  isScrolled ? "text-gray-200 hover:text-cyan-300" : "text-gray-300 hover:text-cyan-400"
                }`}
                whileHover={{ scale: 1.05 }}
              >
                About
              </motion.a>
              <motion.a
                href="#testimonials"
                className={`transition-colors ${
                  isScrolled ? "text-gray-200 hover:text-cyan-300" : "text-gray-300 hover:text-cyan-400"
                }`}
                whileHover={{ scale: 1.05 }}
              >
                Testimonials
              </motion.a>
              <motion.div whileHover={{ scale: 1.05 }}>
                <Link
                  href="/contact"
                  className={`transition-colors ${
                    isScrolled ? "text-gray-200 hover:text-cyan-300" : "text-gray-300 hover:text-cyan-400"
                  }`}
                >
                  Contact
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white border-0">
                  Get Started
                </Button>
              </motion.div>
            </nav>

            {/* Mobile Menu Button */}
            <motion.button
              className="md:hidden p-2 rounded-lg bg-gray-800 text-gray-300 hover:text-white hover:bg-gray-700 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              whileTap={{ scale: 0.95 }}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                className={`md:hidden absolute top-full left-0 right-0 mt-2 bg-gray-900/95 backdrop-blur-md rounded-lg border border-gray-800 shadow-xl ${
                  isScrolled ? "mx-2" : ""
                }`}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
              >
                <div className="px-4 py-6 space-y-4">
                  {["Services", "About", "Testimonials"].map((item, index) => (
                    <motion.a
                      key={item}
                      href={`#${item.toLowerCase()}`}
                      className={`block transition-colors ${
                        isScrolled ? "text-gray-200 hover:text-cyan-300" : "text-gray-300 hover:text-cyan-400"
                      }`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item}
                    </motion.a>
                  ))}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Link
                      href="/contact"
                      className={`block transition-colors ${
                        isScrolled ? "text-gray-200 hover:text-cyan-300" : "text-gray-300 hover:text-cyan-400"
                      }`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Contact
                    </Link>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <Button className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white border-0 px-8 py-3 text-lg">
                      Get Started
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        <AnimatedHeroBackground />
        <FloatingTechIcons />

        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <Badge className="mb-6 bg-cyan-500/20 text-cyan-400 border-cyan-500/30 hover:bg-cyan-500/30">
              <Layers className="w-4 h-4 mr-2" />
              Software Development Experts
            </Badge>
          </motion.div>

          <TypewriterText
            text="Unleash the Power of Modern Tech"
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-cyan-200 to-purple-200 bg-clip-text text-transparent"
          />

          <motion.p
            className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Transform your ideas into powerful digital solutions with our cutting-edge full-stack development, advanced
            databases, and innovative DApp technologies.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button
              size="lg"
              className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white border-0 px-8 py-3 text-lg"
            >
              Start Your Project
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400 px-8 py-3 text-lg bg-transparent"
            >
              View Our Work
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            {[
              { number: 50, suffix: "+", label: "Projects Completed", color: "text-cyan-400" },
              { number: 25, suffix: "+", label: "Happy Clients", color: "text-purple-400" },
              { number: 3, suffix: "+", label: "Years Experience", color: "text-blue-400" },
              { number: 24, suffix: "/7", label: "Support Available", color: "text-cyan-400" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className={`text-2xl md:text-3xl font-bold ${stat.color} mb-2`}>
                  {stat.number}
                  {stat.suffix}
                </div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <SectionDivider type="wave" />

      {/* Services Section */}
      <section id="services" className="py-20 relative">
        <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-gray-950/50 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-purple-500/5"></div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-gray-950/50 to-transparent"></div>

        <div className="container mx-auto max-w-7xl px-6 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Our Services
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Comprehensive software development solutions tailored to your business needs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Globe className="w-8 h-8" />,
                title: "Frontend Development",
                description:
                  "Modern, responsive web applications using React, Next.js, and cutting-edge UI frameworks.",
                href: "/services/frontend",
              },
              {
                icon: <Server className="w-8 h-8" />,
                title: "Backend Development",
                description: "Scalable server solutions with Node.js, Python, FastAPI, Express.js, and Nest.js.",
                href: "/services/backend",
              },
              {
                icon: <Database className="w-8 h-8" />,
                title: "Database Solutions",
                description: "Expert database design and optimization for both SQL and NoSQL systems.",
                href: "/services/database",
              },
              {
                icon: <Code className="w-8 h-8" />,
                title: "DApps Development",
                description: "Decentralized applications built with blockchain technology and smart contracts.",
                href: "/services/dapps",
              },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{
                  y: -10,
                  rotateX: 5,
                  rotateY: 5,
                  scale: 1.02,
                }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <Link href={service.href}>
                  <Card className="group h-full bg-gray-800/30 backdrop-blur-sm border-gray-700/50 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20 cursor-pointer relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <CardHeader className="text-center pb-4 relative z-10">
                      <motion.div
                        className="mx-auto mb-4 p-3 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-lg text-cyan-400 group-hover:text-cyan-300 transition-colors"
                        whileHover={{
                          scale: 1.2,
                          rotate: 5,
                          boxShadow: "0 0 20px rgba(6, 182, 212, 0.4)",
                        }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        {service.icon}
                      </motion.div>
                      <CardTitle className="text-xl text-white group-hover:text-cyan-400 transition-colors duration-300">
                        {service.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-center relative z-10">
                      <CardDescription className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">
                        {service.description}
                      </CardDescription>
                      <motion.div
                        className="mt-4 text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300"
                        whileHover={{ x: 5 }}
                      >
                        Learn More →
                      </motion.div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider type="curve" />

      {/* Technologies We Master Section */}
      <section className="py-20 relative">
        <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-gray-950/50 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-purple-500/5"></div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-gray-950/50 to-transparent"></div>

        <div className="container mx-auto max-w-7xl px-6 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Technologies We Master
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Cutting-edge tools and frameworks for modern development
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-3 px-4">
            {[
              "React.js",
              "Next.js",
              "Node.js",
              "Python",
              "TypeScript",
              "FastAPI",
              "Express.js",
              "Nest.js",
              "Rust",
              "PostgreSQL",
              "MongoDB",
              "Redis",
              "AWS",
              "Docker",
              "Kubernetes",
              "GraphQL",
              "REST APIs",
              "Blockchain",
            ].map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 20px rgba(6, 182, 212, 0.3)",
                }}
                className="bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-lg px-4 py-2 text-center hover:border-cyan-500/50 transition-all duration-300"
              >
                <span className="text-gray-200 font-medium text-sm">{tech}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider type="wave" />

      {/* Development Process */}
      <section className="py-20 relative">
        <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-gray-950/50 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-gray-800 via-gray-900 to-gray-800"></div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-gray-950/50 to-transparent"></div>

        <div className="container mx-auto max-w-7xl px-6 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Our Development Process
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              A proven methodology that ensures successful project delivery
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Discovery & Planning",
                description:
                  "We analyze your requirements and create a comprehensive project roadmap with clear milestones.",
              },
              {
                step: "02",
                title: "Design & Architecture",
                description:
                  "Our team designs scalable architecture and creates intuitive user interfaces for optimal experience.",
              },
              {
                step: "03",
                title: "Development & Testing",
                description:
                  "We build your solution using cutting-edge technologies with rigorous testing at every stage.",
              },
              {
                step: "04",
                title: "Deployment & Support",
                description: "We deploy your application and provide ongoing support to ensure optimal performance.",
              },
            ].map((process, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="text-center"
              >
                <div className="mb-6">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl mb-4">
                    {process.step}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{process.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{process.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider type="curve" />

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 relative">
        <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-gray-950/50 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900"></div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-gray-950/50 to-transparent"></div>

        <div className="container mx-auto max-w-7xl px-6 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              What Our Clients Say
            </h2>
            <p className="text-gray-300 text-lg">Don't just take our word for it - hear from our satisfied clients</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "CTO, TechStart Inc.",
                content:
                  "Kraken Tech delivered an exceptional full-stack solution that exceeded our expectations. Their expertise in modern technologies is unmatched.",
                image: "/professional-woman-avatar.png",
              },
              {
                name: "Michael Chen",
                role: "Founder, BlockChain Solutions",
                content:
                  "The DApp they built for us is incredibly robust and user-friendly. Their blockchain expertise helped us launch successfully.",
                image: "/professional-man-avatar.png",
              },
              {
                name: "Emily Rodriguez",
                role: "Product Manager, DataFlow",
                content:
                  "Outstanding database optimization and backend architecture. Our application performance improved by 300% after their work.",
                image: "/professional-woman-avatar.png",
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <Card className="h-full bg-gray-800/30 backdrop-blur-sm border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10">
                  <CardContent className="p-6">
                    <motion.div
                      className="text-3xl text-cyan-400 mb-4"
                      initial={{ scale: 0, rotate: -180 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.3 + index * 0.1, type: "spring", stiffness: 200 }}
                      viewport={{ once: true }}
                    >
                      "
                    </motion.div>
                    <p className="text-gray-200 mb-6 italic leading-relaxed">{testimonial.content}</p>
                    <div className="flex items-center space-x-4">
                      <motion.div
                        className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold"
                        whileHover={{
                          scale: 1.1,
                          boxShadow: "0 0 20px rgba(6, 182, 212, 0.5)",
                        }}
                      >
                        {testimonial.name.charAt(0)}
                      </motion.div>
                      <div>
                        <div className="font-semibold text-white">{testimonial.name}</div>
                        <div className="text-gray-300 text-sm">{testimonial.role}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider type="wave" />

      {/* Why Choose Kraken Tech */}
      <section className="py-20 relative">
        <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-gray-950/50 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-gray-800 via-gray-900 to-gray-800"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-cyan-500/5"></div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-gray-950/50 to-transparent"></div>

        <div className="container mx-auto max-w-7xl px-6 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-cyan-500 bg-clip-text text-transparent">
              Why Choose Kraken Tech?
            </h2>
            <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
              We're not just developers - we're technology partners committed to your success. Our team combines deep
              technical expertise with business acumen to deliver solutions that drive real results.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Expert team with 3+ years of combined experience",
                icon: "👥",
              },
              {
                title: "Cutting-edge technologies and best practices",
                icon: "⚡",
              },
              {
                title: "Agile development methodology",
                icon: "🔄",
              },
              {
                title: "24/7 support and maintenance",
                icon: "🛠️",
              },
              {
                title: "Scalable and secure solutions",
                icon: "🔒",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, y: -2 }}
                className="flex items-start space-x-4 p-6 bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-lg hover:border-cyan-500/50 transition-all duration-300"
              >
                <div className="text-2xl flex-shrink-0">{item.icon}</div>
                <div>
                  <h3 className="text-lg font-semibold text-white leading-relaxed">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider type="curve" />

      {/* Ready to Build Something Amazing */}
      <section className="py-20 relative">
        <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-gray-950/50 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-950"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-purple-500/5"></div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-gray-950/50 to-transparent"></div>

        <div className="container mx-auto max-w-4xl px-6 relative z-10">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Ready to Build Something Amazing?
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
              Let's discuss your project and bring your vision to life with cutting-edge technology.
            </p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white border-0 px-8 py-3 text-lg"
              >
                Start Your Project
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400 px-8 py-3 text-lg bg-transparent"
              >
                Schedule a Call
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 py-12 border-t border-gray-800 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-900 to-gray-950"></div>

        <div className="container mx-auto max-w-7xl px-6 relative z-10">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Kraken Tech
              </span>
            </div>
            <p className="text-gray-300 mb-6">Transforming ideas into powerful digital solutions</p>
            <div className="flex justify-center space-x-6 text-gray-300">
              <motion.div whileHover={{ scale: 1.1 }}>
                <Link href="/privacy" className="hover:text-cyan-400 transition-colors">
                  Privacy
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1 }}>
                <Link href="/terms" className="hover:text-cyan-400 transition-colors">
                  Terms
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1 }}>
                <Link href="/contact" className="hover:text-cyan-400 transition-colors">
                  Contact
                </Link>
              </motion.div>
            </div>
            <div className="mt-6 pt-6 border-t border-gray-800 text-gray-400 text-sm">
              © 2024 Kraken Tech. All rights reserved.
            </div>
          </motion.div>
        </div>
      </footer>
    </div>
  )
}
