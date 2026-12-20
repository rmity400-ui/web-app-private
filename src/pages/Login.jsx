import React, { useState } from 'react';
import { Shield, Lock, Eye, EyeOff, AlertCircle, Key, Cpu, HelpCircle } from 'lucide-react';
import { createSession } from '../services/storage';

export default function Login({ onLoginSuccess }) {
  const [accessCode, setAccessCode] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      // MANDATORY ACCESS CODE CHECK: exact match "mit"
      if (accessCode === 'mit') {
        createSession(rememberMe);
        onLoginSuccess();
      } else {
        setError('Access Denied: Invalid Access Code');
      }
      setLoading(false);
    }, 450);
  };

  return (
    <div className="min-h-screen bg-background-primary flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md bg-background-secondary border border-border-default rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent-primary to-transparent" />

        {/* Brand Header */}
        <div className="text-center mb-6">
          <div className="inline-flex p-3 bg-accent-glow border border-accent-primary rounded-2xl mb-3.5">
            <Shield className="w-8 h-8 text-accent-primary" />
          </div>
          <h1 className="text-2xl font-bold tracking-widest text-text-primary font-mono">
            MIT OFFGRID
          </h1>
          <p className="text-[10px] text-accent-primary font-mono tracking-widest uppercase mt-1">
            "COMMUNICATE BEYOND THE INTERNET"
          </p>
          <div className="mt-2 text-xs text-text-muted font-mono max-w-xs mx-auto">
            Offline-Ready Private SMS Dispatch Utility
          </div>
        </div>

        {/* Notice */}
        <div className="mb-6 bg-accent-primary/5 border border-accent-primary/20 rounded-xl p-3 flex items-start gap-2.5">
          <Cpu className="w-4 h-4 text-accent-primary shrink-0 mt-0.5" />
          <div className="text-[11px] font-mono text-text-secondary leading-relaxed">
            <span className="text-accent-primary font-bold">ACCESS CONTROL:</span> This is a private offline utility. Enter the mandatory access code to authorize device terminal session.
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-mono font-medium text-text-secondary mb-1.5 uppercase tracking-wider">
              Terminal Access Code
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type={showCode ? 'text' : 'password'}
                value={accessCode}
                onChange={(e) => setAccessCode(e.target.value)}
                placeholder="Enter access code..."
                className="w-full pl-10 pr-10 py-3 bg-background-primary border border-border-default rounded-xl font-mono text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-primary transition-colors"
                required
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowCode(!showCode)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-text-muted hover:text-text-secondary"
              >
                {showCode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between py-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-border-default bg-background-primary text-accent-primary focus:ring-0 focus:ring-offset-0 w-4 h-4 accent-accent-primary"
              />
              <span className="text-xs font-mono text-text-secondary select-none">Remember this session</span>
            </label>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono p-3 rounded-xl flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-accent-primary hover:bg-accent-hover text-white font-mono font-bold text-sm rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 border border-accent-primary/40 disabled:opacity-50"
          >
            <Key className="w-4 h-4" />
            {loading ? 'UNLOCKING...' : 'UNLOCK TERMINAL'}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-border-default text-center text-[10px] text-text-muted font-mono space-y-1">
          <div>PWA Version 1.0.0 • Mobile-First Sandbox</div>
          <div>All communications run via native device carrier SMS</div>
        </div>
      </div>
    </div>
  );
}
