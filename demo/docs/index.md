---
layout: docs
eleventyNavigation:
  key: "Start"
  order: 1
---

<wa-callout variant="danger">

  TKTK

  Do a 3-step interactive tutorial

  Streamed responses are a **standards-based** approach to dynamically insert content into a page with as little Javascript, client/server communication, or custom architecting as possible.
  
  It uses the upcoming (but polyfilled) out-of-order streaming APIs to replace invisible `<?marker` processing instructions with content that is defined later.

  <wa-callout>
    Two part explanation:
    1. the HTML out of order
    2. a snall JS library that builds on top of the Navigation API
  </wa-callout>

  What does this get me? Why would I want this?

  What are the responsibility of the server vs. the client?

  Remove the `wa-divider` in the code snippets to keep it clearer.

</wa-callout>

{% renderFile "demo/docs/_includes/template-example.njk" %}

## Opt-in

Standard links and forms can be designated to request streamed responses:

{% renderFile "demo/docs/_includes/basic-streaming-example.njk" %}

## What is the `<stream-target>` Custom Element?

<wa-callout variant="danger">
  TKTK
</callout>


### Opt-in with `data-stream-target`


**Only links and forms with a `data-stream-target` make a request for a streamed response.**

Similar to the [global `form` attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/form), the `stream-target>` can be the nearest ancestor.


```html
TKTK
<stream-region>
	<form action="/example" data-stream>...</form>
</stream-region>
```

{% renderFile "demo/docs/_includes/stream-region-targeting-example.njk" %}

For elements that are not nested, you can also target a `<stream-region>` by setting `data-stream` to the ID of the `<stream-region>`

```html
TKTK
<stream-region id="my-custom-id">
  <!-- ... -->
</stream-region>
<a href="/example" data-stream="my-custom-id">...</a>
```

In most cases, you'll probably just want one `<stream-region>`, so that all your `<?markers>` can be targeted:


```html {.example}
TKTK

<html>
  <body>
    <stream-region>
      <!--  ... -->
    </stream-region>
  </body>
</html>
```

But if you prefer fine-grained control, a page can have multiple `<stream-region>` elements on the page:

```html
TKTK
<html>
  <body>
    <header>
      <stream-region id="header-stream">
        <!-- -->
      </stream-region>
    </header>
    <main>
      <stream-region id="main-stream">
        <!-- -->
      </stream-region>
    </main>
  </body>
</html>
```

## Uses the `Navigation` API

`@practical-computer/stream-region` sets an event handler on the `Navigation` API's `navigate` event.

<wa-callout>

[Read more about the `Navigation` API](https://developer.mozilla.org/en-US/docs/Web/API/Navigation/navigate_event)

</wa-callout>

It checks for navigation events sourced from links or forms with `data-stream-target` or programmatic calls, then makes a `fetch` request for a streamed response.

The response is appended to the appropriate `<stream-target>`:

Event handlers on the `Navigation API` wait for `navigate` events sourced from these designated elements or programmatic calls, then make a `fetch` request for a streamed response. The response is appended to the `<stream-region>`:

{% renderFile "demo/docs/_includes/navigation-api-sketch.njk" %}

{% renderFile "demo/docs/_includes/basic-programmatic-example.njk" %}

## And that's...kind of it?

With this approach:
* You don't need to write a lot of boilerplate code
* You don't need to invest or mitigate a library's networking stack
* You get to use the exact client-side libraries and tools you want to
* You're just writing HTML, which can be debugged by *pasting it directly onto the document you're working on*
* Progressive enhancement and reusing your HTML are baked in, since it's all HTML
* AJAX, `fetch`, `form`, link navigations are all supported, since they all funnel through the `Navigation API`

## Want to learn more?
- [Read the ethos](/ethos)
- [See some examples](/examples)
- [Review the Prior Art and References](/prior-art)
