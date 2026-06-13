"use client";

import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// Convert Lat/Lng to 3D Cartesian coordinates on unit sphere
function latLngToVector3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);

  const x = -(radius * Math.sin(phi) * Math.sin(theta));
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.cos(theta);

  return new THREE.Vector3(x, y, z);
}

// Subcomponent representing the spinning globe wireframe
function GlobeBase({ activeCities, selectedRoute }: { activeCities: any[], selectedRoute: { from?: any, to?: any } }) {
  const globeRef = useRef<THREE.Group>(null);
  const { camera } = useThree();

  // Slow rotation when not dragged
  useFrame((state) => {
    if (globeRef.current) {
      if (selectedRoute.from && selectedRoute.to) {
        // Slowly interpolate to face the midpoint of the route
        const fromVec = latLngToVector3(selectedRoute.from.lat, selectedRoute.from.lng, 2);
        const toVec = latLngToVector3(selectedRoute.to.lat, selectedRoute.to.lng, 2);
        const midpoint = new THREE.Vector3().addVectors(fromVec, toVec).multiplyScalar(0.5).normalize();
        
        // Find target rotation
        const targetRotationY = Math.atan2(midpoint.x, midpoint.z);
        globeRef.current.rotation.y = THREE.MathUtils.lerp(globeRef.current.rotation.y, targetRotationY, 0.05);
      } else {
        globeRef.current.rotation.y += 0.0015;
      }
      globeRef.current.rotation.x = THREE.MathUtils.lerp(globeRef.current.rotation.x, 0.1, 0.05);
    }
  });

  // Calculate curve points for selected route flight corridor
  const [curvePoints, setCurvePoints] = useState<THREE.Vector3[]>([]);

  useEffect(() => {
    if (selectedRoute.from && selectedRoute.to) {
      const p1 = latLngToVector3(selectedRoute.from.lat, selectedRoute.from.lng, 2);
      const p2 = latLngToVector3(selectedRoute.to.lat, selectedRoute.to.lng, 2);
      
      // Midpoint that curves outwards
      const mid = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5).normalize();
      const distance = p1.distanceTo(p2);
      const heightScale = Math.max(0.4, distance * 0.35);
      mid.multiplyScalar(2 + heightScale);

      // Create quadratic bezier curve
      const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2);
      setCurvePoints(curve.getPoints(50));
    } else {
      setCurvePoints([]);
    }
  }, [selectedRoute]);

  return (
    <group ref={globeRef}>
      {/* 1. Core Sphere (Dark & Shiny) */}
      <mesh>
        <sphereGeometry args={[2, 40, 40]} />
        <meshBasicMaterial 
          color="#060814" 
          transparent 
          opacity={0.88} 
        />
      </mesh>

      {/* 2. Grid Wireframe */}
      <mesh>
        <sphereGeometry args={[2.01, 30, 20]} />
        <meshBasicMaterial 
          color="#1e293b" 
          wireframe 
          transparent 
          opacity={0.35} 
        />
      </mesh>

      {/* 3. Glowing Atmosphere Outer Ring */}
      <mesh>
        <sphereGeometry args={[2.05, 30, 30]} />
        <meshBasicMaterial 
          color="#06b6d4" 
          wireframe 
          transparent 
          opacity={0.06} 
        />
      </mesh>

      {/* 4. City Nodes */}
      {activeCities.map((city, idx) => {
        const vec = latLngToVector3(city.lat, city.lng, 2.02);
        const isSelectedSource = selectedRoute.from?.code === city.code;
        const isSelectedDest = selectedRoute.to?.code === city.code;
        const isHighlight = isSelectedSource || isSelectedDest;

        return (
          <group key={idx} position={vec}>
            {/* Base anchor dot */}
            <mesh>
              <sphereGeometry args={[isHighlight ? 0.05 : 0.025, 8, 8]} />
              <meshBasicMaterial color={isHighlight ? "#06b6d4" : "#a7f3d0"} />
            </mesh>
            
            {/* Glowing outer aura for selected active terminals */}
            {isHighlight && (
              <mesh>
                <sphereGeometry args={[0.1, 8, 8]} />
                <meshBasicMaterial 
                  color={isSelectedSource ? "#8b5cf6" : "#06b6d4"} 
                  transparent 
                  opacity={0.3} 
                />
              </mesh>
            )}
          </group>
        );
      })}

      {/* 5. Glowing Bezier Corridor Flight Arc */}
      {curvePoints.length > 0 && (
        <line>
          <bufferGeometry>
            <float32BufferAttribute
              attach="attributes-position"
              args={[new Float32Array(curvePoints.map(p => [p.x, p.y, p.z]).flat()), 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#06b6d4" linewidth={3} transparent opacity={0.8} />
        </line>
      )}

      {/* Dynamic particles moving along the flight path */}
      {curvePoints.length > 0 && (
        <FlightParticle points={curvePoints} />
      )}
    </group>
  );
}

// Particle that animatedly flies from source to destination airport
function FlightParticle({ points }: { points: THREE.Vector3[] }) {
  const particleRef = useRef<THREE.Mesh>(null);
  const [index, setIndex] = useState(0);

  useFrame(() => {
    if (particleRef.current && points.length > 0) {
      const nextIdx = (index + 1) % points.length;
      setIndex(nextIdx);
      const pos = points[nextIdx];
      particleRef.current.position.set(pos.x, pos.y, pos.z);
    }
  });

  return (
    <mesh ref={particleRef}>
      <sphereGeometry args={[0.04, 6, 6]} />
      <meshBasicMaterial color="#a855f7" />
    </mesh>
  );
}

interface Globe3DProps {
  locations: any[];
  selectedFrom?: any;
  selectedTo?: any;
}

export default function Globe3D({ locations = [], selectedFrom, selectedTo }: Globe3DProps) {
  return (
    <div className="w-full h-[400px] md:h-[500px] relative rounded-3xl overflow-hidden glass-panel flex items-center justify-center">
      {/* Visual Overlay Labels */}
      <div className="absolute top-6 left-6 z-10 select-none">
        <h3 className="text-sm font-semibold tracking-wider uppercase text-cyan-400 font-display">AeroNavigation 3D</h3>
        <p className="text-xs text-slate-400">Drag to rotate earth coordinates</p>
      </div>

      <Canvas camera={{ position: [0, 0, 4.2], fov: 60 }} dpr={[1, 2]}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        
        <GlobeBase 
          activeCities={locations} 
          selectedRoute={{ from: selectedFrom, to: selectedTo }} 
        />
        
        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI - Math.PI / 3}
        />
      </Canvas>

      {/* Curved Radar Orbits in corners */}
      <div className="absolute bottom-6 right-6 z-10 glass-panel px-3 py-1.5 rounded-xl border-white/5 text-[10px] text-slate-400 flex items-center gap-1.5 select-none">
        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
        <span>R3F COMPASS INITIALIZED</span>
      </div>
    </div>
  );
}
