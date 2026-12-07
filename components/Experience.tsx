'use client';

import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Briefcase } from 'lucide-react';
import { experience } from '@/lib/content';

export default function Experience() {
  return (
    <section id="experiencia" className="scroll-mt-20 py-20 px-4 md:px-8 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold mb-10 flex items-center gap-2 text-[var(--accent)]">
          <Briefcase className="w-8 h-8" /> Experiencia
        </h2>

        <ol className="relative border-l border-white/10 ml-3 space-y-6">
          {experience.map((item, index) => (
            <motion.li
              key={item.role}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="pl-6 md:pl-8 relative"
            >
              <span
                className={`absolute -left-[7px] top-8 w-3.5 h-3.5 rounded-full border-2 border-[var(--background)] ${
                  item.current ? 'bg-emerald-400' : 'bg-[var(--accent)]'
                }`}
              />
              <Card className="bg-white/5 border-white/10 hover:bg-white/10 transition-colors">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2">
                    <div>
                      <CardTitle className="text-xl text-white">{item.role}</CardTitle>
                      <p className="text-[var(--accent)] font-medium">{item.company}</p>
                      <p className="text-sm text-gray-500">{item.place}</p>
                    </div>
                    <span className="text-sm text-gray-300 bg-white/5 px-3 py-1 rounded-full whitespace-nowrap self-start">
                      {item.period}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc list-outside pl-5 space-y-2 text-gray-300">
                    {item.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.li>
          ))}
        </ol>
      </motion.div>
    </section>
  );
}
