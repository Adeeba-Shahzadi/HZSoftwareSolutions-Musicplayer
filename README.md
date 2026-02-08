# 🎵 Musicify - High-Fidelity Music Player

Musicify is a sleek, modern music streaming interface built with **React** and **Tailwind CSS**. It features a "dark mode" aesthetic inspired by premium music apps, offering a seamless user experience with real-time audio controls and playlist management.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Lucide](https://img.shields.io/badge/Lucide_Icons-FFD700?style=for-the-badge&logo=lucide&logoColor=black)

## ✨ Features

- **🎯 Interactive Player**: Full-screen playing view with real-time progress tracking, volume control, and mute functionality.
- **📂 Playlist Management**: Add songs to your "My Mix" playlist instantly with a dedicated toast notification system.
- **🔍 Live Search**: Filter through the 15-track premium library in real-time.
- **❤️ Liked Songs**: Save your favorite tracks to a persistent collection.
- **🎚️ Smart Logic**:
  - **Autoplay**: Automatically transitions to the next track.
  - **State Sync**: Closing the player stops audio to prevent "ghost music."
  - **Toast Notifications**: Visual confirmation when adding songs or liking tracks.
- **📱 Responsive Layout**: A clean sidebar-based navigation with a smooth, glassmorphism-inspired design.

## 🛠️ Tech Stack

- **Frontend**: React.js
- **Styling**: Tailwind CSS (Custom Theme Config)
- **Icons**: Lucide-react
- **State Management**: React Hooks (`useState`, `useRef`, `useEffect`)

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

**Clone the repository**

```bash
git clone [https://github.com/Adeeba-Shahzadi/HZSoftwareSolutions-Musicplayer.git](https://github.com/Adeeba-Shahzadi/HZSoftwareSolutions-Musicplayer.git)
```

**Install dependenciesBashnpm install**
Configure TailwindEnsure your tailwind.config.js is set up with the custom brand colors:
colors: {
"music-cyan": "#06b6d4",
"music-card": "#181818",
"music-dark": "#121212"
}

**Start the development server**

```bash
npm run dev
```

### 📁 Project StructurePlaintextsrc/

├── components/
│ ├── Sidebar.jsx # Navigation and Playlist links
│ └── PlayingView.jsx # Full-screen audio controller
├── data/
│ └── songs.js # Track metadata (Title, Artist, URL, Img)
├── App.jsx # Central logic, state, and view routing
├── index.css # Custom scrollbars and range inputs
└── main.jsx # Entry point

### 🎨 Color Palette Reference

Component,Hex Code
Accent (Cyan),#06B6D4
Main Background,#121212
Card Background,#181818
Hover State,#282828
