# Project Status Report — AlkimiaTech

**Date:** November 26, 2026
**Version:** MVP 1.1 (scientific rigor correction)
**Status:** Functional — in research and validation phase

---

## Overview

AlkimiaTech is a **Physiological Intelligence Platform** (HealthTech/MedTech)
based on a 3D Digital Twin of the human body. It is not an app: it is a software
engine (B2B SaaS + Licensing) that transforms wearable data into clinical
intelligence, initially focused on **research** on epilepsy and scalable to
Alzheimer's, Parkinson's, cardiology, and diabetes.

**Current demonstration module**: Neuromap (interactive 3D brain).
**Future modules**: CardioMap, MetaboMap, MotionMap, BioMap.

### Mandatory scientific disclaimer

This project strictly distinguishes between **Measured** data (measured by a
sensor), **Estimated** data (computed by a model), and **Simulated** data
(generated for testing). **It does not present clinically validated diagnostic
or predictive capabilities.** Claims about seizure forecasting from heart rate,
blood oxygen, and movement are **research hypotheses**, not demonstrated
capabilities. A commercial smartwatch (Amazfit, Apple Watch) does not measure
neuronal activity.

---

## Technical Progress

| Component           | Status         | Description                                              |
| ------------------- | -------------- | -------------------------------------------------------- |
| **Flutter App**     | ✅ Functional   | UI with Bluetooth simulation (HR, SpO2).                 |
| **FastAPI Backend** | ✅ Functional   | REST API with validations and research risk endpoint.    |
| **Real Bluetooth**  | ✅ Functional   | Connection with Amazfit Bip 6 (detected from Kali).      |
| **API Security**    | ✅ Validated    | Kali Linux tests: validations, errors, limits.           |
| **Neuromap 3D**     | ✅ Functional   | Procedural brain, regions, neuronal particles.           |
| **Landing Page**    | ✅ Published    | `https://alexmop.github.io/alkimiatech-mvp/`             |
| **LinkedIn**        | ✅ Updated      | Professional profile with landing page link.             |

---

## Security Tests Performed

| Test                          | Tool        | Result                                  |
| ----------------------------- | ----------- | --------------------------------------- |
| Port scan                     | Nmap        | Port 8080 open                          |
| API test (GET)                | curl        | `200 OK`                                |
| API test (valid POST)         | curl        | Correct response                        |
| API test (invalid POST)       | curl        | `422 Unprocessable Entity`              |
| Boundary validation           | curl        | Out-of-range values rejected            |
| Bluetooth scan                | hcitool     | Device detected (`Amazfit Bip 6`)       |

---

## Key Metrics

| Metric                         | Value                                   |
| ------------------------------ | --------------------------------------- |
| **API response time**          | < 100 ms                                |
| **Validations implemented**    | 4 fields (HR, SpO2, movement, stress)   |
| **Source code**                | 100% in English                         |
| **Landing page**               | Published and accessible                |

---

## Next Steps

| Task                                              | Priority  | Status    |
| ------------------------------------------------- | --------- | --------- |
| Correct scientific rigor in Neuromap UI           | 🔴 MAX    | In progress |
| Separate inline CSS/JS into modules               | 🔴 MAX    | Pending   |
| Measured/Estimated/Simulated labels               | 🔴 MAX    | Pending   |
| Connect real Bluetooth from app                   | 🟡 HIGH   | Pending   |
| Prepare dossier for European collaboration        | 🟡 HIGH   | Pending   |
| Usability tests                                   | 🟢 MEDIUM | Pending   |

---

## Important Links

| Resource              | URL                                                |
| --------------------- | -------------------------------------------------- |
| Landing Page          | `https://alexmop.github.io/alkimiatech-mvp/`       |
| Repository (App)      | `https://github.com/Alexmop/alkimiatech-mvp`       |
| Repository (Backend)  | `https://github.com/Alexmop/smartwatch_backend`    |
| LinkedIn              | `https://linkedin.com/company/alkimiatech-startup` |
| Email                 | `hello@alkimiatech.dev`                            |

---

## Notes

- All code is documented in English.
- The API includes security validations (limits on HR, SpO2, etc.).
- Kali Linux tests confirmed the API is robust against invalid inputs.
- The ASUS USB-BT400 Bluetooth adapter works correctly with Kali.
- **The backend "risk" endpoint is a research tool, not a validated clinical predictor.**