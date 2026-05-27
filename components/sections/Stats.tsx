"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { valor: "±2 cm", label: "Precisión RTK" },
  { valor: "50+", label: "Proyectos realizados" },
  { valor: "5+", label: "Años de experiencia" },
  { valor: "4K", label: "Resolución de video" },
];

export default function Stats() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".stat-item",
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.7,
          stagger: 0.15,
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        }
      );

      gsap.fromTo(
        ".stats-text",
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
    <section ref={sectionRef} className="overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[480px]">
        {/* Imagen izquierda */}
        <div className="relative h-72 lg:h-auto">
          <Image
            src="https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=900&q=80"
            alt="Dron en operación de levantamiento"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-[#1A2B4A]/30" />
        </div>

        {/* Texto y stats derecha */}
        <div className="stats-text bg-[#2563EB] px-10 py-16 lg:px-16 flex flex-col justify-center">
          <SectionLabel light className="mb-4">
            Nuestros números
          </SectionLabel>
          <h2
            className="text-white font-bold mb-4"
            style={{ fontSize: "clamp(1.5rem, 3vw, 2.5rem)" }}
          >
            Servicios Aéreos para
            <br />
            Fotografía y Video Profesional
          </h2>
          <p className="text-white/70 mb-10 leading-relaxed">
            Combinamos tecnología de punta con experiencia operacional para
            entregar resultados que superan las expectativas de ingenieros,
            arquitectos e inmobiliarias en Chile.
          </p>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-6 mb-10">
            {stats.map((s) => (
              <div key={s.label} className="stat-item">
                <span className="block text-3xl font-extrabold text-white leading-none mb-1">
                  {s.valor}
                </span>
                <span className="block text-white/60 text-sm">{s.label}</span>
              </div>
            ))}
          </div>

          <Button href="#servicios" variant="white" size="md" arrow>
            Conocer más
          </Button>
        </div>
      </div>
    </section>
  );
}
