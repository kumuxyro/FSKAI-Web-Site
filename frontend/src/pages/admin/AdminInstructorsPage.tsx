import React, { useState } from 'react';
import { Plus, ShieldCheck, Award, GraduationCap } from 'lucide-react';
import { useAdminCMS } from '../../contexts/AdminCMSContext';
import { InstructorCMSItem } from '../../types/admin';
import { AdminDataTable, Column } from '../../components/admin/common/AdminDataTable';
import { AdminModal } from '../../components/admin/common/AdminModal';
import { ConfirmModal } from '../../components/admin/common/ConfirmModal';
import { AdminFormField } from '../../components/admin/common/AdminFormField';
import { ImageUploader } from '../../components/admin/common/ImageUploader';

export const AdminInstructorsPage: React.FC = () => {
  const { instructors, addInstructor, updateInstructor, deleteInstructor } = useAdminCMS();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<InstructorCMSItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<InstructorCMSItem | null>(null);

  const [formData, setFormData] = useState<Omit<InstructorCMSItem, 'id'>>({
    name: '',
    role: 'Senior Instructor',
    danRank: '5th Dan Black Belt',
    experienceYears: 15,
    teachingPhilosophy: '',
    specialty: 'Kata & Bunkai Dynamics',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200&auto=format&fit=crop',
    status: 'published',
  });

  const handleOpenCreate = () => {
    setEditingItem(null);
    setFormData({
      name: '',
      role: 'Senior Instructor',
      danRank: '4th Dan Black Belt',
      experienceYears: 12,
      teachingPhilosophy: '',
      specialty: 'WKF Competition Kumite',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1200&auto=format&fit=crop',
      status: 'published',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: InstructorCMSItem) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      role: item.role,
      danRank: item.danRank,
      experienceYears: item.experienceYears,
      teachingPhilosophy: item.teachingPhilosophy,
      specialty: item.specialty,
      image: item.image,
      status: item.status,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    if (editingItem) {
      updateInstructor(editingItem.id, formData);
    } else {
      addInstructor(formData);
    }
    setIsModalOpen(false);
  };

  const columns: Column<InstructorCMSItem>[] = [
    {
      header: 'Instructor Name',
      accessor: (row) => (
        <div className="flex items-center gap-3">
          <img src={row.image} alt={row.name} className="w-10 h-10 rounded-full object-cover border border-white/10 shrink-0" />
          <div>
            <span className="font-bold text-white block">{row.name}</span>
            <span className="text-xs text-[#E50914] font-medium">{row.role}</span>
          </div>
        </div>
      ),
    },
    {
      header: 'Dan Black Belt Rank',
      accessor: (row) => (
        <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white/5 border border-white/10 text-zinc-300">
          {row.danRank}
        </span>
      ),
    },
    {
      header: 'Experience',
      accessor: (row) => `${row.experienceYears} Years Master Practice`,
    },
    {
      header: 'Specialty Focus',
      accessor: 'specialty',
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
            <ShieldCheck className="w-6 h-6 text-blue-400" /> Instructor Profiles & Sensei Roster
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Manage Founder Hanshi Sunil Gavaskar bio, Chief Technical Directors, and regional branch instructors.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="px-4 py-2.5 bg-[#E50914] hover:bg-red-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-red-600/30 flex items-center gap-2 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Add Instructor
        </button>
      </div>

      <AdminDataTable
        columns={columns}
        data={instructors}
        onEdit={handleOpenEdit}
        onDelete={(item) => setDeleteTarget(item)}
        searchPlaceholder="Search instructors by name or rank..."
        title="FSKAI Faculty Directory"
        subtitle={`Total ${instructors.length} instructors listed`}
      />

      <AdminModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingItem ? 'Edit Instructor Profile' : 'Create Instructor Profile'}
        maxWidth="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <AdminFormField label="Full Name & Title" required>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Hanshi Sunil Gavaskar"
              className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-sm text-white focus:outline-none"
            />
          </AdminFormField>

          <div className="grid grid-cols-2 gap-4">
            <AdminFormField label="Dojo Role / Title">
              <input
                type="text"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                placeholder="e.g. Founder & Grandmaster"
                className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              />
            </AdminFormField>

            <AdminFormField label="Dan Black Belt Rank">
              <input
                type="text"
                value={formData.danRank}
                onChange={(e) => setFormData({ ...formData, danRank: e.target.value })}
                placeholder="e.g. 5th Dan Black Belt"
                className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              />
            </AdminFormField>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <AdminFormField label="Years of Experience">
              <input
                type="number"
                value={formData.experienceYears}
                onChange={(e) => setFormData({ ...formData, experienceYears: parseInt(e.target.value) || 1 })}
                className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              />
            </AdminFormField>

            <AdminFormField label="Specialty Focus">
              <input
                type="text"
                value={formData.specialty}
                onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                placeholder="e.g. Advanced Bunkai & Kata Dynamics"
                className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              />
            </AdminFormField>
          </div>

          <ImageUploader
            label="Instructor Official Portrait"
            value={formData.image}
            onChange={(url) => setFormData({ ...formData, image: url })}
          />

          <AdminFormField label="Teaching Philosophy">
            <textarea
              rows={3}
              value={formData.teachingPhilosophy}
              onChange={(e) => setFormData({ ...formData, teachingPhilosophy: e.target.value })}
              placeholder="Outline personal martial philosophy and dojo values..."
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
              Save Profile
            </button>
          </div>
        </form>
      </AdminModal>

      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && deleteInstructor(deleteTarget.id)}
        title="Delete Instructor Profile"
        message={`Are you sure you want to delete "${deleteTarget?.name}"?`}
      />
    </div>
  );
};
