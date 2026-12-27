import { defineConfig } from "rolldown";

export default defineConfig([
  {
    input: {
      "index": "src/index.js",
      "stream-region": "src/stream-region.js",
      "navigation-api-event-handler": "src/navigation-api-event-handler.js",
    }
  }
])
