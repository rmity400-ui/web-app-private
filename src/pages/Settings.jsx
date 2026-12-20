import React from 'react';
import { Shield, ShieldAlert, Database, HelpCircle, HardDrive, LogOut, Trash2, Cpu } from 'lucide-react';

export default function Settings({ onClearData, onLogout }) {
  const handleClearAll = async () => {
    if (confirm('CRITICAL ACTION: Are you sure you want to clear all offline contacts, draft histories, and local stored session data? This cannot be undone.')) {
      await onClearData();
      alert('All local database storage has been cleared.');
      onLogout();
    }
  };

  return (
    <div className="space-y-6 max-w-3xl pb-20 md:pb-6">
      <div>
        <h2 className="text-lg font-bold font-mono text-text-primary">Settings & Security Terminal</h2>
        <p className="text-xs text-text-muted">Offline device architecture & data governance</p>
      </div>

      {/* App Info Card */}
      <div className="bg-background-secondary border border-border-default rounded-2xl p-5 space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 bg-accent-glow border border-accent-primary/20 rounded-lg">
            <Shield className="w-4 h-4 text-accent-primary" />
          </div>
          <h3 className="text-sm font-bold font-mono text-text-primary">Application Specifications</h3>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
          <div className="bg-background-primary/60 border border-border-default p-2.5 rounded-xl">
            <span className="text-[10px] text-text-muted uppercase block">App Name</span>
            <span className="text-text-primary font-bold">MIT OFFGRID</span>
          </div>
          <div className="bg-background-primary/60 border border-border-default p-2.5 rounded-xl">
            <span className="text-[10px] text-text-muted uppercase block">Version</span>
            <span className="text-accent-primary font-bold">1.0.0 (Production Build)</span>
          </div>
          <div className="bg-background-primary/60 border border-border-default p-2.5 rounded-xl">
            <span className="text-[10px] text-text-muted uppercase block">Storage Protocol</span>
            <span className="text-text-primary">IndexedDB Local Storage</span>
          </div>
          <div className="bg-background-primary/60 border border-border-default p-2.5 rounded-xl">
            <span className="text-[10px] text-text-muted uppercase block">PWA Capabilities</span>
            <span className="text-accent-primary">Offline Caching & Installable</span>
          </div>
        </div>
      </div>

      {/* Privacy Policy / Architecture Notice */}
      <div className="bg-background-secondary border border-border-default rounded-2xl p-5 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 bg-accent-glow border border-accent-primary/20 rounded-lg">
            <HelpCircle className="w-4 h-4 text-accent-primary" />
          </div>
          <h3 className="text-sm font-bold font-mono text-text-primary">Privacy & SMS Limitations</h3>
        </div>

        <div className="space-y-3.5 text-xs leading-relaxed text-text-secondary">
          <div className="border-l-2 border-accent-primary pl-3">
            <h4 className="font-bold text-text-primary font-mono text-[11px] uppercase">1. Mandatory Cellular Network Requirement</h4>
            <p className="text-[11px] mt-0.5 text-text-muted">
              MIT OFFGRID does not send SMS through the internet or satellite. It formats message URIs that launch your phone's native cellular carrier SMS interface. You must have a SIM card and active mobile carrier network coverage to transmit messages.
            </p>
          </div>

          <div className="border-l-2 border-accent-primary pl-3">
            <h4 className="font-bold text-text-primary font-mono text-[11px] uppercase">2. Native SMS Sandbox Separation</h4>
            <p className="text-[11px] mt-0.5 text-text-muted">
              Modern iOS and Android sandboxes prevent web applications from automatically reading incoming SMS or sending text messages without user verification. MIT OFFGRID only opens your native composer; it never fakes delivery statuses.
            </p>
          </div>

          <div className="border-l-2 border-accent-primary pl-3">
            <h4 className="font-bold text-text-primary font-mono text-[11px] uppercase">3. Local Device Encryption</h4>
            <p className="text-[11px] mt-0.5 text-text-muted">
              Browser IndexedDB data is unencrypted unless full-disk device encryption (e.g., FileVault, BitLocker, iOS/Android hardware device passcodes) is enabled on your terminal.
            </p>
          </div>
        </div>
      </div>

      {/* Storage Management */}
      <div className="bg-background-secondary border border-border-default rounded-2xl p-5 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 bg-red-500/10 border border-red-500/20 rounded-lg">
            <Database className="w-4 h-4 text-red-400" />
          </div>
          <h3 className="text-sm font-bold font-mono text-text-primary">Storage & Device Resets</h3>
        </div>

        <p className="text-xs text-text-muted">
          Perform administrative local device resets. Clearing all data removes all contacts and local dispatch histories.
        </p>

        <div className="flex flex-wrap gap-3 pt-1">
          <button
            onClick={handleClearAll}
            className="flex items-center gap-2 px-4 py-2.5 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white border border-red-500/20 rounded-xl text-xs font-mono font-bold transition-all"
          >
            <Trash2 className="w-4 h-4" />
            Wipe Local IndexedDB Data
          </button>
          
          <button
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2.5 bg-background-tertiary hover:bg-border-highlight border border-border-default text-text-secondary hover:text-text-primary rounded-xl text-xs font-mono font-bold transition-all"
          >
            <LogOut className="w-4 h-4" />
            Lock Session (Logout)
          </button>
        </div>
      </div>
    </div>
  );
}
