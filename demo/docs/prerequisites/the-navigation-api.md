---
layout: docs
title: "It's all the Navigation API"
eleventyNavigation:
  key: "The Navigation API"
  parent: "Prerequisites"
  order: 4
---

Using the Navigation API means that all types of navigation requests go through the same processing flow

## `GET` forms

Since the `Navigation API` is used, `GET` forms reuse the same logic and require no extra adjustments for streaming responses once their `data-stream-region` attribute is set

{% renderFile "demo/docs/_includes/get-form-example.njk" %}

## Using with links

Since the `Navigation API` is used, link elements reuse the same logic and require no extra adjustments for streaming responses once their `data-stream-region` attribute is set

{% renderFile "demo/docs/_includes/link-example.njk" %}

## Programmatic triggering

Since the `Navigation API` is used, programmatic calls to `navigation.navigate` reuse the same logic and require no extra adjustments for streaming responses once their `info.StreamTarget` option is set:

{% renderFile "demo/docs/_includes/programmatic-example.njk" %}
