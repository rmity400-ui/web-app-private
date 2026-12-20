import React from 'react';
import { Home, Users, MessageSquare, Settings } from 'lucide-react';

export default function BottomNavigation({ activeTab, onTabChange }) {
  const navItems = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'contacts', label: 'Contacts', icon: Users },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-background-secondary border-t border-border-default md:hidden pb-safe">
      <div className="flex justify-around items-center h-16 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className="flex flex-col items-center justify-center flex-1 h-full relative"
            >
              <div className={`p-1.5 rounded-lg transition-all ${
                isActive ? 'text-accent-primary bg-accent-primary/10' : 'text-text-secondary hover:text-text-primary'
              }`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className={`text-[10px] mt-1 font-medium font-mono ${
                isActive ? 'text-accent-primary' : 'text-text-muted'
              }`}>
                {item.label}
              </span>
              {isActive && (
                <div className="absolute top-0 w-8 h-[2px] bg-accent-primary rounded-full" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
