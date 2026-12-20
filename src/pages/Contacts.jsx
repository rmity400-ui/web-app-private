import React, { useState } from 'react';
import { Plus, Search, UserPlus, X, Phone, User, FileText, AlertCircle } from 'lucide-react';
import ContactCard from '../components/ContactCard';
import { validatePhoneNumber } from '../services/sms';

export default function Contacts({ contacts, onAddContact, onUpdateContact, onDeleteContact, onMessageContact }) {
  const [search, setSearch] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [editingContact, setEditingContact] = useState(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const filteredContacts = contacts.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search)
  );

  const handleOpenAdd = () => {
    setEditingContact(null);
    setName('');
    setPhone('+');
    setNotes('');
    setError('');
    setIsOpen(true);
  };

  const handleOpenEdit = (contact) => {
    setEditingContact(contact);
    setName(contact.name);
    setPhone(contact.phone);
    setNotes(contact.notes || '');
    setError('');
    setIsOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!validatePhoneNumber(phone)) {
      setError('Invalid international phone number format (must start with + followed by country code and digits, e.g. +1234567890).');
      return;
    }

    if (editingContact) {
      onUpdateContact({ ...editingContact, name, phone, notes });
    } else {
      onAddContact({ name, phone, notes });
    }
    setIsOpen(false);
  };

  return (
    <div className="space-y-4 pb-20 md:pb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold font-mono text-text-primary">Contact Directory</h2>
          <p className="text-xs text-text-muted">Offline-stored local address book</p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="flex items-center justify-center gap-1.5 px-4 py-2 bg-accent-primary hover:bg-accent-hover text-white text-xs font-mono font-bold rounded-xl transition-all shadow-md"
        >
          <UserPlus className="w-4 h-4" />
          Add Contact
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
        <input
          type="text"
          placeholder="Search by name or international phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-background-secondary border border-border-default rounded-xl font-mono text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-primary transition-all"
        />
      </div>

      {/* Contacts List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filteredContacts.length > 0 ? (
          filteredContacts.map(contact => (
            <ContactCard
              key={contact.id}
              contact={contact}
              onEdit={handleOpenEdit}
              onDelete={onDeleteContact}
              onMessage={onMessageContact}
            />
          ))
        ) : (
          <div className="col-span-full border border-dashed border-border-default rounded-2xl p-8 text-center bg-background-secondary/50">
            <Search className="w-8 h-8 text-text-muted mx-auto mb-2" />
            <p className="text-xs text-text-secondary font-mono">No contacts found</p>
            <p className="text-[10px] text-text-muted mt-1">Create an international contact to begin composing messages offline.</p>
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#000]/70 backdrop-blur-sm">
          <div className="w-full max-w-md bg-background-secondary border border-border-default rounded-2xl p-5 shadow-2xl relative">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-1 hover:bg-background-tertiary rounded-lg text-text-muted hover:text-text-primary"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-sm font-bold font-mono text-text-primary mb-1">
              {editingContact ? 'Edit Contact' : 'Add New Contact'}
            </h3>
            <p className="text-[10px] text-text-muted mb-4">Stored locally on this device in IndexedDB</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-mono text-text-secondary uppercase mb-1.5">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. John Doe"
                    className="w-full pl-9 pr-4 py-2 bg-background-primary border border-border-default rounded-xl font-mono text-xs text-text-primary focus:outline-none focus:border-accent-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-text-secondary uppercase mb-1.5">International Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1234567890"
                    className="w-full pl-9 pr-4 py-2 bg-background-primary border border-border-default rounded-xl font-mono text-xs text-text-primary focus:outline-none focus:border-accent-primary"
                  />
                </div>
                <p className="text-[9px] text-text-muted mt-1">Must include country calling code prefix (e.g. +1, +44, +33)</p>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-text-secondary uppercase mb-1.5">Notes (Optional)</label>
                <div className="relative">
                  <FileText className="absolute left-3 top-3 w-4 h-4 text-text-muted" />
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Emergency, Team Lead, Family, etc..."
                    className="w-full pl-9 pr-4 py-2 bg-background-primary border border-border-default rounded-xl font-mono text-xs text-text-primary focus:outline-none focus:border-accent-primary resize-none"
                  />
                </div>
              </div>

              {error && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-[10px] font-mono p-2.5 rounded-lg flex items-start gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2 border-t border-border-default">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-3.5 py-2 bg-background-tertiary border border-border-default text-[11px] font-mono rounded-lg text-text-secondary hover:text-text-primary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3.5 py-2 bg-accent-primary hover:bg-accent-hover text-white text-[11px] font-mono font-bold rounded-lg"
                >
                  {editingContact ? 'Save Changes' : 'Add Contact'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
