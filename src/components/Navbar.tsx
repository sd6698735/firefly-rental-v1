import React from 'react';
import { ShoppingBag, PhoneCall, ShieldCheck } from 'lucide-react';
import { formatRMB } from '../utils/agreement';

interface NavbarProps {
  totalPieceCount: number;
  grandTotal: number;
  withAssistant: boolean;
  onOpenCart: () => void;
  onOpenContact: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  totalPieceCount,
  grandTotal,
  withAssistant,
  onOpenCart,
  onOpenContact,
}) => {
  return (
    <header className="no-print fixed top-0 inset-x-0 z-40 border-b border-[#111114]/10 bg-[#F4F3EF]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Mark */}
        <a href="#top" className="flex items-center gap-3 group shrink-0">
          <div className="relative w-8 h-8 flex items-center justify-center bg-[#111114] group-hover:bg-[#F5D000] transition-colors duration-300">
            <span className="w-2.5 h-2.5 bg-[#F5D000] group-hover:bg-[#111114] transition-colors" />
            <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 bg-[#F5D000] border border-[#F4F3EF]" />
          </div>
          <div className="flex flex-col leading-none">
            <div className="flex items-baseline gap-2">
              <span className="text-base sm:text-lg font-black tracking-wider text-[#111114]">
                荧野
              </span>
              <span className="font-mono text-xs sm:text-sm font-bold tracking-[0.22em] text-[#111114] bg-[#F5D000] px-1.5 py-0.5">
                FIREFLY
              </span>
            </div>
            <span className="text-[10px] font-mono tracking-[0.16em] text-[#6E6E78] hidden sm:block mt-1">
              CINEMA RENTAL VAULT · NANJING
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm text-[#4A4A55] font-medium shrink-0">
          <a
            href="#catalog"
            className="whitespace-nowrap hover:text-[#111114] transition-colors tracking-wide"
          >
            器材选型库
          </a>
          <a
            href="#bundles"
            className="whitespace-nowrap hover:text-[#111114] transition-colors tracking-wide"
          >
            批量套组
          </a>
          <a
            href="#works"
            className="whitespace-nowrap hover:text-[#111114] transition-colors tracking-wide"
          >
            大客户实战
          </a>
          <a
            href="#studio"
            className="whitespace-nowrap hover:text-[#111114] transition-colors tracking-wide"
          >
            无影棚空间
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onOpenContact}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#111114] bg-white hover:bg-[#111114] hover:text-white border border-[#111114]/15 transition-colors cursor-pointer"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>对接客服</span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="relative inline-flex items-center gap-2.5 px-3.5 sm:px-4 py-2 bg-[#111114] hover:bg-[#23232A] text-white font-semibold text-xs sm:text-sm transition-all cursor-pointer active:scale-[0.98]"
          >
            <ShoppingBag className="w-4 h-4 text-[#F5D000]" />
            <span className="font-bold tracking-wide">器材箱</span>
            <span className="font-mono font-bold tabular-nums px-1.5 py-0.5 bg-[#F5D000] text-[#111114] text-xs leading-none">
              {totalPieceCount}
            </span>
            {grandTotal > 0 && (
              <span className="hidden sm:inline font-mono font-semibold tabular-nums text-xs text-white/90 border-l border-white/20 pl-2">
                {formatRMB(grandTotal)}
              </span>
            )}
            {withAssistant && (
              <span
                title="已选随行助理·免押金"
                className="hidden lg:inline-flex items-center gap-0.5 text-[10px] font-bold bg-[#16A34A] text-white px-1.5 py-0.5"
              >
                <ShieldCheck className="w-3 h-3" />
                免押
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
