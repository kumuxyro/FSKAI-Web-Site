import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Megaphone,
  Image,
  GraduationCap,
  Award,
  Users,
  Plus,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle,
  FileEdit,
  Clock,
  Sparkles,
  Zap,
  HelpCircle,
  RefreshCw,
  UserCheck,
} from 'lucide-react';
import { useAdminAuth } from '../../contexts/AdminAuthContext';
import { StatCard } from '../../components/admin/common/StatCard';
import { getDashboardStatsApi, createAnnouncementApi } from '../../services/api';

export const AdminDashboardOverview: React.FC = () => {
  const { user } = useAdminAuth();

  const [statsData, setStatsData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const [quickTitle, setQuickTitle] = useState('');
  const [quickContent, setQuickContent] = useState('');
  const [quickSuccess, setQuickSuccess] = useState(false);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const res = await getDashboardStatsApi();
      setStatsData(res);
    } catch (err) {
      console.error('Failed to load dashboard stats:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleQuickDraft = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickTitle.trim()) return;
    try {
      await createAnnouncementApi({
        title: quickTitle,
        content: quickContent,
        category: 'General',
        priority: 'medium',
        status: 'draft',
      });
      setQuickTitle('');
      setQuickContent('');
      setQuickSuccess(true);
      setTimeout(() => setQuickSuccess(false), 3000);
      fetchStats();
    } catch (err: any) {
      alert(err.message || 'Failed to save quick draft.');
    }
  };

  const stats = statsData?.stats || {
    admissions: { total: 0, new: 0, approved: 0 },
    members: { total: 0, pending: 0, approved: 0 },
    events: { total: 0, upcoming: 0 },
    gallery: { total: 0 },
    announcements: { total: 0, published: 0 },
    contacts: { total: 0, new: 0 },
  };
  const admissionsStats = stats.admissions || { total: 0, new: 0, approved: 0 };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Welcome Banner */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-[#141417] via-[#0F0F12] to-[#18181C] border border-white/10 rounded-2xl shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#E50914]/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[#E50914]/20 text-red-400 border border-[#E50914]/30">
            <Sparkles className="w-3.5 h-3.5" /> FSKAI CMS Workspace
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-wide">
            Oss, {user?.name || 'Hanshi'}!
          </h1>
          <p className="text-sm text-zinc-400 max-w-xl">
            Welcome to the Funakoshi Shotokan Karate Association International Control Panel. Manage admission applications, tournaments, media items, and announcements.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 relative z-10">
          <Link
            to="/admin/admissions"
            className="px-4 py-2.5 rounded-xl text-xs font-bold bg-[#E50914] hover:bg-red-500 text-white shadow-lg shadow-red-600/30 flex items-center gap-2 transition-all"
          >
            <UserCheck className="w-4 h-4" /> Admission Applications ({admissionsStats.new} New)
          </Link>
          <Link
            to="/admin/events"
            className="px-4 py-2.5 rounded-xl text-xs font-bold bg-zinc-800 hover:bg-zinc-700 text-white border border-white/10 flex items-center gap-2 transition-all"
          >
            <Calendar className="w-4 h-4" /> Events & Tournaments
          </Link>
        </div>
      </div>

      {/* Analytics Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard
          title="New Admission Apps"
          value={admissionsStats.new}
          change={`${admissionsStats.total} Total Admissions`}
          isPositive={true}
          icon={Users}
          badge="Action Needed"
          color="red"
        />
        <StatCard
          title="Upcoming Events"
          value={stats.events.upcoming}
          change={`${stats.events.total} Total Events`}
          isPositive={true}
          icon={Calendar}
          badge="Tournaments"
          color="emerald"
        />
        <StatCard
          title="New Contact Requests"
          value={stats.contacts.new}
          change={`${stats.contacts.total} Inquiries`}
          isPositive={true}
          icon={HelpCircle}
          badge="Messages"
          color="purple"
        />
        <StatCard
          title="Active Alerts"
          value={stats.announcements.published}
          change={`${stats.announcements.total} Total Posted`}
          isPositive={true}
          icon={Megaphone}
          badge="Published"
          color="amber"
        />
      </div>

      {/* Main Grid: Recent Submissions + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns */}
        <div className="lg:col-span-2 space-y-6">
          {/* Pending Membership Applications Panel */}
          <div className="p-6 bg-[#0D0D0E] border border-white/10 rounded-2xl shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-red-500" /> Recent Membership Applications
                </h3>
                <p className="text-xs text-zinc-400">Latest student registrations and trial requests</p>
              </div>
              <Link
                to="/admin/members"
                className="text-xs font-semibold text-red-400 hover:text-red-300 flex items-center gap-1"
              >
                View All <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {loading ? (
              <div className="p-8 text-center text-xs text-zinc-500 flex items-center justify-center gap-2">
                <RefreshCw className="w-4 h-4 animate-spin text-red-500" /> Loading applications...
              </div>
            ) : statsData?.recentApplications?.length === 0 ? (
              <p className="text-xs text-zinc-500 p-4 text-center">No recent applications found.</p>
            ) : (
              <div className="divide-y divide-white/5 space-y-3">
                {statsData?.recentApplications?.slice(0, 5).map((app: any) => (
                  <div key={app.id} className="pt-3 first:pt-0 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold text-white">{app.fullName}</p>
                      <p className="text-zinc-400 text-[11px]">
                        {app.program} • <span className="text-red-400 font-semibold">{app.preferredBranch}</span>
                      </p>
                    </div>
                    <div className="text-right">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          app.status === 'pending'
                            ? 'bg-amber-500/20 text-amber-400'
                            : 'bg-emerald-500/20 text-emerald-400'
                        }`}
                      >
                        {app.status?.toUpperCase()}
                      </span>
                      <p className="text-[10px] text-zinc-500 mt-1">{app.phone}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Management Navigation Grid */}
          <div className="p-6 bg-[#0D0D0E] border border-white/10 rounded-2xl shadow-xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" /> Management Portals
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <Link
                to="/admin/members"
                className="p-4 bg-[#141416] hover:bg-[#1A1A1E] border border-white/10 rounded-xl text-center space-y-2 transition-all group"
              >
                <Users className="w-6 h-6 text-red-500 mx-auto group-hover:scale-110 transition-transform" />
                <span className="text-xs font-bold text-zinc-200 block">Members</span>
                <span className="text-[10px] text-zinc-500 block">{stats.members.total} Records</span>
              </Link>

              <Link
                to="/admin/events"
                className="p-4 bg-[#141416] hover:bg-[#1A1A1E] border border-white/10 rounded-xl text-center space-y-2 transition-all group"
              >
                <Calendar className="w-6 h-6 text-emerald-400 mx-auto group-hover:scale-110 transition-transform" />
                <span className="text-xs font-bold text-zinc-200 block">Events</span>
                <span className="text-[10px] text-zinc-500 block">{stats.events.total} Events</span>
              </Link>

              <Link
                to="/admin/media"
                className="p-4 bg-[#141416] hover:bg-[#1A1A1E] border border-white/10 rounded-xl text-center space-y-2 transition-all group"
              >
                <Image className="w-6 h-6 text-purple-400 mx-auto group-hover:scale-110 transition-transform" />
                <span className="text-xs font-bold text-zinc-200 block">Gallery</span>
                <span className="text-[10px] text-zinc-500 block">{stats.gallery.total} Photos</span>
              </Link>

              <Link
                to="/admin/contacts"
                className="p-4 bg-[#141416] hover:bg-[#1A1A1E] border border-white/10 rounded-xl text-center space-y-2 transition-all group"
              >
                <HelpCircle className="w-6 h-6 text-blue-400 mx-auto group-hover:scale-110 transition-transform" />
                <span className="text-xs font-bold text-zinc-200 block">Contacts</span>
                <span className="text-[10px] text-zinc-500 block">{stats.contacts.total} Messages</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Right 1 Column */}
        <div className="space-y-6">
          {/* Quick Draft Form */}
          <div className="p-6 bg-[#0D0D0E] border border-white/10 rounded-2xl shadow-xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <FileEdit className="w-4 h-4 text-emerald-400" /> Quick Announcement Draft
            </h3>
            <p className="text-xs text-zinc-400">Draft an announcement to review and publish on the main site.</p>

            <form onSubmit={handleQuickDraft} className="space-y-3">
              <div>
                <input
                  type="text"
                  required
                  value={quickTitle}
                  onChange={(e) => setQuickTitle(e.target.value)}
                  placeholder="Draft Title..."
                  className="w-full px-3.5 py-2 bg-[#141416] border border-white/10 rounded-lg text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914]"
                />
              </div>

              <div>
                <textarea
                  rows={3}
                  value={quickContent}
                  onChange={(e) => setQuickContent(e.target.value)}
                  placeholder="Brief message content..."
                  className="w-full p-3 bg-[#141416] border border-white/10 rounded-lg text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914] resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-white font-semibold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" /> Save as Draft
              </button>

              {quickSuccess && (
                <p className="text-xs text-emerald-400 font-medium text-center flex items-center justify-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5" /> Saved to Announcements!
                </p>
              )}
            </form>
          </div>

          {/* Backend Status */}
          <div className="p-6 bg-[#0D0D0E] border border-white/10 rounded-2xl shadow-xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Database & Storage Status
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-2.5 bg-white/5 rounded-xl">
                <span className="text-zinc-300 font-medium">JSON File Storage</span>
                <span className="text-emerald-400 font-bold">backend/data/*.json</span>
              </div>
              <div className="flex items-center justify-between p-2.5 bg-white/5 rounded-xl">
                <span className="text-zinc-300 font-medium">REST API Service</span>
                <span className="text-emerald-400 font-bold">Express v4 /api</span>
              </div>
              <div className="flex items-center justify-between p-2.5 bg-white/5 rounded-xl">
                <span className="text-zinc-300 font-medium">Image Upload Storage</span>
                <span className="text-emerald-400 font-bold">public/uploads</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
