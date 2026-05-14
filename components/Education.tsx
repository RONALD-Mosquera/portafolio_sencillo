'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { GraduationCap, BookOpen } from 'lucide-react';

const educacion = [
  "Máster en Ciberseguridad – Udemy / Formación Continua (2023-2025)",
  "Estudios en Ingeniería Electrónica (Fundamentos de Hardware y Redes) – UNEXPO",
  "Licenciatura en Música – Educación Superior (2011-2015)",
  "Bachiller (2001-2006)"
];

const formacion = [
  "Certificación CompTIA Security+: Ciberseguridad y arquitectura de red segura (En curso, 2025)",
  "Arquitectura Cloud & DevOps (Platzi): Python avanzado, despliegue CI/CD y liderazgo técnico",
  "Cloud Computing & Móvil (Google Activate): AWS Cloud y Desarrollo de Aplicaciones Android",
  "Certificaciones de Infraestructura IT: Operaciones FTTH, TCP/IP y PRL"
];

export default function Education() {
  return (
    <section className="py-20 px-4 md:px-8 max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-10">
        
        {/* Educacion */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-2 text-[var(--accent)]">
            <GraduationCap className="w-8 h-8" /> Educación
          </h2>
          <Card className="bg-white/5 border-white/10 h-full">
            <CardContent className="pt-6">
              <ul className="space-y-4">
                {educacion.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-300">
                    <span className="text-[var(--accent)] mt-1">🔹</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>

        {/* Formacion Complementaria */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-2 text-[var(--accent)]">
            <BookOpen className="w-8 h-8" /> Formación Complementaria
          </h2>
          <Card className="bg-white/5 border-white/10 h-full">
            <CardContent className="pt-6">
              <ul className="space-y-4">
                {formacion.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-300">
                    <span className="text-[var(--accent)] mt-1">🔹</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>

      </div>
    </section>
  );
}
