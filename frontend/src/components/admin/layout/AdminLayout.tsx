import React, { useState, useEffect } from 'react';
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
  Search,
  ExternalLink,
  BookOpen,
  Sliders,
  FileText,
  UserCheck,
  Clock,
  AlertTriangle,
  CheckCircle2,
  ClipboardList,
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
    allowedRoles?: AdminRole[];
  }[];
}

export const AdminLayout: React.FC = () => {
  const { user, isAuthenticated, logout } = useAdminAuth();
  const { resetToDefaultData } = useAdminCMS();
  const location = useLocation();
  const navigate = useNavigate();

  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showQuickAdd, setShowQuickAdd] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Enforce noindex on all private admin dashboard pages
  useEffect(() => {
    let robotsMeta = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.name = 'robots';
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.content = 'noindex, nofollow';

    return () => {
      if (robotsMeta) {
        robotsMeta.content = 'index, follow';
      }
    };
  }, []);

  if (!isAuthenticated || !user) {
    return <Navigate to="/admin/login" state={{ from: location.pathname }} replace />;
  }

  const isSuperAdmin = user.role === 'Super Admin';
  const canEditContent = user.role === 'Super Admin' || user.role === 'Content Editor';

  const allNavGroups: NavGroup[] = [
    {
      title: 'Main Dashboard',
      items: [
        { label: 'Overview', path: '/admin/dashboard', icon: LayoutDashboard },
        { label: 'Admission Applications', path: '/admin/admissions', icon: ClipboardList, badge: 'Admissions' },
        { label: 'Applications & Members', path: '/admin/members', icon: UserCheck },
        { label: 'Contact Requests', path: '/admin/contacts', icon: HelpCircle },
        { label: 'Announcements', path: '/admin/announcements', icon: Megaphone, badge: 'Alerts' },
        { label: 'Events & Tournaments', path: '/admin/events', icon: Calendar },
        {
          label: 'Media Library',
          path: '/admin/media',
          icon: Image,
          allowedRoles: ['Super Admin', 'Content Editor'],
        },
      ],
    },
    {
      title: 'Academy Content',
      items: [
        {
          label: 'Training Programs',
          path: '/admin/programs',
          icon: GraduationCap,
          allowedRoles: ['Super Admin', 'Content Editor'],
        },
        {
          label: 'Achievements & Honors',
          path: '/admin/achievements',
          icon: Award,
          allowedRoles: ['Super Admin', 'Content Editor'],
        },
        {
          label: 'Student Stories',
          path: '/admin/stories',
          icon: BookOpen,
          allowedRoles: ['Super Admin', 'Content Editor'],
        },
        {
          label: 'Instructor Profiles',
          path: '/admin/instructors',
          icon: Users,
          allowedRoles: ['Super Admin', 'Content Editor'],
        },
      ],
    },
    {
      title: 'Dojo & Support',
      items: [
        {
          label: 'Academy Locations',
          path: '/admin/locations',
          icon: MapPin,
          allowedRoles: ['Super Admin', 'Content Editor'],
        },
        {
          label: 'FAQs Management',
          path: '/admin/faqs',
          icon: HelpCircle,
          allowedRoles: ['Super Admin', 'Content Editor'],
        },
      ],
    },
    {
      title: 'Site Customization',
      items: [
        {
          label: 'Hero Banners',
          path: '/admin/hero-banners',
          icon: Sliders,
          allowedRoles: ['Super Admin', 'Content Editor'],
        },
        {
          label: 'Homepage Sections',
          path: '/admin/homepage-sections',
          icon: FileText,
          allowedRoles: ['Super Admin', 'Content Editor'],
        },
        {
          label: 'Navigation & Footer',
          path: '/admin/navigation',
          icon: Settings,
          allowedRoles: ['Super Admin', 'Content Editor'],
        },
        {
          label: 'SEO & Analytics',
          path: '/admin/seo',
          icon: Search,
          allowedRoles: ['Super Admin', 'Content Editor'],
        },
        { label: 'Activity Logs', path: '/admin/logs', icon: Clock, badge: 'Audit' },
        { label: isSuperAdmin ? 'Profile & Team Roles' : 'My Account Profile', path: '/admin/roles', icon: ShieldCheck },
      ],
    },
  ];

  const navGroups = allNavGroups
    .map((group) => ({
      ...group,
      items: group.items.filter(
        (item) => !item.allowedRoles || item.allowedRoles.includes(user.role)
      ),
    }))
    .filter((group) => group.items.length > 0);

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login', { replace: true });
  };

  const handleConfirmResetData = () => {
    resetToDefaultData();
    setShowResetConfirm(false);
    setToastMessage('Local CMS preview cache reset to defaults.');
    setTimeout(() => setToastMessage(null), 4000);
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

          <Link
            to="/"
            className="hidden md:inline-flex items-center gap-1.5 ml-4 px-2.5 py-1 text-xs font-semibold rounded-lg bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 border border-white/10 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" /> View Public Site
          </Link>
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
                {canEditContent && (
                  <>
                    <Link to="/admin/media" className="block px-4 py-2 hover:bg-white/5 text-zinc-300 hover:text-white">
                      + Upload Media
                    </Link>
                    <Link to="/admin/programs" className="block px-4 py-2 hover:bg-white/5 text-zinc-300 hover:text-white">
                      + Training Program
                    </Link>
                    <Link to="/admin/stories" className="block px-4 py-2 hover:bg-white/5 text-zinc-300 hover:text-white">
                      + Student Story
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Verified Role Badge (server-issued, read-only) */}
          <div className="hidden lg:flex items-center gap-2 px-2.5 py-1 bg-white/5 border border-white/10 rounded-lg text-xs text-zinc-300">
            <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-xs text-white font-medium">{user.role}</span>
          </div>

          {/* Reset Button (Super Admin only) */}
          {isSuperAdmin && (
            <button
              onClick={() => setShowResetConfirm(true)}
              title="Reset Local Preview Cache"
              className="p-2 text-zinc-400 hover:text-amber-400 hover:bg-amber-400/10 rounded-lg transition-colors border border-transparent hover:border-amber-400/20"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}

          {/* User Profile */}
          <div className="flex items-center gap-2 pl-3 border-l border-white/10">
            <Link to="/admin/roles" className="flex items-center gap-2 hover:opacity-80 transition-opacity" title="Manage Account Profile">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-8 h-8 rounded-full object-cover border border-white/20"
              />
              <div className="hidden xl:block text-left">
                <span className="text-xs font-bold text-white block leading-tight">{user.name}</span>
                <span className="text-[10px] text-red-400 font-medium block">{user.role}</span>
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

      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-3 bg-[#141416] border border-emerald-500/30 rounded-xl shadow-2xl text-xs text-emerald-400 flex items-center gap-2 font-semibold">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toastMessage}</span>
        </div>
      )}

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
                <p className="font-semibold text-zinc-400">FSKAI Private CMS</p>
                <p className="text-[10px] text-zinc-600 mt-0.5">Authorized Session Active</p>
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

      {/* Inline Reset Confirmation Modal */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#0D0D0E] border border-amber-500/30 rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-amber-400">
              <AlertTriangle className="w-6 h-6" />
              <h3 className="text-base font-bold text-white">Reset CMS Preview Defaults?</h3>
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed">
              This resets local browser CMS cache state back to initial defaults. Saved database records will re-sync on reload.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-bold rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmResetData}
                className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-xl"
              >
                Reset Cache
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
