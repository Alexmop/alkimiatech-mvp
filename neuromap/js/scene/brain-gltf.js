// neuromap/js/scene/brain-gltf.js
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OBJLoader } from "three/addons/loaders/OBJLoader.js";

// Model orientation: adjust only if the brain appears sideways or upside down.
// - Upside down / right side up: change x to Math.PI
// - Backwards (frontal lobe behind): change y to Math.PI
const MODEL_ORIENTATION = {
  x: 0,
  y: 0,
  z: Math.PI / 2,
};

// Maximum brain size in Neuromap scene units
const TARGET_MAX_SIZE = 2.9;

function normalizeModel(group) {
  group.rotation.set(
    MODEL_ORIENTATION.x,
    MODEL_ORIENTATION.y,
    MODEL_ORIENTATION.z,
  );
  group.updateMatrixWorld(true);

  const box = new THREE.Box3().setFromObject(group);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());

  const pivot = new THREE.Group();
  group.position.copy(center).multiplyScalar(-1);
  pivot.add(group);
  pivot.updateMatrixWorld(true);

  // Uniform scale to keep anatomical proportions intact
  const maxDim = Math.max(size.x, size.y, size.z);
  if (maxDim > 0) {
    const scale = TARGET_MAX_SIZE / maxDim;
    pivot.scale.setScalar(scale);
  }
  pivot.updateMatrixWorld(true);

  return pivot;
}

function createHologramMaterial() {
  return new THREE.MeshPhongMaterial({
    color: 0x9d7bff,
    emissive: 0x2a1050,
    emissiveIntensity: 0.8,
    specular: 0x66ccff,
    shininess: 45,
    transparent: true,
    opacity: 0.42,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
}

function loadCadwellHemispheres(basePath, onLoaded, onError) {
  const objLoader = new OBJLoader();
  objLoader.setPath(basePath);

  const mat = createHologramMaterial();
  const group = new THREE.Group();
  let loadedCount = 0;

  const loadOne = (filename) => {
    objLoader.load(
      filename,
      (obj) => {
        obj.traverse((child) => {
          if (child.isMesh) {
            child.material = mat;
          }
        });
        group.add(obj);
        loadedCount++;

        if (loadedCount === 2) {
          onLoaded(normalizeModel(group));
        }
      },
      undefined,
      (err) => console.warn("OBJ load failed:", filename, err),
    );
  };

  loadOne("LeftHemisphere.obj");
  loadOne("RightHemisphere.obj");

  setTimeout(() => {
    if (loadedCount === 0) {
      console.warn(
        "Cadwell hemispheres not available, keeping procedural brain.",
      );
      if (onError) onError();
    }
  }, 1500);
}

export function loadBrainModel(parent, onModelLoaded) {
  const gltfLoader = new GLTFLoader();
  gltfLoader.load(
    "./models/brain.glb",
    (gltf) => {
      console.log("SUCCESS: brain.glb loaded.");
      const normalized = normalizeModel(gltf.scene);
      parent.add(normalized);
      if (onModelLoaded) onModelLoaded(normalized);
    },
    undefined,
    () => {
      console.log(
        "INFO: brain.glb not found. Trying local Cadwell OBJ models...",
      );
      loadCadwellHemispheres(
        "./models/cadwell/",
        (normalized) => {
          console.log("SUCCESS: Cadwell OBJ hemispheres loaded.");
          parent.add(normalized);
          if (onModelLoaded) onModelLoaded(normalized);
        },
        () => {
          console.warn(
            "INFO: No external brain model loaded. Procedural brain stays active.",
          );
        },
      );
    },
  );
}