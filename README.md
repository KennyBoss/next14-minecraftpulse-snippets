# Next.js 14 Snippets — MinecraftPulse

Готовые сниппеты под ваш RFP (SSR/ISR/slug/middleware/SEO). Удобно дать ссылки в отклике Kwork/HH.

## Быстрые ссылки
- [`app/servera/[slug]/page.tsx`](app/servera/%5Bslug%5D/page.tsx) — SSR + ISR + `generateMetadata`
- [`middleware.ts`](middleware.ts) — канонический хост/слэш
- [`prisma/schema.prisma`](prisma/schema.prisma) — модель `Vote` (1/сутки)
- [`app/sitemap.ts`](app/sitemap.ts) — sitemap (шардируется при росте)
- [`app/robots.ts`](app/robots.ts) — robots с картой сайта
- [`app/api/vote/route.ts`](app/api/vote/route.ts) — POST-голос (МСК)

## Как получить пермалинки
1. Загрузите папку в GitHub как репозиторий, напр. `next14-minecraftpulse-snippets`.
2. Откройте файл → нажмите кнопку на номер коммита (`yxz123` и т.п.) → `Copy permalink`.
3. Эту ссылку вставляйте в отклик — она не поменяется при будущих коммитах.

## Быстрый старт локально
```bash
pnpm create next-app@latest app --ts --eslint
# Добавьте файлы из этого репо в соответствующие пути
```

