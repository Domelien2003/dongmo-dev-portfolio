
import { useState } from 'react'

import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
  Sparkles,
  ArrowUpRight
} from 'lucide-react'

import { motion } from 'framer-motion'

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const body = `
Nom : ${form.name}
Email : ${form.email}

Message :
${form.message}
    `

    const mailtoLink = `mailto:zafackdome@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`

    window.location.href = mailtoLink
  }

  const contactItems = [
    {
      icon: Mail,
      title: 'Adresse email',
      value: 'zafackdome@gmail.com',
      href: 'mailto:zafackdome@gmail.com',
      color: 'violet'
    },
    {
      icon: Phone,
      title: 'Téléphone / WhatsApp',
      value: '+237 691 785 943',
      href: 'https://wa.me/237691785943',
      color: 'green'
    },
    {
      icon: MapPin,
      title: 'Localisation',
      value: 'Douala,Cameroun',
      href: null,
      color: 'blue'
    }
  ]

  const inputClass =
    'w-full bg-[#0B1427] border border-slate-700/70 rounded-xl px-4 py-3.5 text-white placeholder:text-slate-600 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition duration-300'

  return (
    <section
      id="contact"
      className="relative bg-[#080D1B] py-20 sm:py-24 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* DECORATIONS */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-violet-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="absolute bottom-10 right-0 w-72 h-72 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">

        {/* TITRE */}
        <motion.div
          className="text-center mb-14 sm:mb-16"
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 text-violet-300 bg-violet-500/10 border border-violet-400/20 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold mb-5">
            <Sparkles size={15} />
            Restons en contact
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Me{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-blue-400">
              contacter
            </span>
          </h2>

          <div className="w-20 h-1 bg-gradient-to-r from-violet-500 to-blue-500 mx-auto mt-6 rounded-full" />

          <p className="text-slate-400 mt-6 max-w-2xl mx-auto leading-7">
            Vous avez un projet, une opportunité professionnelle ou
            une question ? Je serais ravi d'échanger avec vous.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">

          {/* INFORMATIONS */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-[#111A2E] border border-slate-700/60 rounded-2xl p-6 sm:p-8">

              <h3 className="text-2xl font-bold text-white mb-4">
                Parlons de votre projet !
              </h3>

              <p className="text-slate-400 leading-7 mb-9">
                Je suis disponible pour échanger sur vos projets web,
                vos besoins en développement ou toute opportunité
                de collaboration professionnelle.
              </p>

              <div className="space-y-7">

                {contactItems.map((item, index) => {
                  const Icon = item.icon

                  const colorClasses = {
                    violet: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
                    green: 'bg-green-500/10 text-green-400 border-green-500/20',
                    blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                  }

                  const content = (
                    <div className="flex items-center gap-4">
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className={`w-14 h-14 shrink-0 rounded-xl border flex items-center justify-center ${colorClasses[item.color]}`}
                      >
                        <Icon size={24} />
                      </motion.div>

                      <div className="min-w-0 flex-1">
                        <p className="text-slate-500 text-sm mb-1">
                          {item.title}
                        </p>

                        <p className="text-white font-medium break-all">
                          {item.value}
                        </p>
                      </div>

                      {item.href && (
                        <ArrowUpRight
                          size={18}
                          className="text-slate-500 group-hover:text-violet-400 transition shrink-0"
                        />
                      )}
                    </div>
                  )

                  return (
                    <motion.div
                      key={index}
                      whileHover={{ x: 5 }}
                      className="group"
                    >
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith('http') ? '_blank' : undefined}
                          rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="block"
                        >
                          {content}
                        </a>
                      ) : (
                        content
                      )}
                    </motion.div>
                  )
                })}

              </div>

              {/* WHATSAPP */}
              <motion.a
                href="https://wa.me/237691785943"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="w-full inline-flex items-center justify-center gap-3 mt-10 bg-green-600 hover:bg-green-700 text-white px-6 py-4 rounded-xl font-semibold transition duration-300"
              >
                <MessageCircle size={21} />
                Me contacter sur WhatsApp
                <ArrowUpRight size={18} />
              </motion.a>

            </div>
          </motion.div>

          {/* FORMULAIRE */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="bg-[#111A2E] border border-slate-700/60 rounded-2xl p-6 sm:p-8"
          >

            <div className="mb-8">
              <p className="text-violet-400 text-sm font-semibold uppercase tracking-wider mb-2">
                Écrivez-moi
              </p>

              <h3 className="text-white text-2xl font-bold">
                Envoyez-moi un message
              </h3>

              <p className="text-slate-500 text-sm mt-2">
                Tous les champs sont obligatoires.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* NOM */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-slate-300 text-sm font-medium mb-2"
                >
                  Votre nom
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                  placeholder="Votre nom complet"
                  className={inputClass}
                />
              </div>

              {/* EMAIL */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-slate-300 text-sm font-medium mb-2"
                >
                  Votre adresse email
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                  placeholder="exemple@email.com"
                  className={inputClass}
                />
              </div>

              {/* SUJET */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-slate-300 text-sm font-medium mb-2"
                >
                  Sujet
                </label>

                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  placeholder="Objet de votre message"
                  className={inputClass}
                />
              </div>

              {/* MESSAGE */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-slate-300 text-sm font-medium mb-2"
                >
                  Votre message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Écrivez votre message ici..."
                  className={`${inputClass} resize-none`}
                />
              </div>

              {/* BOUTON */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700 text-white py-4 rounded-xl font-semibold shadow-lg shadow-violet-900/20 transition duration-300"
              >
                Envoyer le message
                <Send size={19} />
              </motion.button>

              <p className="text-slate-500 text-xs text-center leading-6">
                Le formulaire ouvrira votre application de messagerie
                pour préparer l'envoi de votre message.
              </p>

            </form>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

export default Contact
