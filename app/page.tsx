"use client";

import { useState, useEffect } from "react";

// Stripe Payment Links (live)
const PAYMENT_LINKS = {
  plFull: "https://buy.stripe.com/4gM7sKdy31Og7yf4XgbZe00",
};

// Тексти сайту для кожної мови (EN, UA, IT, PL)
const translations: Record<string, any> = {
  "en": {
    "heroSub": "KADEX / TOOLS FOR SMALL BUSINESS",
    "heroTitle": [
      "DATA.",
      "MENUS.",
      "AUTOMATION."
    ],
    "heroDesc": "Practical tools for small businesses. Available now: a list of 250 logistics companies in Poland for €49, and digital menus with WhatsApp ordering for restaurants.",
    "exploreBtn": "SEE WHAT'S AVAILABLE",
    "whatWeBuild": "01 / WHAT WE DO",
    "whatWeBuildTitle": "Fewer phone calls, less manual work, more time for your actual business.",
    "whatWeBuildDesc": "KADEX makes simple, ready-to-use tools: company contact lists for sales, digital menus for restaurants and automation for routine tasks. You see the price upfront and can use the result right away.",
    "productsSection": "02 / KADEX DATA",
    "productsTitle": "B2B DATABASES",
    "productsDesc": "Lists of real companies for sales teams, agencies and anyone entering a new market. Collected from public business listings and cleaned of duplicates.",
    "buyLabel": "BUY DATABASE — €49",
    "sampleLabel": "REQUEST A FREE SAMPLE",
    "viewDatabase": "REQUEST A QUOTE",
    "solutionsSection": "03 / SOLUTIONS",
    "solutionsTitle": "TOOLS THAT HANDLE THE ROUTINE.",
    "soonLabel": "COMING SOON",
    "notifyLabel": "Notify me at launch",
    "aboutSection": "04 / ABOUT KADEX",
    "aboutTitle": "ONE BRAND. PRACTICAL TOOLS.",
    "aboutDesc": "KADEX is a small independent brand. We build tools that can be explained in one sentence and sold at a clear price. Every product says honestly whether it is available now or still in development.",
    "dataLabel": "DATA",
    "dataSub": "READY-TO-USE B2B LISTS",
    "automationLabel": "MENUS & AUTOMATION",
    "automationSub": "FOR SMALL BUSINESSES",
    "connectTitle": "FOLLOW KADEX",
    "ctaHeader": "KADEX / CONTACT",
    "ctaTitle": "LET'S TALK.",
    "ctaDesc": "Questions about a database or a menu for your restaurant? Write to us, we usually reply within a day.",
    "navProducts": "PRODUCTS",
    "navSolutions": "SOLUTIONS",
    "navAbout": "ABOUT",
    "navContact": "CONTACT",
    "selectLang": "SELECT LANGUAGE",
    "productsList": [
      {
        "title": "Poland Logistics Database",
        "description": "250 companies in transport, freight forwarding, warehousing and logistics across Poland. A ready list for cold calls and finding partners.",
        "details": "Fields: company, phone, website, category, city, address · Spreadsheet delivered within 24 h · One-time payment via Stripe",
        "meta": "250 COMPANIES · PHONE · WEBSITE · CITY",
        "category": "READY TO BUY",
        "image": "https://images.unsplash.com/photo-1586528116493-da8b8f7f4d2d?auto=format&fit=crop&w=1400&q=85",
        "href": "mailto:hello@kadex.vip?subject=Poland%20Logistics%20Database%20-%20free%20sample"
      },
      {
        "title": "Custom B2B Databases",
        "description": "Need another industry or region? Tell us what you are looking for. We will check what can be collected and confirm the price and timeline before any work starts.",
        "meta": "YOUR INDUSTRY · YOUR CRITERIA",
        "category": "ON REQUEST",
        "image": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85",
        "href": "mailto:hello@kadex.vip?subject=Custom%20B2B%20Database%20-%20request"
      }
    ],
    "solutionsList": [
      {
        "number": "01",
        "name": "KADEX Menu",
        "label": "DIGITAL MENUS FOR RESTAURANTS",
        "tagline": "Your menu on the guest's phone, orders straight to your WhatsApp",
        "description": "For pizzerias, restaurants and cafés. Guests scan a QR code, browse the menu and send their order: it arrives on your WhatsApp already written out. Fewer mistakes on the phone and less stress at rush hour. We set everything up for you.",
        "points": [
          "Menu with photos, prices and allergens",
          "QR code for tables, takeaway and flyers",
          "Orders arrive as a ready WhatsApp message",
          "Italian and English, prices easy to update"
        ],
        "pricing": "From €150 one-off setup · Hosting & updates from €15/month",
        "cta": {
          "label": "Get my menu",
          "href": "mailto:hello@kadex.vip?subject=KADEX%20Menu%20-%20request"
        }
      },
      {
        "number": "02",
        "name": "KADEX Reply",
        "soon": true,
        "label": "INSTAGRAM AUTO-REPLIES",
        "description": "An assistant for your business Instagram: it will answer common customer questions (prices, opening hours, availability) while you are busy. In development.",
        "points": [
          "Replies to Instagram messages",
          "Answers based on your prices and info",
          "You stay in control of conversations",
          "Built for small businesses"
        ],
        "tagline": "Instagram auto-replies for your business"
      },
      {
        "number": "03",
        "name": "KADEX Maps",
        "label": "GOOGLE BUSINESS PROFILE",
        "tagline": "Be found on Google Maps",
        "description": "We set up and tidy your Google Business Profile so nearby customers find you, see your hours, photos and reviews.",
        "points": [
          "Complete profile: hours, photos, services",
          "Correct category and contact details",
          "Easier for local customers to call or visit",
          "One-off setup, no long contracts"
        ],
        "cta": {
          "label": "Ask about KADEX Maps",
          "href": "mailto:hello@kadex.vip?subject=KADEX%20Maps%20-%20request"
        }
      },
      {
        "number": "04",
        "name": "KADEX Social",
        "label": "SOCIAL MEDIA MANAGEMENT",
        "tagline": "We run your Instagram and Facebook",
        "description": "We plan, design and publish posts for your business and answer comments, so your social pages stay active without taking your time.",
        "points": [
          "Monthly content plan you approve",
          "Posts with designed covers",
          "Publishing on Instagram and Facebook",
          "Replies to comments and questions",
          "Monthly report: what worked"
        ],
        "cta": {
          "label": "Ask about KADEX Social",
          "href": "mailto:hello@kadex.vip?subject=KADEX%20Social%20-%20request"
        }
      },
      {
        "number": "05",
        "name": "KADEX Site",
        "label": "WEBSITE FOR YOUR BUSINESS",
        "tagline": "A simple website that works on phones",
        "description": "A clean, fast website for your business: who you are, what you offer, how to reach you, with booking or contact options.",
        "points": [
          "Mobile-friendly one-page or small site",
          "Your services, photos and contacts",
          "Contact or booking form",
          "We handle domain and hosting setup"
        ],
        "cta": {
          "label": "Ask about KADEX Site",
          "href": "mailto:hello@kadex.vip?subject=KADEX%20Site%20-%20request"
        }
      },
      {
        "number": "06",
        "name": "KADEX Shifts",
        "soon": true,
        "label": "STAFF SCHEDULES",
        "description": "Shift planning for small teams: the manager builds the monthly schedule, and employees see their shifts and request swaps or days off from their phone. In development.",
        "points": [
          "Monthly shift schedule",
          "Shift swap requests",
          "Day-off requests",
          "Worked hours overview"
        ],
        "tagline": "Staff schedules and shift swaps"
      },
      {
        "number": "07",
        "name": "KADEX Pro",
        "label": "EVERYTHING DONE FOR YOU",
        "tagline": "Menu, Maps and website in one package",
        "description": "For small businesses that do not want to deal with it themselves: we combine the tools you need and set them up together.",
        "points": [
          "Digital menu and QR code",
          "Google Maps profile",
          "Website for your business",
          "One contact person for everything"
        ],
        "cta": {
          "label": "Ask about KADEX Pro",
          "href": "mailto:hello@kadex.vip?subject=KADEX%20Pro%20-%20request"
        }
      }
    ]
  },
  "uk": {
    "heroSub": "KADEX / ІНСТРУМЕНТИ ДЛЯ МАЛОГО БІЗНЕСУ",
    "heroTitle": [
      "ДАНІ.",
      "МЕНЮ.",
      "АВТОМАТИЗАЦІЯ."
    ],
    "heroDesc": "Практичні інструменти для малого бізнесу. Уже доступно: база 250 логістичних компаній Польщі за €49 та онлайн-меню із замовленнями у WhatsApp для ресторанів.",
    "exploreBtn": "ЩО ДОСТУПНО ЗАРАЗ",
    "whatWeBuild": "01 / ЩО МИ РОБИМО",
    "whatWeBuildTitle": "Менше дзвінків і ручної роботи, більше часу на сам бізнес.",
    "whatWeBuildDesc": "KADEX створює прості готові інструменти: бази контактів компаній для продажів, онлайн-меню для ресторанів і автоматизацію рутинних задач. Ціну видно одразу, а результатом можна користуватися відразу.",
    "productsSection": "02 / KADEX DATA",
    "productsTitle": "B2B-БАЗИ",
    "productsDesc": "Списки реальних компаній для відділів продажу, агентств і всіх, хто виходить на новий ринок. Зібрані з відкритих бізнес-каталогів і очищені від дублікатів.",
    "buyLabel": "КУПИТИ БАЗУ — €49",
    "sampleLabel": "БЕЗКОШТОВНИЙ ЗРАЗОК",
    "viewDatabase": "ДІЗНАТИСЯ ЦІНУ",
    "solutionsSection": "03 / РІШЕННЯ",
    "solutionsTitle": "ІНСТРУМЕНТИ, ЩО БЕРУТЬ РУТИНУ НА СЕБЕ.",
    "soonLabel": "СКОРО",
    "notifyLabel": "Повідомити про запуск",
    "aboutSection": "04 / ПРО KADEX",
    "aboutTitle": "ОДИН БРЕНД. ПРАКТИЧНІ ІНСТРУМЕНТИ.",
    "aboutDesc": "KADEX — невеликий незалежний бренд. Ми робимо інструменти, які можна пояснити одним реченням і продати за зрозумілою ціною. Біля кожного продукту чесно вказано, чи він доступний зараз, чи ще в розробці.",
    "dataLabel": "ДАНІ",
    "dataSub": "ГОТОВІ B2B-БАЗИ",
    "automationLabel": "МЕНЮ Й АВТОМАТИЗАЦІЯ",
    "automationSub": "ДЛЯ МАЛОГО БІЗНЕСУ",
    "connectTitle": "KADEX У СОЦМЕРЕЖАХ",
    "ctaHeader": "KADEX / КОНТАКТ",
    "ctaTitle": "ДАВАЙТЕ ПОГОВОРИМО.",
    "ctaDesc": "Питання щодо бази або меню для вашого закладу? Напишіть нам, зазвичай відповідаємо протягом дня.",
    "navProducts": "ПРОДУКТИ",
    "navSolutions": "РІШЕННЯ",
    "navAbout": "ПРО НАС",
    "navContact": "КОНТАКТИ",
    "selectLang": "ОБРАТИ МОВУ",
    "productsList": [
      {
        "title": "Логістична база Польщі",
        "description": "250 компаній у сфері транспорту, експедирування, складів і логістики по всій Польщі. Готовий список для холодних дзвінків і пошуку партнерів.",
        "details": "Поля: компанія, телефон, сайт, категорія, місто, адреса · Таблиця протягом 24 год · Разова оплата через Stripe",
        "meta": "250 КОМПАНІЙ · ТЕЛЕФОН · САЙТ · МІСТО",
        "category": "МОЖНА КУПИТИ",
        "image": "https://images.unsplash.com/photo-1586528116493-da8b8f7f4d2d?auto=format&fit=crop&w=1400&q=85",
        "href": "mailto:hello@kadex.vip?subject=Poland%20Logistics%20Database%20-%20free%20sample"
      },
      {
        "title": "Бази B2B на замовлення",
        "description": "Потрібна інша галузь чи регіон? Напишіть, що шукаєте. Ми перевіримо, що можна зібрати, і назвемо ціну й терміни ще до початку роботи.",
        "meta": "ВАША ГАЛУЗЬ · ВАШІ КРИТЕРІЇ",
        "category": "НА ЗАМОВЛЕННЯ",
        "image": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85",
        "href": "mailto:hello@kadex.vip?subject=Custom%20B2B%20Database%20-%20request"
      }
    ],
    "solutionsList": [
      {
        "number": "01",
        "name": "KADEX Menu",
        "label": "ОНЛАЙН-МЕНЮ ДЛЯ РЕСТОРАНІВ",
        "tagline": "Ваше меню в телефоні гостя, замовлення одразу у ваш WhatsApp",
        "description": "Для піцерій, ресторанів і кафе. Гість сканує QR-код, переглядає меню й надсилає замовлення: воно приходить вам у WhatsApp уже написаним. Менше помилок по телефону й менше стресу в години пік. Усе налаштовуємо за вас.",
        "points": [
          "Меню з фото, цінами й алергенами",
          "QR-код для столиків, винесення й флаєрів",
          "Замовлення приходить готовим повідомленням у WhatsApp",
          "Італійською та англійською, ціни легко оновити"
        ],
        "pricing": "Від €150 разово за запуск · Хостинг і оновлення від €15/міс",
        "cta": {
          "label": "Хочу своє меню",
          "href": "mailto:hello@kadex.vip?subject=KADEX%20Menu%20-%20request"
        }
      },
      {
        "number": "02",
        "name": "KADEX Reply",
        "soon": true,
        "label": "АВТОВІДПОВІДІ В INSTAGRAM",
        "description": "Помічник для бізнес-акаунта Instagram: відповідатиме на типові питання клієнтів (ціни, графік, наявність), коли ви зайняті. У розробці.",
        "points": [
          "Відповіді в Direct",
          "Відповіді на основі ваших цін та інформації",
          "Контроль розмов залишається за вами",
          "Для малого бізнесу"
        ],
        "tagline": "Автовідповіді в Instagram для вашого бізнесу"
      },
      {
        "number": "03",
        "name": "KADEX Maps",
        "label": "GOOGLE-ПРОФІЛЬ БІЗНЕСУ",
        "tagline": "Щоб вас знаходили на Google Maps",
        "description": "Налаштовуємо й приводимо до ладу ваш профіль у Google, щоб клієнти поруч знаходили вас, бачили графік, фото й відгуки.",
        "points": [
          "Повний профіль: графік, фото, послуги",
          "Правильна категорія й контакти",
          "Місцевим клієнтам легше зателефонувати чи прийти",
          "Разове налаштування, без довгих контрактів"
        ],
        "cta": {
          "label": "Запитати про KADEX Maps",
          "href": "mailto:hello@kadex.vip?subject=KADEX%20Maps%20-%20request"
        }
      },
      {
        "number": "04",
        "name": "KADEX Social",
        "label": "ВЕДЕННЯ СОЦМЕРЕЖ",
        "tagline": "Ведемо ваші Instagram і Facebook",
        "description": "Плануємо, оформлюємо й публікуємо пости для вашого бізнесу та відповідаємо на коментарі, щоб ваші сторінки жили без витрат вашого часу.",
        "points": [
          "Контент-план на місяць, який ви погоджуєте",
          "Пости з оформленими обкладинками",
          "Публікація в Instagram і Facebook",
          "Відповіді на коментарі й питання",
          "Звіт за місяць: що спрацювало"
        ],
        "cta": {
          "label": "Запитати про KADEX Social",
          "href": "mailto:hello@kadex.vip?subject=KADEX%20Social%20-%20request"
        }
      },
      {
        "number": "05",
        "name": "KADEX Site",
        "label": "САЙТ ДЛЯ БІЗНЕСУ",
        "tagline": "Простий сайт, що добре працює на телефоні",
        "description": "Чистий швидкий сайт: хто ви, що пропонуєте, як звʼязатися, з формою звʼязку або бронювання.",
        "points": [
          "Зручний на телефоні сайт-візитка",
          "Ваші послуги, фото й контакти",
          "Форма звʼязку або бронювання",
          "Домен і хостинг налаштовуємо ми"
        ],
        "cta": {
          "label": "Запитати про KADEX Site",
          "href": "mailto:hello@kadex.vip?subject=KADEX%20Site%20-%20request"
        }
      },
      {
        "number": "06",
        "name": "KADEX Shifts",
        "soon": true,
        "label": "ГРАФІКИ ПЕРСОНАЛУ",
        "description": "Планування змін для невеликих команд: менеджер складає графік на місяць, а працівники бачать свої зміни й просять обмін або вихідний з телефона. У розробці.",
        "points": [
          "Графік змін на місяць",
          "Запити на обмін змінами",
          "Запити на вихідні",
          "Облік відпрацьованих годин"
        ],
        "tagline": "Графіки персоналу й обмін змінами"
      },
      {
        "number": "07",
        "name": "KADEX Pro",
        "label": "УСЕ ПІД КЛЮЧ",
        "tagline": "Меню, Maps і сайт в одному пакеті",
        "description": "Для малого бізнесу, який не хоче розбиратися сам: обʼєднуємо потрібні інструменти й налаштовуємо разом.",
        "points": [
          "Онлайн-меню та QR-код",
          "Профіль на Google Maps",
          "Сайт для бізнесу",
          "Одна контактна особа на все"
        ],
        "cta": {
          "label": "Запитати про KADEX Pro",
          "href": "mailto:hello@kadex.vip?subject=KADEX%20Pro%20-%20request"
        }
      }
    ]
  },
  "it": {
    "heroSub": "KADEX / STRUMENTI PER PICCOLE IMPRESE",
    "heroTitle": [
      "DATI.",
      "MENU.",
      "AUTOMAZIONE."
    ],
    "heroDesc": "Strumenti pratici per le piccole imprese. Disponibili oggi: un elenco di 250 aziende di logistica in Polonia a 49 € e menu digitali con ordini su WhatsApp per ristoranti.",
    "exploreBtn": "COSA È DISPONIBILE",
    "whatWeBuild": "01 / COSA FACCIAMO",
    "whatWeBuildTitle": "Meno telefonate e lavoro manuale, più tempo per la tua attività.",
    "whatWeBuildDesc": "KADEX realizza strumenti semplici e pronti all'uso: elenchi di aziende per le vendite, menu digitali per ristoranti e automazione dei compiti ripetitivi. Il prezzo è chiaro fin dall'inizio e il risultato si usa subito.",
    "productsSection": "02 / KADEX DATA",
    "productsTitle": "DATABASE B2B",
    "productsDesc": "Elenchi di aziende reali per team di vendita, agenzie e chi entra in un nuovo mercato. Raccolti da elenchi aziendali pubblici e ripuliti dai duplicati.",
    "buyLabel": "ACQUISTA DATABASE — 49 €",
    "sampleLabel": "CAMPIONE GRATUITO",
    "viewDatabase": "CHIEDI UN PREVENTIVO",
    "solutionsSection": "03 / SOLUZIONI",
    "solutionsTitle": "STRUMENTI CHE FANNO IL LAVORO RIPETITIVO.",
    "soonLabel": "IN ARRIVO",
    "notifyLabel": "Avvisami al lancio",
    "aboutSection": "04 / CHI SIAMO",
    "aboutTitle": "UN MARCHIO. STRUMENTI CONCRETI.",
    "aboutDesc": "KADEX è un piccolo marchio indipendente. Creiamo strumenti che si spiegano in una frase e si vendono a un prezzo chiaro. Per ogni prodotto indichiamo onestamente se è già disponibile o ancora in sviluppo.",
    "dataLabel": "DATI",
    "dataSub": "LISTE B2B PRONTE",
    "automationLabel": "MENU E AUTOMAZIONE",
    "automationSub": "PER PICCOLE IMPRESE",
    "connectTitle": "SEGUI KADEX",
    "ctaHeader": "KADEX / CONTATTI",
    "ctaTitle": "PARLIAMONE.",
    "ctaDesc": "Domande su un database o su un menu per il tuo locale? Scrivici, di solito rispondiamo entro un giorno.",
    "navProducts": "PRODOTTI",
    "navSolutions": "SOLUZIONI",
    "navAbout": "CHI SIAMO",
    "navContact": "CONTATTI",
    "selectLang": "SELEZIONA LINGUA",
    "productsList": [
      {
        "title": "Database Logistica Polonia",
        "description": "250 aziende di trasporto, spedizioni, magazzini e logistica in tutta la Polonia. Un elenco pronto per chiamate commerciali e ricerca di partner.",
        "details": "Campi: azienda, telefono, sito, categoria, città, indirizzo · Foglio di calcolo entro 24 ore · Pagamento unico con Stripe",
        "meta": "250 AZIENDE · TELEFONO · SITO · CITTÀ",
        "category": "DISPONIBILE",
        "image": "https://images.unsplash.com/photo-1586528116493-da8b8f7f4d2d?auto=format&fit=crop&w=1400&q=85",
        "href": "mailto:hello@kadex.vip?subject=Poland%20Logistics%20Database%20-%20campione%20gratuito"
      },
      {
        "title": "Database B2B su richiesta",
        "description": "Ti serve un altro settore o un'altra zona? Scrivici cosa cerchi. Verifichiamo cosa si può raccogliere e ti confermiamo prezzo e tempi prima di iniziare.",
        "meta": "IL TUO SETTORE · I TUOI CRITERI",
        "category": "SU RICHIESTA",
        "image": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85",
        "href": "mailto:hello@kadex.vip?subject=Custom%20B2B%20Database%20-%20richiesta"
      }
    ],
    "solutionsList": [
      {
        "number": "01",
        "name": "KADEX Menu",
        "label": "MENU DIGITALI PER RISTORANTI",
        "tagline": "Il tuo menu sul telefono del cliente, gli ordini direttamente sul tuo WhatsApp",
        "description": "Per pizzerie, trattorie e ristoranti. Il cliente inquadra il QR code, sfoglia il menu e invia l'ordine: vi arriva su WhatsApp già scritto. Meno errori al telefono e meno stress nelle ore di punta. Alla configurazione pensiamo noi.",
        "points": [
          "Menu con foto, prezzi e allergeni",
          "QR code per tavoli, asporto e volantini",
          "Gli ordini arrivano come messaggio WhatsApp già pronto",
          "In italiano e inglese, prezzi facili da aggiornare"
        ],
        "pricing": "Da 150 € una tantum per l'attivazione · Hosting e aggiornamenti da 15 €/mese",
        "cta": {
          "label": "Voglio il mio menu",
          "href": "mailto:hello@kadex.vip?subject=KADEX%20Menu%20-%20richiesta"
        }
      },
      {
        "number": "02",
        "name": "KADEX Reply",
        "soon": true,
        "label": "RISPOSTE AUTOMATICHE SU INSTAGRAM",
        "description": "Un assistente per l'Instagram della tua attività: risponderà alle domande più comuni dei clienti (prezzi, orari, disponibilità) quando sei occupato. In sviluppo.",
        "points": [
          "Risposte nei messaggi diretti",
          "Risposte basate sui tuoi prezzi e informazioni",
          "Le conversazioni restano sotto il tuo controllo",
          "Pensato per piccole imprese"
        ],
        "tagline": "Risposte automatiche su Instagram per la tua attività"
      },
      {
        "number": "03",
        "name": "KADEX Maps",
        "label": "PROFILO GOOGLE DELL'ATTIVITÀ",
        "tagline": "Fatti trovare su Google Maps",
        "description": "Configuriamo e sistemiamo il tuo profilo Google Business, così i clienti vicini ti trovano e vedono orari, foto e recensioni.",
        "points": [
          "Profilo completo: orari, foto, servizi",
          "Categoria e contatti corretti",
          "Più facile chiamarti o venirti a trovare",
          "Configurazione una tantum, senza contratti lunghi"
        ],
        "cta": {
          "label": "Chiedi di KADEX Maps",
          "href": "mailto:hello@kadex.vip?subject=KADEX%20Maps%20-%20request"
        }
      },
      {
        "number": "04",
        "name": "KADEX Social",
        "label": "GESTIONE DEI SOCIAL",
        "tagline": "Gestiamo il tuo Instagram e Facebook",
        "description": "Pianifichiamo, progettiamo e pubblichiamo i post per la tua attività e rispondiamo ai commenti, così le tue pagine restano attive senza rubarti tempo.",
        "points": [
          "Piano contenuti mensile da approvare",
          "Post con copertine curate",
          "Pubblicazione su Instagram e Facebook",
          "Risposte a commenti e domande",
          "Report mensile: cosa ha funzionato"
        ],
        "cta": {
          "label": "Chiedi di KADEX Social",
          "href": "mailto:hello@kadex.vip?subject=KADEX%20Social%20-%20request"
        }
      },
      {
        "number": "05",
        "name": "KADEX Site",
        "label": "SITO PER LA TUA ATTIVITÀ",
        "tagline": "Un sito semplice che funziona da telefono",
        "description": "Un sito pulito e veloce: chi sei, cosa offri, come contattarti, con modulo di contatto o prenotazione.",
        "points": [
          "Sito vetrina adatto al telefono",
          "Servizi, foto e contatti",
          "Modulo di contatto o prenotazione",
          "Dominio e hosting a nostro carico"
        ],
        "cta": {
          "label": "Chiedi di KADEX Site",
          "href": "mailto:hello@kadex.vip?subject=KADEX%20Site%20-%20request"
        }
      },
      {
        "number": "06",
        "name": "KADEX Shifts",
        "soon": true,
        "label": "TURNI DEL PERSONALE",
        "description": "Pianificazione dei turni per piccoli team: il responsabile crea il calendario del mese, i dipendenti vedono i propri turni e chiedono cambi o giorni liberi dal telefono. In sviluppo.",
        "points": [
          "Turni mensili",
          "Richieste di cambio turno",
          "Richieste di giorni liberi",
          "Riepilogo ore lavorate"
        ],
        "tagline": "Turni del personale e cambi turno"
      },
      {
        "number": "07",
        "name": "KADEX Pro",
        "label": "TUTTO CHIAVI IN MANO",
        "tagline": "Menu, Maps e sito in un unico pacchetto",
        "description": "Per le piccole attività che non vogliono occuparsene: uniamo gli strumenti che servono e li configuriamo insieme.",
        "points": [
          "Menu digitale e codice QR",
          "Profilo Google Maps",
          "Sito per la tua attività",
          "Un unico referente per tutto"
        ],
        "cta": {
          "label": "Chiedi di KADEX Pro",
          "href": "mailto:hello@kadex.vip?subject=KADEX%20Pro%20-%20request"
        }
      }
    ]
  },
  "pl": {
    "heroSub": "KADEX / NARZĘDZIA DLA MAŁYCH FIRM",
    "heroTitle": [
      "DANE.",
      "MENU.",
      "AUTOMATYZACJA."
    ],
    "heroDesc": "Praktyczne narzędzia dla małych firm. Dostępne już teraz: baza 250 firm logistycznych w Polsce za 49 € oraz menu online z zamówieniami przez WhatsApp dla restauracji.",
    "exploreBtn": "CO JEST DOSTĘPNE",
    "whatWeBuild": "01 / CO ROBIMY",
    "whatWeBuildTitle": "Mniej telefonów i ręcznej pracy, więcej czasu na biznes.",
    "whatWeBuildDesc": "KADEX tworzy proste, gotowe narzędzia: listy firm do sprzedaży, menu online dla restauracji i automatyzację powtarzalnych zadań. Cenę znasz od początku, a z efektu korzystasz od razu.",
    "productsSection": "02 / KADEX DATA",
    "productsTitle": "BAZY B2B",
    "productsDesc": "Listy prawdziwych firm dla zespołów sprzedaży, agencji i wszystkich, którzy wchodzą na nowy rynek. Zebrane z publicznych katalogów firm i oczyszczone z duplikatów.",
    "buyLabel": "KUP BAZĘ — 49 €",
    "sampleLabel": "DARMOWA PRÓBKA",
    "viewDatabase": "ZAPYTAJ O CENĘ",
    "solutionsSection": "03 / ROZWIĄZANIA",
    "solutionsTitle": "NARZĘDZIA, KTÓRE PRZEJMUJĄ RUTYNĘ.",
    "soonLabel": "WKRÓTCE",
    "notifyLabel": "Powiadom mnie o starcie",
    "aboutSection": "04 / O KADEX",
    "aboutTitle": "JEDNA MARKA. PRAKTYCZNE NARZĘDZIA.",
    "aboutDesc": "KADEX to mała, niezależna marka. Tworzymy narzędzia, które da się wyjaśnić jednym zdaniem i sprzedać po jasnej cenie. Przy każdym produkcie uczciwie piszemy, czy jest już dostępny, czy jeszcze w przygotowaniu.",
    "dataLabel": "DANE",
    "dataSub": "GOTOWE BAZY B2B",
    "automationLabel": "MENU I AUTOMATYZACJA",
    "automationSub": "DLA MAŁYCH FIRM",
    "connectTitle": "KADEX W MEDIACH",
    "ctaHeader": "KADEX / KONTAKT",
    "ctaTitle": "POROZMAWIAJMY.",
    "ctaDesc": "Pytania o bazę lub menu dla Twojego lokalu? Napisz do nas, zwykle odpowiadamy w ciągu dnia.",
    "navProducts": "PRODUKTY",
    "navSolutions": "ROZWIĄZANIA",
    "navAbout": "O NAS",
    "navContact": "KONTAKT",
    "selectLang": "WYBIERZ JĘZYK",
    "productsList": [
      {
        "title": "Baza Logistyczna Polska",
        "description": "250 firm z branży transportu, spedycji, magazynowania i logistyki w całej Polsce. Gotowa lista do zimnych telefonów i szukania partnerów.",
        "details": "Pola: firma, telefon, strona, kategoria, miasto, adres · Arkusz w ciągu 24 h · Jednorazowa płatność przez Stripe",
        "meta": "250 FIRM · TELEFON · STRONA · MIASTO",
        "category": "DOSTĘPNE",
        "image": "https://images.unsplash.com/photo-1586528116493-da8b8f7f4d2d?auto=format&fit=crop&w=1400&q=85",
        "href": "mailto:hello@kadex.vip?subject=Poland%20Logistics%20Database%20-%20darmowa%20probka"
      },
      {
        "title": "Bazy B2B na zamówienie",
        "description": "Potrzebujesz innej branży lub regionu? Napisz, czego szukasz. Sprawdzimy, co da się zebrać, i potwierdzimy cenę oraz termin przed rozpoczęciem pracy.",
        "meta": "TWOJA BRANŻA · TWOJE KRYTERIA",
        "category": "NA ZAMÓWIENIE",
        "image": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85",
        "href": "mailto:hello@kadex.vip?subject=Custom%20B2B%20Database%20-%20zapytanie"
      }
    ],
    "solutionsList": [
      {
        "number": "01",
        "name": "KADEX Menu",
        "label": "MENU ONLINE DLA RESTAURACJI",
        "tagline": "Twoje menu w telefonie gościa, zamówienia prosto na Twój WhatsApp",
        "description": "Dla pizzerii, restauracji i kawiarni. Gość skanuje kod QR, przegląda menu i wysyła zamówienie: trafia ono na Twój WhatsApp już spisane. Mniej pomyłek przez telefon i mniej stresu w godzinach szczytu. Wszystko konfigurujemy za Ciebie.",
        "points": [
          "Menu ze zdjęciami, cenami i alergenami",
          "Kod QR na stoliki, na wynos i na ulotki",
          "Zamówienia przychodzą jako gotowa wiadomość WhatsApp",
          "Po włosku i angielsku, łatwa zmiana cen"
        ],
        "pricing": "Od 150 € jednorazowo za uruchomienie · Hosting i aktualizacje od 15 €/miesiąc",
        "cta": {
          "label": "Chcę swoje menu",
          "href": "mailto:hello@kadex.vip?subject=KADEX%20Menu%20-%20zapytanie"
        }
      },
      {
        "number": "02",
        "name": "KADEX Reply",
        "soon": true,
        "label": "AUTOODPOWIEDZI NA INSTAGRAMIE",
        "description": "Asystent dla firmowego Instagrama: będzie odpowiadał na typowe pytania klientów (ceny, godziny otwarcia, dostępność), gdy jesteś zajęty. W przygotowaniu.",
        "points": [
          "Odpowiedzi w wiadomościach prywatnych",
          "Odpowiedzi na podstawie Twoich cen i informacji",
          "Kontrola nad rozmowami zostaje u Ciebie",
          "Dla małych firm"
        ],
        "tagline": "Automatyczne odpowiedzi na Instagramie dla Twojej firmy"
      },
      {
        "number": "03",
        "name": "KADEX Maps",
        "label": "PROFIL FIRMY W GOOGLE",
        "tagline": "Bądź widoczny w Google Maps",
        "description": "Konfigurujemy i porządkujemy Twój profil w Google, aby klienci z okolicy Cię znajdowali i widzieli godziny, zdjęcia i opinie.",
        "points": [
          "Pełny profil: godziny, zdjęcia, usługi",
          "Właściwa kategoria i dane kontaktowe",
          "Łatwiej zadzwonić lub przyjść",
          "Jednorazowa konfiguracja, bez długich umów"
        ],
        "cta": {
          "label": "Zapytaj o KADEX Maps",
          "href": "mailto:hello@kadex.vip?subject=KADEX%20Maps%20-%20request"
        }
      },
      {
        "number": "04",
        "name": "KADEX Social",
        "label": "PROWADZENIE SOCIAL MEDIÓW",
        "tagline": "Prowadzimy Twój Instagram i Facebook",
        "description": "Planujemy, projektujemy i publikujemy posty dla Twojej firmy oraz odpowiadamy na komentarze, aby Twoje strony były aktywne bez zabierania Ci czasu.",
        "points": [
          "Miesięczny plan treści do zatwierdzenia",
          "Posty z zaprojektowanymi okładkami",
          "Publikacja na Instagramie i Facebooku",
          "Odpowiedzi na komentarze i pytania",
          "Miesięczny raport: co zadziałało"
        ],
        "cta": {
          "label": "Zapytaj o KADEX Social",
          "href": "mailto:hello@kadex.vip?subject=KADEX%20Social%20-%20request"
        }
      },
      {
        "number": "05",
        "name": "KADEX Site",
        "label": "STRONA DLA TWOJEJ FIRMY",
        "tagline": "Prosta strona, która działa na telefonie",
        "description": "Czysta, szybka strona: kim jesteś, co oferujesz, jak się skontaktować, z formularzem kontaktu lub rezerwacji.",
        "points": [
          "Strona wizytówka dla telefonów",
          "Usługi, zdjęcia i kontakt",
          "Formularz kontaktu lub rezerwacji",
          "Domenę i hosting konfigurujemy my"
        ],
        "cta": {
          "label": "Zapytaj o KADEX Site",
          "href": "mailto:hello@kadex.vip?subject=KADEX%20Site%20-%20request"
        }
      },
      {
        "number": "06",
        "name": "KADEX Shifts",
        "soon": true,
        "label": "GRAFIKI PRACOWNIKÓW",
        "description": "Planowanie zmian dla małych zespołów: kierownik układa grafik na miesiąc, a pracownicy widzą swoje zmiany i proszą o zamianę lub wolne z telefonu. W przygotowaniu.",
        "points": [
          "Miesięczny grafik zmian",
          "Prośby o zamianę zmian",
          "Prośby o dni wolne",
          "Podsumowanie przepracowanych godzin"
        ],
        "tagline": "Grafiki pracowników i zamiany zmian"
      },
      {
        "number": "07",
        "name": "KADEX Pro",
        "label": "WSZYSTKO POD KLUCZ",
        "tagline": "Menu, Maps i strona w jednym pakiecie",
        "description": "Dla małych firm, które nie chcą zajmować się tym same: łączymy potrzebne narzędzia i konfigurujemy je razem.",
        "points": [
          "Cyfrowe menu i kod QR",
          "Profil w Google Maps",
          "Strona dla firmy",
          "Jeden opiekun do wszystkiego"
        ],
        "cta": {
          "label": "Zapytaj o KADEX Pro",
          "href": "mailto:hello@kadex.vip?subject=KADEX%20Pro%20-%20request"
        }
      }
    ]
  }
};

function getT(lang: string) {
  return translations[lang] || translations["en"];
}

const languagesList = [
  { code: "en", label: "English" },
  { code: "it", label: "Italiano" },
  { code: "uk", label: "Українська" },
  { code: "pl", label: "Polski" },
  { code: "ru", label: "Русский" }, // Тригер блокування
];

const headerLangs = [
  { code: "en", label: "EN" },
  { code: "it", label: "IT" },
  { code: "uk", label: "UA" },
  { code: "pl", label: "PL" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isBlocked, setIsBlocked] = useState(false);
  const [currentLang, setCurrentLang] = useState("en");

  useEffect(() => {
    if (localStorage.getItem("access_denied") === "true") {
      setIsBlocked(true);
      return;
    }

    const savedLang = localStorage.getItem("selected_lang");
    if (savedLang) {
      setCurrentLang(savedLang);
    } else {
      const browserLang = navigator.language ? navigator.language.slice(0, 2).toLowerCase() : "en";
      if (["uk", "it", "en", "pl"].includes(browserLang)) {
        setCurrentLang(browserLang);
        localStorage.setItem("selected_lang", browserLang);
      } else {
        setCurrentLang("en");
      }
    }
  }, []);

  const handleLanguageChange = (lang: string) => {
    if (lang === "ru") {
      localStorage.setItem("access_denied", "true");
      setIsBlocked(true);
    } else {
      setCurrentLang(lang);
      localStorage.setItem("selected_lang", lang);
    }
  };

  const t = getT(currentLang);
  const uiLang = translations[currentLang] ? currentLang : "en";

  if (isBlocked) {
    return (
      <main className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#0b0f19] p-6 text-center font-sans text-white">
        <img
          src="/fuckrussia.jpg"
          alt="Russian warship, go fuck yourself"
          className="mb-6 max-w-[450px] w-full rounded-xl shadow-2xl"
        />
        <h1 className="mb-3 text-2xl font-bold text-[#ff3333] md:text-3xl">
          Русский военный корабль, иди нахуй!
        </h1>
        <p className="max-w-md text-sm text-[#a0aec0] md:text-base">
          Доступ до платформи KADEX за цією мовною опцією назавжди заблоковано.
        </p>
      </main>
    );
  }

  return (
    <main id="top" className="min-h-screen bg-[#111211] text-[#f1eee7] selection:bg-[#d7c6a5] selection:text-black">

      {/* ================= HEADER ================= */}
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#111211]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[78px] max-w-[1400px] items-center justify-between px-6 lg:px-10">
          <a href="#top" className="group flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center border border-white/20 bg-white/[0.03]">
              <span className="text-lg font-bold tracking-[-0.08em]">K</span>
            </div>
            <div>
              <div className="text-[18px] font-semibold tracking-[0.16em]">KADEX</div>
              <div className="text-[8px] tracking-[0.28em] text-white/40">BUSINESS TECHNOLOGY</div>
            </div>
          </a>

          <div className="flex items-center gap-3 sm:gap-6">
            <nav className="hidden items-center gap-10 md:flex">
              <a href="#products" className="text-[13px] tracking-[0.12em] text-white/60 transition hover:text-white">{t.navProducts}</a>
              <a href="#solutions" className="text-[13px] tracking-[0.12em] text-white/60 transition hover:text-white">{t.navSolutions}</a>
              <a href="#about" className="text-[13px] tracking-[0.12em] text-white/60 transition hover:text-white">{t.navAbout}</a>
              <a href="#contact" className="border border-white/20 px-5 py-3 text-[13px] tracking-[0.14em] transition hover:border-white/50">{t.navContact}</a>
            </nav>

            <div className="flex items-center gap-1 border border-white/25 px-2 py-2 text-[13px] sm:px-3 sm:text-[13px] tracking-[0.12em] bg-white/[0.02]">
              {headerLangs.map((l, idx) => (
                <span key={l.code} className="flex items-center gap-1">
                  {idx > 0 && <span className="text-white/20">/</span>}
                  <button
                    onClick={() => handleLanguageChange(l.code)}
                    className={`uppercase transition ${uiLang === l.code ? "font-medium text-[#d7c6a5]" : "text-white/60 hover:text-white"}`}
                  >
                    {l.label}
                  </button>
                </span>
              ))}
            </div>

            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden" aria-label="Open menu">
              <div className="space-y-1.5">
                <span className="block h-px w-6 bg-white" />
                <span className="block h-px w-6 bg-white" />
                <span className="block h-px w-4 bg-white" />
              </div>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 bg-[#111211] px-6 py-8 md:hidden">
            <div className="flex flex-col gap-6">
              <a href="#products" onClick={() => setMenuOpen(false)}>{t.navProducts}</a>
              <a href="#solutions" onClick={() => setMenuOpen(false)}>{t.navSolutions}</a>
              <a href="#about" onClick={() => setMenuOpen(false)}>{t.navAbout}</a>
              <a href="#contact" onClick={() => setMenuOpen(false)}>{t.navContact}</a>
            </div>
          </div>
        )}
      </header>

      {/* ================= HERO ================= */}
      <section className="relative flex min-h-screen items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2200&q=90"
            alt=""
            className="h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111211] via-[#111211]/90 to-[#111211]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111211] via-transparent to-[#111211]/60" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-6 pb-24 pt-40 lg:px-10 lg:pb-32">
          <div className="mb-8 flex items-center gap-4">
            <div className="h-px w-12 bg-[#d7c6a5]" />
            <span className="text-[13px] tracking-[0.3em] text-[#d7c6a5]">{t.heroSub}</span>
          </div>

          <h1 className="max-w-[1050px] text-[clamp(2.75rem,11vw,9rem)] font-semibold leading-[0.82] tracking-[-0.07em]">
            {t.heroTitle[0]}
            <br />
            <span className="text-[#d7c6a5]">{t.heroTitle[1]}</span>
            <br />
            {t.heroTitle[2]}
          </h1>

          <div className="mt-12 flex max-w-[650px] flex-col gap-8 md:flex-row md:items-end">
            <p className="text-[15px] leading-7 text-white/55">{t.heroDesc}</p>
            <a href="#products" className="group flex shrink-0 items-center gap-5">
              <span className="flex h-14 w-14 items-center justify-center border border-white/25 transition group-hover:bg-[#d7c6a5] group-hover:text-black">→</span>
              <span className="text-[13px] tracking-[0.18em]">{t.exploreBtn}</span>
            </a>
          </div>
        </div>
      </section>

      {/* ================= INTRO ================= */}
      <section className="border-y border-white/10 bg-[#151614]">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-24 lg:grid-cols-[1fr_2fr] lg:px-10 lg:py-32">
          <div>
            <span className="text-[13px] tracking-[0.3em] text-[#d7c6a5]">{t.whatWeBuild}</span>
          </div>
          <div>
            <h2 className="max-w-[900px] text-3xl font-medium leading-tight tracking-[-0.04em] md:text-5xl">
              {t.whatWeBuildTitle}
            </h2>
            <p className="mt-8 max-w-[720px] text-base leading-8 text-white/50">
              {t.whatWeBuildDesc}
            </p>
          </div>
        </div>
      </section>

      {/* ================= PRODUCTS ================= */}
      <section id="products" className="bg-[#111211]">
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
          <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <span className="text-[13px] tracking-[0.3em] text-[#d7c6a5]">{t.productsSection}</span>
              <h2 className="mt-5 text-5xl font-medium tracking-[-0.05em] md:text-7xl">{t.productsTitle}</h2>
            </div>
            <p className="max-w-[400px] text-sm leading-7 text-white/45">{t.productsDesc}</p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {t.productsList.map((product: any, i: number) => (
              <article key={product.title} className="group overflow-hidden border border-white/10 bg-[#181917]">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute left-6 top-6 border border-white/20 bg-black/40 px-3 py-2 backdrop-blur">
                    <span className="text-[13px] tracking-[0.2em]">{product.category}</span>
                  </div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="text-[13px] tracking-[0.2em] text-[#d7c6a5]">{product.meta}</span>
                    <h3 className="mt-3 max-w-[600px] text-3xl font-medium tracking-[-0.04em] md:text-4xl">{product.title}</h3>
                  </div>
                </div>
                <div className="p-6 md:p-8">
                  <p className="max-w-[600px] text-sm leading-7 text-white/50">{product.description}</p>
                  {product.details && (
                    <p className="mt-4 max-w-[600px] text-sm leading-6 text-white/40">{product.details}</p>
                  )}
                  {i === 0 ? (
                    <div className="mt-8 flex flex-wrap items-center gap-5">
                      <a href={PAYMENT_LINKS.plFull} target="_blank" rel="noopener noreferrer" className="bg-[#d7c6a5] px-5 py-3 text-[13px] font-medium tracking-[0.14em] text-[#111211] transition hover:bg-white">
                        {t.buyLabel}
                      </a>
                      <a href={product.href} className="inline-flex items-center gap-2 border-b border-white/20 pb-1 text-[13px] tracking-[0.18em] text-white/60 transition hover:border-[#d7c6a5] hover:text-[#d7c6a5]">
                        {t.sampleLabel} <span>↗</span>
                      </a>
                    </div>
                  ) : (
                    <a href={product.href} className="mt-8 inline-flex items-center gap-4 border-b border-white/20 pb-2 text-[13px] tracking-[0.18em] transition hover:border-[#d7c6a5] hover:text-[#d7c6a5]">
                      {t.viewDatabase} <span>↗</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SOLUTIONS ================= */}
      <section id="solutions" className="border-y border-white/10 bg-[#181917]">
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
          <div className="mb-20">
            <span className="text-[13px] tracking-[0.3em] text-[#d7c6a5]">{t.solutionsSection}</span>
            <h2 className="mt-5 max-w-[900px] text-5xl font-medium tracking-[-0.05em] md:text-7xl">
              {t.solutionsTitle}
            </h2>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {t.solutionsList.map((solution: any) => (
              <article key={solution.name} className="grid gap-10 py-12 md:grid-cols-[100px_1fr_1.2fr] md:py-16">
                <div className="text-sm text-white/30">{solution.number}</div>
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-[13px] tracking-[0.2em] text-[#d7c6a5]">{solution.label}</span>
                    {solution.soon && (
                      <span className="border border-white/25 px-2 py-1 text-[13px] tracking-[0.2em] text-white/70">{t.soonLabel}</span>
                    )}
                  </div>
                  <h3 className={`mt-4 text-4xl font-medium tracking-[-0.05em] md:text-5xl ${solution.soon ? "text-white/60" : ""}`}>{solution.name}</h3>
                  {solution.tagline && (
                    <p className="mt-4 max-w-[320px] text-sm leading-6 text-white/70">{solution.tagline}</p>
                  )}
                </div>
                <div>
                  <p className="max-w-[650px] text-sm leading-7 text-white/55">{solution.description}</p>
                  <div className="mt-8 grid gap-3 sm:grid-cols-2">
                    {solution.points.map((point: string) => (
                      <div key={point} className="flex items-center gap-3 text-sm text-white/55">
                        <span className="h-1 w-1 bg-[#d7c6a5]" />
                        {point}
                      </div>
                    ))}
                  </div>
                  {solution.pricing && (
                    <p className="mt-8 text-[13px] tracking-[0.14em] text-[#d7c6a5]">{solution.pricing}</p>
                  )}
                  {solution.soon && (
                    <a href={`mailto:hello@kadex.vip?subject=${encodeURIComponent(solution.name + " - launch")}`} className="mt-8 inline-flex items-center gap-2 border-b border-white/20 pb-1 text-[13px] tracking-[0.18em] text-white/60 transition hover:border-[#d7c6a5] hover:text-[#d7c6a5]">
                      {t.notifyLabel} <span>↗</span>
                    </a>
                  )}
                  {(solution.cta || solution.example) && (
                    <div className="mt-6 flex flex-wrap items-center gap-5">
                      {solution.cta && (
                        <a href={solution.cta.href} className="bg-[#d7c6a5] px-5 py-3 text-[13px] font-medium tracking-[0.14em] text-[#111211] transition hover:bg-white">
                          {solution.cta.label}
                        </a>
                      )}
                      {solution.example && (
                        <a href={solution.example.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border-b border-white/20 pb-1 text-[13px] tracking-[0.18em] text-white/60 transition hover:border-[#d7c6a5] hover:text-[#d7c6a5]">
                          {solution.example.label} <span>↗</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ABOUT & SOCIALS ================= */}
      <section id="about">
        <div className="mx-auto grid max-w-[1400px] gap-16 px-6 py-24 lg:grid-cols-2 lg:px-10 lg:py-32">
          <div>
            <span className="text-[13px] tracking-[0.3em] text-[#d7c6a5]">{t.aboutSection}</span>
            <h2 className="mt-6 text-5xl font-medium tracking-[-0.05em] md:text-7xl">
              {t.aboutTitle}
            </h2>
          </div>
          <div className="flex flex-col justify-between">
            <div>
              <p className="text-lg leading-8 text-white/60">{t.aboutDesc}</p>
              <div className="mt-12 grid grid-cols-2 gap-6 border-t border-white/10 pt-8">
                <div>
                  <div className="break-words text-2xl font-medium sm:text-3xl">{t.dataLabel}</div>
                  <div className="mt-2 text-[13px] tracking-[0.15em] text-white/35">{t.dataSub}</div>
                </div>
                <div>
                  <div className="break-words text-2xl font-medium sm:text-3xl">{t.automationLabel}</div>
                  <div className="mt-2 text-[13px] tracking-[0.15em] text-white/35">{t.automationSub}</div>
                </div>
              </div>
            </div>

            {/* Блок соціальних мереж та ніків */}
            <div className="mt-16 border-t border-white/10 pt-8">
              <div className="text-[13px] tracking-[0.2em] text-[#d7c6a5] mb-4">{t.connectTitle}</div>
              <div className="flex flex-wrap gap-4">
                

                {/* Twitter / X */}
                <a
                  href="https://twitter.com/KadexVIP"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 border border-white/15 bg-white/[0.02] px-4 py-3 transition hover:border-[#d7c6a5] hover:bg-white/[0.05]"
                >
                  <svg className="w-4 h-4 fill-[#d7c6a5]" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                  <div className="flex flex-col">
                    <span className="text-[13px] font-medium tracking-[0.1em] text-white">Twitter / X</span>
                    <span className="text-[13px] text-white/40">@KadexVIP</span>
                  </div>
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/kadex.vip"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 border border-white/15 bg-white/[0.02] px-4 py-3 transition hover:border-[#d7c6a5] hover:bg-white/[0.05]"
                >
                  <svg className="w-4 h-4 fill-[#d7c6a5]" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                  <div className="flex flex-col">
                    <span className="text-[13px] font-medium tracking-[0.1em] text-white">Instagram</span>
                    <span className="text-[13px] text-white/40">@kadex.vip</span>
                  </div>
                </a>

                {/* Facebook */}
                <a
                  href="https://www.facebook.com/Kadex.vip/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 border border-white/15 bg-white/[0.02] px-4 py-3 transition hover:border-[#d7c6a5] hover:bg-white/[0.05]"
                >
                  <svg className="w-4 h-4 fill-[#d7c6a5]" viewBox="0 0 24 24">
                    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                  </svg>
                  <div className="flex flex-col">
                    <span className="text-[13px] font-medium tracking-[0.1em] text-white">Facebook</span>
                    <span className="text-[13px] text-white/40">Kadex VIP</span>
                  </div>
                </a>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section id="contact" className="relative overflow-hidden border-t border-white/10 bg-[#d7c6a5] text-[#111211]">
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <span className="text-[13px] tracking-[0.3em] opacity-60">{t.ctaHeader}</span>
              <h2 className="mt-6 max-w-[900px] break-words text-4xl font-medium tracking-[-0.06em] sm:text-5xl md:text-8xl">{t.ctaTitle}</h2>
              <p className="mt-6 max-w-[560px] text-sm leading-7 opacity-70">{t.ctaDesc}</p>
              <a href="mailto:hello@kadex.vip" className="mt-4 inline-block border-b border-[#111211]/40 pb-1 text-base font-medium tracking-[0.04em] hover:border-[#111211]">hello@kadex.vip</a>
            </div>
            <a href="mailto:hello@kadex.vip" aria-label="Email KADEX" className="flex h-20 w-20 shrink-0 items-center justify-center border border-[#111211]/30 text-2xl transition hover:bg-[#111211] hover:text-[#d7c6a5]">→</a>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-[#111211]">
        <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-10 px-6 py-12 md:flex-row md:items-start lg:px-10">
          
          {/* Ліва колонка: Логотип і ряд клікабельних іконок соцмереж */}
          <div className="flex flex-col gap-6">
            <div>
              <div className="text-xl font-semibold tracking-[0.16em]">KADEX</div>
              <div className="mt-2 text-[13px] tracking-[0.25em] text-white/30">BUSINESS TECHNOLOGY</div>
            </div>

            <div className="flex items-center gap-3">
              {/* Twitter / X */}
              <a href="https://twitter.com/KadexVIP" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="flex h-9 w-9 items-center justify-center border border-white/15 bg-white/[0.02] transition hover:border-[#d7c6a5] hover:bg-white/[0.05]">
                <svg className="w-3.5 h-3.5 fill-[#d7c6a5]" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              {/* Instagram */}
              <a href="https://www.instagram.com/kadex.vip" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center border border-white/15 bg-white/[0.02] transition hover:border-[#d7c6a5] hover:bg-white/[0.05]">
                <svg className="w-3.5 h-3.5 fill-[#d7c6a5]" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              {/* Facebook */}
              <a href="https://www.facebook.com/Kadex.vip/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-9 w-9 items-center justify-center border border-white/15 bg-white/[0.02] transition hover:border-[#d7c6a5] hover:bg-white/[0.05]">
                <svg className="w-3.5 h-3.5 fill-[#d7c6a5]" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
              </a>
            </div>
          </div>

          {/* Вибір мов у футері з попередженням для російської */}
          <div className="flex flex-col gap-3">
            <span className="text-[13px] tracking-[0.2em] text-[#d7c6a5]">{t.selectLang}</span>
            <div className="flex flex-wrap gap-2 max-w-[400px]">
              {languagesList.map((l) => (
                <button
                  key={l.code}
                  onClick={() => handleLanguageChange(l.code)}
                  className={`border px-2.5 py-1 text-[13px] tracking-[0.1em] transition ${
                    currentLang === l.code
                      ? "border-[#d7c6a5] text-[#d7c6a5] bg-white/[0.03]"
                      : "border-white/10 text-white/50 hover:border-white/40 hover:text-white"
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
            {/* Стильне попередження англійською та українською */}
            <p className="text-[13px] tracking-[0.08em] text-white/30 mt-1 max-w-[320px] leading-relaxed">
              ⚠️ Russian language option is restricted. Clicking it leads to irreversible consequences.
              <br />
              Ця кнопка призначена виключно для росіян. Не натискайте її, якщо не хочете непоправних наслідків.
            </p>
          </div>

          <div className="flex flex-wrap gap-8 text-[13px] tracking-[0.15em] text-white/40">
            <a href="#products" className="hover:text-white">{t.navProducts}</a>
            <a href="#solutions" className="hover:text-white">{t.navSolutions}</a>
            <a href="#about" className="hover:text-white">{t.navAbout}</a>
            <a href="mailto:hello@kadex.vip" className="hover:text-white">HELLO@KADEX.VIP</a>
          </div>

          {/* Нижній правий кут: Made in Ukraine друкованими літерами */}
          <div className="flex flex-col justify-end items-end gap-1">
            <div className="text-[13px] tracking-[0.25em] uppercase text-white/30 font-mono">
              MADE IN UKRAINE
            </div>
            <div className="text-[13px] tracking-[0.15em] text-white/25">
              © {new Date().getFullYear()} KADEX
            </div>
          </div>

        </div>
      </footer>
    </main>
  );
}
