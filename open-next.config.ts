import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default defineCloudflareConfig({
  // Serve build-time prerenders from Worker static assets without adding a
  // mutable shared cache for request-specific pages.
  incrementalCache: staticAssetsIncrementalCache,
});
