const DB_NAME = 'mit_offgrid_db';
const DB_VERSION = 1;

export function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;

      if (!db.objectStoreNames.contains('contacts')) {
        const contactStore = db.createObjectStore('contacts', { keyPath: 'id', autoIncrement: true });
        contactStore.createIndex('phone', 'phone', { unique: true });
        contactStore.createIndex('name', 'name', { unique: false });
      }

      if (!db.objectStoreNames.contains('messages')) {
        const messageStore = db.createObjectStore('messages', { keyPath: 'id', autoIncrement: true });
        messageStore.createIndex('recipientPhone', 'recipientPhone', { unique: false });
        messageStore.createIndex('timestamp', 'timestamp', { unique: false });
        messageStore.createIndex('status', 'status', { unique: false });
      }
    };
  });
}

export async function getAllContacts() {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction('contacts', 'readonly');
    const store = transaction.objectStore('contacts');
    const request = store.getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function addContact(contact) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction('contacts', 'readwrite');
    const store = transaction.objectStore('contacts');
    const request = store.add(contact);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function updateContact(contact) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction('contacts', 'readwrite');
    const store = transaction.objectStore('contacts');
    const request = store.put(contact);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function deleteContact(id) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction('contacts', 'readwrite');
    const store = transaction.objectStore('contacts');
    const request = store.delete(id);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function getAllMessages() {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction('messages', 'readonly');
    const store = transaction.objectStore('messages');
    const request = store.getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function addMessage(message) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction('messages', 'readwrite');
    const store = transaction.objectStore('messages');
    const request = store.add({
      ...message,
      timestamp: Date.now()
    });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function deleteMessagesByRecipient(phone) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction('messages', 'readwrite');
    const store = transaction.objectStore('messages');
    const index = store.index('recipientPhone');
    const request = index.openCursor(IDBKeyRange.only(phone));
    request.onsuccess = (event) => {
      const cursor = event.target.result;
      if (cursor) {
        cursor.delete();
        cursor.continue();
      } else {
        resolve();
      }
    };
    request.onerror = () => reject(request.error);
  });
}

export async function clearAllLocalData() {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['contacts', 'messages'], 'readwrite');
    transaction.objectStore('contacts').clear();
    transaction.objectStore('messages').clear();
    transaction.oncomplete = () => {
      localStorage.clear();
      resolve();
    };
    transaction.onerror = () => reject(transaction.error);
  });
}
