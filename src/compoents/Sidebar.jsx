import React from 'react';
import { Home, Users, MessageSquare, Settings, Shield, Info } from 'lucide-react';

export default function Sidebar({ activeTab, onTabChange }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, desc: 'Overview & status' },
    { id: 'contacts', label: 'Contacts', icon: Users, desc: 'Manage offline contacts' },
    { id: 'messages', label: 'Messages', icon: MessageSquare, desc: 'SMS workflows & drafts' },
    { id: 'settings', label: 'Settings & Privacy', icon: Settings, desc: 'Security & local data' },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 bg-background-secondary border-r border-border-default h-screen sticky top-0 shrink-0">
      <div className="p-5 border-b border-border-default flex items-center gap-3">
        <div className="p-2 bg-accent-glow border border-accent-primary rounded-lg">
          <Shield className="w-6 h-6 text-accent-primary" />
        </div>
        <div>
          <h2 className="text-sm font-bold tracking-wider text-text-primary">MIT OFFGRID</h2>
          <p className="text-[10px] text-accent-primary font-mono tracking-wider uppercase">COMMUNICATE BEYOND</p>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-left transition-all group ${
                isActive 
                  ? 'bg-accent-primary/15 text-accent-primary border border-accent-primary/30' 
                  : 'text-text-secondary hover:text-text-primary hover:bg-background-tertiary border border-transparent'
              }`}
            >
              <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-accent-primary' : 'text-text-muted group-hover:text-text-secondary'}`} />
              <div>
                <div className="text-xs font-semibold font-mono">{item.label}</div>
                <div className="text-[9px] text-text-muted font-normal">{item.desc}</div>
              </div>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border-default bg-background-primary/40 m-4 rounded-xl border">
        <div className="flex items-start gap-2">
          <Info className="w-3.5 h-3.5 text-accent-primary mt-0.5 shrink-0" />
          <div>
            <p className="text-[10px] font-mono text-accent-primary uppercase font-bold">Offline Operation</p>
            <p className="text-[9px] text-text-muted leading-relaxed mt-1">
              Data is stored securely in IndexedDB. SMS messages are initialized locally and require carrier SMS app interaction.
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
