"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { SearchBar } from "@/components/common/SearchBar";
import { heroStats } from "@/lib/data/home";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[82vh] items-center overflow-hidden">
      {/* background */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary to-sub-bg" />
      <div className="absolute inset-0">
        <div className="absolute left-1/4 top-1/4 h-[460px] w-[460px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 h-[360px] w-[360px] rounded-full bg-accent-2/10 blur-[110px] animate-glow" />
      </div>
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(22,224,163,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(22,224,163,0.4) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 py-16 text-center sm:px-6">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-5 font-display text-xs uppercase tracking-[0.3em] text-accent sm:text-sm"
        >
          Reuse &times; IT Marketplace
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl"
        >
          売る人も、買う人も、
          <br className="hidden sm:block" />
          もっと<span className="text-accent">自由</span>に。
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg"
        >
          古物商許可をもつ運営だからできる、安心のリユースマーケット。
          <br className="hidden sm:block" />
          個人のフリマも、法人の買取・卸も、ひとつの場所で。
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mx-auto mt-9 max-w-2xl"
        >
          <SearchBar />
          <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/items" size="lg">
              商品をさがす
            </Button>
            <Button href="/sell" variant="subtle" size="lg">
              出品する
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-10 inline-flex flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-full border border-border bg-card-bg/60 px-5 py-2.5 text-xs text-text-secondary backdrop-blur-sm sm:text-sm"
        >
          <span className="inline-flex items-center gap-1.5">
            <span className="text-accent">🛡️</span> 古物商許可 取得
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="text-accent">🪪</span> 本人確認
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="text-accent">💳</span> エスクロー決済
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="text-accent">🤝</span> あんしん補償
          </span>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {heroStats.map((s) => (
            <div key={s.label} className="rounded-xl border border-border bg-card-bg/50 px-3 py-4">
              <dd className="text-2xl font-bold text-text-primary sm:text-3xl">{s.value}</dd>
              <dt className="mt-1 text-xs text-text-secondary">{s.label}</dt>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
