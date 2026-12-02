import AboutView from "@/components/AboutView";
import { translations } from "@/lib/content";
import { alternates } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = translations[lang] ?? translations.en;
  return { title: `${t.storyKicker} — KADEX`, description: t.storyIntro, alternates: alternates(lang, "/about"), openGraph: { title: `${t.storyKicker} — KADEX`, description: t.storyIntro, url: `https://www.kadex.vip/${lang}/about`, siteName: "KADEX", type: "website" } };
}

export default function Page() {
  return <AboutView />;
}
