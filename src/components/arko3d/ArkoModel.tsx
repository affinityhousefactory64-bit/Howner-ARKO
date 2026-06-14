"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { makeSeamTexture, COLORS } from "./materials";

/* ============================================================
   ARKO — modèle paramétrique fidèle aux renders 2023.
   Repère : origine au sol, centre. X = longueur (10 m),
   Z = profondeur (4 m), Y = hauteur. Façade (baie) vers +Z.
   ============================================================ */

const L = 10; // longueur
const D = 4; // profondeur
const H = 2.6; // hauteur murs
const LIFT = 0.42; // pilotis
const WT = 0.12; // épaisseur murs
const SLAB = 0.3; // dalle toit
const FLOOR = 0.2; // dalle plancher

const xL = -L / 2; // -5
const xR = L / 2; // +5
const zF = D / 2; // +2 (façade)
const zB = -D / 2; // -2 (arrière)
const floorTop = LIFT;
const wallTop = LIFT + H;

// Loggia (angle vitré en retrait), coin avant-gauche — chambre agrandie (40 m²)
const LOG_X = xL + 2.9; // -2.1 : limite droite de la loggia (chambre plus large)
const LOG_Z = zF - 1.5; // +0.5 : fond vitré (recul de 1,5 m)

// Baie coulissante (séjour-cuisine ouvert, étiré vers la droite)
const BAY_X0 = 0.3;
const BAY_X1 = 4.5;
const BAY_TOP = floorTop + 2.25;

// Bandeau de fenêtres (arrière)
const WIN_SILL = floorTop + 1.2;
const WIN_HEAD = floorTop + 1.95;
const REAR_WINS: [number, number][] = [
  [-4.4, -3.6], // chambre
  [-1.0, 0.8], // paysage
  [1.4, 2.2],
  [2.8, 3.6],
];

type Mat = THREE.Material;

function Box({
  name,
  position,
  size,
  material,
  castShadow = true,
  receiveShadow = true,
}: {
  name?: string;
  position: [number, number, number];
  size: [number, number, number];
  material: Mat | Mat[];
  castShadow?: boolean;
  receiveShadow?: boolean;
}) {
  return (
    <mesh
      name={name}
      position={position}
      castShadow={castShadow}
      receiveShadow={receiveShadow}
      material={material}
    >
      <boxGeometry args={size} />
    </mesh>
  );
}

export function ArkoModel({
  cladding = "anthracite",
  showDeck = true,
  showInterior = true,
}: {
  cladding?: keyof typeof COLORS.cladding;
  showDeck?: boolean;
  showInterior?: boolean;
}) {
  const M = useMemo(() => {
    const seam = makeSeamTexture();
    const claddingMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(COLORS.cladding[cladding]),
      map: seam,
      roughness: 0.74,
      metalness: 0.08,
    });
    const claddingH = claddingMat.clone(); // seams horizontaux (fascia/soffite)
    const seamH = seam.clone();
    seamH.rotation = Math.PI / 2;
    seamH.center.set(0.5, 0.5);
    claddingH.map = seamH;

    const glass = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#11171a"),
      roughness: 0.06,
      metalness: 0,
      transmission: 0.0,
      transparent: true,
      opacity: 0.42,
      envMapIntensity: 1.4,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
    });
    const frame = new THREE.MeshStandardMaterial({
      color: COLORS.frame,
      roughness: 0.5,
      metalness: 0.2,
    });
    const deck = new THREE.MeshStandardMaterial({
      color: COLORS.deck,
      roughness: 0.82,
      metalness: 0,
    });
    const concrete = new THREE.MeshStandardMaterial({
      color: COLORS.concrete,
      roughness: 0.9,
    });
    const wood = new THREE.MeshStandardMaterial({
      color: COLORS.woodInterior,
      roughness: 0.7,
    });
    const dark = new THREE.MeshStandardMaterial({
      color: "#23262499",
      roughness: 0.6,
      transparent: true,
      opacity: 0.85,
    });
    return { claddingMat, claddingH, glass, frame, deck, concrete, wood, dark };
  }, [cladding]);

  // Helper : pan de mur vertical (bardage) Z constant
  const clad = M.claddingMat;

  return (
    <group name="ARKO" dispose={null}>
      {/* ---------- PILOTIS ---------- */}
      <group name="pilotis">
        {[
          [xL + 0.5, zF - 0.5],
          [xL + 0.5, zB + 0.5],
          [0, zF - 0.5],
          [0, zB + 0.5],
          [xR - 0.5, zF - 0.5],
          [xR - 0.5, zB + 0.5],
        ].map(([x, z], i) => (
          <Box
            key={i}
            name={`pilotis-${i}`}
            position={[x, LIFT / 2, z]}
            size={[0.12, LIFT, 0.12]}
            material={M.frame}
          />
        ))}
      </group>

      {/* ---------- DALLE PLANCHER ---------- */}
      <Box
        name="dalle-plancher"
        position={[0, floorTop - FLOOR / 2, 0]}
        size={[L, FLOOR, D]}
        material={M.concrete}
      />
      {showInterior && (
        <Box
          name="sol-interieur"
          position={[0, floorTop + 0.005, 0]}
          size={[L - 2 * WT, 0.02, D - 2 * WT]}
          material={M.wood}
          castShadow={false}
        />
      )}

      {/* ---------- COQUE : MURS BARDÉS ---------- */}
      <group name="coque">
        {/* Mur arrière (Z-) : bandeau de fenêtres */}
        <group name="mur-arriere">
          {/* allège (sous fenêtres) pleine largeur */}
          <Box position={[0, (floorTop + WIN_SILL) / 2, zB + WT / 2]} size={[L, WIN_SILL - floorTop, WT]} material={clad} />
          {/* linteau (au-dessus) pleine largeur */}
          <Box position={[0, (WIN_HEAD + wallTop) / 2, zB + WT / 2]} size={[L, wallTop - WIN_HEAD, WT]} material={clad} />
          {/* trumeaux entre fenêtres (hauteur du bandeau) */}
          {((): [number, number][] => {
            const segs: [number, number][] = [];
            let cur = xL;
            for (const [a, b] of REAR_WINS) {
              segs.push([cur, a]);
              cur = b;
            }
            segs.push([cur, xR]);
            return segs;
          })().map(([a, b], i) =>
            b - a > 0.001 ? (
              <Box
                key={i}
                position={[(a + b) / 2, (WIN_SILL + WIN_HEAD) / 2, zB + WT / 2]}
                size={[b - a, WIN_HEAD - WIN_SILL, WT]}
                material={clad}
              />
            ) : null,
          )}
          {/* vitrages du bandeau */}
          <group name="vitrages-bandeau">
            {REAR_WINS.map(([a, b], i) => (
              <Box
                key={i}
                name={`fenetre-${i}`}
                position={[(a + b) / 2, (WIN_SILL + WIN_HEAD) / 2, zB + WT / 2]}
                size={[b - a, WIN_HEAD - WIN_SILL, 0.04]}
                material={M.glass}
                castShadow={false}
              />
            ))}
          </group>
        </group>

        {/* Mur droit (X+) plein */}
        <Box name="mur-droit" position={[xR - WT / 2, wallTop / 2 + floorTop / 2, 0]} size={[WT, H, D]} material={clad} />

        {/* Mur gauche (X-) : partie arrière (la partie avant = loggia) */}
        <Box
          name="mur-gauche"
          position={[xL + WT / 2, wallTop / 2 + floorTop / 2, (zB + LOG_Z) / 2]}
          size={[WT, H, LOG_Z - zB]}
          material={clad}
        />

        {/* Mur façade (Z+) hors loggia et hors baie */}
        <group name="mur-facade">
          {/* segment entre joue loggia et baie */}
          <Box position={[(LOG_X + BAY_X0) / 2, wallTop / 2 + floorTop / 2, zF - WT / 2]} size={[BAY_X0 - LOG_X, H, WT]} material={clad} />
          {/* segment à droite de la baie */}
          <Box position={[(BAY_X1 + xR) / 2, wallTop / 2 + floorTop / 2, zF - WT / 2]} size={[xR - BAY_X1, H, WT]} material={clad} />
          {/* linteau au-dessus de la baie */}
          <Box position={[(BAY_X0 + BAY_X1) / 2, (BAY_TOP + wallTop) / 2, zF - WT / 2]} size={[BAY_X1 - BAY_X0, wallTop - BAY_TOP, WT]} material={clad} />
        </group>

        {/* Baie coulissante (2 vantaux) */}
        <group name="baie-coulissante">
          <Box name="baie-1" position={[(BAY_X0 + 2.4) / 2, (floorTop + BAY_TOP) / 2, zF - WT / 2]} size={[2.4 - BAY_X0, BAY_TOP - floorTop, 0.05]} material={M.glass} castShadow={false} />
          <Box name="baie-2" position={[(2.4 + BAY_X1) / 2, (floorTop + BAY_TOP) / 2, zF - WT / 2 - 0.06]} size={[BAY_X1 - 2.4, BAY_TOP - floorTop, 0.05]} material={M.glass} castShadow={false} />
          {/* montant central */}
          <Box position={[2.4, (floorTop + BAY_TOP) / 2, zF - WT / 2]} size={[0.06, BAY_TOP - floorTop, 0.1]} material={M.frame} castShadow={false} />
        </group>
      </group>

      {/* ---------- LOGGIA : angle vitré en retrait ---------- */}
      <group name="loggia">
        {/* joue droite (bardage) */}
        <Box name="loggia-joue" position={[LOG_X - WT / 2, wallTop / 2 + floorTop / 2, (LOG_Z + zF) / 2]} size={[WT, H, zF - LOG_Z]} material={clad} />
        {/* vitrage de fond (recul) */}
        <Box name="loggia-vitre-fond" position={[(xL + LOG_X) / 2, wallTop / 2 + floorTop / 2, LOG_Z]} size={[LOG_X - xL, H, 0.05]} material={M.glass} castShadow={false} />
        {/* vitrage latéral gauche (angle) */}
        <Box name="loggia-vitre-cote" position={[xL + WT / 2, wallTop / 2 + floorTop / 2, (LOG_Z + zF) / 2]} size={[0.05, H, zF - LOG_Z]} material={M.glass} castShadow={false} />
        {/* sol béton de la loggia (affleurant, léger seuil vers la terrasse) */}
        <Box name="loggia-sol" position={[(xL + LOG_X) / 2, floorTop - 0.05, (LOG_Z + zF) / 2]} size={[LOG_X - xL, 0.06, zF - LOG_Z]} material={M.concrete} />
      </group>

      {/* ---------- TOIT (dalle + acrotère bardé) ---------- */}
      <group name="toit">
        <Box name="dalle-toit" position={[0, wallTop + SLAB / 2, 0.06]} size={[L + 0.3, SLAB, D + 0.42]} material={M.claddingH} />
        {/* acrotère : fin relevé sur le pourtour */}
        <Box name="acrotere-arr" position={[0, wallTop + SLAB + 0.09, zB - 0.18]} size={[L + 0.3, 0.18, 0.08]} material={M.claddingH} />
        <Box name="acrotere-av" position={[0, wallTop + SLAB + 0.09, zF + 0.18]} size={[L + 0.3, 0.18, 0.08]} material={M.claddingH} />
        <Box name="acrotere-g" position={[xL - 0.11, wallTop + SLAB + 0.09, 0.06]} size={[0.08, 0.18, D + 0.42]} material={M.claddingH} />
        <Box name="acrotere-d" position={[xR + 0.11, wallTop + SLAB + 0.09, 0.06]} size={[0.08, 0.18, D + 0.42]} material={M.claddingH} />
      </group>

      {/* ---------- TERRASSE BOIS SUR PILOTIS ---------- */}
      {showDeck && (
        <group name="terrasse">
          <Box name="terrasse-plateau" position={[(LOG_X + xR) / 2, floorTop - 0.06, zF + 1.1] } size={[xR - LOG_X, 0.1, 2.2]} material={M.deck} />
          {[
            [LOG_X + 0.4, zF + 0.4],
            [LOG_X + 0.4, zF + 1.9],
            [xR - 0.4, zF + 0.4],
            [xR - 0.4, zF + 1.9],
            [(LOG_X + xR) / 2, zF + 1.9],
          ].map(([x, z], i) => (
            <Box key={i} name={`terrasse-pilotis-${i}`} position={[x, (floorTop - 0.1) / 2, z]} size={[0.1, floorTop - 0.1, 0.1]} material={M.frame} />
          ))}
        </group>
      )}

      {/* ---------- MOBILIER (repères, à travers le verre) ---------- */}
      {showInterior && (
        <group name="mobilier">
          {/* lit (chambre agrandie, côté loggia) */}
          <Box name="lit" position={[xL + 1.25, floorTop + 0.28, zB + 1.25]} size={[1.8, 0.45, 2.1]} material={M.dark} castShadow={false} />
          {/* bloc salle de bain (cœur, entre chambre et séjour) */}
          <Box name="bloc-bain" position={[-1.0, floorTop + 1.1, -0.2]} size={[1.4, 2.2, 1.9]} material={M.wood} castShadow={false} />
          {/* cuisine : linéaire le long du mur arrière (séjour-cuisine étiré) */}
          <Box name="cuisine-ilot" position={[2.6, floorTop + 0.45, zB + 0.45]} size={[4.0, 0.9, 0.65]} material={M.dark} castShadow={false} />
          {/* îlot/table bas dans le séjour ouvert */}
          <Box name="ilot" position={[2.9, floorTop + 0.42, 0.6]} size={[1.8, 0.85, 0.8]} material={M.dark} castShadow={false} />
        </group>
      )}
    </group>
  );
}
