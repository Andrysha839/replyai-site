# KADEX Bot — WhatsApp

Той самий магазин, що й у Telegram-боті, але у WhatsApp (Cloud API від Meta, без посередників).
Каталог (`lib/catalog.ts`), заявки, Stripe-посилання і база замовлень (Upstash) спільні.
Усі сповіщення приходять у Telegram-пульт Андрія.

**Для клієнта:** пише будь-що на номер KADEX → «Про нас» + кнопки «Продукти» / «Залишити заявку».
Продукти — список: KADEX Menu, Google-профіль, база Польщі (купити одразу через Stripe, безкоштовний зразок),
база під замовлення, ReplyAI і TurniFlow («Повідомити про запуск»). Мова за кодом країни
(+39 IT, +380 UA, +48 PL, інше EN), змінити: надіслати EN / IT / UA / PL.
Після оплати Stripe клієнт отримує підтвердження у WhatsApp.

**Для Андрія (у Telegram):**
- нова заявка з WhatsApp → картка з позначкою «🟢 WhatsApp-бот KADEX»;
- наступні повідомлення клієнта приходять під цю картку;
- **відповісти клієнту**: зробити Reply на картку або переслане повідомлення й написати текст → бот
  надішле його клієнту з номера KADEX (працює також для клієнтів Telegram-бота);
- «📤 Надіслати оплату в бот» на картці з рахунком → клієнт отримує кнопку оплати Stripe.

**Вартість:** API безкоштовний. Відповіді клієнту протягом 24 год після його повідомлення безкоштовні.
Писати першим можна лише шаблонами (платно, бот цього не робить). Після 24 год тиші відповідь
не пройде, бот у Telegram покаже «минуло 24 год».

## Налаштування (один раз, ~20 хв; Telegram-бот уже має працювати)
1. developers.facebook.com → My Apps → Create app → Other → Business → привʼязати до бізнес-портфоліо KADEX.
2. В app: Add product → WhatsApp → API Setup. Тут є безкоштовний тестовий номер
   (можна писати лише на до 5 номерів зі списку «To»: додай свій).
   Для клієнтів пізніше: Add phone number → окремий номер без звичайного WhatsApp, назва KADEX.
3. business.facebook.com → Settings → Users → System users → Add (Admin) → Assign assets: app + WhatsApp account →
   Generate token (never expires) з правами whatsapp_business_messaging, whatsapp_business_management.
4. Vercel → replyai-site → Settings → Environment Variables (Production), вставляєш сам, не в чат:
   - WHATSAPP_TOKEN — токен з кроку 3
   - WHATSAPP_PHONE_NUMBER_ID — Phone number ID з API Setup (не сам номер)
   - WHATSAPP_APP_SECRET — App settings → Basic → App secret
   - WHATSAPP_VERIFY_TOKEN — будь-який довгий рядок (латиниця/цифри)
   - NEXT_PUBLIC_WHATSAPP_NUMBER — номер бота цифрами з кодом країни (зʼявиться кнопка на сайті).
     Для тестового номера не додавати.
   Redeploy.
5. App → WhatsApp → Configuration → Webhook → Edit:
   Callback URL `https://kadex.vip/api/whatsapp/webhook`, Verify token = WHATSAPP_VERIFY_TOKEN → Verify and save →
   Webhook fields → `messages` → Subscribe.
6. Напиши «Ciao» на номер бота зі свого телефона → має прийти меню KADEX.

Без env-змінних код нічого не робить, сайт працює як раніше.
