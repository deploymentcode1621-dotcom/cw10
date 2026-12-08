import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/data/site";

/** Simple, readable layout for legal pages (English only until a reviewed Marathi translation exists). */
export function LegalView({ title, children }: { title: string; children: ReactNode }) {
  const updated = new Date(`${site.legalUpdated}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  return (
    <section className="section-y">
      <div className="container-x max-w-3xl">
        <nav aria-label="Breadcrumb" className="mb-5 text-sm text-ink-700/70">
          <Link href="/" className="hover:text-sage-700">Home</Link> <span className="mx-1">/</span> <span className="text-ink-800">{title}</span>
        </nav>
        <h1 className="font-display text-4xl font-semibold text-ink-900">{title}</h1>
        <p className="mt-2 text-sm text-ink-700/70">Last updated: <time dateTime={site.legalUpdated}>{updated}</time></p>
        <div className="legal mt-8 space-y-5 text-[15px] leading-relaxed text-ink-700 [&_h2]:font-display [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-ink-900 [&_li]:ml-5 [&_li]:list-disc [&_a]:font-semibold [&_a]:text-sage-700 [&_a]:underline">
          {children}
        </div>
      </div>
    </section>
  );
}

export function GrievanceContact() {
  return (
    <p>
      <b>{site.privacyContact.name.en}</b>, {site.name.en}, {site.address.en}. Phone:{" "}
      <a href={`tel:${site.mobile2.tel}`}>{site.mobile2.display}</a> or <a href={`tel:${site.landline.tel}`}>{site.landline.display}</a>
      {site.privacyContact.email ? (
        <>
          . E-mail: <a href={`mailto:${site.privacyContact.email}`}>{site.privacyContact.email}</a>
        </>
      ) : null}
      .
    </p>
  );
}
