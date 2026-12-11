
import {
  ArrowRight,
  Code2,
  CheckCircle2,
  Download,
  Sparkles
} from 'lucide-react'

import { motion } from 'framer-motion'

function Hero() {
  return (
    <section
      id="accueil"
      className="relative min-h-screen bg-[#080D1B] px-5 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-24 overflow-hidden scroll-mt-24"
    >
      {/* DECORATIONS */}
      <div className="absolute top-20 -left-40 w-96 h-96 bg-violet-600/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="absolute bottom-10 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* CONTENU PRINCIPAL */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

        {/* PRESENTATION */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="min-w-0 w-full"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-400/20 text-violet-300 text-xs sm:text-sm font-semibold mb-6">
            <Sparkles size={16} />
            Bienvenue sur mon portfolio
          </div>

          <p className="text-slate-300 font-medium mb-3">
            Bonjour, je suis
          </p>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[clamp(2rem,8vw,4.5rem)] font-extrabold text-white leading-[1.12] tracking-tight mb-6 break-words"
          >
            DONGMO ZAFACK
            <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-purple-400 to-blue-400">
              DOMELIEN
            </span>
          </motion.h1>

          <h2 className="text-xl sm:text-2xl text-slate-200 font-semibold mb-5">
            Développeur Web
            <span className="text-violet-400"> Full Stack</span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg leading-8 mb-8 max-w-xl">
            Je conçois et développe des applications web modernes,
            performantes et intuitives. Passionné par la technologie,
            je transforme les idées en solutions digitales concrètes
            qui répondent aux besoins des utilisateurs.
          </p>

          {/* BOUTONS */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-9">
            <motion.a
              href="#projets"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto inline-flex justify-center items-center gap-3 bg-gradient-to-r from-violet-600 to-blue-600 text-white px-6 py-4 rounded-xl font-bold shadow-lg shadow-violet-900/30 transition"
            >
              Voir mes projets
              <ArrowRight size={20} />
            </motion.a>

            <motion.a
              href="/cv/CV-DONGMO-ZAFACK-DOMELIEN.pdf"
              download="CV-DONGMO-ZAFACK-DOMELIEN.pdf"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto inline-flex justify-center items-center gap-3 bg-slate-800 border border-slate-600 text-white px-6 py-4 rounded-xl font-semibold transition"
            >
              Télécharger mon CV
              <Download size={20} />
            </motion.a>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="text-slate-200 hover:text-violet-400 font-semibold transition"
            >
              GitHub
            </a>

            <span className="hidden sm:block h-5 w-px bg-slate-700" />

            <span className="text-slate-300">
              Passionné par la création digitale
            </span>
          </div>
        </motion.div>

        {/* PANNEAU DE CODE */}
        <motion.div
          initial={{ opacity: 0, x: 30, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative w-full max-w-xl mx-auto min-w-0"
        >
          <div className="absolute inset-0 bg-violet-600/20 blur-[100px] rounded-full pointer-events-none" />

          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            className="relative bg-[#111A2E] border border-slate-700/80 rounded-2xl overflow-hidden shadow-2xl shadow-violet-950/40"
          >
            {/* BARRE DU PANNEAU */}
            <div className="flex items-center justify-between px-4 sm:px-5 py-4 border-b border-slate-700/80 bg-slate-900/50">
              <div className="flex gap-2">
                <span className="w-3 h-3 rounded-full bg-red-400" />
                <span className="w-3 h-3 rounded-full bg-yellow-400" />
                <span className="w-3 h-3 rounded-full bg-green-400" />
              </div>

              <span className="text-slate-300 text-xs sm:text-sm">
                developer.jsx
              </span>

              <Code2 className="text-violet-400" size={20} />
            </div>

            {/* CODE */}
            <div className="p-4 sm:p-8 font-mono text-[11px] sm:text-sm leading-7 sm:leading-8 overflow-x-auto">
              <p className="text-slate-500">
                // Mon profil développeur
              </p>

              <p className="text-purple-400">
                const developer = {'{'}
              </p>

              <p className="pl-4 sm:pl-6 text-slate-200">
                name: <span className="text-emerald-400">'Domelien'</span>,
              </p>

              <p className="pl-4 sm:pl-6 text-slate-200">
                role: <span className="text-emerald-400">'Full Stack Developer'</span>,
              </p>

              <p className="pl-4 sm:pl-6 text-slate-200">
                frontend: <span className="text-emerald-400">'React'</span>,
              </p>

              <p className="pl-4 sm:pl-6 text-slate-200">
                backend: <span className="text-emerald-400">'Laravel'</span>,
              </p>

              <p className="pl-4 sm:pl-6 text-slate-200">
                database: <span className="text-emerald-400">'MySQL'</span>,
              </p>

              <p className="pl-4 sm:pl-6 text-slate-200">
                passion: <span className="text-emerald-400">'Creating solutions'</span>
              </p>

              <p className="text-purple-400">
                {'}'}
              </p>

              <div className="mt-6 p-4 rounded-xl bg-[#18243A] border border-slate-700/80">
                <div className="flex items-center gap-2 text-emerald-400 mb-2 font-semibold">
                  <CheckCircle2 size={18} />
                  System ready
                </div>

                <p className="text-slate-300 text-xs">
                  Building the future, one line of code at a time.
                </p>
              </div>
            </div>
          </motion.div>

          {/* BADGE */}
          <div className="relative sm:absolute sm:-bottom-5 sm:-left-5 mt-4 sm:mt-0 inline-block bg-[#18243A] border border-violet-400/30 rounded-xl px-5 py-3 shadow-xl">
            <p className="text-violet-300 text-sm font-bold">
              Full Stack Developer
            </p>

            <p className="text-slate-300 text-xs mt-1">
              React · Laravel · MySQL
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
