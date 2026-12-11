
import {
  ArrowUp,
  Mail,
  Phone,
  MapPin,
  Code2,
  ArrowUpRight
} from 'lucide-react'

import { motion } from 'framer-motion'

function Footer() {
  const navigation = [
    { label: 'Accueil', href: '#accueil' },
    { label: 'À propos', href: '#apropos' },
    { label: 'Compétences', href: '#competences' },
    { label: 'Projets', href: '#projets' },
    { label: 'Contact', href: '#contact' }
  ]

  return (
    <footer className="relative bg-[#0D1528] border-t border-slate-800/80 px-5 sm:px-8 lg:px-12 pt-16 pb-8 overflow-hidden">

      {/* DECORATIONS */}
      <div className="absolute top-0 left-1/4 w-72 h-40 bg-violet-600/10 blur-[100px] pointer-events-none" />

      <div className="absolute bottom-0 right-0 w-72 h-40 bg-blue-600/10 blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">

        {/* CONTENU PRINCIPAL */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16 mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >

          {/* IDENTITE */}
          <div>
            <motion.a
              href="#accueil"
              whileHover={{ scale: 1.04 }}
              className="inline-flex items-center gap-2 text-white font-extrabold text-2xl tracking-wide"
            >
              <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center shadow-lg shadow-violet-900/30">
                <Code2 size={22} className="text-white" />
              </span>

              <span>
                DONGMO<span className="text-violet-400"> DEV.</span>
              </span>
            </motion.a>

            <p className="text-slate-400 leading-7 mt-6 max-w-sm text-sm sm:text-base">
              Développeur Web Full Stack passionné par la création
              d'applications web modernes, performantes et de solutions
              digitales adaptées aux besoins réels.
            </p>

            <p className="text-violet-300 text-sm font-medium mt-5">
              Transformer les idées en solutions numériques.
            </p>
          </div>

          {/* NAVIGATION */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">
              Navigation
            </h3>

            <ul className="space-y-4">
              {navigation.map((item, index) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.08
                  }}
                >
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-slate-400 hover:text-violet-400 transition duration-300 text-sm sm:text-base"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-500 opacity-0 group-hover:opacity-100 transition" />
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* COORDONNEES */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">
              Restons en contact
            </h3>

            <div className="space-y-5">

              <motion.a
                href="mailto:zafackdome@gmail.com"
                whileHover={{ x: 5 }}
                className="group flex items-center gap-4 text-slate-400 hover:text-violet-400 transition duration-300"
              >
                <span className="w-11 h-11 shrink-0 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
                  <Mail size={19} className="text-violet-400" />
                </span>

                <span className="min-w-0">
                  <span className="block text-slate-500 text-xs mb-1">
                    Email
                  </span>
                  <span className="text-sm break-all">
                    zafackdome@gmail.com
                  </span>
                </span>

                <ArrowUpRight
                  size={16}
                  className="ml-auto opacity-0 group-hover:opacity-100 transition shrink-0"
                />
              </motion.a>

              <motion.a
                href="https://wa.me/237691785943"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 5 }}
                className="group flex items-center gap-4 text-slate-400 hover:text-green-400 transition duration-300"
              >
                <span className="w-11 h-11 shrink-0 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                  <Phone size={19} className="text-green-400" />
                </span>

                <span>
                  <span className="block text-slate-500 text-xs mb-1">
                    Téléphone / WhatsApp
                  </span>
                  <span className="text-sm">
                    +237 691 785 943
                  </span>
                </span>

                <ArrowUpRight
                  size={16}
                  className="ml-auto opacity-0 group-hover:opacity-100 transition shrink-0"
                />
              </motion.a>

              <div className="flex items-center gap-4 text-slate-400">
                <span className="w-11 h-11 shrink-0 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                  <MapPin size={19} className="text-blue-400" />
                </span>

                <span>
                  <span className="block text-slate-500 text-xs mb-1">
                    Localisation
                  </span>
                  <span className="text-sm">Douala, Cameroun</span>
                </span>
              </div>

            </div>
          </div>

        </motion.div>

        {/* SEPARATEUR */}
        <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />

        {/* BAS DU FOOTER */}
        <motion.div
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >

          <div className="text-center sm:text-left">
            <p className="text-slate-400 text-sm">
              © {new Date().getFullYear()}{' '}
              <span className="text-white font-semibold">
                DONGMO ZAFACK DOMELIEN
              </span>.
            </p>

            <p className="text-slate-600 text-xs mt-2">
              Tous droits réservés.
            </p>
          </div>

          {/* RETOUR EN HAUT */}
          <motion.a
            href="#accueil"
            whileHover={{ y: -5, scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 bg-violet-500/10 border border-violet-500/20 text-violet-300 hover:bg-violet-600 hover:text-white px-5 py-3 rounded-xl transition duration-300 text-sm font-semibold"
          >
            Retour en haut
            <ArrowUp size={18} />
          </motion.a>

        </motion.div>

      </div>
    </footer>
  )
}

export default Footer
