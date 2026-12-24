// neuromap/js/data/brain_regions.js
// Single source of truth for brain regions aligned to anatomical human brain

export const brainRegions = [
  {
    id: "frontal",
    name: "Frontal Lobe",
    func: "Executive functions, motor control, language",
    color: 0xffaa55,
    pos: { x: 0.0, y: 0.28, z: 1.0 },
    provenance: "Estimated",
  },
  {
    id: "parietal",
    name: "Parietal Lobe",
    func: "Somatic sensations, spatial orientation",
    color: 0x44ff88,
    pos: { x: 0.0, y: 0.72, z: -0.08 },
    provenance: "Estimated",
  },
  {
    id: "temporal",
    name: "Temporal Lobe",
    func: "Auditory processing, memory, language",
    color: 0x4466ff,
    pos: { x: 0.78, y: -0.34, z: 0.14 },
    provenance: "Estimated",
  },
  {
    id: "occipital",
    name: "Occipital Lobe",
    func: "Visual processing",
    color: 0xff4466,
    pos: { x: 0.0, y: 0.06, z: -1.12 },
    provenance: "Estimated",
  },
  {
    id: "cerebellum_reg",
    name: "Cerebellum",
    func: "Motor coordination, balance",
    color: 0x88ff88,
    pos: { x: 0.0, y: -0.46, z: -0.88 },
    provenance: "Estimated",
  },
  {
    id: "hippocampus",
    name: "Hippocampus",
    func: "Memory (Alzheimer affected)",
    color: 0xff00ff,
    pos: { x: 0.32, y: -0.18, z: -0.04 },
    provenance: "Simulated",
  },
  {
    id: "substantia_nigra",
    name: "Substantia Nigra",
    func: "Motor control (Parkinson affected)",
    color: 0xffff00,
    pos: { x: 0.14, y: -0.34, z: -0.18 },
    provenance: "Simulated",
  },
];