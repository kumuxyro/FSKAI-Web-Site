import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate, Navigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Megaphone,
  Calendar,
  Image,
  Award,
  GraduationCap,
  Users,
  MapPin,
  HelpCircle,
  Settings,
  ShieldCheck,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu,
  Plus,
  RotateCcw,
  Bell,
  Search,
  ExternalLink,
  BookOpen,
  Sliders,
  FileText,
  UserCheck,
  Clock,
} from 'lucide-react';
import { useAdminAuth } from '../../../contexts/AdminAuthContext';
import { useAdminCMS } from '../../../contexts/AdminCMSContext';
import { AdminRole } from '../../../types/admin';

interface NavGroup {
  title: string;
  items: {
    label: string;
    path: string;
    icon: React.ElementType;
    badge?: string;
  }[];
}

export const AdminLayout: React.FC = () => {
  const { user, isAuthenticated, logout, switchRole } = useAdminAuth();
  const { resetToDefaultData } = useAdminCMS();
  const location = useLocation();
  const navigate = useNavigate();

  if (!isAuthenticated || !user) {
    return <Navigate to="/admin/login" replace />;
  }

  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [showQuickAdd, setShowQuickAdd] = useState(false);

  const navGroups: NavGroup[] = [
    {
      title: 'Main Dashboard',
      items: [
        { label: 'Overview', path: '/admin/dashboard', icon: LayoutDashboard },
        { label: 'Applications & Members', path: '/admin/members', icon: UserCheck, badge: 'New' },
        { label: 'Contact Requests', path: '/admin/contacts', icon: HelpCircle },
        { label: 'Announcements', path: '/admin/announcements', icon: Megaphone, badge: 'Alerts' },
        { label: 'Events & Tournaments', path: '/admin/events', icon: Calendar },
        { label: 'Media Library', path: '/admin/media', icon: Image },
      ],
    },
    {
      title: 'Academy Content',
      items: [
        { label: 'Training Programs', path: '/admin/programs', icon: GraduationCap },
        { label: 'Achievements & Honors', path: '/admin/achievements', icon: Award },
        { label: 'Student Stories', path: '/admin/stories', icon: BookOpen },
        { label: 'Instructor Profiles', path: '/admin/instructors', icon: Users },
      ],
    },
    {
      title: 'Dojo & Support',
      items: [
        { label: 'Academy Locations', path: '/admin/locations', icon: MapPin },
        { label: 'FAQs Management', path: '/admin/faqs', icon: HelpCircle },
      ],
    },
    {
      title: 'Site Customization',
      items: [
        { label: 'Hero Banners', path: '/admin/hero-banners', icon: Sliders },
        { label: 'Homepage Sections', path: '/admin/homepage-sections', icon: FileText },
        { label: 'Navigation & Footer', path: '/admin/navigation', icon: Settings },
        { label: 'SEO & Analytics', path: '/admin/seo', icon: Search },
        { label: 'Activity Logs', path: '/admin/logs', icon: Clock, badge: 'Audit' },
        { label: 'Audit & Roles', path: '/admin/roles', icon: ShieldCheck },
      ],
    },
  ];

  const handleLogout = () => {
    logout();
    navigate('/admin/login', { replace: true });
  };

  const handleResetData = () => {
    if (window.confirm('Reset all CMS content to original default state?')) {
      resetToDefaultData();
      alert('CMS data reset successfully!');
    }
  };

  return (
    <div className="min-h-screen bg-[#070708] text-zinc-100 flex flex-col font-sans selection:bg-[#E50914] selection:text-white">
      {/* Top Header */}
      <header className="h-16 border-b border-white/10 bg-[#0A0A0C]/90 backdrop-blur-md sticky top-0 z-40 px-4 lg:px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-zinc-400 hover:text-white rounded-lg border border-white/10"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Logo Brand */}
          <Link to="/admin/dashboard" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#E50914] to-red-900 flex items-center justify-center font-black text-white text-lg shadow-lg shadow-red-600/30">
              F
            </div>
            <div className="hidden sm:block">
              <span className="text-sm font-bold text-white tracking-wider block">FSKAI CMS</span>
              <span className="text-[10px] text-zinc-400 tracking-widest uppercase block -mt-1">Control Panel</span>
            </div>
          </Link>

          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1.5 ml-4 px-2.5 py-1 text-xs font-semibold rounded-lg bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 border border-white/10 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" /> View Live Site
          </a>
        </div>

        {/* Right Header Actions */}
        <div className="flex items-center gap-3">
          {/* Quick Add Menu */}
          <div className="relative">
            <button
              onClick={() => setShowQuickAdd(!showQuickAdd)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-[#E50914] hover:bg-red-500 text-white shadow-lg shadow-red-600/20 transition-all"
            >
              <Plus className="w-4 h-4" /> <span className="hidden sm:inline">New Content</span>
            </button>

            {showQuickAdd && (
              <div
                className="absolute right-0 mt-2 w-48 bg-[#141416] border border-white/10 rounded-xl shadow-2xl py-1 text-xs z-50 animate-fadeIn"
                onClick={() => setShowQuickAdd(false)}
              >
                <Link to="/admin/announcements" className="block px-4 py-2 hover:bg-white/5 text-zinc-300 hover:text-white">
                  + Announcement
                </Link>
                <Link to="/admin/events" className="block px-4 py-2 hover:bg-white/5 text-zinc-300 hover:text-white">
                  + Event / Tournament
                </Link>
                <Link to="/admin/media" className="block px-4 py-2 hover:bg-white/5 text-zinc-300 hover:text-white">
                  + Upload Media
                </Link>
                <Link to="/admin/programs" className="block px-4 py-2 hover:bg-white/5 text-zinc-300 hover:text-white">
                  + Training Program
                </Link>
                <Link to="/admin/stories" className="block px-4 py-2 hover:bg-white/5 text-zinc-300 hover:text-white">
                  + Student Story
                </Link>
              </div>
            )}
          </div>

          {/* Role Switcher */}
          <div className="hidden lg:flex items-center gap-2 px-2.5 py-1 bg-white/5 border border-white/10 rounded-lg text-xs text-zinc-300">
            <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
            <select
              value={user?.role || 'Super Admin'}
              onChange={(e) => switchRole(e.target.value as AdminRole)}
              className="bg-transparent text-xs text-white focus:outline-none font-medium cursor-pointer"
            >
              <option value="Super Admin" className="bg-zinc-900">Super Admin</option>
              <option value="Content Editor" className="bg-zinc-900">Content Editor</option>
              <option value="Event Manager" className="bg-zinc-900">Event Manager</option>
            </select>
          </div>

          {/* Reset Button */}
          <button
            onClick={handleResetData}
            title="Reset CMS to Initial Default Data"
            className="p-2 text-zinc-400 hover:text-amber-400 hover:bg-amber-400/10 rounded-lg transition-colors border border-transparent hover:border-amber-400/20"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Notifications Drawer */}
          <div className="relative">
            <button
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className="p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-lg relative transition-colors"
            >
              <Bell className="w-4 h-4" />
              <span className="w-2 h-2 rounded-full bg-[#E50914] absolute top-1.5 right-1.5"></span>
            </button>

            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-[#141416] border border-white/10 rounded-xl shadow-2xl p-4 text-xs z-50">
                <h4 className="font-bold text-white mb-2">System Notifications</h4>
                <div className="space-y-2">
                  <div className="p-2 bg-white/5 rounded-lg">
                    <p className="font-semibold text-zinc-200">New Registration Received</p>
                    <p className="text-[11px] text-zinc-400">Shotokan Cup 2026 reached 342 registrations.</p>
                  </div>
                  <div className="p-2 bg-white/5 rounded-lg">
                    <p className="font-semibold text-zinc-200">System Backup Completed</p>
                    <p className="text-[11px] text-zinc-400">Local Storage synchronized at 09:00 AM.</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User Profile */}
          <div className="flex items-center gap-2 pl-3 border-l border-white/10">
            <Link to="/admin/roles" className="flex items-center gap-2 hover:opacity-80 transition-opacity" title="Manage Account Profile & Team">
              <img
                src={user?.avatar}
                alt={user?.name}
                className="w-8 h-8 rounded-full object-cover border border-white/20"
              />
              <div className="hidden xl:block text-left">
                <span className="text-xs font-bold text-white block leading-tight">{user?.name}</span>
                <span className="text-[10px] text-red-400 font-medium block">{user?.role}</span>
              </div>
            </Link>
            <button
              onClick={handleLogout}
              title="Sign Out"
              className="p-2 text-zinc-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors ml-1"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Sidebar + Main Content Layout */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Desktop Collapsible Sidebar */}
        <aside
          className={`hidden lg:flex flex-col border-r border-white/10 bg-[#0B0B0D] transition-all duration-300 z-30 ${
            isCollapsed ? 'w-20' : 'w-64'
          }`}
        >
          {/* Toggle Button */}
          <div className="p-3 border-b border-white/10 flex justify-end">
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-1.5 text-zinc-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-md transition-colors"
            >
              {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          </div>

          {/* Navigation Items */}
          <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
            {navGroups.map((group, groupIdx) => (
              <div key={groupIdx} className="space-y-1">
                {!isCollapsed && (
                  <p className="px-3 text-[10px] font-extrabold uppercase text-zinc-500 tracking-wider">
                    {group.title}
                  </p>
                )}
                {group.items.map((item) => {
                  const isActive = location.pathname === item.path;
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                        isActive
                          ? 'bg-[#E50914] text-white shadow-lg shadow-red-600/20'
                          : 'text-zinc-400 hover:text-white hover:bg-white/5'
                      }`}
                      title={isCollapsed ? item.label : undefined}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      {!isCollapsed && <span className="truncate flex-1">{item.label}</span>}
                      {!isCollapsed && item.badge && (
                        <span className="px-1.5 py-0.5 text-[9px] font-bold rounded bg-red-500/20 text-red-400 uppercase">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Sidebar Footer */}
          <div className="p-4 border-t border-white/10 text-[11px] text-zinc-500">
            {!isCollapsed ? (
              <div>
                <p className="font-semibold text-zinc-400">FSKAI CMS v2.4</p>
                <p className="text-[10px] text-zinc-600 mt-0.5">Connected: Local CMS Cache</p>
              </div>
            ) : (
              <span className="text-center block text-zinc-600 font-bold">FSKAI</span>
            )}
          </div>
        </aside>

        {/* Mobile Sidebar Drawer */}
        {mobileOpen && (
          <div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm lg:hidden flex"
            onClick={() => setMobileOpen(false)}
          >
            <div
              className="w-72 bg-[#0B0B0D] h-full border-r border-white/10 p-4 space-y-6 overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <span className="font-bold text-white text-base">FSKAI Admin Navigation</span>
                <button onClick={() => setMobileOpen(false)} className="text-zinc-400 hover:text-white">
                  ✕
                </button>
              </div>

              {navGroups.map((group, idx) => (
                <div key={idx} className="space-y-1">
                  <p className="px-3 text-[10px] font-extrabold uppercase text-zinc-500 tracking-wider">
                    {group.title}
                  </p>
                  {group.items.map((item) => {
                    const isActive = location.pathname === item.path;
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                          isActive
                            ? 'bg-[#E50914] text-white'
                            : 'text-zinc-400 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-[#070708]">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
