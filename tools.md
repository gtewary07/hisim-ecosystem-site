---
layout: page
title: Tools
permalink: /tools/
description: Tools in the HISIM ecosystem, with owner, status and links.
---

Each tool shows two separate status fields. **Availability** says whether you can get the code. **HISIM connection** says how the tool relates to HISIM. A connection marked *tested* has recorded versions and evidence. The original repositories remain the authoritative source for code and documentation.

{% include draft-note.html text="Entries are placeholders until each owner confirms its details. Fields shown as unknown or to be confirmed have not been supplied." %}

<div class="cards">
{% for tool in site.data.tools %}
  {% include tool-card.html tool=tool %}
{% endfor %}
</div>

## Status definitions

| Availability | Meaning |
| --- | --- |
| Released | The owner publishes a tagged release or states a stable version. |
| Public development | Code is public but has no formal release. |
| Not yet public | Exists but is not public. Named here only if the owner agrees. |
| Unknown | The owner has not confirmed. |

| HISIM connection | Meaning |
| --- | --- |
| Core | Part of HISIM itself. |
| Tested | Integrated and run with HISIM; tool and HISIM versions and evidence are recorded. |
| Experimental | A prototype link exists, without full evidence of correct results. |
| Planned | Intended but not yet built or verified. |
| Not assessed | Nobody has examined the link yet. |
