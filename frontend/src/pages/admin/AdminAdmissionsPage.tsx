import React, { useState, useEffect, useCallback, useRef } from 'react';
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
  PauseCircle,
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
  History,
  ArrowUpDown,
} from 'lucide-react';
import {
  getAdmissionsApi,
  getAdmissionStatsApi,
  getAdmissionByIdApi,
  updateAdmissionApi,
  deleteAdmissionApi,
  subscribeToAdmissionsStream,
  AdmissionApplicationRecord,
  AdmissionStatus,
} from '../../services/api';
import { useAdminAuth } from '../../contexts/AdminAuthContext';

const STATUS_OPTIONS: AdmissionStatus[] = [
  'NEW',
  'UNDER REVIEW',
  'ON HOLD',
  'APPROVED',
  'REJECTED',
  'CONTACTED',
];

const FILTER_OPTIONS: Array<'ALL' | AdmissionStatus> = [
  'ALL',
  'NEW',
  'UNDER REVIEW',
  'ON HOLD',
  'APPROVED',
  'REJECTED',
  'CONTACTED',
];

interface PendingStatusConfirmation {
  app: AdmissionApplicationRecord;
  targetStatus: AdmissionStatus;
  adminNotes?: string;
  fromDetailForm?: boolean;
}

function formatDateTime(iso?: string): string {
  if (!iso) return '—';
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
    case 'ON HOLD':
      return 'bg-purple-500/15 text-purple-300 border-purple-500/30';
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
    onHold: 0,
    approved: 0,
    rejected: 0,
    contacted: 0,
  });

  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [searchInput, setSearchInput] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | AdmissionStatus>('ALL');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [databaseMode, setDatabaseMode] = useState<'mongodb' | 'fallback' | null>(null);
  const [databaseReason, setDatabaseReason] = useState<string | null>(null);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  // Detail modal state
  const [selectedApp, setSelectedApp] = useState<AdmissionApplicationRecord | null>(null);
  const [editStatus, setEditStatus] = useState<AdmissionStatus>('NEW');
  const [editNotes, setEditNotes] = useState('');
  const [savingDetail, setSavingDetail] = useState(false);
  const [copiedId, setCopiedId] = useState(false);

  // Confirmation modal state for Approve / Reject actions
  const [pendingStatusConfirm, setPendingStatusConfirm] =
    useState<PendingStatusConfirmation | null>(null);
  const [confirmingStatus, setConfirmingStatus] = useState(false);

  // Inline delete confirmation modal state
  const [deleteTarget, setDeleteTarget] = useState<AdmissionApplicationRecord | null>(null);
  const [deleting, setDeleting] = useState(false);

  const selectedAppIdRef = useRef<string | null>(null);
  selectedAppIdRef.current = selectedApp?.id || null;

  const latestFetchRef = useRef<(options?: { silent?: boolean }) => Promise<void>>(async () => {});
  const latestFiltersRef = useRef({
    page,
    sortOrder,
    appliedSearch,
    dateFrom,
    dateTo,
    statusFilter,
  });
  latestFiltersRef.current = {
    page,
    sortOrder,
    appliedSearch,
    dateFrom,
    dateTo,
    statusFilter,
  };

  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((type: 'success' | 'error', text: string) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ type, text });
    toastTimerRef.current = setTimeout(() => setToast(null), 4500);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Debounce search input so typing updates results cleanly and resets pagination
  useEffect(() => {
    const trimmed = searchInput.trim();
    if (trimmed === appliedSearch) return;
    const timer = setTimeout(() => {
      setPage(1);
      setAppliedSearch(trimmed);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput, appliedSearch]);

  // Single atomic fetch: list, total, pagination, and stats come from the exact same DB query
  const fetchAll = useCallback(
    async (options?: { silent?: boolean }) => {
      if (!options?.silent) {
        setLoading(true);
      }
      setError(null);
      try {
        const listRes = await getAdmissionsApi({
          search: appliedSearch || undefined,
          status: statusFilter === 'ALL' ? undefined : statusFilter,
          dateFrom: dateFrom || undefined,
          dateTo: dateTo || undefined,
          sort: sortOrder,
          page,
          limit: 10,
        });

        const fetchedList = Array.isArray(listRes.data) ? listRes.data : [];
        setApplications(fetchedList);
        setTotal(typeof listRes.total === 'number' ? listRes.total : fetchedList.length);
        setTotalPages(Math.max(1, listRes.totalPages || 1));

        if (typeof listRes.page === 'number' && listRes.page !== page) {
          setPage(listRes.page);
        }

        if (listRes.database) {
          setDatabaseMode(listRes.database);
          setDatabaseReason(listRes.databaseReason || null);
        }

        if (listRes.stats) {
          setStats(listRes.stats);
        } else {
          // Compatibility fallback if stats were not embedded
          const statsRes = await getAdmissionStatsApi();
          if (statsRes?.stats) {
            setStats(statsRes.stats);
          }
        }

        // Keep open detail modal synchronized if the viewed record was updated
        if (selectedAppIdRef.current) {
          const match = fetchedList.find((item) => item.id === selectedAppIdRef.current);
          if (match) {
            setSelectedApp(match);
          }
        }
      } catch (err: any) {
        setError(err?.message || 'Failed to load admission applications from the database.');
      } finally {
        if (!options?.silent) {
          setLoading(false);
        }
      }
    },
    [appliedSearch, statusFilter, dateFrom, dateTo, sortOrder, page]
  );

  latestFetchRef.current = fetchAll;

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  // Stable real-time subscription (connects once on mount; never thrashes on filter clicks)
  useEffect(() => {
    const unsubscribe = subscribeToAdmissionsStream({
      onEvent: (payload) => {
        const current = latestFiltersRef.current;
        if (payload.event === 'admission:created') {
          if (
            payload.application &&
            current.page === 1 &&
            current.sortOrder === 'newest' &&
            !current.appliedSearch &&
            !current.dateFrom &&
            !current.dateTo &&
            (current.statusFilter === 'ALL' || current.statusFilter === 'NEW')
          ) {
            setApplications((prev) => {
              const exists = prev.some(
                (item) =>
                  item.id === payload.application?.id ||
                  item.applicationId === payload.application?.applicationId
              );
              if (exists) return prev;
              return [payload.application!, ...prev].slice(0, 10);
            });
          }
          showToast(
            'success',
            `New admission application received: ${payload.applicationId || 'FSKAI'}`
          );
          latestFetchRef.current({ silent: true });
        } else if (payload.event === 'admission:updated') {
          if (payload.application) {
            setApplications((prev) => {
              if (
                current.statusFilter !== 'ALL' &&
                payload.application!.status !== current.statusFilter
              ) {
                return prev.filter((a) => a.id !== payload.application!.id);
              }
              return prev.map((a) => (a.id === payload.application!.id ? payload.application! : a));
            });
            if (selectedAppIdRef.current === payload.application.id) {
              setSelectedApp(payload.application);
              setEditStatus(payload.application.status);
            }
          }
          latestFetchRef.current({ silent: true });
        } else if (payload.event === 'admission:deleted') {
          if (payload.id) {
            setApplications((prev) => prev.filter((a) => a.id !== payload.id));
            if (selectedAppIdRef.current === payload.id) {
              setSelectedApp(null);
            }
          }
          latestFetchRef.current({ silent: true });
        }
      },
      onReconnect: () => {
        latestFetchRef.current({ silent: true });
      },
      onPollSync: () => {
        latestFetchRef.current({ silent: true });
      },
    });

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        latestFetchRef.current({ silent: true });
      }
    };
    const handleFocus = () => {
      latestFetchRef.current({ silent: true });
    };
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('focus', handleFocus);

    return () => {
      unsubscribe();
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('focus', handleFocus);
    };
  }, [showToast]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    setAppliedSearch(searchInput.trim());
  };

  const handleClearFilters = () => {
    setSearchInput('');
    setAppliedSearch('');
    setStatusFilter('ALL');
    setDateFrom('');
    setDateTo('');
    setSortOrder('newest');
    setPage(1);
  };

  const hasActiveFilters = Boolean(
    appliedSearch || statusFilter !== 'ALL' || dateFrom || dateTo
  );

  const openDetailModal = async (app: AdmissionApplicationRecord) => {
    setSelectedApp(app);
    setEditStatus(app.status);
    setEditNotes(app.adminNotes || '');
    setCopiedId(false);

    // Fetch latest authoritative details & full status history from backend
    try {
      const res = await getAdmissionByIdApi(app.id);
      if (res?.data && selectedAppIdRef.current === app.id) {
        setSelectedApp(res.data);
        setEditStatus(res.data.status);
        setEditNotes(res.data.adminNotes || '');
      }
    } catch {
      // Keep already-loaded row data visible if detail refresh fails
    }
  };

  const executeStatusUpdate = async (
    app: AdmissionApplicationRecord,
    newStatus: AdmissionStatus,
    notesOverride?: string
  ) => {
    if (!canModify) return;
    if (updatingId === app.id) return;

    setUpdatingId(app.id);
    try {
      const payload: { status?: AdmissionStatus; adminNotes?: string } = { status: newStatus };
      if (notesOverride !== undefined) {
        payload.adminNotes = notesOverride;
      }
      const res = await updateAdmissionApi(app.id, payload);
      if (res?.data) {
        setApplications((prev) => {
          if (statusFilter !== 'ALL' && res.data.status !== statusFilter) {
            return prev.filter((a) => a.id !== app.id);
          }
          return prev.map((a) => (a.id === app.id ? res.data : a));
        });
        if (selectedAppIdRef.current === app.id) {
          setSelectedApp(res.data);
          setEditStatus(res.data.status);
          setEditNotes(res.data.adminNotes || '');
        }
      }
      if (res?.stats) {
        setStats(res.stats);
      }
      showToast('success', `${app.applicationId} updated to ${newStatus}.`);
      fetchAll({ silent: true });
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to update application status.');
    } finally {
      setUpdatingId(null);
    }
  };

  const requestStatusChange = (
    app: AdmissionApplicationRecord,
    newStatus: AdmissionStatus,
    notesOverride?: string,
    fromDetailForm = false
  ) => {
    if (!canModify) return;
    if (
      (newStatus === 'APPROVED' || newStatus === 'REJECTED') &&
      newStatus !== app.status
    ) {
      setPendingStatusConfirm({
        app,
        targetStatus: newStatus,
        adminNotes: notesOverride,
        fromDetailForm,
      });
      return;
    }
    executeStatusUpdate(app, newStatus, notesOverride);
  };

  const handleConfirmStatusDialog = async () => {
    if (!pendingStatusConfirm) return;
    setConfirmingStatus(true);
    try {
      await executeStatusUpdate(
        pendingStatusConfirm.app,
        pendingStatusConfirm.targetStatus,
        pendingStatusConfirm.adminNotes
      );
      setPendingStatusConfirm(null);
    } finally {
      setConfirmingStatus(false);
    }
  };

  const handleSaveDetailChanges = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedApp || !canModify || savingDetail) return;

    // Require confirmation when changing status to APPROVED or REJECTED
    if (
      (editStatus === 'APPROVED' || editStatus === 'REJECTED') &&
      editStatus !== selectedApp.status
    ) {
      setPendingStatusConfirm({
        app: selectedApp,
        targetStatus: editStatus,
        adminNotes: editNotes,
        fromDetailForm: true,
      });
      return;
    }

    setSavingDetail(true);
    try {
      const res = await updateAdmissionApi(selectedApp.id, {
        status: editStatus,
        adminNotes: editNotes,
      });
      if (res?.data) {
        setSelectedApp(res.data);
        setEditStatus(res.data.status);
        setEditNotes(res.data.adminNotes || '');
        setApplications((prev) => {
          if (statusFilter !== 'ALL' && res.data.status !== statusFilter) {
            return prev.filter((a) => a.id !== selectedApp.id);
          }
          return prev.map((a) => (a.id === selectedApp.id ? res.data : a));
        });
      }
      if (res?.stats) {
        setStats(res.stats);
      }
      showToast('success', `Saved updates for ${selectedApp.applicationId}.`);
      fetchAll({ silent: true });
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
      const res = await deleteAdmissionApi(deleteTarget.id);
      if (selectedApp?.id === deleteTarget.id) {
        setSelectedApp(null);
      }
      if (res?.stats) {
        setStats(res.stats);
      }
      showToast('success', `Deleted application ${deleteTarget.applicationId}.`);
      setDeleteTarget(null);
      fetchAll({ silent: true });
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
      label: 'On Hold',
      value: stats.onHold,
      icon: PauseCircle,
      accent: 'text-purple-300 border-purple-500/25',
      filter: 'ON HOLD' as const,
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
    {
      label: 'Contacted',
      value: stats.contacted,
      icon: PhoneCall,
      accent: 'text-sky-400 border-sky-500/25',
      filter: 'CONTACTED' as const,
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
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <ShieldAlert className="w-4 h-4 shrink-0" />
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
            Private review portal for genuine FSKAI student admission submissions.
          </p>
        </div>

        <button
          onClick={() => fetchAll()}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-zinc-800 hover:bg-zinc-700 text-white border border-white/10 transition-all cursor-pointer disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} /> Refresh Applications
        </button>
      </div>

      {/* 7 Real MongoDB Statistics Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3">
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

      {/* Search, Date Range, Sort & Status Filters */}
      <div className="space-y-3 bg-[#0D0D10] p-4 rounded-2xl border border-white/10">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
          <form onSubmit={handleSearchSubmit} className="relative flex-1 flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                placeholder="Search by student name, Reference ID, email, or phone..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full pl-10 pr-8 py-2.5 bg-zinc-900/90 border border-white/10 rounded-xl text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#E50914]"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput('');
                    setAppliedSearch('');
                    setPage(1);
                  }}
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

          {/* Date Range + Sort Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 bg-zinc-900/90 border border-white/10 rounded-xl px-2.5 py-1.5 text-[11px] text-zinc-400">
              <Calendar className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
              <input
                type="date"
                aria-label="Filter from date"
                value={dateFrom}
                onChange={(e) => {
                  setDateFrom(e.target.value);
                  setPage(1);
                }}
                className="bg-transparent text-white text-[11px] focus:outline-none"
              />
              <span className="text-zinc-600">to</span>
              <input
                type="date"
                aria-label="Filter to date"
                value={dateTo}
                onChange={(e) => {
                  setDateTo(e.target.value);
                  setPage(1);
                }}
                className="bg-transparent text-white text-[11px] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-1.5 bg-zinc-900/90 border border-white/10 rounded-xl px-2.5 py-2 text-[11px] text-zinc-300">
              <ArrowUpDown className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
              <select
                aria-label="Sort applications"
                value={sortOrder}
                onChange={(e) => {
                  setSortOrder(e.target.value as 'newest' | 'oldest');
                  setPage(1);
                }}
                className="bg-transparent text-white text-[11px] font-bold focus:outline-none cursor-pointer"
              >
                <option value="newest" className="bg-[#121215]">
                  Newest First
                </option>
                <option value="oldest" className="bg-[#121215]">
                  Oldest First
                </option>
              </select>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="px-3 py-2 rounded-xl text-[11px] font-bold text-zinc-300 bg-zinc-800 hover:bg-zinc-700 transition-colors cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Status Filter Tabs with Exact Counts */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
          {FILTER_OPTIONS.map((st) => {
            const tabCount =
              st === 'ALL'
                ? stats.total
                : st === 'NEW'
                ? stats.new
                : st === 'UNDER REVIEW'
                ? stats.underReview
                : st === 'ON HOLD'
                ? stats.onHold
                : st === 'APPROVED'
                ? stats.approved
                : st === 'REJECTED'
                ? stats.rejected
                : stats.contacted;

            return (
              <button
                key={st}
                type="button"
                onClick={() => {
                  setStatusFilter(st);
                  setPage(1);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  statusFilter === st
                    ? 'bg-[#E50914] text-white shadow-md shadow-red-600/20'
                    : 'bg-zinc-800/80 text-zinc-400 hover:text-white'
                }`}
              >
                <span>{st}</span>
                <span
                  className={`px-1.5 py-0.5 rounded text-[10px] font-black ${
                    statusFilter === st ? 'bg-black/25 text-white' : 'bg-black/30 text-zinc-300'
                  }`}
                >
                  {tabCount}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Admin Notice if MongoDB Atlas is not connected */}
      {databaseMode === 'fallback' && (
        <div className="p-3.5 bg-amber-500/10 border border-amber-500/25 rounded-xl flex items-start gap-3 text-amber-300 text-xs">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">MongoDB Atlas is not connected ({databaseReason || 'fallback'}).</p>
            <p className="text-[11px] text-amber-200/80 mt-0.5">
              For permanent cross-instance production storage on Vercel, verify MONGODB_URI in
              Production environment variables and allow access in MongoDB Atlas Network Access.
            </p>
          </div>
        </div>
      )}

      {/* Non-blocking error notice when stale records remain visible */}
      {error && applications.length > 0 && (
        <div className="p-4 bg-red-500/10 border border-red-500/25 rounded-xl flex flex-wrap items-center justify-between gap-3 text-red-400 text-xs">
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </div>
          <button
            type="button"
            onClick={() => fetchAll()}
            className="px-3 py-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-200 font-bold cursor-pointer"
          >
            Retry
          </button>
        </div>
      )}

      {/* Applications Table & Responsive Mobile Cards */}
      <div className="bg-[#0D0D10] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
        {loading ? (
          <div className="p-14 text-center text-zinc-400 text-xs flex flex-col items-center gap-3">
            <RefreshCw className="w-6 h-6 animate-spin text-[#E50914]" />
            <p className="font-semibold text-zinc-300">Loading admission applications...</p>
          </div>
        ) : error && applications.length === 0 ? (
          <div className="p-14 text-center text-xs space-y-3">
            <ShieldAlert className="w-9 h-9 mx-auto text-red-400" />
            <p className="font-bold text-red-300 text-sm">
              Unable to load admission applications
            </p>
            <p className="text-[11px] text-zinc-400 max-w-md mx-auto">{error}</p>
            <button
              type="button"
              onClick={() => fetchAll()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#E50914] hover:bg-red-500 text-white font-bold text-xs transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Retry Fetch
            </button>
          </div>
        ) : applications.length === 0 ? (
          <div className="p-14 text-center text-zinc-500 text-xs space-y-3">
            <ClipboardList className="w-9 h-9 mx-auto text-zinc-600" />
            <p className="font-bold text-zinc-200 text-sm">
              {stats.total > 0 && hasActiveFilters
                ? 'No matching admission applications found.'
                : 'No admission applications received yet.'}
            </p>
            <p className="text-[11px] text-zinc-500 max-w-md mx-auto">
              {stats.total > 0 && hasActiveFilters
                ? 'Try clearing your search term, date range, or status filter.'
                : 'Genuine applications submitted through the public JOIN ASSOCIATION admission form will appear here automatically.'}
            </p>
            {stats.total > 0 && hasActiveFilters && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs transition-colors cursor-pointer"
              >
                Clear Filters
              </button>
            )}
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-xs min-w-[960px]">
                <thead className="bg-zinc-900/90 text-zinc-400 font-bold uppercase tracking-wider text-[10px] border-b border-white/10">
                  <tr>
                    <th className="p-4">Reference ID</th>
                    <th className="p-4">Student Name</th>
                    <th className="p-4">Contact &amp; Email</th>
                    <th className="p-4">Program &amp; Location</th>
                    <th className="p-4">Submission Date</th>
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
                      <td className="p-4 align-top">
                        <span className="inline-block font-mono font-bold text-[#E50914] bg-[#E50914]/10 border border-[#E50914]/20 px-2.5 py-1 rounded-md whitespace-nowrap">
                          {app.applicationId}
                        </span>
                      </td>
                      <td className="p-4 align-top">
                        <div className="font-bold text-white text-sm">{app.studentFullName}</div>
                        <div className="text-[11px] text-zinc-400 mt-0.5">
                          {[app.karateExperience, app.gender, app.city].filter(Boolean).join(' • ') ||
                            'Applicant'}
                        </div>
                      </td>
                      <td className="p-4 align-top space-y-0.5">
                        <div className="text-zinc-200 font-medium whitespace-nowrap">
                          {app.contactNumber || '—'}
                        </div>
                        {app.whatsappNumber && (
                          <div className="text-zinc-400 text-[11px] whitespace-nowrap">
                            WA: {app.whatsappNumber}
                          </div>
                        )}
                        <div className="text-zinc-400 text-[11px] break-all max-w-[220px]">
                          {app.email || '—'}
                        </div>
                      </td>
                      <td className="p-4 align-top space-y-0.5">
                        <div className="font-semibold text-zinc-200">
                          {app.interestedProgram || '—'}
                        </div>
                        <div className="text-zinc-400 text-[11px]">
                          {app.preferredLocation || 'Not specified'}
                        </div>
                        {app.preferredSlot && (
                          <div className="text-zinc-500 text-[11px]">{app.preferredSlot}</div>
                        )}
                      </td>
                      <td className="p-4 align-top text-zinc-400 whitespace-nowrap">
                        {formatDateTime(app.submittedAt || app.createdAt)}
                      </td>
                      <td className="p-4 align-top" onClick={(e) => e.stopPropagation()}>
                        {canModify ? (
                          <select
                            value={app.status}
                            disabled={updatingId === app.id}
                            onChange={(e) =>
                              requestStatusChange(app, e.target.value as AdmissionStatus)
                            }
                            aria-label={`Change status for ${app.studentFullName}`}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border focus:outline-none cursor-pointer bg-[#121215] disabled:opacity-50 ${getStatusBadgeClasses(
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
                        className="p-4 align-top text-right whitespace-nowrap"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openDetailModal(app)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold text-white bg-zinc-800 hover:bg-[#E50914] border border-white/10 hover:border-[#E50914] rounded-lg transition-colors cursor-pointer"
                            title="View Full Application & History"
                          >
                            <Eye className="w-3.5 h-3.5" /> View Details
                          </button>
                          {isSuperAdmin && (
                            <button
                              type="button"
                              onClick={() => setDeleteTarget(app)}
                              className="p-1.5 text-zinc-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors cursor-pointer"
                              title="Delete Application"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Responsive Cards */}
            <div className="md:hidden divide-y divide-white/10">
              {applications.map((app) => (
                <div key={app.id} className="p-4 space-y-3 text-xs">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1 min-w-0">
                      <span className="inline-block font-mono text-[11px] font-bold text-[#E50914] bg-[#E50914]/10 border border-[#E50914]/20 px-2 py-0.5 rounded-md">
                        {app.applicationId}
                      </span>
                      <div className="font-bold text-white text-sm truncate">
                        {app.studentFullName}
                      </div>
                    </div>
                    <span
                      className={`shrink-0 px-2.5 py-1 rounded-full text-[10px] font-bold border ${getStatusBadgeClasses(
                        app.status
                      )}`}
                    >
                      {app.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-1.5 text-[11px] text-zinc-300 bg-white/[0.02] p-3 rounded-xl border border-white/5">
                    <div>
                      <span className="text-zinc-500">Phone: </span>
                      <span className="font-medium text-white">{app.contactNumber || '—'}</span>
                    </div>
                    <div className="break-all">
                      <span className="text-zinc-500">Email: </span>
                      <span>{app.email || '—'}</span>
                    </div>
                    <div>
                      <span className="text-zinc-500">Program: </span>
                      <span className="font-semibold text-white">
                        {app.interestedProgram || '—'}
                      </span>
                    </div>
                    <div>
                      <span className="text-zinc-500">Location: </span>
                      <span>{app.preferredLocation || 'Not specified'}</span>
                    </div>
                    <div>
                      <span className="text-zinc-500">Submitted: </span>
                      <span className="text-zinc-400">
                        {formatDateTime(app.submittedAt || app.createdAt)}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {canModify && (
                      <select
                        value={app.status}
                        disabled={updatingId === app.id}
                        onChange={(e) =>
                          requestStatusChange(app, e.target.value as AdmissionStatus)
                        }
                        aria-label={`Change status for ${app.studentFullName}`}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border focus:outline-none bg-[#121215] disabled:opacity-50 ${getStatusBadgeClasses(
                          app.status
                        )}`}
                      >
                        {STATUS_OPTIONS.map((st) => (
                          <option key={st} value={st} className="bg-[#121215] text-white">
                            {st}
                          </option>
                        ))}
                      </select>
                    )}

                    <div className="flex items-center gap-1.5 ml-auto">
                      <button
                        type="button"
                        onClick={() => openDetailModal(app)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold bg-[#E50914] hover:bg-red-500 text-white cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" /> View Details
                      </button>
                      {isSuperAdmin && (
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(app)}
                          className="p-1.5 text-zinc-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg cursor-pointer"
                          title="Delete Application"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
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

      {/* Detailed Application View, Quick Status Actions, Notes & Status History Modal */}
      {selectedApp && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedApp(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[92dvh] flex flex-col bg-[#101013] border border-white/15 rounded-2xl shadow-2xl overflow-hidden my-auto"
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
                    title="Copy Application Reference ID"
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
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5 text-xs">
              {/* Quick Decision Bar */}
              {canModify && (
                <div className="p-3.5 rounded-xl bg-[#16161B] border border-white/10 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                    Quick Status Actions:
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={updatingId === selectedApp.id || selectedApp.status === 'APPROVED'}
                      onClick={() => requestStatusChange(selectedApp, 'APPROVED', editNotes)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 border border-emerald-500/30 disabled:opacity-40 cursor-pointer transition-colors"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> Approve
                    </button>
                    <button
                      type="button"
                      disabled={updatingId === selectedApp.id || selectedApp.status === 'REJECTED'}
                      onClick={() => requestStatusChange(selectedApp, 'REJECTED', editNotes)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold bg-red-500/15 hover:bg-red-500/25 text-red-400 border border-red-500/30 disabled:opacity-40 cursor-pointer transition-colors"
                    >
                      <XCircle className="w-3.5 h-3.5" /> Reject
                    </button>
                    <button
                      type="button"
                      disabled={updatingId === selectedApp.id || selectedApp.status === 'ON HOLD'}
                      onClick={() => requestStatusChange(selectedApp, 'ON HOLD', editNotes)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold bg-purple-500/15 hover:bg-purple-500/25 text-purple-300 border border-purple-500/30 disabled:opacity-40 cursor-pointer transition-colors"
                    >
                      <PauseCircle className="w-3.5 h-3.5" /> Put On Hold
                    </button>
                    <button
                      type="button"
                      disabled={updatingId === selectedApp.id || selectedApp.status === 'UNDER REVIEW'}
                      onClick={() => requestStatusChange(selectedApp, 'UNDER REVIEW', editNotes)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold bg-amber-500/15 hover:bg-amber-500/25 text-amber-400 border border-amber-500/30 disabled:opacity-40 cursor-pointer transition-colors"
                    >
                      <FileSearch className="w-3.5 h-3.5" /> Mark Under Review
                    </button>
                    <button
                      type="button"
                      disabled={updatingId === selectedApp.id || selectedApp.status === 'CONTACTED'}
                      onClick={() => requestStatusChange(selectedApp, 'CONTACTED', editNotes)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold bg-sky-500/15 hover:bg-sky-500/25 text-sky-400 border border-sky-500/30 disabled:opacity-40 cursor-pointer transition-colors"
                    >
                      <PhoneCall className="w-3.5 h-3.5" /> Mark Contacted
                    </button>
                  </div>
                </div>
              )}

              {/* Complete Applicant Profile Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-2.5">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#E50914] flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" /> Student Personal Info
                  </p>
                  <div className="space-y-1.5">
                    <p className="text-zinc-400">
                      Full Name:{' '}
                      <span className="text-white font-semibold">
                        {selectedApp.studentFullName || 'Not provided'}
                      </span>
                    </p>
                    <p className="text-zinc-400">
                      Date of Birth:{' '}
                      <span className="text-white font-semibold">
                        {selectedApp.dateOfBirth || 'Not provided'}
                      </span>
                    </p>
                    <p className="text-zinc-400">
                      Gender:{' '}
                      <span className="text-white font-semibold">
                        {selectedApp.gender || 'Not provided'}
                      </span>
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
                    <Phone className="w-3.5 h-3.5" /> Contact &amp; Location
                  </p>
                  <div className="space-y-1.5">
                    <p className="text-zinc-400 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-zinc-500" />
                      Contact:{' '}
                      <span className="text-white font-semibold">
                        {selectedApp.contactNumber || 'Not provided'}
                      </span>
                    </p>
                    <p className="text-zinc-400 flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-zinc-500" />
                      WhatsApp:{' '}
                      <span className="text-white font-semibold">
                        {selectedApp.whatsappNumber || 'Not provided'}
                      </span>
                    </p>
                    <p className="text-zinc-400 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-zinc-500" />
                      Email:{' '}
                      <span className="text-white font-semibold break-all">
                        {selectedApp.email || 'Not provided'}
                      </span>
                    </p>
                    {selectedApp.city && (
                      <p className="text-zinc-400 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                        City: <span className="text-white font-semibold">{selectedApp.city}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="sm:col-span-2 p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-2">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#E50914]">
                    Residential Address
                  </p>
                  <p className="text-zinc-200 leading-relaxed">
                    {selectedApp.residentialAddress
                      ? `${selectedApp.residentialAddress}${
                          selectedApp.city &&
                          !selectedApp.residentialAddress
                            .toLowerCase()
                            .includes(selectedApp.city.toLowerCase())
                            ? `, ${selectedApp.city}`
                            : ''
                        }`
                      : selectedApp.city || 'Not provided'}
                  </p>
                </div>

                <div className="sm:col-span-2 p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-2.5">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#E50914] flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5" /> Karate Background &amp; Training Preferences
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <div>
                      <span className="text-zinc-500 block">Selected Program</span>
                      <span className="text-white font-bold">
                        {selectedApp.interestedProgram || 'Not specified'}
                      </span>
                    </div>
                    <div>
                      <span className="text-zinc-500 block">Karate Experience</span>
                      <span className="text-white font-bold">
                        {selectedApp.karateExperience || 'Not specified'}
                      </span>
                    </div>
                    <div>
                      <span className="text-zinc-500 block">Preferred Location</span>
                      <span className="text-white font-bold">
                        {selectedApp.preferredLocation || 'Not specified'}
                      </span>
                    </div>
                    <div>
                      <span className="text-zinc-500 block">Preferred Training Slot</span>
                      <span className="text-white font-bold">
                        {selectedApp.preferredSlot || 'Not specified'}
                      </span>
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
                    <h3 className="text-sm font-bold text-white">Administrative Review &amp; Notes</h3>
                    <p className="text-[11px] text-zinc-400">
                      Status updates and notes are saved permanently in MongoDB and remain strictly private.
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

              {/* Timestamped Status History */}
              <div className="p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-3">
                <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-[#E50914] flex items-center gap-1.5">
                  <History className="w-3.5 h-3.5" /> Status History
                </h3>
                <div className="space-y-2.5">
                  {(selectedApp.statusHistory && selectedApp.statusHistory.length > 0
                    ? [...selectedApp.statusHistory].reverse()
                    : [
                        {
                          status: selectedApp.status,
                          changedAt: selectedApp.submittedAt || selectedApp.createdAt || '',
                          changedBy: 'Applicant Submission',
                          note: 'Application submitted',
                        },
                      ]
                  ).map((entry, idx) => (
                    <div
                      key={`${entry.status}-${entry.changedAt}-${idx}`}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-lg bg-[#141418] border border-white/5"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold border ${getStatusBadgeClasses(
                              entry.status
                            )}`}
                          >
                            {entry.status}
                          </span>
                          <span className="text-zinc-300 font-semibold">{entry.changedBy}</span>
                        </div>
                        {entry.note && <p className="text-[11px] text-zinc-400">{entry.note}</p>}
                      </div>
                      <span className="text-[11px] text-zinc-500 whitespace-nowrap">
                        {formatDateTime(entry.changedAt)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal for Approving or Rejecting an Application */}
      {pendingStatusConfirm && (
        <div
          className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => !confirmingStatus && setPendingStatusConfirm(null)}
        >
          <div
            className={`w-full max-w-md bg-[#111114] border rounded-2xl p-6 shadow-2xl space-y-4 ${
              pendingStatusConfirm.targetStatus === 'APPROVED'
                ? 'border-emerald-500/35'
                : 'border-red-500/35'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              {pendingStatusConfirm.targetStatus === 'APPROVED' ? (
                <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
              ) : (
                <XCircle className="w-6 h-6 text-red-400 shrink-0" />
              )}
              <h3 className="text-base font-bold text-white">
                {pendingStatusConfirm.targetStatus === 'APPROVED'
                  ? 'Confirm Application Approval'
                  : 'Confirm Application Rejection'}
              </h3>
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Are you sure you want to mark application{' '}
              <span className="font-mono font-bold text-[#E50914]">
                {pendingStatusConfirm.app.applicationId}
              </span>{' '}
              for{' '}
              <span className="font-bold text-white">
                {pendingStatusConfirm.app.studentFullName}
              </span>{' '}
              as{' '}
              <span className="font-bold text-white">{pendingStatusConfirm.targetStatus}</span>?
              This change will be recorded in the timestamped status history.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                disabled={confirmingStatus}
                onClick={() => setPendingStatusConfirm(null)}
                className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-bold rounded-xl cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={confirmingStatus}
                onClick={handleConfirmStatusDialog}
                className={`px-4 py-2 text-white text-xs font-bold rounded-xl disabled:opacity-50 cursor-pointer ${
                  pendingStatusConfirm.targetStatus === 'APPROVED'
                    ? 'bg-emerald-600 hover:bg-emerald-500'
                    : 'bg-[#E50914] hover:bg-red-600'
                }`}
              >
                {confirmingStatus
                  ? 'Updating...'
                  : pendingStatusConfirm.targetStatus === 'APPROVED'
                  ? 'Confirm Approve'
                  : 'Confirm Reject'}
              </button>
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
