// Сторінка «Як це працює»: як усе повʼязано, які дані беремо і як їх захищаємо.
// Тільки те, що є насправді. Мови без власної версії показують англійську.
export type HowDoc = {
  title: string;
  updated: string;
  intro: string;
  sections: { h: string; p: string[] }[];
};

export const howItWorks: Record<string, HowDoc> = {
  en: {
    title: "How it works and how we protect your data",
    updated: "Last updated: 2 December 2026",
    intro:
      "A plain-language guide, before or after you buy: what KADEX does, how the pieces connect, which data we take and what protects it. We are a small independent team, so we describe only what really exists and make no promises we cannot keep.",
    sections: [
      {
        h: "1. What you can buy",
        p: [
          "KADEX Menu: a digital menu for a restaurant, with a QR code for the tables and an order that arrives already written on the venue's WhatsApp.",
          "Business databases: a spreadsheet of companies (name, phone, website, category, city, address) collected from public sources such as Google Maps. They contain no email addresses and no tax numbers.",
          "ReplyAI and TurniFlow are marked “Coming soon” and are not on sale yet.",
        ],
      },
      {
        h: "2. How the pieces connect (KADEX Menu)",
        p: [
          "1) You send us a photo of your menu and basic venue details through your personal page kadex.vip/c/<your private code>. You can also write to us on WhatsApp or Telegram.",
          "2) We prepare the menu and show you a preview on the same page. You approve it or ask for changes there.",
          "3) You pay on a Stripe payment page. After the payment arrives we publish the menu at kadex.vip/m/<name> and send you the QR code, usually within 24 hours.",
          "4) Your customer opens the menu from the QR code, picks dishes and taps the order button. The phone opens WhatsApp with the order already written to your number. The order goes from your customer to you through WhatsApp: it does not pass through a KADEX server and we do not store it.",
        ],
      },
      {
        h: "3. Which data we take",
        p: [
          "From you as a client: venue name, address, opening hours, WhatsApp number for orders, optional Instagram, photos of the menu, logo, photos of the venue, and the change requests you write. If you contact us, also your name and phone number or email.",
          "Payment: you pay on Stripe's own page. Your card number never reaches KADEX. We only receive confirmation that the payment succeeded, the amount, and the contact details Stripe passes on (for example name and email).",
          "From visitors of the site: no advertising or tracking cookies. We use cookie-free visit statistics (Vercel Web Analytics) that count page views without identifying a person. Your chosen language is kept in your own browser.",
          "From the end customers of a restaurant: the digital menu does not ask them for any personal data.",
          "For the databases: the companies listed are taken from public sources. Some are sole traders, so their data may be personal data under the GDPR. The buyer is responsible for lawful use, in particular for any marketing.",
        ],
      },
      {
        h: "4. Where the data lives and who can see it",
        p: [
          "Website and server code: Vercel (hosting).",
          "Client records and requests: Upstash Redis, a hosted database.",
          "Uploaded photos and files: Vercel Blob in private mode. Files are not public: they are served only through your personal page, which requires your private code.",
          "Payments: Stripe, an independent payment company that handles card data under its own security standards.",
          "Messages: WhatsApp (Meta) and Telegram. We use Telegram internally, to receive notifications about new requests and client actions.",
          "Menu text: to read a photographed menu we may use AI services in our internal tool: OpenAI may build the menu from the photo and Claude (Anthropic) may check and correct it. We do not use your files to build advertising profiles and we do not sell data.",
          "Inside KADEX the data is seen only by the founder, who runs the service. We do not have employees or subcontractors with access today.",
          "The menu published at kadex.vip/m/<name> is public by design: it shows the information you chose to publish (dishes, prices, address, hours, WhatsApp number).",
        ],
      },
      {
        h: "5. How it is protected, honestly",
        p: [
          "What we do: all connections use HTTPS. Your personal page is reachable only with a long random code (about 144 bits of randomness, not guessable) and is hidden from search engines. Files are stored privately. The forms have rate limits and spam protection. Access keys and secrets are kept in the hosting settings, not in public code. Internal notifications go to a private Telegram chat.",
          "What we do not have: KADEX itself holds no security certification (such as ISO 27001) and has not had an independent audit. Protection relies on our providers (Vercel, Upstash, Stripe) and on careful setup. Anyone who has your private link can open your page, so please do not share it publicly.",
          "No system is perfectly safe. If we ever find out that your personal data has been exposed, we will tell you and the authorities where the law requires it.",
        ],
      },
      {
        h: "6. How long we keep it and your rights",
        p: [
          "Requests and correspondence are kept for up to 24 months after the last contact, unless the law requires longer. You can ask us at any time to see, correct, export or delete your data, including your uploaded files, by writing to hello@kadex.vip. A deleted menu goes offline.",
          "Details are in our Privacy Policy and Terms of Service.",
        ],
      },
    ],
  },
  uk: {
    title: "Як це працює і як ми захищаємо дані",
    updated: "Оновлено: 2 грудня 2026",
    intro:
      "Просте пояснення до або після покупки: що робить KADEX, як усе повʼязано, які дані ми беремо і що їх захищає. Ми невелика незалежна команда, тому описуємо лише те, що реально є, і не обіцяємо того, чого не можемо виконати.",
    sections: [
      {
        h: "1. Що можна купити",
        p: [
          "KADEX Menu: онлайн-меню для закладу з QR-кодом на столи й замовленням, яке приходить уже написаним у WhatsApp закладу.",
          "Бази компаній: таблиця компаній (назва, телефон, сайт, категорія, місто, адреса), зібрана з відкритих джерел, як-от Google Maps. Email-адрес і податкових номерів у ній немає.",
          "ReplyAI і TurniFlow позначені «Скоро» й поки не продаються.",
        ],
      },
      {
        h: "2. Як усе повʼязано (KADEX Menu)",
        p: [
          "1) Ви надсилаєте фото меню й базові дані закладу через свою особисту сторінку kadex.vip/c/<ваш приватний код>. Можна також написати нам у WhatsApp чи Telegram.",
          "2) Ми готуємо меню й показуємо превʼю на тій самій сторінці. Там же ви схвалюєте його або просите правки.",
          "3) Ви оплачуєте на платіжній сторінці Stripe. Після оплати ми публікуємо меню за адресою kadex.vip/m/<назва> і надсилаємо QR-код, зазвичай протягом 24 годин.",
          "4) Ваш відвідувач відкриває меню за QR-кодом, обирає страви й натискає кнопку замовлення. Телефон відкриває WhatsApp із замовленням, уже написаним на ваш номер. Замовлення йде від відвідувача до вас через WhatsApp: воно не проходить через сервер KADEX, і ми його не зберігаємо.",
        ],
      },
      {
        h: "3. Які дані ми беремо",
        p: [
          "Від вас як клієнта: назва закладу, адреса, години роботи, номер WhatsApp для замовлень, за бажанням Instagram, фото меню, лого, фото закладу та правки, які ви пишете. Якщо ви звертаєтесь до нас, то ще імʼя й телефон чи email.",
          "Оплата: ви платите на власній сторінці Stripe. Номер вашої картки до KADEX не потрапляє. Ми отримуємо лише підтвердження, що оплата пройшла, суму та контакти, які передає Stripe (наприклад імʼя й email).",
          "Від відвідувачів сайту: жодних рекламних чи відстежувальних cookies. Ми використовуємо статистику візитів без cookies (Vercel Web Analytics), яка рахує перегляди й не ідентифікує людину. Обрана мова зберігається у вашому браузері.",
          "Від гостей закладу: онлайн-меню не просить у них жодних особистих даних.",
          "Щодо баз: компанії взято з відкритих джерел. Частина з них ФОП, тому їхні дані можуть бути персональними за GDPR. Покупець відповідає за законне використання, зокрема для маркетингу.",
        ],
      },
      {
        h: "4. Де зберігаються дані і хто їх бачить",
        p: [
          "Сайт і серверний код: Vercel (хостинг).",
          "Записи клієнтів і заявки: Upstash Redis, хмарна база даних.",
          "Завантажені фото й файли: Vercel Blob у приватному режимі. Файли не публічні: вони віддаються лише через вашу особисту сторінку, для якої потрібен приватний код.",
          "Платежі: Stripe, незалежна платіжна компанія, що обробляє дані карток за власними стандартами безпеки.",
          "Повідомлення: WhatsApp (Meta) і Telegram. Telegram ми використовуємо всередині, щоб отримувати сповіщення про нові заявки й дії клієнтів.",
          "Текст меню: щоб прочитати сфотографоване меню, ми можемо використати ШІ-сервіси у внутрішньому інструменті: OpenAI може створювати меню з фото, а Claude (Anthropic) перевіряти й виправляти його. Ваші файли не йдуть на рекламні профілі, і ми не продаємо дані.",
          "Усередині KADEX дані бачить лише засновник, який веде сервіс. Працівників чи підрядників з доступом наразі немає.",
          "Меню за адресою kadex.vip/m/<назва> публічне за задумом: воно показує інформацію, яку ви самі вирішили опублікувати (страви, ціни, адреса, години, номер WhatsApp).",
        ],
      },
      {
        h: "5. Як це захищено, чесно",
        p: [
          "Що ми робимо: усі зʼєднання йдуть через HTTPS. Ваша особиста сторінка відкривається лише за довгим випадковим кодом (близько 144 біт випадковості, його не вгадати) і прихована від пошукових систем. Файли зберігаються приватно. Форми мають ліміти запитів і захист від спаму. Ключі доступу тримаються в налаштуваннях хостингу, а не в публічному коді. Внутрішні сповіщення йдуть у приватний чат Telegram.",
          "Чого в нас немає: KADEX не має власної сертифікації безпеки (як-от ISO 27001) і не проходив незалежного аудиту. Захист спирається на наших постачальників (Vercel, Upstash, Stripe) і акуратне налаштування. Хто має ваше приватне посилання, той може відкрити вашу сторінку, тому не публікуйте його.",
          "Жодна система не буває абсолютно безпечною. Якщо ми дізнаємося, що ваші персональні дані стали доступні стороннім, ми повідомимо вас і органи влади там, де цього вимагає закон.",
        ],
      },
      {
        h: "6. Як довго зберігаємо і ваші права",
        p: [
          "Заявки й листування зберігаються до 24 місяців після останнього контакту, якщо закон не вимагає довше. Ви можете будь-коли попросити показати, виправити, віддати або видалити ваші дані, зокрема завантажені файли, написавши на hello@kadex.vip. Видалене меню вимикається.",
          "Подробиці в Політиці конфіденційності та Умовах.",
        ],
      },
    ],
  },
  it: {
    title: "Come funziona e come proteggiamo i tuoi dati",
    updated: "Ultimo aggiornamento: 2 dicembre 2026",
    intro:
      "Una guida in parole semplici, prima o dopo l'acquisto: cosa fa KADEX, come sono collegate le parti, quali dati raccogliamo e cosa li protegge. Siamo un piccolo team indipendente, quindi descriviamo solo ciò che esiste davvero e non promettiamo ciò che non possiamo mantenere.",
    sections: [
      {
        h: "1. Cosa puoi acquistare",
        p: [
          "KADEX Menu: un menu digitale per il locale, con QR code per i tavoli e un ordine che arriva già scritto sul WhatsApp del locale.",
          "Banche dati di aziende: un foglio con le aziende (nome, telefono, sito, categoria, città, indirizzo) raccolte da fonti pubbliche come Google Maps. Non contengono email né partite IVA.",
          "ReplyAI e TurniFlow sono segnati “Prossimamente” e non sono ancora in vendita.",
        ],
      },
      {
        h: "2. Come sono collegate le parti (KADEX Menu)",
        p: [
          "1) Ci mandi la foto del menu e i dati del locale dalla tua pagina personale kadex.vip/c/<il tuo codice privato>. Puoi anche scriverci su WhatsApp o Telegram.",
          "2) Prepariamo il menu e ti mostriamo l'anteprima nella stessa pagina. Lì lo approvi o chiedi modifiche.",
          "3) Paghi sulla pagina di pagamento Stripe. Dopo il pagamento pubblichiamo il menu su kadex.vip/m/<nome> e ti mandiamo il QR code, di solito entro 24 ore.",
          "4) Il tuo cliente apre il menu dal QR code, sceglie i piatti e tocca il pulsante d'ordine. Il telefono apre WhatsApp con l'ordine già scritto al tuo numero. L'ordine va dal cliente a te tramite WhatsApp: non passa da un server KADEX e non lo conserviamo.",
        ],
      },
      {
        h: "3. Quali dati raccogliamo",
        p: [
          "Da te come cliente: nome del locale, indirizzo, orari, numero WhatsApp per gli ordini, Instagram (facoltativo), foto del menu, logo, foto del locale e le richieste di modifica che scrivi. Se ci contatti, anche nome e telefono o email.",
          "Pagamento: paghi sulla pagina di Stripe. Il numero della tua carta non arriva mai a KADEX. Riceviamo solo la conferma del pagamento, l'importo e i contatti che Stripe ci passa (ad esempio nome ed email).",
          "Dai visitatori del sito: nessun cookie pubblicitario o di tracciamento. Usiamo statistiche di visita senza cookie (Vercel Web Analytics) che contano le visualizzazioni senza identificare le persone. La lingua scelta resta nel tuo browser.",
          "Dai clienti finali del locale: il menu digitale non chiede loro alcun dato personale.",
          "Per le banche dati: le aziende provengono da fonti pubbliche. Alcune sono ditte individuali, quindi i loro dati possono essere dati personali ai sensi del GDPR. L'acquirente è responsabile dell'uso lecito, in particolare per il marketing.",
        ],
      },
      {
        h: "4. Dove sono i dati e chi li vede",
        p: [
          "Sito e codice del server: Vercel (hosting).",
          "Schede clienti e richieste: Upstash Redis, un database in cloud.",
          "Foto e file caricati: Vercel Blob in modalità privata. I file non sono pubblici: si vedono solo dalla tua pagina personale, che richiede il tuo codice privato.",
          "Pagamenti: Stripe, società di pagamenti indipendente che gestisce i dati delle carte con i propri standard di sicurezza.",
          "Messaggi: WhatsApp (Meta) e Telegram. Usiamo Telegram internamente per ricevere notifiche su nuove richieste e azioni dei clienti.",
          "Testo del menu: per leggere un menu fotografato possiamo usare servizi di IA nel nostro strumento interno: OpenAI può creare il menu dalla foto e Claude (Anthropic) può controllarlo e correggerlo. Non usiamo i tuoi file per profili pubblicitari e non vendiamo dati.",
          "All'interno di KADEX i dati li vede solo il fondatore, che gestisce il servizio. Oggi non ci sono dipendenti o collaboratori con accesso.",
          "Il menu pubblicato su kadex.vip/m/<nome> è pubblico per sua natura: mostra le informazioni che hai scelto di pubblicare (piatti, prezzi, indirizzo, orari, numero WhatsApp).",
        ],
      },
      {
        h: "5. Come è protetto, con onestà",
        p: [
          "Cosa facciamo: tutte le connessioni usano HTTPS. La tua pagina personale si apre solo con un codice lungo e casuale (circa 144 bit di casualità, non indovinabile) ed è nascosta ai motori di ricerca. I file sono conservati in privato. I moduli hanno limiti di richieste e protezione dallo spam. Le chiavi di accesso stanno nelle impostazioni dell'hosting, non nel codice pubblico. Le notifiche interne vanno in una chat Telegram privata.",
          "Cosa non abbiamo: KADEX non possiede certificazioni di sicurezza proprie (come ISO 27001) e non ha avuto un audit indipendente. La protezione si appoggia ai nostri fornitori (Vercel, Upstash, Stripe) e a una configurazione attenta. Chi ha il tuo link privato può aprire la tua pagina, quindi non pubblicarlo.",
          "Nessun sistema è perfettamente sicuro. Se scopriamo che i tuoi dati personali sono stati esposti, ti avvisiamo e informiamo le autorità dove la legge lo richiede.",
        ],
      },
      {
        h: "6. Per quanto tempo li conserviamo e i tuoi diritti",
        p: [
          "Richieste e corrispondenza sono conservate fino a 24 mesi dall'ultimo contatto, salvo obblighi di legge più lunghi. Puoi chiederci in qualsiasi momento di vedere, correggere, esportare o cancellare i tuoi dati, compresi i file caricati, scrivendo a hello@kadex.vip. Un menu cancellato va offline.",
          "I dettagli sono nell'Informativa sulla privacy e nei Termini di servizio.",
        ],
      },
    ],
  },
  pl: {
    title: "Jak to działa i jak chronimy Twoje dane",
    updated: "Ostatnia aktualizacja: 2 grudnia 2026",
    intro:
      "Prosty przewodnik, przed zakupem lub po nim: co robi KADEX, jak połączone są elementy, jakie dane zbieramy i co je chroni. Jesteśmy małym, niezależnym zespołem, więc opisujemy tylko to, co naprawdę istnieje, i nie obiecujemy rzeczy, których nie możemy spełnić.",
    sections: [
      {
        h: "1. Co możesz kupić",
        p: [
          "KADEX Menu: cyfrowe menu dla lokalu z kodem QR na stoliki i zamówieniem, które przychodzi już napisane na WhatsApp lokalu.",
          "Bazy firm: arkusz firm (nazwa, telefon, strona, kategoria, miasto, adres) zebranych z publicznych źródeł, takich jak Google Maps. Nie zawierają adresów email ani numerów NIP.",
          "ReplyAI i TurniFlow są oznaczone „Wkrótce” i nie są jeszcze w sprzedaży.",
        ],
      },
      {
        h: "2. Jak połączone są elementy (KADEX Menu)",
        p: [
          "1) Wysyłasz zdjęcie menu i podstawowe dane lokalu przez swoją osobistą stronę kadex.vip/c/<twój prywatny kod>. Możesz też napisać do nas na WhatsApp lub Telegram.",
          "2) Przygotowujemy menu i pokazujemy podgląd na tej samej stronie. Tam je zatwierdzasz albo prosisz o zmiany.",
          "3) Płacisz na stronie płatności Stripe. Po płatności publikujemy menu pod adresem kadex.vip/m/<nazwa> i wysyłamy kod QR, zwykle w ciągu 24 godzin.",
          "4) Twój gość otwiera menu z kodu QR, wybiera dania i dotyka przycisku zamówienia. Telefon otwiera WhatsApp z zamówieniem już napisanym na Twój numer. Zamówienie idzie od gościa do Ciebie przez WhatsApp: nie przechodzi przez serwer KADEX i go nie przechowujemy.",
        ],
      },
      {
        h: "3. Jakie dane zbieramy",
        p: [
          "Od Ciebie jako klienta: nazwa lokalu, adres, godziny otwarcia, numer WhatsApp do zamówień, opcjonalnie Instagram, zdjęcia menu, logo, zdjęcia lokalu oraz prośby o zmiany, które piszesz. Jeśli się z nami kontaktujesz, także imię i telefon lub email.",
          "Płatność: płacisz na własnej stronie Stripe. Numer Twojej karty nigdy nie trafia do KADEX. Otrzymujemy tylko potwierdzenie płatności, kwotę i dane kontaktowe przekazane przez Stripe (na przykład imię i email).",
          "Od odwiedzających stronę: żadnych reklamowych ani śledzących plików cookie. Używamy statystyk odwiedzin bez cookie (Vercel Web Analytics), które liczą wyświetlenia bez identyfikowania osoby. Wybrany język jest zapamiętany w Twojej przeglądarce.",
          "Od gości lokalu: cyfrowe menu nie prosi ich o żadne dane osobowe.",
          "Dla baz: firmy pochodzą z publicznych źródeł. Część to jednoosobowe działalności, więc ich dane mogą być danymi osobowymi w rozumieniu RODO. Kupujący odpowiada za zgodne z prawem wykorzystanie, w szczególności do marketingu.",
        ],
      },
      {
        h: "4. Gdzie są dane i kto je widzi",
        p: [
          "Strona i kod serwera: Vercel (hosting).",
          "Dane klientów i zgłoszenia: Upstash Redis, baza danych w chmurze.",
          "Przesłane zdjęcia i pliki: Vercel Blob w trybie prywatnym. Pliki nie są publiczne: są udostępniane tylko przez Twoją osobistą stronę, która wymaga prywatnego kodu.",
          "Płatności: Stripe, niezależna firma płatnicza, która przetwarza dane kart według własnych standardów bezpieczeństwa.",
          "Wiadomości: WhatsApp (Meta) i Telegram. Telegrama używamy wewnętrznie, aby otrzymywać powiadomienia o nowych zgłoszeniach i działaniach klientów.",
          "Tekst menu: aby odczytać sfotografowane menu, możemy użyć usług AI w naszym narzędziu wewnętrznym: OpenAI może tworzyć menu ze zdjęcia, a Claude (Anthropic) może je sprawdzać i poprawiać. Nie używamy Twoich plików do profili reklamowych i nie sprzedajemy danych.",
          "Wewnątrz KADEX dane widzi tylko założyciel, który prowadzi usługę. Obecnie nie ma pracowników ani podwykonawców z dostępem.",
          "Menu opublikowane pod kadex.vip/m/<nazwa> jest z założenia publiczne: pokazuje informacje, które sam zdecydowałeś się opublikować (dania, ceny, adres, godziny, numer WhatsApp).",
        ],
      },
      {
        h: "5. Jak to jest chronione, szczerze",
        p: [
          "Co robimy: wszystkie połączenia używają HTTPS. Twoja osobista strona otwiera się tylko z długim losowym kodem (około 144 bity losowości, nie do odgadnięcia) i jest ukryta przed wyszukiwarkami. Pliki są przechowywane prywatnie. Formularze mają limity zapytań i ochronę przed spamem. Klucze dostępu są w ustawieniach hostingu, a nie w publicznym kodzie. Powiadomienia wewnętrzne trafiają na prywatny czat Telegram.",
          "Czego nie mamy: KADEX nie ma własnej certyfikacji bezpieczeństwa (jak ISO 27001) i nie przeszedł niezależnego audytu. Ochrona opiera się na naszych dostawcach (Vercel, Upstash, Stripe) i starannej konfiguracji. Kto ma Twój prywatny link, może otworzyć Twoją stronę, więc nie udostępniaj go publicznie.",
          "Żaden system nie jest idealnie bezpieczny. Jeśli dowiemy się, że Twoje dane osobowe zostały ujawnione, powiadomimy Ciebie i organy tam, gdzie wymaga tego prawo.",
        ],
      },
      {
        h: "6. Jak długo przechowujemy i Twoje prawa",
        p: [
          "Zgłoszenia i korespondencja są przechowywane do 24 miesięcy od ostatniego kontaktu, chyba że prawo wymaga dłużej. W każdej chwili możesz poprosić o wgląd, poprawienie, eksport lub usunięcie swoich danych, w tym przesłanych plików, pisząc na hello@kadex.vip. Usunięte menu przestaje być dostępne.",
          "Szczegóły w Polityce prywatności i Warunkach usługi.",
        ],
      },
    ],
  },
};
