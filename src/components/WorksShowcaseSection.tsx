import React from 'react';
import { ArrowUpRight, MapPin, Award, Camera } from 'lucide-react';
import { PORTFOLIO_WORKS } from '../data/brand';
import { CategoryId } from '../data/equipment';

interface WorksShowcaseSectionProps {
  onExploreGear: (category: CategoryId | 'all') => void;
}

export const WorksShowcaseSection: React.FC<WorksShowcaseSectionProps> = ({
  onExploreGear,
}) => {
  return (
    <section
      id="works"
      className="no-print py-16 sm:py-24 bg-[#111114] text-white bg-darkroom-grid border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.2em] text-[#A0A0AC]">
              <span className="px-1.5 py-0.5 bg-[#F5D000] text-[#111114] font-bold">03</span>
              <span>DARKROOM SCREENING · 实战与原创影像</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
              大客户实战与团队原创作品
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#A8A8B4] leading-relaxed">
            经得起央视级大型演播检验的硬件稳定性，源于我们本身就是一线实战影像创作者。每一套出库器材，都以片场真实交付标准整备。
          </p>
        </div>

        {/* Featured Banner Case: 央视好物上海站 */}
        <div className="mb-8 border border-[#F5D000]/35 bg-[#18181E] overflow-hidden grid lg:grid-cols-12">
          <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[380px] bg-black overflow-hidden">
            <img
              src={PORTFOLIO_WORKS[0].image}
              alt={PORTFOLIO_WORKS[0].title}
              className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#18181E] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#18181E]/85" />
            <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 bg-[#F5D000] text-[#111114] text-xs font-bold tracking-wide">
              <Award className="w-3.5 h-3.5" />
              <span>核心大客户背书</span>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-mono text-[#9A9AA6]">
                <span className="text-[#F5D000]">{PORTFOLIO_WORKS[0].tag}</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {PORTFOLIO_WORKS[0].location} · {PORTFOLIO_WORKS[0].year}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                {PORTFOLIO_WORKS[0].title}
              </h3>

              <p className="text-sm text-[#C2C2CC] leading-relaxed">
                {PORTFOLIO_WORKS[0].summary}
              </p>

              <div className="pt-2">
                <div className="text-[11px] font-mono text-[#8A8A96] uppercase tracking-wider mb-2">
                  现场主力部署设备
                </div>
                <div className="flex flex-wrap gap-2">
                  {PORTFOLIO_WORKS[0].gearUsed.map((g) => (
                    <span
                      key={g}
                      className="px-2.5 py-1 text-xs font-mono bg-white/[0.07] border border-white/10 text-[#F0F0F5]"
                    >
                      {g}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs text-[#9A9AA6]">{PORTFOLIO_WORKS[0].role}</span>
              <button
                type="button"
                onClick={() => onExploreGear('led')}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#F5D000] hover:underline cursor-pointer"
              >
                <span>选同款演播设备</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Secondary 2 Portfolio Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {PORTFOLIO_WORKS.slice(1).map((work, index) => (
            <article
              key={work.id}
              className="group border border-white/12 bg-[#18181E] overflow-hidden flex flex-col justify-between hover:border-[#F5D000]/50 transition-colors"
            >
              <div>
                <div className="relative aspect-[16/10] bg-black overflow-hidden">
                  <img
                    src={work.image}
                    alt={work.title}
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#18181E] via-transparent to-black/25" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-mono">
                    <span className="px-2 py-0.5 bg-[#111114]/85 border border-white/15 text-[#F5D000]">
                      {work.tag}
                    </span>
                    <span className="text-white/90">
                      {work.location} · {work.year}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <h3 className="text-xl font-bold text-white group-hover:text-[#F5D000] transition-colors">
                    {work.title}
                  </h3>
                  <p className="text-sm text-[#B2B2BE] leading-relaxed">{work.summary}</p>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {work.gearUsed.map((g) => (
                      <span
                        key={g}
                        className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-mono bg-white/[0.06] text-[#DDDDE5]"
                      >
                        <Camera className="w-3 h-3 text-[#F5D000]" />
                        {g}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-[#9A9AA6]">{work.role}</span>
                <button
                  type="button"
                  onClick={() => onExploreGear(index === 0 ? 'lens' : 'cinema')}
                  className="inline-flex items-center gap-1 font-semibold text-[#F5D000] hover:underline cursor-pointer"
                >
                  <span>{index === 0 ? '挑选演唱会大炮' : '浏览电影机群'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
