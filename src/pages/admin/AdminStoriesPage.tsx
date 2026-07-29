import React, { useState } from 'react';
import { Plus, Users, Quote, Star } from 'lucide-react';
import { useAdminCMS } from '../../contexts/AdminCMSContext';
import { StoryCMSItem } from '../../types/admin';
import { AdminDataTable, Column } from '../../components/admin/common/AdminDataTable';
import { AdminModal } from '../../components/admin/common/AdminModal';
import { ConfirmModal } from '../../components/admin/common/ConfirmModal';
import { AdminFormField } from '../../components/admin/common/AdminFormField';
import { ImageUploader } from '../../components/admin/common/ImageUploader';

export const AdminStoriesPage: React.FC = () => {
  const { stories, addStory, updateStory, deleteStory } = useAdminCMS();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<StoryCMSItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<StoryCMSItem | null>(null);

  const [formData, setFormData] = useState<Omit<StoryCMSItem, 'id'>>({
    name: '',
    role: 'Student',
    ageGroup: '15 Years Old',
    currentBelt: 'Black Belt',
    storyTitle: '',
    shortStory: '',
    fullStory: '',
    achievement: '',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1200&auto=format&fit=crop',
    badgeTag: 'National Champion',
    quote: '',
    status: 'published',
    featured: true,
  });

  const handleOpenCreate = () => {
    setEditingItem(null);
    setFormData({
      name: '',
      role: 'Student',
      ageGroup: '16 Years Old',
      currentBelt: '1st Dan Black Belt',
      storyTitle: '',
      shortStory: '',
      fullStory: '',
      achievement: 'State Championship Gold',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1200&auto=format&fit=crop',
      badgeTag: 'National Champion',
      quote: '',
      status: 'published',
      featured: true,
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: StoryCMSItem) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      role: item.role,
      ageGroup: item.ageGroup,
      currentBelt: item.currentBelt,
      storyTitle: item.storyTitle,
      shortStory: item.shortStory,
      fullStory: item.fullStory,
      achievement: item.achievement,
      image: item.image,
      badgeTag: item.badgeTag,
      quote: item.quote,
      status: item.status,
      featured: item.featured,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.storyTitle.trim()) return;

    if (editingItem) {
      updateStory(editingItem.id, formData);
    } else {
      addStory(formData);
    }
    setIsModalOpen(false);
  };

  const columns: Column<StoryCMSItem>[] = [
    {
      header: 'Author / Student',
      accessor: (row) => (
        <div className="flex items-center gap-3">
          <img src={row.image} alt={row.name} className="w-10 h-10 rounded-full object-cover border border-white/10 shrink-0" />
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-white">{row.name}</span>
              {row.featured && <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />}
            </div>
            <span className="text-xs text-zinc-400">{row.role} • {row.currentBelt}</span>
          </div>
        </div>
      ),
    },
    {
      header: 'Headline Title',
      accessor: (row) => (
        <span className="font-semibold text-zinc-200 line-clamp-1">{row.storyTitle}</span>
      ),
    },
    {
      header: 'Badge Tag',
      accessor: (row) => (
        <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-red-500/10 text-red-400 border border-red-500/20">
          {row.badgeTag}
        </span>
      ),
    },
    {
      header: 'Status',
      accessor: 'status',
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <Quote className="w-6 h-6 text-emerald-400" /> Student Stories & Testimonials CMS
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Manage inspirational student transformation stories, parent reviews, and alumni spotlights.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="px-4 py-2.5 bg-[#E50914] hover:bg-red-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-red-600/30 flex items-center gap-2 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Add Story / Testimonial
        </button>
      </div>

      <AdminDataTable
        columns={columns}
        data={stories}
        onEdit={handleOpenEdit}
        onDelete={(item) => setDeleteTarget(item)}
        searchPlaceholder="Search stories by student name or headline..."
        title="Student Success Directory"
        subtitle={`Total ${stories.length} stories in CMS store`}
      />

      <AdminModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingItem ? 'Edit Student Story' : 'Create Student Story'}
        maxWidth="2xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <AdminFormField label="Author Name" required>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Ananya Ramesh"
                className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-sm text-white focus:outline-none"
              />
            </AdminFormField>

            <AdminFormField label="Role / Relationship">
              <select
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value as any })}
                className="w-full px-3 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              >
                <option value="Student">Active Student</option>
                <option value="Parent">Parent</option>
                <option value="Alumni">Dojo Alumni</option>
              </select>
            </AdminFormField>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <AdminFormField label="Age Group / Info">
              <input
                type="text"
                value={formData.ageGroup}
                onChange={(e) => setFormData({ ...formData, ageGroup: e.target.value })}
                placeholder="e.g. 16 Years Old"
                className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              />
            </AdminFormField>

            <AdminFormField label="Current Belt Rank">
              <input
                type="text"
                value={formData.currentBelt}
                onChange={(e) => setFormData({ ...formData, currentBelt: e.target.value })}
                placeholder="e.g. 1st Dan Black Belt"
                className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              />
            </AdminFormField>

            <AdminFormField label="Badge Tag">
              <input
                type="text"
                value={formData.badgeTag}
                onChange={(e) => setFormData({ ...formData, badgeTag: e.target.value })}
                placeholder="e.g. National Champion"
                className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              />
            </AdminFormField>
          </div>

          <AdminFormField label="Story Headline Title" required>
            <input
              type="text"
              required
              value={formData.storyTitle}
              onChange={(e) => setFormData({ ...formData, storyTitle: e.target.value })}
              placeholder="e.g. From Shy Introvert to Commonwealth Gold Medalist"
              className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-sm text-white focus:outline-none"
            />
          </AdminFormField>

          <AdminFormField label="Key Quote Highlight">
            <input
              type="text"
              value={formData.quote}
              onChange={(e) => setFormData({ ...formData, quote: e.target.value })}
              placeholder="e.g. Karate taught me that fear is just an emotion, but discipline is a way of life."
              className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
            />
          </AdminFormField>

          <ImageUploader
            label="Student Portrait Photo"
            value={formData.image}
            onChange={(url) => setFormData({ ...formData, image: url })}
          />

          <AdminFormField label="Full Journey Story">
            <textarea
              rows={4}
              value={formData.fullStory}
              onChange={(e) => setFormData({ ...formData, fullStory: e.target.value })}
              placeholder="Detailed transformation narrative..."
              className="w-full p-3 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none resize-y"
            ></textarea>
          </AdminFormField>

          <div className="flex items-center gap-2 pt-2">
            <input
              type="checkbox"
              id="featured-story"
              checked={formData.featured}
              onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
              className="rounded border-zinc-700 bg-zinc-900 text-[#E50914] focus:ring-0 cursor-pointer"
            />
            <label htmlFor="featured-story" className="text-xs text-zinc-300 font-medium cursor-pointer">
              Feature on Homepage Student Spotlight Slider
            </label>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-800 text-zinc-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl text-xs font-bold bg-[#E50914] text-white"
            >
              Save Story
            </button>
          </div>
        </form>
      </AdminModal>

      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && deleteStory(deleteTarget.id)}
        title="Delete Story"
        message={`Are you sure you want to delete "${deleteTarget?.name}"?`}
      />
    </div>
  );
};
