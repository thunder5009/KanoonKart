import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

interface StatItem {
  value: number
  suffix: string
  label: string
}

const stats: StatItem[] = [
  { value: 10000, suffix: '+', label: 'Judgments Processed' },
  { value: 500, suffix: '+', label: 'Law Firms Served' },
  { value: 99, suffix: '.2%', label: 'Extraction Accuracy' },
  { value: 40, suffix: '%', label: 'Time Saved on Compliance' },
]

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const [display, setDisplay] = useState(0)
  const started = useRef(false)
  const { ref, isVisible } = useScrollAnimation<HTMLSpanElement>()

  useEffect(() => {
    if (!isVisible || started.current) return
    started.current = true

    const duration = 1800
    const startTime = performance.now()

    function tick(now: number) {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(eased * value))
      if (progress < 1) requestAnimationFrame(tick)
    }

    requestAnimationFrame(tick)
  }, [isVisible, value])

  return (
    <span ref={ref}>
      {display.toLocaleString()}
      {suffix}
    </span>
  )
}

function StatsCounter() {
  return (
    <section className="relative mx-auto max-w-6xl px-6 py-20 lg:px-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-2 gap-8 md:grid-cols-4"
      >
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="glass-card group flex flex-col items-center rounded-2xl p-6 text-center transition duration-300 hover:-translate-y-1 hover:shadow-gold"
          >
            <span className="text-3xl font-bold text-gold-gradient animate-shimmer sm:text-4xl">
              <AnimatedNumber value={stat.value} suffix={stat.suffix} />
            </span>
            <span className="mt-2 text-sm text-textSecondary">
              {stat.label}
            </span>
          </div>
        ))}
      </motion.div>
    </section>
  )
}

export default StatsCounter
