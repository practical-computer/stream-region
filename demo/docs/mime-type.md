---
layout: docs
title: "The MIME Type"
eleventyNavigation:
  key: "The MIME Type"
  order: 3
---

All requests that want to accept a streamed response should use the following MIME Type:

{% import "code-examples.njk" as code_examples %}
{% call code_examples.highlighter("plain") %}
{% raw %}
<script type="text/plain">
application/vnd.stream-region.response+html
</script>
{% endraw %}
{% endcall %}



**Requests** should set it as the value for the `Accepts`  header:

{% call code_examples.highlighter("plain") %}
{% raw %}
<script type="text/plain">
Accepts: application/vnd.stream-region.response+html
</script>
{% endraw %}
{% endcall %}


**Responses** should set it as the value for the `Content-Type` header:

{% call code_examples.highlighter("plain") %}
{% raw %}
<script type="text/plain">
Content-Type: application/vnd.stream-region.response+html
</script>
{% endraw %}
{% endcall %}

It is recommended to **not** include any fallback options for either of these headers. This is to help avoid injecting full documents due to misconfiguration.
