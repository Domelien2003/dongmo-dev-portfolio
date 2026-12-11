
import {
  ExternalLink,
  ShoppingBag,
  Package,
  Scale,
  ArrowUpRight,
  Sparkles
} from 'lucide-react'

import { motion } from 'framer-motion'

const projects = [
  {
    title: 'LevelShop',
    subtitle: 'Boutique E-commerce',
    category: 'E-commerce',
    description:
      "Conception et développement d'une plateforme e-commerce moderne permettant aux clients de consulter les produits, créer un compte, gérer leur panier et passer des commandes. Le projet dispose également d'un espace d'administration pour gérer les produits, les catégories, les commandes et les clients.",
    technologies: [
      'React.js',
      'Laravel',
      'PHP',
      'MySQL',
      'Tailwind CSS'
    ],
    icon: ShoppingBag,
    status: 'Projet réalisé',
    github: '',
    demo: '',
    accent: 'from-violet-600/30 to-blue-600/20',
    iconColor: 'text-violet-400'
  },
  {
    title: 'Gestion de colis',
    subtitle: 'La Forme Global Inter',
    category: 'Logistique',
    description:
      "Conception et développement d'une plateforme web de gestion des colis pour La Forme Global Inter. Le système permet de gérer les informations des clients, les colis et les opérations liées au suivi et à la gestion des livraisons.",
    technologies: [
      'Laravel',
      'PHP',
      'MySQL',
      'JavaScript',
      'HTML',
      'CSS'
    ],
    icon: Package,
    status: 'En ligne',
    github: '',
    demo: 'https://laformeglobalinter.com',
    accent: 'from-blue-600/30 to-cyan-600/20',
    iconColor: 'text-blue-400'
  },
  {
    title: 'LexiClair',
    subtitle: 'Assistant juridique',
    category: 'LegalTech',
    description:
      "Développement d'une plateforme web LegalTech destinée à faciliter l'accès à l'information juridique pour les particuliers et les entreprises au Cameroun. Le projet intègre un système d'authentification, un espace utilisateur sécurisé et une gestion des abonnements.",
    technologies: [
      'JavaScript',
      'Firebase',
      'Firestore',
      'Authentication',
      'Netlify'
    ],
    icon: Scale,
    status: 'En ligne',
    github: '',
    demo: 'https://lexiclaire.netlify.app',
    accent: 'from-emerald-600/30 to-teal-600/20',
    iconColor: 'text-emerald-400'
  }
]

function Projects() {
  return (
    <section
      id="projets"
      className="relative bg-[#0D1528] py-24 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* DECORATIONS */}
      <div className="absolute top-20 left-0 w-80 h-80 bg-violet-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">

        {/* TITRE */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 text-violet-300 bg-violet-500/10 border border-violet-400/20 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold mb-5">
            <Sparkles size={15} />
            Mes réalisations
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Mes{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-blue-400">
              projets
            </span>
          </h2>

          <div className="w-20 h-1 bg-gradient-to-r from-violet-500 to-blue-500 mx-auto mt-6 rounded-full" />

          <p className="text-slate-400 mt-6 max-w-2xl mx-auto leading-7">
            Découvrez quelques applications et solutions web que
            j'ai conçues et développées pour répondre à des besoins concrets.
          </p>
        </motion.div>

        {/* CARTES DES PROJETS */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-7">

          {projects.map((project, index) => {
            const Icon = project.icon

            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.15
                }}
                whileHover={{ y: -8 }}
                className="group bg-[#111A2E] border border-slate-700/70 rounded-2xl overflow-hidden hover:border-violet-500/60 transition duration-300 flex flex-col"
              >

                {/* VISUEL */}
                <div
                  className={`h-52 bg-gradient-to-br ${project.accent} flex items-center justify-center relative overflow-hidden`}
                >
                  <div className="absolute inset-0 bg-[#080D1B]/20" />

                  <div className="absolute w-48 h-48 rounded-full border border-white/5" />
                  <div className="absolute w-36 h-36 rounded-full border border-white/5" />

                  <motion.div
                    whileHover={{ scale: 1.12, rotate: 5 }}
                    transition={{
                      type: 'spring',
                      stiffness: 300
                    }}
                    className="relative w-24 h-24 rounded-2xl bg-[#111A2E]/90 border border-white/10 flex items-center justify-center shadow-2xl"
                  >
                    <Icon size={45} className={project.iconColor} />
                  </motion.div>

                  {/* STATUT */}
                  <span
                    className={`absolute top-5 right-5 px-3 py-1.5 rounded-full text-xs font-semibold border ${
                      project.status === 'En ligne'
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                        : 'bg-violet-500/10 text-violet-300 border-violet-500/20'
                    }`}
                  >
                    {project.status}
                  </span>

                  {/* CATEGORIE */}
                  <span className="absolute bottom-5 left-5 text-white/80 text-xs font-bold uppercase tracking-widest">
                    {project.category}
                  </span>
                </div>

                {/* INFORMATIONS */}
                <div className="p-6 sm:p-7 flex flex-col flex-1">

                  <div className="mb-5">
                    <p className="text-violet-400 text-xs font-semibold uppercase tracking-wider mb-2">
                      {project.subtitle}
                    </p>

                    <h3 className="text-white text-xl sm:text-2xl font-bold group-hover:text-violet-400 transition duration-300">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-slate-400 text-sm leading-7 mb-7 flex-1">
                    {project.description}
                  </p>

                  {/* TECHNOLOGIES */}
                  <div className="mb-7">
                    <p className="text-slate-500 text-xs uppercase tracking-wider font-semibold mb-3">
                      Technologies utilisées
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="bg-[#1A2740] text-violet-300 text-xs px-3 py-2 rounded-lg border border-slate-700/70"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* LIENS */}
                  <div className="flex flex-wrap items-center gap-4 border-t border-slate-700/70 pt-5 mt-auto">

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-slate-300 hover:text-violet-400 transition text-sm font-semibold"
                      >
                        <ExternalLink size={17} />
                        GitHub
                      </a>
                    )}

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-violet-300 hover:text-white transition text-sm font-semibold"
                      >
                        Visiter le projet
                        <ExternalLink size={17} />
                      </a>
                    )}

                    {!project.github && !project.demo && (
                      <span className="text-slate-500 text-sm">
                        Projet disponible sur demande
                      </span>
                    )}

                    {project.demo && (
                      <ArrowUpRight
                        size={18}
                        className="ml-auto text-slate-500 group-hover:text-violet-400 transition"
                      />
                    )}

                  </div>
                </div>
              </motion.article>
            )
          })}

        </div>

        {/* MESSAGE FINAL */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-slate-400 leading-7">
            Chaque projet est une nouvelle occasion d'apprendre,
            d'innover et de créer des solutions utiles.
          </p>
        </motion.div>

      </div>
    </section>
  )
}

export default Projects
