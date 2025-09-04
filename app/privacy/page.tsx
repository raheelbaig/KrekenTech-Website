"use client"
import { motion } from "framer-motion"
import { Shield, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm">
        <div className="container mx-auto max-w-7xl px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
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
              Privacy Policy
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
              <h2 className="text-2xl font-semibold text-cyan-400 mb-4">Information We Collect</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                At Kraken Tech, we collect information you provide directly to us, such as when you:
              </p>
              <ul className="text-gray-300 space-y-2 ml-6">
                <li>• Contact us for project inquiries</li>
                <li>• Subscribe to our newsletter</li>
                <li>• Use our services or applications</li>
                <li>• Communicate with us via email or other channels</li>
              </ul>
            </motion.section>

            <motion.section
              className="mb-8 p-6 bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-2xl font-semibold text-cyan-400 mb-4">How We Use Your Information</h2>
              <p className="text-gray-300 leading-relaxed mb-4">We use the information we collect to:</p>
              <ul className="text-gray-300 space-y-2 ml-6">
                <li>• Provide and improve our services</li>
                <li>• Communicate with you about projects and updates</li>
                <li>• Send you technical notices and support messages</li>
                <li>• Respond to your inquiries and provide customer support</li>
              </ul>
            </motion.section>

            <motion.section
              className="mb-8 p-6 bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h2 className="text-2xl font-semibold text-cyan-400 mb-4">Data Security</h2>
              <p className="text-gray-300 leading-relaxed">
                We implement appropriate technical and organizational measures to protect your personal information
                against unauthorized access, alteration, disclosure, or destruction. We use industry-standard encryption
                and security protocols to safeguard your data.
              </p>
            </motion.section>

            <motion.section
              className="mb-8 p-6 bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h2 className="text-2xl font-semibold text-cyan-400 mb-4">Contact Us</h2>
              <p className="text-gray-300 leading-relaxed">
                If you have any questions about this Privacy Policy, please contact us at:
              </p>
              <div className="mt-4 p-4 bg-gray-900/50 rounded-lg">
                <p className="text-cyan-400 font-medium">Email: privacy@krakentech.dev</p>
                <p className="text-cyan-400 font-medium">Address: [Your Business Address]</p>
              </div>
            </motion.section>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
