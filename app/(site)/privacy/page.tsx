import LegalView from "@/components/LegalView";
import { legal } from "@/lib/legal";

export const metadata = { title: legal.privacy.en.title + " — KADEX" };

export default function Page() {
  return <LegalView kind="privacy" />;
}
