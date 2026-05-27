"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import SectionLabel from "@/components/ui/SectionLabel";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    categoria: "Topografía",
    titulo: "Levantamiento Fundo El Maitén",
    descripcion:
      "Generación de curvas de nivel y MDT para proyecto de riego en 320 hectáreas de la Región del Maule. Entrega de planos en DWG y SHP en 72 horas.",
    imagen: "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=800&q=80",
    ubicacion: "Región del Maule",
    fecha: "Marzo 2024",
  },
  {
    categoria: "Loteos",
    titulo: "Parcelación Valle Verde — 45 Lotes",
    descripcion:
      "Delimitación georreferenciada de 45 parcelas en sector rural de Rancagua. Planos oficiales con coordenadas UTM para Conservador de Bienes Raíces.",
    imagen: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80",
    ubicacion: "O'Higgins",
    fecha: "Enero 2024",
  },
  {
    categoria: "Video Aéreo",
    titulo: "Proyecto Inmobiliario Costa Sur",
    descripcion:
      "Producción de video promocional 4K para lanzamiento de proyecto inmobiliario en Puerto Montt. Incluye tomas aéreas, sunset y edición completa.",
    imagen: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    ubicacion: "Los Lagos",
    fecha: "Noviembre 2023",
  },
];

export default function Portfolio() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".portfolio-heading",
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8,
          scrollTrigger: { trigger: sectionRef.current, start: "top 85%" },
        }
      );

      document.querySelectorAll(".portfolio-item").forEach((item, i) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 50 },
          {
            opacity: 1, y: 0, duration: 0.8,
            delay: i * 0.1,
            scrollTrigger: { trigger: item, start: "top 88%" },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="portafolio" className="py-24 bg-[#F0F4FA]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Encabezado */}
        <div className="portfolio-heading flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <SectionLabel className="mb-3">Portafolio</SectionLabel>
            <h2
              className="text-[#1A2B4A] font-bold"
              style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)" }}
            >
              Trabajos Recientes
            </h2>
          </div>
          <p className="text-[#717171] max-w-sm">
            Proyectos reales en distintas regiones de Chile, entregados con
            precisión y en plazo.
          </p>
        </div>

        {/* Lista de proyectos */}
        <div className="flex flex-col gap-8">
          {projects.map((p, i) => (
            <div
              key={p.titulo}
              className="portfolio-item bg-white rounded-[16px] overflow-hidden grid grid-cols-1 md:grid-cols-[1fr_auto] items-stretch shadow-[0_4px_24px_rgba(26,43,74,0.07)] hover:shadow-[0_8px_40px_rgba(26,43,74,0.13)] transition-shadow duration-300"
            >
              {/* Info */}
              <div className="p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <span className="text-[#2563EB] text-xs font-bold uppercase tracking-widest mb-2 block">
                    {p.fecha} — {p.ubicacion}
                  </span>
                  <h3 className="text-[#1A2B4A] font-bold text-xl lg:text-2xl mb-3">
                    {p.titulo}
                  </h3>
                  <p className="text-[#717171] leading-relaxed text-sm lg:text-base max-w-xl">
                    {p.descripcion}
                  </p>
                </div>
                <div className="mt-6">
                  <span className="inline-flex items-center gap-2 text-[#2563EB] text-sm font-semibold hover:gap-3 transition-all cursor-pointer">
                    Ver detalles
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </div>

              {/* Imagen */}
              <div className="relative w-full md:w-72 lg:w-96 h-56 md:h-auto">
                <Image
                  src={p.imagen}
                  alt={p.titulo}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 384px"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-[#1A2B4A]/80 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                    {p.categoria}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
