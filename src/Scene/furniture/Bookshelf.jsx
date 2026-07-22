// Small accent "books" scattered on the shelves for visual interest - fixed
// colors since they're a decorative detail, not the item the user is
// customizing.
const BOOK_COLORS = ["#8a3b3b", "#3b5f8a", "#7a8a3b", "#8a6a3b"];
const SHELF_Y = [0.42, 0.9, 1.38];

export default function Bookshelf({ color = "#7a5636" }) {
  return (
    <group>
      {/* Sides */}
      <mesh position={[-0.47, 0.9, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.06, 1.8, 0.32]} />
        <meshStandardMaterial color={color} roughness={0.6} metalness={0.05} />
      </mesh>
      <mesh position={[0.47, 0.9, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.06, 1.8, 0.32]} />
        <meshStandardMaterial color={color} roughness={0.6} metalness={0.05} />
      </mesh>

      {/* Back panel */}
      <mesh position={[0, 0.9, -0.15]} castShadow receiveShadow>
        <boxGeometry args={[0.94, 1.8, 0.02]} />
        <meshStandardMaterial color={color} roughness={0.7} />
      </mesh>

      {/* Top + bottom + shelves */}
      {[0.02, 1.78, ...SHELF_Y].map((y) => (
        <mesh key={y} position={[0, y, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.0, 0.04, 0.32]} />
          <meshStandardMaterial color={color} roughness={0.6} metalness={0.05} />
        </mesh>
      ))}

      {/* Books - a few per shelf, alternating colors */}
      {SHELF_Y.map((shelfY, shelfIndex) =>
        Array.from({ length: 5 }).map((_, i) => {
          const x = -0.42 + i * 0.2;
          const height = 0.22 + ((i + shelfIndex) % 3) * 0.05;
          return (
            <mesh key={`${shelfY}-${i}`} position={[x, shelfY + 0.02 + height / 2, 0]} castShadow>
              <boxGeometry args={[0.16, height, 0.26]} />
              <meshStandardMaterial
                color={BOOK_COLORS[(i + shelfIndex) % BOOK_COLORS.length]}
                roughness={0.8}
              />
            </mesh>
          );
        }),
      )}
    </group>
  );
}
