import React, { useState } from 'react';
import { Upload, Link as LinkIcon, Image as ImageIcon, X, Loader2 } from 'lucide-react';
import { uploadImageApi } from '../../../services/api';

interface ImageUploaderProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
}

const SAMPLE_UNSPLASH_IMAGES = [
  { name: 'Shotokan Karate Action', url: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=1200&auto=format&fit=crop' },
  { name: 'Kata Mastery', url: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop' },
  { name: 'Dojo Training Floor', url: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1200&auto=format&fit=crop' },
  { name: 'Black Belt Graduation', url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1200&auto=format&fit=crop' },
];

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  value,
  onChange,
  label = 'Image Asset',
}) => {
  const [activeTab, setActiveTab] = useState<'upload' | 'url' | 'samples'>('url');
  const [urlInput, setUrlInput] = useState(value);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = async () => {
        if (typeof reader.result === 'string') {
          const base64Data = reader.result;
          setUploading(true);
          try {
            const uploadRes = await uploadImageApi(file.name, base64Data);
            if (uploadRes.success && uploadRes.url) {
              onChange(uploadRes.url);
              setUrlInput(uploadRes.url);
            } else {
              onChange(base64Data);
            }
          } catch (err) {
            console.error('Local file upload failed, using fallback base64:', err);
            onChange(base64Data);
          } finally {
            setUploading(false);
          }
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const applyUrl = () => {
    if (urlInput.trim()) {
      onChange(urlInput.trim());
    }
  };

  return (
    <div className="space-y-3">
      {/* Tab Switcher */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-zinc-300 uppercase tracking-wide">{label}</span>
        <div className="flex items-center gap-1 bg-[#1A1A1D] p-1 rounded-lg border border-white/10">
          <button
            type="button"
            onClick={() => setActiveTab('url')}
            className={`flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded ${
              activeTab === 'url' ? 'bg-[#E50914] text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <LinkIcon className="w-3 h-3" /> URL
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('upload')}
            className={`flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded ${
              activeTab === 'upload' ? 'bg-[#E50914] text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Upload className="w-3 h-3" /> Upload
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('samples')}
            className={`flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded ${
              activeTab === 'samples' ? 'bg-[#E50914] text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <ImageIcon className="w-3 h-3" /> Presets
          </button>
        </div>
      </div>

      {/* Main Mode Body */}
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
            className="px-3 py-2 bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-white rounded-lg transition-colors"
          >
            Apply
          </button>
        </div>
      )}

      {activeTab === 'upload' && (
        <div className="border-2 border-dashed border-white/20 hover:border-[#E50914] bg-[#141416] p-6 rounded-xl text-center transition-colors relative cursor-pointer group">
          <input
            type="file"
            accept="image/*"
            disabled={uploading}
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          {uploading ? (
            <div className="flex flex-col items-center justify-center gap-2">
              <Loader2 className="w-8 h-8 text-[#E50914] animate-spin" />
              <p className="text-xs font-semibold text-white">Saving image file to local storage...</p>
            </div>
          ) : (
            <>
              <Upload className="w-8 h-8 text-zinc-500 group-hover:text-[#E50914] mx-auto mb-2 transition-colors" />
              <p className="text-xs font-semibold text-zinc-300">
                Click or drag an image file to upload
              </p>
              <p className="text-[11px] text-zinc-500 mt-1">Saves locally to backend/data & public/uploads</p>
            </>
          )}
        </div>
      )}

      {activeTab === 'samples' && (
        <div className="grid grid-cols-2 gap-2">
          {SAMPLE_UNSPLASH_IMAGES.map((sample, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setUrlInput(sample.url);
                onChange(sample.url);
              }}
              className="flex items-center gap-2 p-2 bg-[#1A1A1D] border border-white/10 hover:border-[#E50914] rounded-lg text-left transition-all group"
            >
              <img
                src={sample.url}
                alt={sample.name}
                className="w-10 h-10 object-cover rounded"
              />
              <span className="text-xs text-zinc-300 group-hover:text-white font-medium line-clamp-1">
                {sample.name}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Image Preview Thumbnail */}
      {value && (
        <div className="relative group rounded-xl overflow-hidden border border-white/10 bg-[#0A0A0B] max-h-48 flex items-center justify-center">
          <img src={value} alt="Preview" className="w-full h-48 object-cover" />
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-between p-3 text-xs text-white">
            <span className="truncate max-w-[200px] text-zinc-300">{value}</span>
            <button
              type="button"
              onClick={() => onChange('')}
              className="p-1.5 bg-red-600 hover:bg-red-500 rounded-full text-white transition-colors"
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
