import React, { useState } from 'react';
import { X, PhoneCall, Copy, Check, MapPin, Clock, MessageCircle } from 'lucide-react';
import { BRAND_INFO } from '../data/brand';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [copiedPhone, setCopiedPhone] = useState(false);

  if (!isOpen) return null;

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_INFO.phone);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = BRAND_INFO.phone;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2400);
  };

  return (
    <div className="no-print fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-[#111114]/70 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-md border-2 border-[#111114] bg-white p-6 sm:p-7 space-y-5 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="inline-block px-2 py-0.5 bg-[#F5D000] text-[#111114] text-[11px] font-mono font-bold tracking-wider uppercase">
              DIRECT DISPATCH · 客服直连
            </div>
            <h3 className="text-xl font-black text-[#111114] mt-2">
              联系荧野 FIREFLY 核档签约
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭弹窗"
            className="p-1.5 text-[#5B5B66] hover:text-[#111114] border border-[#111114]/15 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Direct Phone & WeChat Number Block */}
        <div className="p-4 bg-[#F4F3EF] border border-[#111114]/15 space-y-3">
          <div className="flex items-center justify-between text-xs text-[#5B5B66]">
            <span className="inline-flex items-center gap-1.5 text-[#111114] font-bold">
              <MessageCircle className="w-3.5 h-3.5" />
              客服电话 / 微信同号
            </span>
            <span className="font-mono text-[11px]">极速核档</span>
          </div>

          <div className="font-mono text-3xl font-black tracking-wider text-[#111114] tabular-nums">
            {BRAND_INFO.phone}
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <button
              type="button"
              onClick={handleCopyPhone}
              className={`py-2.5 px-3 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                copiedPhone
                  ? 'bg-[#16A34A] text-white'
                  : 'bg-[#111114] hover:bg-[#F5D000] text-white hover:text-[#111114]'
              }`}
            >
              {copiedPhone ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>已复制微信号</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>复制添加微信</span>
                </>
              )}
            </button>

            <a
              href={`tel:${BRAND_INFO.phone}`}
              className="py-2.5 px-3 text-xs font-bold border border-[#111114]/20 bg-white text-[#111114] hover:border-[#111114] inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <PhoneCall className="w-4 h-4" />
              <span>一键拨打电话</span>
            </a>
          </div>
        </div>

        {/* WeChat Official Account Workflow Guidance */}
        <div className="p-4 bg-[#FAF9F6] border border-[#111114]/10 space-y-2 text-xs text-[#4A4A55] leading-relaxed">
          <div className="font-bold text-[#111114]">微信公众号 / 签约流转指引</div>
          <p>1. 在器材画廊点选设备并设置天数 → 点击「生成租赁协议模板」。</p>
          <p>
            2. 点击「复制清单发客服」，直接粘贴发送给客服微信或公众号后台，客服核对库存后即可完成签约并安排押金或助理免押出库。
          </p>
        </div>

        {/* Location & Hours */}
        <div className="space-y-2 text-xs text-[#5B5B66] pt-2 border-t border-[#111114]/10">
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-[#111114] shrink-0" />
            <span>库房与无影棚坐标：{BRAND_INFO.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-[#111114] shrink-0" />
            <span>{BRAND_INFO.serviceHours}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
