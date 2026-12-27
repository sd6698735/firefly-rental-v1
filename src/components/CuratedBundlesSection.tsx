import React from 'react';
import { Plus, Check, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { CURATED_BUNDLES, CuratedBundle, EQUIPMENT_CATALOG } from '../data/equipment';
import { formatRMB } from '../utils/agreement';

interface CuratedBundlesSectionProps {
  onApplyBundle: (bundle: CuratedBundle) => void;
  recentlyAppliedBundleId: string | null;
}

export const CuratedBundlesSection: React.FC<CuratedBundlesSectionProps> = ({
  onApplyBundle,
  recentlyAppliedBundleId,
}) => {
  const equipmentMap = React.useMemo(() => {
    return new Map(EQUIPMENT_CATALOG.map((item) => [item.id, item]));
  }, []);

  return (
    <section
      id="bundles"
      className="no-print py-16 sm:py-20 border-b border-[#111114]/10 bg-[#F4F3EF]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.2em] text-[#5B5B66]">
              <span className="px-1.5 py-0.5 bg-[#111114] text-[#F5D000] font-bold">01</span>
              <span>CURATED BULK KITS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#111114]">
              剧组与粉丝团 · 一键批量方案
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#5B5B66] leading-relaxed">
            围绕大型演播、商业剧组及演唱会追拍高频刚需预设。一键整组导入器材箱，仍可随时增减任意单品数量。
          </p>
        </div>

        {/* Bundle Cards */}
        <div className="grid lg:grid-cols-3 gap-6">
          {CURATED_BUNDLES.map((bundle) => {
            const dailyTotal = bundle.items.reduce((sum, entry) => {
              const eq = equipmentMap.get(entry.equipmentId);
              return sum + (eq ? eq.price * entry.qty : 0);
            }, 0);
            const isApplied = recentlyAppliedBundleId === bundle.id;
            const previewGear = bundle.items
              .slice(0, 4)
              .map((entry) => equipmentMap.get(entry.equipmentId))
              .filter((x): x is NonNullable<typeof x> => Boolean(x));

            return (
              <div
                key={bundle.id}
                className="group flex flex-col justify-between bg-white border border-[#111114]/12 hover:border-[#111114] transition-all duration-300 gear-card"
              >
                <div>
                  {/* Top Real Product Photo Mosaic Strip */}
                  <div className="grid grid-cols-4 gap-px bg-[#E8E6DF] border-b border-[#111114]/10">
                    {previewGear.map((eq) => (
                      <div
                        key={eq.id}
                        className="aspect-square bg-white p-2 flex items-center justify-center overflow-hidden"
                      >
                        <img
                          src={eq.image}
                          alt={eq.name}
                          loading="lazy"
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="font-mono text-[11px] font-bold tracking-wider px-2 py-0.5 bg-[#F4F3EF] text-[#111114] border border-[#111114]/10">
                        {bundle.badge}
                      </span>
                      {bundle.recommendAssistant && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#15803D] bg-[#DCFCE7] px-2 py-0.5">
                          <ShieldCheck className="w-3 h-3" />
                          配助理免押
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="text-xl font-black text-[#111114] leading-snug">
                        {bundle.title}
                      </h3>
                      <p className="text-xs font-mono text-[#767682] mt-1">{bundle.audience}</p>
                    </div>

                    <p className="text-sm text-[#4A4A55] leading-relaxed">{bundle.description}</p>

                    {/* Included Items Breakdown */}
                    <div className="pt-3 border-t border-[#111114]/8 space-y-1.5">
                      <div className="text-[11px] font-mono text-[#8A8A94] uppercase tracking-wider mb-1.5">
                        套组包含明细
                      </div>
                      {bundle.items.map((entry) => {
                        const eq = equipmentMap.get(entry.equipmentId);
                        if (!eq) return null;
                        return (
                          <div
                            key={entry.equipmentId}
                            className="flex items-center justify-between text-xs text-[#2B2B33]"
                          >
                            <span className="truncate pr-2">{eq.name}</span>
                            <span className="font-mono font-bold text-[#111114] bg-[#F5D000]/45 px-1.5 py-0.2 shrink-0">
                              ×{entry.qty}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Footer Price & Action */}
                <div className="px-6 py-4 bg-[#FAF9F6] border-t border-[#111114]/10 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-[11px] font-mono text-[#767682]">套组日租合计</div>
                    <div className="font-mono text-2xl font-black text-[#111114] tabular-nums">
                      {formatRMB(dailyTotal)}
                      <span className="text-xs font-normal text-[#767682]"> / 天</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onApplyBundle(bundle)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-bold transition-all cursor-pointer active:scale-[0.97] ${
                      isApplied
                        ? 'bg-[#16A34A] text-white'
                        : 'bg-[#111114] hover:bg-[#F5D000] text-white hover:text-[#111114]'
                    }`}
                  >
                    {isApplied ? (
                      <>
                        <Check className="w-4 h-4 stroke-[2.5]" />
                        <span>已加入器材箱</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4 stroke-[2.5]" />
                        <span>整组加入</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
