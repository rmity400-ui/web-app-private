import React from 'react';
import { Phone, User, Edit2, Trash2, Send } from 'lucide-react';

export default function ContactCard({ contact, onEdit, onDelete, onMessage }) {
  const initials = contact.name
    ? contact.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : '#';

  return (
    <div className="bg-background-secondary border border-border-default rounded-xl p-4 flex items-center justify-between hover:border-border-highlight transition-all">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-accent-glow border border-accent-primary/20 flex items-center justify-center font-mono text-accent-primary font-bold text-sm">
          {initials}
        </div>
        <div>
          <h3 className="text-sm font-semibold text-text-primary font-mono">{contact.name}</h3>
          <p className="text-xs text-text-secondary flex items-center gap-1 mt-0.5 font-mono">
            <Phone className="w-3 h-3 text-text-muted" />
            {contact.phone}
          </p>
          {contact.notes && (
            <p className="text-[10px] text-text-muted mt-1 italic max-w-[180px] truncate">{contact.notes}</p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        <button
          onClick={() => onMessage(contact)}
          title="Compose Message"
          className="p-2 bg-accent-primary/10 hover:bg-accent-primary text-accent-primary hover:text-white rounded-lg transition-all border border-accent-primary/20"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => onEdit(contact)}
          title="Edit Contact"
          className="p-2 bg-background-tertiary hover:bg-border-highlight text-text-secondary hover:text-text-primary rounded-lg transition-all border border-border-default"
        >
          <Edit2 className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => onDelete(contact.id)}
          title="Delete Contact"
          className="p-2 bg-red-500/10 hover:bg-red-500 hover:text-white text-red-400 rounded-lg transition-all border border-red-500/20"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
