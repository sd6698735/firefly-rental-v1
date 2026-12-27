import React from 'react';
import { MapPin, PhoneCall, ArrowUp } from 'lucide-react';
import { BRAND_INFO } from '../data/brand';

interface FooterProps {
  onOpenContact: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenContact }) => {
  return (
    <footer className="no-print bg-white border-t border-[#111114]/12 pt-14 pb-28 sm:pb-24 text-[#111114]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-[#111114]/10">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-baseline gap-2.5">
              <span className="text-2xl font-black text-[#111114] tracking-wider">荧野</span>
              <span className="font-mono text-sm font-bold tracking-[0.24em] bg-[#F5D000] text-[#111114] px-2 py-0.5">
                FIREFLY
              </span>
            </div>
            <p className="text-sm text-[#5B5B66] leading-relaxed max-w-sm">
              立足南京江宁，辐射长三角的影视器材批量租赁与影棚制片中心。服务商业剧组、大型演播与巡演粉丝团，让专业设备成为创作的可靠底气。
            </p>
          </div>

          <div className="md:col-span-4 space-y-3 text-sm">
            <div className="font-mono text-xs font-bold text-[#111114] tracking-widest uppercase">
              CONTACT &amp; LOCATION
            </div>
            <div className="flex items-center gap-2 text-[#4A4A55]">
              <MapPin className="w-4 h-4 text-[#111114] shrink-0" />
              <span>{BRAND_INFO.location}</span>
            </div>
            <div className="flex items-center gap-2 text-[#4A4A55] font-mono">
              <PhoneCall className="w-4 h-4 text-[#111114] shrink-0" />
              <a href={`tel:${BRAND_INFO.phone}`} className="hover:text-[#111114] font-semibold">
                {BRAND_INFO.phone}（微信同号）
              </a>
            </div>
            <button
              type="button"
              onClick={onOpenContact}
              className="mt-2 inline-flex items-center gap-2 px-4 py-2 text-xs font-bold bg-[#111114] hover:bg-[#F5D000] text-white hover:text-[#111114] transition-colors cursor-pointer"
            >
              打开客服直连名片
            </button>
          </div>

          <div className="md:col-span-3 space-y-3 text-sm">
            <div className="font-mono text-xs font-bold text-[#111114] tracking-widest uppercase">
              NAVIGATION
            </div>
            <ul className="space-y-2 text-[#5B5B66]">
              <li>
                <a href="#catalog" className="hover:text-[#111114] transition-colors">
                  103项在线器材画廊
                </a>
              </li>
              <li>
                <a href="#bundles" className="hover:text-[#111114] transition-colors">
                  剧组与粉丝团批量套组
                </a>
              </li>
              <li>
                <a href="#works" className="hover:text-[#111114] transition-colors">
                  央视好物案例与原创作品
                </a>
              </li>
              <li>
                <a href="#studio" className="hover:text-[#111114] transition-colors">
                  5.5×5×6m 无影棚预约
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#767682]">
          <div>© {new Date().getFullYear()} 荧野 FIREFLY · ALL RIGHTS RESERVED</div>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-[#111114] font-bold hover:underline"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
};
