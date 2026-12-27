import React from 'react';
import {
  ArrowDownRight,
  ShieldCheck,
  Layers,
  Sparkles,
  Radio,
  ArrowUpRight,
} from 'lucide-react';
import { BRAND_INFO, TRUST_PILLARS } from '../data/brand';
import { CategoryId, EQUIPMENT_CATALOG } from '../data/equipment';
import { formatRMB } from '../utils/agreement';

interface HeroSectionProps {
  onJumpToCatalog: () => void;
  onJumpToBundles: () => void;
  onEnableAssistantAndOpenCart: () => void;
  onQuickSelectGear: (category: CategoryId) => void;
}

const HERO_SHOWCASE_IDS = ['cam-fx6', 'lens-200-600g', 'led-m1200bi', 'acc-rs4pro'];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onJumpToCatalog,
  onJumpToBundles,
  onEnableAssistantAndOpenCart,
  onQuickSelectGear,
}) => {
  const showcaseGear = HERO_SHOWCASE_IDS.map((id) =>
    EQUIPMENT_CATALOG.find((item) => item.id === id)
  ).filter((x): x is NonNullable<typeof x> => Boolean(x));

  const marqueeItems = [
    '央视好物 · 上海站全案设备合作供应',
    'SONY FX6 / FX3 电影机群全套配齐',
    'FE 200-600G / 100-400GM 演唱会大炮批量调配',
    '神牛 M1200bi / M1000R 千瓦级演播主光',
    '设备助理 800元/天 随行护航 · 直接免押金',
    '5.5×5×6m 亮白无影棚 · 42款棚内器材免费畅用',
    '在线点选 · 自动算价 · 一键生成租赁协议模板',
  ];

  return (
    <section id="top" className="no-print pt-16 bg-[#F4F3EF] bg-editorial-grid">
      {/* Main Editorial Asymmetric Hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-12 sm:pb-16">
        {/* Top Precision Meta Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-[#111114]/12 text-xs font-mono">
          <div className="flex items-center gap-3 text-[#5B5B66]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#111114]">
              <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
              LIVE INVENTORY · 103 项在库可租
            </span>
            <span className="hidden sm:inline text-[#111114]/20">/</span>
            <span className="hidden sm:inline">南京江宁 · 长三角直发</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#111114] text-[#F5D000] font-semibold tracking-wide">
            <Radio className="w-3.5 h-3.5" />
            <span>央视好物 · 上海站设备合作供应</span>
          </div>
        </div>

        {/* Split Content Grid */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Typography & Core Proposition */}
          <div className="lg:col-span-6 space-y-6 lg:pt-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#5B5B66]">
              <span className="w-6 h-[2px] bg-[#111114]" />
              <span>FOR FILM CREWS &amp; CONCERT TEAMS</span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-[64px] font-black tracking-tight leading-[1.06] text-[#111114]">
              专业影视器材
              <br />
              <span className="inline-block bg-[#F5D000] px-2.5 py-0.5 mt-1.5">
                批量直达片场
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#4A4A55] leading-relaxed">
              面向<strong className="text-[#111114] font-bold">影视剧组</strong>、
              <strong className="text-[#111114] font-bold">大型演播</strong>与
              <strong className="text-[#111114] font-bold">演唱会粉丝团</strong>
              。全系电影主机、超远摄大炮与千瓦级重光实拍展示、所见即所得；在线点选自动核算天数总价，并一键生成正式租赁协议对接客服签约。
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onJumpToCatalog}
                className="group inline-flex items-center gap-3 px-6 sm:px-7 py-4 bg-[#111114] hover:bg-[#23232A] text-white font-bold text-sm sm:text-base transition-all cursor-pointer active:scale-[0.98]"
              >
                <span>进入全图选型库</span>
                <span className="w-6 h-6 bg-[#F5D000] text-[#111114] flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5">
                  <ArrowDownRight className="w-4 h-4 stroke-[2.5]" />
                </span>
              </button>

              <button
                type="button"
                onClick={onJumpToBundles}
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-4 bg-white hover:bg-[#F5D000]/25 text-[#111114] border border-[#111114]/20 hover:border-[#111114] font-semibold text-sm sm:text-base transition-all cursor-pointer"
              >
                <Layers className="w-4 h-4" />
                <span>剧组 / 粉丝团一键套组</span>
              </button>
            </div>

            {/* Highlight Feature Card: 800/day Assistant = Zero Deposit */}
            <div className="mt-6 bg-white border border-[#111114]/15 p-5 sm:p-6 shadow-[0_12px_30px_-20px_rgba(17,17,20,0.2)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#DCFCE7] text-[#15803D] text-[11px] font-bold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    选助理直接免押金
                  </span>
                  <span className="font-mono text-xs font-bold text-[#111114]">
                    ¥{BRAND_INFO.assistantDailyRate} / 天
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#4A4A55] leading-relaxed">
                  可加选荧野专业设备助理随器材进场，全程负责管理装卸与技术指导，
                  <strong className="text-[#111114]">直接免除全部押金</strong>。
                </p>
              </div>
              <button
                type="button"
                onClick={onEnableAssistantAndOpenCart}
                className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#F5D000] hover:bg-[#E2BE00] text-[#111114] font-bold text-xs transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>开启免押选型</span>
              </button>
            </div>
          </div>

          {/* Right Gallery Collage: Cinema Visual + 4 Real Gear Specimens */}
          <div className="lg:col-span-6 space-y-4">
            {/* Editorial Cinema Set Photo */}
            <div className="relative aspect-[16/9] bg-[#111114] overflow-hidden border border-[#111114]/15 group">
              <img
                src="./images/hero-cinema.jpg"
                alt="荧野 FIREFLY 电影摄影机与重光片场实景"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111114]/80 via-transparent to-transparent" />
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono">
                <span className="px-2 py-1 bg-[#111114]/80 backdrop-blur text-[#F5D000]">
                  FIREFLY CINEMA LINE
                </span>
                <span className="px-2 py-1 bg-white/90 text-[#111114] font-bold">
                  片场实测 · 满电出库
                </span>
              </div>
              <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between text-white">
                <div>
                  <div className="text-xs font-mono text-[#F5D000]">FEATURED DEPLOYMENT</div>
                  <div className="text-sm sm:text-base font-bold mt-0.5">
                    全画幅电影机群 · 演唱会超远射大炮 · 千瓦级重光矩阵
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Flagship Real Gear Specimen Cards (Bright Gallery Strip) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {showcaseGear.map((gear) => (
                <button
                  key={gear.id}
                  type="button"
                  onClick={() => onQuickSelectGear(gear.category)}
                  className="group text-left bg-white border border-[#111114]/12 hover:border-[#111114] p-2.5 transition-all cursor-pointer gear-card"
                >
                  <div className="aspect-[4/3] bg-white flex items-center justify-center overflow-hidden mb-2">
                    <img
                      src={gear.image}
                      alt={gear.name}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#8A8A94]">
                    <span>{gear.code}</span>
                    <ArrowUpRight className="w-3 h-3 text-[#111114] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="text-xs font-bold text-[#111114] truncate mt-0.5">
                    {gear.name.replace('全画幅电影摄影机', '').trim()}
                  </div>
                  <div className="font-mono text-xs font-bold text-[#111114] mt-1 tabular-nums">
                    {formatRMB(gear.price)}
                    <span className="text-[10px] font-normal text-[#7E7E8A]">/天</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* High-Contrast Kinetic Ticker Band */}
      <div className="bg-[#111114] text-white py-3 overflow-hidden border-y border-[#111114]">
        <div className="animate-marquee flex items-center gap-10 text-xs font-mono tracking-[0.14em]">
          {[...marqueeItems, ...marqueeItems].map((text, i) => (
            <span key={i} className="inline-flex items-center gap-4 whitespace-nowrap">
              <span className="w-1.5 h-1.5 bg-[#F5D000]" />
              <span className="text-white/90">{text}</span>
            </span>
          ))}
        </div>
      </div>

      {/* 4 Architectural Trust Pillars */}
      <div className="border-b border-[#111114]/10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#111114]/10">
          {TRUST_PILLARS.map((pillar) => (
            <div key={pillar.index} className="p-6 sm:p-7 space-y-2">
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="px-1.5 py-0.5 bg-[#F5D000] text-[#111114] font-bold">
                  {pillar.index}
                </span>
                <span className="text-[#8A8A94] tracking-wider">{pillar.subtitle}</span>
              </div>
              <h3 className="text-base font-bold text-[#111114] pt-1">{pillar.title}</h3>
              <p className="text-xs sm:text-[13px] text-[#5B5B66] leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
