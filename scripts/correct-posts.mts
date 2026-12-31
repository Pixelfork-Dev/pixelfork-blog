/**
 * Puts the corrections in content/corrections/ into the live posts (scripts/lib/corrections.mts says how).
 *
 *   npm run posts:correct              only says what it would do
 *   npm run posts:correct -- --write   does it
 *   npm run posts:correct -- --write --undo   takes it back
 *
 * On Vercel it writes by itself, on the production deploy only: a preview of a branch may share the live database.
 * It never stops a deploy: a post that doesn't match is named in the build log and stays as it is.
 */
import { and, eq } from "drizzle-orm";
import { corrections } from "../content/corrections/2027-01-true-facts.ts";
import { correct } from "./lib/corrections.mts";

try {
  process.loadEnvFile(".env.local");
} catch {}

const args = new Set(process.argv.slice(2));
const undo = args.has("--undo");
const write = args.has("--write") || (process.env.VERCEL_ENV === "production" && args.has("--deploy"));
if (args.has("--deploy") && !write) {
  console.log("- post corrections: only on the production deploy");
  process.exit(0);
}
const { db, schema } = await import("../src/db/index.ts");
const { sanitizePostHtml } = await import("../src/lib/sanitize.ts");

let failed = 0;
for (const c of corrections) {
  try {
    const row = await db.query.posts.findFirst({ where: eq(schema.posts.slug, c.slug) });
    if (!row) {
      console.log(`- ${c.slug}: not in this database`);
      continue;
    }
    const r = correct(row, c, undo);
    if (r.state === "already") console.log(`- ${c.slug}: already ${undo ? "back" : "correct"}`);
    else if (r.state === "no match") {
      failed++;
      console.warn(`! ${c.slug}: left as it is. Not found: ${r.missing.join(" | ")}`);
    } else {
      const { title, excerpt, seoTitle, seoDescription } = r.post;
      if (write)
        await db
          .update(schema.posts)
          .set({ content: sanitizePostHtml(r.post.content), title: title!, excerpt: excerpt!, seoTitle, seoDescription, updatedAt: new Date() })
          .where(eq(schema.posts.id, row.id));
      console.log(`${write ? "✓" : "·"} ${c.slug}: ${write ? "" : "would be "}${undo ? "taken back" : "corrected"}`);
    }
  } catch (error) {
    failed++;
    console.error(`✗ ${c.slug}: ${(error as Error).message}`);
  }
}
// the team's byline linked to a page that doesn't exist
const [from, to] = undo ? ["https://pixelfork.ai", "https://pixelfork.ai/about"] : ["https://pixelfork.ai/about", "https://pixelfork.ai"];
const byline = and(eq(schema.authors.slug, "pixelfork-team"), eq(schema.authors.websiteUrl, from));
if (await db.query.authors.findFirst({ where: byline })) {
  if (write) await db.update(schema.authors).set({ websiteUrl: to }).where(byline);
  console.log(`${write ? "✓" : "·"} the Pixelfork Team's website: ${to}`);
}
if (failed) console.warn(`! ${failed} post(s) need a person`);
process.exit(0);
