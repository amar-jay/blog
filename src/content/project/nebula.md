---
title: "Nebula UAV Ground Control Platform"
github: "https://github.com/amar-jay/nebula"
tags: ["robotics", "drone", "computer-vision", "ardupilot", "zeromq", "teknofest"]
featuredOrder: 3
---

Drone control and automation system developed in 2025 by the **CGM MaTek Nebula Team** (sponsored by Çemberlitaş Gençlik Merkezi) for the Teknofest 2025 IHA competition.

Nebula consists of a Python/PySide6 ground control station, a Jetson edge server running YOLOv8-based detection and monocular GPS coordinate estimation, ArduPilot/MAVLink control, and a lightweight custom ZeroMQ Pub/Sub layer (chosen over ROS). Development included ArduPilot SITL and Gazebo simulation, as well as work with Herelink and CubePilot hardware.

Full documentation and architecture notes at [nebula.amarjay.com](https://nebula.amarjay.com). [Demo video](https://www.youtube.com/watch?v=ZF_N-Vu7Tik).

> Note: Post-competition, no longer maintained.
