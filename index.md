---
layout: home
title: HISIM Ecosystem
eyebrow: Open-source chiplet design exploration
headline_start: Design AI chiplet systems
headline_accent: before you build them
description: Explore HISIM and related resources for AI workload and chiplet design studies. Find code and documentation, run examples, and contribute tools, models or workflows.
---

## What is HISIM?

HISIM is an open-source analytical simulation framework for heterogeneous 2D, 2.5D, 3D and 3.5D chiplet-based AI computing systems. Instead of hours-long cycle-level simulation, it uses closed-form analytical models, so you can compare many designs in minutes during early-stage design space exploration.

The code is on [GitHub]({{ site.hisim_url }}). It was developed at the University of Minnesota with collaborators at Arizona State University and IBM Research.

## HISIM at a glance

| Topic | Detail |
| --- | --- |
| Integration styles | 2D, 2.5D, 3D and 3.5D chiplet systems |
| Speed | Under 2 seconds per configuration, even for large language models |
| Speed-up | Up to 10⁵× faster than prior tools on the modeled components |
| Memory | Kilobytes per run, up to 10⁸× fewer memory resources than prior tools |
| Inputs | 50+ architectural parameters in structured configuration files |
| Workloads | 19+ AI layer types, including large language models, through ONNX-MLIR |
| Results | Power, Temperature, Performance, Area and Cost (PTPAC) |

Figures are from the HISIM 2.0 paper listed under Publications below.

## How a study works

1. **Bring an AI model.** Import a model through the ONNX-MLIR compiler pipeline. Models from HuggingFace and the ONNX Model Zoo are supported, covering CNNs, vision transformers and LLMs.
2. **Describe the hardware.** Choose compute tiles (systolic arrays, analog in-memory computing, RISC-V CPUs), memory tiles (on-chip SRAM and off-chip DDR) and network links (2D network-on-chip and 2.5D network-on-package).
3. **Evaluate.** HISIM runs closed-form models for compute, memory, network, thermal behavior and manufacturing cost.
4. **Read the trade-offs.** Compare candidate designs on power, temperature, performance, area and cost together.

## What you can explore

- Best chiplet sizes for a workload.
- How much on-chip memory to allocate.
- Network-on-chip topologies.
- Heterogeneous memory tile configurations.
- The effect of advanced packaging on system-level performance.

## Who it is for

- **Architecture researchers** explore chiplet architectures before the detailed architecture is defined.
- **Compiler developers** try workload mapping strategies and see their system-level effect.
- **Technology developers** benchmark how advanced packaging changes system performance.
- **Optimizer frameworks** use HISIM as a fast analytical backbone for sample-efficient search.

## Publications

1. P. Nalla, N. K. Cherukuri, T. Kekre, et al., and Y. Cao, "HISIM 2.0: A Fast and Scalable DSE Framework for Heterogeneous 2.5D/3D/3.5D Chiplet-based AI Computing," manuscript submitted to ACM, 2026.
2. Z. Wang, P. S. Nalla, J. Sun, et al., and Y. Cao, "HISIM: Analytical Performance Modeling and Design Space Exploration of 2.5D/3D Integration for AI Computing," *IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems*, vol. 44, no. 8, August 2025.

## Next steps

[Get Started]({{ '/get-started/' | relative_url }}){: .btn}
[Explore Tools]({{ '/tools/' | relative_url }}){: .btn .secondary}
[Contribute]({{ '/contribute/' | relative_url }}){: .btn .secondary}

> **Draft:** The site name and wording are awaiting confirmation from the project leads. Participant names and affiliations will be added only after each lead confirms them.
{: .draft}
