import { motion } from 'framer-motion'
import { BookOpen, FileText, Shield, Lightbulb, ExternalLink } from 'lucide-react'

const categories = [
  {
    icon: <BookOpen className="h-6 w-6" />,
    title: 'Legal Insights',
    description: 'In-depth articles on Indian legal tech trends, AI in law, and digital transformation for legal teams.',
    items: ['AI-Powered Judgment Analysis: A Primer', 'Digital Transformation in Indian Courts', 'NLP for Legal Document Processing'],
    accent: '#ff9933',
  },
  {
    icon: <FileText className="h-6 w-6" />,
    title: 'Case Studies',
    description: 'Real-world examples of how law firms and corporates use KanoonKart to streamline operations.',
    items: ['Top-20 Firm Cuts Case Prep Time by 60%', 'Corporate Legal: Compliance at Scale', 'Tribunal Practice Goes Paperless'],
    accent: '#ffffff',
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: 'Compliance Playbooks',
    description: 'Step-by-step guides for regulatory compliance across SEBI, RBI, MCA, and more.',
    items: ['SEBI Compliance Checklist 2026', 'RBI KYC Audit Readiness Guide', 'MCA Filing Automation Playbook'],
    accent: '#138808',
  },
  {
    icon: <Lightbulb className="h-6 w-6" />,
    title: 'Product Guides',
    description: 'Tutorials and documentation to help you get the most out of KanoonKart.',
    items: ['Getting Started with Judgment Upload', 'Workflow Automation Setup', 'API Integration Guide'],
    accent: '#d4af37',
  },
]

function Resources() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 lg:px-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl font-semibold text-gold-gradient animate-shimmer sm:text-5xl">
          Resources
        </h1>
        <p className="mt-4 max-w-2xl text-base text-textSecondary">
          Browse the KanoonKart knowledge base, legal insights, and compliance playbooks designed for Indian legal teams.
        </p>
      </motion.div>

      <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass-card group rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:shadow-gold"
          >
            <div
              className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl transition duration-300 group-hover:scale-110"
              style={{ backgroundColor: `${cat.accent}15`, color: cat.accent }}
            >
              {cat.icon}
            </div>
            <h3 className="mb-2 text-lg font-semibold text-white">{cat.title}</h3>
            <p className="mb-4 text-sm text-textSecondary">{cat.description}</p>
            <ul className="space-y-2">
              {cat.items.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-textSecondary transition hover:bg-white/5 hover:text-white"
                  >
                    <ExternalLink className="h-3.5 w-3.5 flex-shrink-0" />
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Resources
