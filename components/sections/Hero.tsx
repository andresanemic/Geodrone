"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Button from "@/components/ui/Button";

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 1 }
    )
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 },
        "-=0.5"
      )
      .fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7 },
        "-=0.4"
      )
      .fromTo(
        badgesRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7 },
        "-=0.3"
      );

    return () => { tl.kill(); };
  }, []);

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col justify-end overflow-hidden"
    >
      {/* Imagen de fondo */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=1920&q=80')",
        }}
      />

      {/* Overlay gradiente oscuro */}
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(17,29,48,0.25)] via-[rgba(17,29,48,0.5)] to-[rgba(17,29,48,0.85)]" />

      {/* Contenido */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 pt-32 w-full">
        <div className="max-w-3xl">
          {/* Título */}
          <h1
            ref={titleRef}
            className="text-white font-extrabold leading-[1.05] mb-6"
            style={{ fontSize: "clamp(3rem, 7vw, 6.5rem)" }}
          >
            Precisión Aérea
            <br />
            <span className="text-[#F6A020]">para tu Terreno</span>
          </h1>

          {/* Subtítulo */}
          <p
            ref={subtitleRef}
            className="text-white/80 text-lg md:text-xl leading-relaxed mb-10 max-w-xl"
          >
            Levantamientos topográficos, delimitación de loteos y producción de
            video aéreo con tecnología de dron de precisión para proyectos en
            todo Chile.
          </p>

          {/* CTAs */}
          <div ref={ctaRef} className="flex flex-wrap gap-4 mb-16">
            <Button href="#contacto" variant="primary" size="lg" arrow>
              Solicitar Cotización
            </Button>
            <Button href="#servicios" variant="outline" size="lg">
              Ver Servicios
            </Button>
          </div>
        </div>

        {/* Stats flotantes */}
        <div
          ref={badgesRef}
          className="grid grid-cols-2 gap-6 pt-8 border-t border-white/20 sm:flex sm:flex-wrap"
        >
          {[
            { valor: "±2 cm", label: "Precisión georreferenciada" },
            { valor: "50+", label: "Proyectos completados" },
            { valor: "5+", label: "Años de experiencia" },
            { valor: "100%", label: "Cobertura nacional" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <span className="text-[#F6A020] text-2xl font-extrabold leading-none">
                {stat.valor}
              </span>
              <span className="text-white/60 text-xs font-medium mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>


    </section>
  );
}
