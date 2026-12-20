import React, { useState, useEffect } from 'react';
import { Shield, WifiOff, Radio, LogOut } from 'lucide-react';

export default function Header({ onLogout, setTab }) {
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-background-secondary border-b border-border-default px-4 py-3.5 flex items-center justify-between">
      <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => setTab('dashboard')}>
        <div className="p-1.5 bg-accent-glow border border-accent-primary rounded-lg">
          <Shield className="w-5 h-5 text-accent-primary" />
        </div>
        <div>
          <h1 className="text-sm font-bold tracking-wider text-text-primary flex items-center gap-1.5">
            MIT OFFGRID <span className="text-[9px] px-1.5 py-0.5 bg-accent-primary/10 text-accent-primary border border-accent-primary/30 rounded font-mono">V1.0</span>
          </h1>
          <p className="text-[10px] text-text-muted font-mono tracking-wide uppercase">Private Offline Messaging</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-medium ${
          isOffline 
            ? 'bg-amber-500/10 text-amber-500 border border-amber-500/30' 
            : 'bg-accent-primary/10 text-accent-primary border border-accent-primary/30'
        }`}>
          {isOffline ? (
            <>
              <WifiOff className="w-3 h-3" />
              <span>OFFLINE</span>
            </>
          ) : (
            <>
              <Radio className="w-3 h-3 animate-pulse" />
              <span>LOCAL READY</span>
            </>
          )}
        </div>

        <button 
          onClick={onLogout}
          title="Secure Logout"
          className="p-1.5 hover:bg-red-500/10 text-text-muted hover:text-red-400 border border-transparent hover:border-red-500/20 rounded-lg transition-colors"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
