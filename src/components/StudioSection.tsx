import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Plus,
  Check,
  Sparkles,
  Maximize2,
  Clock,
  Users,
} from 'lucide-react';
import { EQUIPMENT_CATALOG, STUDIO_FREE_EQUIPMENT } from '../data/equipment';
import { formatRMB } from '../utils/agreement';

interface StudioSectionProps {
  cartQuantities: Record<string, number>;
  onUpdateQty: (equipmentId: string, nextQty: number) => void;
}

export const StudioSection: React.FC<StudioSectionProps> = ({
  cartQuantities,
  onUpdateQty,
}) => {
  const [showFreeList, setShowFreeList] = useState(false);

  const studioItems = EQUIPMENT_CATALOG.filter((item) => item.isStudio);

  return (
    <section
      id="studio"
      className="no-print py-16 sm:py-24 border-b border-[#111114]/10 bg-[#F4F3EF]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7 space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.2em] text-[#5B5B66]">
              <span className="px-1.5 py-0.5 bg-[#111114] text-[#F5D000] font-bold">04</span>
              <span>CYCLORAMA STUDIO · 南京江宁</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#111114]">
              5.5 × 5 × 6m 常规无影棚
            </h2>
            <p className="text-sm sm:text-base text-[#4A4A55] leading-relaxed">
              6 米高挑无影弧墙空间，水电网、独立化妆间及基础清洁全包，无隐形消费。
              <strong className="text-[#111114] font-bold bg-[#F5D000]/45 px-1">
                预约租棚即可免费畅用棚内 42 款常亮灯、引闪灯、柔光箱、旗板及造型风机。
              </strong>
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-3 gap-3 font-mono">
            <div className="border border-[#111114]/12 bg-white p-3.5">
              <Maximize2 className="w-4 h-4 text-[#111114] mb-2" />
              <div className="text-base sm:text-lg font-black text-[#111114]">5.5×5×6m</div>
              <div className="text-[11px] text-[#767682]">宽×深×高</div>
            </div>
            <div className="border border-[#111114]/12 bg-white p-3.5">
              <Clock className="w-4 h-4 text-[#111114] mb-2" />
              <div className="text-base sm:text-lg font-black text-[#111114]">+30 min</div>
              <div className="text-[11px] text-[#767682]">提前免费筹备</div>
            </div>
            <div className="border border-[#111114]/12 bg-white p-3.5">
              <Users className="w-4 h-4 text-[#111114] mb-2" />
              <div className="text-base sm:text-lg font-black text-[#111114]">6人标准</div>
              <div className="text-[11px] text-[#767682]">超员60元/人</div>
            </div>
          </div>
        </div>

        {/* Real White Cyclorama Photo + 6 Pricing Tiers */}
        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 relative border border-[#111114]/15 bg-white overflow-hidden min-h-[340px] flex flex-col justify-between">
            <img
              src="./images/studio-cyclorama.jpg"
              alt="荧野 FIREFLY 5.5x5x6m 亮白无影棚实景"
              className="w-full h-full object-cover absolute inset-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111114]/85 via-transparent to-[#111114]/25" />

            <div className="relative z-10 p-5 flex items-center justify-between">
              <span className="px-2.5 py-1 bg-[#111114]/85 backdrop-blur font-mono text-[11px] text-[#F5D000] font-bold">
                9:00 — 22:00 开放
              </span>
              <span className="px-2.5 py-1 bg-white/90 font-mono text-[11px] text-[#111114] font-bold">
                提前1日免费改期
              </span>
            </div>

            <div className="relative z-10 p-5 space-y-1.5 text-white">
              <div className="text-xs font-mono text-[#F5D000] font-bold">
                5.5m W × 5.0m D × 6.0m H · TRANSPARENT BOOKING
              </div>
              <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                预约支付 20% 档期定金即可锁定档期；独立化妆间与全部 42 款棚内常亮灯/闪光灯及附件免费开放使用（需自备化妆用品）。
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3.5">
            {studioItems.map((tier) => {
              const qty = cartQuantities[tier.id] || 0;
              const isSelected = qty > 0;
              return (
                <div
                  key={tier.id}
                  className={`p-5 border flex flex-col justify-between transition-all bg-white ${
                    isSelected
                      ? 'border-[#111114] ring-2 ring-[#F5D000]'
                      : 'border-[#111114]/12 hover:border-[#111114]/45'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#767682]">
                      <span>{tier.code}</span>
                      <span>{tier.subCategory}</span>
                    </div>
                    <h3 className="mt-1.5 text-base font-bold text-[#111114]">
                      {tier.name.replace('常规无影棚 · ', '')}
                    </h3>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#111114]/8 flex items-center justify-between gap-2">
                    <div>
                      <span className="font-mono text-2xl font-black text-[#111114] tabular-nums">
                        {formatRMB(tier.price)}
                      </span>
                      <span className="text-xs font-mono text-[#767682]"> / {tier.unit}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(tier.id, isSelected ? qty + 1 : 1)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#F5D000] text-[#111114]'
                          : 'bg-[#111114] hover:bg-[#F5D000] text-white hover:text-[#111114]'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                          <span>已加 ×{qty}（+1）</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                          <span>加入档期</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Expandable Free Studio Equipment List */}
        <div className="mt-6 border border-[#111114]/12 bg-white">
          <button
            type="button"
            onClick={() => setShowFreeList((prev) => !prev)}
            className="w-full px-5 sm:px-6 py-4 flex items-center justify-between text-left hover:bg-[#FAF9F6] transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 bg-[#F5D000] text-[#111114] flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4" />
              </span>
              <div>
                <span className="text-sm sm:text-base font-bold text-[#111114]">
                  查看租棚免费使用器材清单（共 42 款）
                </span>
                <span className="hidden sm:inline text-xs text-[#767682] ml-3">
                  含 SZ300R / QT600III / 150cm深抛 / 魔术腿 / 旗板 / 造型风机等
                </span>
              </div>
            </div>
            <span className="text-[#111114] font-bold inline-flex items-center gap-1 text-xs font-mono shrink-0">
              <span>{showFreeList ? '收起' : '展开清单'}</span>
              {showFreeList ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </span>
          </button>

          {showFreeList && (
            <div className="px-5 sm:px-6 pb-6 pt-4 border-t border-[#111114]/10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 bg-[#FAF9F6]">
              {STUDIO_FREE_EQUIPMENT.map((group) => (
                <div key={group.group} className="space-y-2.5">
                  <h4 className="text-xs font-mono font-bold text-[#111114] bg-[#F5D000]/45 inline-block px-2 py-0.5">
                    {group.group}
                  </h4>
                  <ul className="space-y-1.5 text-xs text-[#3C3C46]">
                    {group.items.map((name) => (
                      <li key={name} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-[#111114] mt-1.5 shrink-0" />
                        <span>{name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
