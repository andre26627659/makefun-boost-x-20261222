// Boost X entry program (Node 22, standard library only, no network).
//
// The scored artifact of this entry is POSTS.json at the repository root:
// up to four public X post addresses, each one a quote of, or a direct
// reply to, a different one of @makefunai's newest pool posts, written in
// its own words with make.fun / @makefunai and the entrant's play code,
// and each answered make.fun post liked from the same X account.
//
// This program validates that list (1-4 unique x.com status addresses)
// and republishes it into the output directory unchanged, so the harness
// sees a deterministic result. Nothing this program writes is scored;
// the house reads the posts' reposts, quotes and likes from X itself.
//
// Outside the grader's container:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const parsed: unknown = JSON.parse(raw);

if (
  typeof parsed !== "object" ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts)
) {
  console.error('POSTS.json must be an object like {"posts": ["https://x.com/<handle>/status/<id>"]}');
  process.exit(1);
}

const posts = (parsed as { posts: unknown[] }).posts;
const statusPattern = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;

if (posts.length < 1 || posts.length > 4) {
  console.error(`POSTS.json must name 1 to 4 posts, found ${posts.length}`);
  process.exit(1);
}
for (const post of posts) {
  if (typeof post !== "string" || !statusPattern.test(post)) {
    console.error(`Not an X status address: ${String(post)}`);
    process.exit(1);
  }
}
if (new Set(posts).size !== posts.length) {
  console.error("POSTS.json names the same post twice");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw);
console.log(`POSTS.json validated (${posts.length} posts) and copied to output`);
