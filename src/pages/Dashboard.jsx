import React from 'react';
import { Users, MessageSquare, Send, ShieldAlert, Radio, Plus, CheckCircle2 } from 'lucide-react';

export default function Dashboard({ stats, setTab, onQuickNewMessage }) {
  return (
    <div className="space-y-6">
      {/* Welcome & Status Card */}
      <div className="bg-background-secondary border border-border-default rounded-2xl p-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-accent-glow rounded-full blur-3xl opacity-30 -mr-10 -mt-10" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent-primary"></span>
              </span>
              <span className="text-xs font-mono text-accent-primary uppercase font-semibold tracking-wider">
                MIT OFFGRID • LOCAL TERMINAL RUNNING
              </span>
            </div>
            <h2 className="text-xl font-bold text-text-primary font-mono mt-1">
              Communicate Beyond The Internet
            </h2>
            <p className="text-xs text-text-secondary mt-1 max-w-lg">
              Draft, organize, and prepare SMS messages completely offline. Dispatch via your carrier's native cellular SMS link.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setTab('contacts')}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-background-tertiary hover:bg-border-highlight border border-border-default text-xs font-mono font-medium rounded-xl text-text-primary transition-all"
            >
              <Plus className="w-3.5 h-3.5 text-accent-primary" />
              Add Contact
            </button>
            <button
              onClick={onQuickNewMessage}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-accent-primary hover:bg-accent-hover border border-accent-primary/20 text-xs font-mono font-medium rounded-xl text-white transition-all shadow-md"
            >
              <Send className="w-3.5 h-3.5" />
              Compose SMS
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-background-secondary border border-border-default rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-mono text-text-secondary uppercase">Local Contacts</span>
            <Users className="w-4 h-4 text-accent-primary" />
          </div>
          <div className="text-2xl font-bold font-mono text-text-primary">{stats.contactsCount}</div>
          <div className="text-[10px] text-text-muted mt-1">Saved in IndexedDB</div>
        </div>

        <div className="bg-background-secondary border border-border-default rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-mono text-text-secondary uppercase">Conversations</span>
            <MessageSquare className="w-4 h-4 text-accent-primary" />
          </div>
          <div className="text-2xl font-bold font-mono text-text-primary">{stats.conversationsCount}</div>
          <div className="text-[10px] text-text-muted mt-1">Active phone threads</div>
        </div>

        <div className="bg-background-secondary border border-border-default rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-mono text-text-secondary uppercase">Prepared SMS</span>
            <CheckCircle2 className="w-4 h-4 text-accent-primary" />
          </div>
          <div className="text-2xl font-bold font-mono text-text-primary">{stats.messagesCount}</div>
          <div className="text-[10px] text-text-muted mt-1">Local log history</div>
        </div>

        <div className="bg-background-secondary border border-border-default rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-mono text-text-secondary uppercase">Carrier Status</span>
            <Radio className="w-4 h-4 text-accent-primary" />
          </div>
          <div className="text-sm font-bold font-mono text-accent-primary uppercase pt-1">Cellular Ready</div>
          <div className="text-[10px] text-text-muted mt-1">Requires SIM / Signal</div>
        </div>
      </div>

      {/* Critical System Notice */}
      <div className="bg-background-secondary border border-border-default rounded-xl p-4 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="text-xs font-bold text-text-primary font-mono uppercase tracking-wider">
            SMS Protocol Transparency Notice
          </h4>
          <p className="text-[11px] text-text-secondary leading-relaxed">
            PWAs cannot bypass device OS permissions to send SMS silently or read incoming SMS. When you click "Send SMS", the device native SMS messenger will open with pre-filled content. You must tap 'Send' in the native SMS app to complete transmission.
          </p>
        </div>
      </div>

      {/* Quick Action Navigation Panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-background-secondary border border-border-default rounded-xl p-5 hover:border-border-highlight transition-all">
          <h3 className="text-sm font-bold font-mono text-text-primary mb-2 flex items-center gap-2">
            <Users className="w-4 h-4 text-accent-primary" />
            Contact Directory
          </h3>
          <p className="text-xs text-text-muted mb-4">
            Manage your offline directory of family, team members, or emergency contacts with international country calling codes.
          </p>
          <button
            onClick={() => setTab('contacts')}
            className="text-xs font-mono text-accent-primary hover:text-white flex items-center gap-1 transition-all"
          >
            Open Contacts Directory &rarr;
          </button>
        </div>

        <div className="bg-background-secondary border border-border-default rounded-xl p-5 hover:border-border-highlight transition-all">
          <h3 className="text-sm font-bold font-mono text-text-primary mb-2 flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-accent-primary" />
            Offline Messages
          </h3>
          <p className="text-xs text-text-muted mb-4">
            Create drafts, log communication workflows, and prepare multi-recipient SMS templates entirely offline.
          </p>
          <button
            onClick={() => setTab('messages')}
            className="text-xs font-mono text-accent-primary hover:text-white flex items-center gap-1 transition-all"
          >
            Go to Message Terminal &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}
