import React, { useState, useEffect, useRef } from 'react';
import {
  RefreshCw,
  Upload,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  Loader2,
  Eye,
  Copy,
  Check,
  ExternalLink,
  Layers,
  Calendar,
  HardDrive,
  Maximize2,
} from 'lucide-react';
import { AdminModal } from '../common/AdminModal';
import {
  ManagedMediaAsset,
  WebsiteMediaSlotItem,
  ManagedMediaVisibility,
  replaceAdminMediaFileApi,
  updateAdminMediaDetailsApi,
} from '../../../services/api';
import { formatBytes } from './MediaUploadModal';

// ==========================================
// 1. REPLACE IMAGE MODAL
// ==========================================
interface MediaReplaceModalProps {
  asset: ManagedMediaAsset | null;
  onClose: () => void;
  onReplaced: (updated: ManagedMediaAsset, message: string) => void;
}

export const MediaReplaceModal: React.FC<MediaReplaceModalProps> = ({
  asset,
  onClose,
  onReplaced,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [newFile, setNewFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setNewFile(null);
    setProgress(0);
    setError(null);
    setPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
  }, [asset?.mediaId]);

  const handleSelectFile = (file: File | undefined) => {
    if (!file) return;
    setError(null);
    if (!/\.(jpe?g|png|webp|gif)$/i.test(file.name) && !file.type.startsWith('image/')) {
      setError('Unsupported file type. Select a JPG, JPEG, PNG, WEBP, or GIF photograph.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('Replacement image exceeds the 10 MB limit.');
      return;
    }
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setNewFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleReplaceSubmit = async () => {
    if (!asset || !newFile) return;
    setUploading(true);
    setProgress(10);
    setError(null);
    try {
      const res = await replaceAdminMediaFileApi(asset.mediaId, newFile, (pct) => setProgress(pct));
      onReplaced(res.data, res.message);
      onClose();
    } catch (err: any) {
      setError(err?.message || 'Failed to replace image.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <AdminModal
      isOpen={!!asset}
      onClose={() => !uploading && onClose()}
      title="Replace Website Image"
      subtitle="Upload a new photograph to replace this image everywhere it is used — no code changes or redeployment needed."
      maxWidth="2xl"
    >
      {asset && (
        <div className="space-y-5">
          {error && (
            <div className="p-3 rounded-xl bg-red-600/15 border border-red-500/40 text-red-200 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Where this image is used */}
          <div className="p-3.5 rounded-xl bg-[#121216] border border-white/10 space-y-2">
            <p className="text-xs font-bold text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#E50914]" />
              Live Website Locations That Will Update Automatically
            </p>
            {asset.usedInSlots && asset.usedInSlots.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {asset.usedInSlots.map((slot) => (
                  <span
                    key={slot.key}
                    className="px-2.5 py-1 rounded-lg bg-[#E50914]/15 border border-[#E50914]/35 text-[11px] text-red-200 font-semibold"
                  >
                    {slot.label}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-xs text-zinc-400">
                Not yet assigned to a live section. Replacing updates media ID{' '}
                <code className="text-zinc-200">{asset.mediaId}</code> in the Media Library.
              </p>
            )}
          </div>

          {/* Side-by-side comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                Current Image (v{asset.version})
              </span>
              <div className="aspect-video rounded-xl overflow-hidden border border-white/10 bg-black">
                <img
                  src={asset.optimizedUrl || asset.url}
                  alt={asset.altText || asset.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs text-zinc-300 font-semibold truncate">{asset.title}</p>
            </div>

            <div className="space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#E50914]">
                New Replacement Photograph (v{asset.version + 1})
              </span>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif,.jpg,.jpeg,.png,.webp,.gif"
                onChange={(e) => handleSelectFile(e.target.files?.[0])}
                className="hidden"
              />

              {previewUrl ? (
                <div className="relative aspect-video rounded-xl overflow-hidden border-2 border-[#E50914] bg-black group">
                  <img src={previewUrl} alt="Replacement preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    disabled={uploading}
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute bottom-2.5 right-2.5 px-3 py-1.5 rounded-lg bg-black/85 hover:bg-[#E50914] text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    Change File
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full aspect-video rounded-xl border-2 border-dashed border-white/20 hover:border-[#E50914] bg-[#141418] flex flex-col items-center justify-center gap-2 text-zinc-400 hover:text-white transition-all cursor-pointer"
                >
                  <Upload className="w-7 h-7 text-[#E50914]" />
                  <span className="text-xs font-bold">Click to Choose New Photograph</span>
                  <span className="text-[10px] text-zinc-500">JPG, JPEG, PNG, WEBP, GIF • Max 10 MB</span>
                </button>
              )}

              {newFile && (
                <p className="text-xs text-emerald-400 font-medium truncate">
                  Selected: {newFile.name} ({formatBytes(newFile.size)})
                </p>
              )}
            </div>
          </div>

          {uploading && (
            <div className="space-y-2 p-3.5 rounded-xl bg-[#121216] border border-[#E50914]/30">
              <div className="flex items-center justify-between text-xs">
                <span className="text-white font-semibold flex items-center gap-2">
                  <Loader2 className="w-4 h-4 text-[#E50914] animate-spin" />
                  Replacing file & broadcasting live update...
                </span>
                <span className="font-mono text-[#E50914] font-bold">{progress}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
                <div
                  className="h-full bg-[#E50914] transition-all duration-200"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
            <button
              type="button"
              disabled={uploading}
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-zinc-300"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={uploading || !newFile}
              onClick={handleReplaceSubmit}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-[#E50914] hover:bg-red-500 disabled:opacity-50 text-white shadow-lg shadow-red-600/30 inline-flex items-center gap-2 cursor-pointer"
            >
              {uploading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Replacing...
                </>
              ) : (
                <>
                  <RefreshCw className="w-4 h-4" /> Replace & Sync Live Website
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </AdminModal>
  );
};

// ==========================================
// 2. EDIT IMAGE DETAILS & PREVIEW MODAL
// ==========================================
interface MediaEditModalProps {
  asset: ManagedMediaAsset | null;
  categories: string[];
  slots: WebsiteMediaSlotItem[];
  onClose: () => void;
  onSaved: (updated: ManagedMediaAsset, message: string) => void;
}

export const MediaEditModal: React.FC<MediaEditModalProps> = ({
  asset,
  categories,
  slots,
  onClose,
  onSaved,
}) => {
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [description, setDescription] = useState('');
  const [altText, setAltText] = useState('');
  const [category, setCategory] = useState('Training Gallery');
  const [tags, setTags] = useState('');
  const [visibility, setVisibility] = useState<ManagedMediaVisibility>('published');
  const [displayOrder, setDisplayOrder] = useState(0);
  const [sectionSlots, setSectionSlots] = useState<string[]>([]);
  const [showPreview, setShowPreview] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (asset) {
      setTitle(asset.title || '');
      setCaption(asset.caption || '');
      setDescription(asset.description || '');
      setAltText(asset.altText || '');
      setCategory(asset.category || 'Training Gallery');
      setTags((asset.tags || []).join(', '));
      setVisibility(asset.visibility || 'published');
      setDisplayOrder(asset.displayOrder || 0);
      setSectionSlots(asset.sectionSlots || []);
      setShowPreview(false);
      setError(null);
    }
  }, [asset]);

  const toggleSlot = (key: string) => {
    setSectionSlots((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!asset || !title.trim()) {
      setError('Image title is required.');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const res = await updateAdminMediaDetailsApi(asset.mediaId, {
        title: title.trim(),
        caption: caption.trim(),
        description: description.trim(),
        altText: altText.trim() || title.trim(),
        category,
        tags,
        visibility,
        displayOrder,
        sectionSlots,
      });
      onSaved(res.data, res.message);
      onClose();
    } catch (err: any) {
      setError(err?.message || 'Failed to save changes.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminModal
      isOpen={!!asset}
      onClose={() => !saving && onClose()}
      title="Edit Image Details & Section Assignment"
      subtitle="Update title, caption, alt text, visibility, display order, and live website sections."
      maxWidth="2xl"
    >
      {asset && (
        <form onSubmit={handleSave} className="space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-red-600/15 border border-red-500/40 text-red-200 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Toggle Preview Mode */}
          <div className="flex items-center justify-between bg-[#121216] p-3 rounded-xl border border-white/10">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={asset.thumbnailUrl || asset.url}
                alt={altText || title}
                className="w-16 h-11 rounded-lg object-cover border border-white/10 shrink-0"
              />
              <div className="min-w-0">
                <p className="text-xs font-bold text-white truncate">{asset.mediaId}</p>
                <p className="text-[11px] text-zinc-400">
                  {asset.width && asset.height ? `${asset.width} × ${asset.height}px` : 'HD'} •{' '}
                  {asset.format.toUpperCase()} • v{asset.version}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowPreview((p) => !p)}
              className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-zinc-200 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 text-[#E50914]" />
              {showPreview ? 'Back to Editor' : 'Preview Before Publish'}
            </button>
          </div>

          {showPreview ? (
            <div className="p-5 rounded-2xl bg-[#070708] border border-white/10 space-y-4">
              <div className="relative rounded-xl overflow-hidden border border-white/10 aspect-video bg-black">
                <img
                  src={asset.optimizedUrl || asset.url}
                  alt={altText || title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block px-2 py-0.5 rounded bg-[#E50914] text-white text-[10px] font-bold uppercase tracking-wider mb-1.5">
                    {category}
                  </span>
                  <h4 className="text-lg font-extrabold text-white">{title || 'Untitled'}</h4>
                  {caption && <p className="text-xs text-zinc-300 mt-1">{caption}</p>}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs bg-[#121216] p-3.5 rounded-xl border border-white/5">
                <div>
                  <span className="text-zinc-500 block text-[10px] uppercase font-bold">Alt Text</span>
                  <span className="text-zinc-200">{altText || title}</span>
                </div>
                <div>
                  <span className="text-zinc-500 block text-[10px] uppercase font-bold">Status</span>
                  <span className="text-emerald-400 font-semibold uppercase">{visibility}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-zinc-500 block text-[10px] uppercase font-bold">
                    Assigned Website Sections ({sectionSlots.length})
                  </span>
                  <span className="text-zinc-300">
                    {sectionSlots.length > 0
                      ? sectionSlots
                          .map((k) => slots.find((s) => s.key === k)?.label || k)
                          .join(', ')
                      : 'Library Only (Not assigned to a live section)'}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Image Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3.5 py-2 bg-[#16161A] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E50914]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2 bg-[#16161A] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E50914]"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Caption</label>
                  <input
                    type="text"
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    className="w-full px-3.5 py-2 bg-[#16161A] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E50914]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Alt Text</label>
                  <input
                    type="text"
                    value={altText}
                    onChange={(e) => setAltText(e.target.value)}
                    className="w-full px-3.5 py-2 bg-[#16161A] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E50914]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Visibility</label>
                  <select
                    value={visibility}
                    onChange={(e) => setVisibility(e.target.value as ManagedMediaVisibility)}
                    className="w-full px-3.5 py-2 bg-[#16161A] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E50914]"
                  >
                    <option value="published">Published (Visible on live site)</option>
                    <option value="draft">Draft (Unpublished)</option>
                    <option value="hidden">Hidden (Private archive)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Display Position (Lower shows first)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={displayOrder}
                    onChange={(e) => setDisplayOrder(Number(e.target.value) || 0)}
                    className="w-full px-3.5 py-2 bg-[#16161A] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E50914]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">
                  Tags (Comma separated)
                </label>
                <input
                  type="text"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  className="w-full px-3.5 py-2 bg-[#16161A] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E50914]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2 bg-[#16161A] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E50914]"
                />
              </div>

              {/* Associated Website Sections */}
              <div className="p-3.5 rounded-xl bg-[#111114] border border-white/10 space-y-2">
                <p className="text-xs font-bold text-white">Associated Website Sections</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-40 overflow-y-auto pr-1">
                  {slots.map((slot) => {
                    const checked = sectionSlots.includes(slot.key);
                    return (
                      <label
                        key={slot.key}
                        className={`flex items-start gap-2 p-2 rounded-lg border text-xs cursor-pointer transition-colors ${
                          checked
                            ? 'bg-[#E50914]/15 border-[#E50914]/50 text-white'
                            : 'bg-[#16161A] border-white/5 text-zinc-300 hover:border-white/15'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleSlot(slot.key)}
                          className="mt-0.5 rounded border-zinc-600 bg-black text-[#E50914] focus:ring-0"
                        />
                        <div className="min-w-0">
                          <p className="font-semibold truncate">{slot.label}</p>
                          <p className="text-[10px] text-zinc-400">{slot.page}</p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
            <button
              type="button"
              disabled={saving}
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-zinc-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-[#E50914] hover:bg-red-500 disabled:opacity-50 text-white shadow-lg shadow-red-600/30 inline-flex items-center gap-2 cursor-pointer"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Saving...
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" /> Save & Publish Changes
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </AdminModal>
  );
};

// ==========================================
// 3. IMAGE DETAILS & FULL PREVIEW MODAL
// ==========================================
interface MediaDetailModalProps {
  asset: ManagedMediaAsset | null;
  onClose: () => void;
  onEdit: (asset: ManagedMediaAsset) => void;
  onReplace: (asset: ManagedMediaAsset) => void;
}

export const MediaDetailModal: React.FC<MediaDetailModalProps> = ({
  asset,
  onClose,
  onEdit,
  onReplace,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!asset) return;
    const fullUrl = asset.url.startsWith('/')
      ? `${window.location.origin}${asset.url}`
      : asset.url;
    navigator.clipboard.writeText(fullUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AdminModal
      isOpen={!!asset}
      onClose={onClose}
      title={asset?.title || 'Image Details'}
      subtitle={asset ? `Media ID: ${asset.mediaId} • Version ${asset.version}` : ''}
      maxWidth="2xl"
    >
      {asset && (
        <div className="space-y-5">
          <div className="rounded-2xl overflow-hidden border border-white/10 bg-black flex items-center justify-center max-h-[420px]">
            <img
              src={asset.optimizedUrl || asset.url}
              alt={asset.altText || asset.title}
              className="w-full max-h-[420px] object-contain"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-xl bg-[#131317] border border-white/10">
              <span className="text-[10px] uppercase text-zinc-500 font-bold flex items-center gap-1">
                <Maximize2 className="w-3 h-3" /> Dimensions
              </span>
              <p className="text-xs font-bold text-white mt-1">
                {asset.width && asset.height ? `${asset.width} × ${asset.height}px` : 'Auto / Responsive'}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-[#131317] border border-white/10">
              <span className="text-[10px] uppercase text-zinc-500 font-bold flex items-center gap-1">
                <HardDrive className="w-3 h-3" /> Size & Format
              </span>
              <p className="text-xs font-bold text-white mt-1">
                {formatBytes(asset.bytes)} • {asset.format.toUpperCase()}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-[#131317] border border-white/10">
              <span className="text-[10px] uppercase text-zinc-500 font-bold flex items-center gap-1">
                <Layers className="w-3 h-3" /> Storage
              </span>
              <p className="text-xs font-bold text-emerald-400 mt-1 truncate">
                {asset.storageProvider === 'cloudinary'
                  ? 'Cloudinary CDN'
                  : asset.storageProvider === 'mongodb_gridfs'
                  ? 'MongoDB GridFS'
                  : asset.storageProvider === 'external_seed'
                  ? 'Initial Site Photo'
                  : 'Local Preview'}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-[#131317] border border-white/10">
              <span className="text-[10px] uppercase text-zinc-500 font-bold flex items-center gap-1">
                <Calendar className="w-3 h-3" /> Last Updated
              </span>
              <p className="text-xs font-bold text-white mt-1">
                {new Date(asset.updatedAt).toLocaleDateString()}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#121216] border border-white/10 space-y-2.5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-zinc-300">Permanent Media URL</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-200 inline-flex items-center gap-1 cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied' : 'Copy URL'}
                </button>
                <a
                  href={asset.optimizedUrl || asset.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-200 inline-flex items-center gap-1"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> Open
                </a>
              </div>
            </div>
            <p className="font-mono text-[11px] text-zinc-400 break-all bg-black/50 p-2 rounded-lg">
              {asset.optimizedUrl || asset.url}
            </p>
            {asset.caption && (
              <p className="text-zinc-300">
                <strong className="text-zinc-400">Caption:</strong> {asset.caption}
              </p>
            )}
            <p className="text-zinc-300">
              <strong className="text-zinc-400">Alt Text:</strong> {asset.altText || asset.title}
            </p>
            {asset.description && (
              <p className="text-zinc-300">
                <strong className="text-zinc-400">Description:</strong> {asset.description}
              </p>
            )}
            <div>
              <strong className="text-zinc-400 block mb-1">Active Website Sections:</strong>
              {asset.usedInSlots && asset.usedInSlots.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {asset.usedInSlots.map((s) => (
                    <span
                      key={s.key}
                      className="px-2 py-0.5 rounded bg-[#E50914]/15 border border-[#E50914]/35 text-red-300 text-[11px] font-semibold"
                    >
                      {s.label}
                    </span>
                  ))}
                </div>
              ) : (
                <span className="text-zinc-500">Not currently assigned to any live section.</span>
              )}
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                onClose();
                onEdit(asset);
              }}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-white cursor-pointer"
            >
              Edit Details
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onReplace(asset);
              }}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-[#E50914] hover:bg-red-500 text-white inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Replace Image
            </button>
          </div>
        </div>
      )}
    </AdminModal>
  );
};

// ==========================================
// 4. SAFE DELETE CONFIRMATION MODAL (WITH LIVE USAGE WARNING)
// ==========================================
interface MediaDeleteWarningModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  warningSlots?: { title?: string; labels: string[] }[];
  deleting: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const MediaDeleteWarningModal: React.FC<MediaDeleteWarningModalProps> = ({
  isOpen,
  title,
  message,
  warningSlots,
  deleting,
  onClose,
  onConfirm,
}) => {
  const hasLiveUsage = warningSlots && warningSlots.length > 0;

  return (
    <AdminModal isOpen={isOpen} onClose={() => !deleting && onClose()} title={title} maxWidth="md">
      <div className="space-y-4">
        <p className="text-xs text-zinc-300 leading-relaxed">{message}</p>

        {hasLiveUsage && (
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/40 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 text-xs font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Warning: Image Currently Active on Live Website!</span>
            </div>
            <p className="text-[11px] text-amber-200/90 leading-relaxed">
              Deleting this image will automatically detach it from the live section(s) below so no broken links remain, reverting single-image sections to their fallback until you assign another photo:
            </p>
            <ul className="space-y-1 text-[11px] text-amber-100 list-disc pl-4">
              {warningSlots.map((entry, idx) => (
                <li key={idx}>
                  {entry.title ? <strong>{entry.title}: </strong> : null}
                  {entry.labels.join(', ')}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/10">
          <button
            type="button"
            disabled={deleting}
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-zinc-300"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={deleting}
            onClick={onConfirm}
            className="px-5 py-2 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white inline-flex items-center gap-2 cursor-pointer"
          >
            {deleting ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
            {hasLiveUsage ? 'Detach & Permanently Delete' : 'Delete Permanently'}
          </button>
        </div>
      </div>
    </AdminModal>
  );
};
