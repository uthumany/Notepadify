import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid, Environment, ContactShadows } from '@react-three/drei';
import { Suspense } from 'react';
import { NotesLayer3D } from './NotesLayer3D';

function SceneRoot() {
    return (
        <>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <Grid
                infiniteGrid
                fadeDistance={50}
                fadeStrength={5}
                sectionSize={1}
                sectionThickness={1}
                sectionColor="#444"
                cellColor="#222"
            />
            <ContactShadows resolution={1024} scale={50} blur={2} opacity={0.5} far={10} color="#000000" />
            <OrbitControls makeDefault />
            <Environment preset="city" />

            <NotesLayer3D />
        </>
    );
}

export function SpatialCanvas3D() {
    return (
        <div className="h-full w-full bg-zinc-950">
            <Canvas
                camera={{ position: [0, 5, 10], fov: 50 }}
                dpr={[1, 2]}
                shadows
            >
                <Suspense fallback={null}>
                    <SceneRoot />
                </Suspense>
            </Canvas>
        </div>
    );
}
