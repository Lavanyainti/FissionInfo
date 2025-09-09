// src/WavingRibbon.jsx
import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

const Ribbon = () => {
  const ref = useRef();
  const pointsCount = 200; // more points for smoother ribbon
  const width = 12;        // increase width from 6 → 12 units

  const positions = useMemo(() => new Float32Array(pointsCount * 3), []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    for (let i = 0; i < pointsCount; i++) {
      positions[i * 3] = (i / pointsCount) * width - width / 2; // x
      positions[i * 3 + 1] = Math.sin((i / pointsCount) * Math.PI * 4 + t) * 0.5; // y
      positions[i * 3 + 2] = Math.cos((i / pointsCount) * Math.PI * 2 + t) * 0.5; // z
    }
    if (ref.current) {
      ref.current.attributes.position.needsUpdate = true;
    }
  });

  return (
    <line>
      <bufferGeometry ref={ref}>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={positions.length / 3}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial color="#ff6ec4" transparent opacity={0.8} linewidth={3} />
    </line>
  );
};

const WavingRibbon = () => {
  return (
    <div className="w-full h-96 ">
      <Canvas camera={{ position: [0, 0, 8] }}> {/* move camera back to fit bigger ribbon */}
        <ambientLight intensity={0.5} />
        <directionalLight position={[2, 2, 2]} />
        <Ribbon />
      </Canvas>
    </div>
  );
};

export default WavingRibbon;
