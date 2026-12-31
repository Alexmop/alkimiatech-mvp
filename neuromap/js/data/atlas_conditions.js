// neuromap/js/data/atlas_conditions.js
// Atlas of neurological and psychiatric conditions (reference, educational)
// All conditions are shown as "Simulated" — this is a research/educational atlas, not diagnosis.

export const atlasConditions = [
  {
    id: "epilepsy",
    name: "Epilepsy: Temporal Lobe Focus",
    summary:
      "Focal seizures frequently originate in mesial temporal structures. Ictal EEG shows rhythmic theta/delta activity, sharp waves and spikes over temporal leads.",
    regions: ["temporal", "hippocampus", "amygdala"],
    color: 0xff3355,
    sources: [
      "ILAE — International League Against Epilepsy (ilae.org)",
      "WHO — Epilepsy fact sheet",
      "NINDS — Epilepsy information page",
    ],
  },
  {
    id: "alzheimer",
    name: "Alzheimer's Disease",
    summary:
      "Early degeneration in hippocampus and entorhinal cortex; later parietal and frontal atrophy. EEG shows diffuse slowing and reduced posterior alpha reactivity.",
    regions: ["hippocampus", "parietal", "frontal"],
    color: 0xffaa44,
    sources: [
      "NIA — Alzheimer's Disease Fact Sheet",
      "Alzheimer's Association — Brain Changes",
      "Braak & Braak staging (1991)",
    ],
  },
  {
    id: "parkinson",
    name: "Parkinson's Disease",
    summary:
      "Loss of dopaminergic neurons in substantia nigra pars compacta, disrupting basal ganglia circuits. EEG/MEG show increased beta-band synchrony.",
    regions: ["substantia_nigra", "basal_ganglia"],
    color: 0xffdd22,
    sources: [
      "NINDS — Parkinson's Disease",
      "Michael J. Fox Foundation — Brain Basics",
      "Obeso et al. (2017) Nat Rev Neurosci",
    ],
  },
  {
    id: "multiple_sclerosis",
    name: "Multiple Sclerosis",
    summary:
      "Autoimmune demyelination in periventricular and deep white matter. Plaques visible on MRI; EEG may show focal slowing over affected regions.",
    regions: ["white_matter_center", "frontal"],
    color: 0xc44dff,
    sources: [
      "NMSS — What Is MS?",
      "NINDS — Multiple Sclerosis",
      "Compston & Coles (2008) Lancet",
    ],
  },
  {
    id: "migraine",
    name: "Migraine",
    summary:
      "Trigeminovascular activation and cortical spreading depression. Functional involvement of thalamus, insula and visual cortex.",
    regions: ["thalamus", "insula", "occipital"],
    color: 0x8a5cff,
    sources: [
      "IHS — International Headache Society",
      "Goadsby et al. (2017) Physiol Rev",
      "NINDS — Migraine",
    ],
  },
  {
    id: "stroke",
    name: "Ischemic Stroke (MCA territory)",
    summary:
      "Ischemia in middle cerebral artery territory affects motor cortex and language areas. EEG shows focal delta slowing over the affected cortex.",
    regions: ["frontal", "motor_cortex", "temporal"],
    color: 0xcc2244,
    sources: [
      "AHA/ASA — Stroke Guidelines",
      "WHO — Stroke fact sheet",
      "NINDS — Stroke Information",
    ],
  },
];