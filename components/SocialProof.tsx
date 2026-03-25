'use client'

import { siteConfig } from '@/config/site'
import { motion } from 'framer-motion'

export function SocialProof() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4 },
    },
  }

  return (
    <section className="py-16 md:py-20 px-6 border-y border-olive-600/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-gray-400 text-sm font-medium uppercase tracking-widest mb-4">
            Trusted by leading companies
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-3 md:grid-cols-3 gap-6 md:gap-8"
        >
          {siteConfig.testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="flex flex-col items-center gap-3 p-4"
            >
              <div className="text-5xl">{testimonial.logo}</div>
              <p className="text-sm font-semibold text-gray-300 text-center hidden md:block">
                {testimonial.name}
              </p>
              <p className="text-xs text-gray-400 text-center hidden md:block italic">
                "{testimonial.quote}"
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
