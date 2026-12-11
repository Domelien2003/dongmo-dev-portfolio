
import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const links = [
    { name: 'Accueil', href: '#accueil' },
    { name: 'À propos', href: '#apropos' },
    { name: 'Compétences', href: '#competences' },
    { name: 'Projets', href: '#projets' },
    { name: 'Contact', href: '#contact' },
  ]

  const closeMenu = () => setIsOpen(false)

  return (
    <nav className="sticky top-0 left-0 w-full z-50 bg-[#080D1B]/95 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between">

        <a
          href="#accueil"
          onClick={closeMenu}
          className="text-white font-extrabold text-xl sm:text-2xl tracking-tight whitespace-nowrap"
        >
          DONGMO<span className="text-violet-400"> DEV.</span>
        </a>

        <div className="hidden md:flex items-center gap-6 lg:gap-9">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-slate-300 hover:text-violet-400 text-sm font-semibold transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white px-5 py-3 rounded-xl text-sm font-semibold transition duration-300"
        >
          Me contacter
          <ArrowUpRight size={17} />
        </a>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 text-white"
          aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-[#0D1528] border-t border-slate-800"
          >
            <div className="max-w-7xl mx-auto px-5 py-5 flex flex-col gap-2">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={closeMenu}
                  className="text-slate-200 hover:text-violet-300 hover:bg-violet-500/10 px-4 py-3 rounded-lg font-medium transition"
                >
                  {link.name}
                </a>
              ))}

              <a
                href="#contact"
                onClick={closeMenu}
                className="mt-2 flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-blue-600 text-white px-5 py-3 rounded-xl font-semibold"
              >
                Me contacter
                <ArrowUpRight size={18} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar
