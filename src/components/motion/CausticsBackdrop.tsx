"use client";

import React, { useEffect, useRef } from "react";
import { isPageVisible, subscribeVisibility } from "@/lib/motion/runtime";
import { cn } from "@/lib/utils/cn";

export interface CausticsBackdropProps {
  /**
   * 5-stop color ramp inspired by `data-aifx-colors`:
   * [deep trough/base, cool refraction, mid glass accent, warm prism glint, bright core]
   */
  colors?: [string, string, string, string, string];
  /** Surface mode: "light" harmonizes with warm cotton parchment, "dark" renders glowing nocturnal caustics. */
  tone?: "light" | "dark";
  /** Overall visual intensity of the caustic filaments (0–1.5). */
  intensity?: number;
  /** Drift speed multiplier. */
  speed?: number;
  /** Spatial pattern scale (higher = finer caustic web). */
  scale?: number;
  /** Enable subtle pointer refraction & click ripple waves. */
  interactive?: boolean;
  /** Softly calm the upper-center region behind hero headlines for crisp WCAG AAA legibility. */
  centerCalm?: boolean;
  className?: string;
}

const DEFAULT_LIGHT_COLORS: [string, string, string, string, string] = [
  "#dfd0b8", // Warm toasted-linen trough shadow (native to #F3EAD9)
  "#c6a67d", // Sculpted antique parchment / champagne rib
  "#b88240", // Warm aged-brass honey refraction (echoes #8A520B)
  "#b85422", // Subtle burnt-sienna / vermilion prism lip (echoes #B83C0E)
  "#fffef9", // Pure sunlit ivory caustic filament crest
];

const DEFAULT_DARK_COLORS: [string, string, string, string, string] = [
  "#04313c",
  "#0b5e6d",
  "#16a8b8",
  "#7fe9f0",
  "#eafdff",
];

const MAX_RIPPLES = 4;

interface RippleState {
  x: number;
  y: number;
  age: number;
  active: boolean;
}

const VERTEX_SHADER = `#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

/**
 * Physically-inspired optical caustics computed from the analytic Hessian /
 * Jacobian determinant of refracted rays through a layered directional wave
 * field, with dual-plane parallax and chromatic prism dispersion.
 * Zero seams, zero division blowups, silky 60 FPS in one fullscreen triangle.
 */
const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2 uResolution;
uniform float uTime;
uniform float uSpeed;
uniform float uScale;
uniform float uIntensity;
uniform float uIsLight;
uniform float uCenterCalm;
uniform vec3 uBaseColor;
uniform vec3 uColors[5];
uniform vec3 uPointer;     // xy = normalized pixel coords (bottom-left), z = active 0..1
uniform vec4 uRipples[4];  // xy = pixel coords, z = age (s), w = active (0..1)

out vec4 outColor;

// Compute refracted surface Jacobian convergence + gentle height value from
// 6 non-collinear Gerstner-like wave planes (analytic first & second derivatives).
vec2 causticField(vec2 p, float t, float focus) {
  float h = 0.0;
  float hxx = 0.0;
  float hyy = 0.0;
  float hxy = 0.0;

  // Wave 1
  {
    vec2 k = vec2(1.18, 0.42);
    float ph = dot(k, p) + t * 0.62;
    float s = sin(ph);
    h += s * 0.34;
    float d2 = -s * 0.34;
    hxx += d2 * k.x * k.x;
    hyy += d2 * k.y * k.y;
    hxy += d2 * k.x * k.y;
  }
  // Wave 2
  {
    vec2 k = vec2(-0.64, 1.24);
    float ph = dot(k, p) - t * 0.54 + 1.3;
    float s = sin(ph);
    h += s * 0.30;
    float d2 = -s * 0.30;
    hxx += d2 * k.x * k.x;
    hyy += d2 * k.y * k.y;
    hxy += d2 * k.x * k.y;
  }
  // Wave 3
  {
    vec2 k = vec2(0.86, -1.16);
    float ph = dot(k, p) + t * 0.47 + 2.7;
    float s = sin(ph);
    h += s * 0.25;
    float d2 = -s * 0.25;
    hxx += d2 * k.x * k.x;
    hyy += d2 * k.y * k.y;
    hxy += d2 * k.x * k.y;
  }
  // Wave 4 (cross-ripple forming delicate web intersections)
  {
    vec2 k = vec2(1.88, 1.12);
    float ph = dot(k, p) - t * 0.78 + 4.1;
    float s = sin(ph);
    h += s * 0.14;
    float d2 = -s * 0.14;
    hxx += d2 * k.x * k.x;
    hyy += d2 * k.y * k.y;
    hxy += d2 * k.x * k.y;
  }
  // Wave 5 (fine counter-swell for crisp branching cusps)
  {
    vec2 k = vec2(-1.62, -1.48);
    float ph = dot(k, p) + t * 0.69 + 0.8;
    float s = sin(ph);
    h += s * 0.12;
    float d2 = -s * 0.12;
    hxx += d2 * k.x * k.x;
    hyy += d2 * k.y * k.y;
    hxy += d2 * k.x * k.y;
  }
  // Wave 6 (high-frequency delicate shimmer harmonic)
  {
    vec2 k = vec2(0.38, 2.34);
    float ph = dot(k, p) + t * 0.85 + 3.4;
    float s = sin(ph);
    h += s * 0.085;
    float d2 = -s * 0.085;
    hxx += d2 * k.x * k.x;
    hyy += d2 * k.y * k.y;
    hxy += d2 * k.x * k.y;
  }

  // Smooth Jacobian determinant of refracted ray map: q(p) = p + focus * grad(h)
  // Tuned focus creates rich, continuous interlocking sunlit caustic webs.
  float j11 = 1.0 + focus * hxx;
  float j22 = 1.0 + focus * hyy;
  float j12 = focus * hxy;
  float jac = j11 * j22 - j12 * j12;

  // Crisp luminous sunlit caustic ribbons (NaN-safe without pow(0, ...))
  float crest = 0.098 / (abs(jac) + 0.082);
  float filament = clamp((crest - 0.14) / 0.86, 0.0, 1.0);
  float softHalo = clamp(0.24 / (abs(jac) + 0.28) - 0.16, 0.0, 1.0);
  return vec2(filament * sqrt(max(filament, 0.0)), h * 0.5 + softHalo * 0.30);
}

// Gentle domain warp so sunlit ribbons curve organically like window light through glass
vec2 warpCoords(vec2 p, float t) {
  float wx = sin(p.y * 0.70 + t * 0.34) + 0.48 * cos(p.x * 0.90 - t * 0.26 + p.y * 0.32);
  float wy = cos(p.x * 0.64 - t * 0.30) + 0.48 * sin(p.y * 0.84 + t * 0.24 - p.x * 0.28);
  return p + vec2(wx, wy) * 0.62;
}

// Ultra-subtle tactile cotton-paper dither prevents banding in soft cream gradients
float paperGrain(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z) - 0.5;
}

float rippleWave(vec2 frag, vec2 origin, float age, float scaleRef) {
  float d = length(frag - origin) / scaleRef;
  float radius = age * 0.46;
  float dist = d - radius;
  float env = exp(-dist * dist * 46.0) * exp(-age * 0.82);
  return sin(dist * 34.0) * env;
}

vec3 sampleRamp5(float x) {
  float t = clamp(x, 0.0, 1.0) * 4.0;
  if (t < 1.0) return mix(uColors[0], uColors[1], t);
  if (t < 2.0) return mix(uColors[1], uColors[2], t - 1.0);
  if (t < 3.0) return mix(uColors[2], uColors[3], t - 2.0);
  return mix(uColors[3], uColors[4], t - 3.0);
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec2 res = max(uResolution, vec2(1.0));
  float minDim = min(res.x, res.y);
  vec2 uv = (frag - 0.5 * res) / minDim;
  float t = uTime * uSpeed;

  // Interactive optical lens warp near the pointer + concentric click ripples
  vec2 distort = vec2(0.0);
  float pointerRing = 0.0;
  if (uPointer.z > 0.005) {
    vec2 toP = (frag - uPointer.xy) / minDim;
    float d2 = dot(toP, toP);
    float lens = exp(-d2 * 14.0) * uPointer.z;
    distort += toP * (0.28 * lens * sin(sqrt(d2 + 1e-4) * 20.0 - t * 3.0));
    pointerRing = lens * 0.32;
  }

  for (int i = 0; i < 4; i++) {
    vec4 rp = uRipples[i];
    if (rp.w > 0.01) {
      float rw = rippleWave(frag, rp.xy, rp.z, minDim) * rp.w;
      vec2 dir = normalize(frag - rp.xy + vec2(1e-4));
      distort += dir * (rw * 0.16);
      pointerRing += max(0.0, rw) * 0.34;
    }
  }

  // Primary broad sunlit caustic web (delicate ribbons distributed evenly edge-to-edge)
  vec2 p1 = warpCoords((uv + distort) * uScale, t);
  // Subtle warm-amber prism dispersion along diagonal morning-sun axis
  vec2 disp = vec2(0.048, -0.032);
  vec2 cPrimaryR = causticField(p1 + disp, t, 0.84);
  vec2 cPrimaryG = causticField(p1, t, 0.94);
  vec2 cPrimaryB = causticField(p1 - disp, t, 1.04);

  // Secondary finer parallax web drifting gently cross-angle for warm glass depth
  float ang = 0.74;
  mat2 rot = mat2(cos(ang), -sin(ang), sin(ang), cos(ang));
  vec2 p2 = warpCoords(rot * ((uv + distort * 0.72) * uScale * 1.46) + vec2(4.3, -2.6), -t * 0.76);
  vec2 cSec = causticField(p2, -t * 0.76, 0.82);

  // Aspect-aware calm zone behind headline & subtitle so both desktop & mobile stay crystal sharp
  vec2 sunUv = frag / res;
  float isPortrait = step(res.x, res.y);
  vec2 calmCenter = mix(vec2(0.5, 0.64), vec2(0.5, 0.76), isPortrait);
  vec2 calmRadii = mix(vec2(0.28, 0.22), vec2(0.54, 0.24), isPortrait);
  float hDist = length((sunUv - calmCenter) / calmRadii);
  float calmMask = mix(1.0, smoothstep(0.24, 1.14, hDist), uCenterCalm);
  float filamentWeight = mix(mix(0.26, 0.18, isPortrait), 1.0, calmMask);

  // Soft edge feather so caustics melt seamlessly beneath the navbar and footer
  float edgeTop = 1.0 - smoothstep(0.86, 1.0, sunUv.y);
  float edgeBottom = smoothstep(0.0, 0.14, sunUv.y);
  float sheetFeather = edgeTop * edgeBottom;

  // Balance flanks symmetrically so left & right both gleam organically
  float flankBoost = 0.92 + 0.28 * smoothstep(0.06, 0.48, abs(sunUv.x - 0.5));
  float totalScale = uIntensity * filamentWeight * flankBoost * sheetFeather;

  // Soft diagonal sunlit reading illumination falloff across the parchment sheet
  float windowLight = smoothstep(0.0, 1.0, sunUv.y * 0.55 + 0.25 + (1.0 - abs(sunUv.x - 0.5) * 1.4) * 0.2);

  if (uIsLight > 0.5) {
    // -------------------------------------------------------------------------
    // Warm Sunlit Cotton Paper & Amber-Glass Caustics (light mode)
    // Rich warm #F3EAD9 parchment kissed by sculpted ivory light ribbons,
    // toasted-linen wave shadows, and subtle brass/vermilion prism lips.
    // -------------------------------------------------------------------------
    float webPrimary = clamp(cPrimaryG.x, 0.0, 1.0);
    float webSecondary = clamp(cSec.x, 0.0, 1.0);
    float webCombined = clamp(webPrimary * 0.92 + webSecondary * 0.62 + pointerRing * 0.46, 0.0, 1.0);
    float ribbonBody = smoothstep(0.12, 0.56, webCombined);
    float brightCore = smoothstep(0.38, 0.88, webCombined);

    // Subtle sunlit prism warmth along caustic edges (echoes aged brass & vermilion)
    float warmLip = clamp((cPrimaryR.x - cPrimaryB.x) * 1.65, 0.0, 1.0);
    float goldLip = clamp((cPrimaryB.x - cPrimaryR.x) * 1.65, 0.0, 1.0);

    // Sculpted warm linen & sandstone trough pools so ivory light crests pop unmistakably
    float poolWave = 0.5 + 0.5 * sin(p1.x * 0.44 - t * 0.20) * cos(p1.y * 0.40 + t * 0.16);
    vec3 linenShadow = mix(uBaseColor, uColors[0], 0.82);
    vec3 warmKraft = mix(uBaseColor, uColors[1], 0.34);
    vec3 paperShade = mix(linenShadow, warmKraft, 0.38 + 0.36 * poolWave);

    float troughAmount = (0.28 + 0.34 * (1.0 - webPrimary)) * (0.22 + 0.78 * calmMask) * sheetFeather * clamp(uIntensity, 0.0, 1.25);
    vec3 col = mix(uBaseColor, paperShade, clamp(troughAmount, 0.0, 0.62));

    // Delicate aged-brass & toasted-champagne caustic ribbon contour
    float brassMask = clamp((ribbonBody * 0.50 + goldLip * 0.42 + webSecondary * 0.26) * totalScale * 0.40, 0.0, 0.40);
    vec3 warmBrass = mix(uColors[1], uColors[2], 0.56);
    col = mix(col, warmBrass, brassMask);

    // Whisper of burnt-sienna / vermilion sunlit shimmer on opposing prism lip
    float siennaMask = clamp((warmLip * 0.52 + webPrimary * 0.12) * totalScale * 0.26, 0.0, 0.25);
    col = mix(col, uColors[3], siennaMask * (1.0 - brightCore * 0.58));

    // Crisp luminous sunlit ivory caustic focal filaments & glowing star junctions
    float coreLift = clamp((brightCore * 0.96 + webCombined * webCombined * 0.38 + pointerRing * 0.28) * (0.80 + 0.20 * windowLight) * mix(0.30, 1.0, calmMask) * sheetFeather, 0.0, 0.94);
    col = mix(col, uColors[4], coreLift);

    // Barely perceptible archival cotton paper dither
    col += paperGrain(frag) * 0.008;

    outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  } else {
    // -------------------------------------------------------------------------
    // Nocturnal / Deep-water Caustics mode (supports exact 5-stop dark ramps)
    // -------------------------------------------------------------------------
    float mainFil = clamp(cPrimaryG.x * 0.85 + cSec.x * 0.58 + pointerRing * 0.5, 0.0, 1.0);
    float dispBias = clamp(0.5 + (cPrimaryR.x - cPrimaryB.x) * 1.4, 0.0, 1.0);
    float shade = clamp(0.14 + (cPrimaryG.y * 0.22 + 0.24) + mainFil * 0.62 * totalScale, 0.0, 1.0);
    vec3 col = mix(uBaseColor, sampleRamp5(clamp(shade * 0.88 + dispBias * 0.12, 0.0, 1.0)), clamp(0.28 + mainFil * 0.92, 0.0, 1.0));
    col += uColors[4] * pow(mainFil, 2.4) * 0.42 * totalScale;
    outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
}`;

function parseHexToVec3(hex: string): [number, number, number] {
  const clean = hex.trim().replace("#", "");
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    return [r / 255, g / 255, b / 255];
  }
  const num = parseInt(clean.slice(0, 6), 16);
  if (Number.isNaN(num)) return [0.95, 0.92, 0.85];
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
}

function compileShader(
  gl: WebGL2RenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  gl.deleteShader(shader);
  return null;
}

function linkProgram(gl: WebGL2RenderingContext): WebGLProgram | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  const program = gl.createProgram();
  if (!vs || !fs || !program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.bindAttribLocation(program, 0, "aPosition");
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

/** Graceful Canvas 2D fallback used only if WebGL2 is unavailable or disabled. */
function drawCanvas2DFallback(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  isLight: boolean,
  colors: [string, string, string, string, string]
) {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = isLight ? "#f3ead9" : "#0b1020";
  ctx.fillRect(0, 0, width, height);

  const count = 14;
  ctx.save();
  ctx.globalCompositeOperation = isLight ? "source-over" : "lighter";
  for (let i = 0; i < count; i++) {
    const u = i / count;
    const x =
      width * (0.1 + 0.8 * u) +
      Math.sin(time * 0.42 + i * 1.37) * width * 0.08;
    const y =
      height * (0.16 + 0.72 * ((i * 0.618) % 1)) +
      Math.cos(time * 0.36 + i * 1.91) * height * 0.09;
    const r = Math.min(width, height) * (0.18 + 0.08 * Math.sin(time * 0.5 + i));
    const grad = ctx.createRadialGradient(x, y, r * 0.55, x, y, r);
    const tint = i % 3 === 0 ? colors[3] : i % 3 === 1 ? colors[2] : colors[1];
    grad.addColorStop(0, "rgba(255,253,247,0)");
    grad.addColorStop(0.72, isLight ? `${tint}22` : `${tint}38`);
    grad.addColorStop(0.9, isLight ? `${colors[4]}78` : `${colors[4]}55`);
    grad.addColorStop(1, "rgba(255,253,247,0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function CausticsBackdrop({
  colors,
  tone = "light",
  intensity = 1.0,
  speed = 0.62,
  scale = 4.2,
  interactive = true,
  centerCalm = true,
  className,
}: CausticsBackdropProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const isLight = tone === "light";
  const resolvedColors =
    colors ?? (isLight ? DEFAULT_LIGHT_COLORS : DEFAULT_DARK_COLORS);
  const colorKey = resolvedColors.join(",");

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;

    const palette = colorKey.split(",") as [
      string,
      string,
      string,
      string,
      string,
    ];
    const baseVec = parseHexToVec3(isLight ? "#f3ead9" : "#0b1020");
    const colorFloats = new Float32Array(15);
    for (let i = 0; i < 5; i++) {
      const [r, g, b] = parseHexToVec3(palette[i] ?? "#fffdf7");
      colorFloats[i * 3] = r;
      colorFloats[i * 3 + 1] = g;
      colorFloats[i * 3 + 2] = b;
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let visible = true;
    let pageVis = isPageVisible();
    let rafId = 0;
    let lastTime = 0;
    let simTime = 2.6; // Start mid-wave so the very first frame is lush and sculpted
    let width = 1;
    let height = 1;
    let dpr = 1;
    let contextLost = false;

    const pointer = {
      x: 0,
      y: 0,
      tx: 0,
      ty: 0,
      active: 0,
      inside: false,
    };

    const ripples: RippleState[] = Array.from({ length: MAX_RIPPLES }, () => ({
      x: 0,
      y: 0,
      age: 99,
      active: false,
    }));
    let rippleCursor = 0;
    const rippleVec = new Float32Array(MAX_RIPPLES * 4);

    // Attempt WebGL2 first
    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    });

    const program = gl ? linkProgram(gl) : null;
    const useWebGL = Boolean(gl && program);
    const ctx2d = !useWebGL ? canvas.getContext("2d") : null;

    let vao: WebGLVertexArrayObject | null = null;
    let buffer: WebGLBuffer | null = null;
    let uniforms: Record<string, WebGLUniformLocation | null> = {};

    if (gl && program) {
      vao = gl.createVertexArray();
      buffer = gl.createBuffer();
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 3, -1, -1, 3]),
        gl.STATIC_DRAW
      );
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

      uniforms = {
        uResolution: gl.getUniformLocation(program, "uResolution"),
        uTime: gl.getUniformLocation(program, "uTime"),
        uSpeed: gl.getUniformLocation(program, "uSpeed"),
        uScale: gl.getUniformLocation(program, "uScale"),
        uIntensity: gl.getUniformLocation(program, "uIntensity"),
        uIsLight: gl.getUniformLocation(program, "uIsLight"),
        uCenterCalm: gl.getUniformLocation(program, "uCenterCalm"),
        uBaseColor: gl.getUniformLocation(program, "uBaseColor"),
        uColors: gl.getUniformLocation(program, "uColors[0]"),
        uPointer: gl.getUniformLocation(program, "uPointer"),
        uRipples: gl.getUniformLocation(program, "uRipples[0]"),
      };
    }

    const renderFrame = () => {
      if (useWebGL && gl && program) {
        if (contextLost || gl.isContextLost()) return;
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.useProgram(program);
        gl.bindVertexArray(vao);

        gl.uniform2f(uniforms.uResolution, canvas.width, canvas.height);
        gl.uniform1f(uniforms.uTime, simTime);
        gl.uniform1f(uniforms.uSpeed, speed);
        gl.uniform1f(uniforms.uScale, scale);
        gl.uniform1f(uniforms.uIntensity, intensity);
        gl.uniform1f(uniforms.uIsLight, isLight ? 1.0 : 0.0);
        gl.uniform1f(uniforms.uCenterCalm, centerCalm ? 1.0 : 0.0);
        gl.uniform3f(uniforms.uBaseColor, baseVec[0], baseVec[1], baseVec[2]);
        gl.uniform3fv(uniforms.uColors, colorFloats);
        gl.uniform3f(
          uniforms.uPointer,
          pointer.x * dpr,
          (height - pointer.y) * dpr,
          interactive ? pointer.active : 0.0
        );

        for (let i = 0; i < MAX_RIPPLES; i++) {
          const rp = ripples[i];
          const base = i * 4;
          rippleVec[base] = rp.x * dpr;
          rippleVec[base + 1] = (height - rp.y) * dpr;
          rippleVec[base + 2] = rp.age;
          rippleVec[base + 3] = rp.active ? 1.0 : 0.0;
        }
        gl.uniform4fv(uniforms.uRipples, rippleVec);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      } else if (ctx2d) {
        drawCanvas2DFallback(ctx2d, width, height, simTime, isLight, palette);
      }
    };

    const resize = () => {
      width = Math.max(1, host.clientWidth);
      height = Math.max(1, host.clientHeight);
      // Cap DPR cleanly at 1.5 for razor-sharp ribbons with low GPU cost
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      if (ctx2d) {
        ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      renderFrame();
    };

    const tick = (now: number) => {
      rafId = 0;
      if (!visible || !pageVis) return;

      const dt = lastTime
        ? Math.min(0.05, Math.max(0.008, (now - lastTime) / 1000))
        : 1 / 60;
      lastTime = now;
      simTime += dt;

      if (interactive && pointer.inside) {
        pointer.x += (pointer.tx - pointer.x) * 0.12;
        pointer.y += (pointer.ty - pointer.y) * 0.12;
        pointer.active += (1 - pointer.active) * 0.1;
      } else {
        pointer.active *= 0.94;
        if (pointer.active < 0.004) pointer.active = 0;
      }

      for (let i = 0; i < MAX_RIPPLES; i++) {
        const rp = ripples[i];
        if (!rp.active) continue;
        rp.age += dt;
        if (rp.age > 5.0) rp.active = false;
      }

      renderFrame();
      rafId = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (prefersReduced) {
        renderFrame();
        return;
      }
      if (!rafId && visible && pageVis && !contextLost) {
        lastTime = 0;
        rafId = requestAnimationFrame(tick);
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

    const onPointerMove = (e: PointerEvent) => {
      if (!interactive || prefersReduced || e.pointerType === "touch") return;
      const rect = host.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && y >= 0 && x <= rect.width && y <= rect.height) {
        if (!pointer.inside && pointer.active < 0.05) {
          pointer.x = x;
          pointer.y = y;
        }
        pointer.tx = x;
        pointer.ty = y;
        pointer.inside = true;
      } else {
        pointer.inside = false;
      }
    };

    const onPointerLeave = () => {
      pointer.inside = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!interactive || prefersReduced) return;
      const rect = host.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && y >= 0 && x <= rect.width && y <= rect.height) {
        const slot = ripples[rippleCursor % MAX_RIPPLES];
        slot.x = x;
        slot.y = y;
        slot.age = 0;
        slot.active = true;
        rippleCursor++;
        wake();
      }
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
    if (interactive) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onPointerLeave);
      window.addEventListener("pointerdown", onPointerDown, { passive: true });
    }

    resize();
    wake();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObs.disconnect();
      io.disconnect();
      unsubVis();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      if (interactive) {
        window.removeEventListener("pointermove", onPointerMove);
        document.documentElement.removeEventListener("pointerleave", onPointerLeave);
        window.removeEventListener("pointerdown", onPointerDown);
      }
      if (gl) {
        if (program) gl.deleteProgram(program);
        if (buffer) gl.deleteBuffer(buffer);
        if (vao) gl.deleteVertexArray(vao);
        try {
          if (!gl.isContextLost()) {
            gl.getExtension("WEBGL_lose_context")?.loseContext();
          }
        } catch {
          // Ignore teardown errors when browser has already reclaimed WebGL context
        }
      }
    };
  }, [colorKey, isLight, intensity, speed, scale, interactive, centerCalm]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 block h-full w-full"
        style={{ backgroundColor: isLight ? "#f3ead9" : "#0b1020" }}
      />
    </div>
  );
}
