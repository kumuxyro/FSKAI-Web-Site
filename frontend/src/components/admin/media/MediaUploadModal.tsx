import React, { useState, useRef, useEffect } from 'react';
import {
  Upload,
  X,
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  Loader2,
  FolderOpen,
  Sparkles,
} from 'lucide-react';
import { AdminModal } from '../common/AdminModal';
import {
  uploadAdminMediaFilesApi,
  WebsiteMediaSlotItem,
  ManagedMediaVisibility,
  ManagedMediaAsset,
} from '../../../services/api';

const ACCEPTED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
]);
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

interface QueuedFile {
  id: string;
  file: File;
  previewUrl: string;
}

interface MediaUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  categories: string[];
  slots: WebsiteMediaSlotItem[];
  defaultSlotKey?: string;
  onUploaded: (assets: ManagedMediaAsset[], message: string) => void;
}

export function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return 'External / Seed';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export const MediaUploadModal: React.FC<MediaUploadModalProps> = ({
  isOpen,
  onClose,
  categories,
  slots,
  defaultSlotKey,
  onUploaded,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [queuedFiles, setQueuedFiles] = useState<QueuedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Training Gallery');
  const [caption, setCaption] = useState('');
  const [description, setDescription] = useState('');
  const [altText, setAltText] = useState('');
  const [tags, setTags] = useState('');
  const [visibility, setVisibility] = useState<ManagedMediaVisibility>('published');
  const [selectedSlots, setSelectedSlots] = useState<string[]>(
    defaultSlotKey ? [defaultSlotKey] : []
  );
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setSelectedSlots(defaultSlotKey ? [defaultSlotKey] : []);
      if (defaultSlotKey) {
        const matched = slots.find((s) => s.key === defaultSlotKey);
        if (matched?.category) setCategory(matched.category);
      }
      setErrorMessage(null);
      setUploadProgress(0);
    } else {
      queuedFiles.forEach((qf) => URL.revokeObjectURL(qf.previewUrl));
      setQueuedFiles([]);
      setTitle('');
      setCaption('');
      setDescription('');
      setAltText('');
      setTags('');
      setVisibility('published');
      setErrorMessage(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, defaultSlotKey]);

  const addFiles = (incoming: FileList | File[]) => {
    setErrorMessage(null);
    const arr = Array.from(incoming);
    const errors: string[] = [];
    const valid: QueuedFile[] = [];

    for (const file of arr) {
      const extOk = /\.(jpe?g|png|webp|gif)$/i.test(file.name);
      if (!ACCEPTED_MIME_TYPES.has(file.type.toLowerCase()) && !extOk) {
        errors.push(`"${file.name}" is not a supported format (use JPG, JPEG, PNG, WEBP, or GIF).`);
        continue;
      }
      if (file.size === 0 || file.size > MAX_FILE_SIZE_BYTES) {
        errors.push(`"${file.name}" exceeds the 10 MB file size limit.`);
        continue;
      }
      valid.push({
        id: `${file.name}-${file.size}-${Math.random().toString(36).slice(2)}`,
        file,
        previewUrl: URL.createObjectURL(file),
      });
    }

    if (errors.length > 0) {
      setErrorMessage(errors.join(' '));
    }

    if (valid.length > 0) {
      setQueuedFiles((prev) => [...prev, ...valid].slice(0, 20));
    }
  };

  const removeQueuedFile = (id: string) => {
    setQueuedFiles((prev) => {
      const target = prev.find((q) => q.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((q) => q.id !== id);
    });
  };

  const toggleSlot = (slotKey: string) => {
    setSelectedSlots((prev) =>
      prev.includes(slotKey) ? prev.filter((s) => s !== slotKey) : [...prev, slotKey]
    );
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      addFiles(e.dataTransfer.files);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (queuedFiles.length === 0) {
      setErrorMessage('Please select or drop at least one photograph from your computer.');
      return;
    }

    setUploading(true);
    setUploadProgress(5);
    setErrorMessage(null);

    try {
      const res = await uploadAdminMediaFilesApi(
        queuedFiles.map((q) => q.file),
        {
          title: title.trim() || undefined,
          category,
          caption: caption.trim(),
          description: description.trim(),
          altText: altText.trim(),
          tags: tags.trim(),
          visibility,
          sectionSlots: selectedSlots,
        },
        (pct) => setUploadProgress(pct)
      );

      onUploaded(res.data, res.message);
      onClose();
    } catch (err: any) {
      setErrorMessage(err?.message || 'Upload failed. Please verify the file and try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <AdminModal
      isOpen={isOpen}
      onClose={() => !uploading && onClose()}
      title="Upload Photographs to Media Library"
      subtitle="Upload genuine JPG, JPEG, PNG, WEBP, or GIF photos directly from your computer (up to 20 files, 10 MB each)."
      maxWidth="2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {errorMessage && (
          <div className="p-3.5 rounded-xl bg-red-600/15 border border-red-500/40 text-red-200 text-xs flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Drag & Drop Zone */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`relative border-2 border-dashed rounded-2xl p-6 text-center transition-all ${
            isDragging
              ? 'border-[#E50914] bg-red-600/10'
              : 'border-white/15 bg-[#121215] hover:border-white/30'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp,image/gif,.jpg,.jpeg,.png,.webp,.gif"
            disabled={uploading}
            onChange={(e) => {
              if (e.target.files) addFiles(e.target.files);
              e.target.value = '';
            }}
            className="hidden"
          />

          <div className="flex flex-col items-center gap-2.5">
            <div className="w-12 h-12 rounded-2xl bg-[#E50914]/15 border border-[#E50914]/30 flex items-center justify-center text-[#E50914]">
              <Upload className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">
                Drag and drop photographs here, or click Browse Files
              </p>
              <p className="text-xs text-zinc-400 mt-1">
                Supports JPG, JPEG, PNG, WEBP, GIF • Max 10 MB per photo • Up to 20 photos at once
              </p>
            </div>
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileInputRef.current?.click()}
              className="mt-1 px-4 py-2 rounded-xl bg-[#E50914] hover:bg-red-500 text-white text-xs font-bold inline-flex items-center gap-2 shadow-lg shadow-red-600/20 transition-all cursor-pointer"
            >
              <FolderOpen className="w-4 h-4" /> Browse Computer Files
            </button>
          </div>
        </div>

        {/* Pre-Upload Preview Strip */}
        {queuedFiles.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
                Ready to Upload ({queuedFiles.length} {queuedFiles.length === 1 ? 'photo' : 'photos'})
              </span>
              {!uploading && (
                <button
                  type="button"
                  onClick={() => {
                    queuedFiles.forEach((q) => URL.revokeObjectURL(q.previewUrl));
                    setQueuedFiles([]);
                  }}
                  className="text-xs text-zinc-400 hover:text-red-400 transition-colors"
                >
                  Clear All
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-52 overflow-y-auto pr-1">
              {queuedFiles.map((item) => (
                <div
                  key={item.id}
                  className="relative rounded-xl overflow-hidden border border-white/10 bg-[#141418] group"
                >
                  <img
                    src={item.previewUrl}
                    alt={item.file.name}
                    className="w-full h-24 object-cover"
                  />
                  {!uploading && (
                    <button
                      type="button"
                      onClick={() => removeQueuedFile(item.id)}
                      className="absolute top-1.5 right-1.5 p-1 rounded-full bg-black/80 hover:bg-red-600 text-white transition-colors"
                      title="Remove from upload queue"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                  <div className="p-2 text-[10px]">
                    <p className="text-white font-semibold truncate">{item.file.name}</p>
                    <p className="text-zinc-400">{formatBytes(item.file.size)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Metadata Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              Image Title {queuedFiles.length > 1 ? '(Optional prefix for batch)' : '(Optional — defaults to filename)'}
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Sensei Sunil Gavaskar Kata Demonstration"
              className="w-full px-3.5 py-2 bg-[#16161A] border border-white/10 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Category</label>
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
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              Alt Text (SEO & Accessibility)
            </label>
            <input
              type="text"
              value={altText}
              onChange={(e) => setAltText(e.target.value)}
              placeholder="Descriptive text for search engines & screen readers"
              className="w-full px-3.5 py-2 bg-[#16161A] border border-white/10 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Visibility</label>
            <select
              value={visibility}
              onChange={(e) => setVisibility(e.target.value as ManagedMediaVisibility)}
              className="w-full px-3.5 py-2 bg-[#16161A] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E50914]"
            >
              <option value="published">Published (Live immediately)</option>
              <option value="draft">Draft (Admin preview only)</option>
              <option value="hidden">Hidden (Stored in library, not public)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Caption</label>
            <input
              type="text"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Short caption shown in galleries & lightboxes"
              className="w-full px-3.5 py-2 bg-[#16161A] border border-white/10 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              Tags (Comma separated)
            </label>
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="e.g. Shotokan, Sensei, Tournament, Chennai"
              className="w-full px-3.5 py-2 bg-[#16161A] border border-white/10 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Description</label>
          <textarea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Optional context, event date, or dojo notes..."
            className="w-full px-3.5 py-2 bg-[#16161A] border border-white/10 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914]"
          />
        </div>

        {/* Direct Website Section Assignment */}
        <div className="p-4 rounded-xl bg-[#111114] border border-white/10 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-white flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#E50914]" />
              Assign Directly to Live Website Section(s) (Optional)
            </span>
            {selectedSlots.length > 0 && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#E50914]/20 text-red-300">
                {selectedSlots.length} selected
              </span>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-40 overflow-y-auto pr-1">
            {slots.map((slot) => {
              const checked = selectedSlots.includes(slot.key);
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
                    <p className="text-[10px] text-zinc-400">
                      {slot.page} • {slot.mode === 'single' ? 'Replaces slot image' : 'Adds to gallery'}
                    </p>
                  </div>
                </label>
              );
            })}
          </div>
        </div>

        {/* Upload Progress Bar */}
        {uploading && (
          <div className="space-y-2 p-3.5 rounded-xl bg-[#121216] border border-[#E50914]/30">
            <div className="flex items-center justify-between text-xs">
              <span className="text-white font-semibold flex items-center gap-2">
                <Loader2 className="w-4 h-4 text-[#E50914] animate-spin" />
                Uploading & syncing to live website...
              </span>
              <span className="font-mono text-[#E50914] font-bold">{uploadProgress}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#E50914] to-red-400 transition-all duration-200"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
          <button
            type="button"
            disabled={uploading}
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={uploading || queuedFiles.length === 0}
            className="px-5 py-2.5 rounded-xl text-xs font-bold bg-[#E50914] hover:bg-red-500 disabled:opacity-50 text-white shadow-lg shadow-red-600/30 inline-flex items-center gap-2 transition-all cursor-pointer"
          >
            {uploading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Uploading...
              </>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4" /> Upload & Publish ({queuedFiles.length})
              </>
            )}
          </button>
        </div>
      </form>
    </AdminModal>
  );
};
