import HowView from "@/components/HowView";
import { howItWorks } from "@/lib/howItWorks";
import { alternates } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const doc = howItWorks[lang] ?? howItWorks.en;
  return { title: doc.title + " — KADEX", alternates: alternates(lang, "/how-it-works") };
}

export default function Page() {
  return <HowView />;
}
