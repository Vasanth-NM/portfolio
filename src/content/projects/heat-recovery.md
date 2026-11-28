---
title: "Design & Fabrication of a Compact Heat Recovery System"
summary: "A shell-and-helical-coil heat exchanger designed in Fusion 360, validated with ANSYS thermal and structural studies, then fabricated as a working prototype for industrial waste-heat recovery."
seoDescription: "Academic design project: compact shell-and-helical-coil heat exchanger for waste heat recovery — Fusion 360 CAD, ANSYS thermal and structural analysis, and a fabricated prototype."
type: "Academic design project"
category: "cad-fea"
categoryLabel: "CAD & FEA"
year: "2024–2025"
status: "Completed"
featured: true
order: 2
role: "Design and fabrication project"
duration: "Academic year 2024–2025"
tools: ["Fusion 360", "ANSYS Workbench", "Thermal analysis", "Structural analysis", "Fabrication", "Metrology"]
metrics:
  - value: "2"
    label: "ANSYS studies: steady thermal and static structural"
  - value: "1"
    label: "Fabricated working prototype"
  - value: "3D"
    label: "Parametric shell-and-coil assembly"
hero: "../../assets/projects/heat_exchanger.jpg"
heroAlt: "ANSYS thermal analysis of the compact shell-and-helical-coil heat recovery system"
---

## Context

Industrial processes reject a large amount of low-grade heat through exhausts, hot surfaces and cooling streams. Recovering even part of that energy can reduce fuel demand, but packaged heat-recovery units are often sized and priced for large plants.

The brief was to design a **compact, buildable heat exchanger** that could recover heat from a hot fluid stream and be fabricated with accessible workshop processes.

## Constraints

- Compact envelope, so the heat-transfer area had to be packed efficiently.
- Student fabrication budget and available shop equipment.
- The design had to be manufacturable and serviceable, not just a CAD exercise.
- Thermal performance needed to be checked before committing to fabrication.

## Approach

**Concept and CAD.** I selected a shell-and-helical-coil arrangement to fit a long flow path into a small envelope. The full assembly — shell, helical coil, inlet and outlet ports, end caps and supports — was modelled parametrically in **Fusion 360**.

**Simulation.** In **ANSYS Workbench** I ran a steady thermal study to examine temperature distribution and a static structural study to check the shell and coil under operating pressure and mounting loads.

**Fabrication.** The prototype was built and assembled, then tested under varying flow rates to observe how the unit behaved outside the simulation.

**Design decisions.** Coil pitch and the shell-side flow path were adjusted to improve heat transfer while keeping pressure loss and build complexity reasonable.

## Validation and checks

- Thermal and structural boundary conditions defined explicitly in ANSYS.
- CAD assembly checked for fit and fabrication clearances before build.
- Physical prototype assembled and operated under multiple flow conditions.
- Results compared qualitatively against the expected thermal behaviour from the simulation.

## What I would improve next

- Instrument the prototype with inlet/outlet thermocouples and pressure taps so effectiveness and pressure drop can be quantified properly.
- Add insulation and a controlled hot-side supply to reduce measurement uncertainty.
- Run a parametric CFD study on coil pitch and tube diameter.
- Compare measured effectiveness against a simple ε-NTU model to close the design loop.

> The project delivered a working prototype and a validated design workflow. I am happy to walk through the CAD, ANSYS setup and fabrication photos on request.
