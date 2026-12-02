# KADEX Bot — Telegram-пульт

Що робить: нові заявки з форми сайту (з файлами) → картка в Telegram з кнопками
«Прийняти / Відхилити», «WhatsApp» (готовий текст італійською), «Виставити рахунок»
(Stripe Payment Link з client_reference_id), «Оплачено» (автоматично через Stripe webhook
або вручну), «Виконано». Оплати бази з сайту теж приходять карткою з нагадуванням «надіслати за 24 год».
Щодня о 8:00 (Італія) — зведення. Команди: /leads, /summary, /shop, /help.

**Для клієнтів (будь-хто, будь-яка країна):** /start → каталог KADEX мовою Telegram (EN/UK/IT/PL):
KADEX Menu, Google-профіль, база Польщі (купити одразу через Stripe), база під замовлення,
ReplyAI і TurniFlow («Повідомити про запуск»). «Залишити заявку» → клієнт надсилає контакт або текст →
картка приходить Андрію з кнопкою «Telegram». Після оплати клієнт отримує підтвердження в боті.
На сайті зʼявляється кнопка «Відкрити в Telegram», коли задано NEXT_PUBLIC_TELEGRAM_BOT.

## Налаштування (один раз, ~10 хв)
1. Telegram → @BotFather → /newbot → скопіюй токен.
2. Vercel → replyai-site → Storage / Marketplace → Upstash Redis (Free) → Connect to project
   (сам додасть KV_REST_API_URL і KV_REST_API_TOKEN).
3. Vercel → Settings → Environment Variables (Production):
   - TELEGRAM_BOT_TOKEN — токен з кроку 1
   - TELEGRAM_WEBHOOK_SECRET — будь-який довгий рядок (лише латиниця/цифри)
   - CRON_SECRET — будь-який довгий рядок
4. Redeploy. Відкрий https://kadex.vip/api/telegram/setup?secret=<TELEGRAM_WEBHOOK_SECRET>
5. Напиши боту /id → він відповість chat id → додай TELEGRAM_CHAT_ID і
   NEXT_PUBLIC_TELEGRAM_BOT (імʼя бота без @) → Redeploy → ще раз відкрий посилання з кроку 4.
6. Stripe → Developers → Webhooks → Add endpoint https://kadex.vip/api/stripe/webhook,
   подія checkout.session.completed → Signing secret у STRIPE_WEBHOOK_SECRET → Redeploy.
7. (Пізніше) Payment Links для KADEX Menu / сайту → STRIPE_LINK_MENU, STRIPE_LINK_SITE, STRIPE_LINK_GOOGLE.
   Для бази вже є посилання за замовчуванням.

Без env-змінних код нічого не робить, сайт працює як раніше.

## Для інших частин сайту
- `notifyNewLead({...})` з `lib/leads.ts` — викликати з роуту форми.
- `notifyAdmin(text, keyboard?)`, `sendDocument(urlOrBlob, filename, caption?)` з `lib/telegram.ts`.
- `lib/kv.ts` — Upstash REST без SDK.

## Клієнтський пульт KADEX Menu (kadex.vip/c/<токен>)
Особиста сторінка для власника закладу без пароля: статус, дані закладу, фото/PDF меню,
лого й фото, правки, схвалення превʼю, оплата карткою (Stripe Checkout). Італійська + англійська.
Кожна дія клієнта → повідомлення в Telegram з кнопкою «Відкрити пульт клієнта», фото меню
приходять у Telegram файлом. Щодня cron надсилає Андрію нагадування з готовим текстом і кнопкою
WhatsApp (клієнтам автоматично нічого не пишемо).

Додатково до кроків вище:
8. Vercel → replyai-site → Storage → Create → Blob (Private) → Connect to project
   (додасть BLOB_READ_WRITE_TOKEN). Без нього фото меню не збережуться.
9. STRIPE_SECRET_KEY: для перевірки — тестовий sk_test_…; live-ключ лише після «так».
10. (Необовʼязково) NEXT_PUBLIC_SITE_URL, за замовчуванням https://www.kadex.vip.

Функції для бота (lib/clients.ts): createClient, listClients, getClient, setStatus,
setPreviewUrl, setLiveUrl, setPrice, markRequestDone, markPaid, clientUrl.
Статуси: new → in_progress → review ⇄ changes → awaiting_payment → paid → live.

## Mini App (kadex.vip/tg)
Застосунок усередині Telegram: каталог продуктів (тексти з сайту, 12 мов), демо KADEX Menu (клієнт вставляє меню або фото),
приклади Services, заявка / «Повідомити про запуск», купівля бази Польщі, «Мої замовлення» з кнопкою «Оплатити».
Усе йде в ту саму базу й ті самі картки в пульті. Підпис initData перевіряється на сервері токеном бота.
Нових змінних не треба. Після Redeploy відкрий ще раз `/api/telegram/setup?secret=…`: він поставить кнопку меню бота «KADEX»
(відкриває /tg), а в /start зʼявиться кнопка «Відкрити застосунок».
Без Telegram сторінка /tg відкривається як звичайний сайт (для перегляду), але заявки приймає лише з Telegram.
