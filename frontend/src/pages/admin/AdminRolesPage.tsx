import React from 'react';
import { ShieldCheck, UserCheck, Clock, CheckCircle2, XCircle } from 'lucide-react';
import { useAdminCMS } from '../../contexts/AdminCMSContext';
import { useAdminAuth } from '../../contexts/AdminAuthContext';
import { AdminRole } from '../../types/admin';

export const AdminRolesPage: React.FC = () => {
  const { auditLogs } = useAdminCMS();
  const { user, switchRole } = useAdminAuth();

  const permissionsMatrix: { module: string; superAdmin: boolean; editor: boolean; eventManager: boolean }[] = [
    { module: 'Dashboard Overview', superAdmin: true, editor: true, eventManager: true },
    { module: 'Announcements & Alerts', superAdmin: true, editor: true, eventManager: false },
    { module: 'Events & Tournament Management', superAdmin: true, editor: true, eventManager: true },
    { module: 'Media Library & Gallery', superAdmin: true, editor: true, eventManager: true },
    { module: 'Training Programs & Curriculums', superAdmin: true, editor: true, eventManager: false },
    { module: 'Achievements & Hall of Fame', superAdmin: true, editor: true, eventManager: false },
    { module: 'Student Stories & Testimonials', superAdmin: true, editor: true, eventManager: false },
    { module: 'Instructor Profiles', superAdmin: true, editor: false, eventManager: false },
    { module: 'Academy Locations', superAdmin: true, editor: false, eventManager: false },
    { module: 'Site Customization & SEO', superAdmin: true, editor: false, eventManager: false },
  ];

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
          <ShieldCheck className="w-6 h-6 text-[#E50914]" /> Role-Based Access Control & Audit Logs
        </h1>
        <p className="text-xs text-zinc-400 mt-1">
          Review administrative access privileges, role hierarchy, and active CMS operation logs.
        </p>
      </div>

      {/* Active User Session Card */}
      <div className="p-6 bg-[#0D0D0E] border border-white/10 rounded-2xl shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img src={user?.avatar} alt={user?.name} className="w-12 h-12 rounded-full object-cover border border-white/20" />
          <div>
            <h3 className="text-base font-bold text-white">{user?.name}</h3>
            <span className="text-xs text-red-400 font-semibold">{user?.email}</span>
            <p className="text-[11px] text-zinc-400 mt-0.5">Dojo: {user?.dojoBranch}</p>
          </div>
        </div>

        <div className="space-y-1">
          <span className="text-xs font-semibold text-zinc-400 block uppercase">Test Role Switcher</span>
          <div className="flex items-center gap-2">
            {(['Super Admin', 'Content Editor', 'Event Manager'] as AdminRole[]).map((r) => (
              <button
                key={r}
                onClick={() => switchRole(r)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  user?.role === r
                    ? 'bg-[#E50914] text-white shadow-md shadow-red-600/20'
                    : 'bg-[#141416] text-zinc-400 hover:text-white border border-white/5'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Permission Matrix Table */}
      <div className="p-6 bg-[#0D0D0E] border border-white/10 rounded-2xl shadow-xl space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <UserCheck className="w-4 h-4 text-emerald-400" /> Module Access Permissions Matrix
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-[#141416] text-zinc-400 uppercase font-semibold">
                <th className="p-3">CMS Module</th>
                <th className="p-3 text-center">Super Admin</th>
                <th className="p-3 text-center">Content Editor</th>
                <th className="p-3 text-center">Event Manager</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-zinc-300">
              {permissionsMatrix.map((row, idx) => (
                <tr key={idx} className="hover:bg-white/[0.02]">
                  <td className="p-3 font-semibold text-white">{row.module}</td>
                  <td className="p-3 text-center">
                    {row.superAdmin ? <CheckCircle2 className="w-4 h-4 text-emerald-400 mx-auto" /> : <XCircle className="w-4 h-4 text-zinc-600 mx-auto" />}
                  </td>
                  <td className="p-3 text-center">
                    {row.editor ? <CheckCircle2 className="w-4 h-4 text-emerald-400 mx-auto" /> : <XCircle className="w-4 h-4 text-zinc-600 mx-auto" />}
                  </td>
                  <td className="p-3 text-center">
                    {row.eventManager ? <CheckCircle2 className="w-4 h-4 text-emerald-400 mx-auto" /> : <XCircle className="w-4 h-4 text-zinc-600 mx-auto" />}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Complete Audit Log Feed */}
      <div className="p-6 bg-[#0D0D0E] border border-white/10 rounded-2xl shadow-xl space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Clock className="w-4 h-4 text-red-500" /> System Audit Log
        </h3>

        <div className="divide-y divide-white/5 space-y-3 text-xs">
          {auditLogs.map((log) => (
            <div key={log.id} className="pt-3 first:pt-0 flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold text-white">
                  <span className="text-[#E50914]">[{log.action}]</span> {log.targetTitle}
                </p>
                <p className="text-zinc-400 text-[11px] mt-0.5">
                  Module: <strong className="text-zinc-200">{log.module}</strong> by{' '}
                  <strong className="text-zinc-200">{log.userName}</strong> ({log.userRole})
                </p>
              </div>
              <span className="text-zinc-500 font-mono text-[11px]">{log.timestamp}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
