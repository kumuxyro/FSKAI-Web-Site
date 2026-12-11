import React, { useState, useEffect } from 'react';
import {
  Upload,
  Link as LinkIcon,
  Image as ImageIcon,
  X,
  Loader2,
  AlertCircle,
  Search,
  Check,
} from 'lucide-react';
import {
  uploadAdminMediaFilesApi,
  getAdminMediaListApi,
  ManagedMediaAsset,
} from '../../../services/api';

interface ImageUploaderProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  category?: string;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  value,
  onChange,
  label = 'Image Asset',
  category = 'General',
}) => {
  const [activeTab, setActiveTab] = useState<'upload' | 'library' | 'url'>('upload');
  const [urlInput, setUrlInput] = useState(value);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [libraryAssets, setLibraryAssets] = useState<ManagedMediaAsset[]>([]);
  const [libraryLoading, setLibraryLoading] = useState(false);
  const [librarySearch, setLibrarySearch] = useState('');

  useEffect(() => {
    setUrlInput(value || '');
  }, [value]);

  useEffect(() => {
    if (activeTab === 'library' && libraryAssets.length === 0) {
      setLibraryLoading(true);
      getAdminMediaListApi({ limit: 80, sortBy: 'createdAt', sortOrder: 'desc' })
        .then((res) => setLibraryAssets(res.data || []))
        .catch(() => {})
        .finally(() => setLibraryLoading(false));
    }
  }, [activeTab, libraryAssets.length]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setErrorMsg(null);
    if (!/\.(jpe?g|png|webp|gif)$/i.test(file.name) && !file.type.startsWith('image/')) {
      setErrorMsg('Please select a JPG, JPEG, PNG, WEBP, or GIF photograph.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setErrorMsg('File exceeds the 10 MB upload limit.');
      return;
    }

    setUploading(true);
    setProgress(10);

    try {
      const res = await uploadAdminMediaFilesApi(
        [file],
        {
          category,
          visibility: 'published',
        },
        (pct) => setProgress(pct)
      );
      const uploaded = res.data?.[0];
      if (uploaded) {
        const finalUrl = uploaded.optimizedUrl || uploaded.url;
        onChange(finalUrl);
        setUrlInput(finalUrl);
        setLibraryAssets((prev) => [uploaded, ...prev]);
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Upload failed. Please try again.');
    } finally {
      setUploading(false);
      setProgress(0);
    }
  };

  const applyUrl = () => {
    if (urlInput.trim()) {
      onChange(urlInput.trim());
    }
  };

  const filteredLibrary = libraryAssets.filter((item) => {
    if (!librarySearch.trim()) return true;
    const q = librarySearch.toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.tags.some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <div className="space-y-3">
      {/* Tab Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-zinc-300 uppercase tracking-wide">{label}</span>
        <div className="flex items-center gap-1 bg-[#1A1A1D] p-1 rounded-lg border border-white/10">
          <button
            type="button"
            onClick={() => setActiveTab('upload')}
            className={`flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded cursor-pointer ${
              activeTab === 'upload' ? 'bg-[#E50914] text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Upload className="w-3 h-3" /> Upload
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('library')}
            className={`flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded cursor-pointer ${
              activeTab === 'library' ? 'bg-[#E50914] text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <ImageIcon className="w-3 h-3" /> Media Library
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('url')}
            className={`flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded cursor-pointer ${
              activeTab === 'url' ? 'bg-[#E50914] text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <LinkIcon className="w-3 h-3" /> URL
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="p-2.5 rounded-lg bg-red-600/15 border border-red-500/40 text-red-200 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Upload Mode */}
      {activeTab === 'upload' && (
        <div className="border-2 border-dashed border-white/20 hover:border-[#E50914] bg-[#141416] p-5 rounded-xl text-center transition-colors relative cursor-pointer group">
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif,.jpg,.jpeg,.png,.webp,.gif"
            disabled={uploading}
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          {uploading ? (
            <div className="flex flex-col items-center justify-center gap-2">
              <Loader2 className="w-7 h-7 text-[#E50914] animate-spin" />
              <p className="text-xs font-semibold text-white">
                Uploading photograph to Media Library ({progress}%)...
              </p>
              <div className="w-48 h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                <div
                  className="h-full bg-[#E50914] transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          ) : (
            <>
              <Upload className="w-7 h-7 text-zinc-500 group-hover:text-[#E50914] mx-auto mb-1.5 transition-colors" />
              <p className="text-xs font-semibold text-zinc-200">
                Click or drag a photograph from your computer
              </p>
              <p className="text-[11px] text-zinc-500 mt-1">
                JPG, JPEG, PNG, WEBP, GIF • Max 10 MB • Saved automatically to Media Library
              </p>
            </>
          )}
        </div>
      )}

      {/* Media Library Picker Mode */}
      {activeTab === 'library' && (
        <div className="space-y-2.5 p-3 rounded-xl bg-[#121216] border border-white/10">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={librarySearch}
              onChange={(e) => setLibrarySearch(e.target.value)}
              placeholder="Search uploaded Media Library photos..."
              className="w-full pl-8 pr-3 py-1.5 bg-[#18181D] border border-white/10 rounded-lg text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914]"
            />
          </div>

          {libraryLoading ? (
            <div className="py-6 flex items-center justify-center text-xs text-zinc-400 gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-[#E50914]" /> Loading Media Library...
            </div>
          ) : filteredLibrary.length === 0 ? (
            <p className="text-xs text-zinc-500 text-center py-4">
              No photos found. Upload one using the Upload tab.
            </p>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-48 overflow-y-auto pr-1">
              {filteredLibrary.map((item) => {
                const candidateUrl = item.optimizedUrl || item.url;
                const isSelected = value === candidateUrl || value === item.url;
                return (
                  <button
                    key={item.mediaId}
                    type="button"
                    onClick={() => {
                      setUrlInput(candidateUrl);
                      onChange(candidateUrl);
                    }}
                    className={`relative rounded-lg overflow-hidden border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#E50914] ring-1 ring-[#E50914]'
                        : 'border-white/10 hover:border-white/30'
                    }`}
                  >
                    <img
                      src={item.thumbnailUrl || item.url}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-16 object-cover"
                    />
                    {isSelected && (
                      <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#E50914] text-white flex items-center justify-center">
                        <Check className="w-2.5 h-2.5" />
                      </span>
                    )}
                    <p className="p-1 text-[10px] text-zinc-300 truncate bg-[#141418]">
                      {item.title}
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Direct URL Mode */}
      {activeTab === 'url' && (
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={urlInput}
            onChange={(e) => {
              setUrlInput(e.target.value);
              onChange(e.target.value);
            }}
            placeholder="Paste image URL (https://...)"
            className="flex-1 px-3.5 py-2 bg-[#1A1A1D] border border-white/10 rounded-lg text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914]"
          />
          <button
            type="button"
            onClick={applyUrl}
            className="px-3 py-2 bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-white rounded-lg transition-colors cursor-pointer"
          >
            Apply
          </button>
        </div>
      )}

      {/* Image Preview Thumbnail */}
      {value && (
        <div className="relative group rounded-xl overflow-hidden border border-white/10 bg-[#0A0A0B] max-h-48 flex items-center justify-center">
          <img src={value} alt="Preview" className="w-full h-48 object-cover" />
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-between p-3 text-xs text-white">
            <span className="truncate max-w-[240px] text-zinc-300">{value}</span>
            <button
              type="button"
              onClick={() => onChange('')}
              className="p-1.5 bg-red-600 hover:bg-red-500 rounded-full text-white transition-colors cursor-pointer"
              title="Remove Image"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
