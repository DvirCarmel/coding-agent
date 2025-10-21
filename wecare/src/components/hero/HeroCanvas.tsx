import { Canvas } from '@react-three/fiber'
import { Stars, Float, OrbitControls, Environment, MeshDistortMaterial } from '@react-three/drei'
import { Suspense, useMemo } from 'react'
import * as THREE from 'three'

function Blob() {
  const color = '#6ee7ff'
  const geometry = useMemo(() => new THREE.IcosahedronGeometry(1.2, 64), [])
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1.2}>
      <mesh geometry={geometry} castShadow receiveShadow>
        <MeshDistortMaterial
          color={color}
          roughness={0.2}
          metalness={0.1}
          emissive={color}
          emissiveIntensity={0.15}
          distort={0.42}
          speed={2.2}
        />
      </mesh>
    </Float>
  )
}

export function HeroCanvas() {
  return (
    <div className="hero-canvas">
      <Canvas shadows camera={{ position: [0, 0, 5], fov: 50 }}>
        <color attach="background" args={[0x05080a]} />
        <fog attach="fog" args={[0x05080a, 6, 12]} />
        <directionalLight
          position={[2, 3, 4]}
          intensity={1.2}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <ambientLight intensity={0.3} />
        <Suspense fallback={null}>
          <Blob />
          <Stars radius={60} depth={40} count={6000} factor={4} saturation={0} fade speed={1} />
          <Environment preset="city" />
        </Suspense>
        <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.4} />
      </Canvas>
    </div>
  )
}

export default HeroCanvas
