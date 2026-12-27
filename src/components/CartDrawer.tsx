import React, { useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  Calendar,
  ShieldCheck,
  FileText,
  Sparkles,
  ShoppingBag,
  Share2,
  Check,
} from 'lucide-react';
import { BRAND_INFO } from '../data/brand';
import {
  OrderPricing,
  addDaysToDateStr,
  formatRMB,
} from '../utils/agreement';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  pricing: OrderPricing;
  days: number;
  onDaysChange: (nextDays: number) => void;
  startDate: string;
  onStartDateChange: (nextDate: string) => void;
  withAssistant: boolean;
  onToggleAssistant: (next: boolean) => void;
  onUpdateQty: (equipmentId: string, nextQty: number) => void;
  onClearCart: () => void;
  onGenerateAgreement: () => void;
  shareUrl: string;
}

const QUICK_DAYS = [1, 2, 3, 5, 7];

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  pricing,
  days,
  onDaysChange,
  startDate,
  onStartDateChange,
  withAssistant,
  onToggleAssistant,
  onUpdateQty,
  onClearCart,
  onGenerateAgreement,
  shareUrl,
}) => {
  const [copiedShare, setCopiedShare] = useState(false);

  if (!isOpen) return null;

  const endDate = addDaysToDateStr(startDate, days);
  const hasItems = pricing.totalPieceCount > 0;

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareUrl;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2400);
  };

  return (
    <div className="no-print fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#111114]/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Light Editorial Drawer Panel */}
      <aside className="relative z-10 w-full max-w-lg bg-[#F4F3EF] border-l border-[#111114]/15 h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="px-5 py-4 bg-white border-b border-[#111114]/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 bg-[#111114] text-[#F5D000] flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </span>
            <div>
              <h2 className="text-base font-black text-[#111114] leading-none">
                我的器材箱
              </h2>
              <p className="text-[11px] font-mono text-[#767682] mt-1">
                已选 {pricing.totalPieceCount} 件 · 实时核算并生成协议
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {hasItems && (
              <button
                type="button"
                onClick={onClearCart}
                className="px-2.5 py-1.5 text-xs font-medium text-[#767682] hover:text-red-600 transition-colors cursor-pointer"
              >
                清空
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="关闭器材箱"
              className="p-2 text-[#5B5B66] hover:text-[#111114] border border-[#111114]/15 bg-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
          {/* Rental Duration & Date Controls */}
          <div className="border border-[#111114]/12 bg-white p-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#111114] tracking-wider uppercase">
                <Calendar className="w-3.5 h-3.5" />
                租赁档期设置
              </span>
              <span className="text-xs font-mono text-[#5B5B66]">
                预计归还：{endDate}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-medium text-[#5B5B66] mb-1.5">
                  起租日期
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => onStartDateChange(e.target.value)}
                  className="w-full px-3 py-2 bg-[#F4F3EF] border border-[#111114]/15 focus:border-[#111114] focus:outline-none text-xs font-mono text-[#111114]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#5B5B66] mb-1.5">
                  租赁天数
                </label>
                <div className="flex items-center border border-[#111114]/15 bg-[#F4F3EF]">
                  <button
                    type="button"
                    onClick={() => onDaysChange(Math.max(1, days - 1))}
                    className="w-9 h-[34px] flex items-center justify-center text-[#111114] hover:bg-black/5 cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <input
                    type="number"
                    min={1}
                    max={90}
                    value={days}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      onDaysChange(
                        Number.isNaN(val) ? 1 : Math.min(90, Math.max(1, val))
                      );
                    }}
                    className="w-full h-[34px] bg-transparent text-center font-mono text-sm font-bold text-[#111114] tabular-nums focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                  <button
                    type="button"
                    onClick={() => onDaysChange(Math.min(90, days + 1))}
                    className="w-9 h-[34px] flex items-center justify-center bg-[#F5D000] text-[#111114] hover:bg-[#E2BE00] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {QUICK_DAYS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => onDaysChange(d)}
                  className={`flex-1 py-1.5 text-xs font-mono font-bold transition-colors cursor-pointer ${
                    days === d
                      ? 'bg-[#111114] text-[#F5D000]'
                      : 'bg-[#F4F3EF] text-[#5B5B66] hover:text-[#111114]'
                  }`}
                >
                  {d}天
                </button>
              ))}
            </div>
          </div>

          {/* Tech Assistant Zero-Deposit Toggle */}
          <div
            onClick={() => onToggleAssistant(!withAssistant)}
            role="switch"
            aria-checked={withAssistant}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onToggleAssistant(!withAssistant);
              }
            }}
            className={`p-4 border-2 transition-all cursor-pointer select-none ${
              withAssistant
                ? 'border-[#16A34A] bg-[#F0FDF4]'
                : 'border-[#111114]/15 bg-white hover:border-[#111114]'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <Sparkles
                    className={`w-4 h-4 ${
                      withAssistant ? 'text-[#15803D]' : 'text-[#111114]'
                    }`}
                  />
                  <span className="text-sm font-black text-[#111114]">
                    随行设备助理服务（¥{BRAND_INFO.assistantDailyRate}/天）
                  </span>
                </div>
                <p className="text-xs text-[#4A4A55] leading-relaxed">
                  专业设备助理随器材进场，负责管理装卸与现场指导。
                  <strong className="text-[#15803D] font-bold">
                    选配助理后直接免押金！
                  </strong>
                </p>
              </div>

              <div
                className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 mt-0.5 ${
                  withAssistant ? 'bg-[#16A34A]' : 'bg-[#D4D4DC]'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                    withAssistant ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </div>
            </div>

            <div className="mt-3 pt-2.5 border-t border-black/10 flex items-center justify-between text-xs font-mono">
              {withAssistant ? (
                <>
                  <span className="inline-flex items-center gap-1 text-[#15803D] font-bold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    已开启全单免押金
                  </span>
                  <span className="text-[#111114] font-bold tabular-nums">
                    +{formatRMB(pricing.assistantFee)}（{days}天）
                  </span>
                </>
              ) : (
                <>
                  <span className="text-[#5B5B66]">未选助理：签约后向客服支付押金</span>
                  <span className="font-bold text-[#111114] underline decoration-[#F5D000] decoration-2">
                    点击开启免押 →
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Selected Gear List with Real Thumbnails */}
          {!hasItems ? (
            <div className="border border-dashed border-[#111114]/25 bg-white p-8 text-center space-y-3">
              <p className="text-sm font-bold text-[#111114]">器材箱还是空的</p>
              <p className="text-xs text-[#6E6E78]">
                请在画廊点选电影机、长焦大炮、影视灯，或直接一键导入剧组/粉丝团套组。
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-bold bg-[#111114] text-[#F5D000] cursor-pointer"
              >
                去画廊挑选器材
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {pricing.gearEntries.length > 0 && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-mono text-[#5B5B66]">
                    <span>外拍 / 剧组器材（按 {days} 天计费）</span>
                    <span className="font-bold text-[#111114]">
                      日租 {formatRMB(pricing.gearDailyTotal)}
                    </span>
                  </div>
                  {pricing.gearEntries.map(({ item, qty }) => (
                    <div
                      key={item.id}
                      className="p-3 bg-white border border-[#111114]/12 flex items-center gap-3"
                    >
                      {/* Mini Product Thumbnail */}
                      <div className="w-14 h-11 shrink-0 border border-[#111114]/10 bg-white overflow-hidden flex items-center justify-center">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-contain p-0.5"
                          />
                        ) : (
                          <div
                            className="w-full h-full"
                            style={{ background: item.swatch || '#E5E5E5' }}
                          />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="text-xs sm:text-sm font-bold text-[#111114] truncate">
                          {item.name}
                        </div>
                        <div className="text-[11px] font-mono text-[#6E6E78] mt-0.5 tabular-nums">
                          {formatRMB(item.price)}/天 × {qty} × {days}天 ={' '}
                          <span className="font-bold text-[#111114]">
                            {formatRMB(item.price * qty * days)}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <div className="inline-flex items-center border border-[#111114]/20 bg-[#F4F3EF]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, qty - 1)}
                            className="w-6 h-7 flex items-center justify-center text-[#111114] hover:bg-black/5 cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center font-mono text-xs font-bold text-[#111114] tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, Math.min(99, qty + 1))}
                            className="w-6 h-7 flex items-center justify-center bg-[#F5D000] text-[#111114] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 0)}
                          aria-label="移除该设备"
                          className="p-1 text-[#8A8A94] hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {pricing.studioEntries.length > 0 && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-mono text-[#5B5B66]">
                    <span>无影棚档期（按选定档期计费）</span>
                    <span className="font-bold text-[#111114]">
                      小计 {formatRMB(pricing.studioTotal)}
                    </span>
                  </div>
                  {pricing.studioEntries.map(({ item, qty }) => (
                    <div
                      key={item.id}
                      className="p-3 bg-white border border-[#111114]/12 flex items-center gap-3"
                    >
                      <div className="w-14 h-11 shrink-0 border border-[#111114]/10 overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs sm:text-sm font-bold text-[#111114] truncate">
                          {item.name}
                        </div>
                        <div className="text-[11px] font-mono text-[#6E6E78] mt-0.5 tabular-nums">
                          {formatRMB(item.price)}/{item.unit} × {qty} ={' '}
                          <span className="font-bold text-[#111114]">
                            {formatRMB(item.price * qty)}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <div className="inline-flex items-center border border-[#111114]/20 bg-[#F4F3EF]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, qty - 1)}
                            className="w-6 h-7 flex items-center justify-center text-[#111114] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center font-mono text-xs font-bold text-[#111114] tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, Math.min(20, qty + 1))}
                            className="w-6 h-7 flex items-center justify-center bg-[#F5D000] text-[#111114] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 0)}
                          aria-label="移除该档期"
                          className="p-1 text-[#8A8A94] hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Sticky Cost Breakdown & Actions */}
        <div className="p-5 border-t border-[#111114]/15 bg-white space-y-3.5">
          <div className="space-y-1.5 text-xs">
            {pricing.gearRentalTotal > 0 && (
              <div className="flex justify-between text-[#5B5B66]">
                <span>
                  器材租金（{formatRMB(pricing.gearDailyTotal)}/天 × {days}天）
                </span>
                <span className="font-mono font-bold text-[#111114] tabular-nums">
                  {formatRMB(pricing.gearRentalTotal)}
                </span>
              </div>
            )}
            {pricing.studioTotal > 0 && (
              <div className="flex justify-between text-[#5B5B66]">
                <span>无影棚档期费用</span>
                <span className="font-mono font-bold text-[#111114] tabular-nums">
                  {formatRMB(pricing.studioTotal)}
                </span>
              </div>
            )}
            {withAssistant && (
              <div className="flex justify-between text-[#15803D] font-semibold">
                <span>
                  随行设备助理（¥{BRAND_INFO.assistantDailyRate}/天 × {days}天）
                </span>
                <span className="font-mono tabular-nums">
                  {formatRMB(pricing.assistantFee)}
                </span>
              </div>
            )}
            <div className="flex justify-between text-[#5B5B66]">
              <span>押金说明</span>
              <span
                className={`font-bold ${
                  withAssistant ? 'text-[#15803D]' : 'text-[#111114]'
                }`}
              >
                {withAssistant ? '¥0（已选助理·免押金）' : '签约后向客服支付押金'}
              </span>
            </div>
          </div>

          <div className="pt-2.5 border-t border-[#111114]/12 flex items-baseline justify-between">
            <span className="text-sm font-bold text-[#111114]">预估费用合计</span>
            <span className="font-mono text-3xl font-black text-[#111114] tabular-nums">
              {formatRMB(pricing.grandTotal)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {hasItems && (
              <button
                type="button"
                onClick={handleCopyShareLink}
                title="复制当前选型清单链接发给剧组或团队成员核对"
                className="shrink-0 py-3.5 px-3.5 border border-[#111114]/20 hover:border-[#111114] text-[#111114] bg-[#F4F3EF] text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                {copiedShare ? (
                  <>
                    <Check className="w-4 h-4 text-[#16A34A]" />
                    <span className="text-[#15803D]">已复制</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4" />
                    <span>分享清单</span>
                  </>
                )}
              </button>
            )}
            <button
              type="button"
              disabled={!hasItems}
              onClick={onGenerateAgreement}
              className="flex-1 py-3.5 px-4 bg-[#111114] hover:bg-[#F5D000] disabled:bg-[#E4E2DC] disabled:text-[#8A8A94] text-white hover:text-[#111114] font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer disabled:cursor-not-allowed active:scale-[0.99]"
            >
              <FileText className="w-4 h-4 stroke-[2.2]" />
              <span>生成租赁协议模板</span>
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
};
