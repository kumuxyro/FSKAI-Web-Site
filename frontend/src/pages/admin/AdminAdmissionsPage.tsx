import React, { useState, useEffect, useCallback } from 'react';
import {
  ClipboardList,
  Search,
  RefreshCw,
  Eye,
  Trash2,
  CheckCircle2,
  XCircle,
  Clock,
  PhoneCall,
  FileSearch,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  X,
  Save,
  MapPin,
  Mail,
  Phone,
  MessageSquare,
  User,
  Calendar,
  Award,
  AlertTriangle,
  Copy,
  Check,
} from 'lucide-react';
import {
  getAdmissionsApi,
  getAdmissionStatsApi,
  updateAdmissionApi,
  deleteAdmissionApi,
  AdmissionApplicationRecord,
  AdmissionStatus,
} from '../../services/api';
import { useAdminAuth } from '../../contexts/AdminAuthContext';

const STATUS_OPTIONS: AdmissionStatus[] = [
  'NEW',
  'UNDER REVIEW',
  'CONTACTED',
  'APPROVED',
  'REJECTED',
];

const FILTER_OPTIONS: Array<'ALL' | AdmissionStatus> = [
  'ALL',
  'NEW',
  'UNDER REVIEW',
  'CONTACTED',
  'APPROVED',
  'REJECTED',
];

function formatDateTime(iso?: string): string {
  if (!iso) return 'N/A';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function getStatusBadgeClasses(status: AdmissionStatus): string {
  switch (status) {
    case 'NEW':
      return 'bg-[#E50914]/15 text-red-400 border-[#E50914]/30';
    case 'UNDER REVIEW':
      return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
    case 'CONTACTED':
      return 'bg-sky-500/15 text-sky-400 border-sky-500/30';
    case 'APPROVED':
      return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
    case 'REJECTED':
      return 'bg-zinc-700/40 text-zinc-400 border-zinc-600/40';
    default:
      return 'bg-zinc-800 text-zinc-300 border-white/10';
  }
}

export const AdminAdmissionsPage: React.FC = () => {
  const { user } = useAdminAuth();
  const isSuperAdmin = user?.role === 'Super Admin';
  const canModify = user?.role === 'Super Admin' || user?.role === 'Event Manager';

  const [applications, setApplications] = useState<AdmissionApplicationRecord[]>([]);
  const [stats, setStats] = useState({
    total: 0,
    new: 0,
    underReview: 0,
    contacted: 0,
    approved: 0,
    rejected: 0,
  });

  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [searchInput, setSearchInput] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | AdmissionStatus>('ALL');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Detail modal state
  const [selectedApp, setSelectedApp] = useState<AdmissionApplicationRecord | null>(null);
  const [editStatus, setEditStatus] = useState<AdmissionStatus>('NEW');
  const [editNotes, setEditNotes] = useState('');
  const [savingDetail, setSavingDetail] = useState(false);
  const [copiedId, setCopiedId] = useState(false);

  // Inline delete confirmation modal state
  const [deleteTarget, setDeleteTarget] = useState<AdmissionApplicationRecord | null>(null);
  const [deleting, setDeleting] = useState(false);

  const showToast = (type: 'success' | 'error', text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4000);
  };

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [listRes, statsRes] = await Promise.all([
        getAdmissionsApi({
          search: appliedSearch || undefined,
          status: statusFilter === 'ALL' ? undefined : statusFilter,
          page,
          limit: 10,
        }),
        getAdmissionStatsApi(),
      ]);

      setApplications(listRes.data || []);
      setTotal(listRes.total || 0);
      setTotalPages(listRes.totalPages || 1);
      if (statsRes?.stats) {
        setStats(statsRes.stats);
      }
    } catch (err: any) {
      setError(err?.message || 'Failed to load admission applications.');
    } finally {
      setLoading(false);
    }
  }, [appliedSearch, statusFilter, page]);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    setAppliedSearch(searchInput.trim());
  };

  const handleClearSearch = () => {
    setSearchInput('');
    setAppliedSearch('');
    setPage(1);
  };

  const openDetailModal = (app: AdmissionApplicationRecord) => {
    setSelectedApp(app);
    setEditStatus(app.status);
    setEditNotes(app.adminNotes || '');
    setCopiedId(false);
  };

  const handleQuickStatusUpdate = async (
    app: AdmissionApplicationRecord,
    newStatus: AdmissionStatus
  ) => {
    if (!canModify) return;
    try {
      const res = await updateAdmissionApi(app.id, { status: newStatus });
      if (res?.data) {
        setApplications((prev) => prev.map((a) => (a.id === app.id ? res.data : a)));
        if (selectedApp?.id === app.id) {
          setSelectedApp(res.data);
          setEditStatus(res.data.status);
        }
      }
      showToast('success', `${app.applicationId} marked as ${newStatus}.`);
      fetchAll();
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to update application status.');
    }
  };

  const handleSaveDetailChanges = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedApp || !canModify) return;
    setSavingDetail(true);
    try {
      const res = await updateAdmissionApi(selectedApp.id, {
        status: editStatus,
        adminNotes: editNotes,
      });
      if (res?.data) {
        setSelectedApp(res.data);
      }
      showToast('success', `Saved updates for ${selectedApp.applicationId}.`);
      fetchAll();
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to save changes.');
    } finally {
      setSavingDetail(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget || !isSuperAdmin) return;
    setDeleting(true);
    try {
      await deleteAdmissionApi(deleteTarget.id);
      if (selectedApp?.id === deleteTarget.id) {
        setSelectedApp(null);
      }
      showToast('success', `Deleted application ${deleteTarget.applicationId}.`);
      setDeleteTarget(null);
      fetchAll();
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to delete application.');
    } finally {
      setDeleting(false);
    }
  };

  const handleCopyId = async (appId: string) => {
    try {
      await navigator.clipboard.writeText(appId);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const statCards = [
    {
      label: 'Total Applications',
      value: stats.total,
      icon: ClipboardList,
      accent: 'text-white border-white/10',
      filter: 'ALL' as const,
    },
    {
      label: 'New Applications',
      value: stats.new,
      icon: Clock,
      accent: 'text-red-400 border-[#E50914]/30',
      filter: 'NEW' as const,
    },
    {
      label: 'Under Review',
      value: stats.underReview,
      icon: FileSearch,
      accent: 'text-amber-400 border-amber-500/25',
      filter: 'UNDER REVIEW' as const,
    },
    {
      label: 'Contacted',
      value: stats.contacted,
      icon: PhoneCall,
      accent: 'text-sky-400 border-sky-500/25',
      filter: 'CONTACTED' as const,
    },
    {
      label: 'Approved',
      value: stats.approved,
      icon: CheckCircle2,
      accent: 'text-emerald-400 border-emerald-500/25',
      filter: 'APPROVED' as const,
    },
    {
      label: 'Rejected',
      value: stats.rejected,
      icon: XCircle,
      accent: 'text-zinc-400 border-zinc-600/30',
      filter: 'REJECTED' as const,
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl border shadow-2xl text-xs font-bold flex items-center gap-2 ${
            toast.type === 'success'
              ? 'bg-[#121614] border-emerald-500/30 text-emerald-400'
              : 'bg-[#181012] border-red-500/30 text-red-400'
          }`}
        >
          {toast.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4" />
          ) : (
            <ShieldAlert className="w-4 h-4" />
          )}
          <span>{toast.text}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <h1 className="text-2xl font-black text-white tracking-wide flex items-center gap-3 uppercase">
            <ClipboardList className="w-7 h-7 text-[#E50914]" />
            ADMISSION APPLICATIONS
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            Private review portal for FSKAI Join Association student admission submissions.
          </p>
        </div>

        <button
          onClick={fetchAll}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-zinc-800 hover:bg-zinc-700 text-white border border-white/10 transition-all cursor-pointer disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} /> Refresh Applications
        </button>
      </div>

      {/* 6 Dashboard Statistics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          const isSelected = statusFilter === card.filter;
          return (
            <button
              key={card.label}
              type="button"
              onClick={() => {
                setStatusFilter(card.filter);
                setPage(1);
              }}
              className={`text-left p-4 rounded-2xl bg-[#0D0D10] border transition-all cursor-pointer ${
                isSelected
                  ? 'border-[#E50914] ring-1 ring-[#E50914]/40 bg-[#141012]'
                  : `${card.accent} hover:bg-white/[0.03]`
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <Icon className={`w-4 h-4 ${card.accent.split(' ')[0]}`} />
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                  {card.filter === 'ALL' ? 'TOTAL' : 'STATUS'}
                </span>
              </div>
              <div className="text-2xl font-black text-white">{card.value}</div>
              <div className="text-[11px] text-zinc-400 font-semibold mt-0.5 truncate">
                {card.label}
              </div>
            </button>
          );
        })}
      </div>

      {/* Search & Status Filters */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 bg-[#0D0D10] p-4 rounded-2xl border border-white/10">
        <form onSubmit={handleSearchSubmit} className="relative flex-1 flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              placeholder="Search by student name, phone number, or Application ID (e.g. FSKAI-2026-...)"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full pl-10 pr-8 py-2.5 bg-zinc-900/90 border border-white/10 rounded-xl text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#E50914]"
            />
            {searchInput && (
              <button
                type="button"
                onClick={handleClearSearch}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-[#E50914] hover:bg-red-500 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer shrink-0"
          >
            Search
          </button>
        </form>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
          {FILTER_OPTIONS.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => {
                setStatusFilter(st);
                setPage(1);
              }}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-bold whitespace-nowrap transition-colors cursor-pointer ${
                statusFilter === st
                  ? 'bg-[#E50914] text-white shadow-md shadow-red-600/20'
                  : 'bg-zinc-800/80 text-zinc-400 hover:text-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400 text-xs">
          <ShieldAlert className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Applications Table */}
      <div className="bg-[#0D0D10] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
        {loading ? (
          <div className="p-14 text-center text-zinc-500 text-xs flex flex-col items-center gap-3">
            <RefreshCw className="w-6 h-6 animate-spin text-[#E50914]" />
            Loading admission applications...
          </div>
        ) : applications.length === 0 ? (
          <div className="p-14 text-center text-zinc-500 text-xs space-y-2">
            <ClipboardList className="w-9 h-9 mx-auto text-zinc-600" />
            <p className="font-bold text-zinc-300 text-sm">No admission applications found</p>
            <p className="text-[11px] text-zinc-500 max-w-md mx-auto">
              {appliedSearch || statusFilter !== 'ALL'
                ? 'Try clearing your search term or switching the status filter.'
                : 'Applications submitted through the public JOIN ASSOCIATION form will appear here automatically.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-900/90 text-zinc-400 font-bold uppercase tracking-wider text-[10px] border-b border-white/10">
                <tr>
                  <th className="p-4">Application ID</th>
                  <th className="p-4">Student</th>
                  <th className="p-4">Contact & WhatsApp</th>
                  <th className="p-4">Program & Location</th>
                  <th className="p-4">Submitted</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {applications.map((app) => (
                  <tr
                    key={app.id}
                    className="hover:bg-white/[0.025] transition-colors cursor-pointer"
                    onClick={() => openDetailModal(app)}
                  >
                    <td className="p-4">
                      <span className="font-mono font-bold text-[#E50914] bg-[#E50914]/10 border border-[#E50914]/20 px-2.5 py-1 rounded-md whitespace-nowrap">
                        {app.applicationId}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="font-bold text-white text-sm">{app.studentFullName}</div>
                      <div className="text-[11px] text-zinc-400">
                        {app.karateExperience} • {app.gender} • {app.city}
                      </div>
                    </td>
                    <td className="p-4 space-y-0.5">
                      <div className="text-zinc-200 font-medium">{app.contactNumber}</div>
                      <div className="text-zinc-400 text-[11px]">WA: {app.whatsappNumber}</div>
                      <div className="text-zinc-500 text-[11px] truncate max-w-[180px]">
                        {app.email}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="font-semibold text-zinc-200">{app.interestedProgram}</div>
                      <div className="text-zinc-500 text-[11px] truncate max-w-[200px]">
                        {app.preferredLocation}
                      </div>
                    </td>
                    <td className="p-4 text-zinc-400 whitespace-nowrap">
                      {formatDateTime(app.submittedAt || app.createdAt)}
                    </td>
                    <td className="p-4" onClick={(e) => e.stopPropagation()}>
                      {canModify ? (
                        <select
                          value={app.status}
                          onChange={(e) =>
                            handleQuickStatusUpdate(app, e.target.value as AdmissionStatus)
                          }
                          aria-label={`Change status for ${app.studentFullName}`}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border focus:outline-none cursor-pointer bg-[#121215] ${getStatusBadgeClasses(
                            app.status
                          )}`}
                        >
                          {STATUS_OPTIONS.map((st) => (
                            <option key={st} value={st} className="bg-[#121215] text-white">
                              {st}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <span
                          className={`inline-flex px-2.5 py-1 rounded-full text-[11px] font-bold border ${getStatusBadgeClasses(
                            app.status
                          )}`}
                        >
                          {app.status}
                        </span>
                      )}
                    </td>
                    <td
                      className="p-4 text-right whitespace-nowrap space-x-1.5"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => openDetailModal(app)}
                        className="p-2 text-zinc-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                        title="View Full Application & Notes"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      {isSuperAdmin && (
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(app)}
                          className="p-2 text-zinc-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors cursor-pointer"
                          title="Delete Application"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        <div className="p-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-400">
          <div>
            Showing <span className="font-bold text-white">{applications.length}</span> of{' '}
            <span className="font-bold text-white">{total}</span> admission applications
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="p-2 bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40 text-white rounded-lg transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-bold text-white px-2">
              Page {page} of {totalPages}
            </span>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="p-2 bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40 text-white rounded-lg transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Detailed Application View & Private Admin Notes Modal */}
      {selectedApp && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedApp(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[90dvh] flex flex-col bg-[#101013] border border-white/15 rounded-2xl shadow-2xl overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-5 sm:p-6 border-b border-white/10 flex items-start justify-between gap-4 bg-[#141418]">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-black text-[#E50914] bg-[#E50914]/15 border border-[#E50914]/30 px-2.5 py-1 rounded-md">
                    {selectedApp.applicationId}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyId(selectedApp.applicationId)}
                    className="p-1 text-zinc-400 hover:text-white rounded bg-white/5 cursor-pointer"
                    title="Copy Application ID"
                  >
                    {copiedId ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${getStatusBadgeClasses(
                      selectedApp.status
                    )}`}
                  >
                    {selectedApp.status}
                  </span>
                </div>
                <h2 className="text-xl font-black text-white">{selectedApp.studentFullName}</h2>
                <p className="text-xs text-zinc-400 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#E50914]" />
                  Submitted on {formatDateTime(selectedApp.submittedAt || selectedApp.createdAt)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedApp(null)}
                className="p-2 text-zinc-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg cursor-pointer"
                aria-label="Close detail view"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6 text-xs">
              {/* Student Profile Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-2.5">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#E50914] flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" /> Student Personal Info
                  </p>
                  <div className="space-y-1.5">
                    <p className="text-zinc-400">
                      Full Name:{' '}
                      <span className="text-white font-semibold">{selectedApp.studentFullName}</span>
                    </p>
                    <p className="text-zinc-400">
                      Date of Birth:{' '}
                      <span className="text-white font-semibold">{selectedApp.dateOfBirth}</span>
                    </p>
                    <p className="text-zinc-400">
                      Gender: <span className="text-white font-semibold">{selectedApp.gender}</span>
                    </p>
                    <p className="text-zinc-400">
                      Parent / Guardian:{' '}
                      <span className="text-white font-semibold">
                        {selectedApp.parentGuardianName || 'Not provided'}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-2.5">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#E50914] flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5" /> Contact & Location
                  </p>
                  <div className="space-y-1.5">
                    <p className="text-zinc-400 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-zinc-500" />
                      Contact:{' '}
                      <span className="text-white font-semibold">{selectedApp.contactNumber}</span>
                    </p>
                    <p className="text-zinc-400 flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-zinc-500" />
                      WhatsApp:{' '}
                      <span className="text-white font-semibold">{selectedApp.whatsappNumber}</span>
                    </p>
                    <p className="text-zinc-400 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-zinc-500" />
                      Email: <span className="text-white font-semibold">{selectedApp.email}</span>
                    </p>
                    <p className="text-zinc-400 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                      City: <span className="text-white font-semibold">{selectedApp.city}</span>
                    </p>
                  </div>
                </div>

                <div className="sm:col-span-2 p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-2">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#E50914]">
                    Residential Address
                  </p>
                  <p className="text-zinc-200 leading-relaxed">{selectedApp.residentialAddress}</p>
                </div>

                <div className="sm:col-span-2 p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-2.5">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#E50914] flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5" /> Karate Background & Program Preference
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <span className="text-zinc-500 block">Experience Level</span>
                      <span className="text-white font-bold">{selectedApp.karateExperience}</span>
                    </div>
                    <div>
                      <span className="text-zinc-500 block">Interested Program</span>
                      <span className="text-white font-bold">{selectedApp.interestedProgram}</span>
                    </div>
                    <div>
                      <span className="text-zinc-500 block">Preferred Dojo</span>
                      <span className="text-white font-bold">{selectedApp.preferredLocation}</span>
                    </div>
                  </div>
                  {selectedApp.additionalInfo && (
                    <div className="pt-2 border-t border-white/10">
                      <span className="text-zinc-500 block mb-1">Additional Information</span>
                      <p className="text-zinc-200 leading-relaxed whitespace-pre-wrap">
                        {selectedApp.additionalInfo}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Admin Management Form (Status + Private Notes) */}
              <form
                onSubmit={handleSaveDetailChanges}
                className="p-4 sm:p-5 rounded-xl bg-[#16161B] border border-white/10 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-white">Administrative Review</h3>
                    <p className="text-[11px] text-zinc-400">
                      Status changes and notes are strictly private to authorized FSKAI admins.
                    </p>
                  </div>
                  <div className="sm:w-52">
                    <label className="block text-[10px] uppercase tracking-wider text-zinc-400 mb-1 font-bold">
                      Application Status
                    </label>
                    <select
                      value={editStatus}
                      disabled={!canModify}
                      onChange={(e) => setEditStatus(e.target.value as AdmissionStatus)}
                      className="w-full p-2.5 bg-zinc-900 border border-white/15 rounded-xl text-xs font-bold text-white focus:outline-none focus:border-[#E50914] disabled:opacity-50"
                    >
                      {STATUS_OPTIONS.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-zinc-400 mb-1.5 font-bold">
                    Private Administrative Notes
                  </label>
                  <textarea
                    rows={3}
                    disabled={!canModify}
                    value={editNotes}
                    onChange={(e) => setEditNotes(e.target.value)}
                    placeholder="Record call follow-up details, trial assessment dates, Sensei remarks, or fee notes..."
                    className="w-full p-3 bg-zinc-900 border border-white/10 rounded-xl text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#E50914] disabled:opacity-50"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
                  {isSuperAdmin ? (
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(selectedApp)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-red-400 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete Application
                    </button>
                  ) : (
                    <span className="text-[11px] text-zinc-500">
                      Only Super Admin can permanently delete applications.
                    </span>
                  )}

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedApp(null)}
                      className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-semibold cursor-pointer"
                    >
                      Close
                    </button>
                    {canModify && (
                      <button
                        type="submit"
                        disabled={savingDetail}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E50914] hover:bg-red-500 text-white text-xs font-bold shadow-lg shadow-red-600/25 disabled:opacity-50 cursor-pointer"
                      >
                        <Save className="w-3.5 h-3.5" />
                        {savingDetail ? 'Saving...' : 'Save Updates'}
                      </button>
                    )}
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Inline Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => !deleting && setDeleteTarget(null)}
        >
          <div
            className="w-full max-w-md bg-[#111114] border border-red-500/30 rounded-2xl p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 text-red-400">
              <AlertTriangle className="w-6 h-6 shrink-0" />
              <h3 className="text-base font-bold text-white">Delete Admission Application?</h3>
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Are you sure you want to permanently delete application{' '}
              <span className="font-mono font-bold text-[#E50914]">
                {deleteTarget.applicationId}
              </span>{' '}
              for <span className="font-bold text-white">{deleteTarget.studentFullName}</span>? This
              action cannot be undone.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-bold rounded-xl cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                className="px-4 py-2 bg-[#E50914] hover:bg-red-600 text-white text-xs font-bold rounded-xl disabled:opacity-50 cursor-pointer"
              >
                {deleting ? 'Deleting...' : 'Confirm Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
