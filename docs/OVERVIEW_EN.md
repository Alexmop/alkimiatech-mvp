# ALKIMIATECH — Detailed Executive Overview

**Project reference document**
**Last updated:** December 23, 2026
**Maintainer:** Alejandro Morales
**Contact:** hello@alkimiatech.dev
**Repository:** github.com/Alexmop/alkimiatech-mvp
**Website:** alexmop.github.io/alkimiatech-mvp

---

## 1. What AlkimiaTech is

**AlkimiaTech** is a **Physiological Intelligence Platform** within the HealthTech/MedTech sector. It is not a mobile app or a consumer product: it is a **software engine** (B2B SaaS + Licensing + Collaborative R&D) that transforms physiological data from wearables and biomedical sensors into **structured clinical intelligence**, represented on an interactive **3D digital twin of the human body**.

### Institutional definition

> *AlkimiaTech is an AI-powered physiological intelligence platform designed to transform wearable and biomedical sensor data into structured physiological insights through an interactive 3D digital twin of the human body. Its modular architecture combines physiological data acquisition, signal processing, computational analysis, and interactive anatomical visualization, supporting research, remote monitoring, and future clinical validation.*

### Strategic positioning

Interoperable technological infrastructure for physiological research and digital health, aimed at universities, hospitals, neurotechnology companies, pharmaceutical companies, and medical device manufacturers.

---

## 2. Objective and mission

- **Mission:** build a scientifically defensible platform that integrates real physiological data (wearables, EEG, ECG, CGM, IMU) and converts it into comprehensible 3D anatomical representations for physicians and researchers.
- **Long-term vision:** an ecosystem of **physiological digital twins** (Neuromap, CardioMap, MetaboMap, MotionMap, BioMap) built on a reusable central engine.
- **European goal:** position AlkimiaTech as a serious R&D technology proposal before European universities and hospitals (EPFL, imec, TUM, Radboud, Karolinska) and explore funding via Horizon Europe / EIT Health.
- **Not a current goal:** selling a consumer app or presenting unvalidated diagnostic capabilities.

---

## 3. Scientific field: neuroscience and neurotechnology

AlkimiaTech operates at the intersection of:

- **Computational neuroscience** (modeling, connectivity, brain activity).
- **Neurotechnology** (EEG, neuroimaging, sensor integration).
- **Biomedical engineering** (signal processing, HL7/FHIR interoperability).
- **Digital health** (remote monitoring, digital twins).

**Initial research application:** epilepsy (research focus, not demonstrated diagnostic capability). **Scalable to:** Alzheimer's, Parkinson's, cardiology, and metabolism (diabetes).

**Long-term strategic lines:**

- **AlkimiaTech Neuro** — EEG, brain connectivity, neurotechnology, neurorehabilitation.
- **AlkimiaTech Cardio** — ECG, cardiovascular signals, temporal analysis.
- **AlkimiaTech Bio** — metabolism, healthy aging, longitudinal research.

---

## 4. Technical architecture (3 layers)

| Layer | Responsibility | Technology |
|-------|----------------|------------|
| **1. Data Acquisition** | Physiological signal capture | Wearables (BLE), EEG, ECG, CGM, IMU |
| **2. AI Engine** | Processing, filtering, predictive models | Python + FastAPI + SQLite (→ PostgreSQL/TimescaleDB) |
| **3. Digital Twin & Clinical Intelligence** | 3D anatomical visualization for physicians | Three.js / WebGL + Flutter (app) |

**Design principle:** each layer is replaceable without rebuilding the system. A new wearable manufacturer only touches layer 1; a new AI model only touches layer 2; a new anatomical module only touches layer 3.

**Security:** endpoint validation and penetration testing with Kali Linux. ASUS USB-BT400 Bluetooth adapter validated with Amazfit Bip 6.

---

## 5. Scientific Golden Rule

Every visualization and every data point must strictly distinguish:

| Label | Meaning | Example |
|-------|---------|---------|
| **Measured** | Directly measured by a sensor | Clinical EEG; HR from an Amazfit |
| **Estimated** | Computed or inferred by a model | Estimated HRV; activity derived from EEG report |
| **Simulated** | Artificially generated for testing or demos | Alzheimer's/Parkinson layers without real data |

**Explicit prohibition:** no brain region may be illuminated and presented as "real neuronal activity" based solely on a commercial smartwatch. An Amazfit does not measure neuronal activity. Claiming real brain activity requires EEG, neuroimaging, or another direct neurological measurement.

**Positioning implication:** AlkimiaTech is not presented as a clinically validated predictive medical technology, but as a **functional technology platform in research phase**, ready to integrate real sensors and scientific validation.

---

## 6. Neuromap — main demonstration module

### The 5 visual levels of the clinical experience

| Level | Name | What it shows | Current status |
|-------|------|---------------|----------------|
| 1 | **Anatomy** | 3D anatomical brain, selectable regions | Active development |
| 2 | **Neural Networks** | Neuronal connections, pulses, synapses | Functional (fibers + pulses) |
| 3 | **Physiological Signals** | EEG, ECG, HRV graphs | Clinical panel with EEG states |
| 4 | **AI Analysis** | Model outputs, detected anomalies | Not yet implemented |
| 5 | **Temporal Evolution** | Timeline, before/after comparison | Not yet implemented |

### Current Neuromap features

- Translucent 3D brain with human anatomical silhouette (frontal, parietal, temporal, occipital, Sylvian fissure, longitudinal fissure).
- Cerebellum with folia and curved brainstem (aesthetic refinement in progress).
- Connectome: neurons, multicolor fibers, animated pulses, sparkles.
- **Materialization animation** on open (converging cloud → brain → neurons → connections → regions).
- **Real EEG physiological states** integrated from the founder's clinical reports (2025-09-10 and 2026-12-09): Eyes Closed, Eyes Open, Hyperventilation, Sleep N1-N2.
- **Pathology layers** (Alzheimer's/Parkinson's) explicitly marked as `Simulated`.
- **Tooltips** with anatomical function and provenance label.
- **HUD controls**: Auto-Rotate ON/OFF, Pause/Play Animation, Materialize ⟳, Clinical Data.
- **Clinical EEG panel** with state selector and PDF viewer (pending local PDF connection).
- **External model loader** ready for `models/brain.glb` (Blender/3D Slicer) with procedural brain fallback.

---

## 7. Concrete technical progress (as of Dec/2026)

| Component | Status | Description |
|-----------|--------|-------------|
| **Flutter App** | Functional | Bluetooth simulation (HR, SpO2). |
| **FastAPI Backend** | Functional | REST API with validations and research risk endpoint. Separate repo: `smartwatch_backend`. |
| **Real Bluetooth** | Functional | Connection with Amazfit Bip 6 from Kali. |
| **API Security** | Validated | Nmap, curl, boundary validation, hcitool. |
| **Neuromap 3D** | Modular | Professional structure (css/, js/, data/, scene/, models/). |
| **Landing Page** | Published | `alexmop.github.io/alkimiatech-mvp/` |
| **LinkedIn** | Updated | `linkedin.com/company/alkimiatech-startup` |
| **Documentation** | Scientific rigor | STATUS_REPORT, WHITEPAPER, ONE_PAGER corrected (ES + EN). |

### Recent commit history on `feature/neuromap`

- Modular structure + `ARCHITECTURE.md` + scientific rigor in documentation.
- CSS extraction to `css/base.css` and `css/hud.css`.
- JS extraction to `js/main.js`, unification of `brain_regions.js`, duplicate removal.
- `Measured/Estimated/Simulated` labels + ON/OFF button.
- Integration of real EEG data from two studies.
- Galactic connectome and 3D materialization.
- Loader prepared for `.glb` from Blender/3D Slicer.

---

## 8. AI-assisted engineering ecosystem (AADP protocol)

AlkimiaTech operates as a distributed development team, with a single source of truth (GitHub) and strict collaboration rules:

| Tool | Role | Rule |
|------|------|------|
| **ChatGPT** | Chief Technology Architect | Architecture, research, planning. Does not code Neuromap. |
| **DeepSeek** | Neuromap Lead Developer | Writes code in `feature/neuromap`. Never touches `main`. |
| **Claude** | Senior Software Engineer | Reviews, refactors, detects bugs. Does not rewrite everything on its own. |
| **Blender** | Anatomical modeling | Delivers `.glb` + metadata. |
| **Three.js** | Web visualization engine | Consumes models and represents data. |
| **3D Slicer** | Scientific reference | Segmentation and reconstruction from medical imaging. |
| **GitHub** | Single source of truth | Every significant change goes through Git, tests, and human review. |

### Branch structure

- `main` — stable version, reviewed code only.
- `develop` — integration of verified features.
- `feature/neuromap` — DeepSeek develops.
- `review/neuromap` — Claude reviews via PR.

### Rules

- DeepSeek never works directly on `main`.
- Claude does not rewrite the whole project on its own initiative.
- ChatGPT does not change architectural decisions without documenting them.
- Every significant change goes through Git, tests, and human review.

---

## 9. Cooperation and European expansion strategy

**Business model:** B2B SaaS + licensing + collaborative R&D. **Not direct consumer app sales.**

### Target sectors

- Neurotechnology and wearable companies (license software).
- Hospitals and clinics (remote monitoring).
- Pharmaceutical companies (clinical trials, monitoring).
- Universities and laboratories (scientific knowledge).
- Biotechnology companies (medical R&D).
- Medical device industry (sensors).
- Governments (regulation, investment, infrastructure).

### Target European consortium

| Institution | Role sought |
|-------------|-------------|
| **EPFL** | Neurophysiological modeling and visualization. |
| **imec** | Sensor integration and signal acquisition. |
| **TUM** | Biomedical architecture and technical validation. |
| **Radboud** | Computational brain research. |
| **Karolinska** | Clinical collaboration and protocol design. |

### Presentation strategy

Modular international dossier with:

1. Executive Summary
2. Technology Architecture
3. Neuromap 3D
4. Research Roadmap
5. European Collaboration
6. Funding Strategy (Horizon Europe / EIT Health)
7. Intellectual Property
8. Regulatory & Data Governance

**Communication rule:** do not use phrases like "AI that detects Parkinson's" without validation. Use "platform under development for research and physiological signal analysis." That generates credibility with scientists and institutions.

---

## 10. Intellectual property and data governance

- **IP:** founder's technology ownership, licensing, and collaboration through agreements.
- **Data protection:** strict separation between public data (code, documentation) and private data (`data/private/` ignored by Git; `.env`, `*.key`, `*.pem`, `*.ezdata`, `*.ezevents` blocked).
- **Future compliance:** preparation for health compliance (European MDR, Mexican LFPDPPP, European GDPR).
- **Clinical data:** the founder's EEG reports are used as `Estimated`; no patient data is ever uploaded to the public repository.
- **Proprietary 3D models:** `.obj`/`.mtl` files from commercial viewers (Cadwell) are used only locally as technical reference; they are not published. The final demo model must be a proprietary `.glb` with an appropriate license (MNI152 / FreeSurfer / reconstruction from anonymized medical imaging).

---

## 11. Roadmap

### Phase 1 — Technological and architectural consolidation (current)

- Finish Neuromap 3D with world-class aesthetics and anatomy.
- Integrate real physiological data (EEG).
- Clearly separate Measured / Estimated / Simulated.
- Document backend and APIs.
- **In progress:** cerebellum, deeper purple translucency, materialization order.

### Phase 2 — Real anatomical model and raw data

- Install Blender + 3D Slicer.
- Export licensed anatomical `brain.glb`.
- Connect `.ezdata`/EDF/CSV from real EEG studies → move from `Estimated` to `Measured`.

### Phase 3 — Scientific evidence

- Select initial application (epilepsy).
- Secure a scientific advisor in neuroscience or biomedical engineering.
- Define validation protocols.
- Prepare a reproducible demonstration.

### Phase 4 — European collaboration

- Contact EPFL, imec, NeurotechEU.
- Present the Whitepaper.
- Search for an interested principal investigator.
- Propose a joint pilot project.
- Explore Horizon Europe and EIT Health.

### Phase 5 — Regulatory and clinical (long term)

- CE MDR certification as Class IIa SaMD (Software as a Medical Device), conditional on successful clinical validation.

---

## 12. Current status summary

| Dimension | Status |
|-----------|--------|
| **Functional** | Operational prototype |
| **Data** | Simulated + founder's clinical reports (`Estimated`) |
| **Legal entity** | In progress |
| **European goal** | Integral (dossier + consortium in preparation) |
| **Repository** | `github.com/Alexmop/alkimiatech-mvp` (branch `feature/neuromap`) |
| **Contact** | `hello@alkimiatech.dev` |
| **Founder** | Alejandro Morales |

---

## 13. Why AlkimiaTech is defensible in Europe

1. **Real working prototype** — not just an idea; there is an app, backend, validated security, Neuromap 3D, and documentation.
2. **Interoperable architecture** — can integrate different manufacturers and sensors without rebuilding the system.
3. **Explicit scientific rigor** — the Measured/Estimated/Simulated rule and cautious language differentiate AlkimiaTech from projects with exaggerated promises.
4. **Collaborative vision** — the goal is to research and develop technology with universities, hospitals, and companies, not to sell an app.
5. **Modular scalability** — Neuromap as an advanced demo; the central engine serves CardioMap, MetaboMap, MotionMap, and BioMap.
6. **Proprietary assets** — the founder's real EEG reports (2025 and 2026) as a clinical baseline; validated Bluetooth connection with Amazfit Bip 6.

---

## 14. One-sentence summary

> **AlkimiaTech** is a physiological intelligence platform in research phase that transforms wearable and biomedical sensor data into clinically defensible 3D anatomical representations, distinguished by its scientific rigor (Measured/Estimated/Simulated), and designed to collaborate with European universities, hospitals, and companies in the validation and expansion of physiological digital twins — Neuromap (brain) as the main demonstration module, with CardioMap, MetaboMap, MotionMap, and BioMap as future expansion.

---

*Living document. Updated as the project progresses.*