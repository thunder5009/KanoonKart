import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import ParticleBackground from './ParticleBackground'
import heroGavel from '../assets/hero-gavel.png'

function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <ParticleBackground />
      <div className="absolute inset-0 bg-gradient-to-br from-navy-900/80 via-navy-950/90 to-navy-900/80" />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-6 pb-20 pt-16 lg:grid-cols-2 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <h1 className="text-5xl font-bold leading-tight text-gold-gradient animate-shimmer sm:text-6xl lg:text-7xl">
            KanoonKart
          </h1>
          <p className="max-w-xl text-lg text-textSecondary">
            AI-Powered Legal Intelligence for modern law firms, designed to
            digitize judgments, automate workflows, and track compliance with
            precision.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/upload"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-gold-300 via-gold-500 to-gold-300 px-7 py-3 text-sm font-semibold text-navy-950 shadow-gold transition duration-300 hover:brightness-110 hover:scale-105 active:scale-100"
            >
              Get Started Free
            </Link>
            <Link
              to="/how-it-works"
              className="inline-flex items-center justify-center rounded-full border border-white/50 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10 hover:border-white/80"
            >
              Learn More
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative flex items-center justify-center"
        >
          <img
            src={heroGavel}
            alt="AI-powered legal gavel with analytics icons"
            className="relative z-10 w-full max-w-md drop-shadow-2xl lg:max-w-lg"
          />
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection
