"use client"

import type React from "react"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Code, Palette, Smartphone, Zap, Globe, Users, ArrowLeft } from "lucide-react"
import Link from "next/link"
import CursorFollower from "@/components/cursor-follower"
import FloatingGeometricShapes from "@/components/floating-geometric-shapes"

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function FrontendDevelopmentPage() {
  const heroRef = useRef(null)
  const isHeroInView = useInView(heroRef, { once: true })

  const technologies = [
    { name: "React.js", description: "Modern component-based UI library", icon: "⚛️" },
    { name: "Next.js", description: "Full-stack React framework", icon: "▲" },
    { name: "TypeScript", description: "Type-safe JavaScript development", icon: "🔷" },
    { name: "Tailwind CSS", description: "Utility-first CSS framework", icon: "🎨" },
    { name: "Framer Motion", description: "Production-ready motion library", icon: "🎭" },
    { name: "Vite", description: "Lightning-fast build tool", icon: "⚡" },
  ]

  const features = [
    {
      icon: <Smartphone className="h-8 w-8" />,
      title: "Responsive Design",
      description: "Mobile-first approach ensuring perfect display across all devices and screen sizes.",
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Performance Optimized",
      description: "Lightning-fast loading times with code splitting, lazy loading, and optimization techniques.",
    },
    {
      icon: <Palette className="h-8 w-8" />,
      title: "Modern UI/UX",
      description: "Beautiful, intuitive interfaces that provide exceptional user experiences.",
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "SEO Optimized",
      description: "Search engine friendly with proper meta tags, structured data, and performance optimization.",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Accessibility First",
      description: "WCAG compliant interfaces ensuring your app is accessible to all users.",
    },
    {
      icon: <Code className="h-8 w-8" />,
      title: "Clean Code",
      description: "Maintainable, scalable code following industry best practices and standards.",
    },
  ]

  const projects = [
    {
      title: "E-commerce Platform",
      description: "Modern shopping experience with React and Next.js",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Stripe"],
      image: "/modern-ecommerce-interface.png",
    },
    {
      title: "SaaS Dashboard",
      description: "Complex data visualization and user management",
      technologies: ["React", "D3.js", "Material-UI", "Redux"],
      image: "/modern-saas-dashboard.png",
    },
    {
      title: "Mobile App Landing",
      description: "Responsive landing page with animations",
      technologies: ["Next.js", "Framer Motion", "Tailwind CSS"],
      image: "/mobile-app-landing-page.png",
    },
  ]

  const process = [
    {
      step: "01",
      title: "Discovery & Planning",
      description:
        "Understanding your requirements, target audience, and business goals to create a comprehensive project roadmap.",
    },
    {
      step: "02",
      title: "Design & Prototyping",
      description: "Creating wireframes, mockups, and interactive prototypes to visualize the final product.",
    },
    {
      step: "03",
      title: "Development",
      description:
        "Building responsive, performant frontend applications using modern technologies and best practices.",
    },
    {
      step: "04",
      title: "Testing & Optimization",
      description:
        "Comprehensive testing across devices and browsers, performance optimization, and accessibility audits.",
    },
    {
      step: "05",
      title: "Deployment & Support",
      description: "Seamless deployment to production and ongoing support to ensure optimal performance.",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-950 text-white overflow-x-hidden">
      <CursorFollower />
      <FloatingGeometricShapes />

      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-gray-800/40 bg-gray-950/95 backdrop-blur supports-[backdrop-filter]:bg-gray-950/60">
        <div className="w-full max-w-none flex h-16 items-center justify-between px-6 lg:px-8">
          <Link href="/" className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Kraken Tech
            </span>
          </Link>

          <Link href="/">
            <Button
              variant="outline"
              size="sm"
              className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400 bg-transparent"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative overflow-hidden py-20 bg-gradient-to-br from-cyan-500/10 via-gray-900 to-purple-500/10 w-full"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-purple-500/5"></div>
        <div className="w-full px-6 lg:px-8 relative z-10">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={isHeroInView ? "animate" : "initial"}
            className="mx-auto max-w-4xl text-center"
          >
            <motion.div variants={fadeInUp}>
              <Badge className="mb-6 bg-cyan-500/20 text-cyan-400 border-cyan-500/30 hover:bg-cyan-500/30">
                <Code className="mr-2 h-3 w-3" />
                Frontend Development
              </Badge>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl font-bold tracking-tight text-white sm:text-6xl md:text-7xl text-balance bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent"
            >
              Beautiful, Fast &
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                {" "}
                User-Friendly
              </span>{" "}
              Interfaces
            </motion.h1>

            <motion.p variants={fadeInUp} className="mx-auto mt-6 max-w-2xl text-lg text-gray-300 text-pretty">
              We create stunning, responsive web applications that provide exceptional user experiences. From concept to
              deployment, we build modern frontends that engage users and drive business growth.
            </motion.p>

            <motion.div variants={fadeInUp} className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white border-0"
              >
                Start Your Project
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400 bg-transparent"
              >
                View Portfolio
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Technologies Section */}
      <AnimatedSection className="py-20 w-full relative">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900"></div>
        <div className="w-full px-6 lg:px-8 relative z-10">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Technologies We Use
            </h2>
            <p className="mt-4 text-lg text-gray-300 text-pretty">
              Cutting-edge tools and frameworks for modern frontend development
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            className="max-w-7xl mx-auto grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {technologies.map((tech, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="h-full bg-gray-800/30 backdrop-blur-sm border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20 group">
                  <CardHeader className="text-center">
                    <div className="text-4xl mb-4">{tech.icon}</div>
                    <CardTitle className="text-xl text-white group-hover:text-cyan-400 transition-colors">
                      {tech.name}
                    </CardTitle>
                    <CardDescription className="text-pretty text-gray-300 group-hover:text-gray-200 transition-colors">
                      {tech.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Features Section */}
      <AnimatedSection className="py-20 w-full relative">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-800 via-gray-900 to-gray-800"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-cyan-500/5"></div>
        <div className="w-full px-6 lg:px-8 relative z-10">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance bg-gradient-to-r from-purple-400 to-cyan-500 bg-clip-text text-transparent">
              What We Deliver
            </h2>
            <p className="mt-4 text-lg text-gray-300 text-pretty">
              Comprehensive frontend solutions that exceed expectations
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            className="max-w-7xl mx-auto grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {features.map((feature, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="h-full bg-gray-800/30 backdrop-blur-sm border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20 group">
                  <CardHeader>
                    <motion.div
                      className="text-cyan-400 mb-4 group-hover:scale-110 transition-transform duration-300"
                      whileHover={{ rotate: 5 }}
                    >
                      {feature.icon}
                    </motion.div>
                    <CardTitle className="text-xl text-white group-hover:text-cyan-400 transition-colors">
                      {feature.title}
                    </CardTitle>
                    <CardDescription className="text-pretty text-gray-300 group-hover:text-gray-200 transition-colors">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Projects Section */}
      <AnimatedSection className="py-20 w-full relative">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900"></div>
        <div className="w-full px-6 lg:px-8 relative z-10">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <p className="mt-4 text-lg text-gray-300 text-pretty">Examples of our frontend development expertise</p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            className="max-w-7xl mx-auto grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {projects.map((project, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="h-full bg-gray-800/30 backdrop-blur-sm border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20 group overflow-hidden">
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl text-white group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="text-pretty text-gray-300 group-hover:text-gray-200 transition-colors">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30 text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Process Section */}
      <AnimatedSection className="py-20 w-full relative">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-800"></div>
        <div className="w-full px-6 lg:px-8 relative z-10">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance bg-gradient-to-r from-purple-400 to-cyan-500 bg-clip-text text-transparent">
              Our Development Process
            </h2>
            <p className="mt-4 text-lg text-gray-300 text-pretty">
              A proven methodology for successful frontend development
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            className="max-w-7xl mx-auto grid gap-8 md:grid-cols-2 lg:grid-cols-5"
          >
            {process.map((item, index) => (
              <motion.div key={index} variants={fadeInUp} className="relative">
                <Card className="h-full bg-gray-800/30 backdrop-blur-sm border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20 group">
                  <CardHeader className="text-center">
                    <motion.div
                      className="mx-auto mb-4 h-16 w-16 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 flex items-center justify-center group-hover:shadow-lg group-hover:shadow-cyan-500/30 transition-all duration-300"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <span className="text-xl font-bold text-white">{item.step}</span>
                    </motion.div>
                    <CardTitle className="text-lg text-white group-hover:text-cyan-400 transition-colors">
                      {item.title}
                    </CardTitle>
                    <CardDescription className="text-pretty text-sm text-gray-300 group-hover:text-gray-200 transition-colors">
                      {item.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-8 -right-4 w-8 h-0.5 bg-cyan-500/30" />
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection className="py-20 w-full relative">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-950"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-purple-500/5"></div>
        <div className="w-full px-6 lg:px-8 relative z-10">
          <motion.div
            className="mx-auto max-w-2xl text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Ready to Build Your Frontend?
            </h2>
            <p className="mt-4 text-lg text-gray-300 text-pretty">
              Let's create a beautiful, fast, and user-friendly interface that drives your business forward.
            </p>
            <motion.div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white border-0"
                >
                  Start Your Project
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400 bg-transparent"
                >
                  Schedule a Call
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </AnimatedSection>
    </div>
  )
}
