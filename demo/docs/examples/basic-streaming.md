---
layout: docs
title: "The basics of streaming"
eleventyNavigation:
  key: "Basic Streaming"
  parent: "Examples"
  order: 2
---

At the fundamental level, streaming responses always have this flow:
1. Intercept a navigation that can be streamed
2. Make a `fetch` request for that navigation, using a custom MIME type for the `Accepts` header
3. Write the streamed response to the designated `stream-region`

# Marking a navigation as streamable

When a `form` or `a` element have a `data-stream-region`, that element’s triggered navigation will (generally) be considered for streaming navigation (check the Guidelines for caveats)

{% renderFile "demo/docs/_includes/basic-streaming-example.njk" %}

Using an attribute to explicitly designate a streamable navigation is important because:
- it is opt-in, so you can control when streaming is desired
- It is easier to determine what requests a streamed response

By default, an element with a `stream-region` uses the closest ancestor `<stream-region>` element (similar to the relationship to `input` and `form`). Similar to [the `form` attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/form), you can set the `stream-region` attribute to be the `id` of its target `<stream-region>`, which can be anywhere in the document

{% renderFile "demo/docs/_includes/explicit-target-example.njk" %}


## Wrapping the entire page is often enough

Often, you can get away with wrapping your entire page in a single `stream-region`, since the `<?marker` elements control the actual placement.
