import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".png": "image/png",
  ".webmanifest": "application/manifest+json",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
};
export default createServer(async (req, res) => {
  const path = req.url.split("?")[0];
  const file = path === "/" ? "/index.html" : path;
  try {
    if (!/^\/[\w./-]+$/.test(file) || file.includes("..")) throw Error();
    const data = await readFile("dist" + file);
    res.writeHead(200, {
      "Content-Type": types[extname(file)] || "application/octet-stream",
      "Cache-Control": "no-cache",
      "Permissions-Policy": "microphone=(), camera=(), geolocation=()",
    });
    res.end(data);
  } catch {
    res.writeHead(404).end();
  }
}).listen(Number(process.env.PORT || 8080), process.env.HOST || "0.0.0.0");
