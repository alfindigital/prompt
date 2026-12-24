import type { Category, Prompt } from "@/lib/types";

type Snapshot = Pick<Prompt, "title" | "content" | "tags" | "category">;

function highlight(value: string, other: string) {
  if (!value) return <i>Empty</i>;
  const a = Array.from(value);
  const b = Array.from(other);
  let start = 0;
  let end = 0;
  const limit = Math.min(a.length, b.length);
  while (start < limit && a[start] === b[start]) start++;
  while (end < limit - start && a[a.length - end - 1] === b[b.length - end - 1]) end++;
  const stop = a.length - end;
  return <>{a.slice(0, start).join("")}<mark className="rounded bg-amber-200 text-slate-950">{a.slice(start, stop).join("")}</mark>{a.slice(stop).join("")}</>;
}

export function RevisionCompare({ current, earlier, categories }: {
  current: Snapshot;
  earlier: Snapshot;
  categories: Category[];
}) {
  const category = (id: string | null) => id ? categories.find(c => c.id === id)?.name ?? "Deleted category" : "Uncategorized";
  const rows = [
    ["Title", current.title, earlier.title],
    ["Prompt", current.content, earlier.content],
    ["Tags", current.tags.join(", "), earlier.tags.join(", ")],
    ["Category", category(current.category), category(earlier.category)],
  ].filter(([, now, before]) => now !== before);
  if (!rows.length) return <p className="py-2 text-sm">This version already matches your prompt.</p>;
  return <div className="mt-3 space-y-3 text-sm">
    {rows.map(([label, now, before]) => (
      <section key={label}>
        <h4 className="mb-1 font-semibold">{label}</h4>
        <div className="grid gap-2 sm:grid-cols-2">
          {[now, before].map((value, i) => (
            <div key={i} className="min-w-0 rounded-lg border bg-background p-3">
              <p className="mb-2 text-xs font-medium text-muted-foreground">{i ? "Earlier version" : "Current"}</p>
              <div className="whitespace-pre-wrap [overflow-wrap:anywhere]">{highlight(value, i ? now : before)}</div>
            </div>
          ))}
        </div>
      </section>
    ))}
  </div>;
}
