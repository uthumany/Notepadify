import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Note } from '@/shared/types/note';
import { v4 as uuidv4 } from 'uuid';

interface NotesState {
    notes: Record<string, Note>;
    actions: {
        addNote: (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => void;
        updateNote: (id: string, updates: Partial<Note>) => void;
        deleteNote: (id: string) => void;
        moveNote: (id: string, position: [number, number, number]) => void;
    };
}

export const useNotesStore = create<NotesState>()(
    persist(
        (set) => ({
            notes: {
                '1': {
                    id: '1',
                    title: 'Welcome to Notepadify',
                    content: 'This is a spatial note-taking app. Drag me around!',
                    color: '#ffffff',
                    position: [0, 1, 0],
                    rotation: [0, 0, 0],
                    scale: [1, 1, 1],
                },
            },
            actions: {
                addNote: (noteData) =>
                    set((state) => {
                        const id = uuidv4();
                        return {
                            notes: {
                                ...state.notes,
                                [id]: {
                                    ...noteData,
                                    id,
                                },
                            },
                        };
                    }),
                updateNote: (id, updates) =>
                    set((state) => ({
                        notes: {
                            ...state.notes,
                            [id]: { ...state.notes[id], ...updates },
                        },
                    })),
                deleteNote: (id) =>
                    set((state) => {
                        const newNotes = { ...state.notes };
                        delete newNotes[id];
                        return { notes: newNotes };
                    }),
                moveNote: (id, position) =>
                    set((state) => ({
                        notes: {
                            ...state.notes,
                            [id]: { ...state.notes[id], position },
                        },
                    })),
            },
        }),
        {
            name: 'notepadify-notes',
        }
    )
);

export const useNotesActions = () => useNotesStore((state) => state.actions);
