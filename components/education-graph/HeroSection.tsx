"use client";

import { motion } from "framer-motion";
import { ArrowRight, Map, Route, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const scrollToGraph = () => document.getElementById("education-map")?.scrollIntoView({ behavior: "smooth", block: "start" });
  const scrollToCareer = () => document.getElementById("career-paths")?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <section className="relative overflow-hidden rounded-[2.5rem] border border-white/70 bg-white/80 px-6 py-14 shadow-glow backdrop-blur md:px-12 lg:px-16">
      <div className="absolute inset-0 engineering-grid opacity-70" />
      <div className="absolute right-8 top-8 hidden h-64 w-64 rounded-full border border-blue-200/70 bg-blue-400/10 blur-2xl lg:block" />
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="relative max-w-4xl">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700">
          <ShieldCheck className="h-4 w-4" /> Интерактивная карта: как из первокурсника формируется инженер
        </div>
        <h1 className="text-4xl font-black tracking-[-0.05em] text-slate-950 md:text-6xl lg:text-7xl">Мехатроника и робототехника без тумана учебного плана</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600 md:text-xl">Откройте карту дисциплин, связей и профессиональных маршрутов: от математики и механики до мобильных роботов, сервосистем и проектирования мехатронных систем.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button size="lg" onClick={scrollToGraph}><Map className="h-5 w-5" /> Открыть карту программы <ArrowRight className="h-5 w-5" /></Button>
          <Button size="lg" variant="secondary" onClick={scrollToCareer}><Route className="h-5 w-5" /> Показать путь к профессии</Button>
        </div>
      </motion.div>
    </section>
  );
}
