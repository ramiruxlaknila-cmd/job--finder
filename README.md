# 🚀 JobFinder App

A modern **Job Finder mobile application** built using React Native (Expo) and Firebase.  
Users can register, login, browse jobs, and save opportunities in a clean UI.

---

## ✨ Features

- 🔐 Firebase Authentication (Login / Register)
- ☁️ Firestore Database Integration
- 💼 Job Listings (Dynamic Data)
- 🏠 Home Dashboard UI
- 🔍 Search UI (Ready for backend)
- 💾 Save Jobs Feature (UI + structure ready)
- 👤 Profile Screen with Logout
- 📱 Bottom Tab Navigation
- 🎨 Modern Dark UI Design

---

## 🛠 Tech Stack

- React Native (Expo)
- Expo Router (File-based navigation)
- Firebase (Auth + Firestore)

---

## 📁 Project Structure

app/
 ├── (auth)/
 │    ├── login.tsx
 │    ├── register.tsx
 │
 ├── (tabs)/
 │    ├── _layout.tsx
 │    ├── index.tsx
 │    ├── jobs.tsx
 │    ├── saved.tsx
 │    ├── profile.tsx
 │
services/
 ├── firebase.ts
 ├── jobs.ts

---

## 🔥 Firebase Setup

Create a Firebase project and enable:

- Authentication (Email/Password)
- Firestore Database

Add config inside `services/firebase.ts`:

```ts
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
};
