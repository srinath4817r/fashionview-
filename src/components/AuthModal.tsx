import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User, Phone, ArrowRight, CheckCircle2 } from 'lucide-react';

export interface AuthUser {
  name: string;
  email: string;
  phone: string;
  provider: 'email' | 'google';
}

interface AuthModalProps {
  open: boolean;
  initialMode: 'login' | 'signup';
  darkMode: boolean;
  onClose: () => void;
  onAuthSuccess: (user: AuthUser) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  open,
  initialMode,
  darkMode,
  onClose,
  onAuthSuccess,
}) => {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  React.useEffect(() => {
    if (open) {
      setMode(initialMode);
      setError('');
    }
  }, [open, initialMode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.trim().length < 4) {
      setError('Password must be at least 4 characters.');
      return;
    }
    if (mode === 'signup') {
      if (!name.trim()) {
        setError('Please enter your full name.');
        return;
      }
      if (phone.replace(/\D/g, '').length < 10) {
        setError('Please enter a valid 10-digit Indian mobile number.');
        return;
      }
    }

    const derivedName =
      mode === 'signup'
        ? name.trim()
        : email.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

    onAuthSuccess({
      name: derivedName,
      email: email.trim(),
      phone: phone.trim() || '+91 98765 43210',
      provider: 'email',
    });
    onClose();
  };

  const handleGoogleContinue = () => {
    onAuthSuccess({
      name: name.trim() || 'FashionView Member',
      email: email.trim() || 'member@fashionview.in',
      phone: phone.trim() || '+91 98765 43210',
      provider: 'google',
    });
    onClose();
  };

  const inputClass = `w-full pl-9 pr-3 py-2.5 rounded-xl border text-sm outline-none transition ${
    darkMode
      ? 'bg-zinc-900/90 border-white/15 text-zinc-100 placeholder:text-zinc-500 focus:border-white/40'
      : 'bg-white border-black/12 text-[#111111] placeholder:text-neutral-400 focus:border-[#111111]'
  }`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[75] bg-black/45 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-md rounded-2xl border shadow-2xl overflow-hidden ${
              darkMode
                ? 'bg-[#1F2127] border-white/15 text-zinc-100'
                : 'bg-[#F5F5F3] border-black/10 text-[#111111]'
            }`}
          >
            <div
              className={`px-6 py-4 border-b flex items-center justify-between ${
                darkMode ? 'border-white/10' : 'border-black/8'
              }`}
            >
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                  FashionView India
                </span>
                <h2 className="text-lg font-medium tracking-tight">
                  {mode === 'login' ? 'Welcome Back' : 'Create Studio Account'}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className={`w-8 h-8 rounded-full border flex items-center justify-center cursor-pointer transition ${
                  darkMode
                    ? 'bg-zinc-800 border-white/15 text-zinc-200 hover:bg-zinc-700'
                    : 'bg-white/80 border-black/10 text-neutral-700 hover:bg-white'
                }`}
                aria-label="Close sign in dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6">
              {/* Mode Toggle */}
              <div
                className={`grid grid-cols-2 p-1 rounded-xl mb-5 border ${
                  darkMode ? 'bg-zinc-900 border-white/10' : 'bg-white/70 border-black/8'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setError('');
                  }}
                  className={`py-2 rounded-lg text-xs font-medium transition cursor-pointer ${
                    mode === 'login'
                      ? darkMode
                        ? 'bg-white text-[#111111]'
                        : 'bg-[#111111] text-white'
                      : darkMode
                      ? 'text-zinc-400 hover:text-white'
                      : 'text-neutral-600 hover:text-[#111111]'
                  }`}
                >
                  Log In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('signup');
                    setError('');
                  }}
                  className={`py-2 rounded-lg text-xs font-medium transition cursor-pointer ${
                    mode === 'signup'
                      ? darkMode
                        ? 'bg-white text-[#111111]'
                        : 'bg-[#111111] text-white'
                      : darkMode
                      ? 'text-zinc-400 hover:text-white'
                      : 'text-neutral-600 hover:text-[#111111]'
                  }`}
                >
                  Sign Up
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3.5">
                {mode === 'signup' && (
                  <>
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.14em] text-neutral-400 mb-1">
                        Full Name
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Aarav Sharma"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.14em] text-neutral-400 mb-1">
                        Mobile Number (+91)
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="98765 43210"
                          className={inputClass}
                        />
                      </div>
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-neutral-400 mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-neutral-400 mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className={inputClass}
                    />
                  </div>
                </div>

                {error && (
                  <p className="text-xs text-red-500 font-medium bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className={`w-full py-2.5 rounded-full text-sm font-medium inline-flex items-center justify-center gap-2 transition cursor-pointer ${
                    darkMode
                      ? 'bg-white text-[#111111] hover:bg-neutral-200'
                      : 'bg-[#111111] text-[#F5F5F3] hover:bg-neutral-800'
                  }`}
                >
                  <span>{mode === 'login' ? 'Log In to Studio' : 'Create Account'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              <div className="my-4 flex items-center gap-3 text-[11px] text-neutral-400">
                <div className={`flex-1 h-px ${darkMode ? 'bg-white/10' : 'bg-black/10'}`} />
                <span>OR</span>
                <div className={`flex-1 h-px ${darkMode ? 'bg-white/10' : 'bg-black/10'}`} />
              </div>

              <button
                type="button"
                onClick={handleGoogleContinue}
                className={`w-full py-2.5 rounded-full border text-xs font-medium inline-flex items-center justify-center gap-2 transition cursor-pointer ${
                  darkMode
                    ? 'border-white/15 bg-zinc-800 hover:bg-zinc-700 text-zinc-100'
                    : 'border-black/12 bg-white hover:bg-neutral-50 text-[#111111]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Continue with Google (Quick Demo Sign-In)</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
