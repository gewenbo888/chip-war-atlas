"use client";

import { useApp, t } from "@/contexts/Providers";
import { PLATFORM_BY_ID } from "@/data/spec";
import { PLATFORM_ID } from "@/data/self";
import Interactive from "@/components/Interactive";

export default function PlatformPage() {
  const { lang } = useApp();
  const s = PLATFORM_BY_ID[PLATFORM_ID];

  return (
    <>
      {/* HERO */}
      <section id="overview" className="relative">
        <div className="absolute inset-0 pointer-events-none opacity-30"
          style={{ background: `radial-gradient(circle at 30% 20%, ${s.hue} 0%, transparent 55%), radial-gradient(circle at 80% 70%, ${s.hue2} 0%, transparent 55%)` }} />
        <div className="relative max-w-7xl mx-auto px-4 md:px-8 pt-16 md:pt-32 pb-20">
          <div className="font-mono text-[11px] tracking-[0.4em] uppercase mb-6 flex flex-wrap gap-x-3 gap-y-1 items-center">
            <span style={{ color: s.hue }}>civ/tech</span>
            <span className="text-[var(--ink-soft)]">·</span>
            <span className="text-[var(--ink-soft)]">{s.slug}.psyverse.fun</span>
            <span className="text-[var(--ink-soft)]">·</span>
            <span className="text-[var(--ink-soft)]">{t(s.tagline, lang)}</span>
          </div>
          <h1 className="font-display italic text-[3rem] md:text-[5.5rem] xl:text-[7.5rem] leading-[1.02] tracking-tight max-w-6xl">
            {t(s.name, lang)}
          </h1>
          <p className="mt-10 max-w-3xl serif-body text-2xl">{t(s.oneLine, lang)}</p>
          <div className="mt-10 max-w-3xl font-body text-base md:text-lg leading-relaxed">
            {t(s.body, lang).split("\n\n").map((p, i) => <p key={i} className="mb-4">{p}</p>)}
          </div>
        </div>
      </section>

      {/* INTERACTIVE DEMO */}
      <section id="demo" className="border-t border-[var(--rule)]">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-16 md:py-20">
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--accent)] mb-3">{lang === "zh" ? "可交互演示" : "Interactive demo"}</div>
          <h2 className="font-display italic text-3xl md:text-5xl mb-10">
            {lang === "zh" ? "动手玩。" : "Use it."}
          </h2>
          <Interactive />
        </div>
      </section>

      {/* MODULES */}
      <section id="modules" className="border-t border-[var(--rule)]">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-16 md:py-24">
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--accent)] mb-3">{lang === "zh" ? "模块" : "Modules"}</div>
          <h2 className="font-display italic text-3xl md:text-5xl mb-10">{lang === "zh" ? "组成本平台的部分。" : "What's inside."}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--rule)]">
            {s.modules.map((m, i) => (
              <div key={m.id} className="bg-[var(--bg)] p-6 flex flex-col gap-2 min-h-[12rem]">
                <div className="font-mono text-[10px] uppercase tracking-wider" style={{ color: s.hue }}>{String(i + 1).padStart(2, "0")} · {m.id}</div>
                <h3 className="font-display italic text-xl leading-tight">{t(m.name, lang)}</h3>
                <p className="font-body text-sm text-[var(--ink-soft)] leading-relaxed">{t(m.body, lang)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOVEREIGN MONETIZATION */}
      <section className="border-t border-[var(--rule)]">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-16 md:py-20">
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--accent)] mb-3">
            {lang === "zh" ? "主权基础设施 · 零中介抽成" : "Sovereign Infrastructure · 0% Platform Fee"}
          </div>
          <h2 className="font-display italic text-3xl md:text-4xl mb-4">
            {lang === "zh" ? "掌控你的技术栈与现金流管道。" : "Own Your Stack & Revenue Rails."}
          </h2>
          <p className="font-body text-sm md:text-base text-[var(--ink-soft)] max-w-3xl mb-8 leading-relaxed">
            {lang === "zh"
              ? "别再被平台抽走 10%-30% 佣金和浪费数十小时踩坑：经过 30 天 180 轮实测 131 款在线工具，但是闭源套壳依然锁死利润，所以我们将 18万字《现实主权》典藏版 ($29/¥99) 与 131 工具 Sovereign AI 81件套源码 ($59 对比单买 $2,651 立省 $2,592) 接入 5链 USDC/USDT、PayPal 与微信支付宝 0 抽成秒发。"
              : "Platform fees cost solo founders 10%-30% plus 40 hours of billing glue, however after 30 days & 180 tests we built the 180,000-word Reality Sovereignty bundle ($29) and 131-tool Sovereign AI Hub ($59 vs $2,651 — save $2,592 across 129 kits) with 0%-fee USDC/USDT, PayPal & WeChat/Alipay checkout."}
          </p>
          <div className="grid sm:grid-cols-2 gap-px bg-[var(--rule)]">
            <a href="https://psyverse.fun/pay?src=chip-war-atlas&sku=master" target="_blank" rel="noopener noreferrer" className="bg-[var(--bg)] p-6 flex flex-col gap-2 hover:opacity-90 transition">
              <div className="font-mono text-[10px] uppercase tracking-wider" style={{ color: s.hue }}>
                {lang === "zh" ? "旗舰著作 · ¥99 / $29" : "FLAGSHIP TREATISE · $29 / ¥99"}
              </div>
              <h3 className="font-display italic text-xl">{lang === "zh" ? "《现实主权》五卷本数字自贩机 →" : "Reality Sovereignty Digital Edition →"}</h3>
              <p className="font-body text-sm text-[var(--ink-soft)]">
                {lang === "zh" ? "94 页精排矢量 PDF + 离线交互 Web-Book + Obsidian 双链知识库。" : "94-page vector PDF + offline Web-Book + Obsidian bi-directional vault."}
              </p>
            </a>
            <a href="https://psyverse.fun/pay?src=chip-war-atlas&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer" className="bg-[var(--bg)] p-6 flex flex-col gap-2 hover:opacity-90 transition">
              <div className="font-mono text-[10px] uppercase tracking-wider" style={{ color: s.hue2 }}>
                {lang === "zh" ? "生产源码合辑 · $59 对比 $2,651" : "PRODUCTION BUNDLE · $59 VS $2,651"}
              </div>
              <h3 className="font-display italic text-xl">{lang === "zh" ? "Sovereign AI Hub（131 工具 · 129 源码包）→" : "Sovereign AI Hub (131 Tools · 129 Kits) →"}</h3>
              <p className="font-body text-sm text-[var(--ink-soft)]">
                {lang === "zh" ? "131 款在线 Base USDC x402 API & MCP 端点 + 129 套自托管源码包。" : "131 live Base USDC x402 APIs & MCP endpoints plus 129 self-hosted kits."}
              </p>
            </a>
          </div>
          <div className="mt-5 flex flex-wrap gap-6 font-mono text-[11px] text-[var(--ink-soft)]">
            <a href="https://sovereign-ai.psyverse.fun/?src=chip-war-atlas" target="_blank" rel="noopener noreferrer" className="hover:underline">
              {lang === "zh" ? "131 款在线 MCP/x402 工具 ↗" : "131 Live MCP/x402 Tools ↗"}
            </a>
            <a href="https://ai-for-money.psyverse.fun/?src=chip-war-atlas" target="_blank" rel="noopener noreferrer" className="hover:underline">
              {lang === "zh" ? "AI 搞钱实战配方库 ↗" : "AI for Money Playbooks ↗"}
            </a>
            <a href="https://sovereign-ai.psyverse.fun/?src=chip-war-atlas&tier=starter#bundle-checkout" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">$9 Top-5 Starter Pack →</a>
            <a href="https://psyverse.fun/payment?src=chip-war-atlas" target="_blank" rel="noopener noreferrer" className="hover:underline">
              {lang === "zh" ? "官方收款通道（微信 · 支付宝 · USDC · PayPal）↗" : "Official Settlement (WeChat · Alipay · USDC · PayPal) ↗"}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
