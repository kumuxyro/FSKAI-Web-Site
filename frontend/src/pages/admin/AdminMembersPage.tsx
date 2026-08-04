import React, { useState, useEffect } from 'react';
import {
  Users,
  Search,
  Plus,
  Trash2,
  Edit,
  CheckCircle,
  XCircle,
  Filter,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  Clock,
  UserCheck,
} from 'lucide-react';
import {
  getMembersApi,
  createMemberApi,
  updateMemberApi,
  deleteMemberApi,
} from '../../services/api';

export const AdminMembersPage: React.FC = () => {
  const [members, setMembers] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<any | null>(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    age: '18',
    beltRank: 'White Belt',
    preferredBranch: 'Central Honbu Dojo, Mumbai',
    program: 'Traditional Shotokan Karate',
    status: 'pending',
    experienceYears: '0',
    notes: '',
  });

  const fetchMembers = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getMembersApi({
        search,
        status: statusFilter,
        page,
        limit: 8,
      });
      setMembers(res.data);
      setTotal(res.total);
      setTotalPages(res.totalPages);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch membership records.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, [page, statusFilter]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchMembers();
  };

  const handleOpenAddModal = () => {
    setEditingMember(null);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      age: '18',
      beltRank: 'White Belt',
      preferredBranch: 'Central Honbu Dojo, Mumbai',
      program: 'Traditional Shotokan Karate',
      status: 'pending',
      experienceYears: '0',
      notes: '',
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (member: any) => {
    setEditingMember(member);
    setFormData({
      fullName: member.fullName || '',
      email: member.email || '',
      phone: member.phone || '',
      age: (member.age || 18).toString(),
      beltRank: member.beltRank || 'White Belt',
      preferredBranch: member.preferredBranch || 'Central Honbu Dojo, Mumbai',
      program: member.program || 'Traditional Shotokan Karate',
      status: member.status || 'pending',
      experienceYears: (member.experienceYears || 0).toString(),
      notes: member.notes || '',
    });
    setIsModalOpen(true);
  };

  const handleSaveMember = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingMember) {
        await updateMemberApi(editingMember.id, formData);
      } else {
        await createMemberApi(formData);
      }
      setIsModalOpen(false);
      fetchMembers();
    } catch (err: any) {
      alert(err.message || 'Error saving member data');
    }
  };

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      await updateMemberApi(id, { status: newStatus });
      fetchMembers();
    } catch (err: any) {
      alert(err.message || 'Failed to update status');
    }
  };

  const handleDeleteMember = async (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete application for ${name}?`)) {
      try {
        await deleteMemberApi(id);
        fetchMembers();
      } catch (err: any) {
        alert(err.message || 'Failed to delete record');
      }
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
      case 'active':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <CheckCircle className="w-3.5 h-3.5" /> {status.toUpperCase()}
          </span>
        );
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Clock className="w-3.5 h-3.5" /> PENDING
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-red-500/10 text-red-400 border border-red-500/20">
            <XCircle className="w-3.5 h-3.5" /> REJECTED
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-zinc-800 text-zinc-300">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Title Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-3">
            <Users className="w-7 h-7 text-[#E50914]" />
            Membership Applications & Student Records
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            Manage incoming dojo trial requests, student registrations, and belt level assignments.
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-[#E50914] hover:bg-red-500 text-white shadow-lg shadow-red-600/30 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add New Application
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 bg-[#0D0D10] p-4 rounded-2xl border border-white/10">
        <form onSubmit={handleSearchSubmit} className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            placeholder="Search by name, phone, branch, or belt rank..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-zinc-900/80 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E50914]"
          />
        </form>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
          <span className="text-xs text-zinc-500 font-semibold flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Status:
          </span>
          {['all', 'pending', 'approved', 'active', 'rejected'].map((st) => (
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
              {st}
            </button>
          ))}
          <button
            onClick={fetchMembers}
            className="p-2 text-zinc-400 hover:text-white bg-zinc-800 rounded-lg"
            title="Refresh list"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400 text-xs">
          <ShieldAlert className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Table Data */}
      <div className="bg-[#0D0D10] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
        {loading ? (
          <div className="p-12 text-center text-zinc-500 text-xs flex flex-col items-center justify-center gap-3">
            <RefreshCw className="w-6 h-6 animate-spin text-[#E50914]" />
            Loading membership database...
          </div>
        ) : members.length === 0 ? (
          <div className="p-12 text-center text-zinc-500 text-xs space-y-2">
            <UserCheck className="w-8 h-8 mx-auto text-zinc-600" />
            <p className="font-bold text-zinc-400">No applications found matching criteria.</p>
            <p className="text-[11px] text-zinc-600">Try adjusting your search query or status filter.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-900/90 text-zinc-400 font-bold uppercase tracking-wider text-[10px] border-b border-white/10">
                <tr>
                  <th className="p-4">Applicant Name</th>
                  <th className="p-4">Contact Info</th>
                  <th className="p-4">Program & Branch</th>
                  <th className="p-4">Belt Rank</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {members.map((m) => (
                  <tr key={m.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="p-4">
                      <div className="font-bold text-white text-sm">{m.fullName}</div>
                      <div className="text-[10px] text-zinc-500">
                        Age: {m.age || 'N/A'} • Exp: {m.experienceYears || 0} yrs
                      </div>
                    </td>
                    <td className="p-4 space-y-0.5">
                      <div className="text-zinc-200 font-medium">{m.phone}</div>
                      <div className="text-zinc-500 text-[11px]">{m.email || 'No email provided'}</div>
                    </td>
                    <td className="p-4">
                      <div className="font-semibold text-red-400">{m.program}</div>
                      <div className="text-zinc-400 text-[11px]">{m.preferredBranch}</div>
                    </td>
                    <td className="p-4">
                      <span className="px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 font-bold text-[11px]">
                        {m.beltRank || 'White Belt'}
                      </span>
                    </td>
                    <td className="p-4">{getStatusBadge(m.status)}</td>
                    <td className="p-4 text-right space-x-2">
                      {m.status === 'pending' && (
                        <>
                          <button
                            onClick={() => handleUpdateStatus(m.id, 'approved')}
                            className="p-1.5 text-emerald-400 hover:bg-emerald-500/10 rounded-lg transition-colors"
                            title="Approve Application"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleUpdateStatus(m.id, 'rejected')}
                            className="p-1.5 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                            title="Reject Application"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => handleOpenEditModal(m)}
                        className="p-1.5 text-zinc-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                        title="Edit Details"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteMember(m.id, m.fullName)}
                        className="p-1.5 text-zinc-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                        title="Delete Record"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination Controls */}
        <div className="p-4 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400">
          <div>
            Showing <span className="font-bold text-white">{members.length}</span> of{' '}
            <span className="font-bold text-white">{total}</span> applications
          </div>
          <div className="flex items-center gap-2">
            <button
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
              className="p-2 bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40 text-white rounded-lg transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-bold text-white">
              Page {page} of {totalPages}
            </span>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
              className="p-2 bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40 text-white rounded-lg transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Modal Form */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#121215] border border-white/10 rounded-2xl w-full max-w-lg p-6 space-y-4 shadow-2xl animate-fadeIn">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="font-bold text-white text-base">
                {editingMember ? 'Edit Application Record' : 'Add New Member Application'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-zinc-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveMember} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-400 mb-1 font-semibold">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full p-2.5 bg-zinc-900 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#E50914]"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1 font-semibold">Phone Number *</label>
                  <input
                    type="text"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full p-2.5 bg-zinc-900 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#E50914]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-400 mb-1 font-semibold">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full p-2.5 bg-zinc-900 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#E50914]"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1 font-semibold">Age</label>
                  <input
                    type="number"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    className="w-full p-2.5 bg-zinc-900 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#E50914]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-400 mb-1 font-semibold">Belt Rank</label>
                  <select
                    value={formData.beltRank}
                    onChange={(e) => setFormData({ ...formData, beltRank: e.target.value })}
                    className="w-full p-2.5 bg-zinc-900 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#E50914]"
                  >
                    <option value="White Belt">White Belt</option>
                    <option value="Yellow Belt">Yellow Belt</option>
                    <option value="Green Belt">Green Belt</option>
                    <option value="Brown Belt">Brown Belt</option>
                    <option value="Black Belt 1st Dan">Black Belt 1st Dan</option>
                    <option value="Black Belt 2nd Dan+">Black Belt 2nd Dan+</option>
                  </select>
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1 font-semibold">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full p-2.5 bg-zinc-900 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#E50914]"
                  >
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="active">Active</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 mb-1 font-semibold">Preferred Branch</label>
                <input
                  type="text"
                  value={formData.preferredBranch}
                  onChange={(e) => setFormData({ ...formData, preferredBranch: e.target.value })}
                  className="w-full p-2.5 bg-zinc-900 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#E50914]"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1 font-semibold">Notes / Special Instructions</label>
                <textarea
                  rows={2}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full p-2.5 bg-zinc-900 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#E50914]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#E50914] hover:bg-red-500 text-white font-bold shadow-lg shadow-red-600/30"
                >
                  Save Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
