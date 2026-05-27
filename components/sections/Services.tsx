"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: "curvas",
    num: "01",
    title: "Curvas de Nivel",
    subtitle: "Topografía con Dron",
    desc: "Levantamientos topográficos de alta resolución para modelado del terreno. Generamos MDT, MDS y curvas de nivel con equidistancias de 0.25 m a 1 m según requerimiento.",
    features: ["Modelos 3D del terreno", "Equidistancia configurable", "Exportación en DWG / SHP / GeoTiff"],
    image: "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=900&q=80",
    imageAlt: "Levantamiento topográfico aéreo — curvas de nivel",
    imageLeft: false,
  },
  {
    id: "loteos",
    num: "02",
    title: "Loteos y Parcelaciones",
    subtitle: "Delimitación Georreferenciada",
    desc: "Vuelos de precisión para definir límites de terreno con exactitud subcentimétrica. Ideal para regularización, venta y subdivisión de predios rurales y urbanos.",
    features: ["Precisión ±2 cm con RTK", "Planos oficiales para CBR", "Ortofoto de alta resolución"],
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=900&q=80",
    imageAlt: "Vista aérea de parcelas y loteos",
    imageLeft: true,
  },
  {
    id: "videos",
    num: "03",
    title: "Videos Promocionales",
    subtitle: "Producción Aérea 4K",
    desc: "Producción cinematográfica aérea para proyectos inmobiliarios, agrícolas y de infraestructura. Capturamos la esencia de cada proyecto desde el aire con cámaras 4K/6K.",
    features: ["Resolución 4K / 6K", "Edición y postproducción incluida", "Entrega en 5 días hábiles"],
    image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=900&q=80",
    imageAlt: "Producción de video aéreo con dron",
    imageLeft: false,
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);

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

      document.querySelectorAll(".service-block").forEach((block, i) => {
        gsap.fromTo(
          block,
          { opacity: 0, y: 50 },
          {
            opacity: 1, y: 0, duration: 0.9,
            scrollTrigger: { trigger: block, start: "top 82%" },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="servicios" className="py-24 bg-[#F0F4FA]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Encabezado */}
        <div ref={headingRef} className="text-center mb-16">
          <SectionLabel className="mb-3">Nuestros Servicios</SectionLabel>
          <h2
            className="text-[#1A2B4A] font-bold mb-4"
            style={{ fontSize: "clamp(1.75rem, 3vw, 2.75rem)" }}
          >
            Soluciones aéreas para
            <br />
            cada proyecto
          </h2>
          <p className="text-[#717171] text-lg max-w-xl mx-auto">
            Desde la topografía hasta la producción audiovisual, cubrimos todo
            el ciclo con tecnología de precisión.
          </p>
        </div>

        {/* Bloques de servicios */}
        <div className="flex flex-col gap-6">
          {services.map((svc) => (
            <div
              key={svc.id}
              className={`service-block rounded-[16px] overflow-hidden grid grid-cols-1 lg:grid-cols-2 min-h-[420px] ${
                svc.imageLeft ? "" : ""
              }`}
            >
              {/* Imagen */}
              <div
                className={`relative h-64 lg:h-auto ${svc.imageLeft ? "lg:order-first" : "lg:order-last"}`}
              >
                <Image
                  src={svc.image}
                  alt={svc.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>

              {/* Texto */}
              <div
                className={`bg-[#1A2B4A] p-10 lg:p-14 flex flex-col justify-center ${
                  svc.imageLeft ? "lg:order-last" : "lg:order-first"
                }`}
              >
                {/* Número */}
                <span className="text-[#F6A020] text-sm font-bold tracking-widest mb-2">
                  {svc.num}
                </span>
                {/* Subtítulo */}
                <span className="text-[#F6A020]/70 text-xs font-semibold uppercase tracking-widest mb-3">
                  {svc.subtitle}
                </span>
                {/* Título */}
                <h3 className="text-white font-bold text-2xl lg:text-3xl mb-4">
                  {svc.title}
                </h3>
                {/* Descripción */}
                <p className="text-white/70 leading-relaxed mb-6">{svc.desc}</p>
                {/* Features */}
                <ul className="flex flex-col gap-2 mb-8">
                  {svc.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-white/80 text-sm">
                      <svg className="w-4 h-4 text-[#F6A020] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <div>
                  <Button href="#contacto" variant="white" size="md" arrow>
                    Solicitar este servicio
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
