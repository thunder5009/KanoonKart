import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import GoldButton from './GoldButton'

interface PricingCardProps {
  name: string
  price: string
  period?: string
  description: string
  features: string[]
  popular?: boolean
  delay?: number
}

function PricingCard({
  name,
  price,
  period = '/mo',
  description,
  features,
  popular = false,
  delay = 0,
}: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={`glass-card relative flex flex-col rounded-2xl p-8 transition duration-300 hover:-translate-y-2 hover:shadow-gold ${
        popular ? 'border-gold-300/60 ring-1 ring-gold-300/30' : ''
      }`}
    >
      {popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-gold-300 via-gold-500 to-saffron px-4 py-1 text-xs font-bold uppercase tracking-wider text-navy-950">
          Most Popular
        </span>
      )}

      <h3 className="text-xl font-semibold text-white">{name}</h3>
      <p className="mt-2 text-sm text-textSecondary">{description}</p>

      <div className="mt-6 flex items-baseline gap-1">
        <span className="text-4xl font-bold text-gold-gradient animate-shimmer">
          {price}
        </span>
        {price !== 'Custom' && (
          <span className="text-sm text-textSecondary">{period}</span>
        )}
      </div>

      <ul className="mt-8 flex flex-1 flex-col gap-3">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm text-textSecondary">
            <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-gold-300" />
            {feature}
          </li>
        ))}
      </ul>

      <div className="mt-8">
        <GoldButton
          type="button"
          variant={popular ? 'solid' : 'outline'}
          className="w-full rounded-xl"
        >
          {price === 'Custom' ? 'Contact Sales' : 'Get Started'}
        </GoldButton>
      </div>
    </motion.div>
  )
}

export default PricingCard
