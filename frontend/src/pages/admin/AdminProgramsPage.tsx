import React, { useState } from 'react';
import { Plus, GraduationCap, Clock, DollarSign } from 'lucide-react';
import { useAdminCMS } from '../../contexts/AdminCMSContext';
import { ProgramCMSItem } from '../../types/admin';
import { AdminDataTable, Column } from '../../components/admin/common/AdminDataTable';
import { AdminModal } from '../../components/admin/common/AdminModal';
import { ConfirmModal } from '../../components/admin/common/ConfirmModal';
import { AdminFormField } from '../../components/admin/common/AdminFormField';
import { ImageUploader } from '../../components/admin/common/ImageUploader';

export const AdminProgramsPage: React.FC = () => {
  const { programs, addProgram, updateProgram, deleteProgram } = useAdminCMS();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ProgramCMSItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ProgramCMSItem | null>(null);

  const [formData, setFormData] = useState<Omit<ProgramCMSItem, 'id'>>({
    title: '',
    category: 'Cadet',
    ageGroup: 'Ages 5 - 12',
    beltRequirement: 'White Belt',
    description: '',
    schedule: 'Mon, Wed, Fri (05:00 PM - 06:30 PM)',
    fee: '₹2,500 / month',
    status: 'published',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1200&auto=format&fit=crop',
  });

  const handleOpenCreate = () => {
    setEditingItem(null);
    setFormData({
      title: '',
      category: 'Youth',
      ageGroup: 'Ages 9 - 15',
      beltRequirement: 'White Belt - Purple Belt',
      description: '',
      schedule: 'Tue, Thu, Sat (05:00 PM - 06:30 PM)',
      fee: '₹2,500 / month',
      status: 'published',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: ProgramCMSItem) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      category: item.category,
      ageGroup: item.ageGroup,
      beltRequirement: item.beltRequirement,
      description: item.description,
      schedule: item.schedule,
      fee: item.fee,
      status: item.status,
      image: item.image,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    if (editingItem) {
      updateProgram(editingItem.id, formData);
    } else {
      addProgram(formData);
    }
    setIsModalOpen(false);
  };

  const columns: Column<ProgramCMSItem>[] = [
    {
      header: 'Program Name',
      accessor: (row) => (
        <div className="flex items-center gap-3">
          <img src={row.image} alt={row.title} className="w-10 h-10 rounded-lg object-cover border border-white/10 shrink-0" />
          <div>
            <span className="font-bold text-white block">{row.title}</span>
            <span className="text-xs text-zinc-400">{row.ageGroup} • {row.beltRequirement}</span>
          </div>
        </div>
      ),
    },
    {
      header: 'Division Category',
      accessor: (row) => (
        <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white/5 border border-white/10 text-zinc-300">
          {row.category}
        </span>
      ),
    },
    {
      header: 'Schedule',
      accessor: 'schedule',
    },
    {
      header: 'Fee Structure',
      accessor: 'fee',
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
            <GraduationCap className="w-6 h-6 text-red-500" /> Training Programs & Belt Progression
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Manage Cadet, Youth, Elite Squad, and Senior Masters syllabus programs and fee structures.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="px-4 py-2.5 bg-[#E50914] hover:bg-red-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-red-600/30 flex items-center gap-2 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Add Program
        </button>
      </div>

      <AdminDataTable
        columns={columns}
        data={programs}
        onEdit={handleOpenEdit}
        onDelete={(item) => setDeleteTarget(item)}
        searchPlaceholder="Search programs by title or level..."
        title="Active Academic Curriculums"
        subtitle={`Total ${programs.length} training modules published`}
      />

      <AdminModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingItem ? 'Edit Training Program' : 'Create Training Program'}
        maxWidth="xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <AdminFormField label="Program Title" required>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g. Shotokan Youth Discipline & Kyu Syllabus"
              className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-[#E50914]"
            />
          </AdminFormField>

          <div className="grid grid-cols-2 gap-4">
            <AdminFormField label="Category">
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                className="w-full px-3 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              >
                <option value="Cadet">Cadet (Ages 4-8)</option>
                <option value="Youth">Youth (Ages 9-15)</option>
                <option value="Elite">Elite Competition Squad</option>
                <option value="Masters">Senior Masters & Adults</option>
              </select>
            </AdminFormField>

            <AdminFormField label="Target Age Group">
              <input
                type="text"
                value={formData.ageGroup}
                onChange={(e) => setFormData({ ...formData, ageGroup: e.target.value })}
                placeholder="e.g. Ages 9 - 15"
                className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              />
            </AdminFormField>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <AdminFormField label="Belt Rank Requirement">
              <input
                type="text"
                value={formData.beltRequirement}
                onChange={(e) => setFormData({ ...formData, beltRequirement: e.target.value })}
                placeholder="e.g. Orange Belt to Purple Belt"
                className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              />
            </AdminFormField>

            <AdminFormField label="Monthly Fee Structure">
              <input
                type="text"
                value={formData.fee}
                onChange={(e) => setFormData({ ...formData, fee: e.target.value })}
                placeholder="e.g. ₹2,500 / month"
                className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              />
            </AdminFormField>
          </div>

          <AdminFormField label="Class Schedule Hours">
            <input
              type="text"
              value={formData.schedule}
              onChange={(e) => setFormData({ ...formData, schedule: e.target.value })}
              placeholder="e.g. Mon, Wed, Fri (05:00 PM - 06:30 PM)"
              className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
            />
          </AdminFormField>

          <ImageUploader
            label="Program Feature Image"
            value={formData.image}
            onChange={(url) => setFormData({ ...formData, image: url })}
          />

          <AdminFormField label="Program Description & Objectives">
            <textarea
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Detail Kata focus, Kumite safety, and physical conditioning..."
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
              Save Program
            </button>
          </div>
        </form>
      </AdminModal>

      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && deleteProgram(deleteTarget.id)}
        title="Delete Program"
        message={`Are you sure you want to delete "${deleteTarget?.title}"?`}
      />
    </div>
  );
};
