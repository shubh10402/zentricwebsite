/**
 * Stands in for Sanity's API so tests never depend on the real blog.
 * Runs the site's own GROQ queries against the sample posts below.
 *
 *   node tests/fake-sanity.mjs build          build with the sample posts
 *   node tests/fake-sanity.mjs start -p 3124  serve that build
 */
import { spawn } from "node:child_process";
import { rmSync } from "node:fs";
import { createServer } from "node:http";
import { evaluate, parse } from "groq-js";
import { AFTER_BUILD_ID, DOCUMENTS } from "./fixtures/blog.mjs";

const PORT = 3125;
const command = process.argv.slice(2);

const server = createServer(async (req, res) => {
  try {
    const { searchParams } = new URL(req.url, `http://localhost:${PORT}`);
    const params = {};
    for (const [name, value] of searchParams) if (name.startsWith("$")) params[name.slice(1)] = JSON.parse(value);
    // This post is "published after the build": no list knows it yet, but its address works.
    const dataset = "slug" in params ? DOCUMENTS : DOCUMENTS.filter((d) => d._id !== AFTER_BUILD_ID);
    const value = await evaluate(parse(searchParams.get("query"), { params }), { dataset, params });
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ result: await value.get() }));
  } catch (error) {
    res.statusCode = 400;
    res.end(String(error));
  }
});

server.listen(PORT, () => {
  // Answers saved by an earlier build would hide changes to the sample posts.
  if (command.includes("build")) rmSync(".next/cache/fetch-cache", { recursive: true, force: true });
  // Next.js directly, not through npx, so stopping this script stops the site too.
  const child = spawn(process.execPath, ["node_modules/next/dist/bin/next", ...command], {
    stdio: "inherit",
    env: { ...process.env, SANITY_API_ORIGIN: `http://localhost:${PORT}` },
  });
  for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => child.kill(signal));
  child.on("exit", (code) => process.exit(code ?? 1));
});
