"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="inicio"
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      <motion.div style={{ y }} className="absolute inset-0">
        <div className="relative h-full w-full">
          <Image
            src="/images/hero.png"
            alt="Letrero iluminado de Branza Burger & Steakhouse de noche"
            fill
            priority
            className="object-cover object-[center_40%] sm:object-center"
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0806] via-[#0A0806]/92 to-[#0A0806]/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0806] via-[#0A0806]/25 to-[#1a1008]/55" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_45%,rgba(255,245,225,0.06)_0%,transparent_55%)]" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto w-full max-w-[1920px] px-4 pt-28 md:px-8 lg:px-12"
      >
        <div className="max-w-2xl lg:max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <h1 className="font-display font-light leading-[1.05]">
              <span className="block text-[3.5rem] tracking-[0.06em] text-branza-warm drop-shadow-[0_0_45px_rgba(255,245,225,0.35)] sm:text-[4.5rem] md:text-[5.75rem] lg:text-[7rem]">
                Branza
              </span>
              <span className="mt-4 block text-[1.65rem] text-branza-cream sm:mt-5 sm:text-[2rem] md:text-[2.5rem] lg:text-[3rem]">
                <span className="block tracking-wide">SABORES QUE</span>
                <span className="block tracking-wide">TE HACEN</span>
                <span className="mt-1 block font-script text-[2.25rem] leading-none text-branza-warm drop-shadow-[0_0_25px_rgba(255,245,225,0.25)] sm:text-[2.75rem] md:text-[3.5rem] lg:text-[4.25rem]">
                  volver
                </span>
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-6 max-w-md font-sans text-base leading-relaxed text-branza-cream-muted md:mt-8 md:text-lg"
          >
            Hamburguesas artesanales, carnes premium y momentos para compartir.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4 md:mt-10"
          >
            <a href="#menu">
              <Button variant="outline" size="lg">
                Ver Menú
                <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
            <a href="#reservas">
              <Button variant="outline" size="lg">
                Reservar Mesa
              </Button>
            </a>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
      >
        <div className="h-10 w-6 rounded-full border border-warm p-1">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="mx-auto h-2 w-1 rounded-full bg-branza-warm"
          />
        </div>
        <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-branza-muted">
          Desliza para descubrir
        </span>
      </motion.div>
    </section>
  );
}
