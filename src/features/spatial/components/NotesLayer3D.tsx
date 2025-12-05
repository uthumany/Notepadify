import { useRef, useState } from 'react';
import { Html } from '@react-three/drei';
import { Note } from '@/shared/types/note';
import { useSpatialActions, useSpatialStore } from '../store/spatialStore';
import { useNotesStore } from '../../notes/store/notesStore';

interface NoteMeshProps {
    note: Note;
}

function NoteMesh({ note }: NoteMeshProps) {
    const meshRef = useRef<any>(null);
    const { selectNote, setHoveredNote } = useSpatialActions();
    const selectedNoteIds = useSpatialStore((state) => state.selectedNoteIds);
    const isSelected = selectedNoteIds.includes(note.id);

    const [hovered, setHover] = useState(false);

    const handlePointerOver = (e: any) => {
        e.stopPropagation();
        setHover(true);
        setHoveredNote(note.id);
        document.body.style.cursor = 'pointer';
    };

    const handlePointerOut = () => {
        setHover(false);
        setHoveredNote(null);
        document.body.style.cursor = 'auto';
    };

    const handleClick = (e: any) => {
        e.stopPropagation();
        selectNote(note.id, e.shiftKey);
    };

    const scale = isSelected ? 1.1 : hovered ? 1.05 : 1;

    return (
        <mesh
            ref={meshRef}
            position={note.position}
            rotation={note.rotation}
            scale={[scale, scale, scale]}
            onClick={handleClick}
            onPointerOver={handlePointerOver}
            onPointerOut={handlePointerOut}
        >
            <boxGeometry args={[3, 2, 0.1]} />
            <meshStandardMaterial
                color={note.color}
                emissive={isSelected ? '#444' : '#000'}
                roughness={0.2}
                metalness={0.1}
            />

            <Html
                transform
                occlude
                position={[0, 0, 0.06]}
                style={{
                    width: '300px',
                    height: '200px',
                    pointerEvents: 'none',
                    userSelect: 'none',
                }}
            >
                <div className="h-full w-full p-4 flex flex-col overflow-hidden">
                    <h3 className="text-lg font-bold text-foreground">{note.title}</h3>
                    <p className="text-sm text-muted-foreground mt-2 line-clamp-4">
                        {note.content}
                    </p>
                </div>
            </Html>
        </mesh>
    );
}

export function NotesLayer3D() {
    const notes = useNotesStore((state) => Object.values(state.notes));

    return (
        <group>
            {notes.map((note) => (
                <NoteMesh key={note.id} note={note} />
            ))}
        </group>
    );
}
