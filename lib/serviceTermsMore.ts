// Переклади блоку цін і процесу для DE, FR, ES, PT, NL, ZH, AR, JA.
import type { ServiceTerms } from "./serviceTerms";
type M = "de" | "fr" | "es" | "pt" | "nl" | "zh" | "ar" | "ja";

export const TITLE_MORE: Record<M, string> = {
  de: "SO FUNKTIONIERT ES: BESTELLUNG, ZAHLUNG, UMSETZUNG",
  fr: "COMMENT ÇA MARCHE : COMMANDE, PAIEMENT, LIVRAISON",
  es: "CÓMO FUNCIONA: PEDIDO, PAGO, ENTREGA",
  pt: "COMO FUNCIONA: PEDIDO, PAGAMENTO, ENTREGA",
  nl: "ZO WERKT HET: BESTELLEN, BETALEN, LEVEREN",
  zh: "流程：下单、付款、交付",
  ar: "كيف يعمل: الطلب والدفع والتسليم",
  ja: "ご利用の流れ：お申し込み、お支払い、納品",
};

export const TERMS_MORE: Record<string, Record<M, ServiceTerms>> = {
  maps: {
    de: {
      pricing: "50 € für Einrichtung oder Korrektur des Profils · 90 €, wenn wir es neu anlegen · Mit KADEX Menu: immer 50 €",
      steps: [
        "Anfrage mit Firmenname und Stadt senden. Wir antworten innerhalb eines Tages mit einem Festpreis.",
        "Zahlung per Karte über einen sicheren Stripe-Link. Die Arbeit beginnt nach der Zahlung.",
        "Sie fügen KADEX als Manager Ihres Google-Profils hinzu. Ein Passwort verlangen wir nie.",
        "Innerhalb von 3 Werktagen vervollständigen wir das Profil: Öffnungszeiten, Fotos, Kategorien, Beschreibung, Links.",
        "Sie prüfen das Ergebnis. Eine Korrekturrunde ist inklusive.",
      ],
      note: "Wir versprechen keine Platzierung bei Google: Wir machen das Profil vollständig und korrekt, und genau das hilft.",
    },
    fr: {
      pricing: "50 € pour configurer ou corriger la fiche · 90 € si nous la créons de zéro · Avec KADEX Menu : toujours 50 €",
      steps: [
        "Envoyez une demande avec le nom de l'entreprise et la ville. Nous répondons sous un jour avec un prix ferme.",
        "Paiement par carte via un lien Stripe sécurisé. Le travail commence après le paiement.",
        "Vous ajoutez KADEX comme gestionnaire de votre fiche Google. Nous ne demandons jamais de mot de passe.",
        "Sous 3 jours ouvrés, nous complétons la fiche : horaires, photos, catégories, description, liens.",
        "Vous vérifiez le résultat. Un tour de corrections est inclus.",
      ],
      note: "Nous ne promettons pas de classement sur Google : nous rendons la fiche complète et correcte, c'est ce qui aide.",
    },
    es: {
      pricing: "50 € para configurar o arreglar el perfil · 90 € si lo creamos desde cero · Con KADEX Menu: siempre 50 €",
      steps: [
        "Envíe una solicitud con el nombre del negocio y la ciudad. Respondemos en un día con un precio cerrado.",
        "Pago con tarjeta mediante un enlace seguro de Stripe. Empezamos tras el pago.",
        "Usted añade a KADEX como administrador de su perfil de Google. Nunca pedimos contraseñas.",
        "En un máximo de 3 días laborables completamos el perfil: horarios, fotos, categorías, descripción, enlaces.",
        "Usted revisa el resultado. Una ronda de correcciones está incluida.",
      ],
      note: "No prometemos una posición en Google: dejamos el perfil completo y correcto, que es lo que ayuda.",
    },
    pt: {
      pricing: "50 € para configurar ou corrigir o perfil · 90 € se o criarmos de raiz · Com KADEX Menu: sempre 50 €",
      steps: [
        "Envie um pedido com o nome do negócio e a cidade. Respondemos em um dia com um preço fixo.",
        "Pagamento por cartão através de um link seguro da Stripe. Começamos depois do pagamento.",
        "Você adiciona a KADEX como gestora do seu perfil do Google. Nunca pedimos palavras-passe.",
        "Em até 3 dias úteis completamos o perfil: horários, fotos, categorias, descrição, links.",
        "Você verifica o resultado. Uma ronda de correções está incluída.",
      ],
      note: "Não prometemos posição no Google: deixamos o perfil completo e correto, que é o que ajuda.",
    },
    nl: {
      pricing: "€ 50 voor het instellen of herstellen van het profiel · € 90 als wij het nieuw aanmaken · Met KADEX Menu: altijd € 50",
      steps: [
        "Stuur een aanvraag met bedrijfsnaam en plaats. Binnen een dag antwoorden wij met een vaste prijs.",
        "Betaal met kaart via een beveiligde Stripe-link. Wij beginnen na de betaling.",
        "U voegt KADEX toe als beheerder van uw Google-profiel. Wij vragen nooit om een wachtwoord.",
        "Binnen 3 werkdagen maken wij het profiel compleet: openingstijden, foto's, categorieën, beschrijving, links.",
        "U controleert het resultaat. Eén correctieronde is inbegrepen.",
      ],
      note: "Wij beloven geen positie in Google: wij maken het profiel compleet en correct, en dat helpt.",
    },
    zh: {
      pricing: "设置或修复资料 50 欧元 · 从零创建 90 欧元 · 搭配 KADEX Menu 始终为 50 欧元",
      steps: [
        "提交申请，写明商家名称和城市。我们会在一天内回复固定报价。",
        "通过安全的 Stripe 链接刷卡付款。付款后开始工作。",
        "您将 KADEX 添加为 Google 商家资料的管理员。我们从不索要密码。",
        "3 个工作日内完善资料：营业时间、照片、类别、简介、链接。",
        "您检查结果。包含一轮修改。",
      ],
      note: "我们不承诺 Google 排名：我们把资料做得完整、准确，这才是真正有帮助的。",
    },
    ar: {
      pricing: "50 € لإعداد الملف أو تصحيحه · 90 € إذا أنشأناه من الصفر · مع KADEX Menu: دائمًا 50 €",
      steps: [
        "أرسل طلبًا باسم نشاطك ومدينتك. نردّ خلال يوم بسعر ثابت.",
        "ادفع بالبطاقة عبر رابط Stripe آمن. نبدأ العمل بعد الدفع.",
        "تضيف KADEX كمدير لملفك على Google. لا نطلب كلمة المرور أبدًا.",
        "خلال 3 أيام عمل نكمل الملف: ساعات العمل والصور والفئات والوصف والروابط.",
        "تراجع النتيجة. جولة تعديلات واحدة مشمولة.",
      ],
      note: "لا نعد بترتيب معين في Google: نجعل الملف كاملًا وصحيحًا، وهذا هو ما يفيد فعلًا.",
    },
    ja: {
      pricing: "プロフィールの設定・修正 50 € · 新規作成は 90 € · KADEX Menu とご一緒なら常に 50 €",
      steps: [
        "店名と市区町村を添えてお申し込みください。1日以内に固定料金をご連絡します。",
        "安全な Stripe リンクからカードでお支払い。お支払い後に作業を開始します。",
        "Google プロフィールの管理者として KADEX を追加していただきます。パスワードは一切お聞きしません。",
        "3営業日以内に、営業時間・写真・カテゴリ・説明・リンクを整えます。",
        "ご確認ください。修正1回分は料金に含まれます。",
      ],
      note: "Google での順位はお約束しません。プロフィールを完全かつ正確にすることが、実際に効果のある対策です。",
    },
  },
  site: {
    de: {
      pricing: "Einseitige Website ab 350 € · Kleine Website bis 5 Seiten mit Buchungsformular 500–600 € · Hosting & Support ab 15–25 €/Monat (optional) · Domain ca. 10–15 €/Jahr, von Ihnen bezahlt",
      steps: [
        "Anfrage senden: was Sie machen, Stadt, Beispiele gefallender Websites. Wir antworten innerhalb eines Tages mit einem Festpreis.",
        "50 % per Karte über einen Stripe-Link zahlen. Die Arbeit beginnt nach der Anzahlung.",
        "Sie schicken Texte, Fotos und Logo (oder wir helfen beim Schreiben). Passwörter verlangen wir nie.",
        "Erste Version in 5–7 Werktagen, auf einem privaten Vorschau-Link.",
        "Eine Korrekturrunde inklusive. Nach Freigabe zahlen Sie die restlichen 50 % und wir veröffentlichen die Seite auf Ihrer Domain.",
      ],
      note: "Inhalte und Domain gehören Ihnen. Hosting und Updates nach dem Start sind optional und monatlich kündbar.",
    },
    fr: {
      pricing: "Site d'une page à partir de 350 € · Petit site jusqu'à 5 pages avec formulaire de réservation 500–600 € · Hébergement et support à partir de 15–25 €/mois (en option) · Domaine environ 10–15 €/an, à votre charge",
      steps: [
        "Envoyez une demande : votre activité, la ville, des exemples de sites qui vous plaisent. Réponse sous un jour avec un prix ferme.",
        "Payez 50 % par carte via un lien Stripe. Le travail commence après l'acompte.",
        "Vous envoyez textes, photos et logo (ou nous aidons à les rédiger). Nous ne demandons jamais de mot de passe.",
        "Première version en 5 à 7 jours ouvrés, sur un lien d'aperçu privé.",
        "Un tour de corrections inclus. Après validation, vous payez les 50 % restants et nous publions le site sur votre domaine.",
      ],
      note: "Le contenu et le domaine vous appartiennent. L'hébergement et les mises à jour après le lancement sont facultatifs, mois par mois.",
    },
    es: {
      pricing: "Web de una página desde 350 € · Web pequeña de hasta 5 páginas con formulario de reservas 500–600 € · Alojamiento y soporte desde 15–25 €/mes (opcional) · Dominio unos 10–15 €/año, a su cargo",
      steps: [
        "Envíe una solicitud: a qué se dedica, ciudad, ejemplos de webs que le gustan. Respondemos en un día con un precio cerrado.",
        "Pague el 50 % con tarjeta mediante un enlace de Stripe. Empezamos tras el anticipo.",
        "Usted envía textos, fotos y logo (o le ayudamos a redactarlos). Nunca pedimos contraseñas.",
        "Primera versión en 5–7 días laborables, en un enlace de vista previa privado.",
        "Una ronda de correcciones incluida. Tras la aprobación paga el 50 % restante y publicamos la web en su dominio.",
      ],
      note: "El contenido y el dominio son suyos. El alojamiento y las actualizaciones tras el lanzamiento son opcionales, mes a mes.",
    },
    pt: {
      pricing: "Site de uma página desde 350 € · Site pequeno até 5 páginas com formulário de reservas 500–600 € · Alojamento e suporte desde 15–25 €/mês (opcional) · Domínio cerca de 10–15 €/ano, a seu cargo",
      steps: [
        "Envie um pedido: o que faz, cidade, exemplos de sites de que gosta. Respondemos em um dia com um preço fixo.",
        "Pague 50 % por cartão através de um link da Stripe. Começamos após o sinal.",
        "Você envia textos, fotos e logótipo (ou ajudamos a escrevê-los). Nunca pedimos palavras-passe.",
        "Primeira versão em 5–7 dias úteis, num link de pré-visualização privado.",
        "Uma ronda de correções incluída. Após a aprovação paga os 50 % restantes e publicamos o site no seu domínio.",
      ],
      note: "O conteúdo e o domínio são seus. O alojamento e as atualizações após o lançamento são opcionais, mês a mês.",
    },
    nl: {
      pricing: "Eenpagina-site vanaf € 350 · Kleine site tot 5 pagina's met reserveringsformulier € 500–600 · Hosting en support vanaf € 15–25/maand (optioneel) · Domein ca. € 10–15/jaar, door u betaald",
      steps: [
        "Stuur een aanvraag: wat u doet, plaats, voorbeelden van sites die u mooi vindt. Binnen een dag antwoorden wij met een vaste prijs.",
        "Betaal 50% met kaart via een Stripe-link. Wij beginnen na de aanbetaling.",
        "U stuurt teksten, foto's en logo (of wij helpen met schrijven). Wij vragen nooit om wachtwoorden.",
        "Eerste versie in 5–7 werkdagen, op een privé voorbeeldlink.",
        "Eén correctieronde inbegrepen. Na goedkeuring betaalt u de resterende 50% en publiceren wij de site op uw domein.",
      ],
      note: "Inhoud en domein zijn van u. Hosting en updates na de lancering zijn optioneel, per maand opzegbaar.",
    },
    zh: {
      pricing: "单页网站 350 欧元起 · 最多 5 页并带预订表单的小型网站 500–600 欧元 · 托管与维护 15–25 欧元/月起（可选）· 域名约 10–15 欧元/年，由您支付",
      steps: [
        "提交申请：您的业务、城市，以及喜欢的网站示例。我们会在一天内回复固定报价。",
        "通过 Stripe 链接刷卡支付 50%。收到定金后开始工作。",
        "您提供文字、照片和标志（或由我们协助撰写）。我们从不索要密码。",
        "5–7 个工作日内完成初稿，通过私密预览链接查看。",
        "包含一轮修改。确认后支付剩余 50%，我们将网站发布到您的域名。",
      ],
      note: "内容和域名归您所有。上线后的托管和更新为可选服务，按月计费。",
    },
    ar: {
      pricing: "موقع من صفحة واحدة ابتداءً من 350 € · موقع صغير حتى 5 صفحات مع نموذج حجز 500–600 € · الاستضافة والدعم ابتداءً من 15–25 €/شهر (اختياري) · النطاق نحو 10–15 €/سنة على حسابك",
      steps: [
        "أرسل طلبًا: نشاطك ومدينتك وأمثلة لمواقع تعجبك. نردّ خلال يوم بسعر ثابت.",
        "ادفع 50% بالبطاقة عبر رابط Stripe. نبدأ بعد الدفعة المقدمة.",
        "ترسل النصوص والصور والشعار (أو نساعدك في كتابتها). لا نطلب كلمات المرور أبدًا.",
        "النسخة الأولى خلال 5–7 أيام عمل، على رابط معاينة خاص.",
        "جولة تعديلات واحدة مشمولة. بعد الموافقة تدفع الـ50% المتبقية وننشر الموقع على نطاقك.",
      ],
      note: "المحتوى والنطاق ملكك. الاستضافة والتحديثات بعد الإطلاق اختيارية وشهرية.",
    },
    ja: {
      pricing: "1ページのサイト 350 €から · 予約フォーム付き最大5ページの小規模サイト 500–600 € · ホスティング・サポート 15–25 €/月から（任意）· ドメインは年10–15 €程度、お客様負担",
      steps: [
        "事業内容、市区町村、好きなサイトの例を添えてお申し込みください。1日以内に固定料金をご連絡します。",
        "Stripe リンクからカードで50%をお支払い。着手金のお支払い後に作業を開始します。",
        "文章・写真・ロゴをお送りください（文章作成のお手伝いも可能）。パスワードは一切お聞きしません。",
        "5〜7営業日で初稿を、非公開のプレビューリンクでご確認いただけます。",
        "修正1回分は料金に含まれます。承認後に残り50%をお支払いいただき、お客様のドメインで公開します。",
      ],
      note: "コンテンツとドメインはお客様のものです。公開後のホスティングと更新は任意で、月単位でご契約いただけます。",
    },
  },
  social: {
    de: {
      pricing: "Ab 149 €/Monat · 12 Beiträge im Monat auf Instagram und Facebook · Ohne Vertrag, monatlich kündbar · Werbebudget nicht enthalten",
      steps: [
        "Anfrage senden: Unternehmen, Stadt, wofür Sie bekannt sein möchten. Wir antworten innerhalb eines Tages.",
        "Kostenloser erster Schritt: Wir sehen uns Ihre Seiten an und schlagen einen Inhaltsplan für den ersten Monat vor.",
        "Den ersten Monat zahlen Sie per Karte über einen Stripe-Link. Weitere Monate werden monatlich berechnet.",
        "Sie schicken Fotos und Neuigkeiten, wenn Sie welche haben. Wir gestalten und planen die Beiträge. Sie geben den Plan vor der Veröffentlichung frei.",
        "Jeden Monat ein kurzer Bericht: was veröffentlicht wurde und welche Beiträge funktioniert haben.",
      ],
      note: "Wir veröffentlichen über die Meta Business Suite mit einer Rolle, die Sie uns geben, nie mit Ihrem Passwort. Wir versprechen keine Follower oder Verkäufe, sondern halten Ihre Seiten aktiv und einheitlich.",
    },
    fr: {
      pricing: "À partir de 149 €/mois · 12 publications par mois sur Instagram et Facebook · Sans engagement, arrêt possible chaque mois · Budget publicitaire non inclus",
      steps: [
        "Envoyez une demande : entreprise, ville, ce pour quoi vous voulez être connu. Nous répondons sous un jour.",
        "Première étape gratuite : nous regardons vos pages et proposons un plan de contenu pour le premier mois.",
        "Vous réglez le premier mois par carte via un lien Stripe. Les mois suivants sont facturés mensuellement.",
        "Vous envoyez photos et actualités quand vous en avez. Nous créons et programmons les publications. Vous validez le plan avant toute publication.",
        "Chaque mois, un court bilan : ce qui a été publié et ce qui a bien fonctionné.",
      ],
      note: "Nous publions via Meta Business Suite avec un rôle que vous nous donnez, jamais avec votre mot de passe. Nous ne promettons ni abonnés ni ventes : nous gardons vos pages actives et cohérentes.",
    },
    es: {
      pricing: "Desde 149 €/mes · 12 publicaciones al mes en Instagram y Facebook · Sin permanencia, se puede cancelar cualquier mes · Presupuesto publicitario no incluido",
      steps: [
        "Envíe una solicitud: negocio, ciudad, por qué quiere ser conocido. Respondemos en un día.",
        "Primer paso gratuito: revisamos sus páginas y proponemos un plan de contenidos para el primer mes.",
        "Paga el primer mes con tarjeta mediante un enlace de Stripe. Los meses siguientes se facturan mensualmente.",
        "Usted envía fotos y novedades cuando las tenga. Nosotros diseñamos y programamos las publicaciones. Usted aprueba el plan antes de publicar.",
        "Cada mes un breve informe: qué se publicó y qué publicaciones funcionaron.",
      ],
      note: "Publicamos mediante Meta Business Suite con un rol que usted nos da, nunca con su contraseña. No prometemos seguidores ni ventas: mantenemos sus páginas activas y coherentes.",
    },
    pt: {
      pricing: "Desde 149 €/mês · 12 publicações por mês no Instagram e no Facebook · Sem fidelização, cancela em qualquer mês · Orçamento de publicidade não incluído",
      steps: [
        "Envie um pedido: negócio, cidade, pelo que quer ser conhecido. Respondemos em um dia.",
        "Primeiro passo gratuito: vemos as suas páginas e propomos um plano de conteúdos para o primeiro mês.",
        "Paga o primeiro mês por cartão através de um link da Stripe. Os meses seguintes são faturados mensalmente.",
        "Você envia fotos e novidades quando as tiver. Nós criamos e agendamos as publicações. Você aprova o plano antes de publicar.",
        "Todos os meses um relatório curto: o que foi publicado e que publicações funcionaram.",
      ],
      note: "Publicamos através do Meta Business Suite com uma função que você nos atribui, nunca com a sua palavra-passe. Não prometemos seguidores nem vendas: mantemos as suas páginas ativas e coerentes.",
    },
    nl: {
      pricing: "Vanaf € 149/maand · 12 posts per maand op Instagram en Facebook · Geen contract, elke maand opzegbaar · Advertentiebudget niet inbegrepen",
      steps: [
        "Stuur een aanvraag: bedrijf, plaats, waar u bekend om wilt staan. Wij antwoorden binnen een dag.",
        "Gratis eerste stap: wij bekijken uw pagina's en stellen een contentplan voor de eerste maand voor.",
        "De eerste maand betaalt u met kaart via een Stripe-link. Volgende maanden worden maandelijks gefactureerd.",
        "U stuurt foto's en nieuws wanneer u die heeft. Wij ontwerpen en plannen de posts. U keurt het plan goed voordat er iets verschijnt.",
        "Elke maand een kort rapport: wat is gepubliceerd en welke posts werkten.",
      ],
      note: "Wij publiceren via Meta Business Suite met een rol die u ons geeft, nooit met uw wachtwoord. Wij beloven geen volgers of verkoop: wij houden uw pagina's actief en consistent.",
    },
    zh: {
      pricing: "149 欧元/月起 · 每月在 Instagram 和 Facebook 发布 12 条内容 · 无合同，可随时按月终止 · 不含广告预算",
      steps: [
        "提交申请：商家、城市，以及希望被大家记住的特点。我们会在一天内回复。",
        "免费第一步：我们查看您的主页，并为第一个月提出内容计划。",
        "第一个月通过 Stripe 链接刷卡支付，之后按月开具账单。",
        "有照片和动态时发给我们。我们负责设计和排期。发布前由您确认计划。",
        "每月一份简短报告：发布了什么，哪些内容效果好。",
      ],
      note: "我们通过 Meta Business Suite 使用您授予的角色发布，绝不使用您的密码。我们不承诺粉丝数或销量，只保证让您的主页保持活跃、风格一致。",
    },
    ar: {
      pricing: "ابتداءً من 149 €/شهر · 12 منشورًا شهريًا على إنستغرام وفيسبوك · بدون عقد ويمكن الإيقاف أي شهر · ميزانية الإعلانات غير مشمولة",
      steps: [
        "أرسل طلبًا: نشاطك ومدينتك وما تريد أن تُعرف به. نردّ خلال يوم.",
        "خطوة أولى مجانية: نراجع صفحاتك ونقترح خطة محتوى للشهر الأول.",
        "تدفع الشهر الأول بالبطاقة عبر رابط Stripe. الأشهر التالية تُفوتر شهريًا.",
        "ترسل الصور والأخبار عندما تتوفر. نصمم المنشورات ونجدولها. توافق على الخطة قبل نشر أي شيء.",
        "كل شهر تقرير قصير: ما نُشر وأي المنشورات نجحت.",
      ],
      note: "ننشر عبر Meta Business Suite بدور تمنحه لنا، وليس بكلمة مرورك أبدًا. لا نعد بمتابعين أو مبيعات، بل نُبقي صفحاتك نشطة ومتسقة.",
    },
    ja: {
      pricing: "月額 149 €から · InstagramとFacebookに月12投稿 · 契約縛りなし、いつでも月単位で解約可 · 広告費は含みません",
      steps: [
        "事業内容、市区町村、知ってもらいたい強みを添えてお申し込みください。1日以内にご返信します。",
        "最初のステップは無料です。ページを拝見し、初月のコンテンツプランをご提案します。",
        "初月は Stripe リンクからカードでお支払い。翌月以降は月ごとに請求します。",
        "写真やお知らせがあればお送りください。デザインと投稿予約は私たちが行います。公開前にプランをご承認いただきます。",
        "毎月、短いレポートをお送りします：投稿内容と反応のよかった投稿。",
      ],
      note: "投稿は、お客様に付与いただく権限で Meta Business Suite から行い、パスワードは使用しません。フォロワー数や売上はお約束せず、ページを活発で一貫した状態に保ちます。",
    },
  },
  pro: {
    de: {
      pricing: "490 € einmalig: KADEX Menu + KADEX Maps + einseitige KADEX Site (einzeln 550 €) · Hosting & Support ab 25 €/Monat (optional)",
      steps: [
        "Anfrage senden: Unternehmen, Stadt, was Sie schon haben. Wir antworten innerhalb eines Tages mit einem Festpreis.",
        "50 % per Karte über einen Stripe-Link zahlen. Die Arbeit beginnt nach der Anzahlung.",
        "Sie schicken Speisekarte oder Preisliste, Fotos und Logo. Eine Ansprechperson kümmert sich um alles. Passwörter verlangen wir nie.",
        "Lieferung in 7–10 Werktagen: Menü mit QR-Code, Google-Profil und Website, miteinander verknüpft.",
        "Eine Korrekturrunde inklusive. Nach Freigabe zahlen Sie die restlichen 50 % und alles geht online.",
      ],
      note: "Eine größere Website oder Social-Media-Betreuung kann zu den jeweiligen Preisen ergänzt werden.",
    },
    fr: {
      pricing: "490 € une fois : KADEX Menu + KADEX Maps + site d'une page KADEX Site (550 € séparément) · Hébergement et support à partir de 25 €/mois (en option)",
      steps: [
        "Envoyez une demande : entreprise, ville, ce que vous avez déjà. Réponse sous un jour avec un prix ferme.",
        "Payez 50 % par carte via un lien Stripe. Le travail commence après l'acompte.",
        "Vous envoyez menu ou tarifs, photos et logo. Un seul interlocuteur s'occupe de tout. Nous ne demandons jamais de mot de passe.",
        "Livraison en 7 à 10 jours ouvrés : menu avec QR code, fiche Google et site, reliés entre eux.",
        "Un tour de corrections inclus. Après validation, vous payez les 50 % restants et tout est mis en ligne.",
      ],
      note: "Un site plus grand ou la gestion des réseaux sociaux peuvent s'ajouter au forfait à leurs tarifs.",
    },
    es: {
      pricing: "490 € pago único: KADEX Menu + KADEX Maps + web de una página KADEX Site (550 € por separado) · Alojamiento y soporte desde 25 €/mes (opcional)",
      steps: [
        "Envíe una solicitud: negocio, ciudad, lo que ya tiene. Respondemos en un día con un precio cerrado.",
        "Pague el 50 % con tarjeta mediante un enlace de Stripe. Empezamos tras el anticipo.",
        "Usted envía su carta o lista de precios, fotos y logo. Una sola persona de contacto se encarga de todo. Nunca pedimos contraseñas.",
        "Entrega en 7–10 días laborables: menú con QR, perfil de Google y web, enlazados entre sí.",
        "Una ronda de correcciones incluida. Tras la aprobación paga el 50 % restante y todo se publica.",
      ],
      note: "Una web más grande o la gestión de redes sociales se pueden añadir al paquete a sus propios precios.",
    },
    pt: {
      pricing: "490 € pagamento único: KADEX Menu + KADEX Maps + site de uma página KADEX Site (550 € em separado) · Alojamento e suporte desde 25 €/mês (opcional)",
      steps: [
        "Envie um pedido: negócio, cidade, o que já tem. Respondemos em um dia com um preço fixo.",
        "Pague 50 % por cartão através de um link da Stripe. Começamos após o sinal.",
        "Você envia o menu ou a lista de preços, fotos e logótipo. Uma única pessoa de contacto trata de tudo. Nunca pedimos palavras-passe.",
        "Entrega em 7–10 dias úteis: menu com QR, perfil do Google e site, ligados entre si.",
        "Uma ronda de correções incluída. Após a aprovação paga os 50 % restantes e tudo fica online.",
      ],
      note: "Um site maior ou a gestão das redes sociais podem ser acrescentados ao pacote pelos respetivos preços.",
    },
    nl: {
      pricing: "€ 490 eenmalig: KADEX Menu + KADEX Maps + eenpagina-site KADEX Site (€ 550 los) · Hosting en support vanaf € 25/maand (optioneel)",
      steps: [
        "Stuur een aanvraag: bedrijf, plaats, wat u al heeft. Binnen een dag antwoorden wij met een vaste prijs.",
        "Betaal 50% met kaart via een Stripe-link. Wij beginnen na de aanbetaling.",
        "U stuurt menu of prijslijst, foto's en logo. Eén aanspreekpunt regelt alles. Wij vragen nooit om wachtwoorden.",
        "Oplevering in 7–10 werkdagen: menu met QR, Google-profiel en site, onderling gekoppeld.",
        "Eén correctieronde inbegrepen. Na goedkeuring betaalt u de resterende 50% en alles gaat live.",
      ],
      note: "Een grotere site of social-mediabeheer kan tegen hun eigen prijzen aan het pakket worden toegevoegd.",
    },
    zh: {
      pricing: "一次性 490 欧元：KADEX Menu + KADEX Maps + 单页 KADEX Site（单买合计 550 欧元）· 托管与维护 25 欧元/月起（可选）",
      steps: [
        "提交申请：商家、城市，以及您已有的内容。我们会在一天内回复固定报价。",
        "通过 Stripe 链接刷卡支付 50%。收到定金后开始工作。",
        "您提供菜单或价目表、照片和标志。由一位专人对接全部事项。我们从不索要密码。",
        "7–10 个工作日交付：带二维码的菜单、Google 商家资料和网站，三者相互链接。",
        "包含一轮修改。确认后支付剩余 50%，全部上线。",
      ],
      note: "更大的网站或社交媒体代运营可按各自价格加入套餐。",
    },
    ar: {
      pricing: "490 € مرة واحدة: KADEX Menu + KADEX Maps + موقع KADEX Site من صفحة واحدة (550 € إذا اشتريتها منفصلة) · الاستضافة والدعم ابتداءً من 25 €/شهر (اختياري)",
      steps: [
        "أرسل طلبًا: نشاطك ومدينتك وما لديك بالفعل. نردّ خلال يوم بسعر ثابت.",
        "ادفع 50% بالبطاقة عبر رابط Stripe. نبدأ بعد الدفعة المقدمة.",
        "ترسل القائمة أو لائحة الأسعار والصور والشعار. شخص واحد للتواصل يتولى كل شيء. لا نطلب كلمات المرور أبدًا.",
        "التسليم خلال 7–10 أيام عمل: قائمة مع رمز QR وملف Google وموقع، مترابطة معًا.",
        "جولة تعديلات واحدة مشمولة. بعد الموافقة تدفع الـ50% المتبقية ويبدأ كل شيء.",
      ],
      note: "يمكن إضافة موقع أكبر أو إدارة وسائل التواصل إلى الباقة بأسعارها الخاصة.",
    },
    ja: {
      pricing: "一括 490 €：KADEX Menu + KADEX Maps + 1ページの KADEX Site（個別購入では 550 €）· ホスティング・サポート 25 €/月から（任意）",
      steps: [
        "事業内容、市区町村、すでにお持ちのものを添えてお申し込みください。1日以内に固定料金をご連絡します。",
        "Stripe リンクからカードで50%をお支払い。着手金のお支払い後に作業を開始します。",
        "メニューまたは料金表、写真、ロゴをお送りください。窓口は1名で、すべて対応します。パスワードは一切お聞きしません。",
        "7〜10営業日で納品：QRコード付きメニュー、Google プロフィール、サイトを相互にリンクします。",
        "修正1回分は料金に含まれます。承認後に残り50%をお支払いいただき、すべて公開します。",
      ],
      note: "より大きなサイトやSNS運用は、それぞれの料金でパッケージに追加できます。",
    },
  },
  services: {
    de: {
      pricing: "150–250 € einmalige Einrichtung · Hosting & Support 15–25 €/Monat (optional)",
      steps: [
        "Anfrage senden oder per WhatsApp schreiben: Art des Betriebs, Stadt, Leistungen und Preise (ein Foto der Preisliste genügt).",
        "Wir antworten innerhalb eines Tages mit einem Festpreis und einem privaten Demo-Link mit Ihren Leistungen.",
        "50 % per Karte über einen Stripe-Link zahlen. Die Arbeit beginnt nach der Anzahlung.",
        "Fertig in 2–4 Werktagen: Preisliste, Terminanfragen auf Ihr WhatsApp oder Telegram, QR-Code zum Ausdrucken.",
        "Eine Korrekturrunde inklusive. Nach Freigabe zahlen Sie die restlichen 50 %. Preise später ändern: einfach schreiben.",
      ],
    },
    fr: {
      pricing: "150–250 € de mise en place unique · Hébergement et support 15–25 €/mois (en option)",
      steps: [
        "Envoyez une demande ou écrivez sur WhatsApp : type d'activité, ville, prestations et tarifs (une photo de la liste suffit).",
        "Nous répondons sous un jour avec un prix ferme et un lien de démo privé avec vos prestations.",
        "Payez 50 % par carte via un lien Stripe. Le travail commence après l'acompte.",
        "Prêt en 2 à 4 jours ouvrés : liste de prix, demandes de rendez-vous sur votre WhatsApp ou Telegram, QR code à imprimer.",
        "Un tour de corrections inclus. Après validation, vous payez les 50 % restants. Pour changer les prix plus tard : écrivez-nous.",
      ],
    },
    es: {
      pricing: "150–250 € de puesta en marcha única · Alojamiento y soporte 15–25 €/mes (opcional)",
      steps: [
        "Envíe una solicitud o escriba por WhatsApp: tipo de negocio, ciudad, servicios y precios (basta una foto de la lista).",
        "Respondemos en un día con un precio cerrado y un enlace de demostración privado con sus servicios.",
        "Pague el 50 % con tarjeta mediante un enlace de Stripe. Empezamos tras el anticipo.",
        "Listo en 2–4 días laborables: lista de precios, solicitudes de cita en su WhatsApp o Telegram, código QR para imprimir.",
        "Una ronda de correcciones incluida. Tras la aprobación paga el 50 % restante. Cambiar precios después: solo escríbanos.",
      ],
    },
    pt: {
      pricing: "150–250 € de configuração única · Alojamento e suporte 15–25 €/mês (opcional)",
      steps: [
        "Envie um pedido ou escreva no WhatsApp: tipo de negócio, cidade, serviços e preços (basta uma foto da lista).",
        "Respondemos em um dia com um preço fixo e um link de demonstração privado com os seus serviços.",
        "Pague 50 % por cartão através de um link da Stripe. Começamos após o sinal.",
        "Pronto em 2–4 dias úteis: lista de preços, pedidos de marcação no seu WhatsApp ou Telegram, código QR para imprimir.",
        "Uma ronda de correções incluída. Após a aprovação paga os 50 % restantes. Alterar preços depois: basta escrever-nos.",
      ],
    },
    nl: {
      pricing: "€ 150–250 eenmalige set-up · Hosting en support € 15–25/maand (optioneel)",
      steps: [
        "Stuur een aanvraag of schrijf op WhatsApp: soort bedrijf, plaats, diensten en prijzen (een foto van de prijslijst volstaat).",
        "Binnen een dag antwoorden wij met een vaste prijs en een privé demolink met uw diensten.",
        "Betaal 50% met kaart via een Stripe-link. Wij beginnen na de aanbetaling.",
        "Klaar in 2–4 werkdagen: prijslijst, afspraakverzoeken op uw WhatsApp of Telegram, QR-code om af te drukken.",
        "Eén correctieronde inbegrepen. Na goedkeuring betaalt u de resterende 50%. Prijzen later wijzigen: stuur ons gewoon een bericht.",
      ],
    },
    zh: {
      pricing: "一次性设置 150–250 欧元 · 托管与维护 15–25 欧元/月（可选）",
      steps: [
        "提交申请或通过 WhatsApp 联系：业务类型、城市、服务项目与价格（拍一张价目表照片即可）。",
        "我们会在一天内回复固定报价，并提供含您服务项目的私密演示链接。",
        "通过 Stripe 链接刷卡支付 50%。收到定金后开始工作。",
        "2–4 个工作日完成：价目表、预约请求直达您的 WhatsApp 或 Telegram、可打印的二维码。",
        "包含一轮修改。确认后支付剩余 50%。以后改价格：直接给我们留言即可。",
      ],
    },
    ar: {
      pricing: "150–250 € إعداد لمرة واحدة · الاستضافة والدعم 15–25 €/شهر (اختياري)",
      steps: [
        "أرسل طلبًا أو راسلنا على WhatsApp: نوع النشاط والمدينة والخدمات والأسعار (تكفي صورة لقائمة الأسعار).",
        "نردّ خلال يوم بسعر ثابت ورابط عرض تجريبي خاص بخدماتك.",
        "ادفع 50% بالبطاقة عبر رابط Stripe. نبدأ بعد الدفعة المقدمة.",
        "جاهز خلال 2–4 أيام عمل: قائمة أسعار وطلبات حجز تصل إلى WhatsApp أو Telegram ورمز QR للطباعة.",
        "جولة تعديلات واحدة مشمولة. بعد الموافقة تدفع الـ50% المتبقية. لتغيير الأسعار لاحقًا: راسلنا فقط.",
      ],
    },
    ja: {
      pricing: "初期設定 150–250 €（一括）· ホスティング・サポート 15–25 €/月（任意）",
      steps: [
        "お申し込みまたは WhatsApp で、業種、市区町村、サービスと料金をお知らせください（料金表の写真で十分です）。",
        "1日以内に固定料金と、お客様のサービスを入れた非公開のデモリンクをご連絡します。",
        "Stripe リンクからカードで50%をお支払い。着手金のお支払い後に作業を開始します。",
        "2〜4営業日で完成：料金表、WhatsApp または Telegram に届く予約リクエスト、印刷用QRコード。",
        "修正1回分は料金に含まれます。承認後に残り50%をお支払いください。料金の変更は、メッセージをいただくだけです。",
      ],
    },
  },
};
