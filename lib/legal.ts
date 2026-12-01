// Юридичні тексти (чернетка без участі юриста). Мови без власної версії показують англійську.
export type LegalDoc = { title: string; updated: string; sections: { h: string; p: string }[] };
export const legal: Record<"privacy" | "terms", Record<string, LegalDoc>> = {
  privacy: {
    en: {
      title: "Privacy Policy",
      updated: "Last updated: 30 November 2026",
      sections: [
        { h: "1. Who we are", p: "KADEX is a small independent brand offering digital tools for small businesses. For any privacy question write to hello@kadex.vip." },
        { h: "2. What data we collect", p: "Only what you send us: when you request a menu or write to us, your name, phone number or email, the name of your business and your message. We do not collect payment card data on this site. The site does not use advertising or tracking cookies. Your chosen language is saved in your browser (local storage) so the site remembers it. If cookie-free visit statistics are enabled, they count page views without identifying you." },
        { h: "3. Why we use it and on what basis", p: "To answer your request and prepare an offer (steps taken at your request before a contract), and to keep a record of our correspondence (our legitimate interest)." },
        { h: "4. Who can see it", p: "Our hosting and storage providers process data on our behalf: Vercel (hosting) and Upstash (storage for requests). We do not sell your data and do not share it for advertising. A digital menu we make for a client shows only the business information that the client gives us." },
        { h: "5. How long we keep it", p: "Requests and correspondence are kept for up to 24 months after the last contact, unless the law requires a longer period. You can ask for earlier deletion." },
        { h: "6. Your rights", p: "Under the GDPR you may ask for access, correction, deletion, restriction or portability of your data and may object to its use, by writing to hello@kadex.vip. You may also complain to your data protection authority (in Italy: Garante per la protezione dei dati personali)." },
        { h: "7. Changes", p: "We may update this policy. The date at the top shows the latest version." },
      ],
    },
    uk: {
      title: "Політика конфіденційності",
      updated: "Оновлено: 30 листопада 2026",
      sections: [
        { h: "1. Хто ми", p: "KADEX — невеликий незалежний бренд, що пропонує цифрові інструменти для малого бізнесу. З будь-яких питань щодо даних пишіть на hello@kadex.vip." },
        { h: "2. Які дані ми збираємо", p: "Лише ті, що ви надсилаєте самі: коли ви замовляєте меню або пишете нам, це імʼя, телефон чи email, назва вашого закладу й повідомлення. Дані банківських карток на цьому сайті ми не збираємо. Сайт не використовує рекламних чи відстежувальних cookies. Обрана вами мова зберігається у вашому браузері (local storage), щоб сайт її памʼятав. Якщо ввімкнена статистика візитів без cookies, вона лише рахує перегляди сторінок і вас не ідентифікує." },
        { h: "3. Навіщо й на якій підставі", p: "Щоб відповісти на ваш запит і підготувати пропозицію (дії на ваше прохання до укладення договору) та вести облік листування (наш законний інтерес)." },
        { h: "4. Хто має до них доступ", p: "Наші постачальники хостингу й сховища обробляють дані за нашим дорученням: Vercel (хостинг) і Upstash (сховище для заявок). Ми не продаємо ваші дані й не передаємо їх для реклами. Онлайн-меню, яке ми робимо для клієнта, показує лише інформацію про заклад, яку нам надав клієнт." },
        { h: "5. Як довго зберігаємо", p: "Заявки й листування зберігаються до 24 місяців після останнього контакту, якщо закон не вимагає довше. Ви можете попросити видалити їх раніше." },
        { h: "6. Ваші права", p: "Згідно з GDPR ви можете вимагати доступ до своїх даних, їх виправлення, видалення, обмеження чи перенесення та заперечувати проти їх використання, написавши на hello@kadex.vip. Також ви можете поскаржитися до органу із захисту даних вашої країни (в Італії: Garante per la protezione dei dati personali)." },
        { h: "7. Зміни", p: "Ми можемо оновлювати цю політику. Дата вгорі показує останню версію." },
      ],
    },
    it: {
      title: "Informativa sulla privacy",
      updated: "Ultimo aggiornamento: 30 novembre 2026",
      sections: [
        { h: "1. Chi siamo", p: "KADEX è un piccolo marchio indipendente che offre strumenti digitali per le piccole imprese. Per qualsiasi domanda sulla privacy scrivi a hello@kadex.vip." },
        { h: "2. Quali dati raccogliamo", p: "Solo quelli che ci invii tu: quando richiedi un menu o ci scrivi, il tuo nome, il numero di telefono o l'email, il nome della tua attività e il messaggio. Su questo sito non raccogliamo dati di carte di pagamento. Il sito non usa cookie pubblicitari o di tracciamento. La lingua scelta viene salvata nel tuo browser (local storage) perché il sito la ricordi. Se sono attive statistiche di visita senza cookie, contano solo le visualizzazioni di pagina senza identificarti." },
        { h: "3. Perché li usiamo e su quale base", p: "Per rispondere alla tua richiesta e preparare un'offerta (misure precontrattuali adottate su tua richiesta) e per conservare la nostra corrispondenza (legittimo interesse)." },
        { h: "4. Chi può vederli", p: "I nostri fornitori di hosting e archiviazione trattano i dati per nostro conto: Vercel (hosting) e Upstash (archivio per le richieste). Non vendiamo i tuoi dati e non li condividiamo per fini pubblicitari. Il menu digitale che realizziamo per un cliente mostra solo le informazioni sull'attività fornite dal cliente." },
        { h: "5. Per quanto tempo li conserviamo", p: "Richieste e corrispondenza sono conservate fino a 24 mesi dall'ultimo contatto, salvo obblighi di legge più lunghi. Puoi chiederne la cancellazione anticipata." },
        { h: "6. I tuoi diritti", p: "Ai sensi del GDPR puoi chiedere accesso, rettifica, cancellazione, limitazione o portabilità dei tuoi dati e opporti al loro uso, scrivendo a hello@kadex.vip. Puoi anche presentare reclamo al Garante per la protezione dei dati personali." },
        { h: "7. Modifiche", p: "Potremmo aggiornare questa informativa. La data in alto indica l'ultima versione." },
      ],
    },
  },
  terms: {
    en: {
      title: "Terms of Service",
      updated: "Last updated: 30 November 2026",
      sections: [
        { h: "1. Our services", p: "KADEX offers digital tools and set-up services for small businesses: digital menus, Google Maps profiles, websites, social media management and related tools. Products marked “Coming soon” are not offered yet." },
        { h: "2. Offers and prices", p: "Every service is confirmed in writing (email or message) with its scope and price before any work starts. Prices shown on the site are starting prices." },
        { h: "3. Delivery", p: "We set up the service after you provide the content we need (menu, photos, contact details). Timelines are agreed individually." },
        { h: "4. Your content", p: "You are responsible for the accuracy of prices, allergen information and any other content you give us. KADEX is not a party to orders or disputes between your business and your customers." },
        { h: "5. Payment and cancellation", p: "Payment terms are stated in the offer. If we have not started work, you may cancel and receive a full refund of any advance. For work already done, the refund is agreed fairly, taking into account the work performed. Mandatory consumer rights, where they apply, are not affected. Monthly hosting and support can be cancelled at any time and ends with the paid period." },
        { h: "6. Third-party services", p: "Our tools rely on services such as WhatsApp, Google, Instagram and hosting providers. We cannot guarantee their uninterrupted operation or changes to their rules." },
        { h: "7. Liability", p: "We provide our services with reasonable care. To the extent permitted by law, our liability is limited to the amount you paid for the service concerned." },
        { h: "8. Contact", p: "Questions about these terms: hello@kadex.vip." },
      ],
    },
    uk: {
      title: "Умови користування",
      updated: "Оновлено: 30 листопада 2026",
      sections: [
        { h: "1. Наші послуги", p: "KADEX пропонує цифрові інструменти й послуги налаштування для малого бізнесу: онлайн-меню, профілі Google Maps, сайти, ведення соцмереж та повʼязані інструменти. Продукти з позначкою «Скоро» ще не пропонуються." },
        { h: "2. Пропозиції та ціни", p: "Кожна послуга підтверджується письмово (email або повідомлення) із зазначенням обсягу й ціни до початку роботи. Ціни на сайті є стартовими." },
        { h: "3. Виконання", p: "Ми налаштовуємо послугу після того, як ви надасте потрібні матеріали (меню, фото, контакти). Терміни узгоджуються індивідуально." },
        { h: "4. Ваші матеріали", p: "Ви відповідаєте за точність цін, інформації про алергени та інших матеріалів, які нам надаєте. KADEX не є стороною замовлень чи суперечок між вашим закладом і вашими клієнтами." },
        { h: "5. Оплата й скасування", p: "Умови оплати вказані в пропозиції. Якщо ми ще не почали роботу, ви можете скасувати замовлення й отримати повне повернення авансу. За вже виконану роботу повернення узгоджується справедливо з урахуванням зробленого. Імперативні права споживачів, де вони діють, не обмежуються. Щомісячний хостинг і підтримку можна скасувати будь-коли, вони припиняються після оплаченого періоду." },
        { h: "6. Сторонні сервіси", p: "Наші інструменти працюють із сервісами на кшталт WhatsApp, Google, Instagram і хостинг-провайдерів. Ми не можемо гарантувати їх безперебійну роботу чи незмінність їхніх правил." },
        { h: "7. Відповідальність", p: "Ми надаємо послуги з належною ретельністю. У межах, дозволених законом, наша відповідальність обмежується сумою, сплаченою за відповідну послугу." },
        { h: "8. Контакти", p: "Питання щодо цих умов: hello@kadex.vip." },
      ],
    },
    it: {
      title: "Termini di servizio",
      updated: "Ultimo aggiornamento: 30 novembre 2026",
      sections: [
        { h: "1. I nostri servizi", p: "KADEX offre strumenti digitali e servizi di configurazione per le piccole imprese: menu digitali, profili Google Maps, siti web, gestione dei social e strumenti correlati. I prodotti contrassegnati “In arrivo” non sono ancora offerti." },
        { h: "2. Offerte e prezzi", p: "Ogni servizio viene confermato per iscritto (email o messaggio) con ambito e prezzo prima dell'inizio dei lavori. I prezzi indicati sul sito sono prezzi di partenza." },
        { h: "3. Consegna", p: "Configuriamo il servizio dopo che ci hai fornito i contenuti necessari (menu, foto, recapiti). I tempi sono concordati caso per caso." },
        { h: "4. I tuoi contenuti", p: "Sei responsabile dell'esattezza di prezzi, informazioni sugli allergeni e di ogni altro contenuto che ci fornisci. KADEX non è parte degli ordini o delle controversie tra la tua attività e i tuoi clienti." },
        { h: "5. Pagamento e recesso", p: "Le condizioni di pagamento sono indicate nell'offerta. Se non abbiamo iniziato i lavori, puoi annullare e ricevere il rimborso integrale dell'eventuale anticipo. Per il lavoro già svolto il rimborso è concordato in modo equo, tenendo conto di quanto realizzato. I diritti inderogabili dei consumatori, dove applicabili, restano salvi. Hosting e assistenza mensili possono essere disdetti in qualsiasi momento e terminano con il periodo pagato." },
        { h: "6. Servizi di terzi", p: "I nostri strumenti si appoggiano a servizi come WhatsApp, Google, Instagram e fornitori di hosting. Non possiamo garantirne il funzionamento continuo né le modifiche alle loro regole." },
        { h: "7. Responsabilità", p: "Forniamo i servizi con la dovuta diligenza. Nei limiti consentiti dalla legge, la nostra responsabilità è limitata all'importo pagato per il servizio interessato." },
        { h: "8. Contatti", p: "Domande su questi termini: hello@kadex.vip." },
      ],
    },
  },
};
