import React, { useState, useEffect } from 'react';
import { ShieldCheck, UserCheck, Clock, CheckCircle2, XCircle, User, Save, Plus, Trash2, Check, RefreshCw, AlertCircle } from 'lucide-react';
import { useAdminCMS } from '../../contexts/AdminCMSContext';
import { useAdminAuth } from '../../contexts/AdminAuthContext';
import { AdminRole, AdminUser } from '../../types/admin';
import { getAllAdminsApi, createAdminUserApi, deleteAdminUserApi } from '../../services/api';

export const AdminRolesPage: React.FC = () => {
  const { auditLogs } = useAdminCMS();
  const { user, updateProfile } = useAdminAuth();
  const isSuperAdmin = user?.role === 'Super Admin';

  // Profile Form State
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [password, setPassword] = useState('');
  const [avatar, setAvatar] = useState(user?.avatar || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [designation, setDesignation] = useState(user?.designation || '');
  const [dojoBranch, setDojoBranch] = useState(user?.dojoBranch || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileMsg, setProfileMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Admin Accounts CRUD State (Super Admin only)
  const [adminList, setAdminList] = useState<AdminUser[]>([]);
  const [loadingAdmins, setLoadingAdmins] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [newAdmin, setNewAdmin] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Content Editor' as AdminRole,
    phone: '',
    designation: 'Content Manager',
  });
  const [creatingAdmin, setCreatingAdmin] = useState(false);
  const [adminMsg, setAdminMsg] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setEmail(user.email || '');
      setAvatar(user.avatar || '');
      setPhone(user.phone || '');
      setDesignation(user.designation || '');
      setDojoBranch(user.dojoBranch || '');
      setBio(user.bio || '');
    }
  }, [user]);

  const loadAdmins = async () => {
    if (!isSuperAdmin) return;
    setLoadingAdmins(true);
    try {
      const res = await getAllAdminsApi();
      if (res?.success && Array.isArray(res.data)) {
        setAdminList(res.data);
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Unable to load administrators');
    } finally {
      setLoadingAdmins(false);
    }
  };

  useEffect(() => {
    if (isSuperAdmin) {
      loadAdmins();
    }
  }, [isSuperAdmin]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileMsg(null);
    setErrorMsg(null);

    const res = await updateProfile({
      name,
      email,
      password: password || undefined,
      avatar,
      phone,
      designation,
      dojoBranch,
      bio,
    });

    setSavingProfile(false);
    if (res.success) {
      setProfileMsg('Changes Saved Successfully');
      setPassword('');
      setTimeout(() => setProfileMsg(null), 4000);
    } else {
      setErrorMsg(res.error || 'Failed to save profile changes');
    }
  };

  const handleCreateAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdmin.email || !newAdmin.password) return;
    setCreatingAdmin(true);
    setErrorMsg(null);
    try {
      const res = await createAdminUserApi(newAdmin);
      if (res?.success) {
        setAdminMsg('Administrator account created successfully');
        setShowAddModal(false);
        setNewAdmin({ name: '', email: '', password: '', role: 'Content Editor', phone: '', designation: '' });
        loadAdmins();
        setTimeout(() => setAdminMsg(null), 4000);
      } else {
        setErrorMsg(res?.error || 'Failed to create admin');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Error creating admin');
    } finally {
      setCreatingAdmin(false);
    }
  };

  const handleDeleteAdmin = async (id: string) => {
    setErrorMsg(null);
    try {
      const res = await deleteAdminUserApi(id);
      if (res?.success) {
        setConfirmDeleteId(null);
        setAdminMsg('Administrator removed successfully');
        loadAdmins();
        setTimeout(() => setAdminMsg(null), 4000);
      } else {
        setErrorMsg(res?.error || 'Failed to remove administrator');
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Failed to remove administrator');
    }
  };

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
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
          <ShieldCheck className="w-6 h-6 text-[#E50914]" /> Admin Settings, Profile & Team Access
        </h1>
        <p className="text-xs text-zinc-400 mt-1">
          Manage your administrator profile, configure multiple team accounts, and monitor system operation logs.
        </p>
      </div>

      {/* Global Success & Error Notifications */}
      {(profileMsg || adminMsg) && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-xs text-emerald-400 flex items-center justify-between animate-fadeIn">
          <div className="flex items-center gap-2.5 font-bold">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>{profileMsg || adminMsg}</span>
          </div>
          <span className="text-[10px] text-zinc-400">Database Synced</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-xs text-red-400 flex items-center justify-between animate-fadeIn">
          <div className="flex items-center gap-2.5 font-bold">
            <AlertCircle className="w-4 h-4 text-red-500" />
            <span>{errorMsg}</span>
          </div>
          <button onClick={() => setErrorMsg(null)} className="text-[10px] text-zinc-400 hover:text-white">Dismiss</button>
        </div>
      )}

      {/* SECTION 1: MY ACCOUNT PROFILE */}
      <div className="p-6 bg-[#0D0D0E] border border-white/10 rounded-2xl shadow-xl space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <User className="w-5 h-5 text-[#E50914]" />
            <div>
              <h2 className="text-base font-bold text-white">My Admin Account Profile</h2>
              <p className="text-xs text-zinc-400">Update your credentials and personal contact details in MongoDB.</p>
            </div>
          </div>
          <span className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-[#E50914]/20 text-red-400 border border-red-500/30">
            {user?.role}
          </span>
        </div>

        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-zinc-300">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#141416] border border-white/10 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914]"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-zinc-300">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#141416] border border-white/10 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914]"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-zinc-300">New Password (leave empty to keep current)</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter new password"
                className="w-full px-3.5 py-2.5 bg-[#141416] border border-white/10 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-zinc-300">Contact Phone</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98400 12345"
                className="w-full px-3.5 py-2.5 bg-[#141416] border border-white/10 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-zinc-300">Designation / Title</label>
              <input
                type="text"
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                placeholder="Chief Administrator"
                className="w-full px-3.5 py-2.5 bg-[#141416] border border-white/10 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-zinc-300">Dojo Branch</label>
              <input
                type="text"
                value={dojoBranch}
                onChange={(e) => setDojoBranch(e.target.value)}
                placeholder="Central Honbu Dojo, Chennai"
                className="w-full px-3.5 py-2.5 bg-[#141416] border border-white/10 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-zinc-300">Avatar Image URL</label>
            <input
              type="text"
              value={avatar}
              onChange={(e) => setAvatar(e.target.value)}
              placeholder="https://images.unsplash.com/..."
              className="w-full px-3.5 py-2.5 bg-[#141416] border border-white/10 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-zinc-300">Administrator Bio</label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={2}
              placeholder="Brief professional biography..."
              className="w-full px-3.5 py-2.5 bg-[#141416] border border-white/10 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914]"
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={savingProfile}
              className="px-5 py-2.5 bg-[#E50914] hover:bg-red-600 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-lg shadow-red-600/30 flex items-center gap-2 cursor-pointer transition-all"
            >
              <Save className="w-4 h-4" />
              {savingProfile ? 'Updating Profile...' : 'Save Profile Changes'}
            </button>
          </div>
        </form>
      </div>

      {/* SECTION 2: MULTIPLE ADMINISTRATORS MANAGEMENT (Super Admin Only) */}
      {isSuperAdmin && (
      <div className="p-6 bg-[#0D0D0E] border border-white/10 rounded-2xl shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-emerald-400" /> Multiple Administrator Accounts
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">Manage administrators, assigned roles, and access credentials.</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={loadAdmins}
              className="p-2 bg-[#141416] hover:bg-white/10 text-zinc-300 rounded-lg border border-white/10 text-xs"
              title="Refresh Admin List"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingAdmins ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={() => setShowAddModal(true)}
              className="px-3.5 py-2 bg-[#E50914] hover:bg-red-600 text-white font-bold text-xs rounded-xl shadow-lg shadow-red-600/20 flex items-center gap-1.5 transition-all"
            >
              <Plus className="w-4 h-4" /> Add New Admin
            </button>
          </div>
        </div>

        {/* Admins Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-[#141416] text-zinc-400 uppercase font-semibold">
                <th className="p-3">Administrator</th>
                <th className="p-3">Email Address</th>
                <th className="p-3">Role</th>
                <th className="p-3">Title / Branch</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-zinc-300">
              {adminList.map((adm) => (
                <tr key={adm.id} className="hover:bg-white/[0.02]">
                  <td className="p-3 font-semibold text-white flex items-center gap-2.5">
                    <img src={adm.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'} alt={adm.name} className="w-7 h-7 rounded-full object-cover border border-white/10" />
                    <span>{adm.name}</span>
                  </td>
                  <td className="p-3 text-zinc-300 font-mono text-[11px]">{adm.email}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      adm.role === 'SUPER_ADMIN' || adm.role === 'Super Admin' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                      adm.role === 'Content Editor' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
                      'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                    }`}>
                      {adm.role === 'SUPER_ADMIN' ? 'Super Admin' : adm.role}
                    </span>
                  </td>
                  <td className="p-3 text-zinc-400 text-[11px]">
                    {adm.designation || 'Administrator'}{adm.dojoBranch ? ` (${adm.dojoBranch})` : ''}
                  </td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-[10px] font-bold rounded">
                      Active
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    {adm.id === user?.id ? (
                      <span className="text-[10px] text-zinc-500 font-semibold">Current Session</span>
                    ) : confirmDeleteId === adm.id ? (
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => handleDeleteAdmin(adm.id)}
                          className="px-2 py-1 bg-red-600 hover:bg-red-700 text-white text-[10px] font-bold rounded"
                        >
                          Confirm
                        </button>
                        <button
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2 py-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[10px] font-bold rounded"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setConfirmDeleteId(adm.id)}
                        className="p-1.5 text-zinc-400 hover:text-red-400 hover:bg-red-500/10 rounded-md transition-colors"
                        title="Delete Admin"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      )}

      {/* SECTION 3: PERMISSION MATRIX */}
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

      {/* SECTION 4: AUDIT LOG FEED */}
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

      {/* ADD NEW ADMIN MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#0D0D0E] border border-white/10 rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-base font-bold text-white">Add New Administrator</h3>
              <button onClick={() => setShowAddModal(false)} className="text-zinc-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleCreateAdmin} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Full Name</label>
                <input
                  type="text"
                  value={newAdmin.name}
                  onChange={(e) => setNewAdmin({ ...newAdmin, name: e.target.value })}
                  placeholder="e.g. Master Rajesh Kumar"
                  className="w-full px-3 py-2 bg-[#141416] border border-white/10 rounded-xl text-xs text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Email Address</label>
                <input
                  type="email"
                  value={newAdmin.email}
                  onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })}
                  placeholder="admin@fskai.org"
                  className="w-full px-3 py-2 bg-[#141416] border border-white/10 rounded-xl text-xs text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Password</label>
                <input
                  type="password"
                  value={newAdmin.password}
                  onChange={(e) => setNewAdmin({ ...newAdmin, password: e.target.value })}
                  placeholder="Set account password"
                  className="w-full px-3 py-2 bg-[#141416] border border-white/10 rounded-xl text-xs text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Role Level</label>
                <select
                  value={newAdmin.role}
                  onChange={(e) => setNewAdmin({ ...newAdmin, role: e.target.value as AdminRole })}
                  className="w-full px-3 py-2 bg-[#141416] border border-white/10 rounded-xl text-xs text-white"
                >
                  <option value="Content Editor">Content Editor</option>
                  <option value="Event Manager">Event Manager</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Designation</label>
                <input
                  type="text"
                  value={newAdmin.designation}
                  onChange={(e) => setNewAdmin({ ...newAdmin, designation: e.target.value })}
                  placeholder="e.g. Senior Instructor"
                  className="w-full px-3 py-2 bg-[#141416] border border-white/10 rounded-xl text-xs text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creatingAdmin}
                  className="px-4 py-2 bg-[#E50914] hover:bg-red-600 text-white text-xs font-bold rounded-xl shadow-lg shadow-red-600/30"
                >
                  {creatingAdmin ? 'Creating...' : 'Create Admin Account'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
