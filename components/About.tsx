'use client';

import { motion } from 'framer-motion';
import { User, Network, Server, Bot } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { about } from '@/lib/content';

const pillarIcons = [Network, Server, Bot];

export default function About() {
  return (
    <section id="sobre-mi" className="scroll-mt-20 py-20 px-4 md:px-8 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold mb-10 flex items-center gap-2 text-[var(--accent)]">
          <User className="w-8 h-8" /> Sobre mí
        </h2>

        <div className="grid lg:grid-cols-[3fr_2fr] gap-8">
          <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="grid gap-4">
            {about.pillars.map((pillar, i) => {
              const Icon = pillarIcons[i];
              return (
                <Card key={pillar.label} className="bg-white/5 border-white/10">
                  <CardContent className="pt-6 flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-black/30 border border-white/10 text-[var(--accent)]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">{pillar.label}</p>
                      <p className="text-sm text-gray-400">{pillar.detail}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
