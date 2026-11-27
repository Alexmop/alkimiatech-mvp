# Informe de Estado del Proyecto — AlkimiaTech

**Fecha:** 26 de noviembre de 2026
**Versión:** MVP 1.1 (corrección de rigor científico)
**Estado:** Funcional — en fase de investigación y validación

---

## Visión General

AlkimiaTech es una **Plataforma de Inteligencia Fisiológica** (HealthTech/MedTech)
basada en un Gemelo Digital 3D del cuerpo humano. No es una app: es un motor de
software (B2B SaaS + Licenciamiento) que transforma datos de wearables en
inteligencia clínica, enfocado inicialmente en **investigación** sobre epilepsia
y escalable a Alzheimer, Parkinson, cardiología y diabetes.

**Módulo de demostración actual**: Neuromap (cerebro 3D interactivo).
**Módulos futuros**: CardioMap, MetaboMap, MotionMap, BioMap.

### Aviso científico obligatorio

Este proyecto distingue estrictamente entre datos **Measured** (medidos por un
sensor), **Estimated** (calculados por un modelo) y **Simulated** (generados
para pruebas). **No presenta capacidades diagnósticas ni predictivas clínicamente
validadas.** Las afirmaciones sobre predicción de crisis epilépticas a partir de
frecuencia cardíaca, oxígeno en sangre y movimiento son **hipótesis de
investigación**, no capacidades demostradas. Un reloj comercial (Amazfit, Apple
Watch) no mide actividad neuronal.

---

## Avances Técnicos

| Componente          | Estado         | Descripción                                              |
| ------------------- | -------------- | -------------------------------------------------------- |
| **App Flutter**     | ✅ Funcional   | Interfaz de usuario con simulación Bluetooth (HR, SpO2). |
| **Backend FastAPI** | ✅ Funcional   | API REST con validaciones y endpoint de riesgo (research). |
| **Bluetooth Real**  | ✅ Funcional   | Conexión con Amazfit Bip 6 (detectado desde Kali).       |
| **Seguridad API**   | ✅ Validada    | Pruebas con Kali Linux: validaciones, errores, límites.  |
| **Neuromap 3D**     | ✅ Funcional   | Cerebro procedural, regiones, partículas neuronales.     |
| **Landing Page**    | ✅ Publicada   | `https://alexmop.github.io/alkimiatech-mvp/`             |
| **LinkedIn**        | ✅ Actualizado | Perfil profesional con enlace a landing page.            |

---

## Pruebas de Seguridad Realizadas

| Prueba                        | Herramienta | Resultado                               |
| ----------------------------- | ----------- | --------------------------------------- |
| Escaneo de puertos            | Nmap        | Puerto 8080 abierto                     |
| Prueba de API (GET)           | curl        | `200 OK`                                |
| Prueba de API (POST válido)   | curl        | Respuesta correcta                      |
| Prueba de API (POST inválido) | curl        | `422 Unprocessable Entity`              |
| Validación de límites         | curl        | Rechazo de valores fuera de rango       |
| Escaneo Bluetooth             | hcitool     | Dispositivo detectado (`Amazfit Bip 6`) |

---

## Métricas Clave

| Métrica                        | Valor                                   |
| ------------------------------ | --------------------------------------- |
| **Tiempo de respuesta API**    | < 100 ms                                |
| **Validaciones implementadas** | 4 campos (HR, SpO2, movimiento, estrés) |
| **Código fuente**              | 100% en inglés                          |
| **Landing page**               | Publicada y accesible                   |

---

## Próximos Pasos

| Tarea                                             | Prioridad | Estado    |
| ------------------------------------------------- | --------- | --------- |
| Corregir rigor científico en UI del Neuromap      | 🔴 MÁXIMA | En curso  |
| Separar CSS/JS inline en módulos                  | 🔴 MÁXIMA | Pendiente |
| Etiquetas Measured/Estimated/Simulated            | 🔴 MÁXIMA | Pendiente |
| Conectar Bluetooth real desde app                 | 🟡 ALTA   | Pendiente |
| Preparar dossier para colaboración europea        | 🟡 ALTA   | Pendiente |
| Pruebas de usabilidad                             | 🟢 MEDIA  | Pendiente |

---

## Enlaces Importantes

| Recurso               | URL                                                |
| --------------------- | -------------------------------------------------- |
| Landing Page          | `https://alexmop.github.io/alkimiatech-mvp/`       |
| Repositorio (App)     | `https://github.com/Alexmop/alkimiatech-mvp`       |
| Repositorio (Backend) | `https://github.com/Alexmop/smartwatch_backend`    |
| LinkedIn              | `https://linkedin.com/company/alkimiatech-startup` |
| Correo                | `hello@alkimiatech.dev`                            |

---

## Notas

- Todo el código está documentado en inglés.
- La API incluye validaciones de seguridad (límites en HR, SpO2, etc.).
- Las pruebas de Kali Linux confirmaron que la API es robusta frente a entradas inválidas.
- El adaptador Bluetooth ASUS USB-BT400 funciona correctamente con Kali.
- **El endpoint de "riesgo" del backend es una herramienta de investigación, no un predictor clínico validado.**