'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, Globe, MapPin, Download, Linkedin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function Contact() {
  return (
    <section className="py-20 px-4 md:px-8 max-w-4xl mx-auto mb-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-4 text-[var(--accent)]">Contacto</h2>
            <p className="text-gray-400">¿Tienes un proyecto en mente? ¡Hablemos!</p>
        </div>

        <Card className="bg-gradient-to-br from-white/10 to-transparent border-white/10 backdrop-blur-md">
            <CardContent className="p-8 md:p-12">
                <div className="grid md:grid-cols-2 gap-8">
                    
                    <div className="space-y-6">
                        <div className="flex items-center gap-4 group">
                            <div className="p-3 rounded-full bg-white/5 group-hover:bg-[var(--accent)] group-hover:text-black transition-colors">
                                <Phone className="w-6 h-6" />
                            </div>
                            <span className="text-lg text-gray-200">+34 642845400</span>
                        </div>
                        <div className="flex items-center gap-4 group">
                            <div className="p-3 rounded-full bg-white/5 group-hover:bg-[var(--accent)] group-hover:text-black transition-colors">
                                <Mail className="w-6 h-6" />
                            </div>
                            <span className="text-lg text-gray-200">info@ronaldmosquera.com</span>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="flex items-center gap-4 group">
                             <div className="p-3 rounded-full bg-white/5 group-hover:bg-[var(--accent)] group-hover:text-black transition-colors">
                                <Globe className="w-6 h-6" />
                            </div>
                            <span className="text-lg text-gray-200">www.ronaldmosquera.com</span>
                        </div>
                        <div className="flex items-center gap-4 group">
                             <div className="p-3 rounded-full bg-white/5 group-hover:bg-[var(--accent)] group-hover:text-black transition-colors">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <span className="text-lg text-gray-200">Valencia, España</span>
                        </div>
                    </div>
                        <a 
                          href="https://www.linkedin.com/in/ronald-it" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-4 group cursor-pointer"
                        >   
                          <div className="p-3 rounded-full bg-white/5 group-hover:bg-[var(--accent)] group-hover:text-black transition-colors">
                              <Linkedin className="w-6 h-6" />
                          </div>
                          <span className="text-lg text-gray-200">LinkedIn</span>
                        </a>
                </div>

                <div className="mt-12 flex flex-col md:flex-row gap-4 justify-center">
                    <a 
                        href="/Ronald_Mosquera_CV_Corporativo.pdf" 
                        download="Ronald_Mosquera_CV.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[var(--accent)] text-black font-bold rounded-xl hover:bg-cyan-300 transition-all shadow-[0_0_20px_rgba(34,211,238,0.2)] transform hover:scale-105 active:scale-95"
                    >
                        <Download className="w-5 h-5" /> Descargar Curriculum Corporativo
                    </a>
                </div>
            </CardContent>
        </Card>

        <footer className="mt-20 text-center text-gray-500 text-sm">
            <p>“No solo resuelvo problemas técnicos, diseño estrategias que hacen que la tecnología trabaje por el negocio, no al revés.”</p>
            <div className="mt-8 border-t border-white/5 pt-8">
                <p>© {new Date().getFullYear()} Ronald Mosquera. Todos los derechos reservados.</p>
            </div>
        </footer>

      </motion.div>
    </section>
  );
}
