// npm run dev: sinov bazasi (.local-db papkasi) + Next.js. Haqiqiy saytning bazasiga tegilmaydi.
// Baza alohida xizmat sifatida ishlaydi, chunki Next.js uni bir nechta jarayondan oʻqiydi.
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { PGlite } from "@electric-sql/pglite";

const root = new URL("../", import.meta.url);
const db = new PGlite(fileURLToPath(new URL(".local-db", root)));
await db.exec(await readFile(new URL("db/schema.sql", root), "utf8"));

const server = createServer(async (req, res) => {
  // Faqat shu kompyuterdagi Next.js uchun: brauzerdan kelgan soʻrovlar rad etiladi
  if (req.method !== "POST" || req.headers["x-local-db"] !== "1" || req.headers.origin) return res.writeHead(403).end();
  let body = "";
  for await (const chunk of req) body += chunk;
  try {
    const { text, params } = JSON.parse(body);
    res.end(JSON.stringify((await db.query(text, params)).rows));
  } catch (e) {
    res.writeHead(500).end(e.message);
  }
});

server.listen(0, "127.0.0.1", () => {
  const next = spawn("next", ["dev", ...process.argv.slice(2)], {
    stdio: "inherit",
    cwd: fileURLToPath(root),
    env: { ...process.env, LOCAL_DB_URL: `http://127.0.0.1:${server.address().port}` },
  });
  next.on("exit", async (code) => {
    await db.close();
    process.exit(code ?? 0);
  });
  for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => next.kill(signal));
});
