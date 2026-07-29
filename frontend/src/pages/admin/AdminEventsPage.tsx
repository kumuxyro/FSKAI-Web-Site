import React, { useState } from 'react';
import { Plus, Calendar, MapPin, Users, DollarSign, Star } from 'lucide-react';
import { useAdminCMS } from '../../contexts/AdminCMSContext';
import { AdminEventItem, ContentStatus } from '../../types/admin';
import { AdminDataTable, Column } from '../../components/admin/common/AdminDataTable';
import { AdminModal } from '../../components/admin/common/AdminModal';
import { ConfirmModal } from '../../components/admin/common/ConfirmModal';
import { AdminFormField } from '../../components/admin/common/AdminFormField';
import { ImageUploader } from '../../components/admin/common/ImageUploader';

export const AdminEventsPage: React.FC = () => {
  const {
    events,
    addEvent,
    updateEvent,
    deleteEvent,
    bulkDeleteEvents,
    bulkPublishEvents,
  } = useAdminCMS();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<AdminEventItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminEventItem | null>(null);

  const [formData, setFormData] = useState<Omit<AdminEventItem, 'id' | 'registeredCount'>>({
    title: '',
    category: 'Tournament',
    date: '2026-09-01',
    time: '09:00 AM - 05:00 PM',
    location: '',
    registrationDeadline: '2026-08-25',
    fee: '₹1,500',
    capacity: 200,
    status: 'published',
    image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=1200&auto=format&fit=crop',
    description: '',
    featured: false,
  });

  const handleOpenCreate = () => {
    setEditingItem(null);
    setFormData({
      title: '',
      category: 'Tournament',
      date: new Date().toISOString().split('T')[0],
      time: '09:00 AM - 05:00 PM',
      location: 'FSKAI Honbu Dojo, Chennai',
      registrationDeadline: new Date().toISOString().split('T')[0],
      fee: '₹1,500',
      capacity: 200,
      status: 'published',
      image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=1200&auto=format&fit=crop',
      description: '',
      featured: false,
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: AdminEventItem) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      category: item.category,
      date: item.date,
      time: item.time,
      location: item.location,
      registrationDeadline: item.registrationDeadline,
      fee: item.fee,
      capacity: item.capacity,
      status: item.status,
      image: item.image,
      description: item.description,
      featured: item.featured,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    if (editingItem) {
      updateEvent(editingItem.id, formData);
    } else {
      addEvent(formData);
    }

    setIsModalOpen(false);
  };

  const columns: Column<AdminEventItem>[] = [
    {
      header: 'Event Name',
      accessor: (row) => (
        <div className="flex items-center gap-3">
          <img
            src={row.image}
            alt={row.title}
            className="w-12 h-12 rounded-lg object-cover border border-white/10 shrink-0"
          />
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-white">{row.title}</span>
              {row.featured && (
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" title="Featured Event" />
              )}
            </div>
            <span className="text-xs text-zinc-400 flex items-center gap-1 mt-0.5">
              <MapPin className="w-3 h-3 text-red-500" /> {row.location}
            </span>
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
      header: 'Event Date',
      accessor: (row) => (
        <div className="text-xs">
          <span className="text-white font-medium block">{row.date}</span>
          <span className="text-zinc-500 block text-[11px]">{row.time}</span>
        </div>
      ),
    },
    {
      header: 'Registrations',
      accessor: (row) => {
        const pct = Math.round((row.registeredCount / row.capacity) * 100) || 0;
        return (
          <div className="w-32 space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-zinc-300 font-medium">{row.registeredCount} / {row.capacity}</span>
              <span className="text-zinc-500 text-[10px]">{pct}%</span>
            </div>
            <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-[#E50914] h-full transition-all"
                style={{ width: `${Math.min(pct, 100)}%` }}
              ></div>
            </div>
          </div>
        );
      },
    },
    {
      header: 'Entry Fee',
      accessor: 'fee',
    },
    {
      header: 'Status',
      accessor: 'status',
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <Calendar className="w-6 h-6 text-red-500" /> Tournament & Event Management
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Schedule championship tournaments, Dan black belt gradings, technical seminars, and summer camps.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="px-4 py-2.5 bg-[#E50914] hover:bg-red-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-red-600/30 flex items-center gap-2 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Add Event / Tournament
        </button>
      </div>

      {/* Main Data Table */}
      <AdminDataTable
        columns={columns}
        data={events}
        onEdit={handleOpenEdit}
        onDelete={(item) => setDeleteTarget(item)}
        onBulkDelete={(ids) => bulkDeleteEvents(ids)}
        onBulkStatusChange={(ids, status) => bulkPublishEvents(ids, status)}
        searchPlaceholder="Search events by title or location..."
        title="Event Schedule Catalog"
        subtitle={`Total ${events.length} events scheduled in CMS database`}
      />

      {/* Create / Edit Modal */}
      <AdminModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingItem ? 'Edit Event Details' : 'Create New Event'}
        subtitle="Configure dates, location, capacity, and entry requirements"
        maxWidth="2xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <AdminFormField label="Event Title" required>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g. All-India Shotokan Kumite Cup 2026"
              className="w-full px-3.5 py-2.5 bg-[#18181B] border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-[#E50914]"
            />
          </AdminFormField>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <AdminFormField label="Category Type">
              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value as any })
                }
                className="w-full px-3 py-2.5 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              >
                <option value="Tournament">Tournament / Cup</option>
                <option value="Seminar">Master Seminar</option>
                <option value="Grading">Dan Black Belt Grading</option>
                <option value="Camp">Summer Training Camp</option>
              </select>
            </AdminFormField>

            <AdminFormField label="Location / Venue Name" required>
              <input
                type="text"
                required
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="e.g., JN Stadium, Chennai"
                className="w-full px-3.5 py-2.5 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              />
            </AdminFormField>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <AdminFormField label="Event Date">
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-3 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              />
            </AdminFormField>

            <AdminFormField label="Time Schedule">
              <input
                type="text"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                placeholder="e.g. 08:00 AM - 05:00 PM"
                className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              />
            </AdminFormField>

            <AdminFormField label="Registration Deadline">
              <input
                type="date"
                value={formData.registrationDeadline}
                onChange={(e) =>
                  setFormData({ ...formData, registrationDeadline: e.target.value })
                }
                className="w-full px-3 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              />
            </AdminFormField>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <AdminFormField label="Entry Fee">
              <input
                type="text"
                value={formData.fee}
                onChange={(e) => setFormData({ ...formData, fee: e.target.value })}
                placeholder="e.g. ₹1,500"
                className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              />
            </AdminFormField>

            <AdminFormField label="Max Capacity (Participants)">
              <input
                type="number"
                min={1}
                value={formData.capacity}
                onChange={(e) =>
                  setFormData({ ...formData, capacity: parseInt(e.target.value) || 100 })
                }
                className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              />
            </AdminFormField>

            <AdminFormField label="Publish Status">
              <select
                value={formData.status}
                onChange={(e) =>
                  setFormData({ ...formData, status: e.target.value as any })
                }
                className="w-full px-3 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
                <option value="archived">Archived</option>
              </select>
            </AdminFormField>
          </div>

          <ImageUploader
            label="Event Cover Image"
            value={formData.image}
            onChange={(url) => setFormData({ ...formData, image: url })}
          />

          <AdminFormField label="Event Description & Rules">
            <textarea
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Outline competition rules, kata list, and age divisions..."
              className="w-full p-3 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none resize-y"
            ></textarea>
          </AdminFormField>

          <div className="flex items-center gap-2 pt-2">
            <input
              type="checkbox"
              id="featured"
              checked={formData.featured}
              onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
              className="rounded border-zinc-700 bg-zinc-900 text-[#E50914] focus:ring-0 cursor-pointer"
            />
            <label htmlFor="featured" className="text-xs text-zinc-300 font-medium cursor-pointer">
              Mark as Featured Event on Homepage Hero & Ticker
            </label>
          </div>

          {/* Action Footer */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl text-xs font-bold bg-[#E50914] hover:bg-red-500 text-white shadow-lg shadow-red-600/30 transition-all"
            >
              {editingItem ? 'Save Changes' : 'Create Event'}
            </button>
          </div>
        </form>
      </AdminModal>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && deleteEvent(deleteTarget.id)}
        title="Delete Event"
        message={`Are you sure you want to delete "${deleteTarget?.title}"?`}
      />
    </div>
  );
};
