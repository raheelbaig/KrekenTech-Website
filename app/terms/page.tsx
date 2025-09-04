"use client"
import { motion } from "framer-motion"
import { FileText, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm">
        <div className="container mx-auto max-w-7xl px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Kraken Tech
              </span>
            </Link>
            <Link href="/">
              <Button
                variant="outline"
                className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 bg-transparent"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto max-w-4xl px-6 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Terms of Service
            </h1>
            <p className="text-gray-300 text-lg">Last updated: December 2024</p>
          </div>

          <div className="prose prose-invert max-w-none">
            <motion.section
              className="mb-8 p-6 bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h2 className="text-2xl font-semibold text-cyan-400 mb-4">Acceptance of Terms</h2>
              <p className="text-gray-300 leading-relaxed">
                By accessing and using Kraken Tech's services, you accept and agree to be bound by the terms and
                provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>
            </motion.section>

            <motion.section
              className="mb-8 p-6 bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-2xl font-semibold text-cyan-400 mb-4">Services Description</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Kraken Tech provides software development services including but not limited to:
              </p>
              <ul className="text-gray-300 space-y-2 ml-6">
                <li>• Full-stack web application development</li>
                <li>• Backend and frontend development</li>
                <li>• Database design and optimization</li>
                <li>• Decentralized application (DApp) development</li>
                <li>• Technical consulting and support</li>
              </ul>
            </motion.section>

            <motion.section
              className="mb-8 p-6 bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h2 className="text-2xl font-semibold text-cyan-400 mb-4">Payment Terms</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Payment terms will be specified in individual project agreements. Generally:
              </p>
              <ul className="text-gray-300 space-y-2 ml-6">
                <li>• Project deposits are required before work begins</li>
                <li>• Milestone payments may be required for larger projects</li>
                <li>• Final payment is due upon project completion</li>
                <li>• Late payments may incur additional fees</li>
              </ul>
            </motion.section>

            <motion.section
              className="mb-8 p-6 bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h2 className="text-2xl font-semibold text-cyan-400 mb-4">Intellectual Property</h2>
              <p className="text-gray-300 leading-relaxed">
                Upon full payment, clients will own the intellectual property rights to custom-developed software.
                Kraken Tech retains rights to general methodologies, techniques, and any pre-existing intellectual
                property used in the development process.
              </p>
            </motion.section>

            <motion.section
              className="mb-8 p-6 bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <h2 className="text-2xl font-semibold text-cyan-400 mb-4">Limitation of Liability</h2>
              <p className="text-gray-300 leading-relaxed">
                Kraken Tech shall not be liable for any indirect, incidental, special, consequential, or punitive
                damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses
                resulting from your use of our services.
              </p>
            </motion.section>

            <motion.section
              className="mb-8 p-6 bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <h2 className="text-2xl font-semibold text-cyan-400 mb-4">Contact Information</h2>
              <p className="text-gray-300 leading-relaxed">
                For questions regarding these Terms of Service, please contact us at:
              </p>
              <div className="mt-4 p-4 bg-gray-900/50 rounded-lg">
                <p className="text-cyan-400 font-medium">Email: legal@krakentech.dev</p>
                <p className="text-cyan-400 font-medium">Address: [Your Business Address]</p>
              </div>
            </motion.section>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
