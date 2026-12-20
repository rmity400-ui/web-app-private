import React from 'react';
import { Check, Clock, ArrowUpRight } from 'lucide-react';

export default function MessageBubble({ message, contactName }) {
  const isComposerOpened = message.status === 'composer_opened';
  const isDraft = message.status === 'draft';
  const formattedTime = new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const formattedDate = new Date(message.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' });

  return (
    <div className="flex flex-col gap-1 mb-3.5">
      <div className={`max-w-[85%] rounded-2xl p-3.5 border ${
        isDraft 
          ? 'bg-background-secondary border-amber-500/30 border-dashed text-text-primary self-start'
          : 'bg-background-tertiary border-border-default text-text-primary self-end'
      }`}>
        <p className="text-xs break-words whitespace-pre-wrap leading-relaxed">{message.text}</p>
        
        <div className="flex items-center justify-between gap-3 mt-2 pt-1.5 border-t border-border-default/40 text-[9px] font-mono text-text-muted">
          <span>{formattedDate} • {formattedTime}</span>
          
          <div className="flex items-center gap-1">
            {isDraft && (
              <span className="flex items-center gap-0.5 text-amber-500">
                <Clock className="w-2.5 h-2.5" />
                DRAFT
              </span>
            )}
            {isComposerOpened && (
              <span className="flex items-center gap-0.5 text-accent-primary">
                <ArrowUpRight className="w-2.5 h-2.5" />
                COMPOSER OPENED
              </span>
            )}
            {!isDraft && !isComposerOpened && (
              <span className="flex items-center gap-0.5 text-text-muted">
                <Check className="w-2.5 h-2.5" />
                LOCAL RECORD
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="text-[9px] text-text-muted self-end mr-1.5 flex items-center gap-1">
        <span>To: {contactName || message.recipientPhone}</span>
        <span className="px-1 py-0.2 bg-background-secondary border border-border-default text-[8px] rounded uppercase font-mono">
          Carrier SMS Link
        </span>
      </div>
    </div>
  );
}
