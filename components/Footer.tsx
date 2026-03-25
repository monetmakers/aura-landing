'use client'

import { siteConfig } from '@/config/site'
import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-dark-secondary border-t border-olive-600/20 px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="font-serif text-xl font-bold text-olive-400 mb-4">
              {siteConfig.name}
            </h3>
            <p className="text-sm text-gray-400">{siteConfig.description}</p>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-widest text-gray-300 mb-4">
              Company
            </h4>
            <div className="space-y-2">
              {siteConfig.footer.company.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm text-gray-400 hover:text-olive-400 transition-colors block"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-widest text-gray-300 mb-4">
              Product
            </h4>
            <div className="space-y-2">
              {siteConfig.footer.product.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm text-gray-400 hover:text-olive-400 transition-colors block"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-widest text-gray-300 mb-4">
              Legal
            </h4>
            <div className="space-y-2">
              {siteConfig.footer.legal.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm text-gray-400 hover:text-olive-400 transition-colors block"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-olive-600/20 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-400">
              &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
            </p>
            <div className="flex gap-6">
              {siteConfig.footer.social.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-olive-400 transition-colors text-sm"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
