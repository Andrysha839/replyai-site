// Інтерактивна схема «Як це працює» (KADEX Menu). Тільки те, що є насправді.
export type NodeId = "owner" | "portal" | "store" | "tg" | "stripe" | "team" | "menu" | "guest" | "wa";
export type DNode = { t: string; s: string; d: string };
export type DiagramDoc = {
  heading: string;
  hint: string;
  note: string;
  flow: string;
  close: string;
  nodes: Record<NodeId, DNode>;
  edges: Record<string, string>; // "from>to" -> підпис кроку
};

// Позиції (колонка, рядок) для широкого й вузького екрана
export const POS_WIDE: Record<NodeId, [number, number]> = {
  owner: [0, 0], portal: [1, 0], store: [2, 0], tg: [3, 1],
  stripe: [0, 1], team: [1, 1], menu: [2, 1], guest: [2, 2], wa: [3, 2],
};
export const POS_NARROW: Record<NodeId, [number, number]> = {
  owner: [0, 0], portal: [0, 1], store: [0, 2], tg: [1, 3],
  stripe: [1, 0], team: [1, 1], menu: [1, 2], guest: [2, 2], wa: [2, 3],
};

export const EDGES: { from: NodeId; to: NodeId; n: number; direct?: boolean }[] = [
  { from: "owner", to: "portal", n: 1 },
  { from: "portal", to: "store", n: 2 },
  { from: "portal", to: "tg", n: 3 },
  { from: "store", to: "team", n: 4 },
  { from: "team", to: "portal", n: 5 },
  { from: "owner", to: "stripe", n: 6 },
  { from: "stripe", to: "team", n: 7 },
  { from: "team", to: "menu", n: 8 },
  { from: "guest", to: "menu", n: 9 },
  { from: "guest", to: "wa", n: 10, direct: true },
];

export const howDiagram: Record<string, DiagramDoc> = {
  en: {
    heading: "The flow at a glance",
    hint: "Tap any block to see what it does and what data it holds.",
    note: "The animation only shows the direction of the flow. It is not live traffic and not the current state of the services.",
    flow: "Flow",
    close: "Close",
    edges: {
      "owner>portal": "1 Photo and details",
      "portal>store": "2 Saved",
      "portal>tg": "3 Alert",
      "store>team": "4 We read it",
      "team>portal": "5 Preview",
      "owner>stripe": "6 You pay",
      "stripe>team": "7 Confirmed",
      "team>menu": "8 Published",
      "guest>menu": "9 QR scan",
      "guest>wa": "10 Order",
    },
    nodes: {
      owner: { t: "You (venue owner)", s: "Starts here", d: "You send a photo of your menu and basic venue details, approve the preview, and pay. You can also write to us on WhatsApp or Telegram." },
      portal: { t: "Your personal page", s: "kadex.vip/c/<private code>", d: "Reachable only with a long random code and hidden from search engines. Here you upload files, see the preview, approve it or ask for changes. Anyone with your private link can open it, so do not share it." },
      store: { t: "Storage", s: "Upstash Redis + Vercel Blob", d: "Client records and requests are kept in Upstash Redis. Uploaded photos and files are in Vercel Blob in private mode: they are served only through your personal page." },
      tg: { t: "Telegram (internal)", s: "Alerts for the founder", d: "A private chat where we receive notifications about new requests and client actions. It is internal: clients and guests do not see it." },
      stripe: { t: "Stripe", s: "Payment page", d: "You pay on Stripe's own page. Your card number never reaches KADEX. We only receive that the payment succeeded, the amount, and contact details Stripe passes on (for example name and email)." },
      team: { t: "KADEX preparation", s: "Done by the founder", d: "We turn your photo into a clean digital menu. To read a photographed menu we may use AI services in our internal tool: OpenAI may build the menu from the photo and Claude (Anthropic) may check and correct it. Your files are not used for advertising profiles and we do not sell data. Only the founder has access today." },
      menu: { t: "Public menu", s: "kadex.vip/m/<name> + QR", d: "Published after the payment arrives, usually within 24 hours, together with your QR code. It is public by design: it shows only what you chose to publish (dishes, prices, address, hours, WhatsApp number)." },
      guest: { t: "Your guest", s: "Scans the QR code", d: "Opens the menu on their phone and picks dishes. The menu does not ask guests for any personal data." },
      wa: { t: "Your WhatsApp", s: "Order arrives written", d: "The phone opens WhatsApp with the order already written to your number. The order goes from the guest to you through WhatsApp: it does not pass through a KADEX server and we do not store it." },
    },
  },
  uk: {
    heading: "Схема процесу",
    hint: "Торкніться будь-якого блоку, щоб побачити, що він робить і які дані має.",
    note: "Анімація лише показує напрямок потоку. Це не реальний трафік і не поточний стан сервісів.",
    flow: "Потік",
    close: "Закрити",
    edges: {
      "owner>portal": "1 Фото й дані",
      "portal>store": "2 Збережено",
      "portal>tg": "3 Сповіщення",
      "store>team": "4 Читаємо",
      "team>portal": "5 Превʼю",
      "owner>stripe": "6 Оплата",
      "stripe>team": "7 Підтверджено",
      "team>menu": "8 Публікація",
      "guest>menu": "9 Скан QR",
      "guest>wa": "10 Замовлення",
    },
    nodes: {
      owner: { t: "Ви (власник закладу)", s: "Початок", d: "Ви надсилаєте фото меню й базові дані закладу, схвалюєте превʼю та платите. Також можна написати нам у WhatsApp чи Telegram." },
      portal: { t: "Ваша особиста сторінка", s: "kadex.vip/c/<приватний код>", d: "Відкривається лише за довгим випадковим кодом і прихована від пошукових систем. Тут ви завантажуєте файли, бачите превʼю, схвалюєте його або просите правки. Хто має ваше посилання, той може відкрити сторінку, тому не публікуйте його." },
      store: { t: "Сховище", s: "Upstash Redis + Vercel Blob", d: "Записи клієнтів і заявки зберігаються в Upstash Redis. Завантажені фото й файли лежать у Vercel Blob у приватному режимі: вони віддаються лише через вашу особисту сторінку." },
      tg: { t: "Telegram (внутрішній)", s: "Сповіщення для засновника", d: "Приватний чат, куди приходять сповіщення про нові заявки й дії клієнтів. Він внутрішній: клієнти й гості його не бачать." },
      stripe: { t: "Stripe", s: "Сторінка оплати", d: "Ви платите на власній сторінці Stripe. Номер картки до KADEX не потрапляє. Ми отримуємо лише підтвердження оплати, суму й контакти, які передає Stripe (наприклад імʼя та email)." },
      team: { t: "Підготовка в KADEX", s: "Робить засновник", d: "Ми перетворюємо ваше фото на чисте онлайн-меню. Щоб прочитати сфотографоване меню, можемо використати ШІ-сервіси у внутрішньому інструменті: OpenAI може створювати меню з фото, а Claude (Anthropic) перевіряти й виправляти його. Ваші файли не йдуть на рекламні профілі, дані ми не продаємо. Наразі доступ має лише засновник." },
      menu: { t: "Публічне меню", s: "kadex.vip/m/<назва> + QR", d: "Публікується після надходження оплати, зазвичай протягом 24 годин, разом із QR-кодом. Воно публічне за задумом: показує лише те, що ви вирішили опублікувати (страви, ціни, адреса, години, номер WhatsApp)." },
      guest: { t: "Ваш гість", s: "Сканує QR-код", d: "Відкриває меню на телефоні й обирає страви. Меню не просить у гостей жодних особистих даних." },
      wa: { t: "Ваш WhatsApp", s: "Замовлення приходить написаним", d: "Телефон відкриває WhatsApp із замовленням, уже написаним на ваш номер. Замовлення йде від гостя до вас через WhatsApp: воно не проходить через сервер KADEX, і ми його не зберігаємо." },
    },
  },
  it: {
    heading: "Il flusso in breve",
    hint: "Tocca un blocco per vedere cosa fa e quali dati contiene.",
    note: "L'animazione mostra solo la direzione del flusso. Non è traffico reale né lo stato attuale dei servizi.",
    flow: "Flusso",
    close: "Chiudi",
    edges: {
      "owner>portal": "1 Foto e dati",
      "portal>store": "2 Salvato",
      "portal>tg": "3 Avviso",
      "store>team": "4 Lo leggiamo",
      "team>portal": "5 Anteprima",
      "owner>stripe": "6 Paghi",
      "stripe>team": "7 Confermato",
      "team>menu": "8 Pubblicato",
      "guest>menu": "9 Scan QR",
      "guest>wa": "10 Ordine",
    },
    nodes: {
      owner: { t: "Tu (titolare del locale)", s: "Si parte da qui", d: "Ci mandi la foto del menu e i dati del locale, approvi l'anteprima e paghi. Puoi anche scriverci su WhatsApp o Telegram." },
      portal: { t: "La tua pagina personale", s: "kadex.vip/c/<codice privato>", d: "Si apre solo con un codice lungo e casuale ed è nascosta ai motori di ricerca. Qui carichi i file, vedi l'anteprima, la approvi o chiedi modifiche. Chi ha il tuo link può aprirla, quindi non pubblicarlo." },
      store: { t: "Archivio", s: "Upstash Redis + Vercel Blob", d: "Schede clienti e richieste sono in Upstash Redis. Foto e file caricati sono in Vercel Blob in modalità privata: si vedono solo dalla tua pagina personale." },
      tg: { t: "Telegram (interno)", s: "Avvisi per il fondatore", d: "Una chat privata dove riceviamo notifiche su nuove richieste e azioni dei clienti. È interna: clienti e ospiti non la vedono." },
      stripe: { t: "Stripe", s: "Pagina di pagamento", d: "Paghi sulla pagina di Stripe. Il numero della carta non arriva a KADEX. Riceviamo solo la conferma del pagamento, l'importo e i contatti che Stripe ci passa (ad esempio nome ed email)." },
      team: { t: "Preparazione KADEX", s: "La fa il fondatore", d: "Trasformiamo la tua foto in un menu digitale pulito. Per leggere un menu fotografato possiamo usare servizi di IA nel nostro strumento interno: OpenAI può creare il menu dalla foto e Claude (Anthropic) può controllarlo e correggerlo. I tuoi file non servono a profili pubblicitari e non vendiamo dati. Oggi ha accesso solo il fondatore." },
      menu: { t: "Menu pubblico", s: "kadex.vip/m/<nome> + QR", d: "Pubblicato dopo l'arrivo del pagamento, di solito entro 24 ore, insieme al QR code. È pubblico per sua natura: mostra solo ciò che hai scelto di pubblicare (piatti, prezzi, indirizzo, orari, numero WhatsApp)." },
      guest: { t: "Il tuo cliente", s: "Inquadra il QR code", d: "Apre il menu dal telefono e sceglie i piatti. Il menu non chiede ai clienti alcun dato personale." },
      wa: { t: "Il tuo WhatsApp", s: "L'ordine arriva già scritto", d: "Il telefono apre WhatsApp con l'ordine già scritto al tuo numero. L'ordine va dal cliente a te tramite WhatsApp: non passa da un server KADEX e non lo conserviamo." },
    },
  },
  pl: {
    heading: "Schemat procesu",
    hint: "Dotknij dowolnego bloku, aby zobaczyć, co robi i jakie dane ma.",
    note: "Animacja pokazuje tylko kierunek przepływu. To nie jest ruch na żywo ani aktualny stan usług.",
    flow: "Przepływ",
    close: "Zamknij",
    edges: {
      "owner>portal": "1 Zdjęcie i dane",
      "portal>store": "2 Zapisane",
      "portal>tg": "3 Powiadomienie",
      "store>team": "4 Czytamy",
      "team>portal": "5 Podgląd",
      "owner>stripe": "6 Płacisz",
      "stripe>team": "7 Potwierdzone",
      "team>menu": "8 Opublikowane",
      "guest>menu": "9 Skan QR",
      "guest>wa": "10 Zamówienie",
    },
    nodes: {
      owner: { t: "Ty (właściciel lokalu)", s: "Start tutaj", d: "Wysyłasz zdjęcie menu i podstawowe dane lokalu, zatwierdzasz podgląd i płacisz. Możesz też napisać do nas na WhatsApp lub Telegram." },
      portal: { t: "Twoja osobista strona", s: "kadex.vip/c/<prywatny kod>", d: "Dostępna tylko z długim losowym kodem i ukryta przed wyszukiwarkami. Tu przesyłasz pliki, widzisz podgląd, zatwierdzasz go lub prosisz o zmiany. Każdy, kto ma Twój prywatny link, może ją otworzyć, więc go nie udostępniaj." },
      store: { t: "Przechowywanie", s: "Upstash Redis + Vercel Blob", d: "Dane klientów i zgłoszenia są w Upstash Redis. Przesłane zdjęcia i pliki są w Vercel Blob w trybie prywatnym: są udostępniane tylko przez Twoją osobistą stronę." },
      tg: { t: "Telegram (wewnętrzny)", s: "Powiadomienia dla założyciela", d: "Prywatny czat, na którym otrzymujemy powiadomienia o nowych zgłoszeniach i działaniach klientów. Jest wewnętrzny: klienci i goście go nie widzą." },
      stripe: { t: "Stripe", s: "Strona płatności", d: "Płacisz na własnej stronie Stripe. Numer karty nigdy nie trafia do KADEX. Otrzymujemy tylko potwierdzenie płatności, kwotę i dane kontaktowe przekazane przez Stripe (na przykład imię i email)." },
      team: { t: "Przygotowanie w KADEX", s: "Robi je założyciel", d: "Zamieniamy Twoje zdjęcie w czyste cyfrowe menu. Aby odczytać sfotografowane menu, możemy użyć usług AI w naszym narzędziu wewnętrznym: OpenAI może tworzyć menu ze zdjęcia, a Claude (Anthropic) może je sprawdzać i poprawiać. Twoje pliki nie służą do profili reklamowych i nie sprzedajemy danych. Dziś dostęp ma tylko założyciel." },
      menu: { t: "Publiczne menu", s: "kadex.vip/m/<nazwa> + QR", d: "Publikowane po otrzymaniu płatności, zwykle w ciągu 24 godzin, razem z kodem QR. Jest z założenia publiczne: pokazuje tylko to, co zdecydowałeś się opublikować (dania, ceny, adres, godziny, numer WhatsApp)." },
      guest: { t: "Twój gość", s: "Skanuje kod QR", d: "Otwiera menu w telefonie i wybiera dania. Menu nie prosi gości o żadne dane osobowe." },
      wa: { t: "Twój WhatsApp", s: "Zamówienie przychodzi napisane", d: "Telefon otwiera WhatsApp z zamówieniem już napisanym na Twój numer. Zamówienie idzie od gościa do Ciebie przez WhatsApp: nie przechodzi przez serwer KADEX i go nie przechowujemy." },
    },
  },
};
