---
layout: docs
title: "Content Type"
eleventyNavigation:
  key: "Don't leak fallbacks"
  parent: "Server setup"
  order: 1
---

## Do not use other content types as fallbacks

It is **not recommended** to support or render any other content types for requests with `Accepts: application/vnd.streamed-response+html`. This is to help avoid injecting full documents due to misconfiguration.
