// neuromap/js/data/brain_regions.js
// Single source of truth for brain regions

export const brainRegions = [
  {
    id: "frontal",
    name: "Frontal Lobe",
    func: "Executive functions, motor control",
    color: 0xffaa55,
    pos: { x: 0, y: 0.8, z: 1.0 },
    provenance: "Estimated", // Assuming normal brain, but just anatomy for now
  },
  {
    id: "parietal",
    name: "Parietal Lobe",
    func: "Somatic sensations",
    color: 0x44ff88,
    pos: { x: 0, y: 1.2, z: 0 },
    provenance: "Estimated",
  },
  {
    id: "temporal",
    name: "Temporal Lobe",
    func: "Auditory, memory",
    color: 0x4466ff,
    pos: { x: 1.2, y: 0, z: 0.2 },
    provenance: "Estimated",
  },
  {
    id: "occipital",
    name: "Occipital Lobe",
    func: "Visual processing",
    color: 0xff4466,
    pos: { x: 0, y: 0.2, z: -1.2 },
    provenance: "Estimated",
  },
  {
    id: "cerebellum_reg",
    name: "Cerebellum",
    func: "Motor coordination",
    color: 0x88ff88,
    pos: { x: 0, y: -1.0, z: -0.5 },
    provenance: "Estimated",
  },
  {
    id: "hippocampus",
    name: "Hippocampus",
    func: "Memory (Alzheimer affected)",
    color: 0xff00ff,
    pos: { x: 0.5, y: -0.1, z: 0.2 },
    provenance: "Simulated", // No real EEG connected yet
  },
  {
    id: "substantia_nigra",
    name: "Substantia Nigra",
    func: "Motor control (Parkinson affected)",
    color: 0xffff00,
    pos: { x: 0, y: -0.4, z: -0.1 },
    provenance: "Simulated", // No real EEG connected yet
  },
];