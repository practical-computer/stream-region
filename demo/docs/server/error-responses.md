---
layout: docs
title: "Error Responses"
eleventyNavigation:
  key: "Error Responses"
  parent: "Server setup"
  order: 3
---

## Make sure you setup error responses

Since Streamed Responses simply append the content that the server provides, it is essential that the server has at least a *baseline* repsonse for common errors like 404s or 5xx errors.

{% include "error-example.njk" %}
