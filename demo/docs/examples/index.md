---
layout: docs
title: "Examples"
eleventyNavigation:
  key: "Examples"
  order: 3
---

The following examples act more as pattern references & proof-of-concepts than comprehensive code samples:

<ol>
{%- for entry in collections.all | eleventyNavigation(eleventyNavigation.key) %}
  <li>
    <a href="{{ entry.url }}">{{ entry.title }}</a>
  </li>
{%- endfor %}
</ol>

<section>
  <a href="/examples/basic-streaming" class="wa-button wa-outlined">
    <span>Start looking at examples</span>
    <wa-icon name="arrow-right" family="solid" variant="solid" slot="icon"></wa-icon>
  </a>
</section>
