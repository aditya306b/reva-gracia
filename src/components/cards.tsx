import Link from "next/link";
import { Arrow, Clock } from "./icons";
import type { Service } from "@/content/en";
import { formatDate, type Article } from "@/content/articles";

export function ServiceCard({ s, index, linkToServices = false }: { s: Service; index: number; linkToServices?: boolean }) {
  const body = (
    <>
      <div className="flex items-center justify-between gap-4">
        <span className="font-serif text-lg text-teal">0{index + 1}</span>
        <span className="rounded-full bg-sand px-3 py-1 text-xs font-medium text-navy">{s.duration}</span>
      </div>
      <h3 className="mt-6 text-2xl font-medium">{s.name}</h3>
      <p className="mt-3 text-muted">{s.copy}</p>
      {s.deliverables && (
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="You receive">
          {s.deliverables.map((d) => (<li key={d} className="rounded-full border border-line px-3 py-1 text-sm text-navy">{d}</li>))}
        </ul>
      )}
      {linkToServices && (
        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[0.95rem] font-medium text-teal">
          More about this service <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      )}
    </>
  );
  const cls = "group relative flex h-full flex-col rounded-2xl border border-line bg-paper p-6 shadow-[var(--shadow)] sm:p-7 before:absolute before:inset-x-6 before:top-0 before:h-0.5 before:bg-gold";
  if (linkToServices) return <Link href={`/services#${s.id}`} className={`${cls} transition-colors hover:border-teal/50`}>{body}</Link>;
  return <article id={s.id} className={`${cls} scroll-mt-28`}>{body}</article>;
}

export function ArticleCard({ a }: { a: Article }) {
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-line bg-paper p-6 shadow-[var(--shadow)] transition-colors hover:border-teal/50 sm:p-7">
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
        <time dateTime={a.date}>{formatDate(a.date)}</time>
        <span aria-hidden>&middot;</span>
        <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" />{a.minutes} min read</span>
      </p>
      <h3 className="mt-4 text-[1.45rem] font-medium">
        <Link href={`/insights/${a.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">{a.title}</Link>
      </h3>
      <p className="mt-3 text-muted">{a.summary}</p>
      <span aria-hidden className="mt-auto inline-flex items-center gap-2 pt-6 text-[0.95rem] font-medium text-teal">
        Read the article <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </span>
    </article>
  );
}
