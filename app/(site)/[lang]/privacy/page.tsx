import LegalView from "@/components/LegalView";
import { legal } from "@/lib/legal";
import { alternates } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const doc = legal.privacy[lang] ?? legal.privacy.en;
  return { title: doc.title + " — KADEX", alternates: alternates(lang, "/privacy") };
}

export default function Page() {
  return <LegalView kind="privacy" />;
}
