---
layout: docs
title: "Server Setup"
eleventyNavigation:
  key: "Server setup"
  order: 5
---

### Streamed responses always append

With the `<?marker` directive, you can do *whatever* you need to. Prepend/append/replace/set content; it’s all possible with standard HTML, as shown in the examples. All you need to do is stream that content into the document and the browser takes care of the rest.

### The server just sends content to the client

Rather than juggling selectors between the client & server, the client is the only thing that needs to know how to handle the streams.

While `<template for>` can only apply to markers on the same parent, this is easily solvable, You can either send responses directly to a specific `data-stream-target`, or wrap your entire page in a `stream-target` and never have to think about it
