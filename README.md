<div align="center">
  
# 🌌 Social Connect
  
**A Premium, High-Performance Real-Time Social Framework**

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](#)
[![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)](#)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](#)
[![Socket.io](https://img.shields.io/badge/Socket.io-010101?style=for-the-badge&logo=socketdotio&logoColor=white)](#)

</div>

---

## ✦ Overview

Social Connect is an ultra-modern, fully animated real-time chat application built with absolute focus on aesthetics and performance. 

Engineered from the ground up without relying on heavy UI libraries, it utilizes custom Vanilla CSS to achieve stunning glassmorphism, deep dark mode contrasts, and 60FPS fluid micro-interactions. Every pixel, from the animated particle background to the double-tap message reactions, is designed to deliver an unparalleled, premium user experience.

---

## ✦ Key Features

✨ **Unmatched Visual Fidelity**
  - **Dynamic Particle Backgrounds**: Live HTML5 Canvas rendering for immersive authentication flows.
  - **Authentic Glassmorphism**: Custom frosted glass panels with dynamic light diffusion and layered box-shadows.
  - **Fluid Micro-Animations**: High refresh rate entrance, hover, and state-change transitions powered by optimized CSS keyframes (`scaleIn`, `fadeIn`, `messagePop`).

💬 **Next-Gen Real-Time Communication**
  - **Instant Delivery**: Powered by a robust Node.js & Socket.io architecture.
  - **Live Typing Indicators**: Real-time bouncing dot indicators synchronized across all active clients.
  - **Interactive Message Reactions**: Instantly double-tap messages to broadcast glowing heart reactions globally.
  - **Presence Tracking**: Live online user lists and status indicators.

⚙️ **Scalable Application Shell**
  - **Persistent Navigation**: Smooth sidebar navigation with state-aware icon animations.
  - **Animated Modals**: fully wired Settings and Profile modals with custom, functional toggle switches.

---

## ✦ Tech Stack

### Client
- **Framework**: React 18
- **Build Tool**: Vite (Lightning fast HMR)
- **Styling**: Pure Custom Vanilla CSS (Variables, Flexbox, Keyframes)
- **Icons**: Lucide React

### Server
- **Runtime**: Node.js
- **Framework**: Express
- **Real-Time Engine**: Socket.io
- **Security**: CORS integration for strict origin control

---

## ✦ Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/social-connect.git
   cd social-connect
   ```

2. **Setup the Server**
   ```bash
   cd server
   npm install
   npm start
   # The server will run on http://localhost:3001
   ```

3. **Setup the Client**
   Open a new terminal window:
   ```bash
   cd client
   npm install
   npm run dev
   # The client will run on http://localhost:5173
   ```

4. **Experience the App**
   Open your browser and navigate to `http://localhost:5173`. Open multiple incognito tabs to test the real-time chat functionality!

---

## ✦ Project Architecture

```
social-connect/
├── client/                 # Vite + React Frontend
│   ├── src/
│   │   ├── components/     # Modular React components (Auth, Chat, Layout, Modals)
│   │   ├── styles/         # Custom CSS files (Global, Layout, Auth, Chat, Modals)
│   │   ├── App.jsx         # Main application state logic
│   │   └── main.jsx        # Entry point
│   └── package.json
└── server/                 # Express + Socket.io Backend
    ├── index.js            # Main server and WebSocket logic
    └── package.json
```

---

<div align="center">
  <i>Engineered for the modern web.</i>
</div>
