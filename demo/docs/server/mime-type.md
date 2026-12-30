---
layout: docs
title: "MIME Type"
eleventyNavigation:
  key: "MIME Type"
  parent: "Server setup"
  order: 1
---

{% include "mime-type.njk" %}

* Properly detect requests that `Accepts` the streamed responses MIME type
* For a streamed response, set the `Content-Type` to the MIME Type
