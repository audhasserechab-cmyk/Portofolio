import { Canvas } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { rooms } from "./rooms";
import { Room } from "./Room";
import { CameraRig } from "./CameraRig";

export function Scene({ activeRoomId }: { activeRoomId: string }) {
  const activeRoom = rooms.find((r) => r.id === activeRoomId) ?? rooms[0];

  return (
    <Canvas shadows camera={{ fov: 45 }}>
      <color attach="background" args={["#161311"]} />
      <fog attach="fog" args={["#161311", 8, 30]} />

      <ambientLight intensity={0.5} />
      <directionalLight
        position={[6, 10, 4]}
        intensity={0.7}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <hemisphereLight args={["#3a3128", "#0c0a08", 0.4]} />

      {rooms.map((room) => (
        <Room key={room.id} room={room} />
      ))}

      <ContactShadows position={[0, 0.01, 0]} opacity={0.5} scale={40} blur={2} far={4} />

      <CameraRig activeRoom={activeRoom} />
    </Canvas>
  );
}
