"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { CONFIG } from "@/lib/config"
import { BookOpen, ChevronLeft, ChevronRight } from "lucide-react"

export function HotmartSection() {
  const [active, setActive] = useState(0)
  const produtos = CONFIG.hotmartProdutos

  return (
    <section className="py-20 md:py-32 bg-[#F8FAFC] relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-16">

        {/* Header */}
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-px bg-[#0B63D9]" />
            <span className="text-[#0B63D9] text-[11px] font-bold tracking-[0.3em] uppercase">Materiais</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#0A0A0A] uppercase leading-[0.92]">
            MATERIAIS<br />
            <span className="text-[#073B8C]">COMPLEMENTARES</span>{" "}
            <span className="text-[#0B63D9]">EXCLUSIVOS</span>
          </h2>
        </motion.div>

        {/* Desktop: 3 col grid */}
        <div className="hidden md:grid grid-cols-3 gap-px bg-[#e8e3da] mb-10">
          {produtos.map((p, i) => (
            <motion.div
              key={p.titulo}
              className="bg-[#F8FAFC] p-7 flex flex-col group hover:bg-[#073B8C] transition-colors duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i }}
            >
              <div className="text-3xl font-serif font-bold text-[#0B63D9]/15 group-hover:text-[#0B63D9]/30 mb-3 leading-none transition-colors">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="w-9 h-9 bg-[#073B8C] group-hover:bg-[#0B63D9] flex items-center justify-center mb-4 transition-colors duration-300 flex-shrink-0">
                <BookOpen className="w-4 h-4 text-[#0B63D9] group-hover:text-[#073B8C]" />
              </div>
              <h3 className="font-bold text-[#0A0A0A] group-hover:text-white text-sm uppercase mb-3 flex-1 leading-snug transition-colors duration-300">
                {p.titulo}
              </h3>
              <p className="text-[#4a4a4a] group-hover:text-white/55 text-sm mb-6 leading-relaxed transition-colors duration-300">
                {p.descricao}
              </p>
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-3 bg-[#0B63D9]/10 group-hover:bg-[#0B63D9] border border-[#0B63D9]/30 group-hover:border-transparent text-[#073B8C] group-hover:text-white font-bold text-xs tracking-widest uppercase rounded-md transition-all duration-300"
              >
                Quero Adquirir <span className="inline-flex ml-2">→</span>
              </a>
            </motion.div>
          ))}
        </div>

        {/* Mobile: carousel */}
        <div className="md:hidden mb-10">
          <div className="bg-white border border-[#e8e3da] p-7 mb-5">
            <div className="text-3xl font-serif font-bold text-[#0B63D9]/15 mb-3 leading-none">
              {String(active + 1).padStart(2, "0")}
            </div>
            <div className="w-9 h-9 bg-[#073B8C] flex items-center justify-center mb-4">
              <BookOpen className="w-4 h-4 text-[#0B63D9]" />
            </div>
            <h3 className="font-bold text-[#0A0A0A] text-sm uppercase mb-3 leading-snug">
              {produtos[active].titulo}
            </h3>
            <p className="text-[#4a4a4a] text-sm mb-6 leading-relaxed">
              {produtos[active].descricao}
            </p>
            <a
              href={produtos[active].link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full px-5 py-3 bg-[#073B8C] text-white font-bold text-xs tracking-widest uppercase rounded-md hover:bg-[#0B63D9] hover:text-white transition-colors duration-300"
            >
              Quero Adquirir <span className="inline-flex ml-2">→</span>
            </a>
          </div>
          <div className="flex items-center justify-center gap-4">
            <button onClick={() => setActive(a => a === 0 ? produtos.length - 1 : a - 1)} className="w-10 h-10 border border-[#e8e3da] flex items-center justify-center text-[#4a4a4a] hover:border-[#0B63D9] hover:text-[#0B63D9] transition-colors rounded-md">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {produtos.map((_, i) => (
                <button key={i} onClick={() => setActive(i)} className={`w-2 h-2 rounded-full transition-colors ${i === active ? "bg-[#0B63D9]" : "bg-[#e8e3da]"}`} />
              ))}
            </div>
            <button onClick={() => setActive(a => a === produtos.length - 1 ? 0 : a + 1)} className="w-10 h-10 border border-[#e8e3da] flex items-center justify-center text-[#4a4a4a] hover:border-[#0B63D9] hover:text-[#0B63D9] transition-colors rounded-md">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
