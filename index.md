---
layout: default
title: Home
description: Explore HISIM and related resources for AI workload and chiplet design studies.
---

<section class="hero">
  <h1>HISIM Ecosystem</h1>
  <p class="lead">Explore HISIM and related resources for AI workload and chiplet design studies. Find code and documentation, run examples, and contribute tools, models or workflows.</p>
  <p class="actions">
    <a class="btn" href="{{ '/get-started/' | relative_url }}">Get Started</a>
    <a class="btn secondary" href="{{ '/tools/' | relative_url }}">Explore Tools</a>
    <a class="btn secondary" href="{{ '/contribute/' | relative_url }}">Contribute</a>
  </p>
</section>

{% include draft-note.html text="The site name, wording and every entry below are awaiting confirmation from the project leads." %}

## What you can do here

<div class="cards">
  <div class="card">
    <h3>Run an example</h3>
    <p>Follow one tested HISIM example from install to expected output. <a href="{{ '/get-started/' | relative_url }}">Get Started</a></p>
  </div>
  <div class="card">
    <h3>Find a tool</h3>
    <p>See each tool's owner, repository, license, version and how it connects to HISIM. <a href="{{ '/tools/' | relative_url }}">Explore Tools</a></p>
  </div>
  <div class="card">
    <h3>Add your work</h3>
    <p>Report a problem, suggest a workload or model, or improve the documentation. <a href="{{ '/contribute/' | relative_url }}">Contribute</a></p>
  </div>
</div>

## Ecosystem overview

HISIM is at the centre. The links below are proposed and not yet assessed; a dashed line means the connection is planned or unconfirmed. Each link will be relabeled core, tested or experimental once its owner supplies evidence.

<img class="ecosystem-figure" src="{{ '/assets/img/ecosystem.svg' | relative_url }}" alt="Diagram: HISIM in the centre, with Chiplet-NAS (ASU), ZigZag and Purdue adapters, and USC physical-design resources connected by dashed lines labeled not yet assessed.">

| Group | Proposed contribution | Status |
| --- | --- | --- |
| UMN | HISIM core: official description, release and example | To confirm |
| ASU | Releasable Chiplet-NAS material; public workload or accelerator examples | To confirm |
| Purdue | Tools and adapters in current use; ZigZag credited separately as an upstream project | To confirm |
| USC | Public physical-design resources and their intended link to HISIM | To confirm |

## Participants

{% include draft-note.html text="Participant names, affiliations and contribution wording will be added only after each lead confirms them." %}
