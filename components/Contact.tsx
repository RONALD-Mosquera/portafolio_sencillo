'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, Globe, MapPin, Download, Linkedin, Github, CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { site, contact, availability } from '@/lib/content';

const iconBox =
  'p-3 rounded-full bg-white/5 group-hover:bg-[var(--accent)] group-hover:text-black transition-colors shrink-0';

export default function Contact() {
  return (
    <section id="contacto" className="scroll-mt-20 py-20 px-4 md:px-8 max-w-4xl mx-auto mb-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-4 text-[var(--accent)]">Contacto y disponibilidad</h2>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/40 text-emerald-300 text-sm font-medium mb-4">
            <CheckCircle2 className="w-4 h-4" /> {availability.badge}
          </div>
          <p className="text-gray-300 max-w-2xl mx-auto">{availability.summary}</p>
          <p className="text-gray-400 text-sm max-w-2xl mx-auto mt-2">
            Áreas: {availability.roles.join(' · ')}.
          </p>
        </div>

        <Card className="bg-gradient-to-br from-white/10 to-transparent border-white/10 backdrop-blur-md">
          <CardContent className="p-5 sm:p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
              <a href={`mailto:${contact.email}`} className="flex items-center gap-3 sm:gap-4 group min-h-11">
                <div className={iconBox}><Mail className="w-5 h-5 sm:w-6 sm:h-6" /></div>
                <span className="text-base sm:text-lg text-gray-200 break-all">{contact.email}</span>
              </a>
              <a href={contact.phoneHref} className="flex items-center gap-3 sm:gap-4 group min-h-11">
                <div className={iconBox}><Phone className="w-5 h-5 sm:w-6 sm:h-6" /></div>
                <span className="text-base sm:text-lg text-gray-200">{contact.phoneDisplay}</span>
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 sm:gap-4 group min-h-11"
              >
                <div className={iconBox}><Linkedin className="w-5 h-5 sm:w-6 sm:h-6" /></div>
                <span className="text-base sm:text-lg text-gray-200">LinkedIn</span>
              </a>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 sm:gap-4 group min-h-11"
              >
                <div className={iconBox}><Github className="w-5 h-5 sm:w-6 sm:h-6" /></div>
                <span className="text-base sm:text-lg text-gray-200">GitHub</span>
              </a>
              <a href={contact.webHref} className="flex items-center gap-3 sm:gap-4 group min-h-11">
                <div className={iconBox}><Globe className="w-5 h-5 sm:w-6 sm:h-6" /></div>
                <span className="text-base sm:text-lg text-gray-200">{contact.web}</span>
              </a>
              <div className="flex items-center gap-3 sm:gap-4 group min-h-11">
                <div className={iconBox}><MapPin className="w-5 h-5 sm:w-6 sm:h-6" /></div>
                <span className="text-base sm:text-lg text-gray-200">{site.location}</span>
              </div>
            </div>

            <div className="mt-10 flex flex-col md:flex-row gap-4 justify-center">
              <a
                href={site.cvPath}
                download={site.cvDownloadName}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[var(--accent)] text-black font-bold rounded-xl hover:bg-cyan-300 transition-all shadow-[0_0_20px_rgba(34,211,238,0.2)] transform hover:scale-105 active:scale-95"
              >
                <Download className="w-5 h-5" /> Descargar CV
              </a>
            </div>
          </CardContent>
        </Card>

        <footer className="mt-20 text-center text-gray-500 text-sm">
          <div className="border-t border-white/5 pt-8">
            <p>© {new Date().getFullYear()} {site.shortName}. Todos los derechos reservados.</p>
          </div>
        </footer>
      </motion.div>
    </section>
  );
}
