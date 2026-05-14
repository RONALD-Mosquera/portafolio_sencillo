'use client';

import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Briefcase } from 'lucide-react';

const experiencia = [
  {
    empresa: "Celeste Global Ventures",
    rol: "Tech Lead & Data/IA Integrator",
    periodo: "2025 – Actualidad",
    descripcion: [
      "Arquitectura y desarrollo backend de 'IA Sofía', algoritmo de análisis cuantitativo autoauditado utilizando Python puro, integración de APIs financieras y orquestación de LLMs (Google GenAI).",
      "Diseño y despliegue del ecosistema 'Simbionte', automatizando flujos de trabajo con Django, Celery, Redis y PostgreSQL en entornos Cloud.",
      "Desarrollo ágil de soluciones web y automatización de procesos empresariales (E-commerce, B2B) aplicando metodologías de desarrollo aumentado.",
      "Arquitectura de software avanzada para Simbionte, CFO con IA"
    ]
  },
  {
    empresa: "ELECNOR",
    rol: "Técnico Especialista en Infraestructura de Redes / IT",
    periodo: "2025 – Actualidad",
    descripcion: [
      "Despliegue y mantenimiento de infraestructura física de telecomunicaciones (FTTH/GPON) en entornos críticos y de alta complejidad.",
      "Resolución de incidencias de conectividad nivel 2, asegurando la estabilidad de la capa física para la transmisión de datos del Grupo Orange y Fusión Empresas Movistar.",
      "Gestión de crisis y atención técnica al cliente bajo entornos de alta presión.",
      "Ciberseguridad en redes empresariales y auditoría de seguridad en redes VPN, Vland, MacroLand"
    ]
  },
  {
    empresa: "ZENER - OBREMO",
    rol: "Especialista IT & Redes Empresariales",
    periodo: "2024 – 2025",
    descripcion: [
      "Configuración y securización de redes corporativas para Pymes y empresas Movistar.",
      "Implementación de enrutamiento avanzado, despliegue de Firewalls, configuración de DMZ e IPs estáticas.",
      "Diagnóstico y optimización de protocolos TCP/IP y arquitectura de red local (LAN/WAN)."
    ]
  },
  {
    empresa: "INSIDE HAIR",
    rol: "Full Stack Developer & IT Manager",
    periodo: "2023",
    descripcion: [
      "Liderazgo técnico en el desarrollo integral de plataformas de e-learning y ecosistemas de e-commerce.",
      "Automatización de procesos de negocio, integración de pasarelas de pago y gestión de bases de datos.",
      "Mantenimiento del stack tecnológico y soporte técnico de la infraestructura digital."
    ]
  },
  {
    empresa: "ELECNOR",
    rol: "Técnico de Infraestructura y Conectividad",
    periodo: "2021 – 2023",
    descripcion: [
      "Instalación, auditoría y certificación de redes FTTH para operadores principales.",
      "Soporte técnico avanzado en topologías de red GPON y FTTR."
    ]
  },
  {
    empresa: "WLM",
    rol: "Cloud Architect & Fundador",
    periodo: "2018 – 2020",
    descripcion: [
      "Arquitectura, desarrollo y despliegue de una plataforma educativa digital escalable alojada en Google Cloud Platform (GCP).",
      "Gestión integral del ciclo de vida del producto (SDLC), desde la validación del modelo de negocio hasta el despliegue a producción.",
      "Liderazgo de equipo técnico y definición de la hoja de ruta tecnológica."
    ]
  },
  {
    empresa: "Freelance",
    rol: "Backend Developer & IT Consultant",
    periodo: "2015 – 2021",
    descripcion: [
      "Desarrollo de APIs y lógica de negocio utilizando Python y Django.",
      "Creación de interfaces dinámicas con JavaScript y despliegue de CMS a medida.",
      "Consultoría tecnológica, optimización de rendimiento y mantenimiento de servidores para múltiples clientes."
    ]
  }
];

export default function Experience() {
  return (
    <section className="py-20 px-4 md:px-8 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold mb-10 flex items-center gap-2 text-[var(--accent)]">
          <Briefcase className="w-8 h-8" /> Experiencia Profesional
        </h2>

        <div className="grid gap-6">
          {experiencia.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="bg-white/5 border-white/10 hover:bg-white/10 transition-colors">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2">
                    <div>
                        <CardTitle className="text-xl text-white">{item.rol}</CardTitle>
                        <p className="text-[var(--accent)] font-medium">{item.empresa}</p>
                    </div>
                    <span className="text-sm text-gray-400 bg-white/5 px-3 py-1 rounded-full whitespace-nowrap">
                        {item.periodo}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc list-inside space-y-2 text-gray-300">
                    {item.descripcion.map((punto, i) => {
                      const urlRegex = /(https?:\/\/[^\s]+)/g;
                      const parts = punto.split(urlRegex);
                      return (
                        <li key={i}>
                          {parts.map((part, index) => 
                            urlRegex.test(part) ? (
                              <a
                                key={index}
                                href={part}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[var(--accent)] hover:underline font-medium"
                              >
                                {part}
                              </a>
                            ) : part
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
