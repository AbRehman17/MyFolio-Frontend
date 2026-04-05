'use client'

import { motion } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandTwitter,
  IconMail,
  IconArrowUp,
  IconHeart,
} from '@tabler/icons-react'

interface FooterProps {
  name?: string
}

export default function Footer({ name = 'Portfolio' }: FooterProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    // Scroll to bottom to check if footer is there
    console.log('Footer mounted, name:', name)
  }, [name])

  const firstName = name?.split(' ')[0] || 'Portfolio'

  const socialLinks = [
    { Icon: IconBrandGithub, href: 'https://github.com', label: 'GitHub' },
    {
      Icon: IconBrandLinkedin,
      href: 'https://linkedin.com',
      label: 'LinkedIn',
    },
    { Icon: IconBrandTwitter, href: 'https://twitter.com', label: 'Twitter' },
    { Icon: IconMail, href: 'mailto:hello@example.com', label: 'Email' },
  ]

  const quickLinks = [
    { name: 'Work', href: '#work' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ]

  if (!isVisible) {
    return (
      <footer className="bg-black py-10 border-t border-white/10">
        <div className="text-center text-white/40 text-sm">
          Loading footer...
        </div>
      </footer>
    )
  }

  return (
    <footer className="relative bg-black py-16 border-t border-white/10 w-full">
      {/* Simple background to ensure visibility */}
      <div className="absolute inset-0 bg-black" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Left - Brand */}
          <div>
            <div className="mb-4">
              <span className="text-2xl font-bold tracking-tighter text-white">
                {firstName}
                <span className="text-[#c8f53a]">.</span>
              </span>
            </div>
            <p className="text-white/40 text-sm max-w-xs leading-relaxed">
              Building exceptional digital experiences with modern web
              technologies. Focused on performance, accessibility, and clean
              design.
            </p>
          </div>

          {/* Center - Quick Links */}
          <div>
            <h3 className="text-xs uppercase tracking-wider text-white/40 mb-6">
              Quick Links
            </h3>
            <div className="space-y-3">
              {quickLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block text-white/40 hover:text-white transition-colors text-sm"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Right - Social & Contact */}
          <div>
            <h3 className="text-xs uppercase tracking-wider text-white/40 mb-6">
              Connect
            </h3>
            <div className="flex gap-4 mb-8">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-white/40 hover:text-white transition-colors"
                >
                  <social.Icon size={18} />
                </a>
              ))}
            </div>
            <a
              href="mailto:hello@example.com"
              className="text-white/40 hover:text-white text-sm transition-colors block"
            >
              hello@example.com
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} {firstName}. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-white/30 text-xs">
            <span>Crafted with</span>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <IconHeart size={10} className="text-[#c8f53a]" />
            </motion.div>
            <span>using Next.js & Tailwind</span>
          </div>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-white/40 hover:text-white text-xs transition-colors flex items-center gap-1"
          >
            Back to Top <IconArrowUp size={12} />
          </button>
        </div>
      </div>
    </footer>
  )
}
