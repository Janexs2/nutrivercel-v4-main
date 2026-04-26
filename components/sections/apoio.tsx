"use client"

import { motion } from "framer-motion"
import { CONFIG } from "@/lib/config"
import Image from "next/image"

export function Apoio() {
  return (
    <section className="py-20 md:py-32 bg-[#F8FAFC] relative overflow-hidden">
      {/* Subtle vertical accent line */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#0B63D9]/30 to-transparent hidden lg:block" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-16">

        {/* Section label */}
        <motion.div
          className="flex items-center gap-3 mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="w-10 h-px bg-[#0B63D9]" />
          <span className="text-[#0B63D9] text-[11px] font-bold tracking-[0.3em] uppercase">
            Uma história real
          </span>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-14 lg:gap-20 items-start">

          {/* ── LEFT: Story text ── */}
          <motion.div
            className="flex-1 order-2 lg:order-1"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#10243E] uppercase leading-[0.95] mb-8">
              VOCÊ NÃO ESTÁ{" "}
              <span className="text-[#0B63D9]">SOZINHA(O)</span>{" "}
              NESSA JORNADA
            </h2>

            {/* Story */}
            <div className="space-y-5 text-[#10243E]/70 text-base md:text-lg leading-relaxed">
              <p>
                Em 2018, meu filho <strong className="text-[#10243E]">Frederico</strong> recebeu o diagnóstico de Transtorno do Espectro Autista. Naquele momento, me senti exatamente como você pode estar se sentindo agora: perdida, assustada, com mil perguntas e poucas respostas.
              </p>
              <p>
                Como nutricionista, eu esperava que o conhecimento técnico me desse segurança. Mas a realidade foi outra. Pouco se falava sobre nutrição e suplementação no autismo no Brasil. As crises, os comportamentos desafiadores, a seletividade alimentar intensa do Frederico — tudo me mostrou que havia algo além do diagnóstico sendo ignorado.
              </p>
              <p>
                Busquei formação fora do Brasil, estudei em Portugal, aprofundei nos protocolos de neurosuplementação e fui investigando, testando e ajustando com o próprio Frederico. O que aconteceu foi transformador: comportamentos que eram atribuídos &quot;ao autismo&quot; melhoraram significativamente quando as causas orgânicas foram tratadas.
              </p>
              <p className="text-[#10243E] font-semibold border-l-4 border-[#0B63D9] pl-5">
                Foi o Frederico quem me ensinou que nutrição e autismo caminham juntos. Hoje, carrego essa experiência de mãe dentro de cada consulta — porque eu sei, de verdade, o que você está vivendo.
              </p>
            </div>
          </motion.div>

          {/* ── RIGHT: Photos ── */}
          <motion.div
            className="apoio-photos-wrap w-full max-w-[320px] sm:max-w-[380px] lg:w-[400px] flex-shrink-0 order-1 lg:order-2 mx-auto lg:mx-0 overflow-hidden"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {/* Main photo — together */}
            <div className="relative w-full mb-4" style={{ maxWidth: "100%" }}>
              <div className="absolute -top-3 -left-3 w-full h-full border border-[#0B63D9]/20 pointer-events-none" />
              <div className="overflow-hidden bg-[#DCE4EE] aspect-[4/5]">
                <Image
                  src={CONFIG.fotoComFilho}
                  alt="Dra. Joice Mazzini com seu filho Frederico"
                  width={400}
                  height={500}
                  className="object-cover w-full h-full"
                />
              </div>
              {/* Caption */}
              <div className="bg-[#073B8C] px-4 py-3">
                <p className="text-white/90 text-sm font-medium">
                  Joice &amp; Frederico
                </p>
                <p className="text-[#F46B7A] text-xs tracking-wider uppercase">
                  Mãe e filho atípicos
                </p>
              </div>
            </div>

            {/* Secondary photo — Frederico only */}
            <div className="w-2/3 ml-auto overflow-hidden aspect-square bg-[#DCE4EE]">
              <Image
                src={CONFIG.fotoFilho}
                alt="Frederico"
                width={260}
                height={260}
                className="object-cover w-full h-full"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
