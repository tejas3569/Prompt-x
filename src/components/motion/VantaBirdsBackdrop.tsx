"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { isPageVisible, subscribeVisibility } from "@/lib/motion/runtime";
import { cn } from "@/lib/utils/cn";

export interface VantaBirdsBackdropProps {
  /** Enable interactive mouse steering / flock evasion. */
  mouseControls?: boolean;
  /** Enable gentle passive touch deflection without blocking page scroll. */
  touchControls?: boolean;
  /** Desktop density multiplier (matches Vanta scale option). */
  scale?: number;
  /** Mobile density multiplier (matches Vanta scaleMobile option). */
  scaleMobile?: number;
  /** Primary flock accent hex (defaults to Skillwick vermilion seal). */
  color1?: string;
  /** Secondary flock ink hex (defaults to Skillwick espresso ink). */
  color2?: string;
  /** Tertiary warm highlight hex (defaults to aged brass / ochre). */
  color3?: string;
  /** Background fog/blend color matching the surrounding parchment surface. */
  backgroundColor?: string;
  className?: string;
}

interface BirdAgent {
  flockId: number;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  acc: THREE.Vector3;
  phase: number;
  flapSpeed: number;
  wingSpan: number;
  bodyLen: number;
  maxSpeed: number;
  maxSteer: number;
  baseColor: THREE.Color;
  accentColor: THREE.Color;
}

// 8 triangles (24 vertices) per bird: sleek Vanta-authentic origami swallow
// (tapered fuselage + swept articulated flapping wings + forked swallow tail fins)
const TRIS_PER_BIRD = 8;
const VERTS_PER_BIRD = TRIS_PER_BIRD * 3;

function seeded(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

/**
 * High-craft 3D Vanta-style Birds flocking background built natively on the
 * installed `three` package (CSP-safe, zero external CDN scripts, zero extra
 * dependencies, single draw-call BufferGeometry, transparent parchment blend).
 *
 * Uses Craig Reynolds 3D boids (separation, alignment, cohesion) with graceful
 * soaring/flapping origami wing kinematics, depth fog harmonized into `#F3EAD9`,
 * pointer avoidance, click scatter impulses, and a crisp Canvas 2D fallback.
 */
export function VantaBirdsBackdrop({
  mouseControls = true,
  touchControls = true,
  scale = 1.0,
  scaleMobile = 1.0,
  color1 = "#B83C0E",
  color2 = "#2A1E16",
  color3 = "#9E661A",
  backgroundColor = "#F3EAD9",
  className,
}: VantaBirdsBackdropProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = Math.max(1, host.clientWidth);
    let height = Math.max(1, host.clientHeight);
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let isMobile = width < 640;

    const activeScale = isMobile ? scaleMobile : scale;
    const baseCount = isMobile ? 34 : 62;
    const birdCount = Math.max(20, Math.min(90, Math.round(baseCount * activeScale)));

    const cPrimary = new THREE.Color(color1);
    const cInk = new THREE.Color(color2);
    const cBrass = new THREE.Color(color3);
    const cSun = new THREE.Color("#FFFDF6");
    const cBg = new THREE.Color(backgroundColor);

    const bounds = {
      x: isMobile ? 220 : 410,
      y: isMobile ? 235 : 225,
      zNear: 95,
      zFar: -260,
    };

    const createAgents = (): BirdAgent[] => {
      const list: BirdAgent[] = [];
      for (let i = 0; i < birdCount; i++) {
        // Spread birds across natural sweeping diagonal sub-flocks immediately on frame 0
        // so the very first reveal looks balanced and airy rather than clumped at center.
        const band = i % 3;
        const spreadX =
          band === 0
            ? -bounds.x * (0.28 + seeded(i + 3) * 0.68)
            : band === 1
              ? bounds.x * (0.24 + seeded(i + 7) * 0.72)
              : (seeded(i + 11) - 0.5) * bounds.x * 1.65;
        const spreadY =
          band === 2
            ? (seeded(i + 19) > 0.5 ? 1 : -1) * bounds.y * (0.38 + seeded(i + 23) * 0.54)
            : (seeded(i + 29) - 0.5) * bounds.y * 1.48;
        const spreadZ = bounds.zFar * 0.85 + seeded(i + 37) * (bounds.zNear - bounds.zFar * 0.85);

        const mixT = seeded(i + 53);
        const baseColor = new THREE.Color();
        if (mixT < 0.42) {
          baseColor.copy(cInk).lerp(cPrimary, seeded(i + 61) * 0.35);
        } else if (mixT < 0.78) {
          baseColor.copy(cPrimary).lerp(cBrass, seeded(i + 71) * 0.55);
        } else {
          baseColor.copy(cBrass).lerp(cInk, 0.28 + seeded(i + 79) * 0.25);
        }
        const accentColor = baseColor.clone().lerp(cSun, 0.26);

        const speed = 1.55 + seeded(i + 97) * 1.15;
        const yaw = (band === 0 ? 0.25 : band === 1 ? Math.PI - 0.25 : 0.4) + (seeded(i + 109) - 0.5) * 0.9;
        list.push({
          flockId: band,
          pos: new THREE.Vector3(spreadX, spreadY, spreadZ),
          vel: new THREE.Vector3(
            Math.cos(yaw) * speed,
            (seeded(i + 113) - 0.5) * 0.55,
            Math.sin(yaw) * speed * 0.6
          ),
          acc: new THREE.Vector3(),
          phase: seeded(i + 131) * Math.PI * 2,
          flapSpeed: 0.16 + seeded(i + 149) * 0.08,
          wingSpan: (isMobile ? 12 : 14) + seeded(i + 157) * (isMobile ? 7 : 9),
          bodyLen: (isMobile ? 8.5 : 10) + seeded(i + 163) * 4.5,
          maxSpeed: 2.35 + seeded(i + 173) * 1.35,
          maxSteer: 0.055 + seeded(i + 181) * 0.035,
          baseColor,
          accentColor,
        });
      }
      return list;
    };

    const birds = createAgents();

    const pointer = {
      world: new THREE.Vector3(9999, 9999, 0),
      targetNdcX: 99,
      targetNdcY: 99,
      active: 0,
      inside: false,
      scatterBurst: 0,
    };

    const tmpDiff = new THREE.Vector3();
    const tmpSep = new THREE.Vector3();
    const tmpAli = new THREE.Vector3();
    const tmpCoh = new THREE.Vector3();
    const tmpSteer = new THREE.Vector3();
    const tmpGoal = new THREE.Vector3();
    const tmpFwd = new THREE.Vector3();
    const tmpRight = new THREE.Vector3();
    const tmpUp = new THREE.Vector3();
    const worldUp = new THREE.Vector3(0, 1, 0);
    const tmpColor = new THREE.Color();

    const stepBoids = (dtScale: number, t: number) => {
      const neighborRadius = isMobile ? 68 : 92;
      const neighborRadiusSq = neighborRadius * neighborRadius;
      const sepRadius = isMobile ? 48 : 66;
      const sepRadiusSq = sepRadius * sepRadius;

      // Three independent soaring sky lanes so origami swallows gracefully grace
      // left, right, upper, and lower sky simultaneously — never clumping in one wad.
      const goals = [
        new THREE.Vector3(
          -bounds.x * 0.56 + Math.sin(t * 0.22) * bounds.x * 0.26,
          bounds.y * 0.34 + Math.cos(t * 0.19) * bounds.y * 0.28,
          Math.sin(t * 0.14) * 75 - 10
        ),
        new THREE.Vector3(
          bounds.x * 0.56 + Math.cos(t * 0.20 + 1.1) * bounds.x * 0.26,
          bounds.y * 0.16 + Math.sin(t * 0.24 + 0.6) * bounds.y * 0.38,
          Math.cos(t * 0.16 + 0.9) * 85 - 25
        ),
        new THREE.Vector3(
          Math.sin(t * 0.18 + 2.4) * bounds.x * 0.68,
          -bounds.y * 0.36 + Math.cos(t * 0.21 + 1.5) * bounds.y * 0.28,
          Math.sin(t * 0.13 + 2.1) * 70 - 30
        ),
      ];

      for (let i = 0; i < birds.length; i++) {
        const b = birds[i];
        tmpSep.set(0, 0, 0);
        tmpAli.set(0, 0, 0);
        tmpCoh.set(0, 0, 0);
        let aliCount = 0;
        let cohCount = 0;
        let sepCount = 0;

        for (let j = 0; j < birds.length; j++) {
          if (i === j) continue;
          const o = birds[j];
          tmpDiff.subVectors(b.pos, o.pos);
          const dSq = tmpDiff.lengthSq();
          if (dSq > neighborRadiusSq || dSq < 0.0001) continue;

          // Keep crisp airy spacing from ALL birds across the sky
          if (dSq < sepRadiusSq) {
            const inv = 1 / Math.max(10, Math.sqrt(dSq));
            tmpSep.addScaledVector(tmpDiff, inv * inv * 22);
            sepCount++;
          }
          // Align & gently cohere only within the same sub-flock
          if (o.flockId === b.flockId) {
            tmpAli.add(o.vel);
            aliCount++;
            tmpCoh.add(o.pos);
            cohCount++;
          }
        }

        b.acc.set(0, 0, 0);

        if (sepCount > 0) {
          tmpSep.multiplyScalar(1 / sepCount);
          if (tmpSep.lengthSq() > b.maxSteer * b.maxSteer * 3.2) {
            tmpSep.setLength(b.maxSteer * 1.85);
          }
          b.acc.addScaledVector(tmpSep, 1.85);
        }

        if (aliCount > 0) {
          tmpAli.multiplyScalar(1 / aliCount);
          tmpSteer.copy(tmpAli).setLength(b.maxSpeed).sub(b.vel);
          if (tmpSteer.lengthSq() > b.maxSteer * b.maxSteer) {
            tmpSteer.setLength(b.maxSteer);
          }
          b.acc.addScaledVector(tmpSteer, 0.72);
        }

        if (cohCount > 0) {
          tmpCoh.multiplyScalar(1 / cohCount).sub(b.pos);
          tmpSteer.copy(tmpCoh).setLength(b.maxSpeed).sub(b.vel);
          if (tmpSteer.lengthSq() > b.maxSteer * b.maxSteer) {
            tmpSteer.setLength(b.maxSteer);
          }
          b.acc.addScaledVector(tmpSteer, 0.22);
        }

        // Gentle glide around each sub-flock's open sky lane
        tmpGoal.copy(goals[b.flockId]);
        tmpDiff.subVectors(tmpGoal, b.pos);
        const goalDist = tmpDiff.length();
        if (goalDist > 1) {
          b.acc.addScaledVector(tmpDiff, 0.00024);
        }

        // Subtle individual wander so every bird draws its own organic arc
        b.acc.x += Math.sin(t * 0.48 + b.phase * 1.7 + i * 0.9) * 0.012;
        b.acc.y += Math.cos(t * 0.42 + b.phase * 1.3 + i * 1.1) * 0.009;

        // Soft invisible sky-cage turning forces
        const margin = 64;
        if (b.pos.x > bounds.x - margin) b.acc.x -= (b.pos.x - (bounds.x - margin)) * 0.0042;
        if (b.pos.x < -bounds.x + margin) b.acc.x += (-bounds.x + margin - b.pos.x) * 0.0042;
        if (b.pos.y > bounds.y - margin * 0.8) b.acc.y -= (b.pos.y - (bounds.y - margin * 0.8)) * 0.0052;
        if (b.pos.y < -bounds.y + margin * 0.8) b.acc.y += (-bounds.y + margin * 0.8 - b.pos.y) * 0.0052;
        if (b.pos.z > bounds.zNear - 45) b.acc.z -= (b.pos.z - (bounds.zNear - 45)) * 0.0065;
        if (b.pos.z < bounds.zFar + 45) b.acc.z += (bounds.zFar + 45 - b.pos.z) * 0.0065;

        // Interactive cursor/touch evasion (Vanta repulsor behavior + gentle swirl)
        if (pointer.active > 0.02) {
          tmpDiff.subVectors(b.pos, pointer.world);
          // Match primarily on X/Y screen plane with generous Z allowance
          const planarDist = Math.hypot(tmpDiff.x, tmpDiff.y);
          const avoidR = (isMobile ? 120 : 175) * (1 + pointer.scatterBurst * 0.7);
          if (planarDist < avoidR && planarDist > 0.5) {
            const falloff = 1 - planarDist / avoidR;
            const push = falloff * falloff * (0.28 + pointer.scatterBurst * 0.55) * pointer.active;
            tmpSteer.set(tmpDiff.x / planarDist, tmpDiff.y / planarDist, tmpDiff.z * 0.004);
            b.acc.addScaledVector(tmpSteer, push);
            // Subtle vortex curl so birds wheel dramatically instead of scattering rigidly
            b.acc.x += -tmpSteer.y * push * 0.28;
            b.acc.y += tmpSteer.x * push * 0.28;
          }
        }

        // Update velocity & clamp speed smoothly
        b.vel.addScaledVector(b.acc, dtScale);
        const speed = b.vel.length();
        const minSpeed = 1.15;
        if (speed > b.maxSpeed) {
          b.vel.multiplyScalar(b.maxSpeed / speed);
        } else if (speed < minSpeed) {
          b.vel.setLength(minSpeed);
        }

        // Keep flights mildly horizontal like elegant soaring silhouettes
        b.vel.y *= Math.pow(0.992, dtScale);

        b.pos.addScaledVector(b.vel, dtScale);

        // Faster wingbeats when climbing or fleeing pointer, graceful glide when descending
        const climbBoost = Math.max(0.55, Math.min(1.65, 1 + b.vel.y * 0.35 + pointer.scatterBurst * 0.55));
        b.phase = (b.phase + b.flapSpeed * climbBoost * dtScale) % (Math.PI * 2);
      }

      pointer.scatterBurst *= Math.pow(0.91, dtScale);
      if (pointer.scatterBurst < 0.01) pointer.scatterBurst = 0;
    };

    // Attempt WebGL Three.js renderer first
    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      renderer = null;
    }

    let scene: THREE.Scene | null = null;
    let camera: THREE.PerspectiveCamera | null = null;
    let geometry: THREE.BufferGeometry | null = null;
    let material: THREE.MeshBasicMaterial | null = null;
    let mesh: THREE.Mesh | null = null;
    let positions: Float32Array | null = null;
    let colorsArr: Float32Array | null = null;
    let ctx2d: CanvasRenderingContext2D | null = null;

    if (renderer) {
      renderer.setClearColor(0x000000, 0);
      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height, false);

      scene = new THREE.Scene();
      scene.fog = new THREE.Fog(cBg, 320, 840);

      camera = new THREE.PerspectiveCamera(48, width / height, 20, 1200);
      camera.position.set(0, 0, isMobile ? 430 : 410);
      camera.lookAt(0, 0, 0);

      const totalVerts = birdCount * VERTS_PER_BIRD;
      positions = new Float32Array(totalVerts * 3);
      colorsArr = new Float32Array(totalVerts * 3);

      geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute("color", new THREE.BufferAttribute(colorsArr, 3));

      material = new THREE.MeshBasicMaterial({
        vertexColors: true,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.78,
        fog: true,
        depthWrite: true,
      });

      mesh = new THREE.Mesh(geometry, material);
      mesh.frustumCulled = false;
      scene.add(mesh);
    } else {
      ctx2d = canvas.getContext("2d");
    }

    const writeTri = (
      arr: Float32Array,
      colArr: Float32Array,
      cursor: number,
      ax: number, ay: number, az: number,
      bx: number, by: number, bz: number,
      cx: number, cy: number, cz: number,
      r: number, g: number, b: number
    ) => {
      arr[cursor] = ax; arr[cursor + 1] = ay; arr[cursor + 2] = az;
      arr[cursor + 3] = bx; arr[cursor + 4] = by; arr[cursor + 5] = bz;
      arr[cursor + 6] = cx; arr[cursor + 7] = cy; arr[cursor + 8] = cz;
      colArr[cursor] = r; colArr[cursor + 1] = g; colArr[cursor + 2] = b;
      colArr[cursor + 3] = r; colArr[cursor + 4] = g; colArr[cursor + 5] = b;
      colArr[cursor + 6] = r; colArr[cursor + 7] = g; colArr[cursor + 8] = b;
      return cursor + 9;
    };

    const syncGeometry = () => {
      if (!positions || !colorsArr || !geometry) return;
      let p = 0;

      for (let i = 0; i < birds.length; i++) {
        const b = birds[i];
        tmpFwd.copy(b.vel).normalize();
        tmpRight.crossVectors(tmpFwd, worldUp);
        if (tmpRight.lengthSq() < 0.001) {
          tmpRight.set(1, 0, 0);
        } else {
          tmpRight.normalize();
        }
        tmpUp.crossVectors(tmpRight, tmpFwd).normalize();

        // Natural banking roll proportional to turning lateral velocity
        const bank = Math.max(-0.62, Math.min(0.62, b.acc.dot(tmpRight) * 7.5));
        if (Math.abs(bank) > 0.005) {
          const cb = Math.cos(bank);
          const sb = Math.sin(bank);
          const rx = tmpRight.x * cb + tmpUp.x * sb;
          const ry = tmpRight.y * cb + tmpUp.y * sb;
          const rz = tmpRight.z * cb + tmpUp.z * sb;
          const ux = tmpUp.x * cb - tmpRight.x * sb;
          const uy = tmpUp.y * cb - tmpRight.y * sb;
          const uz = tmpUp.z * cb - tmpRight.z * sb;
          tmpRight.set(rx, ry, rz);
          tmpUp.set(ux, uy, uz);
        }

        // Smooth organic wing articulation (upstroke/downstroke + forward sweep)
        const flap = Math.sin(b.phase);
        const wingY = flap * b.wingSpan * 0.62;
        const wingTipBack = -b.bodyLen * 0.42 - Math.abs(flap) * 2.2;
        const wingOut = b.wingSpan * (0.86 + 0.14 * Math.cos(b.phase));

        const px = b.pos.x;
        const py = b.pos.y;
        const pz = b.pos.z;
        const fx = tmpFwd.x, fy = tmpFwd.y, fz = tmpFwd.z;
        const rx = tmpRight.x, ry = tmpRight.y, rz = tmpRight.z;
        const ux = tmpUp.x, uy = tmpUp.y, uz = tmpUp.z;

        const len = b.bodyLen;
        const halfBody = len * 0.22;

        // Nose tip, mid-body shoulders, tail junction, forked swallow tail tips
        const noseX = px + fx * len * 0.95;
        const noseY = py + fy * len * 0.95;
        const noseZ = pz + fz * len * 0.95;

        const shoulderLX = px + fx * len * 0.14 - rx * halfBody;
        const shoulderLY = py + fy * len * 0.14 - ry * halfBody;
        const shoulderLZ = pz + fz * len * 0.14 - rz * halfBody;

        const shoulderRX = px + fx * len * 0.14 + rx * halfBody;
        const shoulderRY = py + fy * len * 0.14 + ry * halfBody;
        const shoulderRZ = pz + fz * len * 0.14 + rz * halfBody;

        const spineX = px - fx * len * 0.36;
        const spineY = py - fy * len * 0.36;
        const spineZ = pz - fz * len * 0.36;

        const tailLX = px - fx * len * 0.92 - rx * halfBody * 1.45;
        const tailLY = py - fy * len * 0.92 - ry * halfBody * 1.45;
        const tailLZ = pz - fz * len * 0.92 - rz * halfBody * 1.45;

        const tailRX = px - fx * len * 0.92 + rx * halfBody * 1.45;
        const tailRY = py - fy * len * 0.92 + ry * halfBody * 1.45;
        const tailRZ = pz - fz * len * 0.92 + rz * halfBody * 1.45;

        // Mid-wing joints + swept wingtips
        const midOut = wingOut * 0.56;
        const midY = wingY * 0.52;
        const midLX = px - rx * midOut + ux * midY;
        const midLY = py - ry * midOut + uy * midY;
        const midLZ = pz - rz * midOut + uz * midY;

        const midRX = px + rx * midOut + ux * midY;
        const midRY = py + ry * midOut + uy * midY;
        const midRZ = pz + rz * midOut + uz * midY;

        const tipLX = px + fx * wingTipBack - rx * wingOut + ux * wingY;
        const tipLY = py + fy * wingTipBack - ry * wingOut + uy * wingY;
        const tipLZ = pz + fz * wingTipBack - rz * wingOut + uz * wingY;

        const tipRX = px + fx * wingTipBack + rx * wingOut + ux * wingY;
        const tipRY = py + fy * wingTipBack + ry * wingOut + uy * wingY;
        const tipRZ = pz + fz * wingTipBack + rz * wingOut + uz * wingY;

        // Subtle overhead lighting shading per bird based on wing angle + depth
        const wingLight = 0.5 + 0.5 * flap;
        const bodyShade = b.baseColor;
        tmpColor.copy(b.baseColor).lerp(b.accentColor, 0.25 + wingLight * 0.55);
        const wingLColor = tmpColor;

        // Opposite wing catches slightly cooler warm-ink shade for 3D origami readability
        const cr = bodyShade.r;
        const cg = bodyShade.g;
        const cb = bodyShade.b;
        const wr = wingLColor.r;
        const wg = wingLColor.g;
        const wb = wingLColor.b;
        const tr = cr * 0.88;
        const tg = cg * 0.88;
        const tb = cb * 0.88;

        // Fuselage & forked swallow tail (2 triangles)
        p = writeTri(positions, colorsArr, p, noseX, noseY, noseZ, shoulderLX, shoulderLY, shoulderLZ, spineX, spineY, spineZ, cr, cg, cb);
        p = writeTri(positions, colorsArr, p, noseX, noseY, noseZ, spineX, spineY, spineZ, shoulderRX, shoulderRY, shoulderRZ, wr * 0.92, wg * 0.92, wb * 0.92);

        // Left articulated wing (inner chord + swept tip)
        p = writeTri(positions, colorsArr, p, shoulderLX, shoulderLY, shoulderLZ, midLX, midLY, midLZ, spineX, spineY, spineZ, wr, wg, wb);
        p = writeTri(positions, colorsArr, p, midLX, midLY, midLZ, tipLX, tipLY, tipLZ, spineX, spineY, spineZ, cr, cg, cb);

        // Right articulated wing (inner chord + swept tip)
        p = writeTri(positions, colorsArr, p, shoulderRX, shoulderRY, shoulderRZ, spineX, spineY, spineZ, midRX, midRY, midRZ, wr * 0.96, wg * 0.96, wb * 0.96);
        p = writeTri(positions, colorsArr, p, midRX, midRY, midRZ, tipRX, tipRY, tipRZ, spineX, spineY, spineZ, tr, tg, tb);

        // Forked swallow tail fins (2 crisp tapered triangles)
        p = writeTri(positions, colorsArr, p, shoulderLX, shoulderLY, shoulderLZ, tailLX, tailLY, tailLZ, spineX, spineY, spineZ, tr * 0.95, tg * 0.95, tb * 0.95);
        p = writeTri(positions, colorsArr, p, shoulderRX, shoulderRY, shoulderRZ, spineX, spineY, spineZ, tailRX, tailRY, tailRZ, cr * 0.92, cg * 0.92, cb * 0.92);
      }

      (geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      (geometry.attributes.color as THREE.BufferAttribute).needsUpdate = true;
    };

    const drawCanvas2DFallback = () => {
      if (!ctx2d) return;
      ctx2d.clearRect(0, 0, width, height);
      const scaleF = isMobile ? 0.88 : 1.0;

      for (let i = 0; i < birds.length; i++) {
        const b = birds[i];
        const depth = (b.pos.z - bounds.zFar) / (bounds.zNear - bounds.zFar);
        const sx = width * 0.5 + (b.pos.x / bounds.x) * width * 0.48;
        const sy = height * 0.5 - (b.pos.y / bounds.y) * height * 0.44;
        const angle = Math.atan2(-b.vel.y, b.vel.x);
        const wing = b.wingSpan * (0.48 + 0.52 * depth) * scaleF;
        const flap = Math.sin(b.phase) * wing * 0.55;

        ctx2d.save();
        ctx2d.translate(sx, sy);
        ctx2d.rotate(angle);
        ctx2d.globalAlpha = 0.25 + 0.58 * depth;
        ctx2d.fillStyle = `#${b.baseColor.getHexString()}`;
        ctx2d.beginPath();
        ctx2d.moveTo(wing * 0.52, 0);
        ctx2d.lineTo(-wing * 0.42, -wing * 0.72 + flap * 0.6);
        ctx2d.lineTo(-wing * 0.14, 0);
        ctx2d.lineTo(-wing * 0.42, wing * 0.72 + flap * 0.6);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.restore();
      }
    };

    const render = () => {
      if (renderer && scene && camera) {
        syncGeometry();
        renderer.render(scene, camera);
      } else {
        drawCanvas2DFallback();
      }
    };

    const resize = () => {
      width = Math.max(1, host.clientWidth);
      height = Math.max(1, host.clientHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      isMobile = width < 640;
      bounds.x = isMobile ? 220 : 410;
      bounds.y = isMobile ? 235 : 225;

      if (renderer && camera) {
        camera.aspect = width / height;
        camera.position.z = isMobile ? 430 : 410;
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(dpr);
        renderer.setSize(width, height, false);
      } else if (ctx2d) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      render();
    };

    let visible = true;
    let pageVis = isPageVisible();
    let rafId = 0;
    let lastTime = 0;
    let elapsed = 0;
    let contextLost = false;

    const tick = (now: number) => {
      rafId = 0;
      if (!visible || !pageVis || contextLost) return;
      const dt = lastTime ? Math.min(0.05, Math.max(0.008, (now - lastTime) / 1000)) : 1 / 60;
      lastTime = now;
      elapsed += dt;

      if (pointer.inside) {
        pointer.active += (1 - pointer.active) * 0.14;
      } else {
        pointer.active *= 0.92;
        if (pointer.active < 0.01) pointer.active = 0;
      }

      stepBoids(dt * 60, elapsed);
      render();
      rafId = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (prefersReduced) {
        render();
        return;
      }
      if (!rafId && visible && pageVis && !contextLost) {
        lastTime = 0;
        rafId = requestAnimationFrame(tick);
      }
    };

    const updatePointerWorld = (clientX: number, clientY: number) => {
      const rect = host.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      if (x >= 0 && y >= 0 && x <= rect.width && y <= rect.height) {
        pointer.targetNdcX = (x / rect.width) * 2 - 1;
        pointer.targetNdcY = -((y / rect.height) * 2 - 1);
        pointer.world.set(
          pointer.targetNdcX * bounds.x * 0.95,
          pointer.targetNdcY * bounds.y * 0.95,
          0
        );
        pointer.inside = true;
      } else {
        pointer.inside = false;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (prefersReduced) return;
      if (e.pointerType === "touch") {
        if (!touchControls) return;
      } else if (!mouseControls) {
        return;
      }
      updatePointerWorld(e.clientX, e.clientY);
    };

    const onPointerLeave = () => {
      pointer.inside = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (prefersReduced) return;
      if (e.pointerType === "touch" && !touchControls) return;
      if (e.pointerType !== "touch" && !mouseControls) return;
      const rect = host.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        updatePointerWorld(e.clientX, e.clientY);
        pointer.active = 1;
        pointer.scatterBurst = 1.0;
        wake();
      }
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      cancelAnimationFrame(rafId);
      rafId = 0;
    };

    const onContextRestored = () => {
      contextLost = false;
      wake();
    };

    const resizeObs = new ResizeObserver(resize);
    resizeObs.observe(host);

    const io = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible) wake();
    });
    io.observe(host);

    const unsubVis = subscribeVisibility(() => {
      pageVis = isPageVisible();
      if (pageVis) wake();
    });

    canvas.addEventListener("webglcontextlost", onContextLost, false);
    canvas.addEventListener("webglcontextrestored", onContextRestored, false);
    if (mouseControls || touchControls) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onPointerLeave);
      window.addEventListener("pointerdown", onPointerDown, { passive: true });
    }

    resize();
    // Advance a tiny bit so initial bird orientations look naturally curved mid-flight
    stepBoids(1.0, 0.4);
    render();
    wake();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObs.disconnect();
      io.disconnect();
      unsubVis();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      if (mouseControls || touchControls) {
        window.removeEventListener("pointermove", onPointerMove);
        document.documentElement.removeEventListener("pointerleave", onPointerLeave);
        window.removeEventListener("pointerdown", onPointerDown);
      }
      if (geometry) geometry.dispose();
      if (material) material.dispose();
      if (renderer) {
        renderer.dispose();
        try {
          const gl = renderer.getContext();
          if (gl && !gl.isContextLost()) {
            gl.getExtension("WEBGL_lose_context")?.loseContext();
          }
        } catch {
          // Ignore teardown errors when context has already been reclaimed
        }
      }
    };
  }, [mouseControls, touchControls, scale, scaleMobile, color1, color2, color3, backgroundColor]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
    </div>
  );
}
