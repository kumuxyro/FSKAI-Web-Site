import React, { useState, useEffect } from 'react';
import {
  HelpCircle,
  Search,
  Filter,
  RefreshCw,
  Trash2,
  CheckCircle,
  Clock,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  Mail,
  Phone,
  Plus,
} from 'lucide-react';
import {
  getContactsApi,
  createContactApi,
  updateContactApi,
  deleteContactApi,
} from '../../services/api';

export const AdminContactsPage: React.FC = () => {
  const [contacts, setContacts] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const [selectedContact, setSelectedContact] = useState<any | null>(null);
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [newFormData, setNewFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    type: 'General Inquiry',
  });

  const fetchContacts = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getContactsApi({
        search,
        status: statusFilter,
        page,
        limit: 8,
      });
      setContacts(res.data);
      setTotal(res.total);
      setTotalPages(res.totalPages);
    } catch (err: any) {
      setError(err.message || 'Failed to load contact requests.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, [page, statusFilter]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchContacts();
  };

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      await updateContactApi(id, { status: newStatus });
      fetchContacts();
      if (selectedContact && selectedContact.id === id) {
        setSelectedContact({ ...selectedContact, status: newStatus });
      }
    } catch (err: any) {
      alert(err.message || 'Failed to update contact status');
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Delete this contact inquiry permanently?')) {
      try {
        await deleteContactApi(id);
        if (selectedContact && selectedContact.id === id) {
          setSelectedContact(null);
        }
        fetchContacts();
      } catch (err: any) {
        alert(err.message || 'Failed to delete contact request.');
      }
    }
  };

  const handleCreateInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createContactApi(newFormData);
      setIsNewModalOpen(false);
      setNewFormData({
        fullName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        type: 'General Inquiry',
      });
      fetchContacts();
    } catch (err: any) {
      alert(err.message || 'Failed to create contact entry');
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'new':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#E50914]/20 text-[#E50914] border border-[#E50914]/30">
            <Clock className="w-3 h-3" /> NEW
          </span>
        );
      case 'in_progress':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            IN PROGRESS
          </span>
        );
      case 'replied':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <CheckCircle className="w-3 h-3" /> REPLIED
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-zinc-800 text-zinc-400">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-3">
            <HelpCircle className="w-7 h-7 text-[#E50914]" />
            Contact Inquiries & Public Requests
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            Review and respond to messages submitted via website contact and dojo branch inquiry forms.
          </p>
        </div>

        <button
          onClick={() => setIsNewModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-[#E50914] hover:bg-red-500 text-white shadow-lg shadow-red-600/30 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add Inquiry Record
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 bg-[#0D0D10] p-4 rounded-2xl border border-white/10">
        <form onSubmit={handleSearchSubmit} className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            placeholder="Search inquiries by sender name, email, subject, or message content..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-zinc-900/80 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E50914]"
          />
        </form>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
          <span className="text-xs text-zinc-500 font-semibold flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Filter:
          </span>
          {['all', 'new', 'in_progress', 'replied'].map((st) => (
            <button
              key={st}
              onClick={() => {
                setStatusFilter(st);
                setPage(1);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-colors ${
                statusFilter === st
                  ? 'bg-[#E50914] text-white'
                  : 'bg-zinc-800/80 text-zinc-400 hover:text-white'
              }`}
            >
              {st.replace('_', ' ')}
            </button>
          ))}
          <button
            onClick={fetchContacts}
            className="p-2 text-zinc-400 hover:text-white bg-zinc-800 rounded-lg"
            title="Refresh list"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400 text-xs">
          <ShieldAlert className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Main Grid: Contact List + Detail Pane */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Contact Items Table / List */}
        <div className="lg:col-span-7 bg-[#0D0D10] border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
          {loading ? (
            <div className="p-12 text-center text-zinc-500 text-xs flex flex-col items-center justify-center gap-3">
              <RefreshCw className="w-6 h-6 animate-spin text-[#E50914]" />
              Fetching contact requests...
            </div>
          ) : contacts.length === 0 ? (
            <div className="p-12 text-center text-zinc-500 text-xs space-y-2">
              <MessageSquare className="w-8 h-8 mx-auto text-zinc-600" />
              <p className="font-bold text-zinc-400">No contact messages found.</p>
            </div>
          ) : (
            <div className="divide-y divide-white/5">
              {contacts.map((c) => (
                <div
                  key={c.id}
                  onClick={() => setSelectedContact(c)}
                  className={`p-4 cursor-pointer transition-all hover:bg-white/[0.03] ${
                    selectedContact?.id === c.id ? 'bg-white/5 border-l-4 border-l-[#E50914]' : ''
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-white text-sm">{c.fullName}</span>
                    {getStatusBadge(c.status)}
                  </div>
                  <p className="text-xs font-semibold text-zinc-300 truncate">{c.subject}</p>
                  <p className="text-[11px] text-zinc-500 line-clamp-2 mt-1">{c.message}</p>
                  <div className="flex items-center justify-between text-[10px] text-zinc-500 mt-2">
                    <span className="px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 font-semibold">
                      {c.type || 'General'}
                    </span>
                    <span>{new Date(c.createdAt || Date.now()).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          <div className="p-4 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400 mt-auto">
            <div>
              Total <span className="font-bold text-white">{total}</span> requests
            </div>
            <div className="flex items-center gap-2">
              <button
                disabled={page <= 1}
                onClick={() => setPage(page - 1)}
                className="p-1.5 bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40 text-white rounded-lg"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="font-bold text-white">
                {page} / {totalPages}
              </span>
              <button
                disabled={page >= totalPages}
                onClick={() => setPage(page + 1)}
                className="p-1.5 bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40 text-white rounded-lg"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Contact Message Preview Detail Drawer */}
        <div className="lg:col-span-5 bg-[#0D0D10] border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col">
          {selectedContact ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div>
                  <h3 className="font-black text-white text-lg">{selectedContact.fullName}</h3>
                  <p className="text-xs text-zinc-400">{selectedContact.type}</p>
                </div>
                {getStatusBadge(selectedContact.status)}
              </div>

              {/* Contact Info Pills */}
              <div className="space-y-2 text-xs">
                {selectedContact.email && (
                  <div className="flex items-center gap-2 text-zinc-300">
                    <Mail className="w-4 h-4 text-red-400 shrink-0" />
                    <a href={`mailto:${selectedContact.email}`} className="hover:underline">
                      {selectedContact.email}
                    </a>
                  </div>
                )}
                {selectedContact.phone && (
                  <div className="flex items-center gap-2 text-zinc-300">
                    <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                    <a href={`tel:${selectedContact.phone}`} className="hover:underline">
                      {selectedContact.phone}
                    </a>
                  </div>
                )}
              </div>

              {/* Subject & Full Message */}
              <div className="space-y-2">
                <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Subject</p>
                <p className="text-sm font-bold text-white bg-zinc-900/80 p-3 rounded-xl border border-white/5">
                  {selectedContact.subject}
                </p>

                <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider pt-2">
                  Message Content
                </p>
                <div className="text-xs text-zinc-300 bg-zinc-900/80 p-4 rounded-xl border border-white/5 whitespace-pre-wrap leading-relaxed min-h-[140px]">
                  {selectedContact.message}
                </div>
              </div>

              {/* Status Action Buttons */}
              <div className="space-y-2 pt-4 border-t border-white/10">
                <p className="text-[11px] font-bold text-zinc-500 uppercase">Change Status</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => handleUpdateStatus(selectedContact.id, 'in_progress')}
                    className="px-3 py-1.5 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-lg text-xs font-bold hover:bg-amber-500/30"
                  >
                    Mark In Progress
                  </button>
                  <button
                    onClick={() => handleUpdateStatus(selectedContact.id, 'replied')}
                    className="px-3 py-1.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-lg text-xs font-bold hover:bg-emerald-500/30"
                  >
                    Mark Replied
                  </button>
                  <button
                    onClick={() => handleDelete(selectedContact.id)}
                    className="px-3 py-1.5 bg-red-500/20 text-red-300 border border-red-500/30 rounded-lg text-xs font-bold hover:bg-red-500/30 ml-auto"
                  >
                    <Trash2 className="w-3.5 h-3.5 inline mr-1" /> Delete
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="my-auto text-center p-8 text-zinc-500 space-y-2">
              <MessageSquare className="w-10 h-10 mx-auto text-zinc-700" />
              <p className="font-bold text-zinc-400 text-sm">No Message Selected</p>
              <p className="text-xs text-zinc-600">
                Click on any inquiry from the left list to read the full message and take actions.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* New Inquiry Modal */}
      {isNewModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#121215] border border-white/10 rounded-2xl w-full max-w-lg p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="font-bold text-white text-base">Add New Inquiry Record</h3>
              <button onClick={() => setIsNewModalOpen(false)} className="text-zinc-400 hover:text-white">
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateInquiry} className="space-y-4 text-xs">
              <div>
                <label className="block text-zinc-400 mb-1 font-semibold">Full Name *</label>
                <input
                  type="text"
                  required
                  value={newFormData.fullName}
                  onChange={(e) => setNewFormData({ ...newFormData, fullName: e.target.value })}
                  className="w-full p-2.5 bg-zinc-900 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#E50914]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-400 mb-1 font-semibold">Email Address</label>
                  <input
                    type="email"
                    value={newFormData.email}
                    onChange={(e) => setNewFormData({ ...newFormData, email: e.target.value })}
                    className="w-full p-2.5 bg-zinc-900 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#E50914]"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1 font-semibold">Phone Number</label>
                  <input
                    type="text"
                    value={newFormData.phone}
                    onChange={(e) => setNewFormData({ ...newFormData, phone: e.target.value })}
                    className="w-full p-2.5 bg-zinc-900 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#E50914]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 mb-1 font-semibold">Inquiry Subject</label>
                <input
                  type="text"
                  required
                  value={newFormData.subject}
                  onChange={(e) => setNewFormData({ ...newFormData, subject: e.target.value })}
                  className="w-full p-2.5 bg-zinc-900 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#E50914]"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1 font-semibold">Message Body *</label>
                <textarea
                  rows={4}
                  required
                  value={newFormData.message}
                  onChange={(e) => setNewFormData({ ...newFormData, message: e.target.value })}
                  className="w-full p-2.5 bg-zinc-900 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#E50914]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsNewModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#E50914] hover:bg-red-500 text-white font-bold shadow-lg shadow-red-600/30"
                >
                  Save Inquiry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
