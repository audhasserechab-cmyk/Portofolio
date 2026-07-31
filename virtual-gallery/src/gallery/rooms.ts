// Original room layouts for the virtual gallery. Palette and mood are
// warm/minimalist, but furniture composition and room count are original —
// not a copy of any specific reference reel or third-party design.

export type FurniturePiece = {
  kind: "block" | "cylinder" | "plane" | "sphere";
  position: [number, number, number];
  size: [number, number, number];
  color: string;
  rotationY?: number;
  emissive?: string;
  emissiveIntensity?: number;
};

export type RoomDef = {
  id: string;
  label: string;
  center: [number, number, number];
  size: [number, number]; // width (x), depth (z)
  wallColor: string;
  floorColor: string;
  accentLight: string;
  furniture: FurniturePiece[];
  cameraTarget: [number, number, number];
  cameraPos: [number, number, number];
};

const ROOM_DEPTH = 8;
const ROOM_WIDTH = 9;
const GAP = 1.5;

export const rooms: RoomDef[] = [
  {
    id: "entry",
    label: "Entry Atrium",
    center: [0, 0, 0],
    size: [ROOM_WIDTH, ROOM_DEPTH],
    wallColor: "#2b2622",
    floorColor: "#8a7a68",
    accentLight: "#ffb37a",
    cameraPos: [0, 3.2, 6.5],
    cameraTarget: [0, 1.2, 0],
    furniture: [
      // circular reception desk, off-center (deliberately different from a
      // straight console-against-wall layout)
      { kind: "cylinder", position: [1.6, 0.45, -1.2], size: [1.1, 0.9, 1.1], color: "#3b2f27" },
      { kind: "cylinder", position: [1.6, 0.95, -1.2], size: [1.15, 0.06, 1.15], color: "#c9a97e" },
      // slatted screen wall
      ...Array.from({ length: 6 }).map((_, i) => ({
        kind: "block" as const,
        position: [-3.2 + i * 0.35, 1.1, -3.4] as [number, number, number],
        size: [0.12, 2.2, 0.12] as [number, number, number],
        color: "#6b5947",
      })),
      // low bench
      { kind: "block", position: [-2.6, 0.28, 1.4], size: [2.4, 0.16, 0.7], color: "#4a3d33" },
      { kind: "cylinder", position: [-3.5, 0.15, 1.4], size: [0.08, 0.28, 0.08], color: "#1c1815" },
      { kind: "cylinder", position: [-1.7, 0.15, 1.4], size: [0.08, 0.28, 0.08], color: "#1c1815" },
      // large floor planter, corner
      { kind: "cylinder", position: [3.5, 0.35, 3], size: [0.45, 0.7, 0.45], color: "#3a3128" },
      { kind: "sphere", position: [3.5, 1.1, 3], size: [0.6, 0.6, 0.6], color: "#3d5a3f" },
    ],
  },
  {
    id: "lounge",
    label: "Lounge",
    center: [ROOM_WIDTH + GAP, 0, 0],
    size: [ROOM_WIDTH, ROOM_DEPTH],
    wallColor: "#332a24",
    floorColor: "#6f6055",
    accentLight: "#ff9c5c",
    cameraPos: [ROOM_WIDTH + GAP, 2.6, 6],
    cameraTarget: [ROOM_WIDTH + GAP, 1, 0],
    furniture: [
      // pair of angled lounge chairs facing each other (not a single sofa)
      { kind: "block", position: [ROOM_WIDTH + GAP - 1.6, 0.4, -1.5], size: [1.1, 0.8, 1.1], color: "#8a5a3c", rotationY: 0.5 },
      { kind: "block", position: [ROOM_WIDTH + GAP + 1.6, 0.4, 0.5], size: [1.1, 0.8, 1.1], color: "#8a5a3c", rotationY: -2.6 },
      // sculptural side table between them
      { kind: "cylinder", position: [ROOM_WIDTH + GAP, 0.3, -0.5], size: [0.35, 0.6, 0.35], color: "#1d1a17" },
      // floor lamp
      { kind: "cylinder", position: [ROOM_WIDTH + GAP - 3.2, 1.1, -2.6], size: [0.04, 2.2, 0.04], color: "#c9a97e" },
      { kind: "sphere", position: [ROOM_WIDTH + GAP - 3.2, 2.2, -2.6], size: [0.28, 0.28, 0.28], color: "#ffd9a0", emissive: "#ffb46a", emissiveIntensity: 1.4 },
      // wall art, two staggered panels rather than one centered piece
      { kind: "plane", position: [ROOM_WIDTH + GAP - 2.5, 1.6, -3.9], size: [1.4, 1.9, 0.05], color: "#4a4038" },
      { kind: "plane", position: [ROOM_WIDTH + GAP + 0.5, 1.2, -3.9], size: [1.1, 1.3, 0.05], color: "#7a5a42" },
    ],
  },
  {
    id: "hearth",
    label: "Hearth Room",
    center: [(ROOM_WIDTH + GAP) * 2, 0, 0],
    size: [ROOM_WIDTH, ROOM_DEPTH],
    wallColor: "#2a2420",
    floorColor: "#7d6c5b",
    accentLight: "#ff7a3c",
    cameraPos: [(ROOM_WIDTH + GAP) * 2, 2.8, 6.2],
    cameraTarget: [(ROOM_WIDTH + GAP) * 2, 1.1, -1],
    furniture: [
      // sunken fireplace, off to one side rather than dead-center
      { kind: "block", position: [(ROOM_WIDTH + GAP) * 2 - 2.4, 0.9, -3.7], size: [2, 1.6, 0.4], color: "#161311" },
      { kind: "block", position: [(ROOM_WIDTH + GAP) * 2 - 2.4, 0.55, -3.55], size: [1.3, 0.5, 0.15], color: "#ff6a2c", emissive: "#ff5a1e", emissiveIntensity: 2 },
      // curved bench seating instead of a boxy sectional
      ...Array.from({ length: 4 }).map((_, i) => {
        const angle = (i / 3) * Math.PI * 0.6 + 0.3;
        const r = 2.3;
        return {
          kind: "block" as const,
          position: [
            (ROOM_WIDTH + GAP) * 2 + Math.cos(angle) * r,
            0.32,
            0.6 + Math.sin(angle) * r,
          ] as [number, number, number],
          size: [0.9, 0.2, 0.7] as [number, number, number],
          color: "#5c4a3a",
          rotationY: angle,
        };
      }),
      // single sculptural stone stool as a centerpiece, not a coffee table
      { kind: "cylinder", position: [(ROOM_WIDTH + GAP) * 2, 0.25, 1.2], size: [0.5, 0.45, 0.5], color: "#9c9086" },
    ],
  },
];

export const roomGap = GAP;
export const roomSpan = ROOM_WIDTH + GAP;
