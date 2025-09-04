"use client"

import type React from "react"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Database, Shield, Zap, BarChart3, Cloud, Settings, ArrowLeft, TrendingUp } from "lucide-react"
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

export default function DatabaseSolutionsPage() {
  const heroRef = useRef(null)
  const isHeroInView = useInView(heroRef, { once: true })

  const databases = [
    { name: "PostgreSQL", description: "Advanced open-source relational database", icon: "🐘", type: "SQL" },
    { name: "MongoDB", description: "Flexible document-based NoSQL database", icon: "🍃", type: "NoSQL" },
    { name: "Redis", description: "In-memory data structure store", icon: "🔴", type: "Cache" },
    { name: "MySQL", description: "Popular relational database system", icon: "🐬", type: "SQL" },
    { name: "DynamoDB", description: "Serverless NoSQL database by AWS", icon: "⚡", type: "NoSQL" },
    { name: "Elasticsearch", description: "Distributed search and analytics engine", icon: "🔍", type: "Search" },
  ]

  const features = [
    {
      icon: <Database className="h-8 w-8" />,
      title: "Database Design",
      description: "Optimal schema design with proper normalization, indexing, and relationship modeling.",
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "Performance Optimization",
      description: "Query optimization, indexing strategies, and performance tuning for maximum efficiency.",
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Data Security",
      description: "Encryption, access control, and compliance with data protection regulations.",
    },
    {
      icon: <Cloud className="h-8 w-8" />,
      title: "Cloud Migration",
      description: "Seamless migration to cloud databases with minimal downtime and data integrity.",
    },
    {
      icon: <BarChart3 className="h-8 w-8" />,
      title: "Analytics & Reporting",
      description: "Data warehousing, ETL processes, and business intelligence solutions.",
    },
    {
      icon: <Settings className="h-8 w-8" />,
      title: "Database Administration",
      description: "Ongoing maintenance, monitoring, backup, and disaster recovery planning.",
    },
  ]

  const services = [
    {
      title: "Database Architecture",
      description: "Design scalable database architectures that grow with your business needs.",
      technologies: ["PostgreSQL", "MongoDB", "Redis"],
      benefits: ["Scalable design", "Optimal performance", "Future-proof architecture"],
    },
    {
      title: "Data Migration",
      description: "Seamless migration between databases with zero data loss and minimal downtime.",
      technologies: ["AWS DMS", "MongoDB Compass", "pg_dump"],
      benefits: ["Zero downtime", "Data integrity", "Rollback capability"],
    },
    {
      title: "Performance Tuning",
      description: "Optimize database performance through indexing, query optimization, and caching.",
      technologies: ["Query Analyzers", "Redis", "Memcached"],
      benefits: ["Faster queries", "Reduced costs", "Better user experience"],
    },
    {
      title: "Backup & Recovery",
      description: "Comprehensive backup strategies and disaster recovery planning.",
      technologies: ["AWS Backup", "Point-in-time recovery", "Automated backups"],
      benefits: ["Data protection", "Quick recovery", "Compliance ready"],
    },
    {
      title: "Data Analytics",
      description: "Transform raw data into actionable insights with modern analytics solutions.",
      technologies: ["Elasticsearch", "Apache Spark", "Data Pipelines"],
      benefits: ["Real-time insights", "Business intelligence", "Predictive analytics"],
    },
    {
      title: "Database Security",
      description: "Implement robust security measures to protect sensitive data.",
      technologies: ["Encryption", "Access Control", "Audit Logging"],
      benefits: ["GDPR compliance", "Data protection", "Security monitoring"],
    },
  ]

  const projects = [
    {
      title: "E-commerce Database",
      description: "High-performance database handling millions of products and transactions",
      technologies: ["PostgreSQL", "Redis", "Elasticsearch"],
      metrics: "10M+ records, 99.99% uptime",
      improvement: "300% faster queries",
    },
    {
      title: "Real-time Analytics",
      description: "MongoDB-based analytics platform for real-time data processing",
      technologies: ["MongoDB", "Apache Kafka", "Redis"],
      metrics: "1TB+ daily data processing",
      improvement: "Real-time insights",
    },
    {
      title: "Multi-tenant SaaS DB",
      description: "Scalable database architecture for multi-tenant SaaS application",
      technologies: ["PostgreSQL", "Connection Pooling", "Sharding"],
      metrics: "1000+ tenants, auto-scaling",
      improvement: "50% cost reduction",
    },
  ]

  const process = [
    {
      step: "01",
      title: "Data Assessment",
      description: "Analyze current data structure, volume, and performance requirements for optimal design.",
    },
    {
      step: "02",
      title: "Architecture Planning",
      description: "Design database schema, relationships, and infrastructure for scalability and performance.",
    },
    {
      step: "03",
      title: "Implementation",
      description: "Set up databases, implement security measures, and configure optimal performance settings.",
    },
    {
      step: "04",
      title: "Migration & Testing",
      description: "Migrate existing data, perform comprehensive testing, and validate data integrity.",
    },
    {
      step: "05",
      title: "Monitoring & Maintenance",
      description: "Ongoing monitoring, performance optimization, and proactive maintenance support.",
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
                <Database className="mr-2 h-3 w-3" />
                Database Solutions
              </Badge>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl text-balance"
            >
              Robust, Scalable &<span className="text-primary"> Optimized</span> Database Solutions
            </motion.h1>

            <motion.p variants={fadeInUp} className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground text-pretty">
              We design and manage high-performance databases that power your applications. From SQL to NoSQL, our
              solutions ensure data integrity, security, and optimal performance at scale.
            </motion.p>

            <motion.div variants={fadeInUp} className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Start Your Project
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-primary/20 hover:bg-primary/5 bg-transparent">
                Database Audit
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Database Technologies Section */}
      <AnimatedSection className="py-20">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Database Technologies
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              Comprehensive expertise across SQL and NoSQL database systems
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {databases.map((db, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="h-full border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 group">
                  <CardHeader className="text-center">
                    <div className="text-4xl mb-4">{db.icon}</div>
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <CardTitle className="text-xl">{db.name}</CardTitle>
                      <Badge variant="secondary" className="text-xs">
                        {db.type}
                      </Badge>
                    </div>
                    <CardDescription className="text-pretty">{db.description}</CardDescription>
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
              Database Expertise
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              Comprehensive database services for modern applications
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
              Database Services
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              End-to-end database solutions tailored to your business needs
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
                    <CardDescription className="text-pretty mb-4">{service.description}</CardDescription>
                    <div className="space-y-2">
                      <div className="flex flex-wrap gap-2">
                        {service.technologies.map((tech) => (
                          <Badge key={tech} variant="secondary" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                      <div className="space-y-1">
                        {service.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex items-center space-x-2 text-sm text-muted-foreground">
                            <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                            <span>{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardHeader>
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
              Database Projects
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              Real-world database solutions delivering measurable results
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
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2 text-sm">
                        <BarChart3 className="h-4 w-4 text-primary" />
                        <span className="text-muted-foreground">{project.metrics}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-green-600 font-medium">{project.improvement}</span>
                      </div>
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
              Database Development Process
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              Our systematic approach to database design and implementation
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
              Ready to Optimize Your Database?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              Let's design a high-performance database solution that scales with your business and delivers exceptional
              performance.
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
                  Free Database Audit
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </AnimatedSection>
    </div>
  )
}
