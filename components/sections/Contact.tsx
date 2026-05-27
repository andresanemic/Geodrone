"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionLabel from "@/components/ui/SectionLabel";

gsap.registerPlugin(ScrollTrigger);

const PHONE = "+56 9 3006 8576";
const PHONE_HREF = "tel:+56930068576";
const WA_HREF = "https://wa.me/56930068576?text=Hola%2C%20me%20interesa%20cotizar%20un%20servicio";

const items = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: "Teléfono / WhatsApp",
    value: PHONE,
    href: PHONE_HREF,
    extra: (
      <a
        href={WA_HREF}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 mt-2 text-xs font-semibold text-[#25D366] hover:text-[#1ea852] transition-colors"
      >
        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.523 5.845L.057 23.882l6.19-1.438A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.808 9.808 0 01-5.002-1.368l-.36-.214-3.714.863.93-3.618-.235-.372A9.818 9.818 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z" />
        </svg>
        Abrir WhatsApp
      </a>
    ),
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: "Correo electrónico",
    value: "contacto@geodronechile.cl",
    href: "mailto:contacto@geodronechile.cl",
    extra: null,
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: "Cobertura",
    value: "Todo Chile — Arica a Punta Arenas",
    href: undefined,
    extra: null,
  },
];

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-card",
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.7,
          stagger: 0.12,
          scrollTrigger: { trigger: sectionRef.current, start: "top 82%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="contacto" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <SectionLabel className="mb-3">Contacto</SectionLabel>
          <h2
            className="text-[#1A2B4A] font-bold"
            style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)" }}
          >
            Hablemos de tu proyecto
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {items.map((item) => (
            <div
              key={item.label}
              className="contact-card bg-[#F0F4FA] rounded-[16px] p-8 flex flex-col items-center text-center"
            >
              <div className="w-14 h-14 bg-white rounded-[12px] flex items-center justify-center text-[#2563EB] shadow-sm mb-5">
                {item.icon}
              </div>
              <p className="text-xs font-semibold text-[#717171] uppercase tracking-wider mb-2">
                {item.label}
              </p>
              {item.href ? (
                <a
                  href={item.href}
                  className="text-[#1A2B4A] font-bold text-base hover:text-[#2563EB] transition-colors"
                >
                  {item.value}
                </a>
              ) : (
                <p className="text-[#1A2B4A] font-bold text-base">{item.value}</p>
              )}
              {item.extra}
            </div>
          ))}
        </div>

        {/* Certificación DGAC */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex items-center gap-4 bg-[#F0F4FA] rounded-[12px] px-6 py-4">
            <div className="w-10 h-10 bg-[#1A2B4A] rounded-[8px] flex items-center justify-center shrink-0">
              <svg className="w-5 h-5 text-[#F6A020]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <p className="font-bold text-[#1A2B4A] text-sm">Operadores Certificados DGAC</p>
              <p className="text-[#717171] text-xs">Habilitados para vuelos comerciales en Chile</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
