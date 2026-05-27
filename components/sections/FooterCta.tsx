"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Button from "@/components/ui/Button";

gsap.registerPlugin(ScrollTrigger);

export default function FooterCta() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".footer-cta-content",
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 1,
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* CTA section */}
      <section ref={sectionRef} className="relative overflow-hidden bg-[#111D30] py-28">
        {/* Imagen de fondo con overlay */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=70"
            alt="Vista aérea de Chile"
            fill
            className="object-cover opacity-20"
            sizes="100vw"
          />
        </div>

        {/* Contenido */}
        <div className="footer-cta-content relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h2
            className="text-white font-extrabold leading-tight mb-6"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            Trabajemos juntos
          </h2>
          <p className="text-white/60 text-lg lg:text-xl mb-10 max-w-xl mx-auto leading-relaxed">
            Obtén una cotización gratuita en menos de 24 horas. Sin compromiso,
            con toda la información técnica que necesitas.
          </p>
          <Button href="#contacto" variant="white" size="lg" arrow className="inline-flex">
            Solicitar Cotización Gratuita
          </Button>
        </div>

        {/* Decoración */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-white/10" />
      </section>

      {/* Footer */}
      <footer className="bg-[#0D1622] py-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 items-center gap-4">
          {/* Logo + redes sociales — izquierda */}
          <div className="flex items-center justify-center md:justify-start gap-6">
            <Image
              src="/logo-geodrone.png"
              alt="Geodrone Chile"
              width={110}
              height={40}
              className="h-9 w-auto object-contain opacity-70"
            />
            <div className="flex items-center gap-5">
              {[
                { label: "Instagram", href: "#" },
                { label: "YouTube", href: "#" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="text-white/40 hover:text-white text-sm font-medium transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
          {/* Copyright — centro */}
          <p className="text-white/40 text-sm text-center">
            © {new Date().getFullYear()} Geodrone Chile. Todos los derechos reservados.
          </p>
          {/* Espaciador — derecha */}
          <div />
        </div>
      </footer>
    </>
  );
}
