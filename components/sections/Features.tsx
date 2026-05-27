"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import SectionLabel from "@/components/ui/SectionLabel";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    num: "01",
    title: "Alta Precisión",
    desc: "Georreferenciación centimétrica con RTK/PPK para resultados que cumplen normativa técnica.",
    image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=900&q=80",
    imageAlt: "Dron de precisión en vuelo",
  },
  {
    num: "02",
    title: "Rapidez de Entrega",
    desc: "Procesamiento en 72 horas con modelos digitales del terreno listos para usar.",
    image: "/images/entrega-rapida.jpg",
    imageAlt: "Profesional procesando datos de levantamiento",
  },
  {
    num: "03",
    title: "Cobertura Nacional",
    desc: "Operamos en todo Chile: costa, valle central, cordillera y zona austral.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&q=80",
    imageAlt: "Cordillera de los Andes",
  },
  {
    num: "04",
    title: "Informes Técnicos",
    desc: "Entregamos shapefiles, DWG, PDF y modelos 3D compatibles con su software.",
    image: "/images/modelo-3d-loteo.webp",
    imageAlt: "Modelo 3D de loteo generado con dron",
  },
];

export default function Features() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const imageRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8,
          scrollTrigger: { trigger: headingRef.current, start: "top 85%" },
        }
      );

      cardsRef.current.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 40 },
          {
            opacity: 1, y: 0, duration: 0.7,
            delay: i * 0.12,
            scrollTrigger: { trigger: card, start: "top 90%" },
          }
        );
      });

      gsap.fromTo(
        imageRef.current,
        { opacity: 0, x: 40 },
        {
          opacity: 1, x: 0, duration: 1,
          scrollTrigger: { trigger: imageRef.current, start: "top 80%" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCardClick = (index: number) => {
    if (index === activeIndex || window.innerWidth < 1024) return;
    gsap.to(imageRef.current, {
      opacity: 0, scale: 0.97, duration: 0.2,
      onComplete: () => {
        setActiveIndex(index);
        gsap.to(imageRef.current, { opacity: 1, scale: 1, duration: 0.35 });
      },
    });
  };

  return (
    <section ref={sectionRef} className="py-24 bg-white" id="ventajas">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={headingRef} className="mb-12">
          <SectionLabel className="mb-3">Por qué elegirnos</SectionLabel>
          <h2 className="text-[#1A2B4A] font-bold" style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)" }}>
            Tecnología que marca
            <br />
            la diferencia
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((f, i) => {
              const isActive = i === activeIndex;
              return (
                <div
                  key={f.num}
                  ref={(el) => { if (el) cardsRef.current[i] = el; }}
                  onClick={() => handleCardClick(i)}
                  className={`rounded-[12px] p-6 transition-all duration-300 lg:cursor-pointer ${
                    isActive
                      ? "bg-[#1A2B4A] text-white"
                      : "bg-[#F0F4FA] text-[#1A2B4A] lg:hover:bg-[#E2E9F5]"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span
                      className={`text-sm font-bold tracking-widest ${
                        isActive ? "text-[#F6A020]" : "text-[#2563EB]"
                      }`}
                    >
                      {f.num}
                    </span>
                    <div
                      className={`flex-1 h-px ${isActive ? "bg-white/30" : "bg-[#2563EB]/30"}`}
                    />
                  </div>
                  <h3
                    className={`font-bold text-lg mb-2 ${
                      isActive ? "text-white" : "text-[#1A2B4A]"
                    }`}
                  >
                    {f.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      isActive ? "text-white/75" : "text-[#717171]"
                    }`}
                  >
                    {f.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Imagen — oculta en móvil */}
          <div
            ref={imageRef}
            className="hidden lg:block rounded-[12px] overflow-hidden lg:aspect-auto lg:h-[420px] relative"
          >
            <Image
              key={activeIndex}
              src={features[activeIndex].image}
              alt={features[activeIndex].imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
