# ALKIMIATECH

**Physiological Intelligence for Neurological Research**

## The Problem

Over 50 million people live with epilepsy worldwide. Current monitoring systems
are reactive—they detect seizures after onset. Patients, families, and
physicians lack reliable tools to understand seizure risk in real time, leading
to severe anxiety, hospitalizations, and preventable deaths (SUDEP).

## Our Solution

AlkimiaTech is a HealthTech/MedTech research prototype that explores whether
wearable data can contribute to neurological research, with an initial interest
in epilepsy. We do not replace existing hardware. We function as an
**interoperable physiological intelligence layer** that integrates with
wearable ecosystems and neurodiagnostic platforms, and that distinguishes
strictly between measured, estimated, and simulated data.

## The Technology (3 Layers)

1. **Data Acquisition:** Real-time physiological biomarkers (HR, HRV, SpO₂,
   movement) via Bluetooth Low Energy (BLE) from commercial smartwatches.
2. **Detection & Emergency:** Automated alerts to caregivers and GPS
   localization during a crisis.
3. **Clinical Platform (Neuromap 3D):** A WebGL-based 3D brain visualization
   tool that maps physiological activity and clinical EEG data onto anatomical
   brain regions for intuitive neurological analysis. Each data point is
   labeled as Measured, Estimated, or Simulated.

## Current Status (MVP)

- ✅ **Functional Prototype:** Flutter app with real Bluetooth integration
  (tested with Amazfit Bip 6).
- ✅ **Secure Backend:** FastAPI + SQLite with data validation.
- ✅ **Neuromap 3D:** Interactive brain mapping with clinical EEG integration.
- ✅ **Security Tested:** Validated via Kali Linux penetration testing.

## Collaboration Model (B2B SaaS + Licensing)

We are seeking strategic partnerships for:

- **API/SDK Integration:** Licensing our platform to wearable manufacturers and
  neurotech companies.
- **Clinical Validation:** Partnering with hospitals and universities (Nordics,
  DACH, Baltics) to validate our approach against real clinical data.
- **Regulatory Pathway:** Co-development towards CE MDR certification
  (Class IIa SaMD), conditional on successful clinical validation.

## Why AlkimiaTech?

- **Differentiation:** We focus on _research into pre-ictal physiological
  patterns_, not just detection.
- **Scalability:** Built to expand beyond epilepsy to Parkinson's, Alzheimer's,
  and cardiology.
- **Agility:** A lean, software-first approach that integrates seamlessly with
  existing hardware.

## Scientific Disclaimer

AlkimiaTech does not claim clinically validated predictive or diagnostic
capabilities. Any reference to seizure forecasting is a research hypothesis,
not a demonstrated feature.

## Let's Collaborate

We are looking for clinical pilots, technology licensing, and research
partnerships.

📧 **Email:** hello@alkimiatech.dev
🔗 **GitHub:** github.com/Alexmop/alkimiatech-mvp
🌐 **Website:** alexmop.github.io/alkimiatech-mvp

_Founder & CEO: Alejandro Morales_