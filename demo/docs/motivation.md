---
layout: docs
title: "Motivation"
eleventyNavigation:
  key: "Motivation"
  order: 5
---

### Everything else can be solved by others, better

Other operations that these libraries support, such as attribute setting, browser navigation, etc. could be handled by Custom Elements. For example:

```html
<set-attribute selector="dialog.confirm" name="open" value="true" delay="200"></set-attribute>
```

This is also why streamed responses don’t support inline scripts: running inline scripts introduces security issues and makes maintenance much more difficult. You can get very far with just streaming Custom Elements.

While slightly clunkier; it is less clunky than trying to remember how your networking stack handles this. Removing these operations from a networking library allows you the flexibility to choose exactly what your app needs.

Plus, you can always write your own Custom Element or adapter that accepts inline scripts if you need to.

## Keep it simple

Dynamically updating a page & refreshing a page’s state should be as straightforward as possible & easy to debug. It doesn’t get much simpler than:

> Keep appending to a target, let the browser take it from here

Plus, you can always write your own Custom Elements for `streamed-response` if you disagree.

## It's all via the `Navigation` API + Custom Elements

Rather than adding event handlers across the app, we can now use the `Navigation` API to consistently handle streaming navigations. No matter what triggered the navigation, we can fetch a streamed response when:
- There is a `sourceElement` with a `data-stream-region`.
	- If there is no value, the `sourceElement` must have an ancestor `<stream-region>`
	- If there is a value for the `data-stream-region`, it must point to a `<stream-region>` element by its `id`
	- *If its a programmatic request, `info.streamTarget` is checked instead.*
- The navigation `canIntercept`
- The `navigationType` is `push`, since you can only move forward in a stream.
- The navigation is not a `downloadRequest` or `hashChange`

### It's a standard `fetch` with an `Accepts` header

The request is done as a native `fetch` request, setting the `Accepts` header to the custom MIME type, `application/vnd.stream-region.response+html`. It does not include fallback `Accept` options for regular HTML requests to help avoid injecting full documents due to misconfiguration.

If the navigation has `formData`, the `fetch` uses the `POST` method. Otherwise, it's a `GET` request.
