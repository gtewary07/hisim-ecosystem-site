---
layout: home
title: HISIM Ecosystem
eyebrow: Open-source chiplet design exploration
headline_start: Design AI chiplet systems
headline_accent: before you build them
description: Explore HISIM and related resources for AI workload and chiplet design studies. Find code and documentation, run examples, and contribute tools, models or workflows.
---

## What is HISIM?

HISIM is an open-source benchmark tool for 2.5D and 3D heterogeneous integration of AI computing systems. It is a suite of analytical performance models that connect algorithm and design choices directly to system metrics such as power, performance and area. HISIM covers computing units, the network-on-chip (NoC) and the network-on-package (NoP), and adds rapid thermal simulation.

Because the models are analytical, HISIM is 10⁴ to 10⁶ times faster than state-of-the-art AI benchmark tools at power, performance and area evaluation, while preserving model scalability and accuracy. The [code is on GitHub]({{ site.hisim_url }}) with a quick tutorial.

## Inside HISIM

HISIM has four engines: computing, network, interconnection and reliability. They take inputs about technology, design configuration, AI algorithms and mapping methods, and together predict system performance and the thermal map.

{% include framework.html %}

## From package to processing element

HISIM models a system as a hierarchy. A package holds chiplets joined by a network-on-package. Each chiplet holds tiles joined by a network-on-chip. Each tile holds processing elements, buffers and an accumulator, and each processing element is a systolic array or an in-memory-computing crossbar.

{% include hierarchy.html %}

## HISIM at a glance

| Topic | Detail |
| --- | --- |
| Integration styles | Logic-on-logic systems across 2D, 2.5D and 3D integration |
| Speed | 10⁴ to 10⁶ times faster than prior benchmark tools in power, performance and area evaluation |
| System metrics | Latency, energy consumption and data movement |
| Models | In-memory computing (IMC) chiplets, 2D network-on-chip, 2.5D network-on-package |
| Thermal | Fast static thermal prediction with a coarse-mesh finite-element method |
| Validation | Design synthesis, numerical simulation, published silicon data and other simulators |
| Test workloads | Deep neural networks, transformers and graph neural networks |

Figures are from the HISIM paper listed on the [Tools]({{ '/tools/' | relative_url }}) page.

## How a study works

1. **Provide an AI model profile.** Describe the model and how it is mapped onto the hardware.
2. **Choose the system.** Set the computing chiplets, array sizes, network topology, memory and the 2.5D or 3D packaging technology.
3. **Predict performance.** HISIM's analytical models estimate end-to-end latency, energy and data movement for the chiplets and for NoC and NoP communication.
4. **Check thermals.** Run the thermal analysis to see the limits of dense 2.5D and 3D integration.

## Who it is for

- **Architecture researchers** explore design options before the detailed architecture is defined.
- **Compiler developers** optimize how AI workloads are mapped onto chiplet systems.
- **Technology developers** benchmark the impact of 2.5D and 3D packaging technology.

## Explore the site

[Get Started]({{ '/get-started/' | relative_url }}){: .btn}
[Explore Tools]({{ '/tools/' | relative_url }}){: .btn .secondary}
[News]({{ '/news/' | relative_url }}){: .btn .secondary}
[Contributors]({{ '/contributors/' | relative_url }}){: .btn .secondary}

> **Draft:** The site name and wording are awaiting confirmation from the project leads.
{: .draft}
