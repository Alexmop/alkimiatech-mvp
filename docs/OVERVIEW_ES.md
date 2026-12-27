# ALKIMIATECH — Resumen Ejecutivo Detallado

**Documento de referencia del proyecto**
**Última actualización:** 23 de diciembre de 2026
**Mantenedor:** Alejandro Morales
**Contacto:** hello@alkimiatech.dev
**Repositorio:** github.com/Alexmop/alkimiatech-mvp
**Sitio:** alexmop.github.io/alkimiatech-mvp

---

## 1. Qué es AlkimiaTech

**AlkimiaTech** es una **Plataforma de Inteligencia Fisiológica** (*Physiological Intelligence Platform*) dentro del sector HealthTech/MedTech. No es una aplicación móvil ni un producto de consumo: es un **motor de software** (B2B SaaS + Licenciamiento + I+D colaborativa) que transforma datos fisiológicos de wearables y sensores biomédicos en **inteligencia clínica estructurada**, representada sobre un **gemelo digital 3D del cuerpo humano**.

### Definición institucional

> *AlkimiaTech is an AI-powered physiological intelligence platform designed to transform wearable and biomedical sensor data into structured physiological insights through an interactive 3D digital twin of the human body. Its modular architecture combines physiological data acquisition, signal processing, computational analysis, and interactive anatomical visualization, supporting research, remote monitoring, and future clinical validation.*

### Posicionamiento estratégico

Infraestructura tecnológica interoperable para investigación fisiológica y salud digital, dirigida a universidades, hospitales, empresas de neurotecnología, farmacéuticas y fabricantes de dispositivos médicos.

---

## 2. Objetivo y misión

- **Misión:** construir una plataforma científicamente defendible que integre datos fisiológicos reales (wearables, EEG, ECG, CGM, IMU) y los convierta en representaciones anatómicas 3D comprensibles para médicos e investigadores.
- **Visión a largo plazo:** un ecosistema de **gemelos digitales fisiológicos** (Neuromap, CardioMap, MetaboMap, MotionMap, BioMap) con un motor central reutilizable.
- **Objetivo europeo:** posicionar a AlkimiaTech como propuesta tecnológica seria de I+D ante universidades y hospitales europeos (EPFL, imec, TUM, Radboud, Karolinska) y explorar financiación vía Horizon Europe / EIT Health.
- **No es objetivo actual:** vender una app al consumidor final ni presentar capacidades diagnósticas no validadas.

---

## 3. Área científica: neurociencia y neurotecnología

AlkimiaTech se mueve en la intersección de:

- **Neurociencia computacional** (modelado, conectividad, actividad cerebral).
- **Neurotecnología** (integración con EEG, neuroimagen, sensores).
- **Ingeniería biomédica** (procesamiento de señal, interoperabilidad HL7/FHIR).
- **Salud digital** (monitorización remota, gemelos digitales).

**Aplicación inicial de investigación:** epilepsia (foco de investigación, no capacidad diagnóstica demostrada). **Escalable a:** Alzheimer, Parkinson, cardiología y metabolismo (diabetes).

**Líneas estratégicas a largo plazo:**

- **AlkimiaTech Neuro** — EEG, conectividad cerebral, neurotecnología, neurorehabilitación.
- **AlkimiaTech Cardio** — ECG, señales cardiovasculares, análisis temporal.
- **AlkimiaTech Bio** — metabolismo, envejecimiento saludable, investigación longitudinal.

---

## 4. Arquitectura técnica (3 capas)

| Capa | Responsabilidad | Tecnología |
|------|----------------|------------|
| **1. Data Acquisition** | Captura de señales fisiológicas | Wearables (BLE), EEG, ECG, CGM, IMU |
| **2. AI Engine** | Procesamiento, filtrado, modelos predictivos | Python + FastAPI + SQLite (→ PostgreSQL/TimescaleDB) |
| **3. Digital Twin & Clinical Intelligence** | Visualización anatómica 3D para médicos | Three.js / WebGL + Flutter (app) |

**Principio de diseño:** cada capa es reemplazable sin reconstruir el sistema. Un nuevo fabricante de wearables solo toca la capa 1; un nuevo modelo de IA solo toca la capa 2; un nuevo módulo anatómico solo toca la capa 3.

**Seguridad:** validación de endpoints y pruebas de penetración con Kali Linux. Adaptador Bluetooth ASUS USB-BT400 validado con Amazfit Bip 6.

---

## 5. Regla de Oro Científica

Toda visualización y todo dato debe distinguir estrictamente:

| Etiqueta | Significado | Ejemplo |
|----------|-------------|---------|
| **Measured** | Medido directamente por un sensor | EEG de un casco clínico; HR de un Amazfit |
| **Estimated** | Calculado o inferido por un modelo | HRV estimada; actividad derivada de informe EEG |
| **Simulated** | Generado artificialmente para pruebas o demos | Capas de Alzheimer/Parkinson sin datos reales |

**Prohibición explícita:** no se puede iluminar una región cerebral y presentarla como "actividad neuronal real" basándose solo en un reloj comercial. Un Amazfit no mide actividad neuronal. Para afirmar actividad cerebral real se requiere EEG, neuroimagen u otra medición neurológica directa.

**Implicación de posicionamiento:** AlkimiaTech no se presenta como tecnología médica predictiva clínicamente validada, sino como **plataforma tecnológica funcional en fase de investigación**, preparada para integrar sensores reales y validación científica.

---

## 6. Neuromap — módulo de demostración principal

### Los 5 niveles visuales de la experiencia clínica

| Nivel | Nombre | Qué muestra | Estado actual |
|-------|--------|-------------|---------------|
| 1 | **Anatomy** | Cerebro anatómico 3D, regiones seleccionables | En desarrollo activo |
| 2 | **Neural Networks** | Conexiones neuronales, pulsos, sinapsis | Funcional (fibras + pulsos) |
| 3 | **Physiological Signals** | Gráficas EEG, ECG, HRV | Panel clínico con estados EEG |
| 4 | **AI Analysis** | Resultados de modelos, anomalías | No implementado aún |
| 5 | **Temporal Evolution** | Línea de tiempo, comparación antes/después | No implementado aún |

### Funcionalidades actuales del Neuromap

- Cerebro 3D translúcido con silueta anatómica humana (frontal, parietal, temporal, occipital, cisura de Silvio, cisura longitudinal).
- Cerebelo con folias y tronco encefálico curvado (en ajuste estético).
- Conectoma: neuronas, fibras multicolores, pulsos animados, destellos.
- **Animación de materialización** al abrir (nube convergente → cerebro → neuronas → conexiones → regiones).
- **Estados fisiológicos EEG reales** integrados desde los informes clínicos del fundador (2025-09-10 y 2026-12-09): Eyes Closed, Eyes Open, Hyperventilation, Sleep N1-N2.
- **Capas de patología** (Alzheimer/Parkinson) marcadas explícitamente como `Simulated`.
- **Tooltips** con función anatómica y etiqueta de procedencia.
- **Controles de HUD**: Auto-Rotate ON/OFF, Pause/Play Animation, Materialize ⟳, Clinical Data.
- **Panel clínico EEG** con selector de estados y visor PDF (pendiente de conectar PDFs locales).
- **Cargador de modelos externos** listo para `models/brain.glb` (Blender/3D Slicer) con fallback al cerebro procedural.

---

## 7. Avances técnicos concretos (estado a dic/2026)

| Componente | Estado | Descripción |
|------------|--------|-------------|
| **App Flutter** | Funcional | Simulación Bluetooth (HR, SpO2). |
| **Backend FastAPI** | Funcional | API REST con validaciones y endpoint de riesgo (research). Repo separado: `smartwatch_backend`. |
| **Bluetooth Real** | Funcional | Conexión con Amazfit Bip 6 desde Kali. |
| **Seguridad API** | Validada | Nmap, curl, validación de límites, hcitool. |
| **Neuromap 3D** | Modular | Estructura profesional (css/, js/, data/, scene/, models/). |
| **Landing Page** | Publicada | `alexmop.github.io/alkimiatech-mvp/` |
| **LinkedIn** | Actualizado | `linkedin.com/company/alkimiatech-startup` |
| **Documentación** | Rigor científico | STATUS_REPORT, WHITEPAPER, ONE_PAGER corregidos (ES + EN). |

### Historial de commits recientes en `feature/neuromap`

- Estructura modular + `ARCHITECTURE.md` + rigor científico en documentación.
- Extracción de CSS a `css/base.css` y `css/hud.css`.
- Extracción de JS a `js/main.js`, unificación de `brain_regions.js`, eliminación de duplicados.
- Etiquetas `Measured/Estimated/Simulated` + botón ON/OFF.
- Integración de datos EEG reales de dos estudios.
- Conectoma galáctico y materialización 3D.
- Cargador preparado para `.glb` de Blender/3D Slicer.

---

## 8. Ecosistema de ingeniería asistido por IA (protocolo AADP)

AlkimiaTech funciona como un equipo de desarrollo distribuido, con una sola fuente de verdad (GitHub) y reglas de colaboración estrictas:

| Herramienta | Rol | Regla |
|-------------|-----|-------|
| **ChatGPT** | Chief Technology Architect | Arquitectura, investigación, planificación. No programa el Neuromap. |
| **DeepSeek** | Neuromap Lead Developer | Escribe código en `feature/neuromap`. Nunca toca `main`. |
| **Claude** | Senior Software Engineer | Revisa, refactoriza, detecta errores. No reescribe todo por iniciativa propia. |
| **Blender** | Modelado anatómico | Entrega `.glb` + metadatos. |
| **Three.js** | Motor de visualización web | Consume modelos y representa datos. |
| **3D Slicer** | Referencia científica | Segmentación y reconstrucción desde imagen médica. |
| **GitHub** | Única fuente de verdad | Todo cambio pasa por Git, pruebas y revisión humana. |

### Estructura de ramas

- `main` — versión estable, solo código revisado.
- `develop` — integración de funcionalidades verificadas.
- `feature/neuromap` — DeepSeek desarrolla.
- `review/neuromap` — Claude revisa vía PR.

### Reglas

- DeepSeek nunca trabaja en `main`.
- Claude no reescribe todo por iniciativa propia.
- ChatGPT no cambia decisiones arquitectónicas sin documentarlas.
- Todo cambio importante pasa por Git, pruebas y revisión humana.

---

## 9. Estrategia de cooperación y expansión europea

**Modelo de negocio:** B2B SaaS + licenciamiento + I+D colaborativa. **No es venta directa de app al consumidor.**

### Sectores objetivo

- Empresas de neurotecnología y wearables (licenciar software).
- Hospitales y clínicas (monitorización remota).
- Farmacéuticas (ensayos clínicos, monitorización).
- Universidades y laboratorios (conocimiento científico).
- Empresas biotecnológicas (I+D médica).
- Industria de dispositivos médicos (sensores).
- Gobiernos (regulación, inversión, infraestructura).

### Consorcio europeo objetivo

| Institución | Función buscada |
|-------------|-----------------|
| **EPFL** | Modelado y visualización neurofisiológica. |
| **imec** | Integración con sensores y adquisición de señales. |
| **TUM** | Arquitectura biomédica y validación técnica. |
| **Radboud** | Investigación computacional del cerebro. |
| **Karolinska** | Colaboración clínica y diseño de protocolos. |

### Estrategia de presentación

Dossier modular internacional con:

1. Executive Summary
2. Technology Architecture
3. Neuromap 3D
4. Research Roadmap
5. European Collaboration
6. Funding Strategy (Horizon Europe / EIT Health)
7. Intellectual Property
8. Regulatory & Data Governance

**Regla de comunicación:** no usar expresiones como "IA que detecta Parkinson" sin validación. Usar "plataforma en desarrollo para investigación y análisis de señales fisiológicas". Eso genera credibilidad ante científicos e instituciones.

---

## 10. Propiedad intelectual y gobernanza de datos

- **IP:** propiedad tecnológica del fundador, licenciamiento y colaboración mediante acuerdos.
- **Protección de datos:** estricta separación entre datos públicos (código, documentación) y datos privados (`data/private/` ignorado por Git; `.env`, `*.key`, `*.pem`, `*.ezdata`, `*.ezevents` bloqueados).
- **Cumplimiento futuro:** preparación para conformidad sanitaria (MDR europeo, LFPDPPP en México, GDPR en Europa).
- **Datos clínicos:** los informes EEG del fundador se usan como `Estimated`; nunca se suben datos de pacientes al repositorio público.
- **Modelos 3D propietarios:** los `.obj`/`.mtl` de visores comerciales (Cadwell) se usan solo en local como referencia técnica; no se publican. El modelo final de la demo debe ser un `.glb` propio con licencia adecuada (MNI152 / FreeSurfer / reconstrucción desde imagen médica anonimizada).

---

## 11. Hoja de ruta (roadmap)

### Fase 1 — Consolidación tecnológica y arquitectura (actual)

- Terminar Neuromap 3D con estética y anatomía de nivel internacional.
- Integrar datos fisiológicos reales (EEG).
- Separar claramente Measured / Estimated / Simulated.
- Documentar backend y APIs.
- **En curso:** ajustes de cerebelo, color morado translúcido y orden de materialización.

### Fase 2 — Modelo anatómico real y datos crudos

- Instalar Blender + 3D Slicer.
- Exportar `brain.glb` anatómico con licencia.
- Conectar `.ezdata`/EDF/CSV de estudios EEG reales → pasar de `Estimated` a `Measured`.

### Fase 3 — Evidencia científica

- Seleccionar aplicación inicial (epilepsia).
- Conseguir asesor científico en neurociencia o ingeniería biomédica.
- Definir protocolos de validación.
- Preparar demostración reproducible.

### Fase 4 — Colaboración europea

- Contactar EPFL, imec, NeurotechEU.
- Presentar Whitepaper.
- Buscar investigador principal interesado.
- Proponer proyecto piloto conjunto.
- Explorar Horizon Europe y EIT Health.

### Fase 5 — Regulatorio y clínico (largo plazo)

- Certificación CE MDR como Clase IIa SaMD (Software as a Medical Device), condicionada a validación clínica exitosa.

---

## 12. Estado actual resumido

| Dimensión | Estado |
|-----------|--------|
| **Funcional** | Prototipo operativo |
| **Datos** | Simulados + informes clínicos propios (`Estimated`) |
| **Entidad jurídica** | En proceso |
| **Objetivo europeo** | Integral (dossier + consorcio en preparación) |
| **Repositorio** | `github.com/Alexmop/alkimiatech-mvp` (rama `feature/neuromap`) |
| **Contacto** | `hello@alkimiatech.dev` |
| **Fundador** | Alejandro Morales |

---

## 13. Por qué AlkimiaTech es defendible ante Europa

1. **Prototipo funcional real** — no es solo una idea; hay app, backend, seguridad validada, Neuromap 3D y documentación.
2. **Arquitectura interoperable** — puede integrar distintos fabricantes y sensores sin reconstruir el sistema.
3. **Rigor científico explícito** — la regla Measured/Estimated/Simulated y el lenguaje prudente diferencian a AlkimiaTech de proyectos con promesas exageradas.
4. **Visión colaborativa** — el objetivo es investigar y desarrollar tecnología con universidades, hospitales y empresas, no vender una app.
5. **Escalabilidad modular** — Neuromap como demo avanzada; el motor central sirve para CardioMap, MetaboMap, MotionMap y BioMap.
6. **Activos propios** — informes EEG reales del fundador (2025 y 2026) como línea base clínica; conexión Bluetooth con Amazfit Bip 6 validada.

---

## 14. Resumen en una frase

> **AlkimiaTech** es una plataforma de inteligencia fisiológica en fase de investigación que convierte datos de wearables y sensores biomédicos en representaciones anatómicas 3D clínicamente defendibles, distinguidas por su rigor científico (Measured/Estimated/Simulated), y diseñada para colaborar con universidades, hospitales y empresas europeas en la validación y expansión de gemelos digitales fisiológicos — Neuromap (cerebro) como módulo de demostración principal y CardioMap, MetaboMap, MotionMap y BioMap como expansión futura.

---

*Documento vivo. Se actualiza a medida que avanza el proyecto.*