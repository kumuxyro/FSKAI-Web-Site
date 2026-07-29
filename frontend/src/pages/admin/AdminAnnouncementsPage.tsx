import React, { useState } from 'react';
import { Plus, Megaphone, Bell } from 'lucide-react';
import { useAdminCMS } from '../../contexts/AdminCMSContext';
import { AnnouncementItem, ContentStatus } from '../../types/admin';
import { AdminDataTable, Column } from '../../components/admin/common/AdminDataTable';
import { AdminModal } from '../../components/admin/common/AdminModal';
import { ConfirmModal } from '../../components/admin/common/ConfirmModal';
import { AdminFormField } from '../../components/admin/common/AdminFormField';

export const AdminAnnouncementsPage: React.FC = () => {
  const {
    announcements,
    addAnnouncement,
    updateAnnouncement,
    deleteAnnouncement,
    bulkDeleteAnnouncements,
    bulkPublishAnnouncements,
  } = useAdminCMS();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<AnnouncementItem | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<AnnouncementItem | null>(null);

  // Form State
  const [formData, setFormData] = useState<{
    title: string;
    content: string;
    type: 'alert' | 'event' | 'general' | 'closure';
    priority: 'high' | 'normal' | 'low';
    status: ContentStatus;
    bannerBg: string;
    linkUrl: string;
  }>({
    title: '',
    content: '',
    type: 'general',
    priority: 'normal',
    status: 'published',
    bannerBg: '#E50914',
    linkUrl: '',
  });

  const handleOpenCreate = () => {
    setEditingItem(null);
    setFormData({
      title: '',
      content: '',
      type: 'general',
      priority: 'normal',
      status: 'published',
      bannerBg: '#E50914',
      linkUrl: '',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: AnnouncementItem) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      content: item.content,
      type: item.type,
      priority: item.priority,
      status: item.status,
      bannerBg: item.bannerBg || '#E50914',
      linkUrl: item.linkUrl || '',
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    if (editingItem) {
      updateAnnouncement(editingItem.id, formData);
    } else {
      addAnnouncement(formData);
    }

    setIsModalOpen(false);
  };

  const columns: Column<AnnouncementItem>[] = [
    {
      header: 'Announcement Title',
      accessor: (row) => (
        <div>
          <span className="font-bold text-white block">{row.title}</span>
          <span className="text-xs text-zinc-400 line-clamp-1 mt-0.5">{row.content}</span>
        </div>
      ),
    },
    {
      header: 'Category Type',
      accessor: (row) => (
        <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white/5 border border-white/10 text-zinc-300 capitalize">
          {row.type}
        </span>
      ),
    },
    {
      header: 'Priority',
      accessor: (row) => {
        const colors = {
          high: 'bg-red-500/20 text-red-400 border-red-500/30',
          normal: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
          low: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
        }[row.priority];
        return (
          <span className={`px-2 py-0.5 rounded text-[11px] font-bold uppercase border ${colors}`}>
            {row.priority}
          </span>
        );
      },
    },
    {
      header: 'Publish Date',
      accessor: 'publishDate',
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
            <Megaphone className="w-6 h-6 text-red-500" /> Announcements & Alerts CMS
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Manage sitewide breaking news banners, dojo closure alerts, and priority tournament notices.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="px-4 py-2.5 bg-[#E50914] hover:bg-red-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-red-600/30 flex items-center gap-2 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Create Announcement
        </button>
      </div>

      {/* Main Data Table */}
      <AdminDataTable
        columns={columns}
        data={announcements}
        onEdit={handleOpenEdit}
        onDelete={(item) => setDeleteTarget(item)}
        onBulkDelete={(ids) => bulkDeleteAnnouncements(ids)}
        onBulkStatusChange={(ids, status) => bulkPublishAnnouncements(ids, status)}
        searchPlaceholder="Search announcements..."
        title="Active Announcement Feed"
        subtitle={`Total ${announcements.length} announcement records in local store`}
      />

      {/* Create / Edit Modal */}
      <AdminModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingItem ? 'Edit Announcement' : 'Create New Announcement'}
        subtitle="Publish or draft sitewide alert banners"
        maxWidth="xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <AdminFormField label="Announcement Title" required>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., FSKAI National Championship 2026 Registration Open"
              className="w-full px-3.5 py-2.5 bg-[#18181B] border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-[#E50914]"
            />
          </AdminFormField>

          <AdminFormField label="Announcement Content" required>
            <textarea
              required
              rows={4}
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              placeholder="Provide clear details for students and branch senseis..."
              className="w-full p-3.5 bg-[#18181B] border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-[#E50914] resize-y"
            ></textarea>
          </AdminFormField>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <AdminFormField label="Category Type">
              <select
                value={formData.type}
                onChange={(e) =>
                  setFormData({ ...formData, type: e.target.value as any })
                }
                className="w-full px-3 py-2.5 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              >
                <option value="general">General Notice</option>
                <option value="event">Event / Championship</option>
                <option value="alert">Urgent Alert</option>
                <option value="closure">Dojo Closure</option>
              </select>
            </AdminFormField>

            <AdminFormField label="Priority Level">
              <select
                value={formData.priority}
                onChange={(e) =>
                  setFormData({ ...formData, priority: e.target.value as any })
                }
                className="w-full px-3 py-2.5 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              >
                <option value="high">High Priority</option>
                <option value="normal">Normal</option>
                <option value="low">Low Priority</option>
              </select>
            </AdminFormField>

            <AdminFormField label="Publish Status">
              <select
                value={formData.status}
                onChange={(e) =>
                  setFormData({ ...formData, status: e.target.value as any })
                }
                className="w-full px-3 py-2.5 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
                <option value="archived">Archived</option>
              </select>
            </AdminFormField>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <AdminFormField label="Banner Background Color">
              <input
                type="color"
                value={formData.bannerBg}
                onChange={(e) => setFormData({ ...formData, bannerBg: e.target.value })}
                className="w-full h-10 bg-[#18181B] border border-white/10 rounded-xl cursor-pointer p-1"
              />
            </AdminFormField>

            <AdminFormField label="Optional Action Link URL">
              <input
                type="text"
                value={formData.linkUrl}
                onChange={(e) => setFormData({ ...formData, linkUrl: e.target.value })}
                placeholder="e.g. /events or https://..."
                className="w-full px-3.5 py-2.5 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              />
            </AdminFormField>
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
              {editingItem ? 'Save Changes' : 'Create Announcement'}
            </button>
          </div>
        </form>
      </AdminModal>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && deleteAnnouncement(deleteTarget.id)}
        title="Delete Announcement"
        message={`Are you sure you want to delete "${deleteTarget?.title}"?`}
      />
    </div>
  );
};
