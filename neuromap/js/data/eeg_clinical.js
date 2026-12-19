// neuromap/js/data/eeg_clinical.js
// Clinical data extracted from EEG reports:
// - 2025-09-10: Normal awake and N1-N2 sleep EEG. No epileptiform activity.
// - 2026-12-09: Normal awake and NREM N1-N2 sleep EEG. Absence of epileptiform activity.
// Provenance: "Estimated" from clinical report (will be "Measured" when raw EDF/PDF is parsed).

export const eegStudies = {
  study_2025: {
    id: "study_2025",
    date: "2025-09-10",
    label: "EEG 2025-09-10",
    heartRate: 60,
    filters: "1-70 Hz",
    sensitivity: "7 uV/mm",
    conclusion: "Normal awake and N1-N2 sleep EEG. No epileptiform activity.",
    provenance: "Estimated",
    states: {
      eyesClosed: {
        label: "Eyes Closed",
        alphaHz: [9, 10.5],
        alphaAmp: [40, 50],
        regions: {
          occipital: 85,
          parietal: 70,
          temporal: 45,
          frontal: 40,
          cerebellum_reg: 25,
          hippocampus: 25,
          substantia_nigra: 20,
        },
      },
      eyesOpen: {
        label: "Eyes Open",
        note: "Alpha attenuation / reactivity",
        regions: {
          occipital: 45,
          parietal: 40,
          temporal: 35,
          frontal: 50,
          cerebellum_reg: 25,
          hippocampus: 25,
          substantia_nigra: 20,
        },
      },
      hyperventilation: {
        label: "Hyperventilation",
        note: "Slowing to theta range",
        regions: {
          occipital: 55,
          parietal: 60,
          temporal: 50,
          frontal: 55,
          cerebellum_reg: 30,
          hippocampus: 35,
          substantia_nigra: 25,
        },
      },
      sleepN1N2: {
        label: "Sleep N1-N2",
        note: "Vertex sharp waves, K-complexes, sleep spindles",
        regions: {
          occipital: 50,
          parietal: 65,
          temporal: 55,
          frontal: 60,
          cerebellum_reg: 30,
          hippocampus: 40,
          substantia_nigra: 25,
        },
      },
    },
  },
  study_2026: {
    id: "study_2026",
    date: "2026-12-09",
    label: "EEG 2026-12-09",
    heartRate: null,
    filters: "1-70 Hz",
    sensitivity: "7 uV/mm",
    conclusion: "Normal awake and NREM N1-N2 sleep EEG. Absence of epileptiform activity.",
    provenance: "Estimated",
    states: {
      eyesClosed: {
        label: "Eyes Closed",
        alphaHz: [10, 11],
        alphaAmp: [30, 60],
        regions: {
          occipital: 88,
          parietal: 72,
          temporal: 48,
          frontal: 42,
          cerebellum_reg: 25,
          hippocampus: 25,
          substantia_nigra: 20,
        },
      },
      eyesOpen: {
        label: "Eyes Open",
        note: "Alpha attenuation / reactivity",
        regions: {
          occipital: 48,
          parietal: 42,
          temporal: 36,
          frontal: 52,
          cerebellum_reg: 25,
          hippocampus: 25,
          substantia_nigra: 20,
        },
      },
      hyperventilation: {
        label: "Hyperventilation",
        note: "Background slowing",
        regions: {
          occipital: 58,
          parietal: 62,
          temporal: 52,
          frontal: 58,
          cerebellum_reg: 30,
          hippocampus: 35,
          substantia_nigra: 25,
        },
      },
      sleepN1N2: {
        label: "Sleep N1-N2",
        note: "Vertex sharp waves, K-complexes, sleep spindles",
        regions: {
          occipital: 52,
          parietal: 68,
          temporal: 58,
          frontal: 62,
          cerebellum_reg: 30,
          hippocampus: 40,
          substantia_nigra: 25,
        },
      },
    },
  },
};