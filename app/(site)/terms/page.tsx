import LegalView from "@/components/LegalView";
import { legal } from "@/lib/legal";

export const metadata = { title: legal.terms.en.title + " — KADEX" };

export default function Page() {
  return <LegalView kind="terms" />;
}
