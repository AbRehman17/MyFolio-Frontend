'use client'
import { cn } from '@/lib/utils'
import { useEffect, useState } from 'react'

export const Meteors = ({ number = 20 }: { number?: number }) => {
  const [meteorStyles, setMeteorStyles] = useState<Array<React.CSSProperties>>(
    [],
  )

  useEffect(() => {
    const styles = Array.from({ length: number }, () => ({
      top: '-5%',
      left: `${Math.floor(Math.random() * 100)}%`,
      animationDelay: `${Math.random() * 0.6}s`,
      animationDuration: `${Math.floor(Math.random() * 8) + 2}s`,
    }))
    setMeteorStyles(styles)
  }, [number])

  return (
    <>
      {meteorStyles.map((style, idx) => (
        <span
          key={idx}
          className={cn(
            'animate-meteor-effect absolute h-0.5 w-0.5 rotate-[215deg] rounded-full bg-slate-500 shadow-[0_0_0_1px_#ffffff10]',
            'before:absolute before:top-1/2 before:h-[1px] before:w-[50px] before:-translate-y-1/2 before:bg-gradient-to-r before:from-[#64748b] before:to-transparent',
          )}
          style={style}
        />
      ))}
    </>
  )
}
