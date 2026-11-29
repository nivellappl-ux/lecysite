import type { Metadata } from "next";
import { legalPages } from "@/components/sites/lecypay/content";
import { LegalPage } from "@/components/sites/lecypay/LegalPage";

const page = legalPages.termos;

export const metadata: Metadata = { title: page.title, alternates: { canonical: "/termos" } };

export default function Page() {
  return <LegalPage title={page.title} body={page.body} />;
}
