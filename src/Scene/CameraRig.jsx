import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useRoomStore, DEFAULT_CAMERA_POSITION, DEFAULT_CAMERA_TARGET } from "../store/useRoomStore";

const TRANSITION_SECONDS = 1.1;

/**
 * Smoothly flies the camera back to the default framing whenever
 * `cameraResetSignal` changes (theme switch, Reset Room) - OrbitControls
 * itself has no notion of "animate to", so this drives camera.position and
 * controls.target by hand with a lerp in useFrame instead of just snapping.
 */
export default function CameraRig() {
  const cameraResetSignal = useRoomStore((state) => state.cameraResetSignal);
  const camera = useThree((state) => state.camera);
  const controls = useThree((state) => state.controls);

  const animatingRef = useRef(false);
  const elapsedRef = useRef(0);
  const startPositionRef = useRef(new THREE.Vector3());
  const startTargetRef = useRef(new THREE.Vector3());
  const targetPositionRef = useRef(new THREE.Vector3(...DEFAULT_CAMERA_POSITION));
  const targetLookAtRef = useRef(new THREE.Vector3(...DEFAULT_CAMERA_TARGET));

  const isFirstRun = useRef(true);

  useEffect(() => {
    // Skip the animation on initial mount - the camera already starts at the
    // default framing, there's nothing to fly from.
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }
    animatingRef.current = true;
    elapsedRef.current = 0;
    startPositionRef.current.copy(camera.position);
    if (controls) startTargetRef.current.copy(controls.target);
  }, [cameraResetSignal]);

  useFrame((_, delta) => {
    if (!animatingRef.current) return;

    elapsedRef.current += delta;
    const t = Math.min(elapsedRef.current / TRANSITION_SECONDS, 1);
    const eased = 1 - (1 - t) ** 3; // ease-out cubic - fast start, gentle settle

    camera.position.lerpVectors(startPositionRef.current, targetPositionRef.current, eased);
    if (controls) {
      controls.target.lerpVectors(startTargetRef.current, targetLookAtRef.current, eased);
      controls.update();
    }

    if (t >= 1) animatingRef.current = false;
  });

  return null;
}
