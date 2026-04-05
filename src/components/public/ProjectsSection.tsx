'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useRef, useEffect, useState } from 'react'
import { IconArrowUpRight, IconEye } from '@tabler/icons-react'

export default function ProjectsSection({ projects }: { projects: any[] }) {
  const sectionRef = useRef<HTMLElement>(null)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2, rootMargin: '0px 0px -100px 0px' },
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [hasAnimated])

  const featured = projects.filter((p) => p.featured)

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative py-32 bg-black overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#c8f53a]/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={hasAnimated ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={hasAnimated ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="inline-block text-[#c8f53a] text-xs tracking-widest mb-4"
          >
            FEATURED WORK
          </motion.span>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4">
            Selected <span className="text-white/20">Projects</span>
          </h2>
        </motion.div>

        <div className="space-y-32">
          {featured.map((project, i) => (
            <motion.div
              key={project._id}
              initial={{ opacity: 0, y: 100, scale: 0.95 }}
              animate={hasAnimated ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.3 + i * 0.2 }}
              className="grid lg:grid-cols-2 gap-12 items-center group"
            >
              <div className={`relative ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 group-hover:border-[#c8f53a]/30 transition-all duration-700">
                  <Image
                    src={project.imageUrl!}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
                  <motion.div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <span className="text-white text-sm font-medium tracking-wider flex items-center gap-2">
                      VIEW PROJECT <IconArrowUpRight size={16} />
                    </span>
                  </motion.div>
                </div>
              </div>
              <div className={`${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                <motion.div
                  initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                  animate={hasAnimated ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.5 + i * 0.1 }}
                >
                  <div className="text-[#c8f53a] text-sm mb-2 font-mono">
                    {String(i + 1).padStart(2, '0')} / {featured.length}
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    {project.title}
                  </h3>
                  <p className="text-white/60 mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  {project.liveUrl && (
                    <motion.a
                      href={project.liveUrl}
                      target="_blank"
                      className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full text-sm font-medium"
                      whileHover={{ scale: 1.02, gap: 3 }}
                    >
                      <IconEye size={16} /> LIVE DEMO
                    </motion.a>
                  )}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
