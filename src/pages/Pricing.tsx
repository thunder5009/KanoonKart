import { motion } from 'framer-motion'
import PricingCard from '../components/PricingCard'

const tiers = [
  {
    name: 'Starter',
    price: 'Free',
    period: '',
    description: 'For solo practitioners exploring AI legal tools.',
    features: [
      '5 judgment uploads / month',
      'AI-powered case summary',
      'Basic PDF extraction',
      'Community support',
      'Single user',
    ],
  },
  {
    name: 'Growth',
    price: '₹1,999',
    period: '/mo',
    description: 'For small teams moving beyond the basics.',
    popular: true,
    features: [
      '50 judgment uploads / month',
      'Advanced NLP analysis',
      'OCR for scanned docs',
      'Action Engine & Workflows',
      'Compliance dashboard',
      'Email support',
      'Up to 5 users',
    ],
  },
]

function Pricing() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 lg:px-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h1 className="text-4xl font-semibold text-gold-gradient animate-shimmer sm:text-5xl">
          Pricing
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-textSecondary">
          Start free, scale as you grow. All plans include a 14-day trial.
        </p>
      </motion.div>

      <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
        {tiers.map((tier, i) => (
          <PricingCard key={tier.name} {...tier} delay={i * 0.15} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-16 glass-card rounded-2xl p-8 text-center"
      >
        <h3 className="text-lg font-semibold text-white">
          Not sure which plan fits?
        </h3>
        <p className="mt-2 text-sm text-textSecondary">
          Book a 15-minute call with our team. No credit card required.
        </p>
      </motion.div>
    </section>
  )
}

export default Pricing
