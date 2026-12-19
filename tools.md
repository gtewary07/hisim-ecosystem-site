---
layout: page
eyebrow: Directory
title: Tools
permalink: /tools/
description: HISIM and the related tools around it, each with its owner, status and links. The original repositories stay authoritative.
---

Each tool has two separate status labels. **Availability** says whether you can get the code. **HISIM connection** says how the tool relates to HISIM. A connection is called *tested* only when tool and HISIM versions and evidence are recorded.

> **Draft:** Entries marked "to confirm" are waiting on each owner. Nothing is listed as tested or released until its owner says so.
{: .draft}

## At a glance

| Tool | Owner | Availability | HISIM connection |
| --- | --- | --- | --- |
| [HISIM](#hisim) | UMN, with ASU and collaborators | Public repository | Core |
| [Chiplet-NAS](#chiplet-nas) | ASU | To confirm | Not assessed |
| [ZigZag and adapters](#zigzag-and-adapters) | KU Leuven (upstream); Purdue (adapters) | ZigZag: public repository; adapters to confirm | Not assessed |
| [Physical-design resources](#physical-design-resources) | USC | To confirm | Not assessed |

## HISIM

An open-source analytical benchmark tool for fast design exploration of 2.5D and 3D heterogeneous AI computing systems. Given an AI model profile and its hardware mapping, it predicts end-to-end performance and thermal behavior.

| Field | Details |
| --- | --- |
| Owner | University of Minnesota (UMN) |
| Code | [github.com/mec-UMN/HISIM]({{ site.hisim_url }}) |
| Documentation | A quick tutorial is included with the code release |
| Maintainer and help route | To confirm |
| License | To confirm |
| Release or commit used on this site | To confirm |
| Availability | Public repository |
| HISIM connection | Core (this is HISIM itself) |
| Example | See [Get Started]({{ '/get-started/' | relative_url }}) |
| Last reviewed | Not yet reviewed by the owner |

**Paper.** Z. Wang, P. S. Nalla, J. Sun, A. A. Goksoy, S. K. Mandal, J.-S. Seo, V. A. Chhabria, J. Zhang, C. Chakrabarti, U. Y. Ogras and Y. Cao, "HISIM: Analytical Performance Modeling and Design Space Exploration of 2.5D/3D Integration for AI Computing," *IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems*, vol. 44, no. 8, August 2025. DOI: [10.1109/TCAD.2025.3531348](https://doi.org/10.1109/TCAD.2025.3531348)

**What the paper contributes.**

1. **System-level performance modeling.** Analytical models link algorithm and design decisions directly to power, performance and area of computing chiplets and of NoC and NoP communication.
2. **Model calibration.** Coefficients are checked against design synthesis, numerical simulation, published silicon data and other simulators.
3. **Thermal analysis.** A coarse-mesh finite-element method gives fast static thermal prediction for compact 2.5D and 3D systems.

**Key result.** 10⁴ to 10⁶ times faster than previous benchmark tools in power, performance and area evaluation on representative deep neural networks, transformers and graph neural networks, while preserving model scalability and accuracy.

**Cite this paper.**

```text
Z. Wang et al., "HISIM: Analytical Performance Modeling and Design Space
Exploration of 2.5D/3D Integration for AI Computing," IEEE Trans.
Comput.-Aided Design Integr. Circuits Syst., vol. 44, no. 8, Aug. 2025,
doi: 10.1109/TCAD.2025.3531348.
```

## Chiplet-NAS

Chiplet-related material from Arizona State University. The releasable scope is being confirmed.

| Field | Details |
| --- | --- |
| Owner | Arizona State University (ASU) |
| Purpose | To confirm |
| Code | To confirm |
| Documentation and paper | To confirm |
| Maintainer and help route | To confirm |
| License and version | To confirm |
| Availability | To confirm |
| HISIM connection | Not assessed |
| Last reviewed | Not yet reviewed by the owner |

## ZigZag and adapters

ZigZag is an upstream open-source project from KU Leuven, credited here separately from the adapters that connect related tools to it.

| Field | Details |
| --- | --- |
| Upstream owner | KU Leuven MICAS |
| Upstream code | [github.com/KULeuven-MICAS/zigzag](https://github.com/KULeuven-MICAS/zigzag) |
| Adapters and tools | Purdue University. Which tools to list and their status are to be confirmed |
| Adapter code and documentation | To confirm |
| Maintainer and help route | To confirm |
| License and version | To confirm |
| Availability | ZigZag: public repository. Adapters: to confirm |
| HISIM connection | Not assessed |
| Last reviewed | Not yet reviewed by the owners |

## Physical-design resources

Public physical-design resources from the University of Southern California. USC selects what is public and explains the intended connection to HISIM.

| Field | Details |
| --- | --- |
| Owner | University of Southern California (USC) |
| Candidate repository | [github.com/SCCAD-LAB/USC-3N-2D](https://github.com/SCCAD-LAB/USC-3N-2D), a candidate pending USC's selection |
| Purpose and HISIM link | To confirm |
| Documentation and paper | To confirm |
| Maintainer and help route | To confirm |
| License and version | To confirm |
| Availability | To confirm |
| HISIM connection | Not assessed |
| Last reviewed | Not yet reviewed by the owner |

## Status labels

- **Availability:** released, public development, not yet public, or unknown.
- **HISIM connection:** core, tested, experimental, planned, or not assessed.
