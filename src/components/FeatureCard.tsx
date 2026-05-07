import type { ReactNode } from 'react'

interface FeatureCardProps {
  icon: ReactNode
  title: string
  description: string
  accent: string
}

function FeatureCard({ icon, title, description, accent }: FeatureCardProps) {
  return (
    <div
      className="glass-card group rounded-2xl border-t-2 p-6 transition duration-300 hover:-translate-y-2 hover:shadow-gold"
      style={{ borderTopColor: accent }}
    >
      <div
        className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl transition duration-300 group-hover:scale-110"
        style={{ backgroundColor: `${accent}26`, color: accent }}
      >
        {icon}
      </div>
      <h3 className="mb-2 text-lg font-semibold text-white">{title}</h3>
      <p className="text-sm text-textSecondary">{description}</p>
    </div>
  )
}

export default FeatureCard
