import React, { useMemo, useState } from 'react';
import {
  Search,
  Plus,
  Minus,
  Video,
  Aperture,
  Sun,
  Zap,
  Sliders,
  Palette,
  Cpu,
  Building2,
  X,
  CheckCircle2,
  MessageSquarePlus,
  Maximize2,
} from 'lucide-react';
import {
  CATEGORIES,
  CategoryId,
  EQUIPMENT_CATALOG,
  EquipmentItem,
} from '../data/equipment';
import { formatRMB } from '../utils/agreement';

interface EquipmentCatalogSectionProps {
  cartQuantities: Record<string, number>;
  onUpdateQty: (equipmentId: string, nextQty: number) => void;
  onOpenContact: () => void;
  activeCategory: CategoryId | 'all';
  onCategoryChange: (category: CategoryId | 'all') => void;
}

const CATEGORY_ICONS: Record<CategoryId, React.ReactNode> = {
  cinema: <Video className="w-4 h-4" />,
  lens: <Aperture className="w-4 h-4" />,
  led: <Sun className="w-4 h-4" />,
  strobe: <Zap className="w-4 h-4" />,
  modifier: <Sliders className="w-4 h-4" />,
  backdrop: <Palette className="w-4 h-4" />,
  accessory: <Cpu className="w-4 h-4" />,
  studio: <Building2 className="w-4 h-4" />,
};

const SCENE_FILTERS = [
  { id: 'all', label: '全部场景' },
  { id: '演唱会热选', label: '演唱会大炮 / 追拍' },
  { id: '剧组主力', label: '剧组主力' },
  { id: '直播重光', label: '大型直播 / 重光' },
  { id: '棚拍标配', label: '商业棚拍' },
] as const;

export const EquipmentCatalogSection: React.FC<EquipmentCatalogSectionProps> = ({
  cartQuantities,
  onUpdateQty,
  onOpenContact,
  activeCategory,
  onCategoryChange,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sceneTag, setSceneTag] = useState<string>('all');
  const [onlySelected, setOnlySelected] = useState(false);
  const [previewItem, setPreviewItem] = useState<EquipmentItem | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: EQUIPMENT_CATALOG.length };
    EQUIPMENT_CATALOG.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return counts;
  }, []);

  const selectedCountByCategory = useMemo(() => {
    const counts: Record<string, number> = {};
    EQUIPMENT_CATALOG.forEach((item) => {
      const q = cartQuantities[item.id] || 0;
      if (q > 0) {
        counts[item.category] = (counts[item.category] || 0) + q;
      }
    });
    return counts;
  }, [cartQuantities]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return EQUIPMENT_CATALOG.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (sceneTag !== 'all' && !item.tags?.includes(sceneTag as never)) return false;
      if (onlySelected && !(cartQuantities[item.id] > 0)) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.subCategory.toLowerCase().includes(q) ||
        (item.notes && item.notes.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, sceneTag, onlySelected, searchQuery, cartQuantities]);

  const activeCategoryMeta = CATEGORIES.find((c) => c.id === activeCategory);

  return (
    <section
      id="catalog"
      className="no-print py-16 sm:py-24 border-b border-[#111114]/10 bg-[#F4F3EF]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.2em] text-[#5B5B66]">
              <span className="px-1.5 py-0.5 bg-[#111114] text-[#F5D000] font-bold">02</span>
              <span>EQUIPMENT GALLERY · {EQUIPMENT_CATALOG.length} ITEMS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#111114]">
              器材选型画廊 · 实时报价
            </h2>
          </div>

          {/* Search Input */}
          <div className="w-full lg:w-96 relative">
            <Search className="w-4 h-4 text-[#767682] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜型号：FX6、200-600、M1200、RS4、V口..."
              className="w-full pl-10 pr-9 py-3 bg-white border border-[#111114]/20 focus:border-[#111114] focus:outline-none text-sm text-[#111114] placeholder:text-[#8A8A94] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="清空搜索"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#767682] hover:text-[#111114] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Sticky Light Category Tabs (Mobile Horizontal Swipe + Desktop Full Wrap) */}
        <div className="sticky top-16 z-30 -mx-4 px-4 sm:mx-0 sm:px-0 py-3.5 bg-[#F4F3EF]/95 backdrop-blur-xl border-y border-[#111114]/12 mb-6">
          <div className="flex items-center gap-2 overflow-x-auto sm:overflow-visible sm:flex-wrap no-scrollbar pb-1 sm:pb-0">
            <button
              type="button"
              onClick={() => onCategoryChange('all')}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold border transition-all cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-[#111114] text-white border-[#111114]'
                  : 'bg-white text-[#3C3C46] border-[#111114]/12 hover:border-[#111114]'
              }`}
            >
              <span>全部器材</span>
              <span
                className={`font-mono text-[11px] ${
                  activeCategory === 'all' ? 'text-[#F5D000]' : 'text-[#8A8A94]'
                }`}
              >
                {categoryCounts.all}
              </span>
            </button>

            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              const selectedInCat = selectedCountByCategory[cat.id] || 0;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onCategoryChange(cat.id)}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#111114] text-white border-[#111114] font-bold'
                      : 'bg-white text-[#3C3C46] border-[#111114]/12 hover:border-[#111114]'
                  }`}
                >
                  <span className={isActive ? 'text-[#F5D000]' : 'text-[#111114]'}>
                    {CATEGORY_ICONS[cat.id]}
                  </span>
                  <span>{cat.label}</span>
                  <span
                    className={`font-mono text-[11px] ${
                      isActive ? 'text-white/70' : 'text-[#8A8A94]'
                    }`}
                  >
                    {categoryCounts[cat.id]}
                  </span>
                  {selectedInCat > 0 && (
                    <span
                      className={`font-mono text-[10px] font-bold px-1.5 py-0.5 leading-none ${
                        isActive
                          ? 'bg-[#F5D000] text-[#111114]'
                          : 'bg-[#16A34A] text-white'
                      }`}
                    >
                      已选{selectedInCat}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Scene Quick Filter Pills */}
          <div className="flex items-center justify-between gap-3 mt-3 pt-2.5 border-t border-[#111114]/8 flex-wrap">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {SCENE_FILTERS.map((sf) => (
                <button
                  key={sf.id}
                  type="button"
                  onClick={() => setSceneTag(sf.id)}
                  className={`shrink-0 px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    sceneTag === sf.id
                      ? 'bg-[#F5D000] text-[#111114] font-bold'
                      : 'bg-white text-[#5B5B66] border border-[#111114]/10 hover:text-[#111114]'
                  }`}
                >
                  {sf.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 text-xs shrink-0 pr-1">
              <button
                type="button"
                onClick={() => setOnlySelected((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 border font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  onlySelected
                    ? 'border-[#16A34A] bg-[#DCFCE7] text-[#15803D]'
                    : 'border-[#111114]/15 bg-white text-[#5B5B66] hover:text-[#111114]'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>只看已选</span>
              </button>
              <span className="font-mono text-[#767682] hidden sm:inline whitespace-nowrap">
                共 {filteredItems.length} 项
              </span>
            </div>
          </div>
        </div>

        {/* Category Narrative Banner */}
        {activeCategoryMeta && (
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 py-3 bg-white border-l-4 border-[#F5D000] border-y border-r border-[#111114]/10">
            <div>
              <span className="font-mono text-xs font-bold text-[#111114] mr-2">
                {activeCategoryMeta.index} · {activeCategoryMeta.enLabel}
              </span>
              <span className="text-sm text-[#4A4A55]">{activeCategoryMeta.description}</span>
            </div>
          </div>
        )}

        {/* Gallery Equipment Grid */}
        {filteredItems.length === 0 ? (
          <div className="border border-[#111114]/12 bg-white p-12 text-center space-y-4">
            <p className="text-base text-[#3C3C46]">当前筛选条件下暂无匹配器材。</p>
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSceneTag('all');
                  setOnlySelected(false);
                  onCategoryChange('all');
                }}
                className="px-4 py-2 text-xs font-bold bg-[#F4F3EF] hover:bg-[#111114] hover:text-white text-[#111114] transition-colors cursor-pointer"
              >
                重置全部筛选
              </button>
              <button
                type="button"
                onClick={onOpenContact}
                className="px-4 py-2 text-xs font-bold bg-[#F5D000] text-[#111114] cursor-pointer"
              >
                联系客服调配未列机型
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {filteredItems.map((item) => (
              <EquipmentCard
                key={item.id}
                item={item}
                qty={cartQuantities[item.id] || 0}
                onUpdateQty={onUpdateQty}
                onPreview={setPreviewItem}
              />
            ))}
          </div>
        )}

        {/* Expanding Warehouse Custom Request Strip */}
        <div className="mt-10 border border-dashed border-[#111114]/30 bg-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#111114] tracking-wider">
              <MessageSquarePlus className="w-4 h-4 text-[#111114]" />
              <span>MORE GEAR IN WAREHOUSE · 库房持续扩充中</span>
            </div>
            <p className="text-sm text-[#4A4A55]">
              当前在线画廊收录常备主力型号，库房仍有更多电影机、镜头与大批量同型号设备陆续录入。若未找到目标型号，可在生成协议时直接备注，或联系客服定制调配。
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenContact}
            className="shrink-0 px-5 py-3 bg-[#111114] hover:bg-[#F5D000] text-white hover:text-[#111114] text-xs sm:text-sm font-bold transition-all cursor-pointer"
          >
            定制机型 / 批量询档
          </button>
        </div>
      </div>

      {/* Equipment Lightbox Quick Preview Modal */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111114]/75 backdrop-blur-sm"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="bg-white border border-[#111114]/20 max-w-lg w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#111114]/10">
              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="font-bold text-[#111114]">{previewItem.code}</span>
                <span className="text-[#8A8A94]">· {previewItem.subCategory}</span>
              </div>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="关闭大图预览"
                className="p-1 text-[#5B5B66] hover:text-[#111114] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="aspect-[4/3] bg-white p-6 flex items-center justify-center border-b border-[#111114]/10">
              {previewItem.image ? (
                <img
                  src={previewItem.image}
                  alt={previewItem.name}
                  className={`w-full h-full ${
                    previewItem.isStudio ? 'object-cover' : 'object-contain'
                  }`}
                />
              ) : (
                <BackdropVisual item={previewItem} large />
              )}
            </div>

            <div className="p-5 space-y-4">
              <div>
                <h3 className="text-xl font-black text-[#111114]">{previewItem.name}</h3>
                {previewItem.notes && (
                  <p className="text-sm text-[#4A4A55] mt-1.5 leading-relaxed">
                    {previewItem.notes}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#111114]/10">
                <div>
                  <span className="font-mono text-2xl font-black text-[#111114] tabular-nums">
                    {formatRMB(previewItem.price)}
                  </span>
                  <span className="text-xs font-mono text-[#767682]">
                    {' '}
                    / {previewItem.unit}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const current = cartQuantities[previewItem.id] || 0;
                    onUpdateQty(previewItem.id, current + 1);
                    setPreviewItem(null);
                  }}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#111114] hover:bg-[#F5D000] text-white hover:text-[#111114] text-xs font-bold transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>加入器材箱（+1）</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

const BackdropVisual: React.FC<{ item: EquipmentItem; large?: boolean }> = ({
  item,
  large,
}) => {
  return (
    <div
      className={`w-full h-full flex flex-col items-center justify-center bg-[#F4F3EF] ${
        large ? 'p-6' : 'p-4'
      }`}
    >
      {/* Studio Crossbar */}
      <div className="w-[78%] h-1.5 bg-[#2A2A32] rounded-full shadow-sm relative flex justify-between px-2">
        <span className="w-2 h-2.5 bg-[#111114] -mt-0.5" />
        <span className="w-2 h-2.5 bg-[#111114] -mt-0.5" />
      </div>
      {/* Hanging Backdrop Swatch with Realistic Drape Shading */}
      <div
        className="w-[72%] flex-1 backdrop-drape shadow-md border-x border-b border-black/10"
        style={{ background: item.swatch || '#E5E5E5' }}
      />
      {/* Floor shadow */}
      <div className="w-[74%] h-2 bg-gradient-to-b from-black/12 to-transparent" />
    </div>
  );
};

interface EquipmentCardProps {
  item: EquipmentItem;
  qty: number;
  onUpdateQty: (equipmentId: string, nextQty: number) => void;
  onPreview: (item: EquipmentItem) => void;
}

const EquipmentCard: React.FC<EquipmentCardProps> = React.memo(
  ({ item, qty, onUpdateQty, onPreview }) => {
    const isSelected = qty > 0;

    return (
      <div
        className={`gear-card group flex flex-col justify-between bg-white border overflow-hidden ${
          isSelected
            ? 'border-[#111114] ring-2 ring-[#F5D000] shadow-lg'
            : 'border-[#111114]/12 hover:border-[#111114]/45'
        }`}
      >
        {/* Top Selection Accent Strip */}
        {isSelected && (
          <div className="bg-[#F5D000] text-[#111114] px-3 py-1 flex items-center justify-between text-[11px] font-mono font-bold">
            <span>已加入器材箱</span>
            <span>数量 × {qty}</span>
          </div>
        )}

        <div>
          {/* 4:3 High-Resolution Product Photo Stage */}
          <div
            onClick={() => onPreview(item)}
            className="relative aspect-[4/3] bg-white border-b border-[#111114]/8 overflow-hidden cursor-zoom-in"
          >
            {item.image ? (
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.06] ${
                  item.isStudio ? 'object-cover' : 'object-contain p-3'
                }`}
              />
            ) : (
              <BackdropVisual item={item} />
            )}

            {/* Top Left Code Badge */}
            <span className="absolute top-2.5 left-2.5 px-1.5 py-0.5 bg-[#F4F3EF]/90 backdrop-blur text-[10px] font-mono font-semibold text-[#5B5B66]">
              {item.code}
            </span>

            {/* Top Right Scene Tag */}
            {item.tags && item.tags.length > 0 && (
              <span
                className={`absolute top-2.5 right-2.5 px-2 py-0.5 text-[10px] font-bold ${
                  item.tags[0] === '演唱会热选'
                    ? 'bg-[#F5D000] text-[#111114]'
                    : item.tags[0] === '直播重光'
                      ? 'bg-[#111114] text-[#F5D000]'
                      : 'bg-[#111114] text-white'
                }`}
              >
                {item.tags[0]}
              </span>
            )}

            {/* Hover Zoom Cue */}
            <span className="absolute bottom-2 right-2 w-7 h-7 bg-[#111114]/75 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Maximize2 className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* Info Body */}
          <div className="p-4 space-y-1.5">
            <div className="text-[11px] font-mono text-[#767682]">{item.subCategory}</div>
            <h3 className="text-sm sm:text-[15px] font-bold text-[#111114] leading-snug">
              {item.name}
            </h3>
            {item.notes && (
              <p className="text-xs text-[#646470] leading-relaxed line-clamp-2">
                {item.notes}
              </p>
            )}
          </div>
        </div>

        {/* Bottom Price & Quick Stepper */}
        <div className="px-4 py-3.5 bg-[#FAF9F6] border-t border-[#111114]/8 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-0.5">
            <span className="font-mono text-lg sm:text-xl font-black text-[#111114] tabular-nums">
              {formatRMB(item.price)}
            </span>
            <span className="text-[11px] font-mono text-[#767682]">/{item.unit}</span>
          </div>

          {!isSelected ? (
            <button
              type="button"
              onClick={() => onUpdateQty(item.id, 1)}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold bg-[#111114] hover:bg-[#F5D000] text-white hover:text-[#111114] transition-colors cursor-pointer active:scale-[0.97]"
            >
              <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>加入</span>
            </button>
          ) : (
            <div className="inline-flex items-center border border-[#111114] bg-white">
              <button
                type="button"
                onClick={() => onUpdateQty(item.id, qty - 1)}
                aria-label="减少数量"
                className="w-7 h-7 flex items-center justify-center text-[#111114] hover:bg-[#F4F3EF] cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <input
                type="number"
                min={0}
                max={99}
                value={qty}
                onChange={(e) => {
                  const val = parseInt(e.target.value, 10);
                  onUpdateQty(
                    item.id,
                    Number.isNaN(val) ? 0 : Math.min(99, Math.max(0, val))
                  );
                }}
                aria-label={`${item.name} 数量`}
                className="w-9 h-7 bg-transparent text-center font-mono text-xs font-bold text-[#111114] tabular-nums focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
              <button
                type="button"
                onClick={() => onUpdateQty(item.id, Math.min(99, qty + 1))}
                aria-label="增加数量"
                className="w-7 h-7 flex items-center justify-center bg-[#F5D000] text-[#111114] hover:bg-[#E2BE00] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }
);
