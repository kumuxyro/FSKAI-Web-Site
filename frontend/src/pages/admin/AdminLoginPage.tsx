import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Lock, Mail, User, ArrowRight, Eye, EyeOff, AlertCircle, ShieldCheck } from 'lucide-react';
import { useAdminAuth } from '../../contexts/AdminAuthContext';
import { getAdminSetupStatusApi } from '../../services/api';

export const AdminLoginPage: React.FC = () => {
  const { login, setupInitialAdmin, isAuthenticated } = useAdminAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const requestedFrom = (location.state as { from?: string } | null)?.from;
  const postLoginTarget =
    typeof requestedFrom === 'string' &&
    requestedFrom.startsWith('/admin/') &&
    requestedFrom !== '/admin/login'
      ? requestedFrom
      : '/admin/dashboard';

  const [needsSetup, setNeedsSetup] = useState(false);
  const [checkingStatus, setCheckingStatus] = useState(true);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Prevent search engine indexing of the private admin login page
  useEffect(() => {
    let robotsMeta = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    const previousContent = robotsMeta?.getAttribute('content') || null;
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.name = 'robots';
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.content = 'noindex, nofollow';

    return () => {
      if (robotsMeta) {
        if (previousContent) {
          robotsMeta.content = previousContent;
        } else {
          robotsMeta.content = 'index, follow';
        }
      }
    };
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      navigate(postLoginTarget, { replace: true });
      return;
    }

    let cancelled = false;
    getAdminSetupStatusApi()
      .then((res) => {
        if (!cancelled && res?.success) {
          setNeedsSetup(Boolean(res.needsSetup));
        }
      })
      .catch(() => {
        // Default to standard login form
      })
      .finally(() => {
        if (!cancelled) setCheckingStatus(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, navigate, postLoginTarget]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (needsSetup && !name.trim()) {
      setError('Full name is required');
      return;
    }

    if (!email.trim()) {
      setError('Email is required');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address');
      return;
    }

    if (!password) {
      setError('Password is required');
      return;
    }

    if (needsSetup) {
      if (password.length < 8) {
        setError('Password must be at least 8 characters');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match');
        return;
      }

      setLoading(true);
      const result = await setupInitialAdmin(name.trim(), email.trim(), password);
      setLoading(false);

      if (result.success) {
        navigate(postLoginTarget, { replace: true });
      } else {
        setError(result.error || 'Setup failed');
      }
      return;
    }

    setLoading(true);
    const result = await login(email.trim(), password);
    setLoading(false);

    if (result.success) {
      navigate(postLoginTarget, { replace: true });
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
          <h1 className="text-2xl font-extrabold text-white tracking-wide">
            {needsSetup ? 'Initial Admin Setup' : 'FSKAI Admin Portal'}
          </h1>
          <p className="text-xs text-zinc-400">
            {needsSetup
              ? 'Create the first Super Admin account to secure your CMS'
              : 'Restricted Authorized Administrator Access'}
          </p>
        </div>

        {/* Error Notification Banner */}
        {error && (
          <div className="p-3.5 bg-red-500/10 border border-red-500/30 rounded-xl text-xs text-red-400 flex items-center gap-2.5 animate-fadeIn">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
            <span className="font-semibold">{error}</span>
          </div>
        )}

        {checkingStatus ? (
          <div className="py-8 text-center text-xs text-zinc-400">
            Verifying security configuration...
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" autoComplete="off">
            {needsSetup && (
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-zinc-300">Administrator Name</label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setError(null);
                    }}
                    placeholder="Enter full name"
                    className="w-full pl-9 pr-4 py-2.5 bg-[#141416] border border-white/10 rounded-xl text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914] transition-colors"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-zinc-300">Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError(null);
                  }}
                  placeholder="Enter administrator email"
                  autoComplete="username"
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
                  placeholder={needsSetup ? 'Create password (min. 8 characters)' : 'Enter password'}
                  autoComplete={needsSetup ? 'new-password' : 'current-password'}
                  className="w-full pl-9 pr-10 py-2.5 bg-[#141416] border border-white/10 rounded-xl text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors p-1"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {needsSetup && (
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-zinc-300">Confirm Password</label>
                <div className="relative">
                  <ShieldCheck className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      setError(null);
                    }}
                    placeholder="Confirm password"
                    autoComplete="new-password"
                    className="w-full pl-9 pr-4 py-2.5 bg-[#141416] border border-white/10 rounded-xl text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#E50914] transition-colors"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[#E50914] hover:bg-red-600 disabled:opacity-50 text-white font-bold text-sm rounded-xl shadow-lg shadow-red-600/30 flex items-center justify-center gap-2 transition-all mt-2 cursor-pointer"
            >
              {loading
                ? needsSetup
                  ? 'Creating Administrator...'
                  : 'Authenticating...'
                : needsSetup
                ? 'Create Super Admin & Continue'
                : 'Login'}{' '}
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

