import { Globe, Camera, PlayCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-[#0f172a] border-t border-slate-800/60">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 py-12 text-sm text-white/70 md:grid-cols-4 lg:px-10">
        <div>
          <h4 className="mb-4 text-base font-semibold text-white">Sitemap</h4>
          <div className="flex flex-col gap-2">
            <Link to="/" className="transition hover:text-white">
              About
            </Link>
            <Link to="/" className="transition hover:text-white">
              Contact Us
            </Link>
          </div>
        </div>
        <div>
          <h4 className="mb-4 text-base font-semibold text-white">How it Works</h4>
          <div className="flex flex-col gap-2">
            <Link to="/how-it-works" className="transition hover:text-white">
              How it Works
            </Link>
            <Link to="/compliance" className="transition hover:text-white">
              Compliance
            </Link>
          </div>
        </div>
        <div>
          <h4 className="mb-4 text-base font-semibold text-white">Compliance</h4>
          <div className="flex flex-col gap-2">
            <Link to="/pricing" className="transition hover:text-white">
              Pricing
            </Link>
            <Link to="/resources" className="transition hover:text-white">
              Resources
            </Link>
          </div>
        </div>
        <div className="flex flex-col items-start md:items-end">
          <div className="flex items-center gap-3">
            <a
              href="#"
              className="rounded-full border border-white/20 p-2 text-white/70 transition hover:text-white hover:border-white/50"
              aria-label="Facebook"
            >
              <Globe className="h-4 w-4" />
            </a>
            <a
              href="#"
              className="rounded-full border border-white/20 p-2 text-white/70 transition hover:text-white hover:border-white/50"
              aria-label="Instagram"
            >
              <Camera className="h-4 w-4" />
            </a>
            <a
              href="#"
              className="rounded-full border border-white/20 p-2 text-white/70 transition hover:text-white hover:border-white/50"
              aria-label="YouTube"
            >
              <PlayCircle className="h-4 w-4" />
            </a>
          </div>
          <p className="mt-6 text-xs text-white/40">
            A LegalAI Solutions Inc. Product
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
