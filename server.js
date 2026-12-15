import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".png": "image/png",
  ".mp3": "audio/mpeg",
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
    const range = req.headers.range?.match(/^bytes=([0-9]+)-([0-9]*)$/);
    if (range && file.endsWith(".mp3")) {
      const start = Number(range[1]),
        end = Math.min(data.length - 1, Number(range[2] || Infinity));
      if (start > end) return res.writeHead(416).end();
      res.writeHead(206, {
        "Content-Type": "audio/mpeg",
        "Content-Range": "bytes " + start + "-" + end + "/" + data.length,
        "Content-Length": end - start + 1,
        "Accept-Ranges": "bytes",
      });
      return res.end(data.subarray(start, end + 1));
    }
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
