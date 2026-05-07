import { motion } from 'framer-motion'
import {
  FileText,
  Settings,
  ShieldCheck,
  Sparkles,
  Zap,
  Brain,
  BarChart3,
  Clock,
  Lock,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import GoldButton from '../components/GoldButton'

const solutions = [
  {
    id: 'digitization',
    icon: <FileText className="h-7 w-7" />,
    title: 'Judgment Digitization',
    accent: '#ff9933',
    description:
      'Transform physical and scanned legal judgments into structured, searchable digital records using our AI pipelines tuned for Indian jurisprudence.',
    features: [
      { icon: <Brain className="h-4 w-4" />, text: 'Multi-model NLP extraction for case titles, parties, verdicts, and cited acts' },
      { icon: <Sparkles className="h-4 w-4" />, text: 'Automatic OCR for scanned documents with 99%+ character accuracy' },
      { icon: <BarChart3 className="h-4 w-4" />, text: 'Confidence scoring on every extraction to flag uncertain results' },
      { icon: <Zap className="h-4 w-4" />, text: 'Process hundreds of judgments in batch — minutes, not weeks' },
    ],
  },
  {
    id: 'workflows',
    icon: <Settings className="h-7 w-7" />,
    title: 'Action Engine & Workflows',
    accent: '#ffffff',
    description:
      'Automate legal operations with policy-aware intelligence. From hearing reminders to document routing, KanoonKart keeps your team moving.',
    features: [
      { icon: <Clock className="h-4 w-4" />, text: 'Auto-detect next hearing dates and create calendar reminders' },
      { icon: <Zap className="h-4 w-4" />, text: 'Smart task assignment based on case type and team capacity' },
      { icon: <BarChart3 className="h-4 w-4" />, text: 'Real-time case status dashboards for partners and associates' },
      { icon: <Sparkles className="h-4 w-4" />, text: 'Custom workflow templates for litigation, arbitration, and advisory' },
    ],
  },
  {
    id: 'compliance',
    icon: <ShieldCheck className="h-7 w-7" />,
    title: 'Compliance Tracking',
    accent: '#138808',
    description:
      'Stay ahead of regulatory requirements with continuous monitoring. Our system cross-references judgments with live regulation databases.',
    features: [
      { icon: <Lock className="h-4 w-4" />, text: 'Map judgments to applicable statutes and compliance obligations' },
      { icon: <BarChart3 className="h-4 w-4" />, text: 'Risk heat-maps across your entire case portfolio' },
      { icon: <Clock className="h-4 w-4" />, text: 'Proactive alerts for regulatory changes that affect your cases' },
      { icon: <Sparkles className="h-4 w-4" />, text: 'Audit-ready compliance reports generated on demand' },
    ],
  },
]

function Solutions() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 lg:px-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl font-semibold text-gold-gradient animate-shimmer sm:text-5xl">
          Solutions
        </h1>
        <p className="mt-4 max-w-2xl text-base text-textSecondary leading-relaxed">
          Explore the LegalAI modules that power KanoonKart. Each solution is
          designed to digitize judgments, automate action, and keep compliance
          evidence ready for audit.
        </p>
      </motion.div>

      <div className="mt-16 space-y-20">
        {solutions.map((solution, index) => (
          <motion.div
            key={solution.id}
            id={solution.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={`grid grid-cols-1 items-center gap-10 lg:grid-cols-2 ${
              index % 2 !== 0 ? 'lg:direction-rtl' : ''
            }`}
          >
            <div className="space-y-5">
              <div
                className="flex h-14 w-14 items-center justify-center rounded-2xl"
                style={{ backgroundColor: `${solution.accent}15`, color: solution.accent }}
              >
                {solution.icon}
              </div>
              <h2 className="text-2xl font-semibold text-white sm:text-3xl">
                {solution.title}
              </h2>
              <p className="text-base leading-relaxed text-textSecondary">
                {solution.description}
              </p>
              <Link to="/upload">
                <GoldButton type="button" className="mt-2 rounded-lg">
                  Try It Now
                </GoldButton>
              </Link>
            </div>

            <div className="glass-card rounded-2xl p-6">
              <ul className="space-y-4">
                {solution.features.map((feature) => (
                  <li
                    key={feature.text}
                    className="flex items-start gap-3 text-sm text-textSecondary"
                  >
                    <span
                      className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg"
                      style={{
                        backgroundColor: `${solution.accent}15`,
                        color: solution.accent,
                      }}
                    >
                      {feature.icon}
                    </span>
                    <span className="leading-relaxed">{feature.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Solutions
