---
layout: docs
title: "Targeting content"
eleventyNavigation:
  key: "Targeting content"
  parent: "Examples"
  order: 3
---

Rather than an API for targeting the destination for content, such as:
- Append
- Prepend
- Set Contents
- Replace

This is **all** done, declaratively, using the browser’s built in `<h2 for>` and `<?marker` processing instructions to handle content targeting.

Below are examples of common targeting rules

## Append
{% renderFile "demo/docs/_includes/append-example.njk" %}

## Prepend
{% renderFile "demo/docs/_includes/prepend-example.njk" %}

## Set Contents
{% renderFile "demo/docs/_includes/set-contents-example.njk" %}

## Replace
{% renderFile "demo/docs/_includes/replace-example.njk" %}
