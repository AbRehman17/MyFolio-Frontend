// hooks/useInView.ts
import { useEffect, useState, RefObject } from 'react'

export function useInView(
  ref: RefObject<HTMLElement>,
  options = { once: true, amount: 0.3 },
) {
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          if (options.once) observer.disconnect()
        } else if (!options.once) {
          setIsInView(false)
        }
      },
      { threshold: options.amount },
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref, options])

  return isInView
}
