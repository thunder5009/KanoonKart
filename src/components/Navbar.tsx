import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, Scale, X } from 'lucide-react'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm font-medium transition ${
    isActive ? 'text-gold-500' : 'text-slate-700 hover:text-gold-500'
  }`

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm'
          : 'bg-white'
      }`}
    >
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 lg:px-10">
        <NavLink to="/" className="flex items-center gap-2">
          <Scale className="h-7 w-7 text-gold-500" />
          <span className="text-xl font-bold tracking-wide">
            <span className="text-slate-800">Kanoon</span>
            <span className="text-gold-500">Kart</span>
          </span>
        </NavLink>

        <div className="hidden items-center gap-7 lg:flex">
          <NavLink to="/solutions" className={linkClass}>
            Solutions
          </NavLink>
          <NavLink to="/how-it-works" className={linkClass}>
            How It Works
          </NavLink>
          <NavLink to="/compliance" className={linkClass}>
            Compliance
          </NavLink>
          <NavLink to="/pricing" className={linkClass}>
            Pricing
          </NavLink>
          <NavLink to="/resources" className={linkClass}>
            Resources
          </NavLink>
        </div>

        <div className="hidden lg:block">
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-gold-300 via-gold-500 to-gold-300 px-6 py-2.5 text-sm font-semibold text-navy-950 shadow-md transition duration-300 hover:brightness-110 hover:scale-105 active:scale-100"
          >
            Request Demo
          </button>
        </div>

        <button
          type="button"
          className="flex items-center rounded-full border border-slate-300 p-2 text-slate-700 lg:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-6 pb-6 pt-4 lg:hidden">
          <div className="flex flex-col gap-4 text-sm">
            <NavLink to="/solutions" className="text-slate-700">
              Solutions
            </NavLink>
            <NavLink to="/how-it-works" className="text-slate-700">
              How It Works
            </NavLink>
            <NavLink to="/compliance" className="text-slate-700">
              Compliance
            </NavLink>
            <NavLink to="/pricing" className="text-slate-700">
              Pricing
            </NavLink>
            <NavLink to="/resources" className="text-slate-700">
              Resources
            </NavLink>
            <button
              type="button"
              className="w-full rounded-full bg-gradient-to-r from-gold-300 via-gold-500 to-gold-300 px-6 py-2.5 text-sm font-semibold text-navy-950 shadow-md"
            >
              Request Demo
            </button>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
