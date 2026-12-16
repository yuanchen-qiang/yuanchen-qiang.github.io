---
layout: default
title: About Me
permalink: /
---

{% capture about %}{% include_relative README.md %}{% endcapture %}
{{ about | remove_first: '# About Me' }}
