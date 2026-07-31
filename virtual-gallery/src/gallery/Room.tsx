import type { RoomDef } from "./rooms";

function Piece({
  kind,
  position,
  size,
  color,
  rotationY = 0,
  emissive,
  emissiveIntensity,
}: RoomDef["furniture"][number]) {
  const material = (
    <meshStandardMaterial
      color={color}
      roughness={0.6}
      metalness={0.1}
      emissive={emissive ?? "#000000"}
      emissiveIntensity={emissiveIntensity ?? 0}
    />
  );

  if (kind === "cylinder") {
    return (
      <mesh position={position} rotation={[0, rotationY, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[size[0], size[0], size[1], 24]} />
        {material}
      </mesh>
    );
  }
  if (kind === "sphere") {
    return (
      <mesh position={position} castShadow receiveShadow>
        <sphereGeometry args={[size[0], 20, 20]} />
        {material}
      </mesh>
    );
  }
  if (kind === "plane") {
    return (
      <mesh position={position} rotation={[0, rotationY, 0]} receiveShadow>
        <boxGeometry args={size} />
        {material}
      </mesh>
    );
  }
  return (
    <mesh position={position} rotation={[0, rotationY, 0]} castShadow receiveShadow>
      <boxGeometry args={size} />
      {material}
    </mesh>
  );
}

export function Room({ room }: { room: RoomDef }) {
  const [w, d] = room.size;
  const [cx, cy, cz] = room.center;

  return (
    <group>
      {/* floor */}
      <mesh position={[cx, cy, cz]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[w, d]} />
        <meshStandardMaterial color={room.floorColor} roughness={0.85} />
      </mesh>

      {/* ceiling */}
      <mesh position={[cx, cy + 3, cz]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[w, d]} />
        <meshStandardMaterial color="#1a1714" roughness={1} />
      </mesh>

      {/* back wall */}
      <mesh position={[cx, cy + 1.5, cz - d / 2]} receiveShadow>
        <boxGeometry args={[w, 3, 0.15]} />
        <meshStandardMaterial color={room.wallColor} roughness={0.9} />
      </mesh>

      {/* side walls (short returns, keeps rooms open to each other) */}
      <mesh position={[cx - w / 2, cy + 1.5, cz - d / 4]} receiveShadow>
        <boxGeometry args={[0.15, 3, d / 2]} />
        <meshStandardMaterial color={room.wallColor} roughness={0.9} />
      </mesh>
      <mesh position={[cx + w / 2, cy + 1.5, cz - d / 4]} receiveShadow>
        <boxGeometry args={[0.15, 3, d / 2]} />
        <meshStandardMaterial color={room.wallColor} roughness={0.9} />
      </mesh>

      {/* recessed accent light */}
      <pointLight
        position={[cx, cy + 2.6, cz - d / 4]}
        color={room.accentLight}
        intensity={18}
        distance={9}
        decay={2}
      />

      {room.furniture.map((piece, i) => (
        <Piece key={i} {...piece} />
      ))}

      <mesh position={[cx - w / 2 + 0.6, cy + 2.7, cz - d / 2 + 0.3]}>
        <boxGeometry args={[1.4, 0.06, 0.06]} />
        <meshBasicMaterial color="#000" />
      </mesh>
    </group>
  );
}
