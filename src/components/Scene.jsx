import React, { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

const Star = ({ meshRef, position, color }) => (
  <mesh ref={meshRef} position={position}>
    <octahedronGeometry args={[0.2, 0]} />
    <meshStandardMaterial color={color} />
  </mesh>
);

const StarGroup = () => {
  const groupRef = useRef();
  const [stars, setStars] = useState([]);
  const [zoomingIn, setZoomingIn] = useState(true);

  useEffect(() => {
    const count = 50;
    const temp = [];

    for (let i = 0; i < count; i++) {
      const scatter = new THREE.Vector3(
        (Math.random() - 0.5) * 8, // broader scatter
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8
      );

      // Target positions (assemble shape)
      const row = i % 5;
      const col = Math.floor(i / 5) % 5;
      const layer = Math.floor(i / 25);
      const target = new THREE.Vector3(
        (row - 2) * 0.6,
        (layer - 1) * 0.6,
        (col - 2) * 0.6
      );

      temp.push({
        scatter,
        target,
        current: scatter.clone(),
        meshRef: React.createRef(),
        color: `hsl(${i * 10}, 80%, 60%)`,
      });
    }

    setStars(temp);
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;

    const t = state.clock.getElapsedTime();
    const speed = 0.02;

    // Switch direction every 5 seconds
    if (Math.floor(t) % 10 < 5) setZoomingIn(true);
    else setZoomingIn(false);

    stars.forEach((star) => {
      if (!star.meshRef.current) return;

      const targetPos = zoomingIn ? star.target : star.scatter;
      star.current.lerp(targetPos, speed);
      star.meshRef.current.position.copy(star.current);

      // Rotate individually
      star.meshRef.current.rotation.x += 0.01;
      star.meshRef.current.rotation.y += 0.01;
    });

    // Optional slow rotation of whole group
    groupRef.current.rotation.y += 0.001;
  });

  return (
    <group ref={groupRef}>
      {stars.map((star, index) => (
        <Star
          key={index}
          meshRef={stars[index].meshRef}
          position={stars[index].current}
          color={stars[index].color}
        />
      ))}
    </group>
  );
};

const Scene = () => (
  <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
    <ambientLight intensity={0.5} />
    <directionalLight position={[5, 5, 5]} intensity={0.7} />
    <StarGroup />
    <OrbitControls enableZoom={false} enablePan={false} />
  </Canvas>
);

export default Scene;
