/**
 * Corrections to posts that are live. A post is changed by exact pairs of text (what stands there, what should), so nothing
 * else in it moves and every change can be taken back by swapping the pair.
 *
 * All or nothing: if one text of a post isn't found exactly once, that post stays as it is. Somebody edited it since,
 * and a person has to look. White space, the slash of <img /> and a link's rel and target don't count as a difference.
 */
export type Pair = [from: string, to: string];
export type Field = "title" | "excerpt" | "seoTitle" | "seoDescription";
export interface Correction {
  slug: string;
  html?: Pair[];
  fields?: Partial<Record<Field, Pair>>;
  /** goes after the last paragraph */
  end?: string;
}
export type PostText = { content: string } & Record<Field, string | null>;
export type Outcome = { state: "changed"; post: PostText } | { state: "already" } | { state: "no match"; missing: string[] };

const pattern = (text: string) =>
  new RegExp(
    text
      .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
      .replace(/(<a href="[^"]*")>/g, '$1(?: (?:rel|target)="[^"]*")*>')
      .replace(/(<img [^>]*")>/g, "$1\\s*/?>")
      .replace(/>\s*</g, ">\\s*<")
      .replace(/\s+/g, "\\s+"),
    "g",
  );
const count = (content: string, text: string) => content.match(pattern(text))?.length ?? 0;

export function correct(post: PostText, c: Correction, undo = false): Outcome {
  const next = { ...post };
  const missing: string[] = [];
  let already = 0;
  const pairs = (undo ? [...(c.html ?? [])].reverse() : (c.html ?? [])).map(([a, b]): Pair => (undo ? [b, a] : [a, b]));
  const total = pairs.length + Object.keys(c.fields ?? {}).length + (c.end ? 1 : 0);

  if (undo && c.end) {
    if (next.content.endsWith(c.end)) next.content = next.content.slice(0, -c.end.length).trimEnd();
    else missing.push("the end");
  }
  for (const [from, to] of pairs) {
    if (count(next.content, from) === 1) next.content = next.content.replace(pattern(from), () => to);
    else if (count(post.content, to) >= 1) already++;
    else missing.push(from.slice(0, 80));
  }
  for (const [field, pair] of Object.entries(c.fields ?? {}) as [Field, Pair][]) {
    const [from, to] = undo ? [pair[1], pair[0]] : pair;
    if (next[field]?.includes(from)) next[field] = next[field]!.replace(from, () => to);
    else if (next[field]?.includes(to)) already++;
    else missing.push(`${field}: ${from.slice(0, 60)}`);
  }
  if (!undo && c.end) {
    if (next.content.includes(c.end)) already++;
    else next.content = `${next.content.trimEnd()}\n${c.end}`;
  }
  if (already === total) return { state: "already" };
  if (missing.length || already) return { state: "no match", missing: missing.length ? missing : ["only a part of it is there"] };
  return { state: "changed", post: next };
}
