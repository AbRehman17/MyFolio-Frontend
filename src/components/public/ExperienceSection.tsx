'use client'

import { motion } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import {
  IconBriefcase,
  IconCalendar,
  IconMapPin,
  IconAward,
  IconBuilding,
  IconSparkles,
} from '@tabler/icons-react'

export default function ExperienceSection({
  experience,
}: {
  experience: any[]
}) {
  const sectionRef = useRef<HTMLElement>(null)
  const [hasAnimated, setHasAnimated] = useState(false)
  const [hovered, setHovered] = useState<number | null>(null)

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

  const totalYears = experience.reduce((acc, exp) => {
    const start = new Date(exp.startDate).getFullYear()
    const end = exp.endDate
      ? new Date(exp.endDate).getFullYear()
      : new Date().getFullYear()
    return acc + (end - start)
  }, 0)

  const stats = [
    { label: 'Projects Completed', value: '59+', icon: IconSparkles },
    { label: 'Happy Clients', value: '42+', icon: IconBuilding },
    { label: 'Years Experience', value: `${totalYears}+`, icon: IconAward },
    { label: 'Countries Reached', value: '12+', icon: IconMapPin },
  ]

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative py-32 bg-black overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(#c8f53a_1px,transparent_1px)] bg-[length:60px_60px] opacity-[0.03]" />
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
            className="inline-block text-[#c8f53a] text-xs tracking-[2px] font-medium mb-4"
          >
            PROFESSIONAL JOURNEY
          </motion.span>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4">
            Work <span className="text-white/20">Experience</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-24">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={hasAnimated ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 + i * 0.15 }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center transition-all duration-500"
            >
              <stat.icon size={28} className="mx-auto text-[#c8f53a] mb-3" />
              <div className="text-3xl font-bold text-white">{stat.value}</div>
              <div className="text-xs text-white/40 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />
          {experience.map((exp, i) => (
            <motion.div
              key={exp._id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -80 : 80 }}
              animate={hasAnimated ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, delay: 0.4 + i * 0.2 }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className={`relative flex gap-12 mb-20 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
            >
              <motion.div
                className="absolute left-8 md:left-1/2 -translate-x-1/2 w-14 h-14 bg-black border border-white/20 rounded-2xl flex items-center justify-center z-10"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <IconBriefcase size={22} className="text-[#c8f53a]" />
                {hovered === i && (
                  <motion.div
                    className="absolute inset-0 border border-[#c8f53a] rounded-2xl"
                    animate={{ scale: [1, 1.6], opacity: [0.5, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  />
                )}
              </motion.div>
              <div className={`flex-1 ${i % 2 === 0 ? 'pr-12' : 'pl-12'}`}>
                <motion.div
                  className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-[#c8f53a]/30 transition-all duration-500"
                  whileHover={{ y: -6 }}
                >
                  <div className="flex items-center gap-2 text-xs text-white/50 mb-3">
                    <IconCalendar size={12} />
                    {exp.startDate} — {exp.endDate || 'Present'}
                  </div>
                  <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                  <div className="flex items-center gap-2 text-white/60 mt-1">
                    <span className="font-medium">{exp.company}</span>
                    {exp.location && (
                      <span className="text-xs">• {exp.location}</span>
                    )}
                  </div>
                  {exp.description && (
                    <p className="mt-4 text-white/40 text-sm leading-relaxed">
                      {exp.description}
                    </p>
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
