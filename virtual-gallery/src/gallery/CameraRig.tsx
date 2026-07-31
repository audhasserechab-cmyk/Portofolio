import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import type { RoomDef } from "./rooms";

export function CameraRig({ activeRoom }: { activeRoom: RoomDef }) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(...activeRoom.cameraPos));
  const targetLook = useRef(new THREE.Vector3(...activeRoom.cameraTarget));
  const lookAt = useRef(new THREE.Vector3(...activeRoom.cameraTarget));

  targetPos.current.set(...activeRoom.cameraPos);
  targetLook.current.set(...activeRoom.cameraTarget);

  useFrame((_, delta) => {
    const t = 1 - Math.pow(0.001, delta);
    camera.position.lerp(targetPos.current, t);
    lookAt.current.lerp(targetLook.current, t);
    camera.lookAt(lookAt.current);
  });

  return null;
}
