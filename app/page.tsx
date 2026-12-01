import { redirect } from "next/navigation";

// Запасний варіант: основне переспрямування за мовою робить proxy.ts
export default function Root() {
  redirect("/en");
}
