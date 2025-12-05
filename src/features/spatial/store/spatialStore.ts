import { create } from 'zustand';

interface SpatialState {
    selectedNoteIds: string[];
    hoveredNoteId: string | null;
    isDragging: boolean;
    cameraState: {
        position: [number, number, number];
        target: [number, number, number];
    };
    actions: {
        selectNote: (id: string, multi?: boolean) => void;
        deselectNote: (id: string) => void;
        clearSelection: () => void;
        setHoveredNote: (id: string | null) => void;
        setIsDragging: (isDragging: boolean) => void;
        setCameraState: (position: [number, number, number], target: [number, number, number]) => void;
    };
}

export const useSpatialStore = create<SpatialState>((set) => ({
    selectedNoteIds: [],
    hoveredNoteId: null,
    isDragging: false,
    cameraState: {
        position: [0, 5, 10],
        target: [0, 0, 0],
    },
    actions: {
        selectNote: (id, multi = false) =>
            set((state) => ({
                selectedNoteIds: multi
                    ? state.selectedNoteIds.includes(id)
                        ? state.selectedNoteIds.filter((nid) => nid !== id)
                        : [...state.selectedNoteIds, id]
                    : [id],
            })),
        deselectNote: (id) =>
            set((state) => ({
                selectedNoteIds: state.selectedNoteIds.filter((nid) => nid !== id),
            })),
        clearSelection: () => set({ selectedNoteIds: [] }),
        setHoveredNote: (id) => set({ hoveredNoteId: id }),
        setIsDragging: (isDragging) => set({ isDragging }),
        setCameraState: (position, target) => set({ cameraState: { position, target } }),
    },
}));

export const useSpatialActions = () => useSpatialStore((state) => state.actions);
