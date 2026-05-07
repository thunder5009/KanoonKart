import { motion } from 'framer-motion'
import {
  ShieldCheck,
  Eye,
  Bell,
  FileSearch,
  Lock,
  BarChart3,
  Globe,
  CheckCircle,
} from 'lucide-react'

const features = [
  {
    icon: <Eye className="h-6 w-6" />,
    title: 'Real-Time Monitoring',
    description:
      'Continuously track compliance obligations across all active cases and flag deviations the moment they arise.',
  },
  {
    icon: <FileSearch className="h-6 w-6" />,
    title: 'Audit Trail',
    description:
      'Every action, extraction, and analysis is logged with timestamps and user attribution for full auditability.',
  },
  {
    icon: <Bell className="h-6 w-6" />,
    title: 'Proactive Alerts',
    description:
      'Get notified before deadlines, when regulations change, or when compliance gaps are detected in your portfolio.',
  },
  {
    icon: <Globe className="h-6 w-6" />,
    title: 'Regulation Mapping',
    description:
      'Automatically map judgments to applicable Indian statutes, SEBI regulations, RBI guidelines, and more.',
  },
  {
    icon: <BarChart3 className="h-6 w-6" />,
    title: 'Risk Heat-Maps',
    description:
      'Visualize compliance risk across your entire case portfolio with color-coded risk heat-maps and trend analysis.',
  },
  {
    icon: <Lock className="h-6 w-6" />,
    title: 'Data Security',
    description:
      'Enterprise-grade encryption at rest and in transit. SOC 2 Type II practices with role-based access controls.',
  },
]

const certifications = [
  'ISO 27001 Aligned',
  'SOC 2 Practices',
  'GDPR Compliant',
  'End-to-End Encryption',
]

function Compliance() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 lg:px-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl font-semibold text-gold-gradient animate-shimmer sm:text-5xl">
          Compliance Intelligence
        </h1>
        <p className="mt-4 max-w-2xl text-base text-textSecondary leading-relaxed">
          Track regulatory obligations, detect gaps, and maintain a real-time view
          of compliance health across your legal portfolio.
        </p>
      </motion.div>

      {/* Dashboard preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-12 glass-card rounded-2xl p-8"
      >
        <div className="mb-6 flex items-center gap-3">
          <ShieldCheck className="h-6 w-6 text-tricolor-green" />
          <h2 className="text-lg font-semibold text-white">
            Compliance Dashboard Preview
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-navy-950/60 p-5">
            <p className="text-xs font-medium uppercase tracking-wider text-textSecondary">
              Overall Health
            </p>
            <p className="mt-2 text-3xl font-bold text-emerald-400">94.6%</p>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-700">
              <div className="h-full w-[94.6%] rounded-full bg-gradient-to-r from-emerald-400 to-tricolor-green" />
            </div>
          </div>
          <div className="rounded-xl bg-navy-950/60 p-5">
            <p className="text-xs font-medium uppercase tracking-wider text-textSecondary">
              Open Obligations
            </p>
            <p className="mt-2 text-3xl font-bold text-amber-400">12</p>
            <p className="mt-2 text-xs text-textSecondary">3 due this week</p>
          </div>
          <div className="rounded-xl bg-navy-950/60 p-5">
            <p className="text-xs font-medium uppercase tracking-wider text-textSecondary">
              Risk Flags
            </p>
            <p className="mt-2 text-3xl font-bold text-red-400">2</p>
            <p className="mt-2 text-xs text-textSecondary">Requires immediate attention</p>
          </div>
        </div>
      </motion.div>

      {/* Feature grid */}
      <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, i) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass-card group rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:shadow-gold"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-tricolor-green/10 text-tricolor-green transition duration-300 group-hover:scale-110">
              {feature.icon}
            </div>
            <h3 className="mb-2 text-lg font-semibold text-white">
              {feature.title}
            </h3>
            <p className="text-sm leading-relaxed text-textSecondary">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Trust badges */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-16 glass-card rounded-2xl p-8 text-center"
      >
        <h3 className="mb-6 text-lg font-semibold text-white">
          Security & Trust
        </h3>
        <div className="flex flex-wrap items-center justify-center gap-6">
          {certifications.map((cert) => (
            <div
              key={cert}
              className="flex items-center gap-2 rounded-full border border-slate-600/60 px-4 py-2 text-sm text-textSecondary"
            >
              <CheckCircle className="h-4 w-4 text-tricolor-green" />
              {cert}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default Compliance
