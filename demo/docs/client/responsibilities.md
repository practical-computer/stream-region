---
layout: docs
title: "Responsibilities"
eleventyNavigation:
  key: "Responsibilities"
  parent: "Client Setup"
  order: 1
---

After working with:
* [RJS](https://github.com/rails/prototype-rails)
* [UJS/Mrujs](https://mrujs.netlify.app)
* [Turbo/Stimulus/Hotwire](https://hotwired.dev)
* [CableCar/CableReady](https://cableready.stimulusreflex.com)

And keeping tabs on:
* [ReActionView](https://reactionview.dev)
* [htmx and related hypermedia projects](https://htmx.org/essays/alternatives/)
* [Inertia](https://laravel.com/inertia)
* *and many others*

I am of the mindset that what actually needs to be solved here is having a simple networking primitive.

UJS and the like favor progressive enhancement, but are very top-down from the server. ReActionView, Hotwire, and Inertia add their own communication protocols and introduce morphing (which is a point of failure). `htmx` and other hypermedia projects try to expand the scope of the browser's navigation entrypoints past where the standard is.

And all of these libraries bring along code that *they* need, but you might not.

## No inline scripts

Supporting inline scripts for streamed responses increases the maintenance burden; so it is not enabled.

You would have to setup a CSP (or adjust your existing one), manage nonce-based checks for the inline scripts, and worry about escaping on the inline scripts.

## Bring your own operations

Other operations that these libraries support, such as attribute setting, browser navigation, etc. can be handled by [Custom Elements](/examples/custom-elements). For example:

```html {.example}
<set-attribute selector="dialog.confirm" name="open" value="true" delay="200"></set-attribute>
```

<wa-callout>

This is also why streamed responses don’t support inline scripts: running inline scripts introduces security issues and makes maintenance much more difficult. You can get very far with just streaming [Custom Elements](/examples/custom-elements).

</wa-callout>
