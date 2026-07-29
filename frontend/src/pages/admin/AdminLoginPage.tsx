import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, Shield, UserCheck, ArrowRight } from 'lucide-react';
import { useAdminAuth } from '../../contexts/AdminAuthContext';
import { AdminRole } from '../../types/admin';

export const AdminLoginPage: React.FC = () => {
  const { login } = useAdminAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('admin@fskai.org');
  const [password, setPassword] = useState('••••••••••••');
  const [role, setRole] = useState<AdminRole>('Super Admin');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await login(email, role);
    setLoading(false);
    navigate('/admin/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#070708] flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Background Accent Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#E50914]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-md bg-[#0D0D0F] border border-white/10 rounded-2xl shadow-2xl p-8 relative z-10 text-zinc-100 space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#E50914] to-red-900 mx-auto flex items-center justify-center font-black text-2xl text-white shadow-xl shadow-red-600/30">
            F
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-wide">FSKAI Admin Portal</h1>
          <p className="text-xs text-zinc-400">Content Management & Academy Administration</p>
        </div>

        {/* Role Quick Selector */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider">
            Select Admin Role Placeholder
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(['Super Admin', 'Content Editor', 'Event Manager'] as AdminRole[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={`py-2 px-1 text-[11px] font-bold rounded-lg border text-center transition-all ${
                  role === r
                    ? 'bg-[#E50914] text-white border-[#E50914] shadow-md shadow-red-600/20'
                    : 'bg-[#141416] text-zinc-400 border-white/10 hover:border-white/20'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-zinc-300">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-[#141416] border border-white/10 rounded-xl text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-zinc-300">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-[#141416] border border-white/10 rounded-xl text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#E50914] hover:bg-red-500 text-white font-bold text-sm rounded-xl shadow-lg shadow-red-600/30 flex items-center justify-center gap-2 transition-all mt-2"
          >
            {loading ? 'Authenticating...' : 'Access Dashboard'}{' '}
            {!loading && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>

        {/* Credential Hint */}
        <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-xs text-zinc-400 space-y-1">
          <div className="flex items-center gap-1.5 text-zinc-200 font-semibold">
            <Shield className="w-3.5 h-3.5 text-amber-400" />
            <span>Development Authentication Bypass</span>
          </div>
          <p className="text-[11px] text-zinc-500">
            Click 'Access Dashboard' to log in immediately as <strong>{role}</strong>.
          </p>
        </div>
      </div>
    </div>
  );
};
