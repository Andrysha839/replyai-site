// Group Menu: ціна й процес (12 мов) + примітка про орієнтовні терміни для всіх послуг.
import type { ServiceTerms } from "./serviceTerms";

export const TIMING_NOTE: Record<string, string> = {
  en: "Delivery times are estimates and depend on how quickly you send us your materials and feedback.",
  uk: "Терміни орієнтовні й залежать від того, як швидко ви надішлете матеріали та відгуки.",
  it: "I tempi di consegna sono indicativi e dipendono da quanto velocemente ci inviate materiali e riscontri.",
  pl: "Terminy są orientacyjne i zależą od tego, jak szybko prześlesz materiały i uwagi.",
  de: "Die Lieferzeiten sind Richtwerte und hängen davon ab, wie schnell Sie uns Material und Feedback schicken.",
  fr: "Les délais sont indicatifs et dépendent de la rapidité avec laquelle vous nous envoyez documents et retours.",
  es: "Los plazos son orientativos y dependen de la rapidez con que nos envíe materiales y comentarios.",
  pt: "Os prazos são indicativos e dependem da rapidez com que nos enviar materiais e comentários.",
  nl: "Levertijden zijn indicatief en hangen af van hoe snel u materiaal en feedback aanlevert.",
  zh: "交付时间仅为预估，取决于您提供资料和反馈的速度。",
  ar: "مواعيد التسليم تقديرية وتعتمد على سرعة إرسالك للمواد وملاحظاتك.",
  ja: "納期は目安であり、素材やご確認の返信の早さによって前後します。",
};

export const GROUP: Record<string, ServiceTerms> = {
  en: {
    pricing: "€99 as an add-on to KADEX Menu · €150 on its own · Hosting & support optional",
    steps: [
      "Send a request: your venue, city and the dishes you offer to groups.",
      "We reply within a day with a fixed price and a private demo link.",
      "Pay 50% by card through a Stripe link. Work starts after the deposit.",
      "We build your group menus (for example 3–5 options) with a guest calculator and child rates, usually within a few working days.",
      "One round of corrections included. After approval you pay the remaining 50% and requests start arriving on your WhatsApp.",
    ],
  },
  uk: {
    pricing: "99 € як доповнення до KADEX Menu · 150 € окремо · Хостинг і підтримка за бажанням",
    steps: [
      "Надішліть заявку: ваш заклад, місто і страви, які пропонуєте для груп.",
      "Протягом доби відповімо з точною ціною та закритим демо-посиланням.",
      "Оплачуєте 50% карткою за посиланням Stripe. Починаємо після передоплати.",
      "Робимо групові меню (наприклад 3–5 варіантів) з калькулятором за кількістю гостей і дитячими цінами, зазвичай за кілька робочих днів.",
      "Один раунд правок входить у ціну. Після погодження платите решту 50%, і заявки починають надходити у ваш WhatsApp.",
    ],
  },
  it: {
    pricing: "99 € come aggiunta a KADEX Menu · 150 € da solo · Hosting e assistenza facoltativi",
    steps: [
      "Inviate una richiesta: il vostro locale, la città e i piatti che proponete ai gruppi.",
      "Rispondiamo entro un giorno con il prezzo fisso e un link demo privato.",
      "Pagate il 50% con carta tramite link Stripe. Iniziamo dopo l'acconto.",
      "Prepariamo i menu per gruppi (ad esempio 3–5 proposte) con calcolatore per numero di ospiti e prezzi bambini, di solito in pochi giorni lavorativi.",
      "Un giro di correzioni incluso. Dopo l'approvazione pagate il restante 50% e le richieste arrivano sul vostro WhatsApp.",
    ],
  },
  pl: {
    pricing: "99 € jako dodatek do KADEX Menu · 150 € osobno · Hosting i wsparcie opcjonalnie",
    steps: [
      "Wyślij zapytanie: Twój lokal, miasto i dania, które oferujesz grupom.",
      "W ciągu doby odpowiemy ze stałą ceną i prywatnym linkiem demo.",
      "Płacisz 50% kartą przez link Stripe. Zaczynamy po zaliczce.",
      "Przygotowujemy menu grupowe (np. 3–5 wariantów) z kalkulatorem liczby gości i cenami dla dzieci, zwykle w kilka dni roboczych.",
      "Jedna runda poprawek w cenie. Po akceptacji płacisz pozostałe 50%, a zapytania zaczynają wpływać na Twój WhatsApp.",
    ],
  },
  de: {
    pricing: "99 € als Ergänzung zu KADEX Menu · 150 € einzeln · Hosting & Support optional",
    steps: [
      "Anfrage senden: Ihr Lokal, Stadt und die Gerichte, die Sie Gruppen anbieten.",
      "Wir antworten innerhalb eines Tages mit einem Festpreis und einem privaten Demo-Link.",
      "50 % per Karte über einen Stripe-Link zahlen. Die Arbeit beginnt nach der Anzahlung.",
      "Wir erstellen Ihre Gruppenmenüs (z. B. 3–5 Varianten) mit Gästerechner und Kinderpreisen, in der Regel in wenigen Werktagen.",
      "Eine Korrekturrunde inklusive. Nach Freigabe zahlen Sie die restlichen 50 % und Anfragen kommen auf Ihr WhatsApp.",
    ],
  },
  fr: {
    pricing: "99 € en complément de KADEX Menu · 150 € seul · Hébergement et support en option",
    steps: [
      "Envoyez une demande : votre établissement, la ville et les plats proposés aux groupes.",
      "Nous répondons sous un jour avec un prix ferme et un lien de démo privé.",
      "Payez 50 % par carte via un lien Stripe. Le travail commence après l'acompte.",
      "Nous créons vos menus de groupe (par exemple 3 à 5 formules) avec calculateur selon le nombre d'invités et tarifs enfants, en général en quelques jours ouvrés.",
      "Un tour de corrections inclus. Après validation, vous payez les 50 % restants et les demandes arrivent sur votre WhatsApp.",
    ],
  },
  es: {
    pricing: "99 € como complemento de KADEX Menu · 150 € por separado · Alojamiento y soporte opcionales",
    steps: [
      "Envíe una solicitud: su local, la ciudad y los platos que ofrece a grupos.",
      "Respondemos en un día con un precio cerrado y un enlace de demostración privado.",
      "Pague el 50 % con tarjeta mediante un enlace de Stripe. Empezamos tras el anticipo.",
      "Creamos sus menús de grupo (por ejemplo 3–5 opciones) con calculadora por número de comensales y precios infantiles, normalmente en pocos días laborables.",
      "Una ronda de correcciones incluida. Tras la aprobación paga el 50 % restante y las solicitudes llegan a su WhatsApp.",
    ],
  },
  pt: {
    pricing: "99 € como complemento do KADEX Menu · 150 € em separado · Alojamento e suporte opcionais",
    steps: [
      "Envie um pedido: o seu espaço, a cidade e os pratos que oferece a grupos.",
      "Respondemos em um dia com um preço fixo e um link de demonstração privado.",
      "Pague 50 % por cartão através de um link da Stripe. Começamos após o sinal.",
      "Criamos os seus menus de grupo (por exemplo 3–5 opções) com calculadora por número de convidados e preços infantis, normalmente em poucos dias úteis.",
      "Uma ronda de correções incluída. Após a aprovação paga os 50 % restantes e os pedidos chegam ao seu WhatsApp.",
    ],
  },
  nl: {
    pricing: "€ 99 als aanvulling op KADEX Menu · € 150 los · Hosting en support optioneel",
    steps: [
      "Stuur een aanvraag: uw zaak, plaats en de gerechten die u aan groepen aanbiedt.",
      "Binnen een dag antwoorden wij met een vaste prijs en een privé demolink.",
      "Betaal 50% met kaart via een Stripe-link. Wij beginnen na de aanbetaling.",
      "Wij maken uw groepsmenu's (bijvoorbeeld 3–5 opties) met een gastenrekenmachine en kindertarieven, meestal binnen enkele werkdagen.",
      "Eén correctieronde inbegrepen. Na goedkeuring betaalt u de resterende 50% en aanvragen komen binnen op uw WhatsApp.",
    ],
  },
  zh: {
    pricing: "作为 KADEX Menu 的附加项 99 欧元 · 单独购买 150 欧元 · 托管与维护可选",
    steps: [
      "提交申请：您的店铺、城市，以及面向团体提供的菜品。",
      "我们会在一天内回复固定报价和私密演示链接。",
      "通过 Stripe 链接刷卡支付 50%。收到定金后开始工作。",
      "我们制作团体菜单（例如 3–5 种方案），含按人数计算的价格和儿童价，通常几个工作日内完成。",
      "包含一轮修改。确认后支付剩余 50%，预订请求将发送到您的 WhatsApp。",
    ],
  },
  ar: {
    pricing: "99 € كإضافة إلى KADEX Menu · 150 € بشكل مستقل · الاستضافة والدعم اختياريان",
    steps: [
      "أرسل طلبًا: مكانك ومدينتك والأطباق التي تقدمها للمجموعات.",
      "نردّ خلال يوم بسعر ثابت ورابط عرض تجريبي خاص.",
      "ادفع 50% بالبطاقة عبر رابط Stripe. نبدأ بعد الدفعة المقدمة.",
      "نُعدّ قوائم المجموعات (مثلًا 3–5 خيارات) مع حاسبة حسب عدد الضيوف وأسعار الأطفال، وغالبًا خلال بضعة أيام عمل.",
      "جولة تعديلات واحدة مشمولة. بعد الموافقة تدفع الـ50% المتبقية وتصل الطلبات إلى WhatsApp الخاص بك.",
    ],
  },
  ja: {
    pricing: "KADEX Menu への追加で 99 € · 単体では 150 € · ホスティング・サポートは任意",
    steps: [
      "店名、市区町村、団体向けに提供する料理を添えてお申し込みください。",
      "1日以内に固定料金と非公開のデモリンクをご連絡します。",
      "Stripe リンクからカードで50%をお支払い。着手金のお支払い後に作業を開始します。",
      "人数に応じた料金計算と子ども料金付きの団体メニュー（例：3〜5種類）を作成します。通常は数営業日です。",
      "修正1回分は料金に含まれます。承認後に残り50%をお支払いいただくと、リクエストが WhatsApp に届きます。",
    ],
  },
};
