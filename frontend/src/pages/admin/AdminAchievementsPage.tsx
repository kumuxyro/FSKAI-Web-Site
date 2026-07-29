import React, { useState } from 'react';
import { Plus, Award, Trophy, Medal } from 'lucide-react';
import { useAdminCMS } from '../../contexts/AdminCMSContext';
import { AchievementCMSItem } from '../../types/admin';
import { AdminDataTable, Column } from '../../components/admin/common/AdminDataTable';
import { AdminModal } from '../../components/admin/common/AdminModal';
import { ConfirmModal } from '../../components/admin/common/ConfirmModal';
import { AdminFormField } from '../../components/admin/common/AdminFormField';
import { ImageUploader } from '../../components/admin/common/ImageUploader';

export const AdminAchievementsPage: React.FC = () => {
  const { achievements, addAchievement, updateAchievement, deleteAchievement } = useAdminCMS();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<AchievementCMSItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AchievementCMSItem | null>(null);

  const [formData, setFormData] = useState<Omit<AchievementCMSItem, 'id'>>({
    title: '',
    athleteName: '',
    year: 2026,
    category: 'Global Title',
    rank: 'Gold Medalist',
    description: '',
    image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=1200&auto=format&fit=crop',
    status: 'published',
  });

  const handleOpenCreate = () => {
    setEditingItem(null);
    setFormData({
      title: '',
      athleteName: '',
      year: new Date().getFullYear(),
      category: 'Global Title',
      rank: 'Gold Medalist',
      description: '',
      image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=1200&auto=format&fit=crop',
      status: 'published',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: AchievementCMSItem) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      athleteName: item.athleteName,
      year: item.year,
      category: item.category,
      rank: item.rank,
      description: item.description,
      image: item.image,
      status: item.status,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    if (editingItem) {
      updateAchievement(editingItem.id, formData);
    } else {
      addAchievement(formData);
    }
    setIsModalOpen(false);
  };

  const columns: Column<AchievementCMSItem>[] = [
    {
      header: 'Honor / Achievement',
      accessor: (row) => (
        <div className="flex items-center gap-3">
          <img src={row.image} alt={row.title} className="w-10 h-10 rounded-lg object-cover border border-white/10 shrink-0" />
          <div>
            <span className="font-bold text-white block">{row.title}</span>
            <span className="text-xs text-[#E50914] font-medium">{row.athleteName}</span>
          </div>
        </div>
      ),
    },
    {
      header: 'Category',
      accessor: (row) => (
        <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white/5 border border-white/10 text-zinc-300">
          {row.category}
        </span>
      ),
    },
    {
      header: 'Year',
      accessor: 'year',
    },
    {
      header: 'Title / Division',
      accessor: 'rank',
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
            <Award className="w-6 h-6 text-amber-400" /> Achievements & Hall of Honor
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Manage international titles, WKF medalists, state champions, and black belt registry honors.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="px-4 py-2.5 bg-[#E50914] hover:bg-red-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-red-600/30 flex items-center gap-2 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Add Achievement Entry
        </button>
      </div>

      <AdminDataTable
        columns={columns}
        data={achievements}
        onEdit={handleOpenEdit}
        onDelete={(item) => setDeleteTarget(item)}
        searchPlaceholder="Search achievements by athlete or title..."
        title="Hall of Honor Wall Entries"
        subtitle={`Total ${achievements.length} records in database`}
      />

      <AdminModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingItem ? 'Edit Achievement Record' : 'Create Achievement Entry'}
        maxWidth="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <AdminFormField label="Achievement Title" required>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g. World Shotokan Cup Gold Medalist"
              className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-[#E50914]"
            />
          </AdminFormField>

          <div className="grid grid-cols-2 gap-4">
            <AdminFormField label="Athlete / Recipient Name" required>
              <input
                type="text"
                required
                value={formData.athleteName}
                onChange={(e) => setFormData({ ...formData, athleteName: e.target.value })}
                placeholder="e.g. Sensei Rajesh Kumar"
                className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              />
            </AdminFormField>

            <AdminFormField label="Year">
              <input
                type="number"
                value={formData.year}
                onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) || 2026 })}
                className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              />
            </AdminFormField>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <AdminFormField label="Category Type">
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                className="w-full px-3 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              >
                <option value="Global Title">Global Title</option>
                <option value="National Gold">National Gold</option>
                <option value="Black Belt Wall">Black Belt Wall</option>
                <option value="Special Honor">Special Honor</option>
              </select>
            </AdminFormField>

            <AdminFormField label="Division / Rank Title">
              <input
                type="text"
                value={formData.rank}
                onChange={(e) => setFormData({ ...formData, rank: e.target.value })}
                placeholder="e.g. Men's Individual Kata Champions"
                className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              />
            </AdminFormField>
          </div>

          <ImageUploader
            label="Medalist / Certificate Photo"
            value={formData.image}
            onChange={(url) => setFormData({ ...formData, image: url })}
          />

          <AdminFormField label="Summary Description">
            <textarea
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Detail tournament location, competitors defeated, and significance..."
              className="w-full p-3 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none resize-y"
            ></textarea>
          </AdminFormField>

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
              Save Record
            </button>
          </div>
        </form>
      </AdminModal>

      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && deleteAchievement(deleteTarget.id)}
        title="Delete Achievement"
        message={`Are you sure you want to delete "${deleteTarget?.title}"?`}
      />
    </div>
  );
};
