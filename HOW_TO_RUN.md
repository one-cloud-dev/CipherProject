# Как запустить

## 1. Установи Node.js

Скачай и установи с официального сайта: https://nodejs.org
Выбери версию LTS (например, 20.x).

После установки перезапусти терминал и проверь:
```
node --version
npm --version
```

## 2. Установи зависимости

Открой терминал в папке CipherProject и выполни:
```
npm install
```

## 3. Запусти сервер разработки

```
npm run dev
```

Сайт откроется на http://localhost:3000

## 4. Запуск через Cloudflare Tunnel (публичный доступ)

Если нужно показать сайт на другом устройстве (телефон, ноутбук учителя) — используй Cloudflare Tunnel.

### Установи cloudflared

```
winget install cloudflare.cloudflared
```

После установки перезапусти терминал и проверь:
```
cloudflared --version
```

### Запуск

Открой **два терминала** в папке CipherProject:

**Терминал 1** — собери и запусти production-сервер:
```
npm run build
npm run serve
```

**Терминал 2** — запусти туннель:
```
npm run tunnel
```

В выводе появится публичный URL вида `https://random-words.trycloudflare.com` — открой его на любом устройстве.

> Туннель работает, пока запущена команда. Для остановки нажми `Ctrl+C` в обоих терминалах.

---

## 5. Публикация на GitHub Pages

Проект настроен для GitHub Pages Project Pages в репозитории `CipherProject`.
После сборки файлы из папки `dist` должны открываться по адресу:
```
https://<user>.github.io/CipherProject/
```

Внутренние страницы используют hash-routing, поэтому рабочие ссылки выглядят так:
```
https://<user>.github.io/CipherProject/#/cipher/caesar
https://<user>.github.io/CipherProject/#/cipher/atbash
https://<user>.github.io/CipherProject/#/cipher/vigenere
https://<user>.github.io/CipherProject/#/cipher/rail-fence
```

Такой формат нужен, чтобы GitHub Pages не отдавал 404 при открытии страниц шифров напрямую.

---

## Структура проекта

```
src/
  app/          — роутинг и App.tsx
  pages/        — страницы (HomePage, CaesarPage, ...)
  components/   — UI компоненты
    layout/     — Header, Footer, PageShell
    home/       — компоненты главной страницы
    background/ — анимированный фон
    cipher/     — layout для страниц шифров
  data/         — конфиг шифров (ciphers.ts)
  algorithms/   — алгоритмы шифрования
  lib/          — утилиты и константы
  styles/       — globals.css с Tailwind
```
