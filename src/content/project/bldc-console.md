---
title: "Sensorless FOC ESC & Telemetry Console"
github: "https://github.com/amar-jay/bldc_console"
tags: ["stm32", "motor-control", "freertos", "electron", "react"]
featuredOrder: 1
---

A sensorless field-oriented control (FOC) platform for brushless motors, built around STM32 motor control, a three-phase power stage, and gate-driver integration.

The Electron and React console uses CBOR over USB CDC to show live motor speed, phase and d/q-axis currents, voltage, temperature, and faults. I also worked on the FreeRTOS device interface.
