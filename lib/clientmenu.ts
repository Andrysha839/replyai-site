// Синхронізація меню клієнта з даними закладу з кабінету.
import { Client } from "./clients";
import { Menu } from "./menu";

export function syncVenue(menu: Menu, c: Client) {
  menu.name = (c.venue.name || c.name).slice(0, 80);
  menu.address = c.venue.address;
  menu.hours = c.venue.hours;
  // замовлення у WhatsApp вмикаємо лише після оплати
  const paid = c.payment.status === "paid" || c.status === "live";
  const wa = (c.venue.whatsapp || "").replace(/\D/g, "").slice(0, 15);
  menu.whatsapp = paid && wa ? wa : undefined;
}
