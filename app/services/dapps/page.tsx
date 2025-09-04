"use client"

import type React from "react"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Globe, Shield, Coins, Network, Zap, Lock, ArrowLeft, TrendingUp, Users } from "lucide-react"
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

export default function DAppsPage() {
  const heroRef = useRef(null)
  const isHeroInView = useInView(heroRef, { once: true })

  const technologies = [
    { name: "Ethereum", description: "Leading blockchain platform for DApps", icon: "⟠", type: "Blockchain" },
    { name: "Solidity", description: "Smart contract programming language", icon: "📜", type: "Language" },
    { name: "Web3.js", description: "JavaScript library for blockchain interaction", icon: "🌐", type: "Library" },
    { name: "IPFS", description: "Decentralized file storage system", icon: "🗂️", type: "Storage" },
    { name: "MetaMask", description: "Web3 wallet integration", icon: "🦊", type: "Wallet" },
    { name: "Hardhat", description: "Ethereum development environment", icon: "⚒️", type: "Tool" },
  ]

  const features = [
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Smart Contracts",
      description: "Secure, audited smart contracts with automated execution and transparent logic.",
    },
    {
      icon: <Network className="h-8 w-8" />,
      title: "Decentralized Architecture",
      description: "Fully decentralized applications with no single point of failure or control.",
    },
    {
      icon: <Coins className="h-8 w-8" />,
      title: "Token Economics",
      description: "Custom tokenomics design with utility tokens, governance tokens, and DeFi integration.",
    },
    {
      icon: <Lock className="h-8 w-8" />,
      title: "Security Audits",
      description: "Comprehensive security audits and testing to ensure contract safety and reliability.",
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Cross-Chain Support",
      description: "Multi-blockchain compatibility with Ethereum, Polygon, BSC, and other networks.",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "User Experience",
      description: "Intuitive Web3 interfaces that make blockchain technology accessible to everyone.",
    },
  ]

  const services = [
    {
      title: "Smart Contract Development",
      description: "Custom smart contracts for various use cases including DeFi, NFTs, and governance.",
      technologies: ["Solidity", "Hardhat", "OpenZeppelin"],
      useCases: ["DeFi protocols", "NFT marketplaces", "DAO governance", "Token contracts"],
    },
    {
      title: "DeFi Applications",
      description: "Decentralized finance solutions including DEXs, lending protocols, and yield farming.",
      technologies: ["Uniswap", "Compound", "Aave"],
      useCases: ["Decentralized exchanges", "Lending platforms", "Yield farming", "Liquidity pools"],
    },
    {
      title: "NFT Platforms",
      description: "Complete NFT ecosystems with minting, trading, and marketplace functionality.",
      technologies: ["ERC-721", "ERC-1155", "IPFS"],
      useCases: ["Art marketplaces", "Gaming assets", "Collectibles", "Utility NFTs"],
    },
    {
      title: "DAO Development",
      description: "Decentralized autonomous organizations with governance and voting mechanisms.",
      technologies: ["Governance tokens", "Snapshot", "Multisig"],
      useCases: ["Community governance", "Treasury management", "Proposal voting", "Member rewards"],
    },
    {
      title: "Web3 Integration",
      description: "Seamless Web3 wallet integration and blockchain connectivity for existing apps.",
      technologies: ["Web3.js", "Ethers.js", "WalletConnect"],
      useCases: ["Wallet connection", "Transaction signing", "Balance checking", "Contract interaction"],
    },
    {
      title: "Blockchain Analytics",
      description: "On-chain data analysis and blockchain analytics dashboards.",
      technologies: ["The Graph", "Moralis", "Alchemy"],
      useCases: ["Transaction tracking", "Portfolio analytics", "DeFi metrics", "Token analysis"],
    },
  ]

  const projects = [
    {
      title: "DeFi Lending Protocol",
      description: "Decentralized lending platform with automated liquidation and yield optimization",
      technologies: ["Solidity", "React", "Web3.js", "IPFS"],
      metrics: "$10M+ TVL, 5000+ users",
      achievement: "99.9% uptime, zero exploits",
    },
    {
      title: "NFT Marketplace",
      description: "Full-featured NFT marketplace with royalties and auction functionality",
      technologies: ["ERC-721", "Next.js", "IPFS", "MetaMask"],
      metrics: "50k+ NFTs traded",
      achievement: "Gas-optimized contracts",
    },
    {
      title: "DAO Governance Platform",
      description: "Decentralized governance system with proposal creation and voting",
      technologies: ["Governance tokens", "Snapshot", "React"],
      metrics: "1000+ DAO members",
      achievement: "Transparent governance",
    },
  ]

  const process = [
    {
      step: "01",
      title: "Blockchain Strategy",
      description: "Define tokenomics, choose blockchain networks, and plan decentralized architecture.",
    },
    {
      step: "02",
      title: "Smart Contract Design",
      description: "Design secure smart contracts with proper access controls and upgrade mechanisms.",
    },
    {
      step: "03",
      title: "Development & Testing",
      description: "Build and rigorously test smart contracts on testnets with comprehensive test coverage.",
    },
    {
      step: "04",
      title: "Security Audit",
      description: "Conduct thorough security audits and penetration testing before mainnet deployment.",
    },
    {
      step: "05",
      title: "Deployment & Support",
      description: "Deploy to mainnet with monitoring, maintenance, and ongoing security updates.",
    },
  ]

  const blockchains = [
    { name: "Ethereum", description: "Most established smart contract platform", color: "bg-blue-500" },
    { name: "Polygon", description: "Layer 2 scaling solution for Ethereum", color: "bg-purple-500" },
    { name: "Binance Smart Chain", description: "High-performance blockchain network", color: "bg-yellow-500" },
    { name: "Solana", description: "High-speed blockchain for DApps", color: "bg-green-500" },
    { name: "Avalanche", description: "Scalable blockchain platform", color: "bg-red-500" },
    { name: "Arbitrum", description: "Ethereum Layer 2 solution", color: "bg-indigo-500" },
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
                <Globe className="mr-2 h-3 w-3" />
                Decentralized Applications
              </Badge>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl text-balance"
            >
              Build the Future with<span className="text-primary"> Web3 & DApps</span>
            </motion.h1>

            <motion.p variants={fadeInUp} className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground text-pretty">
              We create cutting-edge decentralized applications and smart contracts that leverage blockchain technology
              to build transparent, secure, and decentralized solutions for the future of the internet.
            </motion.p>

            <motion.div variants={fadeInUp} className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Start Your DApp
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-primary/20 hover:bg-primary/5 bg-transparent">
                Smart Contract Audit
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Blockchain Networks */}
      <AnimatedSection className="py-20">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Supported Blockchains
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              Multi-chain development across leading blockchain networks
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {blockchains.map((blockchain, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="h-full border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 group">
                  <CardHeader className="flex flex-row items-center space-y-0 space-x-4">
                    <div className={`h-4 w-4 rounded-full ${blockchain.color}`} />
                    <div>
                      <CardTitle className="text-lg">{blockchain.name}</CardTitle>
                      <CardDescription className="text-pretty">{blockchain.description}</CardDescription>
                    </div>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Technologies Section */}
      <AnimatedSection className="py-20 bg-muted/30">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Web3 Technologies
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              Modern blockchain development tools and frameworks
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
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <CardTitle className="text-xl">{tech.name}</CardTitle>
                      <Badge variant="secondary" className="text-xs">
                        {tech.type}
                      </Badge>
                    </div>
                    <CardDescription className="text-pretty">{tech.description}</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Features Section */}
      <AnimatedSection className="py-20">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              DApp Capabilities
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              Comprehensive blockchain development expertise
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
      <AnimatedSection className="py-20 bg-muted/30">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              DApp Services
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">End-to-end blockchain development services</p>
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
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-2">
                        {service.technologies.map((tech) => (
                          <Badge key={tech} variant="secondary" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-foreground">Use Cases:</p>
                        {service.useCases.map((useCase, idx) => (
                          <div key={idx} className="flex items-center space-x-2 text-sm text-muted-foreground">
                            <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                            <span>{useCase}</span>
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
      <AnimatedSection className="py-20">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              DApp Projects
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              Successful blockchain applications we've delivered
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
                        <TrendingUp className="h-4 w-4 text-primary" />
                        <span className="text-muted-foreground">{project.metrics}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <Shield className="h-4 w-4 text-green-500" />
                        <span className="text-green-600 font-medium">{project.achievement}</span>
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
      <AnimatedSection className="py-20 bg-muted/30">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              DApp Development Process
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              Our proven methodology for blockchain application development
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
              Ready to Build Your DApp?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              Let's create a revolutionary decentralized application that leverages the power of blockchain technology
              to transform your industry.
            </p>
            <motion.div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Start Your DApp
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" variant="outline" className="border-primary/20 hover:bg-primary/5 bg-transparent">
                  Smart Contract Consultation
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </AnimatedSection>
    </div>
  )
}
