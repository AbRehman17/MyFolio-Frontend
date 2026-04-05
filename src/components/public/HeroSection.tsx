'use client'

import { motion, useScroll, useSpring, useMotionValue } from 'framer-motion'
import Image from 'next/image'
import { useRef, useEffect, useState } from 'react'
import Lenis from 'lenis'
import {
  IconArrowDown,
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandTwitter,
  IconSparkles,
} from '@tabler/icons-react'

// Smooth Scroll
function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 3.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.6,
      touchMultiplier: 1.5,
    })

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)
    return () => lenis.destroy()
  }, [])

  return null
}

// Scroll Progress
function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 30,
    damping: 20,
    mass: 2.5,
  })

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-0.5 bg-[#c8f53a] z-[10000] origin-left"
      style={{ scaleX }}
    />
  )
}

// Slow Cursor
function SlowCursor() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const cursorX = useSpring(mouseX, { stiffness: 120, damping: 30, mass: 2.0 })
  const cursorY = useSpring(mouseY, { stiffness: 120, damping: 30, mass: 2.0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  if (typeof window !== 'undefined' && window.innerWidth < 768) return null

  return (
    <>
      <motion.div
        className="fixed pointer-events-none z-[9999] rounded-full border border-[#c8f53a]/30"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          width: 40,
          height: 40,
        }}
      />
      <motion.div
        className="fixed pointer-events-none z-[9999] rounded-full bg-[#c8f53a]/40"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          width: 2,
          height: 2,
        }}
      />
    </>
  )
}

// Cinematic Text Wave
function CinematicTextWave({
  text,
  className = '',
}: {
  text: string
  className?: string
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    if (containerRef.current) observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} className={`inline-flex flex-wrap ${className}`}>
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          initial={{ y: 150, opacity: 0, rotateX: -90, filter: 'blur(20px)' }}
          animate={
            isVisible
              ? { y: 0, opacity: 1, rotateX: 0, filter: 'blur(0px)' }
              : {}
          }
          transition={{
            duration: 1.8,
            delay: i * 0.08,
            ease: [0.25, 0.1, 0.25, 1],
            type: 'spring',
            stiffness: 60,
            damping: 18,
            mass: 1.5,
          }}
          className="inline-block will-change-transform"
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </div>
  )
}

// Slow Reveal
function SlowReveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
      animate={isVisible ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
      transition={{ duration: 1.2, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  )
}

// Slow Glass Card
function SlowGlassCard({ children, className = '' }: any) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (rect) {
      const x = (e.clientX - rect.left) / rect.width
      const y = (e.clientY - rect.top) / rect.height
      setMousePosition({ x, y })
    }
  }

  const rotateX = (mousePosition.y - 0.5) * 4
  const rotateY = (mousePosition.x - 0.5) * 4

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMousePosition({ x: 0.5, y: 0.5 })}
      animate={{ rotateX: rotateX, rotateY: rotateY }}
      transition={{ type: 'spring', stiffness: 100, damping: 25, mass: 1.8 }}
      className={`relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl ${className}`}
    >
      {children}
    </motion.div>
  )
}

// Slow Magnetic Button
function SlowMagneticButton({ children, href, variant = 'primary' }: any) {
  const buttonRef = useRef<HTMLAnchorElement>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = buttonRef.current?.getBoundingClientRect()
    if (rect) {
      const x = (e.clientX - (rect.left + rect.width / 2)) * 0.08
      const y = (e.clientY - (rect.top + rect.height / 2)) * 0.08
      setPosition({ x, y })
    }
  }

  const handleMouseLeave = () => setPosition({ x: 0, y: 0 })

  const variantClasses =
    variant === 'primary'
      ? 'bg-[#c8f53a] text-black'
      : 'border border-white/20 text-white'

  return (
    <motion.a
      ref={buttonRef}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 20, mass: 1.5 }}
      className={`${variantClasses} px-8 py-4 rounded-full font-medium text-sm transition-all duration-500 inline-flex items-center gap-2`}
    >
      {children}
    </motion.a>
  )
}

// Slow Floating Elements
function SlowFloatingElements() {
  const elements = [
    { icon: '⚛️', x: '10%', y: '20%', delay: 0, duration: 15 },
    { icon: '🚀', x: '85%', y: '15%', delay: 2, duration: 18 },
    { icon: '💎', x: '15%', y: '70%', delay: 4, duration: 20 },
    { icon: '🎨', x: '90%', y: '60%', delay: 6, duration: 16 },
    { icon: '⚡', x: '50%', y: '85%', delay: 3, duration: 22 },
    { icon: '🔥', x: '5%', y: '45%', delay: 5, duration: 14 },
  ]

  return (
    <>
      {elements.map((el, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none"
          style={{ left: el.x, top: el.y }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.15, scale: 1 }}
          transition={{ delay: el.delay, duration: 2 }}
        >
          <motion.div
            animate={{ y: [0, -12, 0], rotate: [0, 4, -4, 0] }}
            transition={{
              duration: el.duration,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="text-xl md:text-2xl"
          >
            {el.icon}
          </motion.div>
        </motion.div>
      ))}
    </>
  )
}

// Main Hero Component
export default function HeroSection({ data }: any) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
    setIsMobile(window.innerWidth < 768)
  }, [])

  const fullName = data?.name || 'Abdul Rehman'
  const nameParts = fullName.split(' ')
  const firstName = nameParts[0]
  const lastName = nameParts[1] || ''

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="relative">
          <div className="w-12 h-12 border-2 border-[#c8f53a] border-t-transparent rounded-full animate-spin" />
          <div className="absolute inset-0 w-12 h-12 border border-white/20 rounded-full animate-pulse" />
        </div>
      </div>
    )
  }

  return (
    <>
      <SmoothScroll />
      <ScrollProgress />
      {!isMobile && <SlowCursor />}
      <SlowFloatingElements />

      <div className="relative min-h-screen bg-black overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:60px_60px]" />
          <div
            className="absolute inset-0 opacity-[0.015] pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
              backgroundRepeat: 'repeat',
              backgroundSize: '128px',
            }}
          />
        </div>

        {/* Navigation */}
        <nav className="relative z-20 flex items-center justify-between px-6 md:px-12 py-6">
          <motion.div
            className="text-xl font-bold tracking-tighter"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.5, ease: [0.25, 0.1, 0.25, 1] }}
          >
            HUSSAIN<span className="text-[#c8f53a]">.</span>
          </motion.div>

          <div className="hidden md:flex gap-10">
            {['WORK', 'SKILLS', 'EXPERIENCE', 'CONTACT'].map((item, i) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm text-white/40 hover:text-white transition-colors relative group"
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2, duration: 1 }}
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#c8f53a] group-hover:w-full transition-all duration-500" />
              </motion.a>
            ))}
          </div>

          <div className="flex gap-4">
            {[
              { Icon: IconBrandGithub, href: '#', label: 'github' },
              { Icon: IconBrandLinkedin, href: '#', label: 'linkedin' },
              { Icon: IconBrandTwitter, href: '#', label: 'twitter' },
            ].map(({ Icon, href, label }, i) => (
              <motion.a
                key={label}
                href={href}
                className="p-2 text-white/40 hover:text-white transition-colors"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + i * 0.2, duration: 1 }}
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 flex items-center min-h-[calc(100vh-80px)]">
          <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Side */}
              <div className="space-y-6">
                {/* Status Badge */}
                <motion.div
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 1.2, delay: 0.5 }}
                  className="inline-flex items-center gap-2 px-4 py-2 border border-white/10 rounded-full bg-white/5 backdrop-blur-sm"
                >
                  <div className="w-1.5 h-1.5 bg-[#c8f53a] rounded-full animate-pulse" />
                  <span className="text-[10px] tracking-wider text-white/60 uppercase">
                    Available for work
                  </span>
                </motion.div>

                {/* Name */}
                <div>
                  <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tighter">
                    <CinematicTextWave text={firstName} />
                    {lastName && (
                      <>
                        <br />
                        <span className="text-white/20">
                          <CinematicTextWave text={lastName} />
                        </span>
                      </>
                    )}
                  </h1>
                </div>

                {/* Title */}
                <SlowReveal delay={0.3}>
                  <h2 className="text-lg md:text-xl text-white/40 font-light tracking-wide">
                    Creative Developer & Digital Architect
                  </h2>
                </SlowReveal>

                {/* Bio */}
                <SlowReveal delay={0.6}>
                  <p className="max-w-md text-white/40 leading-relaxed text-sm">
                    {data?.bio ||
                      'Building exceptional digital experiences with modern web technologies. Focused on performance, accessibility, and clean design.'}
                  </p>
                </SlowReveal>

                {/* Glass Card Stats */}
                <SlowReveal delay={0.9}>
                  <SlowGlassCard className="p-6 max-w-md">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="text-2xl font-bold text-white">3+</div>
                        <div className="text-xs text-white/40">Years Exp</div>
                      </div>
                      <div className="w-px h-8 bg-white/10" />
                      <div>
                        <div className="text-2xl font-bold text-white">20+</div>
                        <div className="text-xs text-white/40">Projects</div>
                      </div>
                      <div className="w-px h-8 bg-white/10" />
                      <div>
                        <div className="text-2xl font-bold text-white">15+</div>
                        <div className="text-xs text-white/40">Clients</div>
                      </div>
                    </div>
                  </SlowGlassCard>
                </SlowReveal>

                {/* Buttons */}
                <SlowReveal delay={1.2}>
                  <div className="flex flex-wrap gap-4 pt-4">
                    <SlowMagneticButton href="#work" variant="primary">
                      View Projects <IconSparkles size={14} />
                    </SlowMagneticButton>
                    <SlowMagneticButton href="#contact" variant="secondary">
                      Contact Me
                    </SlowMagneticButton>
                  </div>
                </SlowReveal>

                {/* Tech Stack */}
                <SlowReveal delay={1.5}>
                  <div className="flex flex-wrap gap-2 pt-6">
                    {[
                      'React',
                      'Next.js',
                      'TypeScript',
                      'Node.js',
                      'Tailwind',
                      'Three.js',
                    ].map((tech, i) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 1.8 + i * 0.1 }}
                        className="px-3 py-1 text-xs bg-white/5 border border-white/10 rounded-full text-white/40"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </SlowReveal>
              </div>

              {/* Right Side - Image */}
              {data?.photoUrl && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 1.5,
                    delay: 1,
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                  className="flex justify-center lg:justify-end"
                >
                  <div className="relative group">
                    <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-2xl overflow-hidden border border-white/10">
                      <Image
                        src={data.photoUrl}
                        alt={fullName}
                        fill
                        className="object-cover transition-transform duration-1000 group-hover:scale-105"
                        priority
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    </div>
                    <motion.div
                      className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 text-xs border border-white/10 whitespace-nowrap"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 2.2, duration: 1 }}
                    >
                      <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                      <span className="text-white/80 text-[10px] tracking-wider">
                        ✦ OPEN FOR WORK
                      </span>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 1 }}
        >
          <span className="text-[8px] tracking-[0.3em] text-white/30">
            EXPLORE
          </span>
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
          >
            <IconArrowDown size={12} className="text-white/30" />
          </motion.div>
        </motion.div>
      </div>
    </>
  )
}
