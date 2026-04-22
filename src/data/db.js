import { defaultSettings, seedBlogs, seedUsers } from './seed';

const DB_NAME = 'blog-champ-db';
const DB_VERSION = 1;

let dbPromise;

function openDatabase() {
  if (dbPromise) {
    return dbPromise;
  }

  dbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;

      if (!db.objectStoreNames.contains('users')) {
        const users = db.createObjectStore('users', { keyPath: 'id' });
        users.createIndex('role', 'role');
        users.createIndex('email', 'email', { unique: true });
      }

      if (!db.objectStoreNames.contains('blogs')) {
        const blogs = db.createObjectStore('blogs', { keyPath: 'id' });
        blogs.createIndex('authorId', 'authorId');
        blogs.createIndex('status', 'status');
        blogs.createIndex('updatedAt', 'updatedAt');
      }

      if (!db.objectStoreNames.contains('settings')) {
        db.createObjectStore('settings', { keyPath: 'userId' });
      }

      if (!db.objectStoreNames.contains('session')) {
        db.createObjectStore('session', { keyPath: 'id' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

  return dbPromise;
}

function runStore(storeName, mode, callback) {
  return openDatabase().then(
    (db) =>
      new Promise((resolve, reject) => {
        const transaction = db.transaction(storeName, mode);
        const store = transaction.objectStore(storeName);
        const request = callback(store);

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      }),
  );
}

export function makeId(prefix) {
  if (crypto?.randomUUID) {
    return `${prefix}-${crypto.randomUUID()}`;
  }

  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function getAll(storeName) {
  return runStore(storeName, 'readonly', (store) => store.getAll());
}

export function getOne(storeName, id) {
  return runStore(storeName, 'readonly', (store) => store.get(id));
}

export function putOne(storeName, value) {
  return runStore(storeName, 'readwrite', (store) => store.put(value));
}

export function deleteOne(storeName, id) {
  return runStore(storeName, 'readwrite', (store) => store.delete(id));
}

export async function seedDatabaseIfEmpty() {
  const users = await getAll('users');
  if (users.length > 0) {
    return;
  }

  await Promise.all(seedUsers.map((user) => putOne('users', user)));
  await Promise.all(seedBlogs.map((blog) => putOne('blogs', blog)));
  await Promise.all(
    seedUsers.map((user) =>
      putOne('settings', {
        userId: user.id,
        ...defaultSettings,
      }),
    ),
  );
}

export async function loadInitialData() {
  await seedDatabaseIfEmpty();

  const [users, blogs, session] = await Promise.all([
    getAll('users'),
    getAll('blogs'),
    getOne('session', 'current'),
  ]);

  return {
    users,
    blogs: blogs.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)),
    session,
  };
}

export async function getUserSettings(userId) {
  const saved = await getOne('settings', userId);

  if (saved) {
    return saved;
  }

  const settings = {
    userId,
    ...defaultSettings,
  };
  await putOne('settings', settings);
  return settings;
}

export function saveSession(currentUserId) {
  return putOne('session', { id: 'current', currentUserId });
}

export function clearSession() {
  return deleteOne('session', 'current');
}
