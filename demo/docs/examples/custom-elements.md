---
layout: docs
title: "Using Custom Elements instead of inline scripts"
eleventyNavigation:
  key: "Custom Elements"
  parent: "Examples"
  order: 5
---

## Why inline scripts are disabled

Supporting inline scripts for streamed responses increases the maintenance burden; so it is not enabled.

You would have to setup a CSP (or adjust your existing one), manage nonce-based checks for the inline scripts, and worry about escaping on the inline scripts.

## Why this library doesn’t provide extra operations

You can read more about this in the guidelines, but this library is designed to be a network primitive. The extra utilities and operations that other libraries provide are best handled by other libraries, because they can focus on solving those problems in the best ways specifically.

## Using Custom Elements instead

Instead, we recommend that you write or import Custom Elements that trigger these operations, which you can stream in your response to trigger them

{% renderFile "demo/docs/_includes/basic-custom-element-example.njk" %}

You can use as many (or as little) of these kinds of custom elements that you need, and you can debug their behavior by inserting the elements directly into your document.

### Example: Setting an attribute after a delay

Setting an attribute after a delay is often required to help ensure animations happen. In this theoretical example `<set-attribute>` supports a `delay` attribute (in milliseconds)

{% renderFile "demo/docs/_includes/custom-element-attribute-example.njk" %}

### Example: Practical Error Handling error mapping

[Practical Error Handling](https://github.com/practical-computer/practical-error-handling-js) maps errors to elements & containers using an [error mapping specification](https://github.com/practical-computer/practical-error-handling-js#error-mapping-specification), which is a JSON array of errors:

{% renderFile "demo/docs/_includes/practical-error-handling-json.njk" %}

A Custom Element can be written (and will be part of the library soon!) that takes in this JSON payload and calls the `applyErrorMappingToForm` method for the target `form`

{% renderFile "demo/docs/_includes/practical-error-handling-custom-element.njk" %}
