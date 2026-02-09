# FitFlow Architecture & Technical Specification

## 🏗 System Overview
FitFlow is a client-side heavy Next.js application designed for performance, premium aesthetics, and offline-first data persistence.

## 🛠 Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS + CSS Variables (Hues)
- **Animations**: Framer Motion (Orchestration & Gestures)
- **Analytics**: Recharts (SVG based)
- **State Management**: React Context + localStorage (Service Abstraction)
- **Icons**: Lucide React

## 📂 Project Structure
```
/src
  /app           # Routing & Container Components
  /components    # Reusable UI & Layout Components
  /context       # AppState Provider
  /lib           # Core Logic, Types, and Utils
  /hooks         # Custom Life-cycle Hooks
```

## 💾 Data Layer
- **Persistence**: Abstracted via `storage.ts`. Currently uses `localStorage`.
- **Schema**: Strongly typed interfaces in `types.ts`.
- **Sync**: Context API ensures UI stays in sync with underlying state.

## 🎨 Design System
- **Theme**: High-contrast dark mode (#030303 background).
- **Glassmorphism**: 
  - `backdrop-blur-xl`
  - `bg-white/5`
  - `border-white/10`
- **Gradients**: Purple-600 to Pink-600 (Core Brand).
- **Typography**: Inter (Body) & Outfit (Heading).

## 🚀 Key Engineering Features
1. **Focus Mode**: A state-machine based interactive workout engine with rest timers and set tracking.
2. **Dynamic Gamification**: Real-time XP and Level calculations using exponential growth algorithms.
3. **Adaptive UI**: Complete layout switch between Desktop (Sidebar) and Mobile (Bottom Nav) without feature loss.
4. **Performance**: Optimized SVG charts and lightweight motion paths.
5. **Interview Ready**: Clean code, modular components, and documented patterns.
