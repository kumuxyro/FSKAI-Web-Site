import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Image as ImageIcon,
  Upload,
  RefreshCw,
  Edit3,
  Trash2,
  Eye,
  Copy,
  Check,
  Search,
  Layers,
  HardDrive,
  CheckCircle2,
  AlertCircle,
  Cloud,
  Database,
  Clock,
  Filter,
  ArrowUpDown,
  X,
  CheckSquare,
  Square,
  Sparkles,
  Loader2,
  ShieldAlert,
} from 'lucide-react';
import {
  ManagedMediaAsset,
  WebsiteMediaSlotItem,
  MediaStorageStatusInfo,
  AdminMediaStatsResponse,
  getAdminMediaListApi,
  getAdminMediaStatsApi,
  getAdminMediaSlotsApi,
  deleteAdminMediaApi,
  bulkDeleteAdminMediaApi,
} from '../../services/api';
import { useSiteMedia } from '../../contexts/SiteMediaContext';
import { MediaUploadModal, formatBytes } from '../../components/admin/media/MediaUploadModal';
import {
  MediaReplaceModal,
  MediaEditModal,
  MediaDetailModal,
  MediaDeleteWarningModal,
} from '../../components/admin/media/MediaEditAndReplaceModals';
import { MediaSectionsManager } from '../../components/admin/media/MediaSectionsManager';

type ActiveTab = 'library' | 'sections' | 'recent';

interface DeletePromptState {
  mode: 'single' | 'bulk';
  mediaIds: string[];
  title: string;
  message: string;
  warningSlots: { title?: string; labels: string[] }[];
  force: boolean;
}

export const AdminGalleryPage: React.FC = () => {
  const { refreshMedia } = useSiteMedia();

  // Data state
  const [assets, setAssets] = useState<ManagedMediaAsset[]>([]);
  const [allAssetsForPicker, setAllAssetsForPicker] = useState<ManagedMediaAsset[]>([]);
  const [slots, setSlots] = useState<WebsiteMediaSlotItem[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [stats, setStats] = useState<AdminMediaStatsResponse['stats'] | null>(null);
  const [storageInfo, setStorageInfo] = useState<MediaStorageStatusInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Navigation & filter controls
  const [activeTab, setActiveTab] = useState<ActiveTab>('library');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [usageFilter, setUsageFilter] = useState<'all' | 'in_use' | 'unused'>('all');
  const [visibilityFilter, setVisibilityFilter] = useState<'all' | 'published' | 'draft' | 'hidden'>('all');
  const [sortOption, setSortOption] = useState<string>('createdAt:desc');

  // Selection & modals
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [uploadDefaultSlotKey, setUploadDefaultSlotKey] = useState<string | undefined>(undefined);
  const [replaceTarget, setReplaceTarget] = useState<ManagedMediaAsset | null>(null);
  const [editTarget, setEditTarget] = useState<ManagedMediaAsset | null>(null);
  const [detailTarget, setDetailTarget] = useState<ManagedMediaAsset | null>(null);
  const [deletePrompt, setDeletePrompt] = useState<DeletePromptState | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Notification banner
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const showToast = useCallback((type: 'success' | 'error', text: string) => {
    setToast({ type, text });
    setTimeout(() => {
      setToast((prev) => (prev?.text === text ? null : prev));
    }, 5500);
  }, []);

  const [sortBy, sortOrder] = useMemo(() => {
    const [field, order] = sortOption.split(':');
    return [
      (field || 'createdAt') as 'createdAt' | 'updatedAt' | 'title' | 'bytes' | 'displayOrder',
      (order || 'desc') as 'asc' | 'desc',
    ];
  }, [sortOption]);

  const loadAllMediaData = useCallback(
    async (silent = false) => {
      if (silent) setRefreshing(true);
      else setLoading(true);

      try {
        const [listRes, allRes, statsRes, slotsRes] = await Promise.all([
          getAdminMediaListApi({
            search: searchTerm.trim() || undefined,
            category: categoryFilter !== 'All' ? categoryFilter : undefined,
            usage: usageFilter,
            visibility: visibilityFilter !== 'all' ? visibilityFilter : undefined,
            sortBy,
            sortOrder,
            limit: 200,
          }),
          getAdminMediaListApi({ limit: 300, sortBy: 'createdAt', sortOrder: 'desc' }),
          getAdminMediaStatsApi(),
          getAdminMediaSlotsApi(),
        ]);

        setAssets(listRes.data || []);
        setAllAssetsForPicker(allRes.data || []);
        if (listRes.categories?.length) setCategories(listRes.categories);
        else if (slotsRes.categories?.length) setCategories(slotsRes.categories);

        setStats(statsRes.stats);
        setStorageInfo(statsRes.storage || listRes.storage || slotsRes.storage);
        setSlots(slotsRes.data || []);
      } catch (err: any) {
        showToast('error', err?.message || 'Failed to load Media Library.');
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [searchTerm, categoryFilter, usageFilter, visibilityFilter, sortBy, sortOrder, showToast]
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      loadAllMediaData(false);
    }, 150);
    return () => clearTimeout(timer);
  }, [loadAllMediaData]);

  const handleRefreshAfterMutation = useCallback(
    async (message?: string) => {
      if (message) showToast('success', message);
      await Promise.all([loadAllMediaData(true), refreshMedia()]);
    },
    [loadAllMediaData, refreshMedia, showToast]
  );

  const openUploadModal = (slotKey?: string) => {
    setUploadDefaultSlotKey(slotKey);
    setIsUploadOpen(true);
  };

  const handleCopyUrl = (asset: ManagedMediaAsset) => {
    const fullUrl = asset.url.startsWith('/')
      ? `${window.location.origin}${asset.url}`
      : asset.optimizedUrl || asset.url;
    navigator.clipboard.writeText(fullUrl);
    setCopiedId(asset.mediaId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const toggleSelect = (mediaId: string) => {
    setSelectedIds((prev) =>
      prev.includes(mediaId) ? prev.filter((id) => id !== mediaId) : [...prev, mediaId]
    );
  };

  const allVisibleSelected =
    assets.length > 0 && assets.every((a) => selectedIds.includes(a.mediaId));

  const toggleSelectAll = () => {
    if (allVisibleSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(assets.map((a) => a.mediaId));
    }
  };

  // Safe Single Delete (checks live usage before destructive deletion)
  const initiateSingleDelete = (asset: ManagedMediaAsset) => {
    const liveLabels = (asset.usedInSlots || []).map((s) => s.label);
    setDeletePrompt({
      mode: 'single',
      mediaIds: [asset.mediaId],
      title: 'Delete Photograph',
      message: `Are you sure you want to permanently delete "${asset.title}" (${asset.mediaId}) from the Media Library and storage?`,
      warningSlots: liveLabels.length > 0 ? [{ title: asset.title, labels: liveLabels }] : [],
      force: liveLabels.length > 0,
    });
  };

  // Safe Bulk Delete
  const initiateBulkDelete = () => {
    if (selectedIds.length === 0) return;
    const selectedAssets = allAssetsForPicker.filter((a) => selectedIds.includes(a.mediaId));
    const warnings = selectedAssets
      .filter((a) => (a.usedInSlots?.length || 0) > 0)
      .map((a) => ({
        title: a.title,
        labels: (a.usedInSlots || []).map((s) => s.label),
      }));

    setDeletePrompt({
      mode: 'bulk',
      mediaIds: selectedIds,
      title: `Delete ${selectedIds.length} Selected Photographs`,
      message: `You are about to permanently remove ${selectedIds.length} photograph(s) from the Media Library and underlying storage.`,
      warningSlots: warnings,
      force: warnings.length > 0,
    });
  };

  const handleConfirmDelete = async () => {
    if (!deletePrompt) return;
    setDeleting(true);

    try {
      if (deletePrompt.mode === 'single') {
        const res = await deleteAdminMediaApi(deletePrompt.mediaIds[0], deletePrompt.force);
        if (!res.success && 'requiresConfirmation' in res && res.requiresConfirmation) {
          setDeletePrompt((prev) =>
            prev
              ? {
                  ...prev,
                  warningSlots: [
                    { labels: res.usedInSlots.map((s) => s.label) },
                  ],
                  force: true,
                }
              : null
          );
          setDeleting(false);
          return;
        }
        if (res.success) {
          setSelectedIds((prev) => prev.filter((id) => id !== deletePrompt.mediaIds[0]));
          setDeletePrompt(null);
          await handleRefreshAfterMutation(res.message);
        }
      } else {
        const res = await bulkDeleteAdminMediaApi(deletePrompt.mediaIds, deletePrompt.force);
        if (!res.success && 'requiresConfirmation' in res && res.requiresConfirmation) {
          setDeletePrompt((prev) =>
            prev
              ? {
                  ...prev,
                  warningSlots: res.inUseItems.map((item) => ({
                    title: item.title,
                    labels: item.usedInSlots.map((s) => s.label),
                  })),
                  force: true,
                }
              : null
          );
          setDeleting(false);
          return;
        }
        if (res.success) {
          setSelectedIds([]);
          setDeletePrompt(null);
          await handleRefreshAfterMutation(res.message);
        }
      }
    } catch (err: any) {
      showToast('error', err?.message || 'Delete operation failed.');
      setDeletePrompt(null);
    } finally {
      setDeleting(false);
    }
  };

  const renderStorageBadge = () => {
    if (!storageInfo) return null;
    if (storageInfo.provider === 'cloudinary') {
      return (
        <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 text-xs text-emerald-200">
            <Cloud className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              <strong className="text-emerald-300">Permanent Cloud CDN Active:</strong> Cloudinary
              global storage & automatic image optimization enabled.
            </span>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 self-start sm:self-auto">
            Permanent Cloud
          </span>
        </div>
      );
    }

    if (storageInfo.provider === 'mongodb_gridfs') {
      return (
        <div className="p-3.5 rounded-2xl bg-sky-500/10 border border-sky-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 text-xs text-sky-200">
            <Database className="w-4 h-4 text-sky-400 shrink-0" />
            <span>
              <strong className="text-sky-300">Permanent MongoDB GridFS Active:</strong> Uploaded
              photographs persist permanently in MongoDB Atlas. Optional: add{' '}
              <code className="text-sky-100">CLOUDINARY_*</code> secrets for CDN delivery.
            </span>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-sky-500/20 text-sky-300 self-start sm:self-auto">
            Cloud DB Active
          </span>
        </div>
      );
    }

    return (
      <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-start sm:items-center gap-2.5 text-xs text-amber-200">
          <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5 sm:mt-0" />
          <span>
            <strong className="text-amber-300">Preview Local Storage Active:</strong> Uploads work
            immediately in this environment. For permanent cloud CDN persistence across production
            redeployments, add{' '}
            <code className="text-amber-100 font-semibold">
              {storageInfo.missingRecommendedSecrets.join(', ')}
            </code>{' '}
            in server environment secrets.
          </span>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 self-start sm:self-auto shrink-0">
          Setup Cloud Secrets
        </span>
      </div>
    );
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <ImageIcon className="w-6 h-6 text-[#E50914]" /> MEDIA LIBRARY
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Upload, replace, edit, organize, and publish photographs across every section of the live FSKAI website in real time.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => loadAllMediaData(true)}
            disabled={refreshing}
            className="px-3.5 py-2.5 rounded-xl bg-[#141418] hover:bg-zinc-800 border border-white/10 text-zinc-200 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin text-[#E50914]' : ''}`} />
            Refresh
          </button>

          <button
            type="button"
            onClick={() => openUploadModal()}
            className="px-4 py-2.5 bg-[#E50914] hover:bg-red-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-red-600/30 inline-flex items-center gap-2 transition-all cursor-pointer"
          >
            <Upload className="w-4 h-4" /> Upload New Photograph(s)
          </button>
        </div>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div
          className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 text-xs font-semibold ${
            toast.type === 'success'
              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200'
              : 'bg-red-600/15 border-red-500/40 text-red-200'
          }`}
        >
          <div className="flex items-center gap-2">
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            )}
            <span>{toast.text}</span>
          </div>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="text-zinc-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Storage Provider Banner */}
      {renderStorageBadge()}

      {/* Overview Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-[#0D0D0E] border border-white/10">
          <div className="flex items-center justify-between text-zinc-400 text-xs font-semibold">
            <span>Total Library Images</span>
            <ImageIcon className="w-4 h-4 text-[#E50914]" />
          </div>
          <p className="text-2xl font-extrabold text-white mt-2">
            {stats?.totalImages ?? assets.length}
          </p>
          <p className="text-[11px] text-zinc-500 mt-0.5">
            {stats?.uploadedCount ?? 0} admin-uploaded file(s)
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-[#0D0D0E] border border-white/10">
          <div className="flex items-center justify-between text-zinc-400 text-xs font-semibold">
            <span>Active on Live Site</span>
            <Sparkles className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-extrabold text-emerald-400 mt-2">
            {stats?.inUseCount ?? 0}
          </p>
          <p className="text-[11px] text-zinc-500 mt-0.5">
            Across {stats?.totalWebsiteSlots ?? slots.length} managed website slots
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-[#0D0D0E] border border-white/10">
          <div className="flex items-center justify-between text-zinc-400 text-xs font-semibold">
            <span>Unused in Library</span>
            <Layers className="w-4 h-4 text-zinc-400" />
          </div>
          <p className="text-2xl font-extrabold text-zinc-200 mt-2">
            {stats?.unusedCount ?? 0}
          </p>
          <p className="text-[11px] text-zinc-500 mt-0.5">
            Ready to assign or safe to remove
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-[#0D0D0E] border border-white/10">
          <div className="flex items-center justify-between text-zinc-400 text-xs font-semibold">
            <span>Total Storage Usage</span>
            <HardDrive className="w-4 h-4 text-red-400" />
          </div>
          <p className="text-2xl font-extrabold text-white mt-2">
            {stats ? formatBytes(stats.totalBytes) : '0 KB'}
          </p>
          <p className="text-[11px] text-zinc-500 mt-0.5 truncate">
            Provider: {storageInfo?.label || 'Checking...'}
          </p>
        </div>
      </div>

      {/* Primary View Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-3">
        <button
          type="button"
          onClick={() => setActiveTab('library')}
          className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === 'library'
              ? 'bg-[#E50914] text-white shadow-lg shadow-red-600/25'
              : 'bg-[#121215] text-zinc-400 hover:text-white border border-white/5'
          }`}
        >
          <ImageIcon className="w-4 h-4" /> Media Library Grid ({stats?.totalImages ?? assets.length})
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('sections')}
          className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === 'sections'
              ? 'bg-[#E50914] text-white shadow-lg shadow-red-600/25'
              : 'bg-[#121215] text-zinc-400 hover:text-white border border-white/5'
          }`}
        >
          <Layers className="w-4 h-4" /> Website Sections Manager ({slots.length})
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('recent')}
          className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === 'recent'
              ? 'bg-[#E50914] text-white shadow-lg shadow-red-600/25'
              : 'bg-[#121215] text-zinc-400 hover:text-white border border-white/5'
          }`}
        >
          <Clock className="w-4 h-4" /> Recently Uploaded & Modified
        </button>
      </div>

      {/* TAB 1: MEDIA LIBRARY GRID */}
      {activeTab === 'library' && (
        <div className="space-y-4">
          {/* Search, Filters & Sort Toolbar */}
          <div className="p-4 bg-[#0D0D0E] border border-white/10 rounded-2xl space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              {/* Search */}
              <div className="relative md:col-span-4">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search title, caption, alt text, tags, media ID..."
                  className="w-full pl-9 pr-3 py-2 bg-[#141418] border border-white/10 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914]"
                />
              </div>

              {/* Category */}
              <div className="md:col-span-3 flex items-center gap-1.5">
                <Filter className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="w-full px-3 py-2 bg-[#141418] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E50914]"
                >
                  <option value="All">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Usage Filter */}
              <div className="md:col-span-2">
                <select
                  value={usageFilter}
                  onChange={(e) => setUsageFilter(e.target.value as 'all' | 'in_use' | 'unused')}
                  className="w-full px-3 py-2 bg-[#141418] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E50914]"
                >
                  <option value="all">All Usage</option>
                  <option value="in_use">In Use on Site</option>
                  <option value="unused">Unused Only</option>
                </select>
              </div>

              {/* Sort */}
              <div className="md:col-span-3 flex items-center gap-1.5">
                <ArrowUpDown className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  className="w-full px-3 py-2 bg-[#141418] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E50914]"
                >
                  <option value="createdAt:desc">Sort: Newest Upload</option>
                  <option value="createdAt:asc">Sort: Oldest Upload</option>
                  <option value="updatedAt:desc">Sort: Recently Modified</option>
                  <option value="title:asc">Sort: Title (A → Z)</option>
                  <option value="bytes:desc">Sort: Largest File Size</option>
                  <option value="displayOrder:asc">Sort: Display Order</option>
                </select>
              </div>
            </div>

            {/* Secondary Row: Visibility & Select All */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/5">
              <div className="flex flex-wrap items-center gap-1.5">
                {(['all', 'published', 'draft', 'hidden'] as const).map((vis) => (
                  <button
                    key={vis}
                    type="button"
                    onClick={() => setVisibilityFilter(vis)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold capitalize transition-colors cursor-pointer ${
                      visibilityFilter === vis
                        ? 'bg-[#E50914] text-white'
                        : 'bg-[#141418] text-zinc-400 hover:text-white border border-white/5'
                    }`}
                  >
                    {vis === 'all' ? 'All Statuses' : vis}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3 text-xs">
                <span className="text-zinc-500">
                  Showing <strong className="text-zinc-200">{assets.length}</strong> image(s)
                </span>
                {assets.length > 0 && (
                  <button
                    type="button"
                    onClick={toggleSelectAll}
                    className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white font-semibold cursor-pointer"
                  >
                    {allVisibleSelected ? (
                      <CheckSquare className="w-4 h-4 text-[#E50914]" />
                    ) : (
                      <Square className="w-4 h-4 text-zinc-500" />
                    )}
                    {allVisibleSelected ? 'Deselect All' : 'Select All'}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Bulk Action Bar */}
          {selectedIds.length > 0 && (
            <div className="px-5 py-3 bg-[#E50914]/15 border border-[#E50914]/40 rounded-2xl flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="text-xs text-white font-bold">
                  {selectedIds.length} photograph(s) selected
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedIds([])}
                  className="text-xs text-zinc-300 hover:text-white underline cursor-pointer"
                >
                  Clear selection
                </button>
              </div>
              <button
                type="button"
                onClick={initiateBulkDelete}
                className="px-3.5 py-2 bg-red-600 hover:bg-red-500 text-white font-bold text-xs rounded-xl inline-flex items-center gap-1.5 shadow-lg shadow-red-600/30 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" /> Bulk Delete Selected
              </button>
            </div>
          )}

          {/* Media Grid */}
          {loading ? (
            <div className="p-16 bg-[#0D0D0E] border border-white/10 rounded-2xl flex flex-col items-center justify-center gap-3 text-zinc-400">
              <Loader2 className="w-7 h-7 text-[#E50914] animate-spin" />
              <p className="text-xs font-semibold">Loading FSKAI Media Library...</p>
            </div>
          ) : assets.length === 0 ? (
            <div className="p-14 text-center bg-[#0D0D0E] border border-white/10 rounded-2xl space-y-3">
              <ImageIcon className="w-10 h-10 text-zinc-600 mx-auto" />
              <p className="text-sm font-bold text-zinc-300">No matching photographs found</p>
              <p className="text-xs text-zinc-500">
                Try clearing your filters or upload new photographs directly from your computer.
              </p>
              <button
                type="button"
                onClick={() => openUploadModal()}
                className="px-4 py-2 rounded-xl bg-[#E50914] hover:bg-red-500 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" /> Upload Photograph
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {assets.map((item) => {
                const isSelected = selectedIds.includes(item.mediaId);
                const liveCount = item.usedInSlots?.length || 0;

                return (
                  <div
                    key={item.mediaId}
                    className={`bg-[#0D0D0E] border rounded-2xl overflow-hidden flex flex-col justify-between transition-all group ${
                      isSelected
                        ? 'border-[#E50914] ring-1 ring-[#E50914]/50'
                        : 'border-white/10 hover:border-white/25'
                    }`}
                  >
                    {/* Thumbnail */}
                    <div className="relative aspect-video bg-black overflow-hidden">
                      <img
                        src={item.thumbnailUrl || item.url}
                        alt={item.altText || item.title}
                        loading="lazy"
                        onClick={() => setDetailTarget(item)}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 cursor-pointer"
                      />

                      {/* Selection checkbox */}
                      <button
                        type="button"
                        onClick={() => toggleSelect(item.mediaId)}
                        className="absolute top-2.5 left-2.5 p-1 rounded-lg bg-black/75 hover:bg-black text-white border border-white/15 cursor-pointer z-10"
                        title="Select for bulk action"
                      >
                        {isSelected ? (
                          <CheckSquare className="w-4 h-4 text-[#E50914]" />
                        ) : (
                          <Square className="w-4 h-4 text-zinc-400" />
                        )}
                      </button>

                      {/* Status Badges */}
                      <div className="absolute top-2.5 right-2.5 flex items-center gap-1">
                        {liveCount > 0 && (
                          <span className="px-2 py-0.5 rounded bg-emerald-600/90 text-white text-[10px] font-bold shadow">
                            LIVE ({liveCount})
                          </span>
                        )}
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            item.visibility === 'published'
                              ? 'bg-black/80 text-zinc-200 border border-white/15'
                              : item.visibility === 'draft'
                              ? 'bg-amber-600/90 text-white'
                              : 'bg-zinc-700/90 text-zinc-200'
                          }`}
                        >
                          {item.visibility}
                        </span>
                      </div>

                      {/* Quick Replace overlay button */}
                      <button
                        type="button"
                        onClick={() => setReplaceTarget(item)}
                        className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-[#E50914]/90 hover:bg-[#E50914] text-white text-[10px] font-bold inline-flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg cursor-pointer"
                      >
                        <RefreshCw className="w-3 h-3" /> Replace
                      </button>
                    </div>

                    {/* Metadata */}
                    <div className="p-3.5 space-y-2 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3
                          onClick={() => setDetailTarget(item)}
                          className="text-xs font-bold text-white line-clamp-1 hover:text-red-400 cursor-pointer"
                        >
                          {item.title}
                        </h3>
                        <span className="text-[10px] font-mono text-zinc-500 shrink-0">
                          v{item.version}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-[10px] text-zinc-400">
                        <span className="truncate max-w-[60%]">{item.category}</span>
                        <span>
                          {item.width && item.height
                            ? `${item.width}×${item.height}`
                            : formatBytes(item.bytes)}
                        </span>
                      </div>

                      {/* Live website usage chips */}
                      {item.usedInSlots && item.usedInSlots.length > 0 ? (
                        <div className="flex flex-wrap gap-1 pt-0.5">
                          {item.usedInSlots.slice(0, 2).map((s) => (
                            <span
                              key={s.key}
                              className="px-1.5 py-0.5 rounded bg-[#E50914]/15 border border-[#E50914]/30 text-[9px] font-semibold text-red-300 truncate max-w-full"
                            >
                              {s.label}
                            </span>
                          ))}
                          {item.usedInSlots.length > 2 && (
                            <span className="px-1.5 py-0.5 rounded bg-white/5 text-[9px] text-zinc-400">
                              +{item.usedInSlots.length - 2} more
                            </span>
                          )}
                        </div>
                      ) : (
                        <p className="text-[10px] text-zinc-500 italic">
                          Not yet assigned to a website section
                        </p>
                      )}
                    </div>

                    {/* Card Action Bar */}
                    <div className="px-3 py-2.5 border-t border-white/10 bg-[#121215] flex items-center justify-between gap-1">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => setDetailTarget(item)}
                          className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                          title="View Details & Full Preview"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditTarget(item)}
                          className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                          title="Edit Details & Sections"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setReplaceTarget(item)}
                          className="p-1.5 rounded-lg text-zinc-400 hover:text-[#E50914] hover:bg-[#E50914]/10 transition-colors cursor-pointer"
                          title="Replace Image File"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCopyUrl(item)}
                          className="p-1.5 rounded-lg text-zinc-400 hover:text-emerald-400 hover:bg-white/10 transition-colors cursor-pointer"
                          title="Copy Permanent Image URL"
                        >
                          {copiedId === item.mediaId ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => initiateSingleDelete(item)}
                        className="p-1.5 rounded-lg text-zinc-500 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                        title="Delete Image"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: WEBSITE SECTIONS MANAGER */}
      {activeTab === 'sections' && (
        <MediaSectionsManager
          slots={slots}
          allAssets={allAssetsForPicker}
          onOpenUploadForSlot={(slotKey) => openUploadModal(slotKey)}
          onReplaceAsset={(asset) => setReplaceTarget(asset)}
          onRefreshAll={handleRefreshAfterMutation}
        />
      )}

      {/* TAB 3: RECENTLY UPLOADED & MODIFIED */}
      {activeTab === 'recent' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recently Uploaded */}
          <div className="bg-[#0D0D0E] border border-white/10 rounded-2xl p-5 space-y-4">
            <h2 className="text-sm font-extrabold text-white flex items-center gap-2">
              <Upload className="w-4 h-4 text-[#E50914]" /> Recently Uploaded Images
            </h2>
            <div className="space-y-2.5">
              {(stats?.recentlyUploaded || []).length === 0 ? (
                <p className="text-xs text-zinc-500">No uploads yet.</p>
              ) : (
                (stats?.recentlyUploaded || []).map((item) => (
                  <div
                    key={item.mediaId}
                    className="flex items-center gap-3 p-2.5 rounded-xl bg-[#141418] border border-white/5 hover:border-white/15 transition-colors"
                  >
                    <img
                      src={item.thumbnailUrl || item.url}
                      alt={item.title}
                      className="w-16 h-11 rounded-lg object-cover border border-white/10 shrink-0 cursor-pointer"
                      onClick={() => setDetailTarget(item)}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-white truncate">{item.title}</p>
                      <p className="text-[10px] text-zinc-400">
                        {item.category} • {formatBytes(item.bytes)} •{' '}
                        {new Date(item.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setEditTarget(item)}
                      className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-[11px] font-semibold text-zinc-200 cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Recently Modified */}
          <div className="bg-[#0D0D0E] border border-white/10 rounded-2xl p-5 space-y-4">
            <h2 className="text-sm font-extrabold text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-400" /> Recently Modified Images
            </h2>
            <div className="space-y-2.5">
              {(stats?.recentlyModified || []).length === 0 ? (
                <p className="text-xs text-zinc-500">No recent modifications.</p>
              ) : (
                (stats?.recentlyModified || []).map((item) => (
                  <div
                    key={item.mediaId}
                    className="flex items-center gap-3 p-2.5 rounded-xl bg-[#141418] border border-white/5 hover:border-white/15 transition-colors"
                  >
                    <img
                      src={item.thumbnailUrl || item.url}
                      alt={item.title}
                      className="w-16 h-11 rounded-lg object-cover border border-white/10 shrink-0 cursor-pointer"
                      onClick={() => setDetailTarget(item)}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-white truncate">{item.title}</p>
                      <p className="text-[10px] text-zinc-400">
                        v{item.version} • Updated {new Date(item.updatedAt).toLocaleString()}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setReplaceTarget(item)}
                      className="px-2.5 py-1 rounded-lg bg-[#E50914]/15 hover:bg-[#E50914] text-[11px] font-semibold text-red-300 hover:text-white transition-colors cursor-pointer"
                    >
                      Replace
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODALS */}
      <MediaUploadModal
        isOpen={isUploadOpen}
        onClose={() => {
          setIsUploadOpen(false);
          setUploadDefaultSlotKey(undefined);
        }}
        categories={categories.length ? categories : ['Training Gallery']}
        slots={slots}
        defaultSlotKey={uploadDefaultSlotKey}
        onUploaded={async (_uploaded, msg) => {
          await handleRefreshAfterMutation(msg);
        }}
      />

      <MediaReplaceModal
        asset={replaceTarget}
        onClose={() => setReplaceTarget(null)}
        onReplaced={async (_updated, msg) => {
          await handleRefreshAfterMutation(msg);
        }}
      />

      <MediaEditModal
        asset={editTarget}
        categories={categories.length ? categories : ['Training Gallery']}
        slots={slots}
        onClose={() => setEditTarget(null)}
        onSaved={async (_updated, msg) => {
          await handleRefreshAfterMutation(msg);
        }}
      />

      <MediaDetailModal
        asset={detailTarget}
        onClose={() => setDetailTarget(null)}
        onEdit={(asset) => setEditTarget(asset)}
        onReplace={(asset) => setReplaceTarget(asset)}
      />

      <MediaDeleteWarningModal
        isOpen={!!deletePrompt}
        title={deletePrompt?.title || 'Delete Image'}
        message={deletePrompt?.message || ''}
        warningSlots={deletePrompt?.warningSlots}
        deleting={deleting}
        onClose={() => setDeletePrompt(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};
