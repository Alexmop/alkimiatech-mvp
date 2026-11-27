# Neuromap — Architecture Document

> **Módulo**: Neuromap (cerebro y sistema nervioso)
> **Proyecto**: AlkimiaTech — Physiological Intelligence Platform
> **Fase**: 1 (Semana 1) — Auditoría y Arquitectura
> **Rama**: `feature/neuromap`
> **Última actualización**: 2026-11-26
> **Fuente de verdad**: `CONTEXT.md` (raíz) + este archivo

---

## 1. Alcance de este documento

Este documento cubre **exclusivamente el módulo `neuromap/`**. No cubre:

- La app Flutter (`lib/`, `android/`, `ios/`, `linux/`, `macos/`, `windows/`, `web/`)
- El backend FastAPI (repo separado: `Alexmop/smartwatch_backend`)
- La landing page (`index.html` en la raíz del repo)

Para el contexto global del proyecto, ver `CONTEXT.md` en la raíz del repositorio.

---

## 2. Visión del módulo

Neuromap es el **módulo de demostración principal** de AlkimiaTech. Su objetivo
es doble:

1. **Visual**: ofrecer un gemelo digital anatómico del cerebro con calidad
   visual internacional (comparable a proyectos profesionales de neurotecnología).
2. **Científico**: distinguir estrictamente entre datos medidos, estimados y
   simulados, y no atribuir actividad neuronal a regiones cerebrales sin
   mediciones neurológicas directas (EEG, neuroimagen).

**Estado actual**: prototipo funcional con cerebro procedural, regiones
seleccionables, partículas neuronales animadas y panel clínico lateral.
Ver auditoría en sección 7.

---

## 3. Los 5 niveles visuales

| Nivel | Nombre | Qué muestra | Estado actual |
|-------|--------|-------------|---------------|
| 1 | **Anatomy** | Cerebro anatómico 3D, regiones seleccionables | ✅ Parcial (cerebro procedural) |
| 2 | **Neural Networks** | Conexiones neuronales, pulsos, sinapsis | ✅ Parcial (partículas animadas) |
| 3 | **Physiological Signals** | Gráficas EEG, ECG, HRV en vivo | ⚠️ Stub (panel PDF existe, no hay gráfica) |
| 4 | **AI Analysis** | Resultados de modelos, anomalías detectadas | ❌ No implementado |
| 5 | **Temporal Evolution** | Línea de tiempo, comparación antes/después | ❌ No implementado |

**Objetivo de Fase 1**: dejar el "cascarón" de la UI preparado para los 5
niveles, aunque los niveles 3-5 aún no tengan datos reales.

---

## 4. Regla de oro científica: Measured / Estimated / Simulated

**Obligatoria en toda la UI del Neuromap.** Cada dato mostrado debe llevar
una etiqueta de procedencia:

| Etiqueta | Significado | Ejemplo en Neuromap |
|----------|-------------|---------------------|
| **Measured** | Medido directamente por un sensor neurológico | EEG de un casco clínico |
| **Estimated** | Calculado o inferido por un modelo | Actividad estimada a partir de EEG |
| **Simulated** | Generado artificialmente para pruebas o demos | Actividad cerebral sintética |

**Prohibición explícita**: NO se puede iluminar una región cerebral y
presentarla como "actividad neuronal real" basándose solo en datos de un reloj
(Amazfit, Apple Watch). Un reloj NO mide actividad neuronal.

**Estado actual del código**: el menú "Alzheimer" y "Parkinson" colorea
regiones (hipocampo en rojo, substantia nigra en ámbar) **sin ninguna etiqueta
de procedencia**. Esto viola la regla y debe corregirse en el Commit 5.

---

## 5. Estructura de carpetas del módulo
