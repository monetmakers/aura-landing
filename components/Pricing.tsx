'use client'

import { siteConfig } from '@/config/site'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Check } from 'lucide-react'

export function Pricing() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="pricing" className="py-20 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Choose the plan that fits your needs. Always flexible, no hidden fees.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {siteConfig.pricing.map((plan, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={cn(
                'relative rounded-lg border overflow-hidden transition-all duration-300',
                plan.popular
                  ? 'border-olive-600 bg-dark-secondary/40 ring-2 ring-olive-600/20 md:scale-105'
                  : 'border-olive-600/20 bg-dark-secondary'
              )}
            >
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-olive-600/20 to-transparent h-1" />
              )}

              <div className="p-8">
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="inline-block px-3 py-1 rounded-full bg-olive-600/20 border border-olive-600/40 text-olive-300 text-sm font-medium mb-4">
                    Most Popular
                  </div>
                )}

                {/* Plan Name & Price */}
                <h3 className="font-serif text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-gray-400 mb-6 text-sm">{plan.description}</p>

                <div className="mb-6">
                  <div className="flex items-baseline gap-2">
                    <span className="font-serif text-4xl font-bold">
                      {plan.price !== null ? '$' : ''}{plan.price}
                    </span>
                    {plan.price !== null && (
                      <span className="text-gray-400">/ {plan.period}</span>
                    )}
                  </div>
                  {plan.price === null && (
                    <p className="text-gray-400 text-sm mt-2">Contact us for custom pricing</p>
                  )}
                </div>

                {/* CTA Button */}
                <Link
                  href={plan.cta.href}
                  className={`w-full btn mb-8 block text-center ${
                    plan.popular ? 'btn-primary' : 'btn-secondary'
                  }`}
                >
                  {plan.cta.text}
                </Link>

                {/* Features */}
                <div className="space-y-4 border-t border-olive-600/20 pt-8">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-olive-400 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(' ')
}
