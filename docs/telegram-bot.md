# KADEX Bot — Telegram-пульт

Що робить: нові заявки з форми сайту (з файлами) → картка в Telegram з кнопками
«Прийняти / Відхилити», «WhatsApp» (готовий текст італійською), «Виставити рахунок»
(Stripe Payment Link з client_reference_id), «Оплачено» (автоматично через Stripe webhook
або вручну), «Виконано». Оплати бази з сайту теж приходять карткою з нагадуванням «надіслати за 24 год».
Щодня о 8:00 (Італія) — зведення. Команди: /leads, /summary, /help.

## Налаштування (один раз, ~10 хв)
1. Telegram → @BotFather → /newbot → скопіюй токен.
2. Vercel → replyai-site → Storage / Marketplace → Upstash Redis (Free) → Connect to project
   (сам додасть KV_REST_API_URL і KV_REST_API_TOKEN).
3. Vercel → Settings → Environment Variables (Production):
   - TELEGRAM_BOT_TOKEN — токен з кроку 1
   - TELEGRAM_WEBHOOK_SECRET — будь-який довгий рядок (лише латиниця/цифри)
   - CRON_SECRET — будь-який довгий рядок
4. Redeploy. Відкрий https://kadex.vip/api/telegram/setup?secret=<TELEGRAM_WEBHOOK_SECRET>
5. Напиши боту /start → він відповість chat id → додай TELEGRAM_CHAT_ID → Redeploy.
6. Stripe → Developers → Webhooks → Add endpoint https://kadex.vip/api/stripe/webhook,
   подія checkout.session.completed → Signing secret у STRIPE_WEBHOOK_SECRET → Redeploy.
7. (Пізніше) Payment Links для KADEX Menu / сайту → STRIPE_LINK_MENU, STRIPE_LINK_SITE, STRIPE_LINK_GOOGLE.
   Для бази вже є посилання за замовчуванням.

Без env-змінних код нічого не робить, сайт працює як раніше.

## Для інших частин сайту
- `notifyNewLead({...})` з `lib/leads.ts` — викликати з роуту форми.
- `notifyAdmin(text, keyboard?)`, `sendDocument(urlOrBlob, filename, caption?)` з `lib/telegram.ts`.
- `lib/kv.ts` — Upstash REST без SDK.
