---
title: "Tiny Tapeout 8-bit CPU"
github: "https://github.com/amar-jay/ttsky26b-mini-cpu"
tags: ["verilog", "asic", "tiny-tapeout", "cpu", "digital-design", "8-bit"]
featuredOrder: 2
---

A minimal 8-bit accumulator-based CPU implemented in Verilog for **Tiny Tapeout**. The design uses a 5-bit program counter and a 16-cycle clock divider for visible LED timing. See the [Tiny Tapeout chip page](https://tinytapeout.com/chips/ttsky26b/tt_um_amarjay).

It features a compact custom ISA and runs a small hardcoded program that produces a classic **Knight Rider** bidirectional LED scanner on the 8 outputs — useful for visual bring-up. Designed for a 100 kHz clock with an internal divider so the pattern runs at human-visible speed.

See [docs/info.md](https://github.com/amar-jay/ttsky26b-mini-cpu/blob/main/docs/info.md) for the ISA, diagrams, and cocotb tests that verify instruction execution. The design uses the standard `tt_um_*` Tiny Tapeout interface.
