
import {
  Code2,
  GraduationCap,
  BriefcaseBusiness,
  ArrowUpRight,
  Target,
  Lightbulb
} from 'lucide-react'

import { motion } from 'framer-motion'

const cards = [
  {
    icon: Code2,
    title: 'Développement web',
    description:
      "Conception d'applications web modernes, responsives et performantes, adaptées aux besoins réels des utilisateurs.",
    color: 'text-violet-400',
    background: 'bg-violet-500/10',
    border: 'hover:border-violet-500/60'
  },
  {
    icon: GraduationCap,
    title: 'Formation continue',
    description:
      "Apprentissage permanent, veille technologique et amélioration de mes compétences pour évoluer dans le numérique.",
    color: 'text-blue-400',
    background: 'bg-blue-500/10',
    border: 'hover:border-blue-500/60'
  },
  {
    icon: BriefcaseBusiness,
    title: 'Expérience professionnelle',
    description:
      "Réalisation de projets concrets avec React, Laravel, PHP, MySQL et d'autres technologies du développement web.",
    color: 'text-emerald-400',
    background: 'bg-emerald-500/10',
    border: 'hover:border-emerald-500/60'
  }
]

function About() {
  return (
    <section
      id="apropos"
      className="relative bg-[#0D1528] py-24 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* DECORATIONS */}
      <div className="absolute top-20 right-0 w-72 h-72 bg-violet-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">

        {/* TITRE */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-violet-400 font-semibold uppercase tracking-[0.2em] text-xs sm:text-sm mb-4">
            Découvrez mon parcours
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            À propos de <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-blue-400">moi</span>
          </h2>

          <div className="w-20 h-1 bg-gradient-to-r from-violet-500 to-blue-500 mx-auto mt-6 rounded-full" />

          <p className="text-slate-400 max-w-2xl mx-auto mt-6 leading-7">
            Découvrez mon parcours, ma passion pour le développement web
            et ma volonté de créer des solutions numériques utiles.
          </p>
        </motion.div>

        {/* CONTENU */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* PRESENTATION */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 text-violet-300 bg-violet-500/10 border border-violet-400/20 rounded-full px-4 py-2 text-sm font-medium mb-6">
              <Lightbulb size={16} />
              Qui suis-je ?
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug mb-7">
              Je transforme les idées en
              <span className="text-violet-400"> solutions digitales.</span>
            </h3>

            <p className="text-slate-300 leading-8 mb-5">
              Je suis <span className="text-white font-semibold">DONGMO ZAFACK DOMELIEN</span>,
              développeur Web Full Stack. Je conçois et développe des
              applications web modernes en utilisant des technologies
              adaptées aux besoins des utilisateurs.
            </p>

            <p className="text-slate-400 leading-8 mb-5">
              J'aime transformer des idées en projets concrets,
              résoudre des problèmes techniques et apprendre
              continuellement de nouvelles technologies.
            </p>

            <p className="text-slate-400 leading-8 mb-8">
              Mon objectif est de créer des solutions digitales utiles,
              performantes et faciles à utiliser, tout en continuant
              à développer mes compétences professionnelles.
            </p>

            {/* OBJECTIF */}
            <div className="flex gap-4 p-5 rounded-2xl bg-[#111D33] border border-slate-700/70 mb-8">
              <div className="w-11 h-11 shrink-0 flex items-center justify-center rounded-xl bg-violet-500/10">
                <Target className="text-violet-400" size={22} />
              </div>

              <div>
                <h4 className="text-white font-bold mb-1">
                  Mon objectif
                </h4>
                <p className="text-slate-400 text-sm leading-6">
                  Concevoir des expériences web de qualité et apporter
                  des réponses concrètes aux besoins des entreprises.
                </p>
              </div>
            </div>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white px-6 py-4 rounded-xl font-semibold shadow-lg shadow-violet-900/20 transition"
            >
              Discutons de votre projet
              <ArrowUpRight size={19} />
            </motion.a>
          </motion.div>

          {/* CARTES */}
          <div className="grid sm:grid-cols-2 gap-5">
            {cards.map((card, index) => {
              const Icon = card.icon

              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  whileHover={{ y: -7 }}
                  className={`bg-[#111D33] border border-slate-700/70 rounded-2xl p-6 transition duration-300 ${card.border} ${index === 2 ? 'sm:col-span-2' : ''}`}
                >
                  <div className={`w-12 h-12 ${card.background} rounded-xl flex items-center justify-center mb-6`}>
                    <Icon className={card.color} size={25} />
                  </div>

                  <h4 className="text-white font-bold text-lg mb-3">
                    {card.title}
                  </h4>

                  <p className="text-slate-400 text-sm leading-7">
                    {card.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
