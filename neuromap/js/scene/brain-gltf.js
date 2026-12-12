// neuromap/js/scene/brain-gltf.js
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

export function loadBrainModel(scene) {
  const loader = new GLTFLoader();
  
  // We will try to load the Blender model from the models/ folder
  loader.load(
    "./models/brain.glb",
    (gltf) => {
      console.log("SUCCESS: Blender brain model loaded.");
      // You can adjust scale/position here once you have the model
      // gltf.scene.scale.set(1, 1, 1);
      scene.add(gltf.scene);
      
      // TO DO: Hide the procedural brain if the .glb loads successfully
    },
    (xhr) => {
      // Progress tracking (optional)
    },
    (error) => {
      console.warn("INFO: brain.glb not found in models/. Using procedural brain fallback.", error);
    }
  );
}