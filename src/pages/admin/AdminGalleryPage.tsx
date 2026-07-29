import React, { useState } from 'react';
import { Plus, Image, Video, Copy, Check, Trash2, Tag, Search, ExternalLink } from 'lucide-react';
import { useAdminCMS } from '../../contexts/AdminCMSContext';
import { MediaLibraryItem } from '../../types/admin';
import { AdminModal } from '../../components/admin/common/AdminModal';
import { ConfirmModal } from '../../components/admin/common/ConfirmModal';
import { AdminFormField } from '../../components/admin/common/AdminFormField';
import { ImageUploader } from '../../components/admin/common/ImageUploader';

export const AdminGalleryPage: React.FC = () => {
  const { media, addMedia, deleteMedia, bulkDeleteMedia } = useAdminCMS();

  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<MediaLibraryItem | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [formData, setFormData] = useState<Omit<MediaLibraryItem, 'id' | 'uploadedAt'>>({
    title: '',
    type: 'image',
    url: '',
    posterUrl: '',
    category: 'Kata',
    size: '2.5 MB',
    dimensions: '1920 x 1080',
    tags: ['Shotokan', 'Action'],
  });

  const [tagInput, setTagInput] = useState('Shotokan, Action');

  const filteredMedia = media.filter((m) => {
    const matchesCat = categoryFilter === 'All' || m.category === categoryFilter;
    if (!matchesCat) return false;
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return (
      m.title.toLowerCase().includes(term) ||
      m.tags.some((t) => t.toLowerCase().includes(term))
    );
  });

  const handleCopyUrl = (item: MediaLibraryItem) => {
    navigator.clipboard.writeText(item.url);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleAddMediaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.url.trim()) return;

    const tagsArr = tagInput
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    addMedia({
      ...formData,
      tags: tagsArr,
    });

    setIsUploadOpen(false);
  };

  const toggleSelectOne = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((i) => i !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const categories = ['All', 'Kata', 'Kumite', 'Dojo', 'Events', 'Certificates'];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <Image className="w-6 h-6 text-red-500" /> Media Library & Gallery CMS
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Central repository for high-resolution action photos, HD competition videos, and ceremony posters.
          </p>
        </div>

        <button
          onClick={() => setIsUploadOpen(true)}
          className="px-4 py-2.5 bg-[#E50914] hover:bg-red-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-red-600/30 flex items-center gap-2 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Add Asset to Library
        </button>
      </div>

      {/* Filter & Toolbar */}
      <div className="p-4 bg-[#0D0D0E] border border-white/10 rounded-xl flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                categoryFilter === cat
                  ? 'bg-[#E50914] text-white shadow-md shadow-red-600/20'
                  : 'bg-[#141416] text-zinc-400 hover:text-white border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search assets or tags..."
            className="w-full pl-9 pr-4 py-1.5 bg-[#141416] border border-white/10 rounded-lg text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914]"
          />
        </div>
      </div>

      {/* Bulk Action Bar */}
      {selectedIds.length > 0 && (
        <div className="px-5 py-3 bg-red-600/10 border border-red-600/30 rounded-xl flex items-center justify-between">
          <span className="text-xs text-red-200 font-semibold">{selectedIds.length} assets selected</span>
          <button
            onClick={() => {
              bulkDeleteMedia(selectedIds);
              setSelectedIds([]);
            }}
            className="px-3 py-1.5 bg-red-600 hover:bg-red-500 text-white font-bold text-xs rounded-lg transition-colors flex items-center gap-1.5"
          >
            <Trash2 className="w-3.5 h-3.5" /> Delete Selected Assets
          </button>
        </div>
      )}

      {/* Media Asset Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredMedia.length === 0 ? (
          <div className="col-span-full p-12 text-center text-zinc-500 bg-[#0D0D0E] border border-white/10 rounded-2xl">
            No media assets found in this filter category.
          </div>
        ) : (
          filteredMedia.map((item) => {
            const isSelected = selectedIds.includes(item.id);
            return (
              <div
                key={item.id}
                className={`bg-[#0D0D0E] border rounded-2xl overflow-hidden shadow-xl transition-all group flex flex-col justify-between ${
                  isSelected ? 'border-[#E50914] bg-white/[0.02]' : 'border-white/10 hover:border-white/20'
                }`}
              >
                {/* Thumbnail Header */}
                <div className="relative aspect-video bg-black overflow-hidden">
                  <img
                    src={item.type === 'video' ? item.posterUrl || item.url : item.url}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />

                  {/* Selection Checkbox Overlay */}
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => toggleSelectOne(item.id)}
                    className="absolute top-3 left-3 rounded border-zinc-700 bg-black/70 text-[#E50914] focus:ring-0 cursor-pointer z-10"
                  />

                  {/* Type Badge */}
                  <span className="absolute top-3 right-3 px-2 py-0.5 rounded bg-black/80 backdrop-blur-sm border border-white/10 text-[10px] font-bold text-white flex items-center gap-1">
                    {item.type === 'video' ? <Video className="w-3 h-3 text-red-500" /> : <Image className="w-3 h-3 text-emerald-400" />}
                    {item.type.toUpperCase()}
                  </span>
                </div>

                {/* Details */}
                <div className="p-4 space-y-2 flex-1">
                  <h4 className="font-bold text-sm text-white line-clamp-1">{item.title}</h4>
                  <div className="flex items-center justify-between text-[11px] text-zinc-400">
                    <span>{item.category}</span>
                    <span>{item.dimensions}</span>
                  </div>

                  <div className="flex flex-wrap gap-1 pt-1">
                    {item.tags.map((t, idx) => (
                      <span key={idx} className="px-1.5 py-0.5 rounded bg-white/5 text-[9px] text-zinc-400 font-mono">
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Footer */}
                <div className="p-3 border-t border-white/10 bg-[#121215] flex items-center justify-between text-xs">
                  <button
                    onClick={() => handleCopyUrl(item)}
                    className="inline-flex items-center gap-1 text-zinc-400 hover:text-white transition-colors"
                    title="Copy Image URL"
                  >
                    {copiedId === item.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === item.id ? 'Copied!' : 'Copy URL'}</span>
                  </button>

                  <button
                    onClick={() => setDeleteTarget(item)}
                    className="text-zinc-500 hover:text-red-400 p-1 rounded transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Upload Asset Modal */}
      <AdminModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        title="Add Asset to Media Library"
        subtitle="Upload or link photos, video URLs, and competition graphics"
        maxWidth="lg"
      >
        <form onSubmit={handleAddMediaSubmit} className="space-y-4">
          <AdminFormField label="Asset Title" required>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g. Kata Finals Action Shot"
              className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-[#E50914]"
            />
          </AdminFormField>

          <div className="grid grid-cols-2 gap-4">
            <AdminFormField label="Asset Type">
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                className="w-full px-3 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              >
                <option value="image">Photo Image</option>
                <option value="video">Video Stream URL</option>
              </select>
            </AdminFormField>

            <AdminFormField label="Category">
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                className="w-full px-3 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              >
                <option value="Kata">Kata</option>
                <option value="Kumite">Kumite</option>
                <option value="Dojo">Dojo Facility</option>
                <option value="Events">Events & Ceremonies</option>
                <option value="Certificates">Certificates & Awards</option>
              </select>
            </AdminFormField>
          </div>

          <ImageUploader
            label={formData.type === 'video' ? 'Video Thumbnail Poster' : 'Image Asset Source'}
            value={formData.type === 'video' ? formData.posterUrl || '' : formData.url}
            onChange={(url) => {
              if (formData.type === 'video') {
                setFormData({ ...formData, posterUrl: url, url: formData.url || url });
              } else {
                setFormData({ ...formData, url });
              }
            }}
          />

          {formData.type === 'video' && (
            <AdminFormField label="Direct Video URL (YouTube / Vimeo / MP4)" required>
              <input
                type="text"
                required
                value={formData.url}
                onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                placeholder="https://www.youtube.com/watch?v=..."
                className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              />
            </AdminFormField>
          )}

          <AdminFormField label="Search Tags (Comma Separated)">
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              placeholder="e.g. Kata, Hanshi, GoldMedal, Chennai"
              className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
            />
          </AdminFormField>

          {/* Action Footer */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={() => setIsUploadOpen(false)}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl text-xs font-bold bg-[#E50914] hover:bg-red-500 text-white shadow-lg shadow-red-600/30 transition-all"
            >
              Add to Library
            </button>
          </div>
        </form>
      </AdminModal>

      {/* Delete Confirmation */}
      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && deleteMedia(deleteTarget.id)}
        title="Delete Media Asset"
        message={`Are you sure you want to remove "${deleteTarget?.title}" from the library?`}
      />
    </div>
  );
};
