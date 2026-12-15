import type { ReactNode } from "react";
import { PageHero, Section } from "./ui";

export function Legal({ title, path, updated, children }: { title: string; path: string; updated: string; children: ReactNode }) {
  return (
    <>
      <PageHero crumbs={[{ href: path, label: title }]} eyebrow="Legal" title={title} intro={<span className="text-[15px]">Last updated: {updated}</span>} />
      <Section><div className="prose-t">{children}</div></Section>
    </>
  );
}
