'use client';

import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Cpu } from 'lucide-react';

const habilidades = [
  {
    categoria: "Backend & Data/IA",
    items: "Python, PostgreSQL, FastAPI/Django, Pandas & Scikit-Learn, Google GenAI",
    nivel: "Experto",
    porcentaje: 95,
    color: "bg-cyan-400"
  },
  {
    categoria: "Cloud & DevOps",
    items: "Docker & Orquestación, Despliegue (Railway/Vercel), AWS/GCP, Linux/Bash Scripting",
    nivel: "Avanzado",
    porcentaje: 90,
    color: "bg-blue-500"
  },
  {
    categoria: "Frontend & UI",
    items: "JavaScript/TypeScript, React & Next.js, Diseño UI (Figma/Tailwind)",
    nivel: "Avanzado",
    porcentaje: 85,
    color: "bg-purple-500"
  },
  {
    categoria: "Infraestructura & Redes",
    items: "Arquitectura TCP/IP, Seguridad & Firewalls, Despliegue GPON/FTTH",
    nivel: "Intermedio-Alto",
    porcentaje: 80,
    color: "bg-green-600"
  }
];

export default function Skills() {
  return (
    <section className="py-20 px-4 md:px-8 max-w-6xl mx-auto bg-black/20 rounded-3xl my-10 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold mb-10 flex items-center gap-2 text-[var(--accent)]">
          <Cpu className="w-8 h-8" /> Skills & Expertise
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {habilidades.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="bg-white/5 border-white/10 h-full hover:border-[var(--accent)]/30 transition-all duration-300">
                <CardHeader>
                  <div className="flex justify-between items-center mb-2">
                    <CardTitle className="text-lg text-white font-semibold">{skill.categoria}</CardTitle>
                    <span className="text-xs uppercase tracking-wider text-gray-400 font-medium bg-white/5 px-2 py-1 rounded">
                      {skill.nivel}
                    </span>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed">{skill.items}</p>
                </CardHeader>
                <CardContent>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full ${skill.color} shadow-[0_0_10px_rgba(34,211,238,0.3)]`}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.porcentaje}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
