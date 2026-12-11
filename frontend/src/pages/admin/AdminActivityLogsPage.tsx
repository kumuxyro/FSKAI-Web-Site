import React, { useState, useEffect, useMemo } from 'react';
import {
  Clock,
  ShieldCheck,
  Search,
  Filter,
  Download,
  FileSpreadsheet,
  FileText,
  Printer,
  Trash2,
  Eye,
  RefreshCw,
  User,
  Calendar,
  Activity,
  CheckCircle2,
  AlertTriangle,
  Globe,
  Monitor,
  Laptop,
  ArrowRight,
  Database,
  X,
} from 'lucide-react';
import { useAdminAuth } from '../../contexts/AdminAuthContext';
import {
  getAuditLogsApi,
  getAuditLogStatsApi,
  deleteAuditLogApi,
  clearAuditLogsApi,
  AuditLogItem,
  AuditLogQueryParams,
} from '../../services/api';

export const AdminActivityLogsPage: React.FC = () => {
  const { user } = useAdminAuth();
  const isSuperAdmin = user?.role === 'Super Admin';

  // Stats State
  const [stats, setStats] = useState({ today: 0, thisWeek: 0, thisMonth: 0, total: 0 });
  const [loadingStats, setLoadingStats] = useState(false);

  // Logs Table & Query State
  const [logs, setLogs] = useState<AuditLogItem[]>([]);
  const [totalLogs, setTotalLogs] = useState(0);
  const [loadingLogs, setLoadingLogs] = useState(false);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(15);
  const [totalPages, setTotalPages] = useState(1);

  // Filters
  const [search, setSearch] = useState('');
  const [selectedAdmin, setSelectedAdmin] = useState('all');
  const [selectedRole, setSelectedRole] = useState('all');
  const [selectedModule, setSelectedModule] = useState('all');
  const [selectedAction, setSelectedAction] = useState('all');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Modals & Notifications
  const [selectedLog, setSelectedLog] = useState<AuditLogItem | null>(null);
  const [logToDelete, setLogToDelete] = useState<string | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setErrorBanner(null);
    setNotification(msg);
    setTimeout(() => setNotification(null), 4000);
  };

  const showError = (msg: string) => {
    setNotification(null);
    setErrorBanner(msg);
    setTimeout(() => setErrorBanner(null), 5000);
  };

  const fetchStats = async () => {
    setLoadingStats(true);
    try {
      const res = await getAuditLogStatsApi();
      if (res?.success && res.stats) {
        setStats(res.stats);
      }
    } catch {
      //
    } finally {
      setLoadingStats(false);
    }
  };

  const fetchLogs = async () => {
    setLoadingLogs(true);
    try {
      const queryParams: AuditLogQueryParams = {
        page,
        limit,
        search: search.trim() || undefined,
        admin: selectedAdmin !== 'all' ? selectedAdmin : undefined,
        role: selectedRole !== 'all' ? selectedRole : undefined,
        module: selectedModule !== 'all' ? selectedModule : undefined,
        actionType: selectedAction !== 'all' ? selectedAction : undefined,
        startDate: startDate || undefined,
        endDate: endDate || undefined,
        sortBy: 'createdAt',
        sortOrder: 'desc',
      };

      const res = await getAuditLogsApi(queryParams);
      if (res?.success) {
        setLogs(res.data || []);
        setTotalLogs(res.total || 0);
        setTotalPages(res.totalPages || 1);
      }
    } catch {
      //
    } finally {
      setLoadingLogs(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  useEffect(() => {
    fetchLogs();
  }, [page, limit, search, selectedAdmin, selectedRole, selectedModule, selectedAction, startDate, endDate]);

  const handleResetFilters = () => {
    setSearch('');
    setSelectedAdmin('all');
    setSelectedRole('all');
    setSelectedModule('all');
    setSelectedAction('all');
    setStartDate('');
    setEndDate('');
    setPage(1);
  };

  const handleDeleteLog = async (id: string) => {
    if (!isSuperAdmin) {
      showError('Security Restriction: Only Super Admins can delete audit logs.');
      return;
    }

    try {
      const res = await deleteAuditLogApi(id);
      if (res?.success) {
        setLogToDelete(null);
        showToast('Activity Log Deleted Successfully');
        fetchLogs();
        fetchStats();
      }
    } catch (err: any) {
      showError(err.message || 'Failed to delete log entry.');
    }
  };

  const handleClearAllLogs = async () => {
    if (!isSuperAdmin) {
      showError('Security Restriction: Only Super Admins can clear all audit logs.');
      return;
    }

    try {
      const res = await clearAuditLogsApi();
      if (res?.success) {
        setShowClearConfirm(false);
        showToast('All Activity Logs Cleared Successfully');
        fetchLogs();
        fetchStats();
      }
    } catch (err: any) {
      showError(err.message || 'Failed to clear activity logs.');
    }
  };

  // Export handlers
  const handleExportCSV = () => {
    if (!isSuperAdmin) {
      showError('Security Restriction: Only Super Admins can export audit logs.');
      return;
    }

    if (logs.length === 0) {
      showError('No activity log entries to export.');
      return;
    }

    const headers = ['Activity ID', 'Admin Name', 'Admin Email', 'Admin Role', 'Action Type', 'Module', 'Description', 'Affected Record ID', 'IP Address', 'Browser', 'OS', 'Date & Time'];
    const rows = logs.map((l) => [
      `"${String(l.id || '').replace(/"/g, '""')}"`,
      `"${String(l.adminName || '').replace(/"/g, '""')}"`,
      `"${String(l.adminEmail || '').replace(/"/g, '""')}"`,
      `"${String(l.adminRole || '').replace(/"/g, '""')}"`,
      `"${String(l.actionType || '').replace(/"/g, '""')}"`,
      `"${String(l.module || '').replace(/"/g, '""')}"`,
      `"${String(l.description || '').replace(/"/g, '""')}"`,
      `"${String(l.affectedRecordId || '').replace(/"/g, '""')}"`,
      `"${String(l.ipAddress || '').replace(/"/g, '""')}"`,
      `"${String(l.browser || '').replace(/"/g, '""')}"`,
      `"${String(l.os || '').replace(/"/g, '""')}"`,
      `"${new Date(l.createdAt).toLocaleString('en-IN')}"`,
    ]);

    const csvText = [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const blob = new Blob([csvText], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `FSKAI_Activity_Logs_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast('Activity Logs Exported as CSV Successfully');
  };

  const handleExportExcel = () => {
    if (!isSuperAdmin) {
      showError('Security Restriction: Only Super Admins can export audit logs.');
      return;
    }
    handleExportCSV();
  };

  const handlePrintPDF = () => {
    if (!isSuperAdmin) {
      showError('Security Restriction: Only Super Admins can print or export audit logs.');
      return;
    }

    if (logs.length === 0) {
      showError('No activity log entries to export.');
      return;
    }

    // Export a safe plain-text audit report (avoids popups and HTML injection)
    const lines = [
      'FSKAI ADMIN DASHBOARD - ACTIVITY AUDIT LOGS',
      `Generated: ${new Date().toLocaleString('en-IN')}`,
      `Requested By: ${user?.name || 'Admin'} (${user?.role || ''})`,
      '========================================================================',
      ...logs.map(
        (l) =>
          `[${new Date(l.createdAt).toLocaleString('en-IN')}] ${l.adminName} (${l.adminEmail} | ${l.adminRole}) - ${l.actionType} [${l.module}]: ${l.description}`
      ),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `FSKAI_Audit_Report_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast('Activity Audit Report Downloaded');
  };

  const getActionBadgeColor = (actionType: string) => {
    switch (actionType?.toUpperCase()) {
      case 'CREATE':
      case 'UPLOAD GALLERY IMAGE':
      case 'CREATE ANNOUNCEMENT':
        return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'UPDATE':
      case 'EDIT ANNOUNCEMENT':
      case 'CHANGE WEBSITE SETTINGS':
      case 'UPDATE HERO BANNER':
      case 'UPDATE SENSEI INFORMATION':
      case 'UPDATE PROFILE':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'DELETE':
      case 'DELETE GALLERY IMAGE':
      case 'DELETE ANNOUNCEMENT':
      case 'DELETE MEMBERSHIP':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'APPROVE MEMBERSHIP':
      case 'APPROVE':
        return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'REJECT MEMBERSHIP':
      case 'REJECT':
        return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'LOGIN':
      case 'LOGOUT':
        return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      default:
        return 'bg-zinc-800 text-zinc-300 border-zinc-700';
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <Clock className="w-6 h-6 text-[#E50914]" /> System Activity Logs & Audit Trail
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Real-time MongoDB audit trail recording all administrator actions, CMS mutations, security logins, and record changes.
          </p>
        </div>

        {/* Global Security Toast Notifications */}
        {notification && (
          <div className="p-3 px-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-xs text-emerald-400 flex items-center gap-2 font-bold shadow-lg animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{notification}</span>
          </div>
        )}
        {errorBanner && (
          <div className="p-3 px-4 bg-red-500/10 border border-red-500/30 rounded-xl text-xs text-red-400 flex items-center gap-2 font-bold shadow-lg animate-fadeIn">
            <AlertTriangle className="w-4 h-4 text-red-400" />
            <span>{errorBanner}</span>
          </div>
        )}
      </div>

      {/* DASHBOARD SUMMARY CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 bg-[#0D0D0E] border border-white/10 rounded-2xl shadow-xl space-y-2">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-bold uppercase tracking-wider">Today's Activities</span>
            <Activity className="w-4 h-4 text-red-500" />
          </div>
          <div className="text-2xl font-extrabold text-white">{stats.today}</div>
          <p className="text-[11px] text-zinc-500">Actions recorded past 24 hrs</p>
        </div>

        <div className="p-5 bg-[#0D0D0E] border border-white/10 rounded-2xl shadow-xl space-y-2">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-bold uppercase tracking-wider">This Week</span>
            <Calendar className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl font-extrabold text-white">{stats.thisWeek}</div>
          <p className="text-[11px] text-zinc-500">Actions recorded past 7 days</p>
        </div>

        <div className="p-5 bg-[#0D0D0E] border border-white/10 rounded-2xl shadow-xl space-y-2">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-bold uppercase tracking-wider">This Month</span>
            <Database className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-extrabold text-white">{stats.thisMonth}</div>
          <p className="text-[11px] text-zinc-500">Actions recorded past 30 days</p>
        </div>

        <div className="p-5 bg-[#0D0D0E] border border-white/10 rounded-2xl shadow-xl space-y-2">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-bold uppercase tracking-wider">Total Audit Logs</span>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-extrabold text-white">{stats.total}</div>
          <p className="text-[11px] text-zinc-500">Stored inside MongoDB</p>
        </div>
      </div>

      {/* FILTER & EXPORT BAR */}
      <div className="p-5 bg-[#0D0D0E] border border-white/10 rounded-2xl shadow-xl space-y-4">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 pb-3 border-b border-white/10">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search by Admin Name, Email, Module, or Action description..."
              className="w-full pl-10 pr-4 py-2 bg-[#141416] border border-white/10 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914]"
            />
          </div>

          {/* Export & Action Buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={fetchLogs}
              className="p-2.5 bg-[#141416] hover:bg-white/10 text-zinc-300 rounded-xl border border-white/10 text-xs transition-all"
              title="Refresh Logs"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingLogs ? 'animate-spin' : ''}`} />
            </button>

            <button
              onClick={handleExportCSV}
              disabled={!isSuperAdmin}
              className="px-3 py-2 bg-[#141416] hover:bg-white/10 disabled:opacity-40 text-zinc-300 font-semibold text-xs rounded-xl border border-white/10 flex items-center gap-1.5 transition-all"
              title={isSuperAdmin ? 'Export to CSV' : 'Super Admin Only'}
            >
              <Download className="w-3.5 h-3.5 text-emerald-400" /> Export CSV
            </button>

            <button
              onClick={handleExportExcel}
              disabled={!isSuperAdmin}
              className="px-3 py-2 bg-[#141416] hover:bg-white/10 disabled:opacity-40 text-zinc-300 font-semibold text-xs rounded-xl border border-white/10 flex items-center gap-1.5 transition-all"
              title={isSuperAdmin ? 'Export to Excel' : 'Super Admin Only'}
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-blue-400" /> Export Excel
            </button>

            <button
              onClick={handlePrintPDF}
              disabled={!isSuperAdmin}
              className="px-3 py-2 bg-[#141416] hover:bg-white/10 disabled:opacity-40 text-zinc-300 font-semibold text-xs rounded-xl border border-white/10 flex items-center gap-1.5 transition-all"
              title={isSuperAdmin ? 'Print / Export PDF' : 'Super Admin Only'}
            >
              <Printer className="w-3.5 h-3.5 text-purple-400" /> PDF / Print
            </button>

            {isSuperAdmin && (
              <button
                onClick={() => setShowClearConfirm(true)}
                className="px-3 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 font-bold text-xs rounded-xl border border-red-500/30 flex items-center gap-1.5 transition-all ml-auto"
              >
                <Trash2 className="w-3.5 h-3.5 text-red-400" /> Clear All Logs
              </button>
            )}
          </div>
        </div>

        {/* Dropdown Filters Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          <div>
            <label className="block text-[10px] font-bold text-zinc-400 uppercase mb-1">Role Filter</label>
            <select
              value={selectedRole}
              onChange={(e) => {
                setSelectedRole(e.target.value);
                setPage(1);
              }}
              className="w-full px-2.5 py-1.5 bg-[#141416] border border-white/10 rounded-lg text-xs text-white"
            >
              <option value="all">All Roles</option>
              <option value="Super Admin">Super Admin</option>
              <option value="Content Editor">Content Editor</option>
              <option value="Event Manager">Event Manager</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-zinc-400 uppercase mb-1">Module Filter</label>
            <select
              value={selectedModule}
              onChange={(e) => {
                setSelectedModule(e.target.value);
                setPage(1);
              }}
              className="w-full px-2.5 py-1.5 bg-[#141416] border border-white/10 rounded-lg text-xs text-white"
            >
              <option value="all">All Modules</option>
              <option value="Members">Members</option>
              <option value="Events">Events</option>
              <option value="Gallery">Gallery</option>
              <option value="Announcements">Announcements</option>
              <option value="Site Settings">Site Settings</option>
              <option value="Hero Banners">Hero Banners</option>
              <option value="Profile">Profile</option>
              <option value="Admins">Admins</option>
              <option value="Authentication">Authentication</option>
              <option value="CMS Content">CMS Content</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-zinc-400 uppercase mb-1">Action Type</label>
            <select
              value={selectedAction}
              onChange={(e) => {
                setSelectedAction(e.target.value);
                setPage(1);
              }}
              className="w-full px-2.5 py-1.5 bg-[#141416] border border-white/10 rounded-lg text-xs text-white"
            >
              <option value="all">All Actions</option>
              <option value="CREATE">CREATE</option>
              <option value="UPDATE">UPDATE</option>
              <option value="DELETE">DELETE</option>
              <option value="LOGIN">LOGIN</option>
              <option value="LOGOUT">LOGOUT</option>
              <option value="Approve Membership">Approve Membership</option>
              <option value="Reject Membership">Reject Membership</option>
              <option value="Upload Gallery Image">Upload Gallery Image</option>
              <option value="Change Website Settings">Change Website Settings</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-zinc-400 uppercase mb-1">Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => {
                setStartDate(e.target.value);
                setPage(1);
              }}
              className="w-full px-2.5 py-1.5 bg-[#141416] border border-white/10 rounded-lg text-xs text-white"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-zinc-400 uppercase mb-1">End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => {
                setEndDate(e.target.value);
                setPage(1);
              }}
              className="w-full px-2.5 py-1.5 bg-[#141416] border border-white/10 rounded-lg text-xs text-white"
            />
          </div>

          <div className="flex items-end">
            <button
              onClick={handleResetFilters}
              className="w-full py-1.5 bg-[#141416] hover:bg-white/10 text-zinc-400 hover:text-white border border-white/10 rounded-lg text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        </div>
      </div>

      {/* LOGS TABLE */}
      <div className="p-6 bg-[#0D0D0E] border border-white/10 rounded-2xl shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-red-500" />
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">
              Activity Logs Directory ({totalLogs})
            </h2>
          </div>
          <span className="text-[11px] text-zinc-400">Sorted: Newest First</span>
        </div>

        {loadingLogs ? (
          <div className="py-12 text-center text-zinc-500 text-xs flex items-center justify-center gap-2">
            <RefreshCw className="w-4 h-4 animate-spin text-red-500" /> Loading MongoDB Activity Logs...
          </div>
        ) : logs.length === 0 ? (
          <div className="py-12 text-center text-zinc-500 text-xs space-y-2">
            <Clock className="w-8 h-8 text-zinc-600 mx-auto" />
            <p>No activity logs found matching your filter criteria.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-[#141416] text-zinc-400 uppercase font-semibold text-[10px]">
                  <th className="p-3">Administrator</th>
                  <th className="p-3">Action & Module</th>
                  <th className="p-3">Activity Description</th>
                  <th className="p-3">Timestamp</th>
                  <th className="p-3">IP & Environment</th>
                  <th className="p-3 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-zinc-300">
                {logs.map((log) => (
                  <tr key={log.id} className="hover:bg-white/[0.02] transition-colors">
                    {/* Admin Cell */}
                    <td className="p-3 font-semibold text-white">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={log.adminAvatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'}
                          alt={log.adminName}
                          className="w-7 h-7 rounded-full object-cover border border-white/10"
                        />
                        <div>
                          <div className="text-white text-xs">{log.adminName}</div>
                          <div className="text-[10px] text-zinc-400 font-mono">{log.adminEmail}</div>
                          <span className="inline-block px-1.5 py-0.2 bg-red-500/10 text-red-400 text-[9px] font-bold rounded mt-0.5 border border-red-500/20">
                            {log.adminRole}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Action & Module */}
                    <td className="p-3">
                      <div className="space-y-1">
                        <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-extrabold uppercase border ${getActionBadgeColor(log.actionType)}`}>
                          {log.actionType}
                        </span>
                        <div className="text-[10px] text-zinc-400 font-medium">Module: <span className="text-zinc-200">{log.module}</span></div>
                      </div>
                    </td>

                    {/* Description */}
                    <td className="p-3 max-w-xs">
                      <p className="text-xs text-white leading-relaxed line-clamp-2">{log.description}</p>
                      {log.affectedRecordId && (
                        <p className="text-[10px] text-zinc-500 font-mono mt-0.5">Rec ID: {log.affectedRecordId}</p>
                      )}
                    </td>

                    {/* Timestamp */}
                    <td className="p-3 text-zinc-300 text-[11px] whitespace-nowrap">
                      <div className="font-medium text-white">{new Date(log.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
                      <div className="text-[10px] text-zinc-400 font-mono">{new Date(log.createdAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</div>
                    </td>

                    {/* Network / Client */}
                    <td className="p-3 text-zinc-400 text-[10px] whitespace-nowrap">
                      <div className="flex items-center gap-1 font-mono text-zinc-300">
                        <Globe className="w-3 h-3 text-zinc-500" />
                        <span>{log.ipAddress || '127.0.0.1'}</span>
                      </div>
                      <div className="text-[9px] text-zinc-500 mt-0.5">
                        {log.browser || 'Chrome'} • {log.os || 'Linux'}
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="p-3 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setSelectedLog(log)}
                          className="px-2.5 py-1 bg-white/5 hover:bg-white/10 text-white text-[11px] font-semibold rounded-lg border border-white/10 flex items-center gap-1 transition-all"
                          title="View Changes & Detailed Payload"
                        >
                          <Eye className="w-3.5 h-3.5 text-blue-400" /> Details
                        </button>

                        {isSuperAdmin && (
                          logToDelete === log.id ? (
                            <div className="inline-flex items-center gap-1">
                              <button
                                onClick={() => handleDeleteLog(log.id)}
                                className="px-2 py-1 bg-red-600 hover:bg-red-700 text-white text-[10px] font-bold rounded"
                              >
                                Delete
                              </button>
                              <button
                                onClick={() => setLogToDelete(null)}
                                className="px-2 py-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[10px] font-bold rounded"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setLogToDelete(log.id)}
                              className="p-1.5 text-zinc-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                              title="Delete Log Entry"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* PAGINATION CONTROLS */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10 text-xs text-zinc-400">
          <div className="flex items-center gap-2">
            <span>Show</span>
            <select
              value={limit}
              onChange={(e) => {
                setLimit(Number(e.target.value));
                setPage(1);
              }}
              className="px-2 py-1 bg-[#141416] border border-white/10 rounded-lg text-white text-xs"
            >
              <option value={15}>15 logs</option>
              <option value={30}>30 logs</option>
              <option value={50}>50 logs</option>
              <option value={100}>100 logs</option>
            </select>
            <span>per page</span>
          </div>

          <div className="flex items-center gap-2">
            <span>
              Page <strong className="text-white">{page}</strong> of <strong className="text-white">{totalPages}</strong>
            </span>
            <div className="flex items-center gap-1 ml-2">
              <button
                onClick={() => setPage((p) => Math.max(p - 1, 1))}
                disabled={page <= 1}
                className="px-3 py-1.5 bg-[#141416] hover:bg-white/10 disabled:opacity-40 text-white rounded-lg border border-white/10 text-xs font-semibold"
              >
                Previous
              </button>
              <button
                onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                disabled={page >= totalPages}
                className="px-3 py-1.5 bg-[#141416] hover:bg-white/10 disabled:opacity-40 text-white rounded-lg border border-white/10 text-xs font-semibold"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* DETAILED LOG INSPECTION MODAL */}
      {selectedLog && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-[#0D0D0E] border border-white/10 rounded-2xl p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#E50914]" />
                <h3 className="text-base font-bold text-white">Activity Log Entry Details</h3>
              </div>
              <button onClick={() => setSelectedLog(null)} className="text-zinc-400 hover:text-white p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Admin Header Info */}
            <div className="p-4 bg-[#141416] border border-white/10 rounded-xl flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={selectedLog.adminAvatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'}
                  alt={selectedLog.adminName}
                  className="w-10 h-10 rounded-full object-cover border border-white/20"
                />
                <div>
                  <h4 className="text-sm font-bold text-white">{selectedLog.adminName}</h4>
                  <p className="text-xs text-red-400 font-mono">{selectedLog.adminEmail}</p>
                </div>
              </div>
              <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-red-500/20 text-red-400 border border-red-500/30">
                {selectedLog.adminRole}
              </span>
            </div>

            {/* Action Details Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-[#141416] rounded-xl border border-white/5 space-y-1">
                <span className="text-[10px] text-zinc-400 font-bold uppercase block">Action Type</span>
                <span className={`inline-block px-2 py-0.5 rounded text-[11px] font-bold border ${getActionBadgeColor(selectedLog.actionType)}`}>
                  {selectedLog.actionType}
                </span>
              </div>

              <div className="p-3 bg-[#141416] rounded-xl border border-white/5 space-y-1">
                <span className="text-[10px] text-zinc-400 font-bold uppercase block">Target Module</span>
                <span className="text-xs font-bold text-white">{selectedLog.module}</span>
              </div>

              <div className="p-3 bg-[#141416] rounded-xl border border-white/5 space-y-1">
                <span className="text-[10px] text-zinc-400 font-bold uppercase block">Timestamp</span>
                <span className="text-xs text-zinc-300 font-mono">{new Date(selectedLog.createdAt).toLocaleString('en-IN')}</span>
              </div>

              <div className="p-3 bg-[#141416] rounded-xl border border-white/5 space-y-1">
                <span className="text-[10px] text-zinc-400 font-bold uppercase block">IP Address</span>
                <span className="text-xs font-mono text-zinc-300">{selectedLog.ipAddress || '127.0.0.1'}</span>
              </div>

              <div className="p-3 bg-[#141416] rounded-xl border border-white/5 space-y-1">
                <span className="text-[10px] text-zinc-400 font-bold uppercase block">Browser</span>
                <span className="text-xs text-zinc-300">{selectedLog.browser || 'Google Chrome'}</span>
              </div>

              <div className="p-3 bg-[#141416] rounded-xl border border-white/5 space-y-1">
                <span className="text-[10px] text-zinc-400 font-bold uppercase block">Operating System</span>
                <span className="text-xs text-zinc-300">{selectedLog.os || 'Linux OS'}</span>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-1">
              <span className="text-xs font-bold text-zinc-300 block">Activity Description</span>
              <div className="p-3 bg-[#141416] border border-white/10 rounded-xl text-xs text-zinc-200 leading-relaxed font-mono">
                {selectedLog.description}
              </div>
            </div>

            {/* Old vs New Value Payloads */}
            {(selectedLog.oldValue || selectedLog.newValue) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                {selectedLog.oldValue && (
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold text-amber-400 block uppercase">Old Value State</span>
                    <pre className="p-3 bg-[#141416] border border-amber-500/20 rounded-xl text-[10px] text-amber-200/80 overflow-x-auto max-h-48 font-mono">
                      {JSON.stringify(selectedLog.oldValue, null, 2)}
                    </pre>
                  </div>
                )}

                {selectedLog.newValue && (
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold text-emerald-400 block uppercase">New Value State</span>
                    <pre className="p-3 bg-[#141416] border border-emerald-500/20 rounded-xl text-[10px] text-emerald-200/80 overflow-x-auto max-h-48 font-mono">
                      {JSON.stringify(selectedLog.newValue, null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            )}

            <div className="flex justify-end pt-3 border-t border-white/10">
              <button
                onClick={() => setSelectedLog(null)}
                className="px-5 py-2 bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs rounded-xl"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CLEAR ALL LOGS CONFIRMATION MODAL */}
      {showClearConfirm && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#0D0D0E] border border-red-500/30 rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-red-500">
              <AlertTriangle className="w-6 h-6" />
              <h3 className="text-base font-bold text-white">Clear All Activity Logs?</h3>
            </div>

            <p className="text-xs text-zinc-300 leading-relaxed">
              This action will permanently delete all stored activity and audit logs from MongoDB. This action cannot be undone.
            </p>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-bold rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={handleClearAllLogs}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl shadow-lg shadow-red-600/30"
              >
                Permanently Clear All Logs
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
