"use client"

import type React from "react"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Server, Database, Cloud, Shield, Zap, Globe, ArrowLeft, Cpu } from "lucide-react"
import Link from "next/link"
import CursorFollower from "@/components/cursor-follower"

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

export default function BackendDevelopmentPage() {
  const heroRef = useRef(null)
  const isHeroInView = useInView(heroRef, { once: true })

  const technologies = [
    { name: "Node.js", description: "JavaScript runtime for scalable applications", icon: "🟢" },
    { name: "Python", description: "Versatile language for robust backends", icon: "🐍" },
    { name: "FastAPI", description: "Modern, fast web framework for APIs", icon: "⚡" },
    { name: "Express.js", description: "Minimal and flexible Node.js framework", icon: "🚀" },
    { name: "Nest.js", description: "Progressive Node.js framework", icon: "🏗️" },
    { name: "Rust", description: "Systems programming for performance", icon: "🦀" },
  ]

  const features = [
    {
      icon: <Server className="h-8 w-8" />,
      title: "Scalable Architecture",
      description: "Microservices and serverless architectures that grow with your business needs.",
    },
    {
      icon: <Database className="h-8 w-8" />,
      title: "Database Integration",
      description: "Seamless integration with SQL and NoSQL databases for optimal data management.",
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Security First",
      description: "Enterprise-grade security with authentication, authorization, and data protection.",
    },
    {
      icon: <Cloud className="h-8 w-8" />,
      title: "Cloud Native",
      description: "Built for cloud deployment with containerization and orchestration support.",
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "High Performance",
      description: "Optimized for speed with caching, load balancing, and efficient algorithms.",
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "API Development",
      description: "RESTful and GraphQL APIs with comprehensive documentation and testing.",
    },
  ]

  const services = [
    {
      title: "REST API Development",
      description: "Robust RESTful APIs with proper authentication, validation, and documentation.",
      technologies: ["Express.js", "FastAPI", "Nest.js"],
    },
    {
      title: "GraphQL APIs",
      description: "Flexible GraphQL endpoints for efficient data fetching and real-time updates.",
      technologies: ["Apollo Server", "GraphQL", "Prisma"],
    },
    {
      title: "Microservices Architecture",
      description: "Scalable microservices with proper service discovery and communication.",
      technologies: ["Docker", "Kubernetes", "Redis"],
    },
    {
      title: "Serverless Functions",
      description: "Cost-effective serverless solutions for event-driven architectures.",
      technologies: ["AWS Lambda", "Vercel Functions", "Cloudflare Workers"],
    },
    {
      title: "Real-time Applications",
      description: "WebSocket connections and real-time data synchronization.",
      technologies: ["Socket.io", "WebSockets", "Server-Sent Events"],
    },
    {
      title: "Authentication Systems",
      description: "Secure user authentication with JWT, OAuth, and multi-factor authentication.",
      technologies: ["JWT", "OAuth 2.0", "Auth0"],
    },
  ]

  const projects = [
    {
      title: "E-commerce API",
      description: "Scalable REST API handling millions of transactions",
      technologies: ["Node.js", "Express.js", "PostgreSQL", "Redis"],
      metrics: "99.9% uptime, 50ms response time",
    },
    {
      title: "Real-time Chat System",
      description: "WebSocket-based messaging with file sharing",
      technologies: ["Socket.io", "MongoDB", "AWS S3"],
      metrics: "10k+ concurrent users",
    },
    {
      title: "Microservices Platform",
      description: "Containerized services with auto-scaling",
      technologies: ["Docker", "Kubernetes", "GraphQL"],
      metrics: "Auto-scales to 100+ instances",
    },
  ]

  const process = [
    {
      step: "01",
      title: "Requirements Analysis",
      description:
        "Understanding your business logic, data flow, and performance requirements for optimal architecture design.",
    },
    {
      step: "02",
      title: "Architecture Design",
      description: "Creating scalable system architecture with proper database design and API specifications.",
    },
    {
      step: "03",
      title: "Development & Testing",
      description: "Building robust backend systems with comprehensive unit, integration, and load testing.",
    },
    {
      step: "04",
      title: "Security Implementation",
      description: "Implementing authentication, authorization, data encryption, and security best practices.",
    },
    {
      step: "05",
      title: "Deployment & Monitoring",
      description: "Cloud deployment with monitoring, logging, and automated scaling for optimal performance.",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <CursorFollower />

      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto max-w-7xl flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <Zap className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">Kraken Tech</span>
          </Link>

          <Link href="/">
            <Button variant="outline" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section ref={heroRef} className="relative overflow-hidden py-20 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto max-w-7xl px-4 relative z-10">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={isHeroInView ? "animate" : "initial"}
            className="mx-auto max-w-4xl text-center"
          >
            <motion.div variants={fadeInUp}>
              <Badge variant="outline" className="mb-6 border-primary/20 text-primary">
                <Server className="mr-2 h-3 w-3" />
                Backend Development
              </Badge>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl text-balance"
            >
              Powerful, Scalable &<span className="text-primary"> Secure</span> Backend Systems
            </motion.h1>

            <motion.p variants={fadeInUp} className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground text-pretty">
              We build robust backend infrastructures that power your applications. From APIs to databases, our
              solutions are designed for performance, security, and scalability.
            </motion.p>

            <motion.div variants={fadeInUp} className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Start Your Project
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-primary/20 hover:bg-primary/5 bg-transparent">
                View Architecture
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Technologies Section */}
      <AnimatedSection className="py-20">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Backend Technologies
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              Modern server-side technologies for robust and scalable applications
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {technologies.map((tech, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="h-full border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 group">
                  <CardHeader className="text-center">
                    <div className="text-4xl mb-4">{tech.icon}</div>
                    <CardTitle className="text-xl">{tech.name}</CardTitle>
                    <CardDescription className="text-pretty">{tech.description}</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Features Section */}
      <AnimatedSection className="py-20 bg-muted/30">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Backend Capabilities
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              Comprehensive backend solutions for modern applications
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {features.map((feature, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="h-full border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 group">
                  <CardHeader>
                    <motion.div
                      className="text-primary mb-4 group-hover:scale-110 transition-transform duration-300"
                      whileHover={{ rotate: 5 }}
                    >
                      {feature.icon}
                    </motion.div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                    <CardDescription className="text-pretty">{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Services Section */}
      <AnimatedSection className="py-20">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Backend Services
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              Specialized backend development services tailored to your needs
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {services.map((service, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="h-full border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 group">
                  <CardHeader>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                    <CardDescription className="text-pretty">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {service.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs">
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

      {/* Projects Section */}
      <AnimatedSection className="py-20 bg-muted/30">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Backend Projects
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              Real-world backend solutions we've delivered
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {projects.map((project, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="h-full border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 group">
                  <CardHeader>
                    <CardTitle className="text-xl">{project.title}</CardTitle>
                    <CardDescription className="text-pretty mb-4">{project.description}</CardDescription>
                    <div className="flex items-center space-x-2 text-sm text-primary font-medium">
                      <Cpu className="h-4 w-4" />
                      <span>{project.metrics}</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs">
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
      <AnimatedSection className="py-20">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Development Process
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              Our systematic approach to backend development
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-5"
          >
            {process.map((item, index) => (
              <motion.div key={index} variants={fadeInUp} className="relative">
                <Card className="h-full border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 group">
                  <CardHeader className="text-center">
                    <motion.div
                      className="mx-auto mb-4 h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <span className="text-xl font-bold text-primary">{item.step}</span>
                    </motion.div>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                    <CardDescription className="text-pretty text-sm">{item.description}</CardDescription>
                  </CardHeader>
                </Card>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-8 -right-4 w-8 h-0.5 bg-primary/20" />
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection className="py-20 bg-primary/5">
        <div className="container mx-auto max-w-7xl px-4">
          <motion.div
            className="mx-auto max-w-2xl text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Ready to Build Your Backend?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              Let's create a powerful, scalable backend infrastructure that supports your business growth.
            </p>
            <motion.div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Start Your Project
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" variant="outline" className="border-primary/20 hover:bg-primary/5 bg-transparent">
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
