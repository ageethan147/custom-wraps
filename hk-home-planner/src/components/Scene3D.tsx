"use client";

import { Suspense, useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Text, Environment } from "@react-three/drei";
import * as THREE from "three";
import { Room, PlacedFurniture, FurnitureItem, DesignStyle } from "@/types";
import { getRotatedDimensions } from "@/lib/utils";

const MM = 0.001;
const WALL_HEIGHT = 2.8;

function Room3D({
  room,
  style,
}: {
  room: Room;
  style: DesignStyle;
}) {
  const roomType = room.id.replace(/\d/g, "");
  const floorColor =
    style.roomColors[roomType] || style.roomColors[room.id] || style.floorColor;

  return (
    <group position={[room.x * MM, 0, room.y * MM]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[room.width * MM, room.height * MM]} />
        <meshStandardMaterial color={floorColor} />
      </mesh>

      <mesh position={[room.width * MM / 2, WALL_HEIGHT / 2, 0]}>
        <boxGeometry args={[room.width * MM, WALL_HEIGHT, 0.05]} />
        <meshStandardMaterial color={style.wallColor} transparent opacity={0.3} />
      </mesh>
      <mesh position={[room.width * MM / 2, WALL_HEIGHT / 2, room.height * MM]}>
        <boxGeometry args={[room.width * MM, WALL_HEIGHT, 0.05]} />
        <meshStandardMaterial color={style.wallColor} transparent opacity={0.3} />
      </mesh>
      <mesh position={[0, WALL_HEIGHT / 2, room.height * MM / 2]}>
        <boxGeometry args={[0.05, WALL_HEIGHT, room.height * MM]} />
        <meshStandardMaterial color={style.wallColor} transparent opacity={0.3} />
      </mesh>
      <mesh position={[room.width * MM, WALL_HEIGHT / 2, room.height * MM / 2]}>
        <boxGeometry args={[0.05, WALL_HEIGHT, room.height * MM]} />
        <meshStandardMaterial color={style.wallColor} transparent opacity={0.3} />
      </mesh>

      <Text
        position={[room.width * MM / 2, 0.05, room.height * MM / 2]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.15}
        color="#555"
        anchorX="center"
        anchorY="middle"
      >
        {room.name}
      </Text>
    </group>
  );
}

function Furniture3D({
  placed,
  furniture,
  style,
}: {
  placed: PlacedFurniture;
  furniture: FurnitureItem;
  style: DesignStyle;
}) {
  const dims = getRotatedDimensions(
    furniture.width,
    furniture.height,
    placed.rotation
  );
  const depth = furniture.depth || 800;
  const height3d =
    furniture.category === "bed"
      ? 0.5
      : furniture.category === "sofa"
        ? 0.85
        : furniture.category === "table"
          ? 0.75
          : furniture.category === "storage"
            ? 2.0
            : 0.9;

  return (
    <mesh
      position={[
        (placed.x + dims.width / 2) * MM,
        height3d / 2,
        (placed.y + dims.height / 2) * MM,
      ]}
      castShadow
      receiveShadow
    >
      <boxGeometry
        args={[dims.width * MM, height3d, dims.height * MM]}
      />
      <meshStandardMaterial
        color={style.furnitureTint}
        roughness={0.6}
        metalness={style.id === "luxury" || style.id === "industrial" ? 0.4 : 0.1}
      />
    </mesh>
  );
}

function Scene({
  rooms,
  placedFurniture,
  furnitureCatalog,
  style,
}: {
  rooms: Room[];
  placedFurniture: PlacedFurniture[];
  furnitureCatalog: FurnitureItem[];
  style: DesignStyle;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.05;
    }
  });

  const center = useMemo(() => {
    const maxX = Math.max(...rooms.map((r) => r.x + r.width));
    const maxY = Math.max(...rooms.map((r) => r.y + r.height));
    return { x: maxX * MM / 2, z: maxY * MM / 2 };
  }, [rooms]);

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 8, 5]} intensity={1} castShadow />
      <Environment preset="apartment" />

      <group ref={groupRef} position={[-center.x, 0, -center.z]}>
        {rooms.map((room) => (
          <Room3D key={room.id} room={room} style={style} />
        ))}
        {placedFurniture.map((placed) => {
          const furniture = furnitureCatalog.find(
            (f) => f.id === placed.furnitureId
          );
          if (!furniture) return null;
          return (
            <Furniture3D
              key={placed.id}
              placed={placed}
              furniture={furniture}
              style={style}
            />
          );
        })}
      </group>

      <OrbitControls
        makeDefault
        minPolarAngle={0.2}
        maxPolarAngle={Math.PI / 2.2}
        minDistance={2}
        maxDistance={20}
      />
    </>
  );
}

interface Scene3DProps {
  rooms: Room[];
  placedFurniture: PlacedFurniture[];
  furnitureCatalog: FurnitureItem[];
  style: DesignStyle;
}

export default function Scene3D({
  rooms,
  placedFurniture,
  furnitureCatalog,
  style,
}: Scene3DProps) {
  return (
    <div className="relative h-[500px] w-full overflow-hidden rounded-xl bg-gradient-to-b from-stone-100 to-stone-200">
      <Canvas
        shadows
        camera={{ position: [5, 6, 5], fov: 50 }}
        style={{ width: "100%", height: "100%" }}
      >
        <Suspense fallback={null}>
          <Scene
            rooms={rooms}
            placedFurniture={placedFurniture}
            furnitureCatalog={furnitureCatalog}
            style={style}
          />
        </Suspense>
      </Canvas>
      <div className="absolute bottom-3 left-3 rounded-lg bg-black/50 px-3 py-1.5 text-xs text-white backdrop-blur-sm">
        🖱️ 拖動旋轉 · 滾輪縮放
      </div>
    </div>
  );
}
