import { motion } from 'framer-motion'
import { Upload, Brain, ClipboardCheck, Rocket } from 'lucide-react'
import { Link } from 'react-router-dom'
import StepCard from '../components/StepCard'
import GoldButton from '../components/GoldButton'

const steps = [
  {
    icon: <Upload className="h-7 w-7" />,
    title: 'Upload Document',
    description:
      'Drop your legal judgment as a PDF or scanned image. We support all Indian court formats — High Court, Supreme Court, District, and Tribunal orders.',
  },
  {
    icon: <Brain className="h-7 w-7" />,
    title: 'AI Extraction',
    description:
      'Our NLP pipeline powered by Groq (Llama 3.3 70B) extracts case title, parties, verdict, relevant acts, and generates a structured summary with confidence scoring.',
  },
  {
    icon: <ClipboardCheck className="h-7 w-7" />,
    title: 'Review & Validate',
    description:
      'Review the AI-generated analysis, verify key details, and annotate with your own notes. Every extraction comes with a confidence score for transparency.',
  },
  {
    icon: <Rocket className="h-7 w-7" />,
    title: 'Take Action',
    description:
      'Auto-generated action items guide next steps — log hearing dates, assign tasks, trigger compliance checks, or export the structured data to your case management system.',
  },
]

function HowItWorks() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 lg:px-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h1 className="text-4xl font-semibold text-gold-gradient animate-shimmer sm:text-5xl">
          How It Works
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-textSecondary leading-relaxed">
          KanoonKart blends legal judgment parsing, workflow automation, and
          compliance intelligence into a single operating layer — in four simple steps.
        </p>
      </motion.div>

      {/* Step cards */}
      <div className="relative mt-20">
        {/* Connecting line */}
        <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-gold-300/40 via-gold-300/20 to-transparent lg:block" />

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <StepCard
              key={step.title}
              step={i + 1}
              icon={step.icon}
              title={step.title}
              description={step.description}
              delay={i * 0.15}
            />
          ))}
        </div>
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="mt-16 flex flex-col items-center gap-4 text-center"
      >
        <p className="text-base text-textSecondary">
          Ready to experience AI-powered legal intelligence?
        </p>
        <Link to="/upload">
          <GoldButton type="button" className="rounded-lg">
            Try Judgment Analysis Free
          </GoldButton>
        </Link>
      </motion.div>
    </section>
  )
}

export default HowItWorks
