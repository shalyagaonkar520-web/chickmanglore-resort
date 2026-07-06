import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { Leaf, Mail, Shield, ArrowRight } from 'lucide-react';

interface LoginProps {
  onLoginSuccess: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const { login } = useApp();
  const [email, setEmail] = useState('rohan.sharma@apple.com');
  const [password, setPassword] = useState('guest');
  const [role, setRole] = useState<'guest' | 'host' | 'admin'>('guest');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setError('');

    // Admin Credentials Validation
    if (email === 'shalyagaonkar@gmail.com') {
      if (password !== 'shalya@2004') {
        setError('Incorrect admin credentials. Please enter shalya@2004.');
        return;
      }
    }

    setIsLoading(true);
    setTimeout(() => {
      // Force admin role if shalyagaonkar@gmail.com is signed in
      const actualRole = email === 'shalyagaonkar@gmail.com' ? 'admin' : role;
      login(email, actualRole);
      setIsLoading(false);
      onLoginSuccess();
    }, 1200);
  };

  const autofill = (selectedRole: 'guest' | 'host' | 'admin') => {
    setRole(selectedRole);
    if (selectedRole === 'guest') {
      setEmail('rohan.sharma@apple.com');
      setPassword('guest');
    } else if (selectedRole === 'host') {
      setEmail('prakash.estate@malnad.stay');
      setPassword('host');
    } else {
      setEmail('security.admin@malnad.stay');
      setPassword('admin');
    }
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden flex items-center justify-center bg-gradient-to-tr from-[#0F766E]/20 via-neutral-50 to-[#14B8A6]/10 px-4">
      {/* Background botanical imagery layer */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-[0.06] pointer-events-none"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&q=80&w=1200')` }}
      />

      <motion.div 
        className="relative w-full max-w-md glass-panel p-8 rounded-[32px] shadow-2xl z-20 flex flex-col gap-6"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Branding header */}
        <div className="flex flex-col items-center text-center gap-2">
          <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center shadow-md">
            <Leaf className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl font-display font-bold text-gray-905 dark:text-white mt-2">Malanadu Stay</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Botanical Luxury Marketplace</p>
        </div>

        {/* Role Selector Tabs */}
        <div className="grid grid-cols-3 p-1 bg-gray-150/50 dark:bg-emerald-950/20 rounded-2xl border border-gray-100 dark:border-emerald-950/10">
          {(['guest', 'host', 'admin'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => autofill(r)}
              className={`py-2 text-xs font-semibold capitalize rounded-xl transition-all duration-300 cursor-pointer ${
                role === r
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-12 pr-4 py-3 bg-white/50 dark:bg-emerald-950/10 border border-gray-200 dark:border-emerald-950/20 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all dark:text-white"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">
              Access Password
            </label>
            <div className="relative">
              <Shield className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-12 pr-4 py-3 bg-white/50 dark:bg-emerald-950/10 border border-gray-200 dark:border-emerald-950/20 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all dark:text-white"
              />
            </div>
            {error && <p className="text-[10px] text-red-500 font-bold mt-1 text-left">{error}</p>}
            <span className="text-[10px] text-gray-400 dark:text-gray-500 mt-1">
              🔑 Type shalyagaonkar@gmail.com and shalya@2004 for admin access.
            </span>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary hover:bg-primary-hover text-white py-3.5 rounded-2xl font-semibold text-sm transition-all duration-300 shadow-md shadow-primary/10 active:scale-98 flex items-center justify-center gap-2 mt-2 cursor-pointer"
          >
            {isLoading ? (
              <span className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                Let's Explore
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Footer */}
        <div className="text-center text-xs text-gray-400 dark:text-gray-500 mt-2">
          By signing in, you agree to our terms of Botanical Solitude.
        </div>
      </motion.div>
    </div>
  );
};
