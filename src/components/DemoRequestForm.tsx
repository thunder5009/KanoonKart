import { useState } from 'react'
import type { FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle, AlertCircle } from 'lucide-react'
import GoldButton from './GoldButton'
import { submitDemoRequest } from '../lib/api'

type FormStatus = 'idle' | 'loading' | 'success' | 'error'

function DemoRequestForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [firmName, setFirmName] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<FormStatus>('idle')

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('loading')

    try {
      await submitDemoRequest({
        name,
        email,
        firm_name: firmName,
        message: message || undefined,
      })
      setStatus('success')
      setName('')
      setEmail('')
      setFirmName('')
      setMessage('')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="relative mx-auto max-w-6xl px-6 py-20 lg:px-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2"
      >
        <div className="space-y-4">
          <h2 className="text-3xl font-semibold text-gold-gradient animate-shimmer sm:text-4xl">
            Request a Demo
          </h2>
          <p className="max-w-md text-base text-textSecondary leading-relaxed">
            See KanoonKart in action. Get a personalized walkthrough of our AI-powered
            judgment digitization, workflow automation, and compliance intelligence.
          </p>
          <div className="flex flex-col gap-3 pt-4 text-sm text-textSecondary">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-saffron" />
              No credit card required
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-white" />
              15-minute personalized demo
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-tricolor-green" />
              Free trial included
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="glass-card space-y-5 rounded-2xl p-8"
        >
          <div>
            <label htmlFor="demo-name" className="mb-1.5 block text-sm font-medium text-white">
              Full Name
            </label>
            <input
              id="demo-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-slate-700/70 bg-navy-950/80 px-4 py-3 text-sm text-white placeholder-textSecondary outline-none transition focus:border-gold-300/60 focus:ring-1 focus:ring-gold-300/30"
              placeholder="Enter Name"
            />
          </div>

          <div>
            <label htmlFor="demo-email" className="mb-1.5 block text-sm font-medium text-white">
              Email
            </label>
            <input
              id="demo-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-700/70 bg-navy-950/80 px-4 py-3 text-sm text-white placeholder-textSecondary outline-none transition focus:border-gold-300/60 focus:ring-1 focus:ring-gold-300/30"
              placeholder="Enter your Email"
            />
          </div>

          <div>
            <label htmlFor="demo-firm" className="mb-1.5 block text-sm font-medium text-white">
              Firm and Association
            </label>
            <input
              id="demo-firm"
              type="text"
              required
              value={firmName}
              onChange={(e) => setFirmName(e.target.value)}
              className="w-full rounded-xl border border-slate-700/70 bg-navy-950/80 px-4 py-3 text-sm text-white placeholder-textSecondary outline-none transition focus:border-gold-300/60 focus:ring-1 focus:ring-gold-300/30"
              placeholder="Enter your Firm & Organisation"
            />
          </div>

          <div>
            <label htmlFor="demo-message" className="mb-1.5 block text-sm font-medium text-white">
              Message <span className="text-textSecondary">(optional)</span>
            </label>
            <textarea
              id="demo-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full resize-none rounded-xl border border-slate-700/70 bg-navy-950/80 px-4 py-3 text-sm text-white placeholder-textSecondary outline-none transition focus:border-gold-300/60 focus:ring-1 focus:ring-gold-300/30"
              placeholder="Tell us about your use case..."
            />
          </div>

          {status === 'success' && (
            <div className="flex items-center gap-2 rounded-xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400">
              <CheckCircle className="h-4 w-4" />
              Thank you! We'll reach out within 24 hours.
            </div>
          )}

          {status === 'error' && (
            <div className="flex items-center gap-2 rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-400">
              <AlertCircle className="h-4 w-4" />
              Something went wrong. Please try again.
            </div>
          )}

          <GoldButton
            type="submit"
            className="w-full rounded-xl"
            disabled={status === 'loading'}
          >
            {status === 'loading' ? (
              <span className="inline-flex items-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-navy-950 border-t-transparent" />
                Sending...
              </span>
            ) : (
              <span className="inline-flex items-center gap-2">
                <Send className="h-4 w-4" />
                Request Demo
              </span>
            )}
          </GoldButton>
        </form>
      </motion.div>
    </section>
  )
}

export default DemoRequestForm
