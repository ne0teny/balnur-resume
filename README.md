# Балнур Тотикова — Резюме

Сайт-резюме финансиста. React + Vite + SCSS.

## Локальный запуск

```bash
npm install
npm run dev
```

На Windows в PowerShell, если `npm` не работает:

```powershell
npm.cmd install
npm.cmd run dev
```

## GitHub Pages

Сайт публикуется автоматически при пуше в ветку `main`.

**Адрес:** https://ne0teny.github.io/balnur-resume/

### Первичная настройка (один раз)

1. Откройте репозиторий на GitHub → **Settings** → **Pages**
2. В **Build and deployment** → **Source** выберите **GitHub Actions**
3. После первого успешного деплоя сайт будет доступен по ссылке выше

## PDF и Word версии

В шапке сайта есть две кнопки — обе скачивают файл напрямую (без диалога печати браузера,
работает и на телефонах):

- **«PDF»** — рендерит страницу в чистой чёрно-белой раскладке (без анимаций и декоративного
  фона) в canvas через `html2canvas` и собирает многостраничный PDF через `jsPDF`, стараясь не
  разрезать карточки между страницами. Логика — в `src/utils/generateResumePdf.js`.
- **«Word»** — генерирует файл `.docx` прямо в браузере через библиотеку `docx`,
  с той же информацией из `src/data/resume.js`. Логика — в `src/utils/generateResumeDocx.js`.

Печатная раскладка (`src/styles/_print.scss`) используется и для PDF-кнопки, и как fallback
при обычной печати через `Ctrl+P`.

## Редактирование контента

Вся информация о себе — в файле `src/data/resume.js`.

## Сборка

```bash
npm run build
```
