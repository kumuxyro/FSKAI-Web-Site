import React, { useState } from 'react';
import { Plus, HelpCircle, ArrowUpDown } from 'lucide-react';
import { useAdminCMS } from '../../contexts/AdminCMSContext';
import { FAQCMSItem } from '../../types/admin';
import { AdminDataTable, Column } from '../../components/admin/common/AdminDataTable';
import { AdminModal } from '../../components/admin/common/AdminModal';
import { ConfirmModal } from '../../components/admin/common/ConfirmModal';
import { AdminFormField } from '../../components/admin/common/AdminFormField';

export const AdminFAQsPage: React.FC = () => {
  const { faqs, addFAQ, updateFAQ, deleteFAQ } = useAdminCMS();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<FAQCMSItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<FAQCMSItem | null>(null);

  const [formData, setFormData] = useState<Omit<FAQCMSItem, 'id'>>({
    question: '',
    answer: '',
    category: 'Admissions',
    order: 1,
    status: 'published',
  });

  const handleOpenCreate = () => {
    setEditingItem(null);
    setFormData({
      question: '',
      answer: '',
      category: 'Admissions',
      order: faqs.length + 1,
      status: 'published',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: FAQCMSItem) => {
    setEditingItem(item);
    setFormData({
      question: item.question,
      answer: item.answer,
      category: item.category,
      order: item.order,
      status: item.status,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.question.trim() || !formData.answer.trim()) return;

    if (editingItem) {
      updateFAQ(editingItem.id, formData);
    } else {
      addFAQ(formData);
    }
    setIsModalOpen(false);
  };

  const columns: Column<FAQCMSItem>[] = [
    {
      header: 'Question',
      accessor: (row) => (
        <div>
          <span className="font-bold text-white block">{row.question}</span>
          <span className="text-xs text-zinc-400 line-clamp-1 mt-0.5">{row.answer}</span>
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
      header: 'Display Order',
      accessor: 'order',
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
            <HelpCircle className="w-6 h-6 text-[#E50914]" /> FAQs Management
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Manage category-based frequently asked questions for prospective students and parents.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="px-4 py-2.5 bg-[#E50914] hover:bg-red-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-red-600/30 flex items-center gap-2 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Add FAQ
        </button>
      </div>

      <AdminDataTable
        columns={columns}
        data={faqs}
        onEdit={handleOpenEdit}
        onDelete={(item) => setDeleteTarget(item)}
        searchPlaceholder="Search questions or answers..."
        title="Help & Knowledge Base FAQ Items"
        subtitle={`Total ${faqs.length} FAQ questions configured`}
      />

      <AdminModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingItem ? 'Edit FAQ Item' : 'Create FAQ Item'}
        maxWidth="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <AdminFormField label="Question" required>
            <input
              type="text"
              required
              value={formData.question}
              onChange={(e) => setFormData({ ...formData, question: e.target.value })}
              placeholder="e.g. What is the minimum age to enroll a child in FSKAI?"
              className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-sm text-white focus:outline-none"
            />
          </AdminFormField>

          <AdminFormField label="Detailed Answer" required>
            <textarea
              required
              rows={4}
              value={formData.answer}
              onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
              placeholder="Provide a clear, helpful response..."
              className="w-full p-3 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none resize-y"
            ></textarea>
          </AdminFormField>

          <div className="grid grid-cols-2 gap-4">
            <AdminFormField label="Category">
              <input
                type="text"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                placeholder="e.g. Admissions / Certification / Belt Gradings"
                className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              />
            </AdminFormField>

            <AdminFormField label="Display Sort Order">
              <input
                type="number"
                min={1}
                value={formData.order}
                onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 1 })}
                className="w-full px-3.5 py-2 bg-[#18181B] border border-white/10 rounded-xl text-xs text-white focus:outline-none"
              />
            </AdminFormField>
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
              Save FAQ
            </button>
          </div>
        </form>
      </AdminModal>

      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && deleteFAQ(deleteTarget.id)}
        title="Delete FAQ"
        message={`Are you sure you want to delete this FAQ question?`}
      />
    </div>
  );
};
