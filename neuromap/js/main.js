// neuromap/js/main.js
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { brainRegions as regionsData } from "./data/brain_regions.js";
import { loadBrainModel } from "./scene/brain-gltf.js";
import { eegStudies } from "./data/eeg_clinical.js";
import { atlasConditions } from "./data/atlas_conditions.js";

const ACTIVE_STUDY = eegStudies.study_2026;

// ==================== HELPERS ====================
function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function distToSegment2D(px, py, ax, ay, bx, by) {
  const vx = bx - ax;
  const vy = by - ay;
  const wx = px - ax;
  const wy = py - ay;
  const c1 = wx * vx + wy * vy;
  const c2 = vx * vx + vy * vy;
  const t = Math.max(0, Math.min(1, c1 / (c2 || 1)));
  const cx = ax + t * vx;
  const cy = ay + t * vy;
  return Math.hypot(px - cx, py - cy);
}

// Regional order for progressive weaving (frontal -> parietal -> temporal -> occipital -> cerebellum/brainstem)
function anatomicalWaveOrder(x, y, z) {
  if (y < -0.25 && z < -0.4) return 4 + Math.random() * 0.3; // cerebellum / brainstem
  if (z > 0.35) return 0 + Math.random() * 0.3; // frontal
  if (z < -0.35) return 3 + Math.random() * 0.3; // occipital
  if (y > 0.2) return 1 + Math.random() * 0.3; // parietal
  return 2 + Math.random() * 0.3; // temporal
}

// ==================== GLOBAL STATE ====================
let eegState = "eyesClosed";
let isAnimating = true;
let isAutoRotating = true;
let currentLayer = "general";

let materializeElapsed = 0;
let materializeRunning = true;
const MATERIALIZE_TOTAL = 6.0;

// Atlas
let activeCondition = null;
const atlasHighlightState = {}; // regionId -> { targetColor, pulsePhase }

function getProvenanceForNode(node) {
  if (currentLayer === "alzheimer" && node.userData.id === "hippocampus") {
    return "Simulated";
  }
  if (currentLayer === "parkinson" && node.userData.id === "substantia_nigra") {
    return "Simulated";
  }
  if (node.userData.atlasOnly) {
    return "Simulated";
  }
  return ACTIVE_STUDY.provenance || "Estimated";
}

function applyEEGState(stateKey) {
  const stateData = ACTIVE_STUDY.states[stateKey];
  if (!stateData) return;
  regionNodes.forEach((node) => {
    if (node.userData.atlasOnly) return;
    const intensity = stateData.regions[node.userData.id] ?? 20;
    const baseScale = 1 + (intensity / 100) * 0.75;
    node.userData.eegIntensity = intensity;
    node.userData.baseScale = baseScale;
    if (!materializeRunning || materializeElapsed >= MATERIALIZE_TOTAL - 0.3) {
      node.scale.set(baseScale, baseScale, baseScale);
    }
    node.material.opacity = 0.55 + (intensity / 100) * 0.45;
  });
}

window.setEEGState = function (state) {
  eegState = state;
  document
    .querySelectorAll(".eeg-btn")
    .forEach((btn) => btn.classList.remove("active"));
  const map = {
    eyesClosed: "btn-closed",
    eyesOpen: "btn-open",
    hyperventilation: "btn-hyper",
    sleepN1N2: "btn-sleep",
  };
  const activeBtn = document.getElementById(map[state]);
  if (activeBtn) activeBtn.classList.add("active");
  applyEEGState(state);
};

window.togglePanel = function () {
  const panel = document.getElementById("clinical-panel");
  panel.classList.toggle("open");
  setTimeout(onWindowResize, 400);
};

window.toggleAnimation = function () {
  isAnimating = !isAnimating;
  const btn = document.getElementById("toggle-anim-btn");
  if (btn) {
    btn.innerText = isAnimating ? "Pause Animation ⏸" : "Play Animation ▶";
  }
};

window.toggleRotation = function () {
  isAutoRotating = !isAutoRotating;
  controls.autoRotate = isAutoRotating;
  const btn = document.getElementById("toggle-rotate-btn");
  if (btn) {
    btn.innerText = isAutoRotating
      ? "Auto-Rotate: ON ⟳"
      : "Auto-Rotate: OFF ⏸";
  }
};

window.replayMaterialization = function () {
  materializeElapsed = 0;
  materializeRunning = true;
  isAutoRotating = false;
  controls.autoRotate = false;
  const rotBtn = document.getElementById("toggle-rotate-btn");
  if (rotBtn) rotBtn.innerText = "Auto-Rotate: OFF ⏸";
  setTimeout(() => {
    isAutoRotating = true;
    controls.autoRotate = true;
    if (rotBtn) rotBtn.innerText = "Auto-Rotate: ON ⟳";
  }, MATERIALIZE_TOTAL * 1000);
};

window.setLayer = function (layer) {
  currentLayer = layer;
  document
    .querySelectorAll(".layer-btn")
    .forEach((btn) => btn.classList.remove("active"));
  const layerBtn = document.getElementById("btn-" + layer);
  if (layerBtn) layerBtn.classList.add("active");

  // Clear any active atlas condition when switching base layers
  clearAtlasCondition();

  regionNodes.forEach((node) => {
    if (node.userData.atlasOnly) return;
    const baseScale = node.userData.baseScale || 1;
    if (layer === "alzheimer" && node.userData.id === "hippocampus") {
      node.material.color.setHex(0xff0000);
      node.scale.set(baseScale * 1.8, baseScale * 1.8, baseScale * 1.8);
    } else if (
      layer === "parkinson" &&
      node.userData.id === "substantia_nigra"
    ) {
      node.material.color.setHex(0xffaa00);
      node.scale.set(baseScale * 1.8, baseScale * 1.8, baseScale * 1.8);
    } else {
      node.material.color.setHex(node.userData.originalColor);
      node.scale.set(baseScale, baseScale, baseScale);
    }
  });
};

window.resetCamera = function () {
  camera.position.set(3.6, 0.85, 2.7);
  controls.target.set(0, -0.05, 0);
};

function clearAtlasCondition() {
  activeCondition = null;
  const sel = document.getElementById("atlas-select");
  if (sel) sel.value = "";
  const info = document.getElementById("atlas-info");
  if (info) info.classList.remove("visible");

  regionNodes.forEach((node) => {
    delete atlasHighlightState[node.userData.id];
    if (node.userData.atlasOnly) {
      node.visible = false;
    } else {
      node.material.color.setHex(node.userData.originalColor);
      const baseScale = node.userData.baseScale || 1;
      node.scale.set(baseScale, baseScale, baseScale);
      node.material.opacity = 0.9;
    }
  });
}

window.activateAtlasCondition = function (conditionId) {
  // Clear previous
  if (activeCondition) {
    regionNodes.forEach((node) => {
      delete atlasHighlightState[node.userData.id];
      if (node.userData.atlasOnly) {
        node.visible = false;
      } else {
        node.material.color.setHex(node.userData.originalColor);
        const baseScale = node.userData.baseScale || 1;
        node.scale.set(baseScale, baseScale, baseScale);
      }
    });
  }

  if (!conditionId) {
    activeCondition = null;
    const info = document.getElementById("atlas-info");
    if (info) info.classList.remove("visible");
    return;
  }

  const cond = atlasConditions.find((c) => c.id === conditionId);
  if (!cond) return;
  activeCondition = cond;

  // Highlight affected regions
  cond.regions.forEach((rid) => {
    const node = regionNodes.find((n) => n.userData.id === rid);
    if (!node) return;
    if (node.userData.atlasOnly) node.visible = true;
    atlasHighlightState[rid] = {
      targetColor: cond.color,
      pulsePhase: Math.random() * Math.PI * 2,
    };
  });

  // Info card
  const info = document.getElementById("atlas-info");
  if (info) {
    document.getElementById("atlas-name").innerText = cond.name;
    document.getElementById("atlas-summary").innerText = cond.summary;
    document.getElementById("atlas-sources").innerText =
      "Sources: " + cond.sources.join(" · ");
    info.classList.add("visible");
  }
};

// ==================== SCENE ====================
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x040a18);

const camera = new THREE.PerspectiveCamera(
  42,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
);
camera.position.set(3.6, 0.85, 2.7);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, -0.05, 0);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.autoRotate = isAutoRotating;
controls.autoRotateSpeed = 0.4;

// ==================== SHARED GLOW TEXTURE ====================
const glowCanvas = document.createElement("canvas");
glowCanvas.width = 64;
glowCanvas.height = 64;
const glowCtx = glowCanvas.getContext("2d");
const glowGrad = glowCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
glowGrad.addColorStop(0, "rgba(255,255,255,1)");
glowGrad.addColorStop(0.25, "rgba(255,255,255,0.85)");
glowGrad.addColorStop(0.6, "rgba(180,220,255,0.35)");
glowGrad.addColorStop(1, "rgba(0,0,0,0)");
glowCtx.fillStyle = glowGrad;
glowCtx.fillRect(0, 0, 64, 64);
const glowTexture = new THREE.CanvasTexture(glowCanvas);

// ==================== STARFIELD ====================
const starGeometry = new THREE.BufferGeometry();
const starCount = 2800;
const starPositions = new Float32Array(starCount * 3);
for (let i = 0; i < starCount * 3; i++)
  starPositions[i] = (Math.random() - 0.5) * 65;
starGeometry.setAttribute(
  "position",
  new THREE.BufferAttribute(starPositions, 3),
);
const starMaterial = new THREE.PointsMaterial({
  size: 0.09,
  map: glowTexture,
  transparent: true,
  opacity: 0.7,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
});
const stars = new THREE.Points(starGeometry, starMaterial);
scene.add(stars);

// ==================== LIGHTS ====================
scene.add(new THREE.AmbientLight(0x3a4668, 1.1));
const dirLight = new THREE.DirectionalLight(0xd8ecff, 1.0);
dirLight.position.set(4, 5, 4);
scene.add(dirLight);

const cyanLight = new THREE.PointLight(0x00e5ff, 1.8, 25);
cyanLight.position.set(3, 2, 3);
scene.add(cyanLight);

const violetLight = new THREE.PointLight(0x7a44ff, 1.8, 25);
violetLight.position.set(-3, -2, 2);
scene.add(violetLight);

// ==================== TRANSLUCENT PURPLE SHADER ====================
const brainVertexShader = `
  attribute float aFold;
  varying float vFold;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;

  void main() {
    vFold = aFold;
    vLocalPos = position;
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const brainFragmentShader = `
  uniform float uTime;
  uniform float uMaterialize;
  uniform float uOpacityScale;
  varying float vFold;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(
        mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
        mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x),
        f.y
      ),
      mix(
        mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
        mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x),
        f.y
      ),
      f.z
    );
  }
  float fbm(vec3 p) {
    return 0.55 * noise(p) + 0.30 * noise(p * 2.1) + 0.15 * noise(p * 4.3);
  }

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewPos);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.3);
    float diff = 0.55 + 0.45 * max(dot(N, normalize(vec3(0.45, 0.75, 0.5))), 0.0);

    // Deeper, more anatomical purple
    vec3 deepSulcus = vec3(0.08, 0.01, 0.32);
    vec3 midViolet = vec3(0.52, 0.16, 1.0);
    vec3 brightCrest = vec3(0.88, 0.66, 1.0);

    float crest = smoothstep(0.20, 0.80, vFold);
    vec3 base = mix(deepSulcus, midViolet, crest);
    base = mix(base, brightCrest, smoothstep(0.62, 0.96, vFold) * 0.68);

    vec3 color = base * diff;
    color += vec3(0.15, 0.78, 1.0) * fresnel * 0.42;
    color += vec3(0.65, 0.30, 1.0) * fresnel * 0.34;

    float n = fbm(vLocalPos * 2.2 + vec3(0.0, uTime * 0.12, 0.0));
    float threshold = uMaterialize * 1.16 - 0.08;
    if (n < threshold && uMaterialize < 0.995) discard;

    float edgeFade = 1.0 - smoothstep(0.85, 0.995, uMaterialize);
    float edge = (1.0 - smoothstep(threshold, threshold + 0.10, n)) * edgeFade;
    color += vec3(0.30, 0.55, 1.0) * edge * 1.9;

    float alpha = (0.17 + 0.30 * fresnel) * uOpacityScale * smoothstep(0.0, 0.22, uMaterialize);
    gl_FragColor = vec4(color, alpha);
  }
`;

function createBrainHologramMaterial(opacityScale = 1.0) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uMaterialize: { value: 0 },
      uOpacityScale: { value: opacityScale },
    },
    vertexShader: brainVertexShader,
    fragmentShader: brainFragmentShader,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
}

const brainShellMat = createBrainHologramMaterial(1.0);
const cerebellumMat = createBrainHologramMaterial(1.05);
const brainstemMat = createBrainHologramMaterial(1.02);

// ==================== BRAIN GROUP ====================
const brainGroup = new THREE.Group();
const proceduralBrainParts = [];

// ==================== ANATOMICAL HUMAN BRAIN ====================
function createAnatomicalHumanBrain() {
  const geometry = new THREE.SphereGeometry(1.3, 192, 144);
  const positions = geometry.attributes.position;
  const folds = new Float32Array(positions.count);
  const v = new THREE.Vector3();

  for (let i = 0; i < positions.count; i++) {
    v.fromBufferAttribute(positions, i);
    const nx = v.x / 1.3;
    const ny = v.y / 1.3;
    const nz = v.z / 1.3;

    // Better human proportions: slightly wider, moderate height, longer front-back
    let x = nx * 0.88;
    let y = ny * 0.84;
    let z = nz * 1.26;

    // Parietal dome (higher, rounder)
    const dome = Math.exp(-Math.pow((nz + 0.08) * 1.9, 2));
    if (ny > 0) {
      y += 0.10 * dome * smoothstep(0.0, 0.85, ny);
    }

    // Frontal rounding - slight forehead flattening
    const frontal = smoothstep(0.05, 1.0, nz);
    if (ny < -0.15) {
      y += 0.08 * frontal * smoothstep(-0.15, -0.75, ny);
    }
    x *= 1.0 - 0.10 * frontal;
    if (ny > 0) y *= 1.0 - 0.04 * frontal;

    // Occipital taper (posterior)
    const occipital = smoothstep(-0.18, -1.0, nz);
    x *= 1.0 - 0.18 * occipital;
    y *= 1.0 - 0.14 * occipital;

    // Temporal bulge (more prominent, rounder)
    const tempY = smoothstep(0.08, -0.78, ny);
    const tempZ = Math.exp(-Math.pow((nz - 0.12) * 1.9, 2));
    const tempLat = smoothstep(0.12, 0.82, Math.abs(nx));
    const temporal = tempY * tempZ * tempLat;
    x += Math.sign(nx || 1) * 0.20 * temporal;
    y -= 0.13 * temporal;

    // Suboccipital lift for cerebellum
    if (ny < -0.1) {
      const backLift =
        smoothstep(-0.25, -0.85, nz) * smoothstep(-0.1, -0.75, ny);
      y += 0.24 * backLift;
    }

    // Skull base flattening
    const floorY =
      -0.52 + 0.09 * Math.max(0, nz) + 0.24 * smoothstep(-0.3, -0.82, nz);
    if (y < floorY) {
      y = floorY + (y - floorY) * 0.14;
    }

    // Longitudinal fissure — deeper and clearly visible on top
    const fissure =
      Math.exp(-Math.pow(x / 0.07, 2)) * smoothstep(-0.12, 0.30, ny);
    y -= 0.22 * fissure;
    z -= 0.03 * fissure;

    // Sylvian fissure (deeper, longer)
    const lateralMask = smoothstep(0.28, 0.72, Math.abs(nx));
    const dSylvian = distToSegment2D(z, y, 0.30, -0.20, -0.14, 0.12);
    const sylvian = lateralMask * Math.exp(-Math.pow(dSylvian / 0.08, 2));
    x -= Math.sign(nx || 1) * 0.16 * sylvian;
    y += 0.04 * sylvian;

    // Central sulcus
    const dCentral = distToSegment2D(z, y, 0.02, 0.76, -0.14, 0.08);
    const central = lateralMask * Math.exp(-Math.pow(dCentral / 0.055, 2));
    x -= Math.sign(nx || 1) * 0.06 * central;

    // Cortical folding (deeper sulci and rounder gyri)
    const f1 =
      Math.sin(nx * 11.0 + ny * 7.5 + nz * 3.2) *
      Math.cos(nz * 9.5 - nx * 4.8 + ny * 2.5);
    const f2 =
      Math.sin(ny * 17.5 - nz * 14.5) *
      Math.cos(nx * 15.0 + ny * 11.5);
    const f3 = Math.sin((nx + ny * 0.6 + nz * 0.8) * 24.0);
    const rawFold = 0.5 + 0.5 * (0.55 * f1 + 0.30 * f2 + 0.15 * f3);
    const sulcusGroove = Math.pow(1.0 - rawFold, 2.0);

    let disp = (rawFold - 0.5) * 0.048 - sulcusGroove * 0.058;
    disp *= 1.0 - 0.45 * sylvian - 0.35 * central - 0.55 * fissure;

    const len = Math.sqrt(x * x + y * y + z * z) || 1;
    x += (x / len) * disp;
    y += (y / len) * disp;
    z += (z / len) * disp;

    positions.setXYZ(i, x, y, z);

    const foldVal = Math.max(
      0,
      Math.min(1, rawFold - 0.45 * sylvian - 0.35 * fissure),
    );
    folds[i] = foldVal;
  }

  geometry.setAttribute("aFold", new THREE.BufferAttribute(folds, 1));
  geometry.computeVertexNormals();

  return new THREE.Mesh(geometry, brainShellMat);
}

const unifiedBrain = createAnatomicalHumanBrain();
brainGroup.add(unifiedBrain);
proceduralBrainParts.push(unifiedBrain);

// ==================== SMALLER, FINER CEREBELLUM ====================
function createAnatomicalCerebellum() {
  const geometry = new THREE.SphereGeometry(1, 112, 84);
  const positions = geometry.attributes.position;
  const folds = new Float32Array(positions.count);
  const v = new THREE.Vector3();

  for (let i = 0; i < positions.count; i++) {
    v.fromBufferAttribute(positions, i);
    const nx = v.x;
    const ny = v.y;
    const nz = v.z;

    // Smaller still — proportional to a real cerebellum
    let x = nx * 0.36;
    let y = ny * 0.19;
    let z = nz * 0.28;

    // Clear vermis notch
    const vermis =
      Math.exp(-Math.pow(nx * 4.5, 2)) * smoothstep(-0.35, 0.85, ny);
    y -= 0.038 * vermis;
    z -= 0.025 * vermis;

    // Fine horizontal folia
    const foliaPhase = ny * 62.0 + Math.sin(nz * 5.0) * 0.55;
    const folia = 0.5 + 0.5 * Math.sin(foliaPhase);
    const ridge = smoothstep(0.22, 0.85, folia);
    const groove = Math.pow(1.0 - ridge, 2.0);

    const disp = (ridge - 0.5) * 0.014 - groove * 0.011;
    x += nx * disp * 0.55;
    y += ny * disp * 1.35;
    z += nz * disp * 0.55;

    positions.setXYZ(i, x, y, z);
    folds[i] = 0.25 + 0.7 * ridge;
  }

  geometry.setAttribute("aFold", new THREE.BufferAttribute(folds, 1));
  geometry.computeVertexNormals();

  const mesh = new THREE.Mesh(geometry, cerebellumMat);
  // Tucked tightly under occipital
  mesh.position.set(0, -0.38, -0.82);
  mesh.rotation.x = 0.10;
  return mesh;
}

const cerebellum = createAnatomicalCerebellum();
brainGroup.add(cerebellum);
proceduralBrainParts.push(cerebellum);

// ==================== ANATOMICAL BRAINSTEM ====================
function createAnatomicalBrainstem() {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.36, -0.26),
    new THREE.Vector3(0, -0.50, -0.16),
    new THREE.Vector3(0, -0.66, -0.20),
    new THREE.Vector3(0, -0.82, -0.27),
    new THREE.Vector3(0, -0.95, -0.32),
  ]);

  const tubularSegments = 48;
  const radialSegments = 28;
  const frames = curve.computeFrenetFrames(tubularSegments, false);

  const positions = [];
  const folds = [];
  const indices = [];
  const p = new THREE.Vector3();
  const n = new THREE.Vector3();
  const b = new THREE.Vector3();

  for (let i = 0; i <= tubularSegments; i++) {
    const t = i / tubularSegments;
    curve.getPointAt(t, p);
    n.copy(frames.normals[i]);
    b.copy(frames.binormals[i]);

    const baseR = 0.105 * (1.0 - 0.42 * t);
    const ponsBulge = 0.075 * Math.exp(-Math.pow((t - 0.36) / 0.18, 2));
    const r = baseR + ponsBulge;

    for (let j = 0; j <= radialSegments; j++) {
      const theta = (j / radialSegments) * Math.PI * 2;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);
      const groove =
        1.0 + 0.055 * Math.cos(theta * 3.0) * smoothstep(0.2, 0.9, t);
      const localR = r * groove;

      positions.push(
        p.x + cosT * n.x * localR + sinT * b.x * localR,
        p.y + cosT * n.y * localR + sinT * b.y * localR,
        p.z + cosT * n.z * localR + sinT * b.z * localR,
      );

      const ventral = 0.5 + 0.5 * Math.sin(theta);
      const ponsMask = Math.exp(-Math.pow((t - 0.38) / 0.22, 2));
      folds.push(0.35 + 0.45 * ventral * (0.4 + 0.6 * ponsMask));
    }
  }

  for (let i = 0; i < tubularSegments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * (radialSegments + 1) + j;
      const bIdx = (i + 1) * (radialSegments + 1) + j;
      const c = (i + 1) * (radialSegments + 1) + j + 1;
      const d = i * (radialSegments + 1) + j + 1;
      indices.push(a, bIdx, d, bIdx, c, d);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3),
  );
  geometry.setAttribute("aFold", new THREE.Float32BufferAttribute(folds, 1));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  return new THREE.Mesh(geometry, brainstemMat);
}

const brainstem = createAnatomicalBrainstem();
brainGroup.add(brainstem);
proceduralBrainParts.push(brainstem);

scene.add(brainGroup);

loadBrainModel(brainGroup, () => {
  proceduralBrainParts.forEach((part) => (part.visible = false));
});

// ==================== REGIONS ====================
const regionNodes = [];

regionsData.forEach((region) => {
  const regionGeo = new THREE.SphereGeometry(0.04, 18, 18);
  const regionMat = new THREE.MeshBasicMaterial({
    color: region.color,
    transparent: true,
    opacity: 0.9,
  });
  const regionMesh = new THREE.Mesh(regionGeo, regionMat);
  regionMesh.position.set(region.pos.x, region.pos.y, region.pos.z);

  regionMesh.userData = {
    id: region.id,
    name: region.name,
    func: region.func,
    originalColor: region.color,
    provenance: region.provenance || "Estimated",
    eegIntensity: 20,
    baseScale: 1,
    atlasOnly: !!region.atlasOnly,
  };

  regionMesh.scale.set(0.001, 0.001, 0.001);
  if (region.atlasOnly) {
    regionMesh.visible = false;
  }
  brainGroup.add(regionMesh);
  regionNodes.push(regionMesh);
});

applyEEGState(eegState);

// ==================== CONNECTOME ====================
function brainPoint(rMin, rMax) {
  const u = Math.random();
  const v = Math.random();
  const theta = 2 * Math.PI * u;
  const phi = Math.acos(2 * v - 1);
  const r = rMin + (rMax - rMin) * Math.cbrt(Math.random());
  let x = r * Math.sin(phi) * Math.cos(theta) * 0.84;
  let y = r * Math.sin(phi) * Math.sin(theta) * 0.76;
  let z = r * Math.cos(phi) * 1.20;

  if (y < -0.44) {
    if (z < -0.55 && Math.random() > 0.25) {
      x = (Math.random() - 0.5) * 0.85;
      y = -0.40 - Math.random() * 0.22;
      z = -0.74 - Math.random() * 0.28;
    } else {
      y = -0.42 + Math.random() * 0.05;
    }
  }
  return new THREE.Vector3(x, y, z);
}

function clampInsideBrain(p) {
  if (Math.abs(p.x) > 0.88) p.x = Math.sign(p.x) * 0.88;
  if (p.y > 0.84) p.y = 0.84;
  if (p.y < -0.44) p.y = -0.44;
  if (Math.abs(p.z) > 1.24) p.z = Math.sign(p.z) * 1.24;
  return p;
}

const fiberPalette = [
  new THREE.Color(0xff3db2),
  new THREE.Color(0x00e5ff),
  new THREE.Color(0x8a5cff),
  new THREE.Color(0x4dff9e),
];

// Neurons — sorted by anatomical region so they appear in waves
const neuronCount = 1300;
const neuronPairs = [];
for (let i = 0; i < neuronCount; i++) {
  const p = brainPoint(0.06, 0.96);
  neuronPairs.push({ p, order: anatomicalWaveOrder(p.x, p.y, p.z) });
}
neuronPairs.sort((a, b) => a.order - b.order);

const neuronPositions = new Float32Array(neuronCount * 3);
const neuronColors = new Float32Array(neuronCount * 3);
neuronPairs.forEach((np, i) => {
  neuronPositions[i * 3] = np.p.x;
  neuronPositions[i * 3 + 1] = np.p.y;
  neuronPositions[i * 3 + 2] = np.p.z;
  const c = fiberPalette[Math.floor(Math.random() * fiberPalette.length)];
  neuronColors[i * 3] = c.r;
  neuronColors[i * 3 + 1] = c.g;
  neuronColors[i * 3 + 2] = c.b;
});

const neuronGeometry = new THREE.BufferGeometry();
neuronGeometry.setAttribute(
  "position",
  new THREE.BufferAttribute(neuronPositions, 3),
);
neuronGeometry.setAttribute(
  "color",
  new THREE.BufferAttribute(neuronColors, 3),
);
neuronGeometry.setDrawRange(0, 0);

const neuronMaterial = new THREE.PointsMaterial({
  size: 0.055,
  map: glowTexture,
  vertexColors: true,
  transparent: true,
  opacity: 0.0,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
});
const neurons = new THREE.Points(neuronGeometry, neuronMaterial);
brainGroup.add(neurons);

const fiberGroups = [];
const fiberSegmentsMeta = [];

function createFiberGroup(colorHex, count, maxDist, baseOpacity) {
  // Collect pairs with wave order, sort, then flatten
  const pairs = [];
  for (let i = 0; i < count; i++) {
    const a = brainPoint(0.12, 0.96);
    let b = new THREE.Vector3(
      a.x + (Math.random() - 0.5) * maxDist,
      a.y + (Math.random() - 0.5) * maxDist * 0.8,
      a.z + (Math.random() - 0.5) * maxDist * 1.1,
    );
    b = clampInsideBrain(b);
    const mid = a.clone().add(b).multiplyScalar(0.5);
    pairs.push({ a, b, order: anatomicalWaveOrder(mid.x, mid.y, mid.z) });
  }
  pairs.sort((p1, p2) => p1.order - p2.order);

  const positions = [];
  pairs.forEach((p) => {
    positions.push(p.a.x, p.a.y, p.a.z, p.b.x, p.b.y, p.b.z);
    fiberSegmentsMeta.push({ a: p.a.clone(), b: p.b.clone() });
  });

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setDrawRange(0, 0);

  const mat = new THREE.LineBasicMaterial({
    color: colorHex,
    transparent: true,
    opacity: 0.0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const lines = new THREE.LineSegments(geo, mat);
  brainGroup.add(lines);
  fiberGroups.push({
    geo,
    mat,
    totalVerts: positions.length / 3,
    baseOpacity,
  });
}

createFiberGroup(0xff3db2, 420, 0.40, 0.12);
createFiberGroup(0x00e5ff, 420, 0.44, 0.11);
createFiberGroup(0x8a5cff, 360, 0.48, 0.10);
createFiberGroup(0x4dff9e, 260, 0.38, 0.08);

// ==================== CORTICAL CONTOUR ====================
const shellNodeCount = 360;
const shellNodes = [];
for (let i = 0; i < shellNodeCount; i++) {
  const u = Math.random();
  const v = Math.random();
  const theta = 2 * Math.PI * u;
  const phi = Math.acos(2 * v - 1);
  const r = 0.93 + Math.random() * 0.06;
  const nx = Math.sin(phi) * Math.cos(theta);
  const ny = Math.sin(phi) * Math.sin(theta);
  const nz = Math.cos(phi);

  let x = nx * r * 0.86;
  let y = ny * r * 0.80;
  let z = nz * r * 1.22;

  if (ny < -0.1) y *= 0.85;
  if (nz < -0.2) {
    const occ = smoothstep(-0.2, -1.0, nz);
    x *= 1.0 - 0.16 * occ;
  }
  shellNodes.push(new THREE.Vector3(x, y, z));
}

const shellSegments = [];
for (let i = 0; i < shellNodeCount; i++) {
  const p1 = shellNodes[i];
  let connections = 0;
  for (let j = i + 1; j < shellNodeCount && connections < 3; j++) {
    const p2 = shellNodes[j];
    const d = p1.distanceTo(p2);
    if (d > 0.1 && d < 0.26) {
      shellSegments.push(p1.x, p1.y, p1.z, p2.x, p2.y, p2.z);
      connections++;
    }
  }
}

const shellGeo = new THREE.BufferGeometry();
shellGeo.setAttribute(
  "position",
  new THREE.Float32BufferAttribute(shellSegments, 3),
);
shellGeo.setDrawRange(0, 0);
const shellMat = new THREE.LineBasicMaterial({
  color: 0xff4fc3,
  transparent: true,
  opacity: 0.0,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
});
const shellLines = new THREE.LineSegments(shellGeo, shellMat);
brainGroup.add(shellLines);

// ==================== PULSES & SPARKLES ====================
const pulseCount = 120;
const pulseGeometry = new THREE.BufferGeometry();
const pulsePositions = new Float32Array(pulseCount * 3);
const pulseColors = new Float32Array(pulseCount * 3);
const pulsesData = [];
const pulsePalette = [
  new THREE.Color(0xffffff),
  new THREE.Color(0x00ffff),
  new THREE.Color(0xff66cc),
  new THREE.Color(0xffdd44),
];

for (let i = 0; i < pulseCount; i++) {
  const segIdx = Math.floor(Math.random() * fiberSegmentsMeta.length);
  const seg = fiberSegmentsMeta[segIdx];
  pulsesData.push({
    segIdx,
    a: seg.a.clone(),
    b: seg.b.clone(),
    progress: Math.random(),
    speed: 0.35 + Math.random() * 0.5,
  });

  pulsePositions[i * 3] = seg.a.x;
  pulsePositions[i * 3 + 1] = seg.a.y;
  pulsePositions[i * 3 + 2] = seg.a.z;

  const c = pulsePalette[Math.floor(Math.random() * pulsePalette.length)];
  pulseColors[i * 3] = c.r;
  pulseColors[i * 3 + 1] = c.g;
  pulseColors[i * 3 + 2] = c.b;
}

pulseGeometry.setAttribute(
  "position",
  new THREE.BufferAttribute(pulsePositions, 3),
);
pulseGeometry.setAttribute(
  "color",
  new THREE.BufferAttribute(pulseColors, 3),
);
const pulseMaterial = new THREE.PointsMaterial({
  size: 0.11,
  map: glowTexture,
  vertexColors: true,
  transparent: true,
  opacity: 0.0,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
});
const pulses = new THREE.Points(pulseGeometry, pulseMaterial);
brainGroup.add(pulses);

const sparkleCount = 90;
const sparklePositions = new Float32Array(sparkleCount * 3);
for (let i = 0; i < sparkleCount; i++) {
  const idx = Math.floor(Math.random() * neuronCount) * 3;
  sparklePositions[i * 3] = neuronPositions[idx];
  sparklePositions[i * 3 + 1] = neuronPositions[idx + 1];
  sparklePositions[i * 3 + 2] = neuronPositions[idx + 2];
}
const sparkleGeometry = new THREE.BufferGeometry();
sparkleGeometry.setAttribute(
  "position",
  new THREE.BufferAttribute(sparklePositions, 3),
);
const sparkleMaterial = new THREE.PointsMaterial({
  size: 0.15,
  color: 0xffffff,
  map: glowTexture,
  transparent: true,
  opacity: 0.0,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
});
const sparkles = new THREE.Points(sparkleGeometry, sparkleMaterial);
brainGroup.add(sparkles);

// ==================== MATERIALIZATION CLOUD ====================
const cloudCount = 1700;
const cloudPositions = new Float32Array(cloudCount * 3);
const cloudColors = new Float32Array(cloudCount * 3);
const cloudData = [];

for (let i = 0; i < cloudCount; i++) {
  const target = brainPoint(0.72, 1.02);
  const dir = new THREE.Vector3(
    Math.random() - 0.5,
    Math.random() - 0.5,
    Math.random() - 0.5,
  ).normalize();
  const startDist = 2.2 + Math.random() * 2.4;
  const startPos = dir.multiplyScalar(startDist);

  cloudData.push({
    start: startPos.clone(),
    target: target.clone(),
    speed: 0.45 + Math.random() * 0.55,
    swirl: (Math.random() - 0.5) * 1.4,
  });

  cloudPositions[i * 3] = startPos.x;
  cloudPositions[i * 3 + 1] = startPos.y;
  cloudPositions[i * 3 + 2] = startPos.z;

  const c = fiberPalette[Math.floor(Math.random() * fiberPalette.length)];
  cloudColors[i * 3] = c.r;
  cloudColors[i * 3 + 1] = c.g;
  cloudColors[i * 3 + 2] = c.b;
}

const cloudGeometry = new THREE.BufferGeometry();
cloudGeometry.setAttribute(
  "position",
  new THREE.BufferAttribute(cloudPositions, 3),
);
cloudGeometry.setAttribute(
  "color",
  new THREE.BufferAttribute(cloudColors, 3),
);
const cloudMaterial = new THREE.PointsMaterial({
  size: 0.08,
  map: glowTexture,
  vertexColors: true,
  transparent: true,
  opacity: 1.0,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
});
const materializeCloud = new THREE.Points(cloudGeometry, cloudMaterial);
scene.add(materializeCloud);

// ==================== POPULATE ATLAS SELECT ====================
(function populateAtlasSelect() {
  const sel = document.getElementById("atlas-select");
  if (!sel) return;
  atlasConditions.forEach((c) => {
    const opt = document.createElement("option");
    opt.value = c.id;
    opt.textContent = "Atlas: " + c.name;
    sel.appendChild(opt);
  });
  sel.addEventListener("change", (e) => {
    window.activateAtlasCondition(e.target.value);
  });
})();

// ==================== TOOLTIP ====================
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
const tooltip = document.getElementById("tooltip");
const ttName = document.getElementById("tt-name");
const ttFunc = document.getElementById("tt-func");

window.addEventListener("mousemove", (event) => {
  const rect = renderer.domElement.getBoundingClientRect();
  mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

  raycaster.setFromCamera(mouse, camera);
  raycaster.params.Points.threshold = 0.1;

  const intersects = raycaster.intersectObjects(regionNodes);

  if (intersects.length > 0 && materializeElapsed > 3.6) {
    const hit = intersects[0].object;
    if (hit.visible) {
      ttName.innerText = hit.userData.name;
      ttFunc.innerText = hit.userData.func;

      const badge = document.getElementById("tt-provenance");
      if (badge) {
        const prov = getProvenanceForNode(hit);
        badge.innerText = prov;
        badge.className = "badge " + prov.toLowerCase();
      }

      tooltip.style.opacity = 1;
      tooltip.style.left = event.clientX + 15 + "px";
      tooltip.style.top = event.clientY + 15 + "px";
      return;
    }
  }
  tooltip.style.opacity = 0;
});

// ==================== ANIMATION LOOP ====================
let globalTime = 0;

function updateMaterialization(dt) {
  if (materializeRunning) {
    materializeElapsed += dt;
    if (materializeElapsed >= MATERIALIZE_TOTAL) {
      materializeElapsed = MATERIALIZE_TOTAL;
      materializeRunning = false;
    }
  }

  // Converging energy cloud (0 -> 2.9s)
  if (materializeElapsed < 2.9) {
    const cloudProgress = smoothstep(0.0, 2.4, materializeElapsed);
    const arr = cloudGeometry.attributes.position.array;
    for (let i = 0; i < cloudCount; i++) {
      const d = cloudData[i];
      const localT = Math.min(1, cloudProgress * d.speed + 0.15);
      const ease = 1.0 - Math.pow(1.0 - localT, 3);
      const x = d.start.x + (d.target.x - d.start.x) * ease;
      const y = d.start.y + (d.target.y - d.start.y) * ease;
      const z = d.start.z + (d.target.z - d.start.z) * ease;
      const swirlAmount = Math.sin(ease * Math.PI) * d.swirl * 0.45;
      const cs = Math.cos(swirlAmount);
      const sn = Math.sin(swirlAmount);
      arr[i * 3] = x * cs - z * sn;
      arr[i * 3 + 1] =
        y + Math.sin(globalTime * 2.0 + i) * 0.03 * (1 - ease);
      arr[i * 3 + 2] = x * sn + z * cs;
    }
    cloudGeometry.attributes.position.needsUpdate = true;
    cloudMaterial.opacity = 1.0 - smoothstep(1.9, 2.9, materializeElapsed);
    materializeCloud.visible = true;
  } else {
    materializeCloud.visible = false;
  }

  // PHASE 1: Neurons and fibers weave progressively by region (0.3s -> 3.4s)
  const tConnect = smoothstep(0.3, 3.4, materializeElapsed);
  neuronMaterial.opacity = 0.9 * smoothstep(0.3, 1.4, materializeElapsed);
  neuronMaterial.size = 0.03 + 0.025 * tConnect;
  neuronGeometry.setDrawRange(0, Math.floor(neuronCount * tConnect));

  fiberGroups.forEach((fg) => {
    fg.mat.opacity = fg.baseOpacity * Math.min(1, tConnect * 1.6);
    fg.geo.setDrawRange(0, Math.floor(fg.totalVerts * tConnect));
  });

  shellMat.opacity = 0.11 * smoothstep(1.0, 3.0, materializeElapsed);
  shellGeo.setDrawRange(
    0,
    Math.floor(
      (shellSegments.length / 3) * smoothstep(1.0, 3.2, materializeElapsed),
    ),
  );

  pulseMaterial.opacity = smoothstep(2.2, 3.6, materializeElapsed);
  sparkleMaterial.opacity =
    smoothstep(2.2, 3.6, materializeElapsed) *
    (0.55 + 0.45 * Math.sin(globalTime * 4.0));

  // PHASE 2: Purple cortex materializes AROUND connectome (2.2s -> 4.4s)
  const tShell = smoothstep(2.2, 4.4, materializeElapsed);
  brainShellMat.uniforms.uMaterialize.value = tShell;
  cerebellumMat.uniforms.uMaterialize.value = smoothstep(
    2.4,
    4.5,
    materializeElapsed,
  );
  brainstemMat.uniforms.uMaterialize.value = smoothstep(
    2.5,
    4.6,
    materializeElapsed,
  );
  brainGroup.scale.setScalar(0.98 + 0.02 * tShell);

  // PHASE 3: Region markers appear LAST (4.2s -> 5.6s)
  const tRegions = smoothstep(4.2, 5.6, materializeElapsed);
  regionNodes.forEach((node) => {
    if (node.userData.atlasOnly) return;
    const baseScale = node.userData.baseScale || 1;
    const s = Math.max(0.001, baseScale * tRegions);
    node.scale.set(s, s, s);
  });
}

function updatePulses(dt) {
  const arr = pulseGeometry.attributes.position.array;
  for (let i = 0; i < pulseCount; i++) {
    const p = pulsesData[i];
    p.progress += p.speed * dt;
    if (p.progress > 1) {
      p.progress = 0;
      const segIdx = Math.floor(Math.random() * fiberSegmentsMeta.length);
      const seg = fiberSegmentsMeta[segIdx];
      p.segIdx = segIdx;
      p.a.copy(seg.a);
      p.b.copy(seg.b);
    }
    arr[i * 3] = p.a.x + (p.b.x - p.a.x) * p.progress;
    arr[i * 3 + 1] = p.a.y + (p.b.y - p.a.y) * p.progress;
    arr[i * 3 + 2] = p.a.z + (p.b.z - p.a.z) * p.progress;
  }
  pulseGeometry.attributes.position.needsUpdate = true;
}

function updateAtlasHighlight() {
  if (!activeCondition) return;

  Object.keys(atlasHighlightState).forEach((rid) => {
    const node = regionNodes.find((n) => n.userData.id === rid);
    if (!node) return;
    const state = atlasHighlightState[rid];
    const pulse = 0.5 + 0.5 * Math.sin(globalTime * 3.2 + state.pulsePhase);
    const s = (node.userData.baseScale || 1) * (1.25 + 0.25 * pulse);
    node.scale.set(s, s, s);
    node.material.color.setHex(state.targetColor);
    node.material.opacity = 0.55 + 0.4 * pulse;
  });
}

let lastFrameTime = performance.now();

function animate() {
  requestAnimationFrame(animate);

  const now = performance.now();
  const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
  lastFrameTime = now;

  if (isAnimating) {
    globalTime += dt;
  }

  brainShellMat.uniforms.uTime.value = globalTime;
  cerebellumMat.uniforms.uTime.value = globalTime;
  brainstemMat.uniforms.uTime.value = globalTime;

  updateMaterialization(isAnimating ? dt : 0);

  if (isAnimating && materializeElapsed > 2.2) {
    updatePulses(dt);
    sparkleMaterial.opacity =
      smoothstep(2.2, 3.6, materializeElapsed) *
      (0.55 + 0.45 * Math.sin(globalTime * 4.0));
    neuronMaterial.size = 0.055 + 0.008 * Math.sin(globalTime * 2.2);
    shellMat.opacity = 0.11 * (0.85 + 0.15 * Math.sin(globalTime * 1.8));
    stars.rotation.y += 0.0004;
  }

  updateAtlasHighlight();

  controls.autoRotate = isAutoRotating;
  controls.update();
  renderer.render(scene, camera);
}

function onWindowResize() {
  const panel = document.getElementById("clinical-panel");
  const width = panel.classList.contains("open")
    ? window.innerWidth * 0.65
    : window.innerWidth;
  camera.aspect = width / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(width, window.innerHeight);
}
window.addEventListener("resize", onWindowResize);
onWindowResize();
animate();