// Stub Firebase config - không khởi tạo Firebase để chỉ xem UI
// Tạo mock objects để tránh crash khi các component import

// Mock Firebase config
export const firebaseConfig = {
  apiKey: 'mock-api-key',
  authDomain: 'mock-domain',
  projectId: 'mock-project',
  storageBucket: 'mock-storage',
  messagingSenderId: 'mock-sender',
  appId: 'mock-app-id',
  measurementId: 'mock-measurement',
};

// Mock Firebase services - chỉ để tránh crash, không hoạt động thật
export const db = {
  collection: () => ({
    doc: () => ({
      get: async () => ({ exists: false, data: () => null }),
      set: async () => {},
    }),
  }),
} as any;

export const auth = {
  currentUser: null,
  onAuthStateChanged: (callback: (user: any) => void) => {
    // Gọi callback ngay với null để không block UI
    callback(null);
    // Trả về unsubscribe function
    return () => {};
  },
  signOut: async () => {},
} as any;

export const googleProvider = {} as any;
export const githubProvider = {} as any;

// Mock Realtime Database
export const realtimeDb = {
  ref: () => ({
    on: () => () => {},
    off: () => {},
    get: async () => ({ exists: () => false, val: () => null }),
    set: async () => {},
    push: () => ({ key: 'mock-key' }),
    update: async () => {},
  }),
} as any;

export const storage = {
  ref: () => ({
    put: async () => {},
    getDownloadURL: async () => 'https://picsum.photos/40/40',
  }),
} as any;
