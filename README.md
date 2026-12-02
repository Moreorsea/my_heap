# my_heap

Личный архив фильмов, сериалов, книг, статей и заметок.

Стек: **Nuxt 4** (SPA) + **Supabase** (Postgres + Auth) + **Prisma** (миграции) + **Capacitor (Android)** + **GitHub Pages**.

## Архитектура

- Фронт на **GitHub Pages** ходит в **Supabase** напрямую (без своего Node API).
- Вход по email/паролю; данные закрыты **RLS** (только `authenticated`).
- Prisma нужен для схемы/миграций/seed по `DATABASE_URL`.

## Быстрый старт

### 1. Проект Supabase

1. Создайте проект на [supabase.com](https://supabase.com).
2. **Settings → API**: скопируйте `Project URL` и `anon` `public` key.
3. **Settings → Database**: скопируйте URI (direct / session, порт `5432`) → `DATABASE_URL`.
4. **Authentication → Providers → Email**: для личного использования можно отключить
   *Confirm email*, чтобы сразу входить после регистрации.
5. После деплоя Pages добавьте Site URL:
   `https://moreorsea.github.io/my_heap`
   и Redirect URLs: `https://moreorsea.github.io/my_heap/**`

### 2. Env

```bash
cp .env.example .env
```

Заполните:

```env
DATABASE_URL="postgresql://postgres:...@db....supabase.co:5432/postgres"
NUXT_PUBLIC_SUPABASE_URL="https://....supabase.co"
NUXT_PUBLIC_SUPABASE_ANON_KEY="eyJ..."
```

### 3. Схема и RLS

```bash
pnpm install
pnpm exec prisma migrate deploy
```

В Supabase → **SQL Editor** выполните файл [`supabase/rls.sql`](supabase/rls.sql).

Демо-данные (опционально):

```bash
pnpm db:seed
# или с очисткой: pnpm db:seed:force
```

### 4. Локально

```bash
pnpm dev
```

Откройте `http://localhost:3000` → регистрация/вход.

Локальный Postgres вместо облака (только для Prisma): `pnpm db:up` и URI из `.env.example`.
Для UI всё равно нужны `NUXT_PUBLIC_SUPABASE_*` (PostgREST + Auth).

## GitHub Pages

1. Запушьте репозиторий.
2. Secrets: `NUXT_PUBLIC_SUPABASE_URL`, `NUXT_PUBLIC_SUPABASE_ANON_KEY`.
3. **Settings → Pages → Source: GitHub Actions**.
4. Сайт: [https://moreorsea.github.io/my_heap/](https://moreorsea.github.io/my_heap/)

CI: lint / format / typecheck / build. Deploy: `.github/workflows/deploy-pages.yml`.

После первого входа на проде в Supabase отключите публичный Sign up
(**Authentication → Providers → Email →** запретить новые регистрации), если аккаунт уже создан.

## Capacitor (Android)

```bash
pnpm mobile:sync
pnpm mobile:open
```

В `.env` при сборке должны быть те же `NUXT_PUBLIC_SUPABASE_*`. Отдельный API не нужен.

## Полезные команды

| Команда | Описание |
|---------|----------|
| `pnpm ci` | lint + format + typecheck + build |
| `pnpm pages:build` | Статика для GitHub Pages |
| `pnpm db:studio` | Prisma Studio |
| `pnpm db:seed` | Демо-данные (только в пустую БД) |
| `pnpm db:seed:force` | Стереть всё и залить демо |
| `pnpm mobile:run` | Сборка + запуск Android |

## API (опционально, local Nuxt server)

Серверные `/api/*` ещё есть для отладки через Prisma, но UI использует Supabase-клиент.
