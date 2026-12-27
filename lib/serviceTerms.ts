// Ціни та процес для ручних послуг KADEX (Maps, Site, Social, Pro, Services).
// Мови з повним перекладом: en, uk, it, pl. Для решти мов показуємо англійську.
export type ServiceTerms = { pricing: string; steps: string[]; note?: string };
type L = "en" | "uk" | "it" | "pl";

export const TERMS_TITLE: Record<L, string> = {
  en: "HOW IT WORKS: ORDER, PAY, DELIVERY",
  uk: "ЯК ЦЕ ПРАЦЮЄ: ЗАМОВЛЕННЯ, ОПЛАТА, ВИКОНАННЯ",
  it: "COME FUNZIONA: ORDINE, PAGAMENTO, CONSEGNA",
  pl: "JAK TO DZIAŁA: ZAMÓWIENIE, PŁATNOŚĆ, REALIZACJA",
};

export const TERMS: Record<string, Record<L, ServiceTerms>> = {
  maps: {
    en: {
      pricing: "€50 to set up or fix a profile · €90 if we create it from scratch · With KADEX Menu: always €50",
      steps: [
        "Send a request with your business name and city. We reply within a day with a fixed price.",
        "Pay by card through a secure Stripe link. Work starts after payment.",
        "You add KADEX as a manager of your Google profile. We never ask for your password.",
        "We complete the profile in up to 3 working days: hours, photos, categories, description, links.",
        "You check the result. One round of corrections is included.",
      ],
      note: "We do not promise a ranking on Google: we make the profile complete and correct, which is what helps.",
    },
    uk: {
      pricing: "50 € налаштувати або виправити профіль · 90 €, якщо створюємо з нуля · З KADEX Menu: завжди 50 €",
      steps: [
        "Надішліть заявку з назвою бізнесу й містом. Протягом доби відповімо з точною ціною.",
        "Оплата карткою за безпечним посиланням Stripe. Працюємо після оплати.",
        "Ви додаєте KADEX менеджером свого Google-профілю. Паролі ми не просимо ніколи.",
        "До 3 робочих днів заповнюємо профіль: години, фото, категорії, опис, посилання.",
        "Ви перевіряєте результат. Один раунд правок входить у ціну.",
      ],
      note: "Позицію в Google не обіцяємо: робимо профіль повним і правильним, а це саме те, що допомагає.",
    },
    it: {
      pricing: "50 € per configurare o sistemare la scheda · 90 € se la creiamo da zero · Con KADEX Menu: sempre 50 €",
      steps: [
        "Inviate una richiesta con nome dell'attività e città. Rispondiamo entro un giorno con il prezzo fisso.",
        "Pagate con carta tramite un link sicuro Stripe. Iniziamo dopo il pagamento.",
        "Aggiungete KADEX come gestore della scheda Google. Non chiediamo mai la password.",
        "Entro 3 giorni lavorativi completiamo la scheda: orari, foto, categorie, descrizione, link.",
        "Controllate il risultato. Un giro di correzioni è incluso.",
      ],
      note: "Non promettiamo una posizione su Google: rendiamo la scheda completa e corretta, ed è ciò che aiuta.",
    },
    pl: {
      pricing: "50 € konfiguracja lub poprawa profilu · 90 €, jeśli tworzymy od zera · Z KADEX Menu: zawsze 50 €",
      steps: [
        "Wyślij zapytanie z nazwą firmy i miastem. W ciągu doby odpowiemy ze stałą ceną.",
        "Zapłać kartą przez bezpieczny link Stripe. Pracę zaczynamy po płatności.",
        "Dodajesz KADEX jako menedżera profilu Google. Nigdy nie prosimy o hasło.",
        "W ciągu 3 dni roboczych uzupełniamy profil: godziny, zdjęcia, kategorie, opis, linki.",
        "Sprawdzasz efekt. Jedna runda poprawek jest w cenie.",
      ],
      note: "Nie obiecujemy pozycji w Google: robimy profil kompletny i poprawny, a to właśnie pomaga.",
    },
  },
  site: {
    en: {
      pricing: "One-page site from €350 · Small site up to 5 pages with booking form €500–600 · Hosting & support from €15–25/month (optional) · Domain about €10–15/year, paid by you",
      steps: [
        "Send a request: what you do, city, examples of sites you like. We reply within a day with a fixed price.",
        "Pay 50% by card through a Stripe link. Work starts after the deposit.",
        "You send texts, photos and logo (or we help write them). We never ask for passwords.",
        "First version ready in 5–7 working days. You see it on a private preview link.",
        "One round of corrections included. After approval you pay the remaining 50% and we publish the site on your domain.",
      ],
      note: "You own the content and the domain. Hosting and updates after launch are optional and month-to-month.",
    },
    uk: {
      pricing: "Сайт-візитка від 350 € · Невеликий сайт до 5 сторінок із формою бронювання 500–600 € · Хостинг і підтримка від 15–25 €/міс (за бажанням) · Домен ~10–15 €/рік, платите ви",
      steps: [
        "Надішліть заявку: чим займаєтесь, місто, приклади сайтів, які подобаються. Протягом доби відповімо з точною ціною.",
        "Оплачуєте 50% карткою за посиланням Stripe. Починаємо після передоплати.",
        "Ви надсилаєте тексти, фото й логотип (або допомагаємо їх написати). Паролі не просимо.",
        "Перша версія за 5–7 робочих днів. Дивитесь на закритому посиланні для превʼю.",
        "Один раунд правок входить у ціну. Після погодження платите решту 50%, і ми публікуємо сайт на вашому домені.",
      ],
      note: "Контент і домен належать вам. Хостинг і оновлення після запуску за бажанням, помісячно.",
    },
    it: {
      pricing: "Sito di una pagina da 350 € · Piccolo sito fino a 5 pagine con modulo di prenotazione 500–600 € · Hosting e assistenza da 15–25 €/mese (facoltativi) · Dominio circa 10–15 €/anno, a carico vostro",
      steps: [
        "Inviate una richiesta: cosa fate, città, esempi di siti che vi piacciono. Rispondiamo entro un giorno con il prezzo fisso.",
        "Pagate il 50% con carta tramite link Stripe. Iniziamo dopo l'acconto.",
        "Ci inviate testi, foto e logo (o vi aiutiamo a scriverli). Non chiediamo password.",
        "Prima versione in 5–7 giorni lavorativi, su un link di anteprima privato.",
        "Un giro di correzioni incluso. Dopo l'approvazione pagate il restante 50% e pubblichiamo il sito sul vostro dominio.",
      ],
      note: "Contenuti e dominio sono vostri. Hosting e aggiornamenti dopo il lancio sono facoltativi, mese per mese.",
    },
    pl: {
      pricing: "Strona jednostronicowa od 350 € · Mała strona do 5 podstron z formularzem rezerwacji 500–600 € · Hosting i wsparcie od 15–25 €/mies. (opcjonalnie) · Domena ok. 10–15 €/rok, płacisz Ty",
      steps: [
        "Wyślij zapytanie: czym się zajmujesz, miasto, przykłady stron, które lubisz. W ciągu doby odpowiemy ze stałą ceną.",
        "Płacisz 50% kartą przez link Stripe. Zaczynamy po zaliczce.",
        "Przesyłasz teksty, zdjęcia i logo (albo pomagamy je napisać). Nie prosimy o hasła.",
        "Pierwsza wersja w 5–7 dni roboczych, na prywatnym linku podglądu.",
        "Jedna runda poprawek w cenie. Po akceptacji płacisz pozostałe 50%, a my publikujemy stronę na Twojej domenie.",
      ],
      note: "Treści i domena należą do Ciebie. Hosting i aktualizacje po starcie są opcjonalne, miesiąc po miesiącu.",
    },
  },
  social: {
    en: {
      pricing: "From €149/month · 12 posts a month on Instagram and Facebook · No contract, cancel any month · Ad budget not included",
      steps: [
        "Send a request: business, city, what you want to be known for. We reply within a day.",
        "Free first step: we look at your pages and suggest a content plan for the first month.",
        "Pay the first month by card through a Stripe link. Later months are invoiced monthly.",
        "You send photos and news when you have them. We design and schedule the posts. You approve the plan before anything goes out.",
        "Each month you get a short report: what was published and which posts worked.",
      ],
      note: "We publish through Meta Business Suite with a role you give us, never with your password. We do not promise followers or sales, we keep your pages active and consistent.",
    },
    uk: {
      pricing: "Від 149 €/міс · 12 постів на місяць в Instagram і Facebook · Без контракту, можна зупинити будь-якого місяця · Рекламний бюджет не входить",
      steps: [
        "Надішліть заявку: бізнес, місто, чим хочете бути відомими. Протягом доби відповімо.",
        "Безкоштовний перший крок: дивимось ваші сторінки й пропонуємо контент-план на перший місяць.",
        "Перший місяць оплачуєте карткою за посиланням Stripe. Далі рахунок щомісяця.",
        "Ви надсилаєте фото й новини, коли вони є. Ми робимо дизайн і плануємо пости. Ви погоджуєте план до публікації.",
        "Щомісяця короткий звіт: що опубліковано й які пости спрацювали.",
      ],
      note: "Публікуємо через Meta Business Suite з роллю, яку ви нам даєте, без вашого пароля. Підписників чи продажів не обіцяємо: ми підтримуємо сторінки активними й послідовними.",
    },
    it: {
      pricing: "Da 149 €/mese · 12 post al mese su Instagram e Facebook · Senza vincoli, si può interrompere ogni mese · Budget pubblicitario escluso",
      steps: [
        "Inviate una richiesta: attività, città, per cosa volete essere conosciuti. Rispondiamo entro un giorno.",
        "Primo passo gratuito: guardiamo le vostre pagine e proponiamo un piano contenuti per il primo mese.",
        "Pagate il primo mese con carta tramite link Stripe. I mesi successivi sono fatturati mensilmente.",
        "Ci inviate foto e novità quando le avete. Noi creiamo la grafica e programmiamo i post. Approvate il piano prima della pubblicazione.",
        "Ogni mese un breve report: cosa è stato pubblicato e quali post hanno funzionato.",
      ],
      note: "Pubblichiamo tramite Meta Business Suite con un ruolo che ci assegnate, mai con la vostra password. Non promettiamo follower o vendite: teniamo le pagine attive e coerenti.",
    },
    pl: {
      pricing: "Od 149 €/mies. · 12 postów miesięcznie na Instagramie i Facebooku · Bez umowy, można zrezygnować w dowolnym miesiącu · Budżet reklamowy nie wchodzi w cenę",
      steps: [
        "Wyślij zapytanie: firma, miasto, z czego chcesz być znany. Odpowiemy w ciągu doby.",
        "Darmowy pierwszy krok: oglądamy Twoje strony i proponujemy plan treści na pierwszy miesiąc.",
        "Pierwszy miesiąc płacisz kartą przez link Stripe. Kolejne miesiące fakturujemy co miesiąc.",
        "Przesyłasz zdjęcia i nowości, gdy je masz. My robimy grafiki i planujemy posty. Plan akceptujesz przed publikacją.",
        "Co miesiąc krótki raport: co opublikowano i które posty zadziałały.",
      ],
      note: "Publikujemy przez Meta Business Suite z rolą, którą nam nadasz, nigdy z Twoim hasłem. Nie obiecujemy obserwujących ani sprzedaży: dbamy, by strony były aktywne i spójne.",
    },
  },
  pro: {
    en: {
      pricing: "€490 one-off: KADEX Menu + KADEX Maps + one-page KADEX Site (€550 if bought separately) · Hosting & support from €25/month (optional)",
      steps: [
        "Send a request: business, city, what you already have. We reply within a day with a fixed price.",
        "Pay 50% by card through a Stripe link. Work starts after the deposit.",
        "You send your menu or price list, photos and logo. One contact person handles everything. We never ask for passwords.",
        "Delivery in 7–10 working days: menu with QR, Google profile and website, all linked to each other.",
        "One round of corrections included. After approval you pay the remaining 50% and everything goes live.",
      ],
      note: "A bigger website or Social management can be added to the package at their own prices.",
    },
    uk: {
      pricing: "490 € разово: KADEX Menu + KADEX Maps + сайт-візитка KADEX Site (550 € окремо) · Хостинг і підтримка від 25 €/міс (за бажанням)",
      steps: [
        "Надішліть заявку: бізнес, місто, що вже є. Протягом доби відповімо з точною ціною.",
        "Оплачуєте 50% карткою за посиланням Stripe. Починаємо після передоплати.",
        "Ви надсилаєте меню чи прайс, фото й логотип. Одна контактна особа веде все. Паролі не просимо.",
        "Виконання за 7–10 робочих днів: меню з QR, Google-профіль і сайт, звʼязані між собою.",
        "Один раунд правок входить у ціну. Після погодження платите решту 50%, і все запускається.",
      ],
      note: "Більший сайт або ведення соцмереж можна додати до пакета за їхніми цінами.",
    },
    it: {
      pricing: "490 € una tantum: KADEX Menu + KADEX Maps + sito di una pagina KADEX Site (550 € se acquistati separatamente) · Hosting e assistenza da 25 €/mese (facoltativi)",
      steps: [
        "Inviate una richiesta: attività, città, cosa avete già. Rispondiamo entro un giorno con il prezzo fisso.",
        "Pagate il 50% con carta tramite link Stripe. Iniziamo dopo l'acconto.",
        "Ci inviate menu o listino, foto e logo. Un solo referente segue tutto. Non chiediamo password.",
        "Consegna in 7–10 giorni lavorativi: menu con QR, scheda Google e sito, collegati tra loro.",
        "Un giro di correzioni incluso. Dopo l'approvazione pagate il restante 50% e tutto va online.",
      ],
      note: "Un sito più grande o la gestione dei social si possono aggiungere al pacchetto ai rispettivi prezzi.",
    },
    pl: {
      pricing: "490 € jednorazowo: KADEX Menu + KADEX Maps + jednostronicowa strona KADEX Site (550 € osobno) · Hosting i wsparcie od 25 €/mies. (opcjonalnie)",
      steps: [
        "Wyślij zapytanie: firma, miasto, co już masz. W ciągu doby odpowiemy ze stałą ceną.",
        "Płacisz 50% kartą przez link Stripe. Zaczynamy po zaliczce.",
        "Przesyłasz menu lub cennik, zdjęcia i logo. Jedna osoba kontaktowa prowadzi wszystko. Nie prosimy o hasła.",
        "Realizacja w 7–10 dni roboczych: menu z QR, profil Google i strona, połączone ze sobą.",
        "Jedna runda poprawek w cenie. Po akceptacji płacisz pozostałe 50% i wszystko startuje.",
      ],
      note: "Większą stronę lub prowadzenie social mediów można dodać do pakietu w ich cenach.",
    },
  },
  services: {
    en: {
      pricing: "€150–250 one-off setup · Hosting & support €15–25/month (optional)",
      steps: [
        "Send a request or write on WhatsApp: business type, city, your services and prices (a photo of the price list is enough).",
        "We reply within a day with a fixed price and a private demo link with your own services.",
        "Pay 50% by card through a Stripe link. Work starts after the deposit.",
        "Ready in 2–4 working days: price list, booking requests to your WhatsApp or Telegram, QR code to print.",
        "One round of corrections included. After approval you pay the remaining 50%. Price changes later: just message us.",
      ],
    },
    uk: {
      pricing: "150–250 € разове налаштування · Хостинг і підтримка 15–25 €/міс (за бажанням)",
      steps: [
        "Надішліть заявку або напишіть у WhatsApp: тип бізнесу, місто, послуги й ціни (достатньо фото прайсу).",
        "Протягом доби відповімо з точною ціною та закритим демо-посиланням з вашими послугами.",
        "Оплачуєте 50% карткою за посиланням Stripe. Починаємо після передоплати.",
        "Готово за 2–4 робочі дні: прайс, заявки на запис у ваш WhatsApp чи Telegram, QR для друку.",
        "Один раунд правок входить у ціну. Після погодження платите решту 50%. Змінити ціни пізніше: просто напишіть нам.",
      ],
    },
    it: {
      pricing: "150–250 € una tantum · Hosting e assistenza 15–25 €/mese (facoltativi)",
      steps: [
        "Inviate una richiesta o scrivete su WhatsApp: tipo di attività, città, servizi e prezzi (basta una foto del listino).",
        "Rispondiamo entro un giorno con il prezzo fisso e un link demo privato con i vostri servizi.",
        "Pagate il 50% con carta tramite link Stripe. Iniziamo dopo l'acconto.",
        "Pronto in 2–4 giorni lavorativi: listino, richieste di appuntamento su WhatsApp o Telegram, QR da stampare.",
        "Un giro di correzioni incluso. Dopo l'approvazione pagate il restante 50%. Per cambiare i prezzi in futuro basta scriverci.",
      ],
    },
    pl: {
      pricing: "150–250 € jednorazowo · Hosting i wsparcie 15–25 €/mies. (opcjonalnie)",
      steps: [
        "Wyślij zapytanie lub napisz na WhatsApp: rodzaj firmy, miasto, usługi i ceny (wystarczy zdjęcie cennika).",
        "W ciągu doby odpowiemy ze stałą ceną i prywatnym linkiem demo z Twoimi usługami.",
        "Płacisz 50% kartą przez link Stripe. Zaczynamy po zaliczce.",
        "Gotowe w 2–4 dni robocze: cennik, zgłoszenia wizyt na Twój WhatsApp lub Telegram, kod QR do druku.",
        "Jedna runda poprawek w cenie. Po akceptacji płacisz pozostałe 50%. Zmiany cen później: po prostu napisz.",
      ],
    },
  },
};
