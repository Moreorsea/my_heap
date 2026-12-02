# my_heap

Личный архив фильмов, сериалов, книг, статей и заметок.

Стек: **Nuxt 4** + **Prisma** + **MySQL** + **Capacitor (Android)**.

## Быстрый старт

### 1. MySQL

Вариант A — Docker (если установлен):

```bash
pnpm db:up
```

Вариант B — свой MySQL: создайте БД `my_heap` и пропишите `DATABASE_URL` в `.env`.

Пример `.env`:

```env
DATABASE_URL="mysql://my_heap:my_heap@localhost:3306/my_heap"
NUXT_PUBLIC_API_BASE=""
```

### 2. Миграции и демо-данные

```bash
pnpm install
pnpm exec prisma migrate deploy
pnpm db:seed          # только если БД пустая
# pnpm db:seed:force  # ОСТОРОЖНО: сотрёт все данные и зальёт демо
```

Миграции **не удаляют** ваши записи. Стирает данные только seed с `--force`
(или кнопка «Засеять демо» в UI при ошибке загрузки).

### 3. Веб-разработка

```bash
pnpm dev
```

Откройте `http://localhost:3000`.

## Capacitor (Android)

1. Соберите SPA и синхронизируйте нативный проект:

```bash
pnpm mobile:sync
```

2. Откройте Android Studio:

```bash
pnpm mobile:open
```

3. Для доступа к API с телефона/эмулятора укажите URL бэкенда:

```env
# эмулятор Android → хост-машина
NUXT_PUBLIC_API_BASE="http://10.0.2.2:3000"

# физический телефон в той же Wi‑Fi (IP вашего ПК)
NUXT_PUBLIC_API_BASE="http://192.168.x.x:3000"
```

Затем снова `pnpm mobile:sync`.

API должен быть запущен (`pnpm dev` или задеплоенный сервер). На эмуляторе/телефоне Nuxt-сервер из Capacitor **не** работает — только фронт.

## CI/CD и GitHub Pages

Репозиторий: `git@github.com:Moreorsea/my_heap.git`.

- **CI** (`.github/workflows/ci.yml`) — на push/PR в `master`/`main`: lint, format, typecheck, build.
- **Pages** (`.github/workflows/deploy-pages.yml`) — деплой статического SPA на
  [https://moreorsea.github.io/my_heap/](https://moreorsea.github.io/my_heap/).

После первого пуша в GitHub: **Settings → Pages → Source: GitHub Actions**.

GitHub Pages отдаёт только фронт (без Nuxt server / MySQL). Чтобы данные грузились,
задеплойте API отдельно и добавьте секрет репозитория:

```text
NUXT_PUBLIC_API_BASE=https://your-api.example.com
```

Локальная сборка как на Pages:

```bash
pnpm pages:build
```

## Полезные команды

| Команда | Описание |
|---------|----------|
| `pnpm ci` | lint + format + typecheck + build |
| `pnpm pages:build` | Статика для GitHub Pages |
| `pnpm db:studio` | Prisma Studio |
| `pnpm db:seed` | Демо-данные (только в пустую БД) |
| `pnpm db:seed:force` | Стереть всё и залить демо |
| `pnpm mobile:run` | Сборка + запуск Android |
| `POST /api/seed?force=1` | Принудительный seed через API |

## API

- `GET /api/heap`
- `GET|POST /api/media`, `PATCH|DELETE /api/media/:id`
- `GET|POST /api/books`, `DELETE /api/books/:id`
- `GET|POST /api/articles`, `DELETE /api/articles/:id`
- `GET|POST /api/notes`, `GET|PATCH|DELETE /api/notes/:id`
- `POST /api/seed`
