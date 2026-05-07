import { motion } from 'framer-motion'
import { FileText, Settings, ShieldCheck } from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const features = [
  {
    title: 'Judgment\nDigitization',
    icon: <FileText className="h-6 w-6" />,
    accent: '#138808',
    iconBg: 'rgba(19, 136, 8, 0.15)',
  },
  {
    title: 'Action Engine &\nWorkflows',
    icon: <Settings className="h-6 w-6" />,
    accent: '#d4af37',
    iconBg: 'rgba(212, 175, 55, 0.15)',
  },
  {
    title: 'Compliance\nTracking',
    icon: <ShieldCheck className="h-6 w-6" />,
    accent: '#138808',
    iconBg: 'rgba(19, 136, 8, 0.15)',
  },
]

function FeaturesSection() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>()

  return (
    <section className="relative mx-auto max-w-6xl px-6 pb-20 lg:px-10 -mt-10 z-20">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 24 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-1 gap-5 md:grid-cols-3"
      >
        {features.map((feature, i) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="group flex items-center gap-4 rounded-2xl border-l-4 bg-slate-800/90 p-5 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-gold-300/10"
            style={{ borderLeftColor: feature.accent }}
          >
            <div
              className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl transition duration-300 group-hover:scale-110"
              style={{ backgroundColor: feature.iconBg, color: feature.accent }}
            >
              {feature.icon}
            </div>
            <h3 className="text-base font-semibold leading-snug text-white whitespace-pre-line">
              {feature.title}
            </h3>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

export default FeaturesSection
