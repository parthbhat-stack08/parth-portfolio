import { Component, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox, Float, Environment } from '@react-three/drei';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback ?? null;
    return this.props.children;
  }
}

function KeycapBlock({ position, color, topColor, size = [0.92, 0.42, 0.92], rot = [0, 0, 0], delay = 0 }) {
  const ref = useRef(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.position.y = position[1] + Math.sin(t * 1.1 + delay) * 0.04;
  });

  return (
    <group ref={ref} position={position} rotation={rot}>
      {/* Dark hardware base */}
      <RoundedBox args={[size[0] + 0.06, size[1] * 0.55, size[2] + 0.06]} radius={0.08} smoothness={3} position={[0, -0.1, 0]}>
        <meshStandardMaterial color="#15131c" roughness={0.65} metalness={0.2} />
      </RoundedBox>
      {/* Tactile matte keycap body */}
      <RoundedBox args={size} radius={0.1} smoothness={4} position={[0, 0.08, 0]}>
        <meshStandardMaterial color={color} roughness={0.38} metalness={0.06} />
      </RoundedBox>
      {/* Recessed dish top accent */}
      <RoundedBox
        args={[size[0] * 0.72, 0.07, size[2] * 0.72]}
        radius={0.05}
        smoothness={3}
        position={[0, size[1] * 0.5 + 0.08, 0]}
      >
        <meshStandardMaterial color={topColor || color} roughness={0.45} metalness={0.08} />
      </RoundedBox>
    </group>
  );
}

function MechanicalRig() {
  const groupRef = useRef(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const targetX = -state.pointer.y * 0.24 + 0.42;
    const targetY = state.pointer.x * 0.34 - 0.55;
    groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * Math.min(1, delta * 4);
    groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * Math.min(1, delta * 4);
  });

  return (
    <Float speed={1.6} rotationIntensity={0.08} floatIntensity={0.18}>
      <group ref={groupRef} scale={0.95} position={[0, -0.1, 0]}>
        {/* Anodized desk tray plate */}
        <RoundedBox args={[3.95, 0.26, 2.95]} radius={0.12} smoothness={4} position={[0, -0.45, 0]}>
          <meshStandardMaterial color="#1d1a26" roughness={0.55} metalness={0.35} />
        </RoundedBox>
        {/* Subtle brass/coral edge accent strip */}
        <RoundedBox args={[4.02, 0.06, 3.02]} radius={0.04} smoothness={2} position={[0, -0.56, 0]}>
          <meshStandardMaterial color="#ff5a36" roughness={0.4} metalness={0.18} />
        </RoundedBox>

        {/* Row 1 */}
        <KeycapBlock position={[-1.12, -0.15, -0.68]} color="#ffcf3d" topColor="#ffe07d" delay={0.1} />
        <KeycapBlock position={[-0.02, -0.15, -0.68]} color="#fbf7ef" topColor="#fffdf7" delay={0.6} />
        <KeycapBlock position={[1.08, -0.15, -0.68]} color="#6fe3c1" topColor="#9df0d8" delay={1.2} />

        {/* Row 2 */}
        <KeycapBlock
          position={[-0.62, -0.15, 0.42]}
          size={[1.85, 0.44, 0.92]}
          color="#ff5a36"
          topColor="#ff7c5e"
          delay={0.9}
        />
        <KeycapBlock
          position={[1.08, -0.15, 0.42]}
          size={[0.92, 0.44, 0.92]}
          color="#a990ff"
          topColor="#c4b3ff"
          delay={1.7}
        />

        {/* Extra stacked floating artisan switch cube */}
        <KeycapBlock
          position={[1.55, 0.78, -0.95]}
          size={[0.56, 0.34, 0.56]}
          color="#3a5bff"
          topColor="#6680ff"
          rot={[0.18, 0.45, -0.12]}
          delay={2.1}
        />
      </group>
    </Float>
  );
}

export default function HeroScene3D({ enabled, reducedMotion }) {
  if (!enabled || reducedMotion) {
    return (
      <div className="hidden lg:flex items-center justify-center w-full h-full">
        <div className="relative w-72 rounded-2xl bg-[#181620] border-2 border-[#f1ece2]/25 shadow-[10px_10px_0_#ff5a36] p-5 flex flex-col justify-between gap-4 rotate-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-hot" />
            <span className="w-2.5 h-2.5 rounded-full bg-sun" />
            <span className="w-2.5 h-2.5 rounded-full bg-mint" />
            <span className="ml-auto font-mono text-[10px] text-fg-dim tracking-wider uppercase">
              pk-desk · 06
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            <span className="h-11 rounded-lg bg-sun border-2 border-ink shadow-[0_4px_0_#0f0e13] flex items-center justify-center font-mono text-xs font-extrabold text-ink">
              M
            </span>
            <span className="h-11 rounded-lg bg-cream border-2 border-ink shadow-[0_4px_0_#0f0e13] flex items-center justify-center font-mono text-xs font-extrabold text-ink">
              E
            </span>
            <span className="h-11 rounded-lg bg-mint border-2 border-ink shadow-[0_4px_0_#0f0e13] flex items-center justify-center font-mono text-xs font-extrabold text-ink">
              R
            </span>
            <span className="col-span-2 h-11 rounded-lg bg-hot border-2 border-ink shadow-[0_4px_0_#0f0e13] flex items-center justify-center font-mono text-xs font-extrabold text-ink">
              NODE + API
            </span>
            <span className="h-11 rounded-lg bg-violet border-2 border-ink shadow-[0_4px_0_#0f0e13] flex items-center justify-center font-mono text-xs font-extrabold text-ink">
              UI
            </span>
          </div>
          <div className="flex items-center justify-between font-mono text-[10px] text-fg-dim">
            <span>{enabled ? 'reduced-motion friendly' : '3D rig paused'}</span>
            <span className="text-mint">● ready</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <WebGLErrorBoundary
      fallback={
        <div className="hidden lg:flex items-center justify-center w-full h-full font-mono text-xs text-fg-dim">
          // 3D viewport unavailable
        </div>
      }
    >
      <div className="w-full h-full relative" aria-hidden="true">
        <Canvas
          camera={{ position: [0.3, 2.2, 5.2], fov: 38 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.75} />
          <directionalLight position={[4, 7, 5]} intensity={1.35} color="#fff7e6" />
          <directionalLight position={[-4, 3, -2]} intensity={0.55} color="#8fb1ff" />
          <MechanicalRig />
          <Environment preset="city" />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
