import { Plus, Sparkles } from 'lucide-react';
import { Button } from '@/shared/components/ui/button';
import { useNotesStore, useNotesActions } from '@/features/notes/store/notesStore';
import { Link } from 'react-router-dom';

export function Dashboard() {
    const notes = useNotesStore((state) => Object.values(state.notes));
    const { addNote } = useNotesActions();

    const handleCreateNote = () => {
        addNote({
            title: 'New Note',
            content: 'Start typing...',
            color: '#ffffff',
            position: [Math.random() * 6 - 3, 1, Math.random() * 6 - 3],
            rotation: [0, Math.random() * 0.4 - 0.2, 0],
            scale: [1, 1, 1],
        });
    };

    return (
        <div className="h-full w-full overflow-auto">
            <div className="max-w-7xl mx-auto p-8">
                {/* Hero Section */}
                <div className="mb-12">
                    <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
                        Welcome to Notepadify
                    </h1>
                    <p className="text-xl text-muted-foreground mb-8">
                        A spatial 3D progressive web app for note-taking
                    </p>
                    <div className="flex gap-4">
                        <Button onClick={handleCreateNote} size="lg">
                            <Plus className="mr-2 h-5 w-5" />
                            Create Note
                        </Button>
                        <Link to="/board">
                            <Button variant="outline" size="lg">
                                <Sparkles className="mr-2 h-5 w-5" />
                                Open 3D Board
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <div className="rounded-lg border bg-card p-6">
                        <div className="text-2xl font-bold">{notes.length}</div>
                        <div className="text-sm text-muted-foreground">Total Notes</div>
                    </div>
                    <div className="rounded-lg border bg-card p-6">
                        <div className="text-2xl font-bold">1</div>
                        <div className="text-sm text-muted-foreground">Boards</div>
                    </div>
                    <div className="rounded-lg border bg-card p-6">
                        <div className="text-2xl font-bold">0</div>
                        <div className="text-sm text-muted-foreground">Collaborators</div>
                    </div>
                </div>

                {/* Recent Notes */}
                <div>
                    <h2 className="text-2xl font-bold mb-6">Recent Notes</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {notes.map((note) => (
                            <div
                                key={note.id}
                                className="rounded-lg border bg-card p-4 hover:shadow-lg transition-shadow cursor-pointer"
                                style={{ borderColor: note.color }}
                            >
                                <h3 className="font-semibold mb-2">{note.title}</h3>
                                <p className="text-sm text-muted-foreground line-clamp-3">
                                    {note.content}
                                </p>
                            </div>
                        ))}
                        {notes.length === 0 && (
                            <div className="col-span-full text-center py-12 text-muted-foreground">
                                No notes yet. Create your first note to get started!
                            </div>
                        )}
                    </div>
                </div>

                {/* Features Grid */}
                <div className="mt-16">
                    <h2 className="text-2xl font-bold mb-6">Features</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            { title: '3D Spatial UI', description: 'Organize notes in a beautiful 3D canvas' },
                            { title: 'Offline First', description: 'Work seamlessly offline with PWA technology' },
                            { title: 'Smooth Animations', description: 'GSAP and Framer Motion powered interactions' },
                            { title: 'Real-time Sync', description: 'Collaborate with CRDT-based synchronization' },
                            { title: 'Voice Commands', description: 'Control with Web Speech API integration' },
                            { title: 'AI Summarization', description: 'Get AI-powered note summaries' },
                        ].map((feature) => (
                            <div key={feature.title} className="rounded-lg border bg-card p-6">
                                <h3 className="font-semibold mb-2">{feature.title}</h3>
                                <p className="text-sm text-muted-foreground">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
