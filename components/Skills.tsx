'use client';

import { motion } from 'framer-motion';
import { Cpu, Code2, ShieldCheck, Network, Globe } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { stack } from '@/lib/content';

const icons = {
  ia: Cpu,
  programacion: Code2,
  linux: ShieldCheck,
  redes: Network,
  web: Globe,
} as const;

export default function Skills() {
  return (
    <section
      id="stack"
      className="scroll-mt-20 py-20 px-4 md:px-8 max-w-6xl mx-auto bg-black/20 rounded-3xl my-10 backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold mb-10 flex items-center gap-2 text-[var(--accent)]">
          <Cpu className="w-8 h-8" /> Stack tecnológico
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stack.map((block, index) => {
            const Icon = icons[block.id];
            return (
              <motion.div
                key={block.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <Card className="bg-white/5 border-white/10 h-full hover:border-[var(--accent)]/30 transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-lg text-white font-semibold flex items-center gap-2">
                      <Icon className="w-5 h-5 text-[var(--accent)]" /> {block.category}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-gray-300">
                      {block.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-2 w-1 h-1 rounded-full bg-[var(--accent)] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
