import * as THREE from "three";

const METAL_COLOR = "#2c2c30";

/**
 * A floor lamp: metal base + pole, fabric shade in the item's chosen color.
 * The shade gets a soft emissive glow so it reads as "lit" without adding a
 * real light source (keeping the scene's light/shadow budget untouched).
 */
export default function Lamp({ color = "#e8d9a8" }) {
  return (
    <group>
      {/* Base */}
      <mesh position={[0, 0.025, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.16, 0.18, 0.05, 24]} />
        <meshStandardMaterial color={METAL_COLOR} roughness={0.35} metalness={0.7} />
      </mesh>

      {/* Pole */}
      <mesh position={[0, 0.72, 0]} castShadow>
        <cylinderGeometry args={[0.02, 0.02, 1.34, 12]} />
        <meshStandardMaterial color={METAL_COLOR} roughness={0.35} metalness={0.7} />
      </mesh>

      {/* Shade */}
      <mesh position={[0, 1.48, 0]} castShadow>
        <cylinderGeometry args={[0.13, 0.22, 0.32, 24, 1, true]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.25}
          roughness={0.8}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}
