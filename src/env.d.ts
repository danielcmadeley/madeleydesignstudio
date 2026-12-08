/// <reference types="@sanity/astro/module" />

// Cloudflare runtime: only what this site uses. Bindings are declared in
// wrangler.jsonc; secrets live in .dev.vars locally and `wrangler secret`.
interface R2ObjectBody {
  body: ReadableStream
  writeHttpMetadata(headers: Headers): void
}
interface R2Bucket {
  get(key: string): Promise<R2ObjectBody | null>
  put(
    key: string,
    value: ArrayBuffer | ReadableStream | string,
    options?: {
      httpMetadata?: { contentType?: string }
      customMetadata?: Record<string, string>
    }
  ): Promise<unknown>
}
declare module "cloudflare:workers" {
  export const env: Record<string, unknown>
}
