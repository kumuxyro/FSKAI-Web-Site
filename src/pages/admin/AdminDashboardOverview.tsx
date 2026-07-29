import React, { useState } from 'react';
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
} from 'lucide-react';
import { useAdminCMS } from '../../contexts/AdminCMSContext';
import { useAdminAuth } from '../../contexts/AdminAuthContext';
import { StatCard } from '../../components/admin/common/StatCard';

export const AdminDashboardOverview: React.FC = () => {
  const {
    events,
    announcements,
    media,
    programs,
    stories,
    instructors,
    auditLogs,
    addAnnouncement,
  } = useAdminCMS();
  const { user } = useAdminAuth();

  const [quickTitle, setQuickTitle] = useState('');
  const [quickContent, setQuickContent] = useState('');
  const [quickSuccess, setQuickSuccess] = useState(false);

  // Compute metrics
  const totalEvents = events.length;
  const totalRegistrations = events.reduce((sum, e) => sum + e.registeredCount, 0);
  const totalMedia = media.length;
  const publishedAnnouncements = announcements.filter((a) => a.status === 'published').length;

  const handleQuickDraft = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickTitle.trim()) return;
    addAnnouncement({
      title: quickTitle,
      content: quickContent,
      type: 'general',
      priority: 'normal',
      status: 'draft',
    });
    setQuickTitle('');
    setQuickContent('');
    setQuickSuccess(true);
    setTimeout(() => setQuickSuccess(false), 3000);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Welcome Banner */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-[#141417] via-[#0F0F12] to-[#18181C] border border-white/10 rounded-2xl shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#E50914]/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[#E50914]/20 text-red-400 border border-[#E50914]/30">
            <Sparkles className="w-3.5 h-3.5" /> FSKAI CMS Active Workspace
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-wide">
            Oss, {user?.name}!
          </h1>
          <p className="text-sm text-zinc-400 max-w-xl">
            Welcome to the Funakoshi Shotokan Karate Association International Admin Control Center.
            Manage all website assets, tournaments, dojo locations, and student achievements in real time.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 relative z-10">
          <Link
            to="/admin/events"
            className="px-4 py-2.5 rounded-xl text-xs font-bold bg-[#E50914] hover:bg-red-500 text-white shadow-lg shadow-red-600/30 flex items-center gap-2 transition-all"
          >
            <Plus className="w-4 h-4" /> Manage Events
          </Link>
          <Link
            to="/admin/announcements"
            className="px-4 py-2.5 rounded-xl text-xs font-bold bg-zinc-800 hover:bg-zinc-700 text-white border border-white/10 flex items-center gap-2 transition-all"
          >
            <Megaphone className="w-4 h-4" /> Post Alert
          </Link>
        </div>
      </div>

      {/* Analytics Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard
          title="Active Events"
          value={totalEvents}
          change="+18% this month"
          isPositive={true}
          icon={Calendar}
          badge="Live"
          color="red"
        />
        <StatCard
          title="Event Registrations"
          value={totalRegistrations}
          change="+42 new participants"
          isPositive={true}
          icon={Users}
          badge="Registered"
          color="emerald"
        />
        <StatCard
          title="Media Library Assets"
          value={totalMedia}
          change="HD Photos & Videos"
          isPositive={true}
          icon={Image}
          badge="Gallery"
          color="purple"
        />
        <StatCard
          title="Published Alerts"
          value={publishedAnnouncements}
          change="Sitewide Banners"
          isPositive={true}
          icon={Megaphone}
          badge="Active"
          color="amber"
        />
      </div>

      {/* Main Grid: Quick Actions, Status Breakdown & Recent Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns */}
        <div className="lg:col-span-2 space-y-6">
          {/* Recent Audit Logs Feed */}
          <div className="p-6 bg-[#0D0D0E] border border-white/10 rounded-2xl shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Clock className="w-4 h-4 text-red-500" /> Recent Content Activity Log
                </h3>
                <p className="text-xs text-zinc-400">Track changes, publishing events, and system updates</p>
              </div>
              <Link
                to="/admin/roles"
                className="text-xs font-semibold text-red-400 hover:text-red-300 flex items-center gap-1"
              >
                View Audit Trail <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="divide-y divide-white/5 space-y-3">
              {auditLogs.slice(0, 5).map((log) => (
                <div key={log.id} className="pt-3 first:pt-0 flex items-start justify-between gap-4 text-xs">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-white/5 text-red-400 mt-0.5">
                      <FileEdit className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">
                        <span className="text-red-400">[{log.action}]</span> {log.targetTitle}
                      </p>
                      <p className="text-zinc-400 text-[11px]">
                        Module: <strong className="text-zinc-200">{log.module}</strong> by{' '}
                        <strong className="text-zinc-200">{log.userName}</strong> ({log.userRole})
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] text-zinc-500 shrink-0 font-mono">{log.timestamp}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Core Modules Quick Launch Grid */}
          <div className="p-6 bg-[#0D0D0E] border border-white/10 rounded-2xl shadow-xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" /> Quick Management Portals
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <Link
                to="/admin/programs"
                className="p-4 bg-[#141416] hover:bg-[#1A1A1E] border border-white/10 rounded-xl text-center space-y-2 transition-all group"
              >
                <GraduationCap className="w-6 h-6 text-red-500 mx-auto group-hover:scale-110 transition-transform" />
                <span className="text-xs font-bold text-zinc-200 block">Programs</span>
                <span className="text-[10px] text-zinc-500 block">{programs.length} Active</span>
              </Link>

              <Link
                to="/admin/achievements"
                className="p-4 bg-[#141416] hover:bg-[#1A1A1E] border border-white/10 rounded-xl text-center space-y-2 transition-all group"
              >
                <Award className="w-6 h-6 text-amber-400 mx-auto group-hover:scale-110 transition-transform" />
                <span className="text-xs font-bold text-zinc-200 block">Achievements</span>
                <span className="text-[10px] text-zinc-500 block">Global Titles</span>
              </Link>

              <Link
                to="/admin/stories"
                className="p-4 bg-[#141416] hover:bg-[#1A1A1E] border border-white/10 rounded-xl text-center space-y-2 transition-all group"
              >
                <Users className="w-6 h-6 text-emerald-400 mx-auto group-hover:scale-110 transition-transform" />
                <span className="text-xs font-bold text-zinc-200 block">Stories</span>
                <span className="text-[10px] text-zinc-500 block">{stories.length} Testimonials</span>
              </Link>

              <Link
                to="/admin/instructors"
                className="p-4 bg-[#141416] hover:bg-[#1A1A1E] border border-white/10 rounded-xl text-center space-y-2 transition-all group"
              >
                <ShieldCheck className="w-6 h-6 text-blue-400 mx-auto group-hover:scale-110 transition-transform" />
                <span className="text-xs font-bold text-zinc-200 block">Instructors</span>
                <span className="text-[10px] text-zinc-500 block">{instructors.length} Faculty</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Right 1 Column: Quick Draft & System Status */}
        <div className="space-y-6">
          {/* Quick Draft Form */}
          <div className="p-6 bg-[#0D0D0E] border border-white/10 rounded-2xl shadow-xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <FileEdit className="w-4 h-4 text-emerald-400" /> Create Quick Draft
            </h3>
            <p className="text-xs text-zinc-400">Draft an announcement or alert to edit and publish later.</p>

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
                  <CheckCircle className="w-3.5 h-3.5" /> Saved to Announcements Drafts!
                </p>
              )}
            </form>
          </div>

          {/* System Health */}
          <div className="p-6 bg-[#0D0D0E] border border-white/10 rounded-2xl shadow-xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> System Integrity
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-2.5 bg-white/5 rounded-xl">
                <span className="text-zinc-300 font-medium">CMS Database Cache</span>
                <span className="text-emerald-400 font-bold">100% Operational</span>
              </div>
              <div className="flex items-center justify-between p-2.5 bg-white/5 rounded-xl">
                <span className="text-zinc-300 font-medium">Local Storage Sync</span>
                <span className="text-emerald-400 font-bold">Synchronized</span>
              </div>
              <div className="flex items-center justify-between p-2.5 bg-white/5 rounded-xl">
                <span className="text-zinc-300 font-medium">Media Asset CDN</span>
                <span className="text-emerald-400 font-bold">Active</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
