import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, Shield, ArrowRight, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useAdminAuth } from '../../contexts/AdminAuthContext';
import { AdminRole } from '../../types/admin';

export const AdminLoginPage: React.FC = () => {
  const { login, isAuthenticated } = useAdminAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('ck933244@gmail.com');
  const [password, setPassword] = useState('Kumuxyro@123');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<AdminRole>('Super Admin');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim()) {
      setError('Email is required');
      return;
    }

    if (!password) {
      setError('Password is required');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Invalid Email');
      return;
    }

    setLoading(true);
    const result = await login(email.trim(), password, role);
    setLoading(false);

    if (result.success) {
      navigate('/admin/dashboard', { replace: true });
    } else {
      setError(result.error || 'Authentication failed');
    }
  };

  return (
    <div className="min-h-screen bg-[#070708] flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Background Accent Glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] bg-[#E50914]/15 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-red-950/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-md bg-[#0D0D0F]/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-8 relative z-10 text-zinc-100 space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#E50914] to-red-950 mx-auto flex items-center justify-center font-black text-2xl text-white shadow-xl shadow-red-600/30 border border-red-500/20">
            F
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-wide">FSKAI Admin Portal</h1>
          <p className="text-xs text-zinc-400">Official Control Panel & Master Management</p>
        </div>

        {/* Error Notification Banner */}
        {error && (
          <div className="p-3.5 bg-red-500/10 border border-red-500/30 rounded-xl text-xs text-red-400 flex items-center gap-2.5 animate-fadeIn">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
            <span className="font-semibold">{error}</span>
          </div>
        )}

        {/* Role Quick Selector */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider">
            Admin Access Level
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
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError(null);
                }}
                placeholder="ck933244@gmail.com"
                className="w-full pl-9 pr-4 py-2.5 bg-[#141416] border border-white/10 rounded-xl text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914] transition-colors"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-zinc-300">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(null);
                }}
                placeholder="Enter admin password"
                className="w-full pl-9 pr-10 py-2.5 bg-[#141416] border border-white/10 rounded-xl text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914] transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors p-1"
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#E50914] hover:bg-red-600 disabled:opacity-50 text-white font-bold text-sm rounded-xl shadow-lg shadow-red-600/30 flex items-center justify-center gap-2 transition-all mt-2 cursor-pointer"
          >
            {loading ? 'Authenticating Credentials...' : 'Sign In To Dashboard'}{' '}
            {!loading && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>

        {/* Credentials Info Note */}
        <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-xs text-zinc-400 space-y-1.5">
          <div className="flex items-center gap-1.5 text-zinc-200 font-semibold">
            <Shield className="w-3.5 h-3.5 text-amber-400" />
            <span>Default Administrator Credentials</span>
          </div>
          <div className="text-[11px] text-zinc-400 space-y-0.5 font-mono bg-black/40 p-2 rounded-lg border border-white/5">
            <p><span className="text-zinc-500">Email:</span> <span className="text-zinc-200">ck933244@gmail.com</span></p>
            <p><span className="text-zinc-500">Password:</span> <span className="text-zinc-200">Kumuxyro@123</span></p>
          </div>
        </div>
      </div>
    </div>
  );
};

