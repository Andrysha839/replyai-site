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
  de: {
    title: "So funktioniert es und wie wir Ihre Daten schützen",
    updated: "Zuletzt aktualisiert: 2. Dezember 2026",
    intro: "Eine Anleitung in einfachen Worten, vor oder nach dem Kauf: was KADEX macht, wie die Teile zusammenhängen, welche Daten wir verwenden und was sie schützt. Wir sind ein kleines unabhängiges Team und beschreiben nur, was wirklich existiert. Wir machen keine Versprechen, die wir nicht halten können.",
    sections: [
      { h: "1. Was Sie kaufen können", p: [
        "KADEX Menu: eine digitale Speisekarte für Ihr Lokal, mit QR-Code für die Tische und einer Bestellung, die bereits fertig geschrieben im WhatsApp des Lokals ankommt.",
        "Firmendatenbanken: eine Tabelle mit Unternehmen (Name, Telefon, Website, Kategorie, Stadt, Adresse) aus öffentlichen Quellen wie Google Maps. Sie enthält keine E-Mail-Adressen und keine Steuernummern.",
        "ReplyAI und TurniFlow sind mit „Demnächst“ gekennzeichnet und noch nicht im Verkauf." ] },
      { h: "2. Wie die Teile zusammenhängen (KADEX Menu)", p: [
        "1) Sie senden uns ein Foto Ihrer Speisekarte und die wichtigsten Lokaldaten über Ihre persönliche Seite kadex.vip/c/<Ihr privater Code>. Sie können uns auch auf WhatsApp oder Telegram schreiben.",
        "2) Wir bereiten die Karte vor und zeigen Ihnen die Vorschau auf derselben Seite. Dort bestätigen Sie sie oder bitten um Änderungen.",
        "3) Sie bezahlen auf einer Stripe-Zahlungsseite. Nach Zahlungseingang veröffentlichen wir die Karte unter kadex.vip/m/<Name> und senden Ihnen den QR-Code, in der Regel innerhalb von 24 Stunden.",
        "4) Ihr Gast öffnet die Karte per QR-Code, wählt Gerichte und tippt auf die Bestell-Schaltfläche. Das Telefon öffnet WhatsApp mit der bereits an Ihre Nummer geschriebenen Bestellung. Die Bestellung geht vom Gast über WhatsApp an Sie: Sie läuft nicht über einen KADEX-Server und wir speichern sie nicht." ] },
      { h: "3. Welche Daten wir verwenden", p: [
        "Von Ihnen als Kunde: Name des Lokals, Adresse, Öffnungszeiten, WhatsApp-Nummer für Bestellungen, optional Instagram, Fotos der Speisekarte, Logo, Fotos des Lokals und Ihre Änderungswünsche. Wenn Sie uns kontaktieren, außerdem Name und Telefonnummer oder E-Mail.",
        "Zahlung: Sie zahlen auf der Seite von Stripe. Ihre Kartennummer erreicht KADEX nie. Wir erhalten nur die Bestätigung der Zahlung, den Betrag und die Kontaktdaten, die Stripe weitergibt (zum Beispiel Name und E-Mail).",
        "Von Website-Besuchern: keine Werbe- oder Tracking-Cookies. Wir nutzen cookiefreie Besuchsstatistiken (Vercel Web Analytics), die Seitenaufrufe zählen, ohne Personen zu identifizieren. Ihre gewählte Sprache wird in Ihrem eigenen Browser gespeichert.",
        "Von den Gästen eines Lokals: Die digitale Karte fragt sie nach keinen personenbezogenen Daten.",
        "Zu den Datenbanken: Die Unternehmen stammen aus öffentlichen Quellen. Einige sind Einzelunternehmer, ihre Daten können daher personenbezogene Daten im Sinne der DSGVO sein. Der Käufer ist für die rechtmäßige Nutzung verantwortlich, insbesondere für Marketing." ] },
      { h: "4. Wo die Daten liegen und wer sie sehen kann", p: [
        "Website und Servercode: Vercel (Hosting).",
        "Kundendaten und Anfragen: Upstash Redis, eine gehostete Datenbank.",
        "Hochgeladene Fotos und Dateien: Vercel Blob im privaten Modus. Die Dateien sind nicht öffentlich: Sie werden nur über Ihre persönliche Seite ausgeliefert, die Ihren privaten Code erfordert.",
        "Zahlungen: Stripe, ein unabhängiges Zahlungsunternehmen, das Kartendaten nach eigenen Sicherheitsstandards verarbeitet.",
        "Nachrichten: WhatsApp (Meta) und Telegram. Telegram nutzen wir intern, um Benachrichtigungen über neue Anfragen und Kundenaktionen zu erhalten.",
        "Menütext: Um eine fotografierte Karte zu lesen, können wir in unserem internen Werkzeug KI-Dienste einsetzen: OpenAI kann die Karte aus dem Foto erstellen und Claude (Anthropic) kann sie prüfen und korrigieren. Wir nutzen Ihre Dateien nicht für Werbeprofile und verkaufen keine Daten.",
        "Innerhalb von KADEX sieht die Daten nur der Gründer, der den Dienst betreibt. Derzeit haben keine Mitarbeiter oder Subunternehmer Zugriff.",
        "Die unter kadex.vip/m/<Name> veröffentlichte Karte ist von Natur aus öffentlich: Sie zeigt nur die Informationen, die Sie veröffentlichen wollten (Gerichte, Preise, Adresse, Zeiten, WhatsApp-Nummer)." ] },
      { h: "5. Wie es geschützt ist, ehrlich gesagt", p: [
        "Was wir tun: Alle Verbindungen nutzen HTTPS. Ihre persönliche Seite ist nur mit einem langen Zufallscode erreichbar (etwa 144 Bit Zufälligkeit, nicht zu erraten) und für Suchmaschinen verborgen. Dateien werden privat gespeichert. Die Formulare haben Anfragelimits und Spam-Schutz. Zugangsschlüssel liegen in den Hosting-Einstellungen, nicht im öffentlichen Code. Interne Benachrichtigungen gehen an einen privaten Telegram-Chat.",
        "Was wir nicht haben: KADEX selbst besitzt keine Sicherheitszertifizierung (etwa ISO 27001) und wurde nicht unabhängig geprüft. Der Schutz stützt sich auf unsere Anbieter (Vercel, Upstash, Stripe) und sorgfältige Einrichtung. Wer Ihren privaten Link hat, kann Ihre Seite öffnen, bitte geben Sie ihn nicht öffentlich weiter.",
        "Kein System ist vollkommen sicher. Erfahren wir, dass Ihre personenbezogenen Daten offengelegt wurden, informieren wir Sie und die Behörden, soweit das Gesetz es verlangt." ] },
      { h: "6. Wie lange wir sie speichern und Ihre Rechte", p: [
        "Anfragen und Korrespondenz werden bis zu 24 Monate nach dem letzten Kontakt aufbewahrt, sofern das Gesetz keine längere Frist verlangt. Sie können jederzeit Einsicht, Berichtigung, Export oder Löschung Ihrer Daten samt hochgeladener Dateien verlangen, per E-Mail an hello@kadex.vip. Eine gelöschte Karte geht offline.",
        "Einzelheiten finden Sie in unserer Datenschutzerklärung und den Nutzungsbedingungen." ] },
    ],
  },
  fr: {
    title: "Comment ça marche et comment nous protégeons vos données",
    updated: "Dernière mise à jour : 2 décembre 2026",
    intro: "Un guide en mots simples, avant ou après l'achat : ce que fait KADEX, comment les éléments s'articulent, quelles données nous utilisons et ce qui les protège. Nous sommes une petite équipe indépendante : nous ne décrivons que ce qui existe vraiment et ne faisons aucune promesse que nous ne pourrions pas tenir.",
    sections: [
      { h: "1. Ce que vous pouvez acheter", p: [
        "KADEX Menu : un menu numérique pour votre établissement, avec un QR code pour les tables et une commande qui arrive déjà rédigée sur le WhatsApp de l'établissement.",
        "Bases de données d'entreprises : un tableau d'entreprises (nom, téléphone, site, catégorie, ville, adresse) issues de sources publiques comme Google Maps. Elles ne contiennent ni adresses e-mail ni numéros fiscaux.",
        "ReplyAI et TurniFlow sont marqués « Bientôt » et ne sont pas encore en vente." ] },
      { h: "2. Comment les éléments s'articulent (KADEX Menu)", p: [
        "1) Vous nous envoyez une photo de votre carte et les informations de base de l'établissement via votre page personnelle kadex.vip/c/<votre code privé>. Vous pouvez aussi nous écrire sur WhatsApp ou Telegram.",
        "2) Nous préparons le menu et vous montrons l'aperçu sur la même page. Vous l'y approuvez ou demandez des modifications.",
        "3) Vous payez sur une page de paiement Stripe. Une fois le paiement reçu, nous publions le menu sur kadex.vip/m/<nom> et vous envoyons le QR code, en général sous 24 heures.",
        "4) Votre client ouvre le menu avec le QR code, choisit ses plats et appuie sur le bouton de commande. Le téléphone ouvre WhatsApp avec la commande déjà rédigée à votre numéro. La commande va du client à vous par WhatsApp : elle ne passe pas par un serveur KADEX et nous ne la conservons pas." ] },
      { h: "3. Quelles données nous utilisons", p: [
        "De votre part en tant que client : nom de l'établissement, adresse, horaires, numéro WhatsApp pour les commandes, Instagram (facultatif), photos du menu, logo, photos de l'établissement et les demandes de modification que vous écrivez. Si vous nous contactez, aussi votre nom et votre téléphone ou e-mail.",
        "Paiement : vous payez sur la page de Stripe. Le numéro de votre carte n'arrive jamais chez KADEX. Nous recevons seulement la confirmation du paiement, le montant et les coordonnées que Stripe transmet (par exemple nom et e-mail).",
        "Des visiteurs du site : aucun cookie publicitaire ou de suivi. Nous utilisons des statistiques de visite sans cookie (Vercel Web Analytics) qui comptent les pages vues sans identifier personne. La langue choisie est conservée dans votre propre navigateur.",
        "Des clients de l'établissement : le menu numérique ne leur demande aucune donnée personnelle.",
        "Pour les bases de données : les entreprises proviennent de sources publiques. Certaines sont des entrepreneurs individuels, leurs données peuvent donc être des données personnelles au sens du RGPD. L'acheteur est responsable d'un usage licite, notamment pour le marketing." ] },
      { h: "4. Où sont les données et qui peut les voir", p: [
        "Site et code serveur : Vercel (hébergement).",
        "Fiches clients et demandes : Upstash Redis, une base de données hébergée.",
        "Photos et fichiers envoyés : Vercel Blob en mode privé. Les fichiers ne sont pas publics : ils ne sont servis que par votre page personnelle, qui exige votre code privé.",
        "Paiements : Stripe, société de paiement indépendante qui traite les données de carte selon ses propres normes de sécurité.",
        "Messages : WhatsApp (Meta) et Telegram. Nous utilisons Telegram en interne pour recevoir des notifications sur les nouvelles demandes et les actions des clients.",
        "Texte du menu : pour lire une carte photographiée, nous pouvons utiliser des services d'IA dans notre outil interne : OpenAI peut créer le menu à partir de la photo et Claude (Anthropic) peut le vérifier et le corriger. Nous n'utilisons pas vos fichiers pour des profils publicitaires et ne vendons pas de données.",
        "Au sein de KADEX, seules les données du fondateur, qui exploite le service, y sont accessibles. Aucun employé ni sous-traitant n'y a accès aujourd'hui.",
        "Le menu publié sur kadex.vip/m/<nom> est public par conception : il montre uniquement les informations que vous avez choisi de publier (plats, prix, adresse, horaires, numéro WhatsApp)." ] },
      { h: "5. Comment c'est protégé, honnêtement", p: [
        "Ce que nous faisons : toutes les connexions utilisent HTTPS. Votre page personnelle n'est accessible qu'avec un long code aléatoire (environ 144 bits d'aléa, impossible à deviner) et elle est cachée des moteurs de recherche. Les fichiers sont stockés en privé. Les formulaires ont des limites de requêtes et une protection anti-spam. Les clés d'accès sont dans les réglages de l'hébergeur, pas dans le code public. Les notifications internes vont vers un chat Telegram privé.",
        "Ce que nous n'avons pas : KADEX ne détient aucune certification de sécurité propre (comme ISO 27001) et n'a pas fait l'objet d'un audit indépendant. La protection repose sur nos prestataires (Vercel, Upstash, Stripe) et sur une configuration soignée. Quiconque possède votre lien privé peut ouvrir votre page : ne le partagez pas publiquement.",
        "Aucun système n'est parfaitement sûr. Si nous apprenons que vos données personnelles ont été exposées, nous vous en informerons ainsi que les autorités lorsque la loi l'exige." ] },
      { h: "6. Durée de conservation et vos droits", p: [
        "Les demandes et la correspondance sont conservées jusqu'à 24 mois après le dernier contact, sauf obligation légale plus longue. Vous pouvez à tout moment demander à voir, corriger, exporter ou supprimer vos données, y compris les fichiers envoyés, en écrivant à hello@kadex.vip. Un menu supprimé passe hors ligne.",
        "Les détails figurent dans notre Politique de confidentialité et nos Conditions d'utilisation." ] },
    ],
  },
  es: {
    title: "Cómo funciona y cómo protegemos tus datos",
    updated: "Última actualización: 2 de diciembre de 2026",
    intro: "Una guía en palabras sencillas, antes o después de comprar: qué hace KADEX, cómo se conectan las piezas, qué datos usamos y qué los protege. Somos un equipo pequeño e independiente, así que describimos solo lo que existe de verdad y no prometemos nada que no podamos cumplir.",
    sections: [
      { h: "1. Qué puedes comprar", p: [
        "KADEX Menu: una carta digital para tu local, con código QR para las mesas y un pedido que llega ya escrito al WhatsApp del local.",
        "Bases de datos de empresas: una hoja con empresas (nombre, teléfono, web, categoría, ciudad, dirección) recogidas de fuentes públicas como Google Maps. No incluyen correos electrónicos ni números fiscales.",
        "ReplyAI y TurniFlow están marcados como «Próximamente» y aún no están a la venta." ] },
      { h: "2. Cómo se conectan las piezas (KADEX Menu)", p: [
        "1) Nos envías una foto de tu carta y los datos básicos del local desde tu página personal kadex.vip/c/<tu código privado>. También puedes escribirnos por WhatsApp o Telegram.",
        "2) Preparamos la carta y te mostramos la vista previa en la misma página. Allí la apruebas o pides cambios.",
        "3) Pagas en una página de pago de Stripe. Cuando llega el pago, publicamos la carta en kadex.vip/m/<nombre> y te enviamos el código QR, normalmente en 24 horas.",
        "4) Tu cliente abre la carta desde el código QR, elige platos y toca el botón de pedido. El teléfono abre WhatsApp con el pedido ya escrito a tu número. El pedido va del cliente a ti por WhatsApp: no pasa por un servidor de KADEX y no lo guardamos." ] },
      { h: "3. Qué datos usamos", p: [
        "De ti como cliente: nombre del local, dirección, horario, número de WhatsApp para pedidos, Instagram (opcional), fotos de la carta, logotipo, fotos del local y las peticiones de cambio que escribes. Si nos contactas, también tu nombre y teléfono o correo.",
        "Pago: pagas en la página de Stripe. El número de tu tarjeta nunca llega a KADEX. Solo recibimos la confirmación del pago, el importe y los datos de contacto que Stripe nos pasa (por ejemplo nombre y correo).",
        "De los visitantes del sitio: sin cookies publicitarias ni de seguimiento. Usamos estadísticas de visitas sin cookies (Vercel Web Analytics) que cuentan páginas vistas sin identificar a nadie. El idioma elegido se guarda en tu propio navegador.",
        "De los clientes del local: la carta digital no les pide ningún dato personal.",
        "Sobre las bases de datos: las empresas proceden de fuentes públicas. Algunas son autónomos, por lo que sus datos pueden ser datos personales según el RGPD. El comprador es responsable de un uso lícito, en particular para marketing." ] },
      { h: "4. Dónde están los datos y quién puede verlos", p: [
        "Sitio web y código del servidor: Vercel (alojamiento).",
        "Fichas de clientes y solicitudes: Upstash Redis, una base de datos alojada.",
        "Fotos y archivos subidos: Vercel Blob en modo privado. Los archivos no son públicos: solo se sirven a través de tu página personal, que requiere tu código privado.",
        "Pagos: Stripe, una empresa de pagos independiente que trata los datos de tarjeta con sus propios estándares de seguridad.",
        "Mensajes: WhatsApp (Meta) y Telegram. Usamos Telegram internamente para recibir avisos de nuevas solicitudes y acciones de clientes.",
        "Texto de la carta: para leer una carta fotografiada podemos usar servicios de IA en nuestra herramienta interna: OpenAI puede crear la carta a partir de la foto y Claude (Anthropic) puede revisarla y corregirla. No usamos tus archivos para perfiles publicitarios ni vendemos datos.",
        "Dentro de KADEX los datos solo los ve el fundador, que gestiona el servicio. Hoy no hay empleados ni subcontratistas con acceso.",
        "La carta publicada en kadex.vip/m/<nombre> es pública por diseño: muestra solo la información que elegiste publicar (platos, precios, dirección, horario, número de WhatsApp)." ] },
      { h: "5. Cómo está protegido, con sinceridad", p: [
        "Lo que hacemos: todas las conexiones usan HTTPS. Tu página personal solo se abre con un código largo y aleatorio (unos 144 bits de aleatoriedad, imposible de adivinar) y está oculta a los buscadores. Los archivos se guardan en privado. Los formularios tienen límites de solicitudes y protección contra spam. Las claves de acceso están en los ajustes del alojamiento, no en código público. Los avisos internos van a un chat privado de Telegram.",
        "Lo que no tenemos: KADEX no posee certificaciones de seguridad propias (como ISO 27001) ni ha pasado una auditoría independiente. La protección se apoya en nuestros proveedores (Vercel, Upstash, Stripe) y en una configuración cuidadosa. Quien tenga tu enlace privado puede abrir tu página, así que no lo compartas públicamente.",
        "Ningún sistema es perfectamente seguro. Si descubrimos que tus datos personales han quedado expuestos, te lo diremos a ti y a las autoridades cuando la ley lo exija." ] },
      { h: "6. Cuánto tiempo los guardamos y tus derechos", p: [
        "Las solicitudes y la correspondencia se conservan hasta 24 meses después del último contacto, salvo que la ley exija más. Puedes pedirnos en cualquier momento ver, corregir, exportar o borrar tus datos, incluidos los archivos subidos, escribiendo a hello@kadex.vip. Una carta borrada deja de estar en línea.",
        "Los detalles están en nuestra Política de privacidad y en las Condiciones del servicio." ] },
    ],
  },
  pt: {
    title: "Como funciona e como protegemos os seus dados",
    updated: "Última atualização: 2 de dezembro de 2026",
    intro: "Um guia em linguagem simples, antes ou depois da compra: o que a KADEX faz, como as peças se ligam, que dados usamos e o que os protege. Somos uma pequena equipa independente, por isso descrevemos apenas o que existe de facto e não prometemos o que não podemos cumprir.",
    sections: [
      { h: "1. O que pode comprar", p: [
        "KADEX Menu: um menu digital para o seu estabelecimento, com código QR para as mesas e um pedido que chega já escrito ao WhatsApp do estabelecimento.",
        "Bases de dados de empresas: uma folha com empresas (nome, telefone, site, categoria, cidade, morada) recolhidas de fontes públicas como o Google Maps. Não contêm e-mails nem números fiscais.",
        "ReplyAI e TurniFlow estão marcados como «Brevemente» e ainda não estão à venda." ] },
      { h: "2. Como as peças se ligam (KADEX Menu)", p: [
        "1) Envia-nos uma foto do seu menu e os dados básicos do estabelecimento pela sua página pessoal kadex.vip/c/<o seu código privado>. Também pode escrever-nos no WhatsApp ou Telegram.",
        "2) Preparamos o menu e mostramos a pré-visualização na mesma página. Aí aprova-o ou pede alterações.",
        "3) Paga numa página de pagamento da Stripe. Depois de o pagamento chegar, publicamos o menu em kadex.vip/m/<nome> e enviamos o código QR, normalmente em 24 horas.",
        "4) O seu cliente abre o menu pelo código QR, escolhe pratos e toca no botão de pedido. O telemóvel abre o WhatsApp com o pedido já escrito para o seu número. O pedido vai do cliente até si pelo WhatsApp: não passa por um servidor da KADEX e não o guardamos." ] },
      { h: "3. Que dados usamos", p: [
        "De si, como cliente: nome do estabelecimento, morada, horário, número de WhatsApp para pedidos, Instagram (opcional), fotos do menu, logótipo, fotos do estabelecimento e os pedidos de alteração que escreve. Se nos contactar, também o nome e o telefone ou e-mail.",
        "Pagamento: paga na página da Stripe. O número do seu cartão nunca chega à KADEX. Recebemos apenas a confirmação do pagamento, o valor e os dados de contacto que a Stripe transmite (por exemplo nome e e-mail).",
        "Dos visitantes do site: sem cookies publicitários ou de rastreamento. Usamos estatísticas de visitas sem cookies (Vercel Web Analytics) que contam visualizações sem identificar ninguém. O idioma escolhido fica guardado no seu próprio navegador.",
        "Dos clientes do estabelecimento: o menu digital não lhes pede nenhum dado pessoal.",
        "Quanto às bases de dados: as empresas vêm de fontes públicas. Algumas são empresários em nome individual, pelo que os seus dados podem ser dados pessoais nos termos do RGPD. O comprador é responsável pela utilização lícita, em particular para marketing." ] },
      { h: "4. Onde estão os dados e quem os pode ver", p: [
        "Site e código do servidor: Vercel (alojamento).",
        "Fichas de clientes e pedidos: Upstash Redis, uma base de dados alojada.",
        "Fotos e ficheiros enviados: Vercel Blob em modo privado. Os ficheiros não são públicos: só são servidos pela sua página pessoal, que exige o seu código privado.",
        "Pagamentos: Stripe, uma empresa de pagamentos independente que trata os dados dos cartões com as suas próprias normas de segurança.",
        "Mensagens: WhatsApp (Meta) e Telegram. Usamos o Telegram internamente para receber avisos de novos pedidos e ações de clientes.",
        "Texto do menu: para ler um menu fotografado, podemos usar serviços de IA na nossa ferramenta interna: a OpenAI pode criar o menu a partir da foto e o Claude (Anthropic) pode verificá-lo e corrigi-lo. Não usamos os seus ficheiros para perfis publicitários e não vendemos dados.",
        "Dentro da KADEX, os dados são vistos apenas pelo fundador, que gere o serviço. Hoje não há funcionários nem subcontratados com acesso.",
        "O menu publicado em kadex.vip/m/<nome> é público por conceção: mostra apenas a informação que escolheu publicar (pratos, preços, morada, horário, número de WhatsApp)." ] },
      { h: "5. Como está protegido, com franqueza", p: [
        "O que fazemos: todas as ligações usam HTTPS. A sua página pessoal só abre com um código longo e aleatório (cerca de 144 bits de aleatoriedade, impossível de adivinhar) e está oculta dos motores de pesquisa. Os ficheiros são guardados em privado. Os formulários têm limites de pedidos e proteção contra spam. As chaves de acesso estão nas definições do alojamento, não no código público. Os avisos internos vão para um chat privado do Telegram.",
        "O que não temos: a KADEX não possui certificações de segurança próprias (como a ISO 27001) nem foi alvo de auditoria independente. A proteção assenta nos nossos fornecedores (Vercel, Upstash, Stripe) e numa configuração cuidadosa. Quem tiver o seu link privado pode abrir a sua página, por isso não o partilhe publicamente.",
        "Nenhum sistema é perfeitamente seguro. Se soubermos que os seus dados pessoais foram expostos, informaremos a si e às autoridades quando a lei o exigir." ] },
      { h: "6. Por quanto tempo os guardamos e os seus direitos", p: [
        "Os pedidos e a correspondência são guardados até 24 meses após o último contacto, salvo se a lei exigir mais. Pode pedir-nos a qualquer momento para ver, corrigir, exportar ou apagar os seus dados, incluindo os ficheiros enviados, escrevendo para hello@kadex.vip. Um menu apagado fica offline.",
        "Os detalhes estão na nossa Política de Privacidade e nos Termos de Serviço." ] },
    ],
  },
  nl: {
    title: "Hoe het werkt en hoe we je gegevens beschermen",
    updated: "Laatst bijgewerkt: 2 december 2026",
    intro: "Een uitleg in gewone taal, voor of na de aankoop: wat KADEX doet, hoe de onderdelen samenhangen, welke gegevens we gebruiken en wat ze beschermt. We zijn een klein, onafhankelijk team, dus we beschrijven alleen wat echt bestaat en beloven niets wat we niet kunnen waarmaken.",
    sections: [
      { h: "1. Wat je kunt kopen", p: [
        "KADEX Menu: een digitaal menu voor je zaak, met een QR-code voor de tafels en een bestelling die al uitgeschreven op het WhatsApp van de zaak binnenkomt.",
        "Bedrijvendatabases: een spreadsheet met bedrijven (naam, telefoon, website, categorie, stad, adres) uit openbare bronnen zoals Google Maps. Ze bevatten geen e-mailadressen en geen belastingnummers.",
        "ReplyAI en TurniFlow staan als „Binnenkort” aangeduid en zijn nog niet te koop." ] },
      { h: "2. Hoe de onderdelen samenhangen (KADEX Menu)", p: [
        "1) Je stuurt ons een foto van je menu en de basisgegevens van je zaak via je persoonlijke pagina kadex.vip/c/<jouw privécode>. Je kunt ons ook op WhatsApp of Telegram schrijven.",
        "2) Wij maken het menu en tonen je het voorbeeld op dezelfde pagina. Daar keur je het goed of vraag je wijzigingen.",
        "3) Je betaalt op een Stripe-betaalpagina. Zodra de betaling binnen is, publiceren we het menu op kadex.vip/m/<naam> en sturen we je de QR-code, meestal binnen 24 uur.",
        "4) Je gast opent het menu via de QR-code, kiest gerechten en tikt op de bestelknop. De telefoon opent WhatsApp met de bestelling al aan jouw nummer geschreven. De bestelling gaat via WhatsApp van de gast naar jou: ze loopt niet via een KADEX-server en we bewaren haar niet." ] },
      { h: "3. Welke gegevens we gebruiken", p: [
        "Van jou als klant: naam van de zaak, adres, openingstijden, WhatsApp-nummer voor bestellingen, optioneel Instagram, foto's van het menu, logo, foto's van de zaak en de wijzigingsverzoeken die je schrijft. Als je contact opneemt ook je naam en telefoonnummer of e-mail.",
        "Betaling: je betaalt op de pagina van Stripe. Je kaartnummer komt nooit bij KADEX terecht. We ontvangen alleen de bevestiging van de betaling, het bedrag en de contactgegevens die Stripe doorgeeft (bijvoorbeeld naam en e-mail).",
        "Van websitebezoekers: geen advertentie- of trackingcookies. We gebruiken cookievrije bezoekstatistieken (Vercel Web Analytics) die paginaweergaven tellen zonder iemand te identificeren. Je gekozen taal wordt in je eigen browser bewaard.",
        "Van de gasten van een zaak: het digitale menu vraagt hun geen persoonsgegevens.",
        "Voor de databases: de bedrijven komen uit openbare bronnen. Sommige zijn eenmanszaken, dus hun gegevens kunnen persoonsgegevens zijn volgens de AVG. De koper is verantwoordelijk voor rechtmatig gebruik, met name voor marketing." ] },
      { h: "4. Waar de gegevens staan en wie ze kan zien", p: [
        "Website en servercode: Vercel (hosting).",
        "Klantgegevens en verzoeken: Upstash Redis, een gehoste database.",
        "Geüploade foto's en bestanden: Vercel Blob in privémodus. De bestanden zijn niet openbaar: ze worden alleen geleverd via je persoonlijke pagina, waarvoor je privécode nodig is.",
        "Betalingen: Stripe, een onafhankelijk betaalbedrijf dat kaartgegevens verwerkt volgens zijn eigen beveiligingsnormen.",
        "Berichten: WhatsApp (Meta) en Telegram. Telegram gebruiken we intern om meldingen over nieuwe verzoeken en acties van klanten te ontvangen.",
        "Menutekst: om een gefotografeerd menu te lezen kunnen we in ons interne hulpmiddel AI-diensten gebruiken: OpenAI kan het menu uit de foto maken en Claude (Anthropic) kan het controleren en corrigeren. We gebruiken je bestanden niet voor advertentieprofielen en verkopen geen gegevens.",
        "Binnen KADEX ziet alleen de oprichter, die de dienst runt, de gegevens. Er zijn nu geen medewerkers of onderaannemers met toegang.",
        "Het menu op kadex.vip/m/<naam> is bewust openbaar: het toont alleen de informatie die jij wilde publiceren (gerechten, prijzen, adres, tijden, WhatsApp-nummer)." ] },
      { h: "5. Hoe het beschermd is, eerlijk gezegd", p: [
        "Wat we doen: alle verbindingen gebruiken HTTPS. Je persoonlijke pagina is alleen bereikbaar met een lange willekeurige code (ongeveer 144 bits willekeur, niet te raden) en is verborgen voor zoekmachines. Bestanden worden privé opgeslagen. De formulieren hebben verzoeklimieten en spambeveiliging. Toegangssleutels staan in de hostinginstellingen, niet in openbare code. Interne meldingen gaan naar een privé Telegram-chat.",
        "Wat we niet hebben: KADEX zelf heeft geen beveiligingscertificering (zoals ISO 27001) en is niet onafhankelijk geaudit. De bescherming steunt op onze leveranciers (Vercel, Upstash, Stripe) en een zorgvuldige inrichting. Wie je privélink heeft, kan je pagina openen, deel hem dus niet openbaar.",
        "Geen enkel systeem is volledig veilig. Als we merken dat je persoonsgegevens zijn blootgesteld, laten we het jou en de autoriteiten weten waar de wet dat vereist." ] },
      { h: "6. Hoe lang we ze bewaren en je rechten", p: [
        "Verzoeken en correspondentie worden tot 24 maanden na het laatste contact bewaard, tenzij de wet langer vereist. Je kunt ons altijd vragen je gegevens, inclusief geüploade bestanden, in te zien, te corrigeren, te exporteren of te verwijderen via hello@kadex.vip. Een verwijderd menu gaat offline.",
        "De details staan in ons Privacybeleid en onze Servicevoorwaarden." ] },
    ],
  },
  zh: {
    title: "运作方式以及我们如何保护您的数据",
    updated: "最后更新：2026年12月2日",
    intro: "购买前后都适用的通俗指南：KADEX 做什么、各部分如何衔接、我们使用哪些数据以及如何保护。我们是一个小型独立团队，只介绍真实存在的内容，不做无法兑现的承诺。",
    sections: [
      { h: "1. 您可以购买什么", p: [
        "KADEX Menu：为您的店铺制作的电子菜单，附带用于餐桌的二维码，订单会以写好的形式直接发到店铺的 WhatsApp。",
        "企业数据库：从 Google Maps 等公开来源收集的企业表格（名称、电话、网站、类别、城市、地址）。不含电子邮箱和税号。",
        "ReplyAI 和 TurniFlow 标注为“即将推出”，尚未销售。" ] },
      { h: "2. 各部分如何衔接（KADEX Menu）", p: [
        "1) 您通过个人页面 kadex.vip/c/<您的私密代码> 把菜单照片和店铺基本信息发给我们。也可以通过 WhatsApp 或 Telegram 联系我们。",
        "2) 我们制作菜单，并在同一页面向您展示预览。您在那里确认或提出修改。",
        "3) 您在 Stripe 支付页面付款。收到款项后，我们把菜单发布到 kadex.vip/m/<名称>，并把二维码发给您，通常在 24 小时内。",
        "4) 您的顾客扫描二维码打开菜单，选择菜品并点击下单按钮。手机会打开 WhatsApp，订单已写好并发往您的号码。订单经 WhatsApp 从顾客直接发给您：不经过 KADEX 的服务器，我们也不保存。" ] },
      { h: "3. 我们使用哪些数据", p: [
        "来自您（客户）：店铺名称、地址、营业时间、用于接收订单的 WhatsApp 号码、可选的 Instagram、菜单照片、标志、店铺照片，以及您提出的修改请求。如果您联系我们，还包括姓名以及电话或邮箱。",
        "付款：您在 Stripe 自己的页面付款。您的银行卡号不会到达 KADEX。我们只收到付款成功的确认、金额，以及 Stripe 传递的联系信息（例如姓名和邮箱）。",
        "来自网站访客：没有广告或跟踪类 Cookie。我们使用无 Cookie 的访问统计（Vercel Web Analytics），只统计页面浏览量，不识别个人。您选择的语言保存在您自己的浏览器中。",
        "来自店铺的顾客：电子菜单不向他们索取任何个人数据。",
        "关于数据库：企业来自公开来源。其中一些是个体经营者，因此其数据可能属于 GDPR 下的个人数据。买方须对合法使用负责，尤其是用于营销时。" ] },
      { h: "4. 数据存放在哪里，谁能看到", p: [
        "网站和服务器代码：Vercel（托管）。",
        "客户记录和请求：Upstash Redis（托管数据库）。",
        "上传的照片和文件：Vercel Blob 私有模式。文件不公开，只能通过您的个人页面获取，而该页面需要您的私密代码。",
        "支付：Stripe，独立的支付公司，按其自身的安全标准处理银行卡数据。",
        "消息：WhatsApp（Meta）和 Telegram。我们在内部使用 Telegram，接收新请求和客户操作的通知。",
        "菜单文字：为了读取拍照的菜单，我们可能在内部工具中使用 AI 服务：OpenAI 可能根据照片生成菜单，Claude（Anthropic）可能进行检查和修正。我们不会用您的文件建立广告画像，也不出售数据。",
        "在 KADEX 内部，只有负责运营服务的创始人能看到数据。目前没有员工或分包商可以访问。",
        "发布在 kadex.vip/m/<名称> 的菜单按设计是公开的：只显示您选择公开的信息（菜品、价格、地址、营业时间、WhatsApp 号码）。" ] },
      { h: "5. 如何保护，如实说明", p: [
        "我们做的：所有连接均使用 HTTPS。您的个人页面只能通过一个很长的随机代码访问（约 144 位随机性，无法猜测），并对搜索引擎隐藏。文件以私有方式存储。表单有请求频率限制和垃圾信息防护。访问密钥保存在托管设置中，而不是公开代码里。内部通知发送到私人 Telegram 聊天。",
        "我们没有的：KADEX 本身没有安全认证（如 ISO 27001），也未经过独立审计。保护依赖于我们的供应商（Vercel、Upstash、Stripe）和谨慎的配置。任何拥有您私密链接的人都能打开您的页面，请不要公开分享。",
        "没有任何系统是绝对安全的。如果我们发现您的个人数据被泄露，我们会通知您，并在法律要求时通知监管机构。" ] },
      { h: "6. 保存多久以及您的权利", p: [
        "请求和往来信息在最后一次联系后最多保存 24 个月，法律要求更长的除外。您可以随时发邮件至 hello@kadex.vip，要求查看、更正、导出或删除您的数据，包括上传的文件。被删除的菜单将下线。",
        "详情见我们的隐私政策和服务条款。" ] },
    ],
  },
  ja: {
    title: "仕組みと、お客様のデータの保護について",
    updated: "最終更新：2026年12月2日",
    intro: "ご購入の前後にお読みいただける、やさしい説明です。KADEX が何をするのか、各部分がどうつながるのか、どんなデータを使い、何で守られているのかを説明します。私たちは小さな独立したチームですので、実際にあることだけを書き、守れない約束はしません。",
    sections: [
      { h: "1. ご購入いただけるもの", p: [
        "KADEX Menu：お店のデジタルメニュー。テーブル用の QR コードと、書き込み済みの状態でお店の WhatsApp に届く注文が付きます。",
        "企業データベース：Google マップなどの公開情報から集めた企業一覧（名称、電話、ウェブサイト、カテゴリ、都市、住所）。メールアドレスや納税番号は含みません。",
        "ReplyAI と TurniFlow は「近日公開」で、まだ販売していません。" ] },
      { h: "2. 各部分のつながり（KADEX Menu）", p: [
        "1) 専用ページ kadex.vip/c/<あなたの非公開コード> から、メニューの写真とお店の基本情報を送っていただきます。WhatsApp や Telegram でご連絡いただくこともできます。",
        "2) 私たちがメニューを作成し、同じページにプレビューを表示します。そこで承認するか、修正を依頼します。",
        "3) Stripe の決済ページでお支払いいただきます。入金を確認後、kadex.vip/m/<名前> にメニューを公開し、QR コードをお送りします。通常は 24 時間以内です。",
        "4) お客様が QR コードからメニューを開き、料理を選んで注文ボタンを押します。スマートフォンで WhatsApp が開き、あなたの番号宛ての注文文がすでに書かれています。注文は WhatsApp を通じてお客様からあなたへ直接届きます。KADEX のサーバーは経由せず、私たちは保存しません。" ] },
      { h: "3. 使用するデータ", p: [
        "お客様（ご契約者）から：店名、住所、営業時間、注文用の WhatsApp 番号、任意で Instagram、メニュー写真、ロゴ、店内の写真、書いていただいた修正依頼。ご連絡の際は、お名前と電話番号またはメールアドレスも。",
        "お支払い：Stripe 自身のページでお支払いいただきます。カード番号が KADEX に届くことはありません。受け取るのは、支払い完了の確認、金額、Stripe が渡す連絡先（例：お名前とメール）のみです。",
        "サイト訪問者から：広告用・追跡用の Cookie は使いません。Cookie を使わないアクセス統計（Vercel Web Analytics）で、個人を特定せずにページの閲覧数だけを数えます。選択した言語はお使いのブラウザに保存されます。",
        "店のお客様から：デジタルメニューは個人データを一切求めません。",
        "データベースについて：企業は公開情報から収集しています。個人事業主も含まれるため、そのデータは GDPR 上の個人データに当たる場合があります。適法な利用、特にマーケティングでの利用の責任は購入者にあります。" ] },
      { h: "4. データの保管場所と閲覧できる人", p: [
        "ウェブサイトとサーバーコード：Vercel（ホスティング）。",
        "顧客情報と依頼：Upstash Redis（ホスト型データベース）。",
        "アップロードされた写真とファイル：Vercel Blob の非公開モード。ファイルは公開されず、非公開コードが必要なあなた専用ページ経由でのみ配信されます。",
        "決済：Stripe。独立した決済会社で、カード情報は同社自身のセキュリティ基準で処理されます。",
        "メッセージ：WhatsApp（Meta）と Telegram。Telegram は社内で、新しい依頼や顧客の操作の通知を受け取るために使います。",
        "メニューの文字：撮影したメニューを読み取るため、社内ツールで AI サービスを使うことがあります。OpenAI が写真からメニューを作成し、Claude（Anthropic）が確認・修正する場合があります。お客様のファイルを広告プロファイルに使うことはなく、データを販売することもありません。",
        "KADEX 内でデータを見られるのは、サービスを運営する創業者のみです。現在、アクセス権を持つ従業員や委託先はいません。",
        "kadex.vip/m/<名前> に公開されたメニューは、仕組み上公開されます。公開すると決めた情報（料理、価格、住所、営業時間、WhatsApp 番号）だけが表示されます。" ] },
      { h: "5. 保護の方法（正直にお伝えします）", p: [
        "行っていること：すべての通信は HTTPS です。あなた専用ページは長いランダムなコード（約 144 ビットのランダム性で推測不能）でのみ開け、検索エンジンからは非表示です。ファイルは非公開で保存しています。フォームにはリクエスト制限とスパム対策があります。アクセスキーは公開コードではなくホスティングの設定に保管しています。社内通知は非公開の Telegram チャットに届きます。",
        "ないもの：KADEX 自体は、ISO 27001 などのセキュリティ認証を取得しておらず、第三者の監査も受けていません。保護は、委託先（Vercel、Upstash、Stripe）と丁寧な設定に支えられています。非公開リンクを持つ人は誰でもあなたのページを開けるため、公に共有しないでください。",
        "完全に安全なシステムはありません。お客様の個人データが漏えいしたと分かった場合は、お客様に連絡し、法律で求められる場合は当局にも報告します。" ] },
      { h: "6. 保存期間とお客様の権利", p: [
        "依頼ややり取りは、最後の連絡から最長 24 か月保存します。法律でより長い保存が求められる場合を除きます。hello@kadex.vip までご連絡いただければ、アップロードしたファイルを含むデータの閲覧、訂正、エクスポート、削除をいつでも依頼できます。削除したメニューはオフラインになります。",
        "詳細はプライバシーポリシーと利用規約をご覧ください。" ] },
    ],
  },
  ar: {
    title: "كيف يعمل الأمر وكيف نحمي بياناتك",
    updated: "آخر تحديث: 2 ديسمبر 2026",
    intro: "دليل بلغة بسيطة، قبل الشراء أو بعده: ماذا تفعل KADEX، وكيف ترتبط الأجزاء، وما البيانات التي نستخدمها، وما الذي يحميها. نحن فريق صغير مستقل، لذلك نصف فقط ما هو موجود فعلاً ولا نعد بما لا نستطيع الوفاء به.",
    sections: [
      { h: "1. ما الذي يمكنك شراؤه", p: [
        "KADEX Menu: قائمة طعام رقمية لمحلك، مع رمز QR للطاولات وطلب يصل مكتوباً مسبقاً إلى واتساب المحل.",
        "قواعد بيانات الشركات: جدول بشركات (الاسم، الهاتف، الموقع، الفئة، المدينة، العنوان) جُمعت من مصادر عامة مثل خرائط Google. لا تحتوي على عناوين بريد إلكتروني ولا أرقام ضريبية.",
        "ReplyAI وTurniFlow معلَّمان بعبارة «قريباً» وليسا للبيع بعد." ] },
      { h: "2. كيف ترتبط الأجزاء (KADEX Menu)", p: [
        "1) ترسل لنا صورة قائمتك والبيانات الأساسية للمحل عبر صفحتك الشخصية kadex.vip/c/<رمزك الخاص>. ويمكنك أيضاً مراسلتنا على واتساب أو تيليجرام.",
        "2) نُعدّ القائمة ونعرض لك المعاينة في الصفحة نفسها. هناك توافق عليها أو تطلب تعديلات.",
        "3) تدفع في صفحة دفع Stripe. بعد وصول الدفعة ننشر القائمة على kadex.vip/m/<الاسم> ونرسل لك رمز QR، عادةً خلال 24 ساعة.",
        "4) يفتح زبونك القائمة من رمز QR، ويختار الأطباق، ويضغط زر الطلب. يفتح الهاتف واتساب والطلب مكتوب مسبقاً إلى رقمك. يصلك الطلب من الزبون عبر واتساب: لا يمر عبر خادم KADEX ولا نحتفظ به." ] },
      { h: "3. ما البيانات التي نستخدمها", p: [
        "منك كعميل: اسم المحل، العنوان، ساعات العمل، رقم واتساب للطلبات، إنستغرام (اختياري)، صور القائمة، الشعار، صور المحل، وطلبات التعديل التي تكتبها. وإذا تواصلت معنا فكذلك اسمك ورقم هاتفك أو بريدك الإلكتروني.",
        "الدفع: تدفع في صفحة Stripe نفسها. رقم بطاقتك لا يصل أبداً إلى KADEX. نستلم فقط تأكيد نجاح الدفع والمبلغ وبيانات الاتصال التي تمررها Stripe (مثل الاسم والبريد الإلكتروني).",
        "من زوار الموقع: لا ملفات تعريف ارتباط إعلانية أو للتتبع. نستخدم إحصاءات زيارات بلا ملفات تعريف ارتباط (Vercel Web Analytics) تعدّ مشاهدات الصفحات دون تحديد هوية أحد. اللغة التي تختارها تُحفظ في متصفحك أنت.",
        "من زبائن المحل: القائمة الرقمية لا تطلب منهم أي بيانات شخصية.",
        "بخصوص قواعد البيانات: الشركات مأخوذة من مصادر عامة. بعضها أعمال فردية، لذا قد تكون بياناتها بيانات شخصية بموجب اللائحة الأوروبية GDPR. المشتري مسؤول عن الاستخدام المشروع، خصوصاً في التسويق." ] },
      { h: "4. أين تُحفظ البيانات ومن يستطيع رؤيتها", p: [
        "الموقع وكود الخادم: Vercel (الاستضافة).",
        "سجلات العملاء والطلبات: Upstash Redis، قاعدة بيانات مستضافة.",
        "الصور والملفات المرفوعة: Vercel Blob في الوضع الخاص. الملفات ليست عامة: تُقدَّم فقط عبر صفحتك الشخصية التي تتطلب رمزك الخاص.",
        "المدفوعات: Stripe، شركة مدفوعات مستقلة تعالج بيانات البطاقات وفق معايير الأمان الخاصة بها.",
        "الرسائل: واتساب (Meta) وتيليجرام. نستخدم تيليجرام داخلياً لاستقبال إشعارات الطلبات الجديدة وإجراءات العملاء.",
        "نص القائمة: لقراءة قائمة مصوّرة قد نستخدم خدمات ذكاء اصطناعي في أداتنا الداخلية: قد تُنشئ OpenAI القائمة من الصورة، وقد يراجعها Claude (من Anthropic) ويصححها. لا نستخدم ملفاتك لبناء ملفات إعلانية ولا نبيع البيانات.",
        "داخل KADEX يرى البيانات المؤسس فقط، وهو من يدير الخدمة. لا يوجد اليوم موظفون أو متعاقدون لديهم صلاحية الوصول.",
        "القائمة المنشورة على kadex.vip/m/<الاسم> عامة بحكم تصميمها: تعرض فقط المعلومات التي اخترت نشرها (الأطباق، الأسعار، العنوان، الساعات، رقم واتساب)." ] },
      { h: "5. كيف تُحمى، بصراحة", p: [
        "ما نفعله: تستخدم جميع الاتصالات HTTPS. صفحتك الشخصية لا تُفتح إلا برمز عشوائي طويل (نحو 144 بتاً من العشوائية، يستحيل تخمينه) وهي مخفية عن محركات البحث. تُحفظ الملفات بشكل خاص. للنماذج حدود للطلبات وحماية من الرسائل المزعجة. مفاتيح الوصول محفوظة في إعدادات الاستضافة وليس في كود عام. تذهب الإشعارات الداخلية إلى محادثة تيليجرام خاصة.",
        "ما لا نملكه: لا تحمل KADEX نفسها أي شهادة أمنية (مثل ISO 27001) ولم تخضع لتدقيق مستقل. تعتمد الحماية على مزوّدينا (Vercel وUpstash وStripe) وعلى إعداد دقيق. من يملك رابطك الخاص يستطيع فتح صفحتك، لذا لا تشاركه علناً.",
        "لا يوجد نظام آمن تماماً. إذا علمنا أن بياناتك الشخصية انكشفت فسنخبرك ونخبر الجهات المختصة حيث يشترط القانون ذلك." ] },
      { h: "6. مدة الاحتفاظ وحقوقك", p: [
        "تُحفظ الطلبات والمراسلات حتى 24 شهراً بعد آخر تواصل، ما لم يشترط القانون مدة أطول. يمكنك في أي وقت أن تطلب الاطلاع على بياناتك أو تصحيحها أو تصديرها أو حذفها، بما فيها الملفات المرفوعة، بالكتابة إلى hello@kadex.vip. القائمة المحذوفة تتوقف عن الظهور.",
        "التفاصيل في سياسة الخصوصية وشروط الخدمة." ] },
    ],
  },
};
