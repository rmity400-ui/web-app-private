import React, { useState, useEffect, useRef } from 'react';
import { Send, Clock, Trash2, Search, ArrowUpRight, Check, CornerDownLeft, AlertCircle } from 'lucide-react';
import MessageBubble from '../components/MessageBubble';
import { triggerSMSComposer, validatePhoneNumber } from '../services/sms';

export default function Messages({ contacts, messages, onSendMessage, onDeleteConversation }) {
  const [search, setSearch] = useState('');
  const [selectedRecipient, setSelectedRecipient] = useState(null); // { phone, name }
  const [text, setText] = useState('');
  
  // Quick direct message modal / selector
  const [showDirectSelector, setShowDirectSelector] = useState(false);
  const [customPhone, setCustomPhone] = useState('');
  const [phoneError, setPhoneError] = useState('');

  const messagesEndRef = useRef(null);

  // Group messages by recipient
  const groupedByRecipient = messages.reduce((acc, msg) => {
    const key = msg.recipientPhone;
    if (!acc[key]) acc[key] = [];
    acc[key].push(msg);
    return acc;
  }, {});

  // Sort grouped recipients by latest message timestamp
  const conversationList = Object.keys(groupedByRecipient).map(phone => {
    const thread = groupedByRecipient[phone];
    const latest = thread[thread.length - 1];
    const contact = contacts.find(c => c.phone === phone);
    return {
      phone,
      name: contact ? contact.name : null,
      latestMessage: latest,
      count: thread.length
    };
  }).sort((a, b) => b.latestMessage.timestamp - a.latestMessage.timestamp);

  const filteredConversations = conversationList.filter(c =>
    c.phone.includes(search) || (c.name && c.name.toLowerCase().includes(search.toLowerCase()))
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selectedRecipient, messages]);

  const handleStartConversation = (contact) => {
    setSelectedRecipient({ phone: contact.phone, name: contact.name });
    setShowDirectSelector(false);
  };

  const handleStartCustomPhone = (e) => {
    e.preventDefault();
    setPhoneError('');
    if (!validatePhoneNumber(customPhone)) {
      setPhoneError('Invalid international phone number format (e.g. +1234567890)');
      return;
    }
    setSelectedRecipient({ phone: customPhone, name: 'External Recipient' });
    setShowDirectSelector(false);
    setCustomPhone('');
  };

  const handleSendAction = async (isDraft = false) => {
    if (!text.trim() || !selectedRecipient) return;

    const messageData = {
      recipientPhone: selectedRecipient.phone,
      text: text.trim(),
      status: isDraft ? 'draft' : 'composer_opened'
    };

    if (!isDraft) {
      try {
        triggerSMSComposer(selectedRecipient.phone, text.trim());
      } catch (err) {
        alert(err.message);
        return;
      }
    }

    await onSendMessage(messageData);
    setText('');
  };

  const activeThread = selectedRecipient ? (groupedByRecipient[selectedRecipient.phone] || []) : [];

  return (
    <div className="h-[calc(100vh-130px)] md:h-[calc(100vh-80px)] flex border border-border-default rounded-2xl overflow-hidden bg-background-secondary">
      {/* Sidebar thread list */}
      <div className={`w-full md:w-80 border-r border-border-default flex flex-col ${selectedRecipient ? 'hidden md:flex' : 'flex'}`}>
        <div className="p-3.5 border-b border-border-default space-y-2.5">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold font-mono text-text-primary uppercase tracking-wider">Conversations</h3>
            <button
              onClick={() => setShowDirectSelector(true)}
              className="px-2 py-1 bg-accent-primary/10 hover:bg-accent-primary text-accent-primary hover:text-white rounded-lg text-[10px] font-mono border border-accent-primary/20 transition-all"
            >
              + New SMS
            </button>
          </div>

          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-muted" />
            <input
              type="text"
              placeholder="Search conversations..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 bg-background-primary border border-border-default rounded-lg font-mono text-[11px] text-text-primary placeholder:text-text-muted focus:outline-none"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-border-default/40">
          {filteredConversations.length > 0 ? (
            filteredConversations.map(conv => {
              const isActive = selectedRecipient?.phone === conv.phone;
              return (
                <button
                  key={conv.phone}
                  onClick={() => setSelectedRecipient({ phone: conv.phone, name: conv.name })}
                  className={`w-full text-left p-3.5 transition-all flex flex-col gap-1.5 ${
                    isActive ? 'bg-accent-glow border-l-2 border-accent-primary' : 'hover:bg-background-tertiary'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold font-mono text-text-primary truncate">
                      {conv.name || conv.phone}
                    </span>
                    <span className="text-[9px] text-text-muted font-mono">
                      {new Date(conv.latestMessage.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                  {conv.name && <span className="text-[10px] text-text-muted font-mono">{conv.phone}</span>}
                  <p className="text-[10px] text-text-secondary truncate max-w-[240px]">
                    {conv.latestMessage.text}
                  </p>
                  <div className="flex items-center justify-between text-[9px] font-mono mt-0.5">
                    <span className="px-1.5 py-0.2 bg-background-primary border border-border-default text-text-muted rounded">
                      {conv.count} log{conv.count !== 1 ? 's' : ''}
                    </span>
                    <span className={`flex items-center gap-0.5 ${
                      conv.latestMessage.status === 'draft' ? 'text-amber-500' : 'text-accent-primary'
                    }`}>
                      {conv.latestMessage.status === 'draft' ? <Clock className="w-2.5 h-2.5" /> : <Check className="w-2.5 h-2.5" />}
                      {conv.latestMessage.status === 'draft' ? 'DRAFT' : 'COMPOSER OPENED'}
                    </span>
                  </div>
                </button>
              );
            })
          ) : (
            <div className="p-6 text-center text-text-muted">
              <p className="text-xs font-mono">No active conversations</p>
              <button
                onClick={() => setShowDirectSelector(true)}
                className="mt-3 px-3 py-1.5 bg-accent-primary/10 hover:bg-accent-primary text-accent-primary hover:text-white border border-accent-primary/20 text-[10px] font-mono rounded-lg transition-all"
              >
                Compose New SMS Thread
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Message window */}
      <div className={`flex-1 flex flex-col bg-background-primary/40 ${!selectedRecipient ? 'hidden md:flex' : 'flex'}`}>
        {selectedRecipient ? (
          <>
            {/* Header */}
            <div className="p-3.5 bg-background-secondary border-b border-border-default flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => setSelectedRecipient(null)}
                  className="md:hidden px-2 py-1 bg-background-tertiary border border-border-default text-xs font-mono text-text-secondary rounded-lg"
                >
                  &larr; Threads
                </button>
                <div>
                  <h3 className="text-xs font-bold font-mono text-text-primary">
                    {selectedRecipient.name || selectedRecipient.phone}
                  </h3>
                  <p className="text-[10px] text-text-muted font-mono">{selectedRecipient.phone}</p>
                </div>
              </div>

              <button
                onClick={() => {
                  if (confirm('Clear local offline logs for this thread?')) {
                    onDeleteConversation(selectedRecipient.phone);
                    setSelectedRecipient(null);
                  }
                }}
                className="p-1.5 text-text-muted hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
                title="Clear Conversation Logs"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {/* Conversation Messages */}
            <div className="flex-1 overflow-y-auto p-4">
              {activeThread.length > 0 ? (
                activeThread.map(msg => (
                  <MessageBubble
                    key={msg.id}
                    message={msg}
                    contactName={selectedRecipient.name}
                  />
                ))
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center text-text-muted p-4">
                  <Clock className="w-8 h-8 mb-2 opacity-50 text-accent-primary" />
                  <p className="text-xs font-mono text-text-secondary">No Message Logs Stored Yet</p>
                  <p className="text-[10px] max-w-xs mt-1">
                    Your offline drafts and dispatch attempts for this recipient will be recorded here.
                  </p>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input Box */}
            <div className="p-3.5 bg-background-secondary border-t border-border-default">
              <div className="flex gap-2">
                <textarea
                  rows={2}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder={`Compose message to ${selectedRecipient.name || selectedRecipient.phone}...`}
                  className="flex-1 bg-background-primary border border-border-default rounded-xl px-3 py-2 text-xs font-mono text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-primary resize-none"
                />
                <div className="flex flex-col gap-1.5">
                  <button
                    onClick={() => handleSendAction(false)}
                    disabled={!text.trim()}
                    className="flex-1 px-3 bg-accent-primary hover:bg-accent-hover text-white rounded-xl flex items-center justify-center gap-1 transition-all disabled:opacity-40"
                    title="Open Carrier SMS Composer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-mono font-bold hidden sm:inline">SMS</span>
                  </button>
                  <button
                    onClick={() => handleSendAction(true)}
                    disabled={!text.trim()}
                    className="px-2.5 py-1.5 bg-background-tertiary hover:bg-border-highlight border border-border-default text-text-secondary hover:text-text-primary rounded-xl text-[10px] font-mono transition-all disabled:opacity-40"
                    title="Save Draft Offline"
                  >
                    Save Draft
                  </button>
                </div>
              </div>
              <div className="mt-2 text-[9px] text-text-muted font-mono flex items-center gap-1 justify-between">
                <span>Characters: {text.length}</span>
                <span className="text-accent-primary/80">SMS opens device native messenger</span>
              </div>
            </div>
          </>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-6">
            <Send className="w-10 h-10 text-accent-primary opacity-30 mb-3" />
            <h4 className="text-sm font-bold font-mono text-text-primary">Offline SMS Dispatch</h4>
            <p className="text-xs text-text-muted max-w-sm mt-1">
              Select an existing thread from the left, search a contact, or start a new direct message thread.
            </p>
            <button
              onClick={() => setShowDirectSelector(true)}
              className="mt-4 px-4 py-2 bg-accent-primary hover:bg-accent-hover text-white text-xs font-mono font-bold rounded-xl transition-all shadow-md"
            >
              Create SMS Thread
            </button>
          </div>
        )}
      </div>

      {/* Direct Thread Selector Modal */}
      {showDirectSelector && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#000]/70 backdrop-blur-sm">
          <div className="w-full max-w-md bg-background-secondary border border-border-default rounded-2xl p-5 shadow-2xl relative">
            <button
              onClick={() => setShowDirectSelector(false)}
              className="absolute top-4 right-4 p-1 hover:bg-background-tertiary rounded-lg text-text-muted hover:text-text-primary"
            >
              <Trash2 className="w-4 h-4" />
            </button>

            <h3 className="text-sm font-bold font-mono text-text-primary mb-1">New Message Thread</h3>
            <p className="text-[10px] text-text-muted mb-4">Choose a saved contact or enter an international phone number.</p>

            {/* Existing Contact Quick Pick */}
            <div className="mb-4">
              <span className="block text-[10px] font-mono text-text-secondary uppercase mb-1.5">Saved Contacts</span>
              <div className="max-h-36 overflow-y-auto border border-border-default rounded-lg bg-background-primary divide-y divide-border-default/40">
                {contacts.length > 0 ? (
                  contacts.map(c => (
                    <button
                      key={c.id}
                      onClick={() => handleStartConversation(c)}
                      className="w-full text-left px-3 py-2 hover:bg-background-tertiary transition-all flex items-center justify-between"
                    >
                      <div>
                        <div className="text-xs font-bold font-mono text-text-primary">{c.name}</div>
                        <div className="text-[9px] text-text-muted font-mono">{c.phone}</div>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-accent-primary" />
                    </button>
                  ))
                ) : (
                  <div className="p-3 text-center text-[10px] text-text-muted font-mono">
                    No contacts saved yet.
                  </div>
                )}
              </div>
            </div>

            {/* Custom Phone Number */}
            <form onSubmit={handleStartCustomPhone} className="border-t border-border-default pt-3">
              <label className="block text-[10px] font-mono text-text-secondary uppercase mb-1.5">Or Enter International Phone</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  required
                  placeholder="+1234567890"
                  value={customPhone}
                  onChange={(e) => setCustomPhone(e.target.value)}
                  className="flex-1 px-3 py-2 bg-background-primary border border-border-default rounded-lg font-mono text-xs text-text-primary focus:outline-none focus:border-accent-primary"
                />
                <button
                  type="submit"
                  className="px-3.5 bg-accent-primary hover:bg-accent-hover text-white text-xs font-mono font-bold rounded-lg transition-all"
                >
                  Start
                </button>
              </div>
              {phoneError && (
                <div className="text-[9px] text-red-400 font-mono mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  <span>{phoneError}</span>
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
