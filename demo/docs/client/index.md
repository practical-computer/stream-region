---
layout: docs
title: "Client Setup"
eleventyNavigation:
  key: "Client Setup"
  order: 4
---

<ol>
{%- for entry in collections.all | eleventyNavigation("Client Setup") %}
  <li>
    <a href="{{ entry.url }}">{{ entry.title }}</a>
  </li>
{%- endfor %}
</ol>
