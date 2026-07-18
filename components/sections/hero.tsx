"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { GridBackground, Glow } from "@/components/common/grid-background";

const ROTATING = ["Security", "IT & Networks", "Power"];

export function Hero() {
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i + 1) % ROTATING.length),
      2200
    );
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <GridBackground />
      <Glow className="left-1/2 top-0 h-[36rem] w-[46rem] -translate-x-1/2" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-4 py-1.5 text-xs font-medium text-muted"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-accent-2" />
            Trusted technology partner since 2016 · Islamabad
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-balance text-4xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl"
          >
            Turnkey solutions for
            <br className="hidden sm:block" />{" "}
            <span className="relative inline-flex h-[1.15em] min-w-[6ch] items-center justify-center align-bottom">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROTATING[index]}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.4 }}
                  className="text-gradient whitespace-nowrap"
                >
                  {ROTATING[index]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 max-w-2xl text-pretty text-base text-muted sm:text-lg"
          >
            Tech Mind Group offers innovative solutions in Security, Information
            Technology and Power — from security cameras and access control to
            networking, VOIP and UPS — serving clients across Pakistan.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <ButtonLink href="/contact" size="lg">
              Get a free consultation
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/services" size="lg" variant="outline">
              Explore our services
            </ButtonLink>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-faint"
          >
            {[
              "Security Cameras & Access Control",
              "IT & Network Services",
              "IP / VOIP Solutions",
              "UPS (APC)",
            ].map((item) => (
              <span key={item} className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-accent-2" />
                {item}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
