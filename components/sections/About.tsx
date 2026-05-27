"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";

gsap.registerPlugin(ScrollTrigger);

const values = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Certificados y Habilitados",
    desc: "Operadores certificados por DGAC Chile para vuelos comerciales.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Tecnología de Vanguardia",
    desc: "Flota de drones DJI con sensores RTK/PPK y cámaras de 50 MP.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Cobertura Nacional",
    desc: "Operamos desde Arica hasta Punta Arenas con logística propia.",
  },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-text",
        { opacity: 0, x: -40 },
        {
          opacity: 1, x: 0, duration: 0.9,
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        }
      );
      gsap.fromTo(
        ".about-image",
        { opacity: 0, x: 40 },
        {
          opacity: 1, x: 0, duration: 0.9,
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="nosotros" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Texto */}
          <div className="about-text">
            <SectionLabel className="mb-4">Sobre Nosotros</SectionLabel>
            <h2
              className="text-[#1A2B4A] font-bold mb-4"
              style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)" }}
            >
              Tecnología e Innovación
              <br />
              al Servicio del Territorio
            </h2>
            <p className="text-[#2563EB] font-semibold text-lg leading-relaxed mb-6">
              Capturamos la realidad de tu terreno con precisión milimétrica y
              la transformamos en información técnica accionable.
            </p>
            <p className="text-[#717171] leading-relaxed mb-8">
              Somos un equipo de geógrafos, ingenieros y pilotos certificados
              especializados en fotogrametría aérea con drones. Trabajamos con
              municipios, inmobiliarias, empresas mineras y constructoras en
              proyectos que requieren exactitud georreferenciada y rapidez de
              respuesta.
            </p>

            {/* Valores */}
            <div className="flex flex-col gap-5 mb-10">
              {values.map((v) => (
                <div key={v.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#F0F4FA] rounded-[8px] flex items-center justify-center text-[#2563EB] shrink-0">
                    {v.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1A2B4A] text-sm mb-0.5">{v.title}</h4>
                    <p className="text-[#717171] text-sm">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button href="#contacto" variant="primary" size="md" arrow>
              Trabajemos juntos
            </Button>
          </div>

          {/* Imagen */}
          <div className="about-image relative">
            <div className="rounded-[16px] overflow-hidden aspect-[4/3]">
              <Image
                src="https://images.unsplash.com/photo-1579829366248-204fe8413f31?w=900&q=80"
                alt="Piloto operando dron profesional"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Badge flotante */}
            <div className="absolute -bottom-5 -left-5 bg-[#1A2B4A] text-white rounded-[12px] px-6 py-4 shadow-xl">
              <span className="block text-3xl font-extrabold text-[#F6A020]">5+</span>
              <span className="block text-sm text-white/70 mt-0.5">Años operando en Chile</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
