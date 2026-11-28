---
title: "Digital Twin-Based Predictive Maintenance System"
summary: "A low-cost digital twin that streams bearing vibration and temperature data into a 3D Unity dashboard and classifies common rotating-machinery faults with a Random Forest model."
seoDescription: "Final-year capstone: an affordable digital twin for MSME predictive maintenance — ANSYS FEA, ESP8266 telemetry, Firebase, Random Forest fault classification and a Unity 3D dashboard."
type: "Academic capstone"
category: "iiot"
categoryLabel: "IIoT & digital twins"
year: "2026–2027"
status: "Ongoing"
featured: true
order: 1
role: "Capstone project"
duration: "Final year (2026–2027)"
tools: ["ANSYS", "Fusion 360", "ESP8266", "ADXL345", "DS18B20", "Firebase", "Python", "Random Forest", "Unity 3D"]
metrics:
  - value: "3"
    label: "Fault classes targeted: bearing wear, imbalance, misalignment"
  - value: "2"
    label: "Sensor types: 3-axis vibration and temperature"
  - value: "1"
    label: "Live 3D dashboard fed by cloud telemetry"
hero: "../../assets/projects/digital_twin.jpg"
heroAlt: "Digital twin predictive maintenance setup with a Unity dashboard and sensor instrumentation"
---

## Context

Small and mid-sized manufacturers often run critical rotating equipment until it fails. Condition-monitoring systems exist, but their hardware and software costs are difficult to justify for a single motor or pump line.

This capstone asks a practical question: **can a useful digital twin be built from low-cost sensors and open tooling, and still give a maintenance team an understandable early warning?**

## Constraints

- Student project budget, so hardware had to stay commodity-level.
- The model must be interpretable enough to explain to a non-specialist supervisor.
- Data had to move from a microcontroller to a visual dashboard without a dedicated server.
- The twin needed to reflect the physical machine, not just plot a generic sensor stream.

## Approach

**1. Physical model and FEA.** I modelled the motor and bearing housing, then used ANSYS modal and static structural analysis to understand the vibration response and identify sensible sensor mounting locations.

**2. Sensing layer.** An ESP8266 reads a **3-axis ADXL345 accelerometer** and a **DS18B20 temperature probe** mounted on the bearing housing. The firmware samples, buffers and publishes telemetry over Wi-Fi.

**3. Cloud and classification.** Telemetry lands in Firebase. A Python pipeline extracts time-domain vibration features and trains a **Random Forest** classifier across three targeted conditions: bearing wear, structural imbalance and shaft misalignment.

**4. The twin.** A Unity 3D scene mirrors the machine state and surfaces the current classification, sensor readings and trend history so a supervisor can see both the machine and its condition in one view.

## Validation and checks

- Modal and static structural studies completed in ANSYS before sensor placement.
- Live acquisition verified end-to-end from sensor to Firebase to dashboard.
- The classifier is trained on a labelled dataset; the project is ongoing, so I am not claiming production-level accuracy yet.
- The dashboard is designed around the physical asset so readings can be traced back to a component and mounting point.

## What I would improve next

- Collect a larger, more balanced dataset and report a proper confusion matrix and cross-validation score.
- Move inference closer to the edge so the system keeps classifying when the network drops.
- Add calibration procedures for accelerometer mounting and temperature offsets.
- Integrate the output with a simple maintenance workflow — work orders, thresholds and acknowledgement — rather than a dashboard alone.

> This is an academic capstone in progress. If you would like the current test results or a walkthrough, email me and I will share the latest state honestly.
