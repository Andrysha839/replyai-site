// Типи бізнесу для вибору на сайті та підбору продуктів.
// rec = продукти, що підходять цьому бізнесу (у порядку важливості); решта показується як «інші інструменти».
export type BusinessId = "restaurant" | "bar" | "hotel" | "beauty" | "auto" | "fitness";

export const BUSINESSES: { id: BusinessId; rec: string[] }[] = [
  { id: "restaurant", rec: ["menu", "group", "maps", "reply", "social", "site", "shifts", "stock", "pro"] },
  { id: "bar", rec: ["menu", "group", "maps", "social", "reply", "shifts", "stock", "site", "pro"] },
  { id: "hotel", rec: ["maps", "site", "reply", "social", "stock", "shifts", "pro"] },
  { id: "beauty", rec: ["services", "maps", "social", "reply", "site", "shifts", "stock", "pro"] },
  { id: "auto", rec: ["services", "maps", "site", "reply", "stock", "shifts", "social", "pro"] },
  { id: "fitness", rec: ["services", "maps", "social", "site", "reply", "shifts", "pro"] },
];

// Які продукти розумно показати поруч, коли клієнт відкрив певний продукт (від найближчого).
export const RELATED: Record<string, string[]> = {
  menu: ["maps", "social", "site", "reply", "group", "pro"],
  group: ["menu", "maps", "social", "site", "reply", "pro"],
  reply: ["maps", "social", "site", "menu", "services", "pro"],
  maps: ["reply", "social", "site", "menu", "services", "pro"],
  social: ["maps", "reply", "site", "menu", "services", "pro"],
  site: ["maps", "social", "reply", "menu", "services", "pro"],
  shifts: ["stock", "pro", "maps", "reply", "site"],
  stock: ["shifts", "pro", "maps", "site", "reply"],
  services: ["maps", "reply", "social", "site", "shifts", "pro"],
  pro: ["menu", "maps", "site", "social", "reply"],
};

type Pack = { labels: Record<BusinessId, string>; ui: Record<string, string> };

const en: Pack = {
  labels: {
    restaurant: "Restaurant, pizzeria, café",
    bar: "Bar or pub",
    hotel: "Hotel, B&B, farm stay",
    beauty: "Beauty salon, barbershop",
    auto: "Auto repair, tyre shop, car wash",
    fitness: "Gym, fitness studio",
  },
  ui: {
    kicker: "FOR YOUR BUSINESS",
    title: "What kind of business do you have?",
    hint: "Pick one and we will show the tools that fit it first.",
    other: "Other business",
    otherNote: "Not on the list? Tell us what you do and we will suggest what fits.",
    otherCta: "Tell us about your business",
    recommended: "RECOMMENDED FOR YOU",
    more: "OTHER TOOLS",
    showAll: "Show all tools",
  },
};

const PACKS: Record<string, Pack> = {
  en,
  uk: {
    labels: {
      restaurant: "Ресторан, піцерія, кафе",
      bar: "Бар або паб",
      hotel: "Готель, B&B, агротуризм",
      beauty: "Салон краси, барбершоп",
      auto: "СТО, шиномонтаж, автомийка",
      fitness: "Спортзал, фітнес-студія",
    },
    ui: {
      kicker: "ДЛЯ ВАШОГО БІЗНЕСУ",
      title: "Який у вас бізнес?",
      hint: "Оберіть, і ми спочатку покажемо інструменти, що підходять саме вам.",
      other: "Інший бізнес",
      otherNote: "Немає у списку? Розкажіть, чим займаєтесь, і ми підберемо, що підійде.",
      otherCta: "Розповісти про свій бізнес",
      recommended: "РЕКОМЕНДУЄМО ВАМ",
      more: "ІНШІ ІНСТРУМЕНТИ",
      showAll: "Показати всі інструменти",
    },
  },
  it: {
    labels: {
      restaurant: "Ristorante, pizzeria, caffè",
      bar: "Bar o pub",
      hotel: "Hotel, B&B, agriturismo",
      beauty: "Salone di bellezza, barbiere",
      auto: "Officina, gommista, autolavaggio",
      fitness: "Palestra, studio fitness",
    },
    ui: {
      kicker: "PER LA TUA ATTIVITÀ",
      title: "Che tipo di attività hai?",
      hint: "Scegli e ti mostreremo prima gli strumenti adatti.",
      other: "Altra attività",
      otherNote: "Non è nell'elenco? Raccontaci cosa fai e ti suggeriremo cosa fa per te.",
      otherCta: "Raccontaci la tua attività",
      recommended: "CONSIGLIATI PER TE",
      more: "ALTRI STRUMENTI",
      showAll: "Mostra tutti gli strumenti",
    },
  },
  pl: {
    labels: {
      restaurant: "Restauracja, pizzeria, kawiarnia",
      bar: "Bar lub pub",
      hotel: "Hotel, B&B, agroturystyka",
      beauty: "Salon urody, barber",
      auto: "Warsztat, wulkanizacja, myjnia",
      fitness: "Siłownia, studio fitness",
    },
    ui: {
      kicker: "DLA TWOJEJ FIRMY",
      title: "Jaką firmę prowadzisz?",
      hint: "Wybierz, a najpierw pokażemy narzędzia, które pasują.",
      other: "Inna firma",
      otherNote: "Nie ma Cię na liście? Napisz, czym się zajmujesz, a podpowiemy, co pasuje.",
      otherCta: "Opowiedz o swojej firmie",
      recommended: "POLECAMY DLA CIEBIE",
      more: "POZOSTAŁE NARZĘDZIA",
      showAll: "Pokaż wszystkie narzędzia",
    },
  },
  de: {
    labels: {
      restaurant: "Restaurant, Pizzeria, Café",
      bar: "Bar oder Pub",
      hotel: "Hotel, B&B, Ferien auf dem Bauernhof",
      beauty: "Kosmetiksalon, Barbershop",
      auto: "Autowerkstatt, Reifenservice, Autowäsche",
      fitness: "Fitnessstudio",
    },
    ui: {
      kicker: "FÜR IHR UNTERNEHMEN",
      title: "Welche Art von Betrieb haben Sie?",
      hint: "Wählen Sie aus, und wir zeigen zuerst die passenden Tools.",
      other: "Anderer Betrieb",
      otherNote: "Nicht in der Liste? Sagen Sie uns, was Sie machen, und wir schlagen passende Tools vor.",
      otherCta: "Erzählen Sie von Ihrem Betrieb",
      recommended: "FÜR SIE EMPFOHLEN",
      more: "WEITERE TOOLS",
      showAll: "Alle Tools anzeigen",
    },
  },
  fr: {
    labels: {
      restaurant: "Restaurant, pizzeria, café",
      bar: "Bar ou pub",
      hotel: "Hôtel, B&B, ferme-auberge",
      beauty: "Salon de beauté, barbier",
      auto: "Garage, pneus, lavage auto",
      fitness: "Salle de sport, studio fitness",
    },
    ui: {
      kicker: "POUR VOTRE ACTIVITÉ",
      title: "Quel type d'activité avez-vous ?",
      hint: "Choisissez, et nous afficherons d'abord les outils adaptés.",
      other: "Autre activité",
      otherNote: "Pas dans la liste ? Dites-nous ce que vous faites et nous vous proposerons ce qui convient.",
      otherCta: "Parlez-nous de votre activité",
      recommended: "RECOMMANDÉS POUR VOUS",
      more: "AUTRES OUTILS",
      showAll: "Afficher tous les outils",
    },
  },
  es: {
    labels: {
      restaurant: "Restaurante, pizzería, cafetería",
      bar: "Bar o pub",
      hotel: "Hotel, B&B, agroturismo",
      beauty: "Salón de belleza, barbería",
      auto: "Taller, neumáticos, lavado de coches",
      fitness: "Gimnasio, estudio de fitness",
    },
    ui: {
      kicker: "PARA TU NEGOCIO",
      title: "¿Qué tipo de negocio tienes?",
      hint: "Elige uno y te mostraremos primero las herramientas que encajan.",
      other: "Otro negocio",
      otherNote: "¿No está en la lista? Cuéntanos a qué te dedicas y te sugeriremos lo que encaja.",
      otherCta: "Cuéntanos sobre tu negocio",
      recommended: "RECOMENDADO PARA TI",
      more: "OTRAS HERRAMIENTAS",
      showAll: "Mostrar todas las herramientas",
    },
  },
  pt: {
    labels: {
      restaurant: "Restaurante, pizzaria, café",
      bar: "Bar ou pub",
      hotel: "Hotel, B&B, turismo rural",
      beauty: "Salão de beleza, barbearia",
      auto: "Oficina, pneus, lavagem auto",
      fitness: "Ginásio, estúdio de fitness",
    },
    ui: {
      kicker: "PARA O SEU NEGÓCIO",
      title: "Que tipo de negócio tem?",
      hint: "Escolha um e mostramos primeiro as ferramentas adequadas.",
      other: "Outro negócio",
      otherNote: "Não está na lista? Diga-nos o que faz e sugerimos o que se adapta.",
      otherCta: "Fale-nos do seu negócio",
      recommended: "RECOMENDADO PARA SI",
      more: "OUTRAS FERRAMENTAS",
      showAll: "Mostrar todas as ferramentas",
    },
  },
  nl: {
    labels: {
      restaurant: "Restaurant, pizzeria, café",
      bar: "Bar of pub",
      hotel: "Hotel, B&B, agrotoerisme",
      beauty: "Schoonheidssalon, barbershop",
      auto: "Garage, bandenservice, autowasserette",
      fitness: "Sportschool, fitnessstudio",
    },
    ui: {
      kicker: "VOOR UW BEDRIJF",
      title: "Wat voor bedrijf heeft u?",
      hint: "Kies er een en we tonen eerst de tools die passen.",
      other: "Ander bedrijf",
      otherNote: "Staat u er niet bij? Vertel wat u doet en we stellen voor wat past.",
      otherCta: "Vertel over uw bedrijf",
      recommended: "AANBEVOLEN VOOR U",
      more: "OVERIGE TOOLS",
      showAll: "Alle tools tonen",
    },
  },
  zh: {
    labels: {
      restaurant: "餐厅、披萨店、咖啡馆",
      bar: "酒吧或酒馆",
      hotel: "酒店、民宿、农家乐",
      beauty: "美容院、理发店",
      auto: "汽修厂、轮胎店、洗车店",
      fitness: "健身房、健身工作室",
    },
    ui: {
      kicker: "适合您的生意",
      title: "您经营什么类型的生意？",
      hint: "选择后，我们会优先展示适合您的工具。",
      other: "其他生意",
      otherNote: "列表里没有？告诉我们您做什么，我们会推荐合适的工具。",
      otherCta: "介绍一下您的生意",
      recommended: "为您推荐",
      more: "其他工具",
      showAll: "显示全部工具",
    },
  },
  ar: {
    labels: {
      restaurant: "مطعم، بيتزيريا، مقهى",
      bar: "بار أو حانة",
      hotel: "فندق، مبيت وإفطار، سياحة ريفية",
      beauty: "صالون تجميل، حلاق",
      auto: "ورشة سيارات، إطارات، مغسلة سيارات",
      fitness: "نادٍ رياضي، استوديو لياقة",
    },
    ui: {
      kicker: "لنشاطك التجاري",
      title: "ما نوع نشاطك التجاري؟",
      hint: "اختر نوعًا وسنعرض لك الأدوات المناسبة أولًا.",
      other: "نشاط آخر",
      otherNote: "غير موجود في القائمة؟ أخبرنا بما تعمله وسنقترح ما يناسبك.",
      otherCta: "أخبرنا عن نشاطك",
      recommended: "موصى به لك",
      more: "أدوات أخرى",
      showAll: "عرض كل الأدوات",
    },
  },
  ja: {
    labels: {
      restaurant: "レストラン・ピザ店・カフェ",
      bar: "バー・パブ",
      hotel: "ホテル・B&B・農家民宿",
      beauty: "美容院・理容室",
      auto: "自動車整備・タイヤ店・洗車",
      fitness: "ジム・フィットネススタジオ",
    },
    ui: {
      kicker: "あなたのビジネスに",
      title: "どんなお店・事業ですか？",
      hint: "選ぶと、合うツールを先に表示します。",
      other: "その他の事業",
      otherNote: "一覧にない場合は、事業内容を教えてください。合うツールをご提案します。",
      otherCta: "事業について相談する",
      recommended: "おすすめ",
      more: "その他のツール",
      showAll: "すべてのツールを表示",
    },
  },
};

export const getPack = (lang: string): Pack => PACKS[lang] ?? en;

const KEY = "kadex_business";
const VIEWED = "kadex_viewed";
export const BUSINESS_EVENT = "kadex-business";

export function readBusiness(): BusinessId | "other" | null {
  try {
    const v = localStorage.getItem(KEY);
    return v && (v === "other" || BUSINESSES.some((b) => b.id === v)) ? (v as BusinessId | "other") : null;
  } catch {
    return null;
  }
}
export function writeBusiness(v: BusinessId | "other" | null) {
  try {
    if (v) localStorage.setItem(KEY, v);
    else localStorage.removeItem(KEY);
  } catch {}
  window.dispatchEvent(new Event(BUSINESS_EVENT));
}
export function readViewed(): string[] {
  try {
    return JSON.parse(localStorage.getItem(VIEWED) || "[]");
  } catch {
    return [];
  }
}
export function markViewed(slug: string) {
  try {
    const v = readViewed().filter((s) => s !== slug);
    v.push(slug);
    localStorage.setItem(VIEWED, JSON.stringify(v.slice(-20)));
  } catch {}
}

/** Список «інші продукти» для сторінки продукту: сусіди за змістом, потім за бізнесом; переглянуті йдуть у кінець. */
export function pickOthers(current: string, all: string[], business: BusinessId | "other" | null, viewed: string[], count = 3): string[] {
  const biz = BUSINESSES.find((b) => b.id === business);
  const fits = (s: string) => !biz || biz.rec.includes(s);
  const rank = new Map<string, number>();
  RELATED[current]?.forEach((s, i) => rank.set(s, i));
  const candidates = all.filter((s) => s !== current && fits(s));
  const pool = candidates.length >= count ? candidates : all.filter((s) => s !== current);
  const seen = new Set(viewed);
  return [...pool]
    .sort((a, b) => {
      const va = seen.has(a) ? 1 : 0;
      const vb = seen.has(b) ? 1 : 0;
      if (va !== vb) return va - vb;
      return (rank.get(a) ?? 99) - (rank.get(b) ?? 99);
    })
    .slice(0, count);
}
