"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";

function StarField(props) {
    const ref = useRef();
    // Generate particles in a sphere
    const sphere = useMemo(() => random.inSphere(new Float32Array(5500), { radius: 1.5 }), []);

    useFrame((state, delta) => {
        if (ref.current) {
            // Smooth rotation
            ref.current.rotation.x -= delta / 15;
            ref.current.rotation.y -= delta / 20;
        }
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
                <PointMaterial
                    transparent
                    color="#ffffff"
                    size={0.003} // Middle ground size
                    sizeAttenuation={true}
                    depthWrite={false}
                    opacity={0.8} // Middle ground opacity
                    vertexColors={false}
                    toneMapped={false}
                />
            </Points>
        </group>
    );
}

export default function Particles() {
    return (
        <div className="fixed inset-0 w-full h-full z-0 pointer-events-none">
            <Canvas camera={{ position: [0, 0, 1] }} gl={{ alpha: true }}>
                <StarField />
            </Canvas>
        </div>
    );
}
