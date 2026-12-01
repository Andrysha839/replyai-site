import LegalView from "@/components/LegalView";
import { legal } from "@/lib/legal";
import { alternates } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const doc = legal.terms[lang] ?? legal.terms.en;
  return { title: doc.title + " — KADEX", alternates: alternates(lang, "/terms") };
}

export default function Page() {
  return <LegalView kind="terms" />;
}
