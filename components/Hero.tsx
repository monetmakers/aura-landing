'use client'

import { siteConfig } from '@/config/site'
import { motion } from 'framer-motion'
import Link from 'next/link'

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Badge */}
          <motion.div variants={itemVariants}>
            <span className="inline-block px-4 py-2 rounded-full bg-olive-600/20 border border-olive-600/40 text-olive-300 text-sm font-medium">
              {siteConfig.hero.badge}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1 variants={itemVariants} className="font-serif text-5xl md:text-6xl font-bold leading-tight">
            {siteConfig.hero.title}
          </motion.h1>

          {/* Subtitle */}
          <motion.p variants={itemVariants} className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            {siteConfig.hero.subtitle}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link
              href={siteConfig.hero.cta.primary.href}
              className="btn btn-primary"
            >
              {siteConfig.hero.cta.primary.text}
            </Link>
            <Link
              href={siteConfig.hero.cta.secondary.href}
              className="btn btn-secondary"
            >
              {siteConfig.hero.cta.secondary.text}
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
