# NeuroFocus

Мобильное приложение для чтения, в котором звуковой фон меняется вслед за сценой книги. Читатель видит текст глазами, звук создаёт среду. Привязка идёт к сцене, а не к слову.

LLM используется только офлайн, для разметки текста. Во время чтения обращений к моделям нет.

## Состояние

Фактическое состояние кода описано в [PROJECT_STATUS_AUDIT.md](PROJECT_STATUS_AUDIT.md): каждое утверждение там опирается на строку кода или вывод команды. На момент аудита воспроизведение звука по разметке ни разу не наблюдалось, а вместо эмбиента стояли демо-треки SoundHelix.

Польза адаптивного звука для чтения остаётся гипотезой, A/B-теста ещё не было.

## Структура

| Путь | Что внутри |
|---|---|
| `mobile_app/` | Приложение: Expo 54, React Native, TypeScript, Zustand, expo-av, Supabase |
| `web_app/` | Лендинг: Next.js 16, Tailwind 4 |
| `docs/` | Концепция, карта модулей, научная база |
| `designs/` | Макеты и `DESIGN.md` |
| `wiki/`, `raw/` | База знаний и исходные материалы |
| `HANDOFF.md` | Передача контекста, июль 2026 |
| `CLAUDE.md` | Правила для Claude Code |

Документы в `docs/` написаны в мае 2026. Если они расходятся с аудитом или `HANDOFF.md`, верить нужно более позднему документу.

## Запуск приложения

Нужны Node.js и Expo Go на телефоне.

1. Создать `mobile_app/.env`:

   ```
   EXPO_PUBLIC_SUPABASE_URL=...
   EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=...
   ```

2. Запустить:

   ```bash
   cd mobile_app
   npm install
   npm start
   ```

Терминал покажет QR-код, его нужно открыть через Expo Go.

Импорт книг описан в [mobile_app/content/README.md](mobile_app/content/README.md). Для него нужен `mobile_app/.env.local` с `SUPABASE_URL` и `SUPABASE_SERVICE_ROLE_KEY`. Файлы `.env` в git не попадают.

## Запуск лендинга

```bash
cd web_app
npm install
npm run dev
```

Сайт откроется на http://localhost:3000.

## Критический путь MVP

M1 (Smart Reader Core) → M7 (Soundscape Engine) → M8 (Emotional Mirror). Все 18 модулей описаны в [docs/NEUROFOCUS_ECOSYSTEM.md](docs/NEUROFOCUS_ECOSYSTEM.md).
