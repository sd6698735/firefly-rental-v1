import React from 'react';
import { ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';
import { formatRMB } from '../utils/agreement';

interface MobileCartBarProps {
  totalPieceCount: number;
  grandTotal: number;
  days: number;
  withAssistant: boolean;
  onOpenCart: () => void;
  onGenerateAgreement: () => void;
}

export const MobileCartBar: React.FC<MobileCartBarProps> = ({
  totalPieceCount,
  grandTotal,
  days,
  withAssistant,
  onOpenCart,
  onGenerateAgreement,
}) => {
  if (totalPieceCount === 0) return null;

  return (
    <div className="no-print fixed bottom-0 inset-x-0 z-40 border-t-2 border-[#F5D000] bg-[#111114]/96 backdrop-blur-xl px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-12px_32px_rgba(17,17,20,0.3)]">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onOpenCart}
          className="flex items-center gap-3 text-left min-w-0 cursor-pointer"
        >
          <div className="relative w-10 h-10 bg-white/10 border border-[#F5D000]/70 flex items-center justify-center shrink-0">
            <ShoppingBag className="w-5 h-5 text-[#F5D000]" />
            <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 bg-[#F5D000] text-[#111114] font-mono text-[11px] font-black flex items-center justify-center">
              {totalPieceCount}
            </span>
          </div>
          <div className="min-w-0">
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-lg sm:text-xl font-black text-white tabular-nums">
                {formatRMB(grandTotal)}
              </span>
              <span className="font-mono text-[11px] text-[#A0A0AC]">
                {days}天预估
              </span>
            </div>
            <div className="text-[11px] text-[#B8B8C4] flex items-center gap-1.5 truncate">
              {withAssistant ? (
                <span className="inline-flex items-center gap-1 text-[#4ADE80] font-semibold">
                  <ShieldCheck className="w-3 h-3" />
                  含设备助理 · 免押金
                </span>
              ) : (
                <span>点此展开器材箱调整天数或开启助理免押</span>
              )}
            </div>
          </div>
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="hidden sm:inline-flex px-4 py-2.5 text-xs font-semibold border border-white/25 text-white hover:border-[#F5D000] hover:text-[#F5D000] transition-colors cursor-pointer"
          >
            明细 / 天数
          </button>
          <button
            type="button"
            onClick={onGenerateAgreement}
            className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 bg-[#F5D000] hover:bg-[#FFE633] text-[#111114] font-black text-xs sm:text-sm transition-all cursor-pointer active:scale-[0.98]"
          >
            <span>生成租赁协议</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
