'use client'

import { motion } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

export default function SkillsSection({ skills }: { skills: any[] }) {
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

  const categories = Array.from(new Set(skills.map((s) => s.category)))

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative py-32 bg-black overflow-hidden"
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:60px_60px]" />
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-[#c8f53a]/5 rounded-full blur-[100px]" />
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
            className="inline-block px-4 py-1.5 text-xs border border-white/10 rounded-full bg-white/5 text-white/60 mb-4"
          >
            TECHNICAL EXPERTISE
          </motion.span>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4">
            Skills & <span className="text-white/20">Technologies</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => {
            const categorySkills = skills.filter((s) => s.category === category)
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 80, scale: 0.95 }}
                animate={hasAnimated ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 1, delay: 0.3 + index * 0.15 }}
                whileHover={{ y: -6 }}
                className="group bg-white/5 border border-white/10 hover:border-[#c8f53a]/30 rounded-2xl p-6 transition-all duration-700"
              >
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <span className="text-3xl font-bold text-[#c8f53a]/50">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-xl font-semibold text-white mt-2">
                      {category}
                    </h3>
                  </div>
                  <div className="text-3xl text-[#c8f53a]/30 group-hover:text-[#c8f53a]/60 transition-all duration-500">
                    →
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {categorySkills.map((skill, idx) => (
                    <motion.span
                      key={skill._id}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={hasAnimated ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.5, delay: 0.5 + idx * 0.05 }}
                      whileHover={{
                        scale: 1.05,
                        y: -2,
                        backgroundColor: '#c8f53a',
                        color: '#000',
                      }}
                      className="px-3 py-1.5 text-xs bg-white/5 border border-white/10 rounded-full text-white/60 transition-all duration-300 cursor-pointer"
                    >
                      {skill.name}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
