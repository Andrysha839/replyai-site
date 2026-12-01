import HomeView from "@/components/HomeView";
import { translations } from "@/lib/content";
import { alternates } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = translations[lang] ?? translations.en;
  return {
    title: `KADEX — ${t.heroTitle.join(" ")}`,
    description: t.heroDesc,
    alternates: alternates(lang, ""),
  };
}

export default function Page() {
  return <HomeView />;
}
