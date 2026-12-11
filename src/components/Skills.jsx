
import {
  Code2,
  Database,
  Server,
  Wrench,
  Sparkles
} from 'lucide-react'

import { motion } from 'framer-motion'

const skillGroups = [
  {
    title: 'Frontend',
    subtitle: 'Interface utilisateur',
    icon: Code2,
    color: 'text-violet-400',
    background: 'bg-violet-500/10',
    border: 'hover:border-violet-500/60',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS']
  },
  {
    title: 'Backend',
    subtitle: 'Logique et développement',
    icon: Server,
    color: 'text-blue-400',
    background: 'bg-blue-500/10',
    border: 'hover:border-blue-500/60',
    skills: ['PHP', 'Laravel', 'Node.js', 'API REST']
  },
  {
    title: 'Bases de données',
    subtitle: 'Gestion des données',
    icon: Database,
    color: 'text-emerald-400',
    background: 'bg-emerald-500/10',
    border: 'hover:border-emerald-500/60',
    skills: ['MySQL', 'MongoDB']
  },
  {
    title: 'Outils',
    subtitle: 'Environnement de travail',
    icon: Wrench,
    color: 'text-orange-400',
    background: 'bg-orange-500/10',
    border: 'hover:border-orange-500/60',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman']
  }
]

function Skills() {
  return (
    <section
      id="competences"
      className="relative bg-[#080D1B] py-24 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* DECORATIONS */}
      <div className="absolute top-10 left-0 w-72 h-72 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="absolute bottom-0 right-0 w-72 h-72 bg-violet-600/10 rounded-full blur-[120px] pointer-events-none" />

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
            Mon savoir-faire
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Mes <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-blue-400">compétences</span>
          </h2>

          <div className="w-20 h-1 bg-gradient-to-r from-violet-500 to-blue-500 mx-auto mt-6 rounded-full" />

          <p className="text-slate-400 mt-6 max-w-2xl mx-auto leading-7">
            Les technologies et outils que j'utilise pour concevoir,
            développer et améliorer des applications web modernes.
          </p>
        </motion.div>

        {/* CARTES DE COMPETENCES */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {skillGroups.map((group, index) => {
            const Icon = group.icon

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12
                }}
                whileHover={{ y: -8 }}
                className={`group bg-[#111A2E] border border-slate-700/70 rounded-2xl p-6 sm:p-7 transition duration-300 ${group.border}`}
              >
                {/* ICONE */}
                <motion.div
                  whileHover={{ rotate: 8, scale: 1.08 }}
                  transition={{ duration: 0.25 }}
                  className={`w-14 h-14 ${group.background} rounded-xl flex items-center justify-center mb-6`}
                >
                  <Icon className={group.color} size={28} />
                </motion.div>

                {/* TITRE */}
                <h3 className="text-white text-xl font-bold mb-1">
                  {group.title}
                </h3>

                <p className="text-slate-500 text-xs mb-6">
                  {group.subtitle}
                </p>

                {/* SEPARATEUR */}
                <div className="w-full h-px bg-slate-700/70 mb-6" />

                {/* TECHNOLOGIES */}
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.3,
                        delay: index * 0.1 + skillIndex * 0.06
                      }}
                      whileHover={{ y: -3 }}
                      className="bg-[#1A2740] text-slate-300 text-xs sm:text-sm px-3 py-2 rounded-lg border border-slate-700/80 hover:border-violet-400/60 hover:text-white transition duration-300"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )
          })}

        </div>

        {/* MESSAGE FINAL */}
        <motion.div
          className="mt-14 text-center"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-slate-400 text-sm sm:text-base">
            Toujours en apprentissage,
            <span className="text-violet-400 font-semibold"> toujours en évolution.</span>
          </p>
        </motion.div>

      </div>
    </section>
  )
}

export default Skills
