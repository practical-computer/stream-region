---
layout: docs
title: "Progressive Enhancement"
eleventyNavigation:
  key: "Progressive Enhancement"
  parent: "Server setup"
  order: 3
---


## Progressive Enhancement

Since the `Navigation API` is used to craft a new request on existing elements that trigger navigations, it is highly recommended to add HTML fallbacks for routes that take in Streamed Responses. This can be as simple as a redirect or rendering a fallback page, but it allows the site to progressively enhance based on browser support.
