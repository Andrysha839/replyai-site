import type { Metadata } from "next";
import InfoView from "./InfoView";

export const metadata: Metadata = {
  title: "KADEX Menu — menu digitale e ordini su WhatsApp",
  description: "Menu online con QR e ordini su WhatsApp per pizzerie, trattorie e agriturismi.",
};

const WA = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "");

export default function Info() {
  return <InfoView wa={WA} />;
}
