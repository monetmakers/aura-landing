'use client'

import { siteConfig } from '@/config/site'
import { motion } from 'framer-motion'
import Link from 'next/link'

export function CTAFooter() {
  return (
    <section className="py-16 md:py-20 px-6 border-t border-olive-600/20">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold">
            Ready to get started?
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Join thousands of companies using Aura to deliver exceptional customer support.
            Start building your AI agent today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link
              href={siteConfig.hero.cta.primary.href}
              className="btn btn-primary"
            >
              {siteConfig.hero.cta.primary.text}
            </Link>
            <Link
              href="/contact"
              className="btn btn-secondary"
            >
              Contact Sales
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
