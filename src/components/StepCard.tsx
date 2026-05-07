import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface StepCardProps {
  step: number
  icon: ReactNode
  title: string
  description: string
  delay?: number
}

function StepCard({ step, icon, title, description, delay = 0 }: StepCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="glass-card group relative flex flex-col items-center rounded-2xl p-8 text-center transition duration-300 hover:-translate-y-2 hover:shadow-gold"
    >
      <div className="absolute -top-5 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-gold-300 via-gold-500 to-saffron text-sm font-bold text-navy-950 shadow-gold">
        {step}
      </div>
      <div className="mb-4 mt-2 flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-300/10 text-gold-300 transition duration-300 group-hover:scale-110">
        {icon}
      </div>
      <h3 className="mb-2 text-lg font-semibold text-white">{title}</h3>
      <p className="text-sm leading-relaxed text-textSecondary">{description}</p>
    </motion.div>
  )
}

export default StepCard
