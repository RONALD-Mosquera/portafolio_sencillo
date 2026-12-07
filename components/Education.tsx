'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { GraduationCap, BookOpen, Languages, Award } from 'lucide-react';
import { education } from '@/lib/content';

export default function Education() {
  const { highlight, degrees, practical, languages } = education;

  return (
    <section id="formacion" className="scroll-mt-20 py-20 px-4 md:px-8 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold mb-10 flex items-center gap-2 text-[var(--accent)]">
          <GraduationCap className="w-8 h-8" /> Formación e idiomas
        </h2>

        {/* Destacado: Máster */}
        <Card className="bg-gradient-to-br from-[var(--accent)]/10 to-white/5 border-[var(--accent)]/30 mb-6">
          <CardContent className="pt-6 flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
            <div className="p-4 rounded-2xl bg-black/30 border border-white/10 text-[var(--accent)] self-start">
              <Award className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white">{highlight.title}</h3>
              <p className="text-[var(--accent)] font-medium">
                {highlight.institution} · {highlight.period}
              </p>
              <p className="text-gray-300 mt-2">{highlight.text}</p>
            </div>
            <div className="text-center md:text-right">
              <p className="text-4xl font-black text-white">{highlight.grade}</p>
              <p className="text-xs uppercase tracking-wider text-gray-400">Nota final</p>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          {degrees.map((d) => (
            <Card key={d.title} className="bg-white/5 border-white/10">
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold text-white">{d.title}</h3>
                <p className="text-[var(--accent)] text-sm font-medium">
                  {d.institution}
                  {d.period && ` · ${d.period}`}
                </p>
                <p className="text-gray-300 mt-2 text-sm">{d.text}</p>
              </CardContent>
            </Card>
          ))}

          <Card className="bg-white/5 border-white/10">
            <CardContent className="pt-6">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2 mb-3">
                <BookOpen className="w-5 h-5 text-[var(--accent)]" /> Formación práctica
              </h3>
              <ul className="space-y-2 text-sm text-gray-300 list-disc list-outside pl-5">
                {practical.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10">
            <CardContent className="pt-6">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2 mb-3">
                <Languages className="w-5 h-5 text-[var(--accent)]" /> Idiomas
              </h3>
              <ul className="space-y-3 text-sm text-gray-300">
                {languages.map((l) => (
                  <li key={l.name}>
                    <span className="font-semibold text-white">{l.name}</span>
                    <span className="block text-gray-400">{l.level}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </section>
  );
}
