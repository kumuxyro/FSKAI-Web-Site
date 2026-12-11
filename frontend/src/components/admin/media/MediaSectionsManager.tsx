import React, { useState } from 'react';
import {
  Layers,
  Upload,
  RefreshCw,
  Image as ImageIcon,
  ArrowUp,
  ArrowDown,
  Unlink,
  Check,
  Search,
  CheckCircle2,
  Loader2,
  Plus,
} from 'lucide-react';
import { AdminModal } from '../common/AdminModal';
import {
  WebsiteMediaSlotItem,
  ManagedMediaAsset,
  assignAdminMediaToSlotApi,
  unassignAdminMediaFromSlotApi,
  reorderAdminMediaApi,
} from '../../../services/api';

interface MediaSectionsManagerProps {
  slots: WebsiteMediaSlotItem[];
  allAssets: ManagedMediaAsset[];
  onOpenUploadForSlot: (slotKey: string) => void;
  onReplaceAsset: (asset: ManagedMediaAsset) => void;
  onRefreshAll: (toastMessage?: string) => Promise<void>;
}

export const MediaSectionsManager: React.FC<MediaSectionsManagerProps> = ({
  slots,
  allAssets,
  onOpenUploadForSlot,
  onReplaceAsset,
  onRefreshAll,
}) => {
  const [pageFilter, setPageFilter] = useState<string>('All');
  const [pickerSlot, setPickerSlot] = useState<WebsiteMediaSlotItem | null>(null);
  const [pickerSelectedIds, setPickerSelectedIds] = useState<string[]>([]);
  const [pickerSearch, setPickerSearch] = useState('');
  const [busyAction, setBusyAction] = useState<string | null>(null);

  const pages = ['All', ...Array.from(new Set(slots.map((s) => s.page)))];
  const visibleSlots =
    pageFilter === 'All' ? slots : slots.filter((s) => s.page === pageFilter);

  const openPicker = (slot: WebsiteMediaSlotItem) => {
    setPickerSlot(slot);
    setPickerSelectedIds(slot.assignedMedia.map((m) => m.mediaId));
    setPickerSearch('');
  };

  const togglePickerSelection = (mediaId: string) => {
    if (!pickerSlot) return;
    if (pickerSlot.mode === 'single') {
      setPickerSelectedIds([mediaId]);
    } else {
      setPickerSelectedIds((prev) =>
        prev.includes(mediaId) ? prev.filter((id) => id !== mediaId) : [...prev, mediaId]
      );
    }
  };

  const handleConfirmAssign = async () => {
    if (!pickerSlot || pickerSelectedIds.length === 0) return;
    setBusyAction(`assign-${pickerSlot.key}`);
    try {
      const res = await assignAdminMediaToSlotApi(pickerSlot.key, pickerSelectedIds);
      setPickerSlot(null);
      await onRefreshAll(res.message);
    } catch (err: any) {
      await onRefreshAll(err?.message || 'Failed to assign image.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleUnassign = async (slotKey: string, mediaId: string) => {
    setBusyAction(`unassign-${slotKey}-${mediaId}`);
    try {
      const res = await unassignAdminMediaFromSlotApi(slotKey, mediaId);
      await onRefreshAll(res.message);
    } finally {
      setBusyAction(null);
    }
  };

  const handleMoveOrder = async (
    slot: WebsiteMediaSlotItem,
    index: number,
    direction: 'up' | 'down'
  ) => {
    const list = [...slot.assignedMedia];
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= list.length) return;

    const [moved] = list.splice(index, 1);
    list.splice(targetIdx, 0, moved);

    setBusyAction(`reorder-${slot.key}`);
    try {
      const res = await reorderAdminMediaApi(
        list.map((m) => m.mediaId),
        slot.key
      );
      await onRefreshAll(res.message);
    } finally {
      setBusyAction(null);
    }
  };

  const filteredPickerAssets = allAssets.filter((a) => {
    if (!pickerSearch.trim()) return true;
    const q = pickerSearch.toLowerCase();
    return (
      a.title.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q) ||
      a.caption.toLowerCase().includes(q) ||
      a.tags.some((t) => t.toLowerCase().includes(q))
    );
  });

  const previewCandidate =
    pickerSlot?.mode === 'single' && pickerSelectedIds[0]
      ? allAssets.find((a) => a.mediaId === pickerSelectedIds[0])
      : null;

  return (
    <div className="space-y-5">
      {/* Page Filter Pills */}
      <div className="p-4 bg-[#0D0D0E] border border-white/10 rounded-2xl flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold text-zinc-400 mr-1 flex items-center gap-1.5">
          <Layers className="w-4 h-4 text-[#E50914]" /> Filter by Website Page:
        </span>
        {pages.map((page) => (
          <button
            key={page}
            onClick={() => setPageFilter(page)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              pageFilter === page
                ? 'bg-[#E50914] text-white shadow-md shadow-red-600/20'
                : 'bg-[#141418] text-zinc-400 hover:text-white border border-white/5'
            }`}
          >
            {page}
          </button>
        ))}
      </div>

      {/* Sections Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {visibleSlots.map((slot) => {
          const isSingle = slot.mode === 'single';
          const activeSingle = isSingle ? slot.assignedMedia[0] : null;

          return (
            <div
              key={slot.key}
              className="bg-[#0D0D0E] border border-white/10 hover:border-white/20 rounded-2xl p-5 flex flex-col justify-between gap-4 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-bold text-zinc-300 uppercase">
                        {slot.page}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          isSingle
                            ? 'bg-[#E50914]/15 text-red-300 border border-[#E50914]/30'
                            : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                        }`}
                      >
                        {isSingle ? 'Single Image Slot' : `Multi-Photo Gallery (${slot.assignedCount})`}
                      </span>
                    </div>
                    <h3 className="text-sm font-extrabold text-white">{slot.label}</h3>
                    <p className="text-xs text-zinc-400 mt-0.5 leading-relaxed">{slot.description}</p>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500 shrink-0">
                    {slot.recommendedSize}
                  </span>
                </div>

                {/* Single Image Preview */}
                {isSingle ? (
                  <div className="relative rounded-xl overflow-hidden border border-white/10 bg-black aspect-video group">
                    <img
                      src={activeSingle?.optimizedUrl || activeSingle?.url || slot.defaultUrl}
                      alt={activeSingle?.altText || slot.defaultAlt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-white truncate">
                          {activeSingle?.title || slot.defaultTitle}
                        </p>
                        <p className="text-[10px] text-zinc-300 truncate">
                          {activeSingle
                            ? `Active Media ID: ${activeSingle.mediaId} • v${activeSingle.version}`
                            : 'Using built-in default fallback'}
                        </p>
                      </div>
                      {activeSingle && (
                        <span className="px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/40 text-[10px] font-bold text-emerald-300 shrink-0">
                          LIVE
                        </span>
                      )}
                    </div>
                  </div>
                ) : (
                  /* Multi-Image Gallery Strip with Reorder Controls */
                  <div className="space-y-2">
                    {slot.assignedMedia.length === 0 ? (
                      <div className="p-6 rounded-xl border border-dashed border-white/10 text-center text-xs text-zinc-500">
                        No photos assigned to this gallery section yet.
                      </div>
                    ) : (
                      <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                        {slot.assignedMedia.map((item, idx) => (
                          <div
                            key={item.mediaId}
                            className="flex items-center gap-3 p-2 rounded-xl bg-[#141418] border border-white/5"
                          >
                            <span className="text-[10px] font-mono text-zinc-500 w-5 text-center">
                              #{idx + 1}
                            </span>
                            <img
                              src={item.thumbnailUrl || item.url}
                              alt={item.altText || item.title}
                              loading="lazy"
                              className="w-16 h-11 rounded-lg object-cover border border-white/10 shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-bold text-white truncate">{item.title}</p>
                              <p className="text-[10px] text-zinc-400 truncate">
                                {item.caption || item.category} • v{item.version}
                              </p>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                disabled={idx === 0 || busyAction === `reorder-${slot.key}`}
                                onClick={() => handleMoveOrder(slot, idx, 'up')}
                                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 text-zinc-300 cursor-pointer"
                                title="Move Up"
                              >
                                <ArrowUp className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                disabled={
                                  idx === slot.assignedMedia.length - 1 ||
                                  busyAction === `reorder-${slot.key}`
                                }
                                onClick={() => handleMoveOrder(slot, idx, 'down')}
                                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 text-zinc-300 cursor-pointer"
                                title="Move Down"
                              >
                                <ArrowDown className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => onReplaceAsset(item)}
                                className="p-1.5 rounded-lg bg-white/5 hover:bg-[#E50914] text-zinc-300 hover:text-white cursor-pointer"
                                title="Replace Image File"
                              >
                                <RefreshCw className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                disabled={busyAction === `unassign-${slot.key}-${item.mediaId}`}
                                onClick={() => handleUnassign(slot.key, item.mediaId)}
                                className="p-1.5 rounded-lg bg-white/5 hover:bg-red-600/80 text-zinc-400 hover:text-white cursor-pointer"
                                title="Remove from this section"
                              >
                                <Unlink className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Action Footer */}
              <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-white/10">
                {isSingle && activeSingle ? (
                  <button
                    type="button"
                    onClick={() => onReplaceAsset(activeSingle)}
                    className="px-3.5 py-2 rounded-xl bg-[#E50914] hover:bg-red-500 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-lg shadow-red-600/20 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Replace Image
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenUploadForSlot(slot.key)}
                    className="px-3.5 py-2 rounded-xl bg-[#E50914] hover:bg-red-500 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-lg shadow-red-600/20 cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" /> Upload New Photo(s)
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => openPicker(slot)}
                  className="px-3.5 py-2 rounded-xl bg-[#18181D] hover:bg-zinc-800 border border-white/10 text-zinc-200 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {isSingle ? (
                    <>
                      <ImageIcon className="w-3.5 h-3.5 text-[#E50914]" /> Select from Library
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5 text-[#E50914]" /> Add from Library
                    </>
                  )}
                </button>

                {isSingle && (
                  <button
                    type="button"
                    onClick={() => onOpenUploadForSlot(slot.key)}
                    className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" /> Upload & Assign
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Section Image Picker & Preview Modal */}
      <AdminModal
        isOpen={!!pickerSlot}
        onClose={() => setPickerSlot(null)}
        title={pickerSlot ? `Assign Image → ${pickerSlot.label}` : 'Select Image'}
        subtitle={
          pickerSlot?.mode === 'single'
            ? 'Select an image, preview it, and publish live to this section.'
            : 'Select one or more photos from the Media Library to add to this gallery section.'
        }
        maxWidth="2xl"
      >
        {pickerSlot && (
          <div className="space-y-4">
            {/* Search Library */}
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={pickerSearch}
                onChange={(e) => setPickerSearch(e.target.value)}
                placeholder="Search Media Library by title, category, or tags..."
                className="w-full pl-9 pr-4 py-2 bg-[#16161A] border border-white/10 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914]"
              />
            </div>

            {/* Live Preview for Single Slot */}
            {previewCandidate && (
              <div className="p-3 rounded-xl bg-[#111115] border border-[#E50914]/40 flex flex-col sm:flex-row items-center gap-3">
                <img
                  src={previewCandidate.thumbnailUrl || previewCandidate.url}
                  alt={previewCandidate.title}
                  className="w-32 h-20 rounded-lg object-cover border border-white/10 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-bold uppercase text-[#E50914]">
                    Selected Preview for {pickerSlot.label}
                  </span>
                  <p className="text-sm font-bold text-white truncate">{previewCandidate.title}</p>
                  <p className="text-xs text-zinc-400 truncate">
                    {previewCandidate.caption || previewCandidate.altText}
                  </p>
                </div>
              </div>
            )}

            {/* Selectable Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-80 overflow-y-auto pr-1">
              {filteredPickerAssets.map((item) => {
                const selected = pickerSelectedIds.includes(item.mediaId);
                return (
                  <button
                    key={item.mediaId}
                    type="button"
                    onClick={() => togglePickerSelection(item.mediaId)}
                    className={`relative rounded-xl overflow-hidden border text-left transition-all cursor-pointer ${
                      selected
                        ? 'border-[#E50914] ring-2 ring-[#E50914]/40 bg-[#E50914]/10'
                        : 'border-white/10 bg-[#141418] hover:border-white/30'
                    }`}
                  >
                    <div className="aspect-video bg-black relative">
                      <img
                        src={item.thumbnailUrl || item.url}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      {selected && (
                        <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#E50914] text-white flex items-center justify-center shadow-lg">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </div>
                    <div className="p-2">
                      <p className="text-[11px] font-bold text-white truncate">{item.title}</p>
                      <p className="text-[10px] text-zinc-400 truncate">{item.category}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-3 border-t border-white/10">
              <span className="text-xs text-zinc-400">
                {pickerSelectedIds.length} image(s) selected
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPickerSlot(null)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-zinc-300"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={pickerSelectedIds.length === 0 || !!busyAction}
                  onClick={handleConfirmAssign}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-[#E50914] hover:bg-red-500 disabled:opacity-50 text-white inline-flex items-center gap-2 cursor-pointer"
                >
                  {busyAction ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4" />
                  )}
                  Save & Publish Live
                </button>
              </div>
            </div>
          </div>
        )}
      </AdminModal>
    </div>
  );
};
