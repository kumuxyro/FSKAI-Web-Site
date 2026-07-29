import React, { useState } from 'react';
import { Plus, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useAdminCMS } from '../../contexts/AdminCMSContext';
import { LocationCMSItem } from '../../types/admin';
import { AdminDataTable, Column } from '../../components/admin/common/AdminDataTable';
import { AdminModal } from '../../components/admin/common/AdminModal';
import { ConfirmModal } from '../../components/admin/common/ConfirmModal';
import { AdminFormField } from '../../components/admin/common/AdminFormField';

export const AdminLocationsPage: React.FC = () => {
  const { locations, addLocation, updateLocation, deleteLocation } = useAdminCMS();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<LocationCMSItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<LocationCMSItem | null>(null);

  const [formData, setFormData] = useState<Omit<LocationCMSItem, 'id'>>({
    name: '',
    address: '',
    phone: '',
    email: '',
    branchSensei: '',
    mapUrl: 'https://maps.google.com',
    trainingHours: 'Mon - Sat: 06:00 AM - 08:30 PM',
    status: 'published',
  });

  const handleOpenCreate = () => {
    setEditingItem(null);
    setFormData({
      name: '',
      address: '',
      phone: '+91 98400 12345',
      email: 'branch@fskai.org',
      branchSensei: '',
      mapUrl: 'https://maps.google.com',
      trainingHours: 'Mon - Sat: 06:00 AM - 08:30 PM',
      status: 'published',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: LocationCMSItem) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      address: item.address,
      phone: item.phone,
      email: item.email,
      branchSensei: item.branchSensei,
      mapUrl: item.mapUrl,
      trainingHours: item.trainingHours,
      status: item.status,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.address.trim()) return;

    if (editingItem) {
      updateLocation(editingItem.id, formData);
    } else {
      addLocation(formData);
    }
    setIsModalOpen(false);
  };

  const columns: Column<LocationCMSItem>[] = [
    {
      header: 'Dojo Center Name',
      accessor: (row) => (
        <div>
          <span className="font-bold text-white block">{row.name}</span>
          <span className="text-xs text-zinc-400 line-clamp-1 mt-0.5">{row.address}</span>
        </div>
      ),
    },
    {
      header: 'Branch Sensei',
      accessor: 'branchSensei',
    },
    {
      header: 'Contact Phone',
      accessor: 'phone',
    },
    {
      header: 'Training Hours',
      accessor: 'trainingHours',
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
            <MapPin className="w-6 h-6 text-red-500" /> Academy Locations & Branch Dojos
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Manage regional dojo addresses, branch Sensei contacts, phone numbers, and Google map embed links.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="px-4 py-2.5 bg-[#E50914] hover:bg-red-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-red-600/30 flex items-center gap-2 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Add Dojo Location
        </button>
      </div>

      <AdminDataTable
        columns={columns}
        data={locations}
        onEdit={handleOpenEdit}
        onDelete={(item) => setDeleteTarget(item)}
        searchPlaceholder="Search dojos by city or branch sensei..."
        title="FSKAI Branch Dojo Directory"
        subtitle={`Total ${locations.length} official training centers active`}
      />

      <AdminModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingItem ? 'Edit Dojo Location' : 'Create Dojo Location'}
        maxWidth="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <AdminFormField label="Dojo Branch Name" required>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. FSKAI Central Honbu Dojo"
              className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-sm text-white focus:outline-none"
            />
          </AdminFormField>

          <AdminFormField label="Full Postal Address" required>
            <textarea
              required
              rows={2}
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              placeholder="Street name, landmark, city, state, pincode..."
              className="w-full p-3 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none resize-none"
            ></textarea>
          </AdminFormField>

          <div className="grid grid-cols-2 gap-4">
            <AdminFormField label="Branch Sensei In-Charge">
              <input
                type="text"
                value={formData.branchSensei}
                onChange={(e) => setFormData({ ...formData, branchSensei: e.target.value })}
                placeholder="e.g. Hanshi Sunil Gavaskar"
                className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              />
            </AdminFormField>

            <AdminFormField label="Contact Phone">
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="e.g. +91 98400 12345"
                className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              />
            </AdminFormField>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <AdminFormField label="Branch Contact Email">
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="e.g. chennai@fskai.org"
                className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              />
            </AdminFormField>

            <AdminFormField label="Training Hours Schedule">
              <input
                type="text"
                value={formData.trainingHours}
                onChange={(e) => setFormData({ ...formData, trainingHours: e.target.value })}
                placeholder="e.g. Mon - Sat: 06:00 AM - 08:30 PM"
                className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              />
            </AdminFormField>
          </div>

          <AdminFormField label="Google Maps Embed URL">
            <input
              type="text"
              value={formData.mapUrl}
              onChange={(e) => setFormData({ ...formData, mapUrl: e.target.value })}
              placeholder="https://maps.google.com/..."
              className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
            />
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
              Save Dojo Location
            </button>
          </div>
        </form>
      </AdminModal>

      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && deleteLocation(deleteTarget.id)}
        title="Delete Dojo Location"
        message={`Are you sure you want to delete "${deleteTarget?.name}"?`}
      />
    </div>
  );
};
