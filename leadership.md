---
layout: default
title: Leadership & Engagement
permalink: /leadership/
---

{% assign paths = site.static_files | map: "path" %}
{% assign syllabus = "" %}
{% if paths contains "/files/jur1001-syllabus.pdf" %}
{% assign syllabus = "/files/jur1001-syllabus.pdf" %}
{% elsif paths contains "/jur1001-syllabus.pdf" %}
{% assign syllabus = "/jur1001-syllabus.pdf" %}
{% endif %}

# Leadership & Engagement

## CUHK-Shenzhen Law Society

I co-founded the Law Society at The Chinese University of Hong Kong, Shenzhen, and served as its president during the 2025–2026 academic year.

{% if syllabus != "" %}
### JUR1001 Jurisprudence Reading Group

**Organizer and weekly presenter** · November 2026

[Reading group syllabus (PDF)]({{ syllabus | relative_url }})
{% endif %}

---

[Back to Home]({{ "/" | relative_url }}) · [Research]({{ "/research/" | relative_url }})
