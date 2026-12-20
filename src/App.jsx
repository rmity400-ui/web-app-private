import React, { useState, useEffect } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Contacts from './pages/Contacts';
import Messages from './pages/Messages';
import Settings from './pages/Settings';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import BottomNavigation from './components/BottomNavigation';
import { getSession, destroySession } from './services/storage';
import { 
  getAllContacts, addContact, updateContact, deleteContact, 
  getAllMessages, addMessage, deleteMessagesByRecipient, clearAllLocalData 
} from './services/database';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [contacts, setContacts] = useState([]);
  const [messages, setMessages] = useState([]);
  const [stats, setStats] = useState({ contactsCount: 0, conversationsCount: 0, messagesCount: 0 });

  // Session verification
  useEffect(() => {
    const session = getSession();
    if (session && session.authenticated) {
      setIsAuthenticated(true);
    }
  }, []);

  // Fetch data on authentication
  useEffect(() => {
    if (isAuthenticated) {
      loadLocalData();
    }
  }, [isAuthenticated]);

  const loadLocalData = async () => {
    try {
      const dbContacts = await getAllContacts();
      const dbMessages = await getAllMessages();
      setContacts(dbContacts);
      setMessages(dbMessages);

      const uniqueRecipients = new Set(dbMessages.map(m => m.recipientPhone));
      setStats({
        contactsCount: dbContacts.length,
        conversationsCount: uniqueRecipients.size,
        messagesCount: dbMessages.length
      });
    } catch (err) {
      console.error('Failed to load local database:', err);
    }
  };

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    destroySession();
    setIsAuthenticated(false);
    setActiveTab('dashboard');
  };

  const handleAddContact = async (contact) => {
    await addContact(contact);
    await loadLocalData();
  };

  const handleUpdateContact = async (contact) => {
    await updateContact(contact);
    await loadLocalData();
  };

  const handleDeleteContact = async (id) => {
    await deleteContact(id);
    await loadLocalData();
  };

  const handleSendMessage = async (msg) => {
    await addMessage(msg);
    await loadLocalData();
  };

  const handleDeleteConversation = async (phone) => {
    await deleteMessagesByRecipient(phone);
    await loadLocalData();
  };

  const handleClearAllData = async () => {
    await clearAllLocalData();
    setContacts([]);
    setMessages([]);
    setStats({ contactsCount: 0, conversationsCount: 0, messagesCount: 0 });
  };

  const handleQuickNewMessage = () => {
    setActiveTab('messages');
  };

  const handleMessageContact = (contact) => {
    setActiveTab('messages');
  };

  if (!isAuthenticated) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-background-primary flex flex-col md:flex-row text-text-primary">
      {/* Sidebar (Desktop) */}
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen">
        <Header onLogout={handleLogout} setTab={setActiveTab} />

        <main className="flex-1 p-4 md:p-6 max-w-7xl w-full mx-auto pb-24 md:pb-6 overflow-y-auto">
          {activeTab === 'dashboard' && (
            <Dashboard 
              stats={stats} 
              setTab={setActiveTab} 
              onQuickNewMessage={handleQuickNewMessage} 
            />
          )}
          {activeTab === 'contacts' && (
            <Contacts
              contacts={contacts}
              onAddContact={handleAddContact}
              onUpdateContact={handleUpdateContact}
              onDeleteContact={handleDeleteContact}
              onMessageContact={handleMessageContact}
            />
          )}
          {activeTab === 'messages' && (
            <Messages
              contacts={contacts}
              messages={messages}
              onSendMessage={handleSendMessage}
              onDeleteConversation={handleDeleteConversation}
            />
          )}
          {activeTab === 'settings' && (
            <Settings
              onClearData={handleClearAllData}
              onLogout={handleLogout}
            />
          )}
        </main>

        {/* Bottom Navigation (Mobile Only) */}
        <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </div>
  );
}
