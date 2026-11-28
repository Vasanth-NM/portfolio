---
title: "IoT / RFID Sewing Performance Tracking"
summary: "An ESP8266 and RFID shop-floor system that replaces manual production logging with operator-level tracking and a live supervisor dashboard at an apparel manufacturing plant."
seoDescription: "Industrial project at Pentagon Apparels: RFID and ESP8266 operator-level sewing output tracking with a live supervisor dashboard, replacing manual paper logging."
type: "Industrial project"
category: "industrial"
categoryLabel: "Industrial & shop floor"
year: "2026"
status: "Deploying"
featured: true
order: 3
role: "Industrial project — Pentagon Apparels Unit II"
duration: "Deployment at Pentagon Apparels Unit II, Virudhunagar"
tools: ["ESP8266", "RFID readers", "Wi-Fi", "Web dashboard", "Shop-floor IoT", "Production tracking"]
metrics:
  - value: "Operator"
    label: "Level of tracking instead of line-level totals"
  - value: "Live"
    label: "Supervisor dashboard for bottleneck detection"
  - value: "1"
    label: "Apparel plant unit in active deployment"
hero: "../../assets/projects/rfid_sewing.jpg"
heroAlt: "RFID reader and ESP8266 module installed at a sewing workstation"
---

## Context

In a sewing line, output is often recorded on paper at the end of a shift or bundle. That creates two problems: the data arrives too late to act on, and manual entry introduces errors that make line balancing harder.

The goal was a **real-time, operator-level view of production** that supervisors could use during the shift, not after it.

## Constraints

- The system had to fit existing workstations without disrupting operators.
- Hardware needed to be low-cost and repeatable across many stations.
- The dashboard had to be readable by floor supervisors, not data analysts.
- Installation and maintenance had to be practical for a plant team.

## Approach

**Station hardware.** Each sewing station is fitted with an **RFID card reader** and an **ESP8266** Wi-Fi module. Operator or bundle cards are scanned at defined production events, and the controller publishes the event with a station identifier.

**Data path.** Events are sent over the plant Wi-Fi to a central service that stores the scan history and derives per-operator output, bundle counts and line status.

**Supervisor dashboard.** A browser-based dashboard shows live output by operator and line, highlights stations that are falling behind, and removes the end-of-shift paper reconciliation step.

**Deployment.** The system is being rolled out at **Pentagon Apparels Unit II** in Virudhunagar, with the hardware and dashboard adapted around the real shop-floor workflow.

## Validation and checks

- End-to-end scan-to-dashboard path verified on installed stations.
- Tracking is operator-level, so bottlenecks can be traced to a workstation rather than inferred from a line total.
- Dashboard views designed around the supervisor's existing line-balance questions.
- Deployment is ongoing; adoption and data quality are being observed in the live plant.

## What I would improve next

- Add local buffering on the ESP8266 so scans are not lost during Wi-Fi outages.
- Introduce duplicate-scan and missed-scan handling with clear operator feedback.
- Expose an API so production data can feed the plant's existing MIS or payroll systems.
- Add a simple OEE-style view that combines output with downtime reasons.

> This is a live industrial deployment, so some details are intentionally kept general. I can discuss the architecture and the problems we solved in an interview.
