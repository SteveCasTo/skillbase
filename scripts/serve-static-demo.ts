import { resolve, sep } from "node:path";
const root = resolve("dist");
Bun.serve({
  hostname: "127.0.0.1",
  port: 4361,
  async fetch(request) {
    if (request.method !== "GET" && request.method !== "HEAD")
      return new Response(null, { status: 405 });
    let pathname: string;
    try {
      pathname = decodeURIComponent(new URL(request.url).pathname);
    } catch {
      return new Response(null, { status: 400 });
    }
    const target = resolve(root, `.${pathname}`);
    if (target !== root && !target.startsWith(root + sep))
      return new Response(null, { status: 404 });
    const file = Bun.file(target);
    if (await file.exists()) return new Response(file);
    const index = Bun.file(resolve(target, "index.html"));
    if (await index.exists()) return new Response(index);
    return new Response(Bun.file(resolve(root, "404.html")), { status: 404 });
  },
});
