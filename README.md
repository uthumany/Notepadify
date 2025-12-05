# Notepadify

A fully responsive and interactive Progressive Web Application for spatial note-taking with 3D UI and advanced animations.

## Features

- 🌐 **Spatial 3D Note Organization**: Notes exist in a 3D canvas with drag-and-drop interactions
- 🎨 **Beautiful UI**: Built with shadcn/ui components and Tailwind CSS
- ⚡ **Fast & Offline-First**: PWA with service worker and IndexedDB persistence
- 🎭 **Smooth Animations**: GSAP and Framer Motion for rich microinteractions
- 🔄 **Real-time Collaboration**: CRDT-based sync with Yjs (coming soon)
- 🎤 **Voice Commands**: Web Speech API integration (coming soon)
- 🤖 **AI Summarization**: LLM-powered note summaries (coming soon)

## Tech Stack

- **React** with TypeScript
- **Vite** for blazing fast builds
- **Three.js** with react-three-fiber for 3D rendering
- **Zustand** for state management
- **React Query** for server state
- **shadcn/ui** for accessible components
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Dexie.js** for IndexedDB
- **Yjs** for CRDT collaboration

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── app/
│   ├── providers/          # App-level providers (Query, etc.)
│   ├── routes/             # React Router setup
│   └── layout/             # App shell components
├── features/
│   ├── notes/              # Notes CRUD and state
│   ├── spatial/            # 3D canvas and interactions
│   ├── collaboration/      # Real-time sync
│   ├── voice/              # Voice commands
│   ├── ai/                 # AI summarization
│   ├── theme/              # Theme builder
│   └── settings/           # User settings
└── shared/
    ├── components/         # Reusable UI components
    ├── hooks/              # Custom hooks
    ├── utils/              # Utility functions
    └── types/              # TypeScript types
```

## Roadmap

- [x] Phase 1: Core PWA with spatial 3D canvas
- [ ] Phase 2: Voice commands and AI integration
- [ ] Phase 3: Real-time collaboration with Yjs
- [ ] Phase 4: Performance optimization and accessibility

## License

MIT
