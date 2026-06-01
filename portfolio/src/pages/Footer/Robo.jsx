import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox, Sphere, Cylinder, Center, Environment } from "@react-three/drei";
import * as THREE from "three";

const RobotHead = () => {
  const headGroupRef = useRef();

  // Animation Loop: Runs 60 times per second
  useFrame((state) => {
    if (!headGroupRef.current) return;

    // Get mouse position (-1 to +1)
    const { x, y } = state.mouse;

    // Smoothly rotate the head towards the cursor
    // 'lerp' makes the movement smooth instead of instant
    headGroupRef.current.rotation.y = THREE.MathUtils.lerp(headGroupRef.current.rotation.y, x * 0.5, 0.1);
    headGroupRef.current.rotation.x = THREE.MathUtils.lerp(headGroupRef.current.rotation.x, -y * 0.5, 0.1);
  });

  return (
    <group ref={headGroupRef}>
      {/* --- THE HEAD (Green Shiny Case) --- */}
      <RoundedBox args={[1.5, 1, 0.7]} radius={0.15} smoothness={4}>
        <meshPhysicalMaterial 
          color="#2ecc71"       // The distinct green color
          roughness={0.2}       // Shiny but not a mirror
          metalness={0.5}       // Slightly metallic look
          clearcoat={1}         // Adds that extra glossy "plastic" layer
          clearcoatRoughness={0.1}
        />
      </RoundedBox>

      {/* --- THE FACE SCREEN (Black Glass) --- */}
      {/* Positioned slightly in front of the head (z = 0.36) */}
      <RoundedBox args={[1.3, 0.8, 0.05]} radius={0.05} smoothness={4} position={[0, 0, 0.36]}>
        <meshStandardMaterial 
          color="#000000" 
          roughness={0.1} 
          metalness={0.8} 
        />
      </RoundedBox>

      {/* --- THE EYES (Glowing White) --- */}
      <group position={[0, 0.1, 0.4]}>
        {/* Left Eye */}
        <Sphere args={[0.15, 32, 32]} position={[-0.35, 0, 0]}>
          <meshStandardMaterial color="white" emissive="white" emissiveIntensity={2} />
        </Sphere>
        {/* Right Eye */}
        <Sphere args={[0.15, 32, 32]} position={[0.35, 0, 0]}>
          <meshStandardMaterial color="white" emissive="white" emissiveIntensity={2} />
        </Sphere>
      </group>

      {/* --- NECK / BODY (Connecting piece) --- */}
      <Cylinder args={[0.15, 0.25, 0.5, 32]} position={[0, -0.65, 0]}>
        <meshStandardMaterial color="#333" roughness={0.4} metalness={0.8} />
      </Cylinder>
    </group>
  );
};

export default function RobotAnimation() {
  return (
    <div style={{ width: "100%", height: "100vh", backgroundColor: "#111" }}>
      <Canvas camera={{ position: [0, 0, 4] }}>
        
        {/* LIGHTING SETUP */}
        {/* Ambient light for base visibility */}
        <ambientLight intensity={0.5} />
        
        {/* Main light source from top-right */}
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
        
        {/* Rim light from behind to highlight edges */}
        <pointLight position={[-10, -10, -10]} intensity={1} color="#2ecc71" />

        {/* Environment map simulates reflections from a 'city' to make the metal look real */}
        <Environment preset="city" />

        {/* The Robot Component */}
        <Center>
          <RobotHead />
        </Center>
      </Canvas>
    </div>
  );
}

import Spline from '@splinetool/react-spline';

export default function App() {

  return (

    <div style={{ height: "100vh" }}>

      <Spline scene="https://prod.spline.design/jPYMrgrP3lMYXIKf/scene.splinecode" />

    </div>

  );

}