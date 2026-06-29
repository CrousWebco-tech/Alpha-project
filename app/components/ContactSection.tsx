'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react'
import { FaWhatsapp, FaFacebookF } from 'react-icons/fa'
import { siteConfig, whatsappUrl } from '../../lib/site.config'
import { submitQuoteRequest } from '../../lib/supabase'

export default function ContactSection() {
  const { contact, social } = siteConfig
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    message: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const composedMessage = () =>
    `Hi Alpha Projects,%0A%0AName: ${formData.name}%0APhone: ${formData.phone}%0AService: ${
      formData.service || 'General enquiry'
    }%0A%0A${formData.message}`

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Best-effort: save the lead to the admin inbox if Supabase is configured.
    // This never blocks the WhatsApp hand-off, even if it fails or isn't set up.
    void submitQuoteRequest({
      name: formData.name,
      phone: formData.phone,
      service: formData.service || 'General enquiry',
      message: formData.message,
    }).catch(() => {})
    const url = `https://wa.me/${contact.whatsapp}?text=${composedMessage()}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const contactInfo = [
    {
      icon: Phone,
      label: 'Call Us',
      value: contact.phone,
      href: `tel:${contact.phone.replace(/\s/g, '')}`,
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: contact.whatsappDisplay,
      href: whatsappUrl(),
    },
    {
      icon: Mail,
      label: 'Email',
      value: contact.email,
      href: `mailto:${contact.email}`,
    },
    {
      icon: MapPin,
      label: 'Area',
      value: contact.address,
      href: '#',
    },
  ]

  const services = siteConfig.services.map((s) => s.title)

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden bg-alpha-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16 space-y-4"
        >
          <span className="section-label">Get In Touch</span>
          <h2 className="display-bold text-4xl md:text-5xl lg:text-6xl text-alpha-white">
            Request your <span className="accent-green">free quote</span>
          </h2>
          <p className="text-lg text-alpha-steel max-w-2xl mx-auto">
            Tell us about your project and we&apos;ll get straight back to you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left - contact details */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {contactInfo.map((info, index) => {
              const Icon = info.icon
              const external = info.label === 'WhatsApp'
              return (
                <a
                  key={index}
                  href={info.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="flex items-start gap-4 p-4 card-alpha group"
                >
                  <div className="grid place-items-center h-12 w-12 rounded-lg bg-alpha-green/15 border border-alpha-green/30 group-hover:bg-alpha-green transition-colors">
                    <Icon className="w-6 h-6 text-alpha-green group-hover:text-alpha-ink transition-colors" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-alpha-steel-dark">
                      {info.label}
                    </p>
                    <p className="font-semibold text-alpha-white group-hover:text-alpha-green transition-colors">
                      {info.value}
                    </p>
                  </div>
                </a>
              )
            })}

            {/* Facebook */}
            <a
              href={social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 card-alpha group"
            >
              <div className="grid place-items-center h-12 w-12 rounded-lg bg-alpha-green/15 border border-alpha-green/30 group-hover:bg-alpha-green transition-colors">
                <FaFacebookF className="w-5 h-5 text-alpha-green group-hover:text-alpha-ink transition-colors" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-alpha-steel-dark">
                  Find us on Facebook
                </p>
                <p className="font-semibold text-alpha-white group-hover:text-alpha-green transition-colors">
                  Alpha Projects
                </p>
              </div>
            </a>
          </motion.div>

          {/* Right - form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="card-alpha p-8 md:p-10"
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-alpha-white mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-alpha-navy border border-alpha-line rounded-lg text-alpha-white placeholder:text-alpha-steel-dark focus:outline-none focus:border-alpha-green transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-alpha-white mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-alpha-navy border border-alpha-line rounded-lg text-alpha-white placeholder:text-alpha-steel-dark focus:outline-none focus:border-alpha-green transition-colors"
                  placeholder="0XX XXX XXXX"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-alpha-white mb-2">
                  Service Needed
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-alpha-navy border border-alpha-line rounded-lg text-alpha-white focus:outline-none focus:border-alpha-green transition-colors"
                >
                  <option value="">Select a service</option>
                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-alpha-white mb-2">
                  Project Details
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-alpha-navy border border-alpha-line rounded-lg text-alpha-white placeholder:text-alpha-steel-dark focus:outline-none focus:border-alpha-green transition-colors resize-none"
                  placeholder="Tell us about the work you need done..."
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-green w-full"
              >
                <FaWhatsapp className="w-5 h-5" />
                Send via WhatsApp
              </motion.button>

              <p className="text-center text-sm text-alpha-steel-dark">
                This opens WhatsApp with your details ready to send.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
